import music from './Afterglow.wav';
import sweep from './sweep.wav';
import latch from './latch.wav';

// A single running loop survives a change of direction. Only a completed
// close resets the start position. No network or playback before input.
export function makeSound(){
 let muted=false,beatStart=0;
 let ctx,filter,volume,loop,clip,click,decoding,brush,moving;
 let lastLevel=-1,lastTone=-1;
 let p=0,light=0,armed=false,stopTimer=null,lastTick=-1,failed=false;
 const curve=x=>{const t=Math.min(1,Math.max(0,x));return t*t*(3-2*t)};
 function unlock(){
  if(failed||muted)return;
  try{
   if(!ctx){
    ctx=new AudioContext({latencyHint:'interactive'});
    filter=ctx.createBiquadFilter();
    filter.type='lowpass';filter.frequency.value=145;filter.Q.value=2.4;
    volume=ctx.createGain();volume.gain.value=0;
    filter.connect(volume).connect(ctx.destination);
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{});
   if(!decoding){
    const decode=data=>{
     const bytes=atob(data),raw=new Uint8Array(bytes.length);
     for(let i=0;i<raw.length;i++)raw[i]=bytes.charCodeAt(i);
     return ctx.decodeAudioData(raw.buffer);
    };
    decoding=Promise.all([decode(music),decode(latch),decode(sweep)]).then(([a,b,c])=>{
      clip=a;click=b;brush=c;sync(p,light);
    }).catch(err=>{failed=true;console.warn('Audio decode',err)});
   }
  }catch(err){failed=true;console.warn('Audio unavailable',err)}
 }
 function release(){
  clearTimeout(stopTimer);stopTimer=null;
  if(loop){loop.stop();loop.disconnect();loop=null}
 }
 function swish(){
  if(moving)quiet();
  const src=ctx.createBufferSource(),gain=ctx.createGain();
  src.buffer=brush;src.playbackRate.value=1.42;gain.gain.value=.80;
  src.connect(gain).connect(ctx.destination);src.start();
  moving=gain;
  src.onended=()=>{if(moving===gain)moving=null;gain.disconnect();src.disconnect()};
 }
 function quiet(){
  if(moving)moving.gain.setTargetAtTime(0,ctx.currentTime,.016);
 }
 function tick(){
  if(!click||ctx.currentTime-lastTick<.25)return;
  lastTick=ctx.currentTime;
  const one=ctx.createBufferSource();
  one.buffer=click;one.connect(ctx.destination);one.start();
  one.onended=()=>one.disconnect();
 }
 function sync(position,darkness){
  p=position;light=darkness;
  if(!clip||muted||failed||document.hidden)return;
  const now=ctx.currentTime;
  if(p>.41)armed=true;
  if(p>.065){
   if(stopTimer){clearTimeout(stopTimer);stopTimer=null}
   if(!loop){
    swish();
    loop=ctx.createBufferSource();loop.buffer=clip;loop.loop=true;
    loop.connect(filter);
    // Wind up under a low-pass filter, then land on the first downbeat.
    beatStart=now+(p>.62?0:.188);
    loop.start(now,p>.62?0:clip.duration-.188);
   }
  }
  if(p<=.025&&armed){tick();armed=false}
  if(!loop)return;
  const open=curve((p*.69+light*.31-.12)/.72);
  const level=curve((p-.055)/.62);
  // Avoid scheduling automation on every rendered frame at rest.
  if(open!==lastTone){
   filter.frequency.setTargetAtTime(150*Math.pow(121,open),now,.028);
   filter.Q.setTargetAtTime(3.2-4.6*open,now,.035);
   lastTone=open;
  }
  const target=p<=.065?0:level*.60;
  if(target!==lastLevel){
   volume.gain.setTargetAtTime(target,now,.024);
   lastLevel=target;
  }
  if(p<=.065)quiet();
  if(p<=.065&&!stopTimer)stopTimer=setTimeout(release,265);
 }
 document.addEventListener('visibilitychange',()=>{
  if(!ctx)return;
  if(document.hidden)ctx.suspend().catch(()=>{});
  else if(!muted){ctx.resume().catch(()=>{});sync(p,light)}
 });
 const toggle=document.querySelector('#audio');
 toggle.onclick=()=>{
  muted=!muted;
  toggle.setAttribute('aria-pressed',String(!muted));
  if(muted)ctx?.suspend().catch(()=>{});
  else {unlock();sync(p,light)}
 };
 return {unlock,sync,pulse:()=>loop&&!muted?Math.exp(-9*(Math.max(0,ctx.currentTime-beatStart)%.5)):0};
}
