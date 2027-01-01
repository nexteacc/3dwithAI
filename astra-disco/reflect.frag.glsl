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
 // Occlude only the near field of the floor. Preserve the back wall flashes.
 vec2 q=p-vec2(shift,0.);
 float contact=1.-smoothstep(.99,1.29,length(q-vec2(.018,.045)));
 float lower=smoothstep(.14,.89,q.y);
 weight*=1.-contact*(.40+.52*lower);
 gl_FragColor=vec4(tint*weight*(f.x*f.y*.86+glow*.21),1.);
}
