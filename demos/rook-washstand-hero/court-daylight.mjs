import * as T from 'three';

// Direct sky light, with a softer fill under the eaves.
const clearDay={source:[8.75,10.18,13.6],sky:'#c0d5e6',ground:'#c3ad8e',key:'#fff0d4',power:3.13,ambient:.54,env:.29,exposure:1.01,fog:'#a6b5b4',horizon:'#ccd2c5',zenith:'#6d91a9',radius:2.80,trim:.25};
export function courtDaylight({scene,sky,sun,r,lantern,name}){
 if(name!=='clear')return null;
 const q=clearDay;
 sun.position.set(...q.source);sun.target.position.set(-.38,1,-4.31);
 sun.color.set(q.key);sun.intensity=q.power;sun.shadow.radius=q.radius;
 sun.shadow.normalBias=.0155;
 scene.environmentIntensity=q.env;r.toneMappingExposure=q.exposure;
 scene.fog.color.set(q.fog);scene.background.set(q.horizon);
 for(const l of scene.children)if(l.isHemisphereLight){l.color.set(q.sky);l.groundColor.set(q.ground);l.intensity=q.ambient;}
 if(sky.material.uniforms){sky.material.uniforms.zenith.value.set(q.zenith);sky.material.uniforms.horizon.value.set(q.horizon);}
 scene.updateMatrixWorld(true);
 const at=new T.Vector3();let fixtures=0;
 scene.traverse(o=>{
  if(!o.isPointLight)return;
  o.getWorldPosition(at);
  if(at.y>3.55&&at.z< -4.3&&at.z> -6.25&&at.x>=-8.5&&at.x<7.5){
   o.intensity*=q.trim;fixtures++;
  }
 });
 if(lantern){lantern.light.intensity*=.50;lantern.fill.intensity*=.48;lantern.bulb.emissiveIntensity=.092;}
 return {profile:name,daylightFixturesToned:fixtures,sun: q.source,sunIntensity:q.power,contact:true,exposure:q.exposure};
}
export const seatShade=`
float footing(vec2 at,vec2 center,vec2 radius){
 vec2 q=(at-center)/radius;
 return exp(-1.42*dot(q,q));
}
float stoneContact(vec3 p){
 vec2 a=p.xz;
 float t=max(footing(a,vec2(-3.847,-4.99),vec2(.26,.31)),footing(a,vec2(-2.673,-4.99),vec2(.26,.31)))*.93;
 t=max(t,footing(a,vec2(-5.50,-4.81),vec2(.37,.36))*.72);
 t=max(t,footing(a,vec2(-6.73,-5.11),vec2(.37,.36))*.76);
 t=max(t,footing(a,vec2(-8.36,-5.27),vec2(.36,.36))*.72);
 t=max(t,footing(a,vec2(-9.12,-5.30),vec2(.36,.36))*.68);
 t=max(t,footing(a,vec2(2.34,-4.51),vec2(.32,.35))*.67);
 t=max(t,footing(a,vec2(3.04,-4.88),vec2(.32,.35))*.67);
 float foot=(1.-smoothstep(.025,.34,abs(a.y+5.48)))*smoothstep(-8.,-7.65,a.x)*(1.-smoothstep(3.55,3.85,a.x));
 return max(t,.55*foot);
}
`;
