vec3 daylight(vec3 n,vec3 r,float rnd){
 vec2 v=r.xy;
 float z=r.z;
 float rt=length(n.xy);
 float bright=1.-smoothstep(-.61,-.28,z);
 vec3 env=vec3(.246,.231,.212)+.19*rnd;
 env+=vec3(.07,.089,.114)*cos(14.*v.y+9.*v.x+3.*z);
 env+=vec3(.048,.043,.03)*sin(15.*v.x-3.*v.y);
 env*=.52+.48*smoothstep(-.34,.04,z);
 env+=vec3(.12,.13,.18)*box(v-vec2(-.08,.07),vec2(.88,.42),.16)*smoothstep(-.52,-.04,z);
 vec2 u=turn(.41)*v;
 float window=box(u-vec2(-.17,.12),vec2(.65,.156),.08);
 window*=.62+.38*smoothstep(.0,.055,abs(fract(3.8*u.x)-.5));
 window+=.73*box(u-vec2(.45,-.25),vec2(.125,.32),.08);
 window+=.96*box(u-vec2(-.62,.39),vec2(.25,.12),.08);
 env+=vec3(.59,.72,.78)*window*smoothstep(-.2,.22,z);
 env+=vec3(.26,.24,.19)*box(v-vec2(.06,-.62),vec2(.27,.19),.1)*step(0.,z);
 env+=vec3(.16,.17,.2)*box(v-vec2(.78,-.26),vec2(.1,.39),.1);
 vec3 wall=vec3(.675,.653,.609)+.08*rnd-.053*n.y-.07*n.x;
 env=mix(env,wall,bright);
 env+=vec3(1.36,1.36,1.40)*blob((n.xy-vec2(-.327,-.245))*12.);
 env+=vec3(.87,.96,1.)*blob((n.xy-vec2(-.12,.51))*16.);
 env+=vec3(1.,1.15,1.32)*blob((n.xy-vec2(.35,-.18))*16.);
 return env;
}
vec3 lamp(vec3 n,vec3 h,vec3 color){
 vec3 d=n-h;
 float dist=dot(d,d);
 return color*(1.78*exp(-dist*186.)+.155*exp(-dist*25.)+.081*exp(-dist*3.9));
}
vec3 glow(vec2 q,vec3 h,vec3 c){
 return c*(.29*blob((q-h.xy)*7.2)+.11*blob((q-h.xy)*3.5));
}
void main(){
 vec2 q=(gl_FragCoord.xy-.5*resolution)*vec2(1.,-1.)/radius-vec2(shift,0.);
 float dist=length(q);
 if(dist>1.015)discard;
 vec3 normal=normalize(vec3(q,sqrt(max(.00001,1.-dot(q,q)))));
 vec3 v=local(normal);
 vec2 uv=vec2(atan(v.x,v.z),asin(clamp(v.y,-1.,1.)))/da;
 float columns=countAt(uv.y);
 vec2 fw=min(fwidth(uv)*vec2(columns/56.,1.),vec2(.32));
 uv.x*=columns/56.;
 vec2 id=floor(uv);
 vec2 rndUV=vec2(mod(id.x,columns),id.y);
 float r1=hash(rndUV)-.5,r2=hash(rndUV+vec2(142.,24.))-.5;
 vec3 n=world(tileNormal(id));
 vec3 nn=normalize(n+vec3(r1,r2,0.)*.058);
 vec3 reflectDir=reflect(vec3(0.,0.,-1.),nn);
 vec2 dd=abs(fract(uv)-.5);

 vec2 mask=1.-smoothstep(vec2(.454)-fw*.53,vec2(.454)+fw*.53,dd);
 float tile=mask.x*mask.y;
 float bevel=1.-smoothstep(.02,.055,abs(max(dd.x,dd.y)-.46));
 vec3 day=daylight(nn,reflectDir,r1);
 day+=.123*r2+.20*blob((q-vec2(-.46,.19))*10.)+.28*blob((q-vec2(.13,-.12))*11.);
 day=mix(vec3(.150,.145,.140)+day*.106,day,tile)+.064*bevel;
 day+=vec3(.37,.388,.425)*blob((q-vec2(-.327,-.245))*8.3);
 day+=vec3(.103,.147,.158)*blob((q-vec2(.09,.015))*3.);
 day+=.11*blob((q-vec2(-.12,.51))*11.);
 vec3 night=vec3(.201,.185,.207)+r1*.095+r2*.062-.079*q.y;
 night+=.077*reflectDir.z+.032*reflectDir.x;
 night+=lamp(nn,A,pink)+lamp(nn,B,blue)+lamp(nn,C,pearl);
 night+=vec3(.13,.14,.16)*box(turn(.32)*reflectDir.xy-vec2(.0,.26),vec2(.72,.134),.068)*smoothstep(-.1,.4,reflectDir.z);
 night=mix(vec3(.108,.088,.125)+night*.115,night,tile)+bevel*.022;
 night+=vec3(.83)*exp(-150.*dot(nn-A,nn-A))+.72*exp(-152.*dot(nn-B,nn-B));
 night+=glow(q,A,pink)+glow(q,B,blue)+glow(q,C,pearl);
 night+=.172*blob((q-C.xy)*6.1)*pearl+.078*blob((q-A.xy)*5.8)*pink+.093*blob((q-B.xy)*5.9)*blue;
 night+=.05*pow(dist,8.)*vec3(.63,.43,.87);
 vec3 c=mix(day,night,darkness);
 c*=1.-.36*smoothstep(.974,1.,dist);
 gl_FragColor=vec4(c,1.-smoothstep(1.-.85/radius,1.+.65/radius,dist));
}
