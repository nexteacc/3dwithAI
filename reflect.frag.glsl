varying vec3 tint;
flat varying float receiver;
varying vec2 coord;
varying float softness;
void main(){
 vec2 d=abs(coord);
 vec2 w=vec2(softness)+min(vec2(.36),fwidth(coord)*.6);
 vec2 f=1.-smoothstep(vec2(.89)-w,vec2(.89)+w,d);
 float glow=exp(-dot(coord,coord)*.77);
 vec2 p=(gl_FragCoord.xy-.5*resolution)*vec2(1.,-1.)/radius;
 float wall=innerWall(p);
 vec2 outward=p-vec2(clamp(p.x,-1.39,1.39),0.);
 float back=smoothstep(.32,.82,-normalize(outward+vec2(.00001)).y);
 float weight=receiver==0.?1.-wall:wall*(receiver==1.?back:1.-back);
 gl_FragColor=vec4(tint*weight*(f.x*f.y*.86+glow*.21),1.);
}
