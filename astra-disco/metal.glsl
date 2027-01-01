uniform sampler2D glyphs;
uniform float clockTime, arrival, row, density, pulse;
in vec2 planeCoord;
out vec4 ink;
float sat(float x){return clamp(x,0.,1.);}
float gauss(float x){return exp(-x*x);}
float glyph(vec2 p){
 float k=clamp(floor(p.x/80.),0.,3.);
 vec2 local=vec2(p.x-80.*k,p.y);
 float g=k==2.?0.:k==3.?(row==1.?3.:2.):k;
 vec2 uv=vec2(80.*g,0.)+clamp(local,vec2(.2),vec2(79.8,111.8));
 return (texture(glyphs,uv/vec2(320.,112.)).r*255.-128.)*.0625;
}
vec3 studio(vec3 r,vec2 p,float sweep){
 float t=clockTime;
 float h=r.y+.138*r.x+.073*sin(3.*r.x+t*.52)+.042*sin(p.x*.028+t*.36);
 vec3 day=mix(vec3(.28,.264,.25),vec3(.82,.814,.79),sat(.45-.55*h));
 day+=vec3(.385,.391,.406)*gauss((h+.44)*3.6);
 day*=1.-.79*smoothstep(-.13,.045,h)*(1.-smoothstep(.08,.52,h));
 day+=vec3(.52,.54,.56)*gauss((h-.62)*4.);
 day+=.32*gauss((h+.13)*10.)+.19*gauss((h-.97)*8.);
 day*=.92+.08*sin(r.x*4.+r.z*2.+t*.41);
 vec3 tint=mix(vec3(1.,.47,.77),vec3(.405,.67,1.),.5+.5*sin(p.x*.02+phase*1.4+r.x*2.3));
 vec3 night=tint*(.44+.57*gauss((h+.55)*3.)+.73*gauss((h-.55)*5.));
 night+=day*.59+.11;
 night*=1.-.51*gauss((h-.05)*5.);
 vec3 col=mix(day,night,darkness);
 col+=vec3(.88,.92,1.)*gauss((r.x+.36+.25*sin(t*.8))*6.3)*.33;
 col+=vec3(1.,.98,.92)*sweep*.79;
 return col;
}
float star(vec2 v,float s){
 v=abs(v)/max(.001,s*1.34);
 return s*(exp(-length(v)*.29)*.78+gauss(v.x*1.75)*gauss(v.y*.105)*2.+gauss(v.y*1.7)*gauss(v.x*.158)*2.);
}
void main(){
 bool head=row==0.;
 float pos=clamp(.5+shift/2.78,0.,1.);
 float lift=head?1.:smoothstep(.13,.87,row==1.?1.-pos:pos);
 float t=clockTime;
 float hit=gauss((arrival-.23)*8.);
 float flow=mod(t*.195,1.);
 float flash=head?max(.29*gauss((flow-.5)*8.),gauss((arrival-.53)*3.)):1.;
 float pass=head?(arrival<1.2?(arrival-.15)/.67:(flow-.25)*2.):(row==1.?1.-pos:pos);
 vec2 p=planeCoord;
 p.y+=head?1.5*hit:7.*lift-3.;
 float tiltX=.115+.09*sin(PI*pos)+.034*sin(t*.78);
 float tiltY=.265+.135*sin(PI*pos)+.027*cos(t*.65);
 vec2 slant=vec2(tiltX,tiltY);
 float depth=head?13.:11.*lift;
 float bevel=head?3.95:4.;
 vec2 center=p-vec2(160.,56.);
 vec2 q=p+center*(.001*center.x*(pos-.5)*.21)+vec2(.025*center.x*pos,.035*center.y);
 float aa=clamp(.68/density,.32,3.);
 float d=glyph(q);
 float shadow=glyph(q-vec2(4.,7.)*lift);
 float contact=glyph(q-slant*depth-vec2(1.6,2.)*lift);
 float shade=(.275*smoothstep(-7.95,6.,shadow)+.385*smoothstep(-4.,3.,contact))*lift;
 vec3 bg=vec3(.056,.035,.072);
 // Intersect a rounded extrusion with the oblique viewing ray.
 float front=d;
 float travel=0.;
 for(int i=0;i<7;i++){
   float z=max(bevel-travel,0.);
   float edge=bevel-sqrt(max(.0,bevel*bevel-z*z));
   travel+=clamp((edge-d)*.79,0.,depth/3.);
   travel=min(depth,travel);
   d=glyph(q-slant*travel);
 }
 float mask=smoothstep(-aa,aa,max(d,front));
 float sweep=gauss((p.x+(.52*p.y)-380.*pass)/20.)*flash;
 float sparkle=0.;
 if(head){
  sparkle=star(p-vec2(60.,17.),max(.79*gauss((flow-.24)*22.),gauss((arrival-.36)*12.)))+
   star(p-vec2(144.,77.),max(.81*gauss((flow-.54)*23.),gauss((arrival-.55)*13.)))+
   star(p-vec2(304.,13.),max(gauss((flow-.77)*27.),gauss((arrival-.74)*10.)));
 }else sparkle=star(p-vec2(294.,16.),lift*gauss((arrival-.37)*8.)*2.2);
 sparkle*=1.25;
 if(mask<.001&&sparkle<.004){ink=vec4(bg,shade);return;}
 vec2 a=q-slant*travel;
 float e=head?1.7:2.4;
 vec2 grad=vec2(glyph(a+vec2(e,0))-glyph(a-vec2(e,0)),glyph(a+vec2(0,e))-glyph(a-vec2(0,e)))/(2.*e);
 float roundness=1.-smoothstep(-.55,bevel,d);
 vec2 face=vec2(.065*sin((p.x+12.)*.045+t*.44),.0061*(p.y-47.)+.027*sin(p.x*.047+t));
 face+=vec2(.16*(pos-.5),.048*sin(t*.66)+.1*hit);
 vec3 n=normalize(vec3(-grad*(roundness+.028)+face,sqrt(max(.012,1.-roundness*roundness))));
 vec3 r=reflect(normalize(vec3(slant,-1.)),n);
 vec3 steel=studio(r,p,sweep);
 steel*=1.-.56*smoothstep(3.,6.,travel);
 steel+=.165*gauss((d-.95)*1.05);
 steel+=darkness*.12*pulse;
 if(!head){
   vec3 cut=mix(vec3(.47,.435,.39),vec3(.38,.34,.5),darkness);
   cut+=.27*dot(grad,vec2(-.3,-.86));
   vec3 satin=mix(vec3(.28,.255,.23),vec3(.68,.65,.92),darkness);
   float shine=gauss((p.x+(.46*p.y)-440.*fract(t*.33+.13))/28.);
   vec3 raised=mix(satin,steel,.43)+.24*shine+.14*darkness;
   steel=mix(cut,raised,lift);
   steel+=.14*lift*gauss((a.y-44.+sin(phase*4.+p.x*.027)*28.)*.11);
 }
 float alpha=max(mask,shade);
 ink=vec4(mix(bg,steel,mask/max(.001,alpha))+sparkle,max(alpha,sat(sparkle)));
}
