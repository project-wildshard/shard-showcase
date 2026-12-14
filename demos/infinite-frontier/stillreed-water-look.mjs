export const stillreedWaterVariables=`
 uniform sampler2D stillreedSoundings;
 uniform float stillreedWet;
`;
export const stillreedWaterColours=`
 if(stillreedWet>.002){
  vec2 del=p-vec2(74511.,109000.);
  float u=dot(del,vec2(-.219102,.975702)),v=dot(del,vec2(-.975702,-.219102));
  vec2 uv=(vec2(u,v)-vec2(-655.,60.))/vec2(1310.,1230.);
  if(all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)))){
   float depth=texture2D(stillreedSoundings,uv).r*24.-8.;
   float wetEd=smoothstep(.002,.085,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
   float shoal=exp(-max(0.,depth)*.41);
   float drift=.61*sin(v*.181+u*.069-clock*.91)+.27*sin(u*.197-v*.063+clock*1.14)
       +.12*sin(u*.633+v*.284-clock*1.82);
   float lace=pow(max(0.,sin(v*.37-u*.321+drift*2.05-clock*.53)),7.);
   float silt=.5+.5*sin(depth*.627+drift*.5+v*.027);
   vec3 over=mix(vec3(.027,.142,.131),vec3(.147,.286,.209),shoal);
   over=mix(over,vec3(.237,.339,.278),f*.38+.35*shoal*f);
   over*=.93+.16*drift+.07*silt;
   over+=shoal*lace*vec3(.165,.197,.107)*(1.-f)*.60;
   float gradient=clamp(abs(dFdx(depth))+abs(dFdy(depth)),.022,1.);
   float brim=(1.-smoothstep(.04,1.05,max(0.,depth+gradient*.24)))*smoothstep(.25,.80,.52+drift*.38);
   over=mix(over,vec3(.167,.278,.184),brim*.60);
   rgb=mix(rgb,over,wetEd*clamp(stillreedWet*1.24,0.,.94));
  }
 }
`;
