import * as T from 'three';

// Few broad, path-aware color fields on the authored exterior soil.
// No new geometry, backdrop pane, duplicated terrain or navigation.
const terrain=/^(meadow|grass|field|range land grass|range land palegrass|climb earth)/i;
const salt=`
float outerWallHash(vec2 k){k=fract(k*vec2(.105,.1127));k+=dot(k,k.yx+27.33);return fract((k.y+k.x)*k.x);}
float outerWallNoise(vec2 k){
 vec2 p=floor(k),f=fract(k),u=f*f*(3.-2.*f);
 return mix(mix(outerWallHash(p),outerWallHash(p+vec2(1,0)),u.x),mix(outerWallHash(p+vec2(0,1)),outerWallHash(p+vec2(1.)),u.x),u.y);
}
`;
export function weatherExteriorAprons({base}){
 const mats=new Map(),mesh=[];
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material)||!terrain.test(o.material.name))return;
  const old=o.material;
  if(!mats.has(old)){
   const c=old.clone(),prior=old.onBeforeCompile.bind(old);
   c.name=old.name+' · dry edge outside curtain';
   c.customProgramCacheKey=()=> 'w0b-exterior-footway-earth-v1-'+old.customProgramCacheKey();
   c.onBeforeCompile=(s,r)=>{
    prior(s,r);
    s.vertexShader='varying vec3 vCurtainApron;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vCurtainApron=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='varying vec3 vCurtainApron;\n'+salt+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
    {
     vec3 wp=vCurtainApron;vec2 p=wp.xz;
     vec4 walls=vec4(-60.-p.y,p.y-60.,-128.-p.x,p.x+8.);
     float edgeX=smoothstep(-128.9,-126.8,p.x)*(1.-smoothstep(-9.0,-6.4,p.x));
     float edgeZ=smoothstep(-61.2,-58.8,p.y)*(1.-smoothstep(58.6,61.2,p.y));
     float clearX=smoothstep(5.9,7.65,min(abs(p.x+95.),abs(p.x+36.)));
     float clearZ=smoothstep(5.7,7.43,abs(p.y));
     vec4 outside=smoothstep(vec4(.49),vec4(1.78),walls)*(1.-smoothstep(vec4(9.8),vec4(17.2),walls));
     vec4 enabled=vec4(edgeX*clearX,edgeX*clearX,edgeZ*clearZ,edgeZ*clearZ);
     float keep=clamp(dot(outside,enabled),0.,1.);
     vec4 near=outside*(1.-smoothstep(vec4(1.6),vec4(5.7),walls));
     float foot=clamp(dot(near,enabled),0.,1.);
     vec2 sx=dFdx(p),sy=dFdy(p);float pix=max(length(sx),length(sy));
     float damp=outerWallNoise(p*.72), soil=outerWallNoise(p*.35+vec2(6.8,1.9)), streak=outerWallNoise(p*vec2(.12,1.51));
     float windrow=smoothstep(.56,.88,.54*streak+.46*damp);
     float grit=(outerWallNoise(p*21.2)-.5)*(1.-smoothstep(.023,.082,pix));
     float stone=(outerWallHash(floor(p*9.1))-.5)*(1.-smoothstep(.024,.06,pix));
     vec3 grass=diffuseColor.rgb*(.76+.35*soil+.115*grit);
     vec3 gravel=mix(vec3(.206,.168,.110),vec3(.323,.278,.207),.24+.48*damp+.22*soil);
     gravel*=1.+.17*stone+.14*grit;
     float scattered=(.16+.32*windrow)*keep;
     float apron=clamp(foot*(.45+.33*soil)+scattered,0.,.84);
     diffuseColor.rgb=mix(diffuseColor.rgb,mix(grass,gravel,apron),keep*.91);
    }
    #include <roughnessmap_fragment>`);
   };
   mats.set(old,c);
  }
  o.material=mats.get(old);mesh.push(o.name);
 });
 if(mesh.length<4)throw Error('Exterior source soil variants not found');
 return {geometryChanged:false,collidersChanged:false,assignedMeshes:mesh,materials:mats.size,protectedMouthWidths:true,bands:['west','east','north','south']};
}
