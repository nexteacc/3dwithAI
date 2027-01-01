uniform vec2 resolution;
uniform float radius, shift, darkness, phase, roll, tilt;
uniform sampler2D paper;
const float PI=3.141592654;
const float da=PI/28.;
const vec3 pink=vec3(.97,.31,.77), blue=vec3(.30,.49,1.), pearl=vec3(1.,.97,.885);
const vec3 A=vec3(-.434,-.208,.876), B=vec3(.396,.195,.897), C=vec3(.204,-.407,.890);
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 world(vec3 n){
 n.xz=turn(phase)*n.xz; n.yz=turn(tilt)*n.yz; n.xy=turn(roll)*n.xy; return n;
}
vec3 local(vec3 n){
 n.xy=turn(-roll)*n.xy; n.yz=turn(-tilt)*n.yz; n.xz=turn(-phase)*n.xz;return n;
}
float countAt(float row){return max(4.,2.*floor(28.*cos((floor(row)+.5)*da)+.5));}
float tileAngle(vec2 uv){return (uv.x+.5)*2.*PI/countAt(uv.y);}
vec3 tileNormal(vec2 uv){
 vec2 a=(uv+.5)*da;
 a.x=tileAngle(uv);return vec3(sin(a.x)*cos(a.y),sin(a.y),cos(a.x)*cos(a.y));
}
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float box(vec2 xy,vec2 size,float soft){
 vec2 d=abs(xy)-size;
 return 1.-smoothstep(-soft,soft,max(d.x,d.y));
}
float blob(vec2 v){return exp(-dot(v,v));}
float slot(vec2 p){p.x-=clamp(p.x,-1.39,1.39);return length(p)-1.10;}
// The receiver under the lip is visible between the opening and the inset floor.
float innerWall(vec2 p){
 float lip=1.-smoothstep(-.012,.013,slot(p));
 float foot=smoothstep(-.04,.10,slot(p-vec2(.199,.454)));
 return lip*foot;
}
