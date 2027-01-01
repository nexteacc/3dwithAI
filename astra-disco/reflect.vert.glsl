attribute vec3 cell;
varying vec3 tint;
flat varying float receiver;
varying vec2 coord;
varying float softness;
vec2 hit(vec3 n,vec3 l){
 vec3 ray=reflect(-l,n);
 return .82*n.xy+(.94+.81*n.z)*ray.xy/max(.035,-ray.z);
}
void main(){
 gl_Position=vec4(2.,2.,0.,1.);
 int k=int(mod(cell.z,4.));
 receiver=floor(cell.z/4.);
 bool inner=receiver>.5;
 bool sun=k==3;
 if((sun && darkness>.997)||(!sun && darkness<.003))return;
 vec3 halfV=k==0?A:k==1?B:k==2?C:normalize(vec3(-.33,-.275,.894));
 vec3 light=reflect(vec3(0.,0.,-1.),normalize(halfV));
 vec2 id=vec2(mod(cell.x,countAt(cell.y)),cell.y);
 vec3 n=normalize(world(tileNormal(cell.xy))+vec3(hash(id)-.5,hash(id+vec2(142.,24.))-.5,0.)*.039);
 vec3 ray=reflect(-light,n);
 if(dot(n,light)<.025||ray.z>-.035)return;
 vec2 center=hit(n,light);
 float d=length(center);
 if(d>10.||d<.8)return;
 vec3 east=world(normalize(vec3(cos(tileAngle(cell.xy)),0.,-sin(tileAngle(cell.xy)))));
 vec3 south=cross(n,east);
 float a=.019;
 vec2 u=hit(normalize(n+east*a),light)-hit(normalize(n-east*a),light);
 vec2 v=hit(normalize(n+south*a),light)-hit(normalize(n-south*a),light);
 float reach=smoothstep(.9,4.8,d);
 float power=mix(.77,.245,reach);
 float lit=smoothstep(.035,.29,dot(n,light));
 float seed=hash(cell.xy+10.*cell.z);
 power*=(.72+.38*seed)*lit;
 power*=sun?(.78*(1.-smoothstep(-.64,.75,dot(center,vec2(.69,.68))))):1.;
 power*=sun?1.-smoothstep(1.7,3.95,d):1.;
 power*=sun?1.:.63+.55*smoothstep(-.2,1.6,dot(center,light.xy));
 if(!sun)power*=1.-.31*smoothstep(.3,2.1,center.y);
 if(sun)power*=.76;
 power*=1.-smoothstep(4.,8.7,d);
 if(inner){
  // Side-facing facets see grazing light even inside the cast shadow.
  power=(.78+.37*seed)*lit*(1.-smoothstep(1.6,3.85,d));
  if(!sun)power*=.58;
 }
 if(sun){
  tint=vec3(.099,.088,.059)*(1.-darkness)*power*1.16;
 }else{
  tint=(k==0?vec3(.91,.32,.705):k==1?vec3(.30,.465,1.):vec3(.76,.64,.715))*darkness*power;
 }
 if(inner&&sun)tint=vec3(.236,.215,.160)*power*(1.-darkness);
 float div=max(length(u),length(v));
 float scl=min(.60,(.142+reach*.216)/max(.001,div));
 if(receiver==1.){
   scl*=.81;
   tint*=.74*(1.-smoothstep(.7,2.85,center.x));
 }
 vec2 pos=center+(u*position.x+v*position.y)*scl*1.62;
 // Oblique projection onto the back and end faces of the recess.
 // Each incoming footprint is compressed along the depth of the reveal.
 if(receiver==1.){
   pos=vec2(pos.x*1.18+.36*pos.y+.76, .335*pos.y-.412+.088*pos.x);
 }else if(receiver==2.){
   pos=vec2(pos.x*.22-.755+.067*pos.y, pos.y*.93-.23*pos.x);
 }
 pos.x+=shift;
 gl_Position=vec4(pos*vec2(2.,-2.)*radius/resolution,0.,1.);
 softness=.135+reach*.29;
 coord=position.xy*1.62;
}
