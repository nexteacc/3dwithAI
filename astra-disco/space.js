// Keep the original stereo loop intact. Only its upper reflection moves.
export function space(ctx, sweep, latch){
  const output=ctx.createGain()
  output.connect(ctx.destination)
  function panNode(){
    return ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain()
  }
  const filter=ctx.createBiquadFilter(), volume=ctx.createGain()
  filter.type='lowpass'
  filter.frequency.value=180
  filter.Q.value=-2
  volume.gain.value=0
  filter.connect(volume).connect(output)
  const air=ctx.createBiquadFilter(), airPan=panNode(), send=ctx.createGain()
  air.type='highpass'
  air.frequency.value=1600
  send.gain.value=0
  volume.connect(air).connect(airPan).connect(send).connect(output)

  const motion=panNode(), echo=ctx.createDelay(.2), room=ctx.createGain()
  if(motion.pan)motion.pan.value=-.76
  motion.connect(output)
  echo.delayTime.value=.078
  room.gain.value=.115
  motion.connect(echo).connect(room).connect(output)

  let forward,back,click,moving,armed=false,prior=0,tone=-1,level=-1
  let anchor=0,direction=0,lastSweep=-1,waiting=false
  function decode(data){
    const raw=Uint8Array.from(atob(data),c=>c.charCodeAt(0))
    return ctx.decodeAudioData(raw.buffer)
  }
  decode(sweep).then(buffer=>{
    forward=buffer
    back=ctx.createBuffer(buffer.numberOfChannels,buffer.length,buffer.sampleRate)
    for(let ch=0;ch<buffer.numberOfChannels;ch++){
      back.getChannelData(ch).set(buffer.getChannelData(ch))
      back.getChannelData(ch).reverse()
    }
    if(waiting&&prior>.075)swish(1)
  }).catch(console.warn)
  decode(latch).then(buffer=>{click=buffer}).catch(console.warn)

  function fade(param,target,seconds){
    const t=ctx.currentTime
    if(param.cancelAndHoldAtTime)param.cancelAndHoldAtTime(t)
    else param.cancelScheduledValues(t)
    param.setTargetAtTime(target,t,seconds)
  }
  function effect(buffer,bus,rate,level){
    const src=ctx.createBufferSource(),gain=ctx.createGain()
    src.buffer=buffer
    src.playbackRate.value=rate
    src.connect(gain).connect(bus)
    const t=ctx.currentTime, end=t+buffer.duration/rate
    gain.gain.setValueAtTime(0,t)
    gain.gain.linearRampToValueAtTime(level,t+.014)
    gain.gain.setValueAtTime(level,end-.065)
    gain.gain.linearRampToValueAtTime(0,end)
    src.onended=()=>{if(moving===gain)moving=null;src.disconnect();gain.disconnect()}
    src.start()
    return gain
  }
  const stopSweep=()=>{if(moving)fade(moving.gain,0,.025)}
  const left=panNode()
  if(left.pan)left.pan.value=-.46
  left.connect(output)
  function swish(sign){
    if(!forward){waiting=sign>0;return}
    if(ctx.currentTime-lastSweep<=.115)return
    stopSweep()
    lastSweep=ctx.currentTime
    moving=effect(sign>0?forward:back,motion,sign>0?1.27:1.14,sign>0?.64:.44)
  }
  function update(p,d){
    const x=Math.min(1,Math.max(0,(p*.72+d*.28-.06)/.89))
    if(x!==tone){
      tone=x
      const open=x*x*(3-2*x)
      fade(filter.frequency,180*Math.pow(104,open),.047)
      fade(filter.Q,-2-3*open,.045)
    }
    if(p===prior&&level>=0)return
    const v=Math.min(1,Math.max(0,(p-.025)/.81))
    const next=v*v*(3-2*v)*.6
    if(next!==level)fade(volume.gain,next,next>level?.038:.068)
    level=next
    const pan=p*2-1
    if(airPan.pan)fade(airPan.pan,pan*.52,.065)
    fade(send.gain,.19*4*p*(1-p),.08)
    if(motion.pan)fade(motion.pan,pan*.76,Math.abs(p-prior)>.55?.135:.055)
    if(p>.41)armed=true
    // Require actual travel before changing direction. Ignore finger jitter.
    if(direction>0)anchor=Math.max(anchor,p)
    if(direction<0)anchor=Math.min(anchor,p)
    const delta=p-anchor
    if(Math.abs(delta)>.075){
      direction=Math.sign(delta)
      anchor=p
      swish(direction)
    }
    if(p<=.025&&armed){
      armed=false
      if(direction>0)stopSweep()
      if(click)effect(click,left,1,.92)
    }
    prior=p
  }
  function silence(muted){
    stopSweep()
    waiting=false
    fade(output.gain,muted?0:1,muted?.012:.036)
    armed=false
  }
  return {input:filter,update,silence,decode}
}
