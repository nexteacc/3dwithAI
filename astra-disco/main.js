import {addYears} from './years.js';
import {greetings} from './greetings.js';
import {makeSound} from './audio.js';
import * as T from 'three';
import common from './common.glsl';
import wall from './wall.glsl';
import sphere from './ball.glsl';
import reflectVert from './reflect.vert.glsl';
import reflectFrag from './reflect.frag.glsl';

const canvas=document.querySelector('canvas'),button=document.querySelector('#switch');
const greet=greetings();
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const context=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'low-power'});
if(!context){
  button.hidden=true;document.querySelector('footer').hidden=true;document.querySelector('#notice').hidden=false;
}else start();

function grain(){
 const n=512,bytes=new Uint8Array(n*n*4);
 let seed=840;
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const base=Float32Array.from({length:n*n},random);
 function at(i,j){return base[(i&511)+((j&511)<<9)]}
 function noise(i,j){
  let x=Math.floor(i),y=Math.floor(j),u=i-x,v=j-y;
  return (at(x,y)*(1-u)+at(x+1,y)*u)*(1-v)+(at(x,y+1)*(1-u)+at(x+1,y+1)*u)*v;
 }
 for(let i=0;i<n*n;i++){
  const x=i%512,y=i>>9;

  bytes[i*4]=255*base[i];
  bytes[i*4+1]=128+112*(noise((x+y)/4,y/4)-noise((x+y+2)/4,(y-1)/4));
  bytes[i*4+2]=128+105*(noise(x/8,(y+x)/8)-noise((x+3)/8,(y+x-2)/8))+42*(noise(x/32,y/32)-.5);
  bytes[i*4+3]=255;
 }
 const t=new T.DataTexture(bytes,n,n); t.wrapS=t.wrapT=T.RepeatWrapping;
 t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t;
}
function start(){
 const sound=makeSound();
 document.body.classList.add('metal');
 const renderer=new T.WebGLRenderer({canvas,context,alpha:false,antialias:false});
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,0,2);
 const u={};
 for(const [k,value] of Object.entries({clockTime:0,arrival:10,pulse:0,resolution:new T.Vector2(),radius:0,shift:-1.39,darkness:0,phase:.014,roll:.045,tilt:.036,paper:grain()}))u[k]={value};
 const vertex='void main(){gl_Position=vec4(position.xy,0.,1.);}';
 const plane=new T.PlaneGeometry(2,2);
 function add(geometry,vs,fs,order,blend){
  const mat=new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fs,
    depthWrite:false,depthTest:false,side:T.DoubleSide,transparent:true,blending:blend});
  mat.forceSinglePass=true;
  const mesh=new T.Mesh(geometry,mat);mesh.frustumCulled=false;
  mesh.renderOrder=order;scene.add(mesh);
 }
 add(plane,vertex,common+wall,0,T.NoBlending);
 const flashes=new T.InstancedBufferGeometry();
 const cells=[];
 for(let k=0;k<12;k++)for(let j=-14;j<14;j++){
   const count=Math.max(2,Math.round(28*Math.cos((j+.5)*Math.PI/28)));
   for(let i=-count;i<count;i++)cells.push(i,j,k);
 }
 flashes.index=plane.index;
 flashes.setAttribute('position',plane.attributes.position);
 flashes.setAttribute('cell',new T.InstancedBufferAttribute(new Float32Array(cells),3));
 flashes.instanceCount=cells.length/3;
 add(flashes,common+reflectVert,common+reflectFrag,1,T.AdditiveBlending);
 add(plane,vertex,common+sphere,2,T.NormalBlending);
 const resizeYears=addYears(scene,plane,u);
 let landed=-1,idleTimer;
 let pos=0,on=false,drag=null,slide=null,raf=0,prev=0,spin=0,speed=0,rad=0;
 const clamp=t=>Math.max(0,Math.min(t,1));
 const smooth=t=>clamp(t)**2*(3-2*clamp(t));
 function request(){clearTimeout(idleTimer);if(!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
 function resize(){
   const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight);
   rad=Math.min(h*.137,w*.156);
   const dpr=Math.min(devicePixelRatio,2,Math.sqrt(3400000/(w*h)));
   renderer.setSize(Math.max(1,Math.round(w*dpr)),Math.max(1,Math.round(h*dpr)),false);
   renderer.getDrawingBufferSize(u.resolution.value);
   u.radius.value=rad*dpr;resizeYears();
   button.style.width=rad*4.98+'px'; button.style.height=rad*2.20+'px'; request();
 }
 function frame(now){
  raf=0;
  const dt=prev?Math.min(.08,Math.max(.001,(now-prev)/1000)):1/60;prev=now;
  if(slide){
    const a=clamp((now-slide.start)/slide.ms);
    const ease=1-Math.pow(1-a,3.40)*(1+3.40*a);
    pos=slide.from+(slide.to-slide.from)*ease;
    if(a===1)slide=null;
  }
  const target=smooth((pos-.32)/.56);
  let dark=u.darkness.value;
  dark+=(target-dark)*(motion.matches?1:1-Math.exp(-dt*60/7));
  if(Math.abs(target-dark)<.001)dark=target;
  speed+=(dark-speed)*(1-Math.exp(-dt/(dark>speed?.16:.44)));
  if(speed<.001&&dark===0)speed=0;
  if(!motion.matches)spin=(spin+speed*dt*.43)%(20*Math.PI);
  u.darkness.value=dark;u.shift.value=(pos-.5)*2.78;
  u.phase.value=.028-1.72*pos+spin;
  u.roll.value=.042+.237*Math.sin(pos*4.87)-.105*Math.sin(spin*2.1)+.116*dark;
  u.tilt.value=-.292-.084*Math.sin(pos*4.7+spin*.8);
  const settled=!slide&&!drag;
  if(settled&&on!==(landed>=0))landed=on?now:-1;
  greet(landed>=0,settled,dark>.52,now,motion.matches);
  u.clockTime.value=motion.matches?0:now*.001;
  u.arrival.value=motion.matches||landed<0?10:(now-landed)*.001;
  u.pulse.value=motion.matches?0:sound.pulse();
  sound.sync(pos,dark);
  renderer.render(scene,camera);
  if(slide||dark!==target||(!motion.matches&&speed>0))request();
  else if(!motion.matches&&!document.hidden)idleTimer=setTimeout(request,60);
 }
 function set(next){
  sound.unlock();
  on=next;button.setAttribute('aria-checked',String(on));
  const to=Number(on),distance=Math.abs(to-pos);
  if(motion.matches||distance<.001){pos=to;slide=null}
  else slide={from:pos,to,start:performance.now(),ms:195+268*distance};
  request();
 }
 button.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||drag)return;
   sound.unlock();
   button.setPointerCapture(e.pointerId);
   drag={id:e.pointerId,x:e.clientX,base:pos,active:false,last:e.clientX,t:e.timeStamp,v:0};
   slide=null;
 });
 button.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.x;
  if(!drag.active&&Math.abs(dx)<3)return;
  drag.active=true;
  pos=clamp(drag.base+dx/(rad*2.78));
  const dt=e.timeStamp-drag.t;
  if(dt>0)drag.v=(e.clientX-drag.last)/dt;
  drag.last=e.clientX;drag.t=e.timeStamp;request();
 });
 button.addEventListener('pointerup',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(drag.active)pos=clamp(drag.base+(e.clientX-drag.x)/(rad*2.78));
   const fling=e.timeStamp-drag.t<65?drag.v*68/(rad*2.78):0;
   const next=drag.active?pos+Math.max(-.18,Math.min(.18,fling))>=.5:!on;
   drag=null;set(next);
 });
 button.addEventListener('lostpointercapture',()=>{if(drag){drag=null;set(on)}});
 button.addEventListener('click',e=>{if(e.detail===0&&!drag)set(!on)});
 button.addEventListener('keydown',e=>{
  if(!drag&&['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){
   e.preventDefault();set(e.key==='ArrowRight'||e.key==='End');
  }
 });
 addEventListener('resize',resize);
 motion.addEventListener('change',request);
 document.addEventListener('visibilitychange',()=>{prev=0;request()});
 canvas.addEventListener('webglcontextrestored',request);
 resize();
}
