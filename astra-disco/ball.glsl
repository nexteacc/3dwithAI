// Broad reflected fill rises from the floor. The smooth sphere controls
// the gradient while the tilted facets break it into individual highlights.
float floorLight(vec3 normal,vec3 facetNormal){
 vec3 axis=normalize(vec3(-.22,.96,-.14));
 float incidence=dot(mix(normal,facetNormal,.26),axis);
 return clamp(.50+.50*incidence,0.,1.);
}
vec3 daylight(vec3 n,vec3 r,float rnd,float fill,vec3 normal){
 vec2 v=r.xy;
 float z=r.z;
 float bright=1.-smoothstep(-1.13,.36,mix(2.*normal.z*normal.z-1.,z,.34));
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
 vec3 wall=mix(vec3(.456,.446,.42),vec3(.80,.78,.735),fill*fill);
 wall+=.125*rnd+.07*r.x+.045*r.y;
 env+=vec3(.135,.129,.116)*fill;
 env=mix(env,wall,bright);
 env+=vec3(1.36,1.36,1.40)*blob((n.xy-vec2(-.327,-.245))*12.);
 env+=vec3(.87,.96,1.)*blob((n.xy-vec2(-.12,.51))*16.);
 env+=vec3(1.,1.15,1.32)*blob((n.xy-vec2(.35,-.18))*16.);
 return env;
}
// Neon Disco studio lighting on the same mirror grid used for daylight and projections.
// Project the studio panels onto the reflection vector without a cube map.
float panel(vec3 ray,vec2 center,vec2 size,float angle){
 vec2 p=turn(angle)*(ray.xy-center*ray.z);
 return box(p,size*max(ray.z,0.),.036)*smoothstep(.05,.21,ray.z);
}
vec3 studio(vec3 ray,float seed,float fill,vec3 normal){
 vec3 silver=vec3(.266,.278,.294)+seed*.072;
 float rim=1.-smoothstep(-1.2,.58,mix(2.*normal.z*normal.z-1.,ray.z,.28));
 vec3 wall=mix(vec3(.545,.55,.58),vec3(.94,.927,.895),fill*(.64+.36*fill));
 wall+=seed*.125+.055*ray.x+.035*ray.y;
 silver+=vec3(.14,.143,.155)*(fill-.29);
 vec2 xy=turn(.14)*ray.xy;
 float frame=box(xy,vec2(1.15,1.02)*max(ray.z,0.),.065);
 float hollow=box(xy,vec2(.54,.43)*max(ray.z,0.),.075);
 silver+=vec3(.32,.302,.263)*(frame-hollow)*smoothstep(.18,.4,ray.z);
 silver=mix(silver,wall,rim);
 float key=panel(ray,vec2(-.71,-.48),vec2(.225,.21),.18);
 float sky=panel(ray,vec2(.11,.083),vec2(.412,.213),.44)
          +panel(ray,vec2(-.485,.424),vec2(.318,.167),.3);
 float edges=panel(ray,vec2(-.25,1.33),vec2(.255,.26),0.)
           +panel(ray,vec2(.846,-.885),vec2(.32,.275),.1)
           +panel(ray,vec2(-3.17,-.5),vec2(.94,.94),0.)
           +panel(ray,vec2(3.55,.82),vec2(1.03,.9),0.);
 return silver+vec3(.78,.76,.69)*key+vec3(.54,.65,.73)*sky+vec3(.73,.76,.82)*edges;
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
 float fill=floorLight(normal,nn);
 vec3 day=daylight(nn,reflectDir,r1,fill,normal);
 day+=.123*r2+.20*blob((q-vec2(-.46,.19))*10.)+.28*blob((q-vec2(.13,-.12))*11.);
 day=mix(vec3(.150,.145,.140)+day*.106,day,tile)+.064*bevel;
 day+=vec3(.37,.388,.425)*blob((q-vec2(-.327,-.245))*8.3);
 day+=vec3(.103,.147,.158)*blob((q-vec2(.09,.015))*3.);
 day+=.11*blob((q-vec2(-.12,.51))*11.);

 // Keep every tile on the same rotating sphere as the light changes.
 // A changing row count or a crossfade of two grids creates ghost seams.
 vec2 facet=fract(uv)-.5;
 float border=max(dd.x,dd.y);
 vec2 slope=vec2(r1,r2)*.13+facet/max(border,.0001)*smoothstep(.37,.45,border)*.15;
 float longitude=tileAngle(id);
 vec3 east=world(vec3(cos(longitude),0.,-sin(longitude)));
 vec3 studioNormal=normalize(n+east*slope.x+cross(n,east)*slope.y);
 vec3 ray=reflect(vec3(0.,0.,-1.),studioNormal);
 float glass=tile;
 float seed=hash(rndUV+5.1)-.5;
 vec3 color=studio(ray,seed,fill,normal);
 float hot=blob((q-vec2(-.32,-.22))*6.)+.8*blob((q-vec2(.065,.04))*4.6)
          +.69*blob((q-vec2(-.12,.44))*8.)+.6*blob((q-vec2(.32,-.28))*7.);
 vec3 seams=mix(vec3(.58,.58,.59),vec3(.25,.245,.24),smoothstep(.46,1.08,dist));
 color=mix(seams,color,glass);
 color+=vec3(.205,.213,.215)*hot+vec3(.058,.063,.069)*blob(q*2.05);
 color+=(vec3(.19,.195,.21)*(1.-smoothstep(.5,1.,dist))+vec3(.21,.22,.24)*hot);
 color+=(pink*blob((q+vec2(.73,.15))*2.6)+blue*blob((q-vec2(.78,.17))*2.6))*.115;

 color*=1.-.115*smoothstep(.93,1.,dist);
 day*=1.-.21*smoothstep(.92,1.,dist);
 // The lower tiles reflect the shadowed recess until the club lights fill it.
 float under=smoothstep(.38,1.,q.y)*smoothstep(.48,1.,dist);
 float bounce=blob((nn.xy-vec2(-.235,.878))*7.4)*(.70+.60*r2);
 float club=smoothstep(.035,.985,darkness);
 vec3 c=mix(day,color,club);
 c+=vec3(.36,.35,.33)*bounce*tile;
 c*=1.-under*(.24*4.*club*(1.-club)+.04*club);
 gl_FragColor=vec4(c,1.-smoothstep(1.-.85/radius,1.+.65/radius,dist));
}
