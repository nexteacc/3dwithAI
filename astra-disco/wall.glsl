void main(){
 vec2 p=(gl_FragCoord.xy-.5*resolution)*vec2(1.,-1.)/radius;
 vec2 q=p-vec2(shift,0.);
 float d=slot(p),aa=1./radius;
 vec2 t=p*radius/512.;
 vec3 grain=texture2D(paper,t).rgb-.5;
 float g=dot(grain,vec3(.020,.049,.063));
 float edge=1.-smoothstep(-aa,aa,d);
 float bevel=1.-smoothstep(-.09,.002,d);
 float bottom=1.-smoothstep(-.13,-.037,d);
 float rim=smoothstep(-.035,-.006,d)*(1.-smoothstep(-.006,.012,d));
 float face=clamp(.70*p.y+.33*p.x,0.,1.);
 vec3 day=vec3(.889,.868,.827)+g-.014*p.x-.012*p.y+
  .018*blob((p+vec2(2.,.6))*.58);
 vec3 light=day-.066*bottom+.052*(edge-bevel)*face+(.044*face-.027)*rim;
 float lit=smoothstep(.0,.155,-d);
 float occ=innerWall(p)*(.85+.15*lit);
 light=mix(light,vec3(.318,.325,.33)+.35*g,occ);
 light+=face*.055*rim;
 light-=.029*exp(-abs(d+.13)*39.)*face;
 float h=bottom*.173;
 vec2 delta=q-vec2(.586,.672)-h*vec2(.71,.59);
 float plane=length(delta*vec2(1.03,1.008));
 float blur=.114+.275*smoothstep(.3,1.9,length(q));
 float shadow=1.-smoothstep(.93-blur,.93+blur,plane);
 float contact=1.-smoothstep(.88,1.14,length(q-vec2(.028,.037)));
 light=mix(light,vec3(.212,.229,.249)+.22*g,shadow*.775);
 light*=1.-.33*contact;
 light-=.056*shadow*(edge-bottom);
 light+=.031*(1.-bottom)*edge*face*(1.-shadow);
 light+=.026*exp(-abs(d+.148)*59.)*face*(1.-shadow);
 vec3 night=vec3(.069,.048,.151)+vec3(.044,.033,.042)*blob(q*.47)
  +vec3(.018,.016,.021)*blob((p+vec2(.35,.54))*.51)+.16*g;
 night*=1.-edge*(.295+.24*occ);
 night+=vec3(.045,.031,.064)*face*rim;
 night*=1.-.55*contact-.19*shadow;
 night+=vec3(.054,.006,.027)*blob((q+vec2(.92,.2))*1.1)+vec3(.0,.017,.059)*blob((q-vec2(.95,.35))*1.3);
 vec3 surface=mix(light,night,darkness);
 // Keep the contact patch under the sphere as the long daytime shadow fades.
 float occlusion=1.-smoothstep(.94,1.28,length(q-vec2(.025,.066)));
 surface*=1.-.30*occlusion*smoothstep(.25,.88,q.y)*4.*darkness*(1.-darkness);
 gl_FragColor=vec4(surface,1.);
}
