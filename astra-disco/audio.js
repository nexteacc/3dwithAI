import music from './Afterglow.wav'
import sweep from './sweep.wav'
import latch from './latch.wav'
import {space} from './space.js'

export function makeSound(){
  let ctx,mix,clip,loop,stopTimer,pauseTimer,beatStart=0
  let p=0,light=0,muted=false
  function unlock(){
    if(muted||document.hidden)return
    if(!ctx){
      const Audio=window.AudioContext||window.webkitAudioContext
      if(!Audio)return
      ctx=new Audio({latencyHint:'interactive'})
      mix=space(ctx,sweep,latch)
      mix.decode(music).then(buffer=>{clip=buffer;sync(p,light)}).catch(console.warn)
    }
    clearTimeout(pauseTimer)
    if(ctx.state!=='running')ctx.resume().catch(()=>{})
  }
  function release(){
    stopTimer=null
    if(loop){loop.stop();loop.disconnect();loop=null}
  }
  function sync(position,darkness){
    p=position;light=darkness
    if(!mix||muted||document.hidden)return
    mix.update(p,light)
    if(p>.025){
      if(stopTimer){clearTimeout(stopTimer);stopTimer=null}
      if(!loop&&clip){
        loop=ctx.createBufferSource()
        loop.buffer=clip;loop.loop=true
        loop.connect(mix.input)
        const lead=p>.62?0:.188
        beatStart=ctx.currentTime+lead
        loop.start(ctx.currentTime,lead?clip.duration-lead:0)
      }
    }else if(loop&&!stopTimer)stopTimer=setTimeout(release,460)
  }
  function pause(){
    if(!mix)return
    mix.silence(true)
    clearTimeout(pauseTimer)
    pauseTimer=setTimeout(()=>ctx.suspend().catch(()=>{}),80)
  }
  function resume(){
    unlock()
    if(mix){mix.silence(false);sync(p,light)}
  }
  document.addEventListener('visibilitychange',()=>{
    if(!ctx||muted)return
    if(document.hidden)pause()
    else resume()
  })
  const toggle=document.querySelector('#audio')
  toggle.onclick=()=>{
    muted=!muted
    toggle.setAttribute('aria-pressed',String(!muted))
    if(muted)pause()
    else resume()
  }
  return {unlock,sync,pulse:()=>loop&&!muted?Math.exp(-9*(Math.max(0,ctx.currentTime-beatStart)%.5)):0}
}
