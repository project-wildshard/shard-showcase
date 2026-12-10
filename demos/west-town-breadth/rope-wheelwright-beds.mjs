// A finish on the existing service-lane support, not a second road mesh.
// The cartway remains in its original footprint; only the exposed edges
// at the Rope Loft and Wheelwright frontage are recolored.
const regions=[
 [-99.54,-58.70,-97.61,-47.84],
 [-106.30,-48.52,-97.68,-45.08],
 [-99.52,-45.46,-97.70,-36.14],
];
const shader=`
 varying vec2 rwWorld;
 float rwHash(vec2 p){p=fract(p*vec2(.1123,.1261));p+=dot(p,p.yx+21.13);return fract(p.x*p.y);}
 float rwNoise(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
  return mix(mix(rwHash(i),rwHash(i+vec2(1,0)),f.x),mix(rwHash(i+vec2(0,1)),rwHash(i+1.),f.x),f.y);}
 float rwZone(vec2 p,vec4 a,float edge){vec2 e=min(p-a.xy,a.zw-p);return smoothstep(0.,edge,min(e.x,e.y));}
`;
const region=(b,i)=>`float a${i}=rwZone(p,vec4(${b.join(',')}),.29);`;
const finish=`
 vec2 p=rwWorld;
 ${regions.map(region).join('\n')}
 float paint=max(max(a0,a1),a2);
 if(paint>0.){
  // Short staggered stones wrap the crossing rather than applying a
  // checkerboard that projects across and through the existing route.
  float bend=smoothstep(.58,.94,a1)*(1.-smoothstep(-100.5,-98.4,p.x));
  vec2 v=mix(p*vec2(3.72,2.38),p.yx*vec2(3.15,2.76),bend);
  float broad=rwNoise(p*vec2(.59,1.07)),fine=rwNoise(p*27.);
  v.x+=.5*mod(floor(v.y),2.);
  v+=.081*(vec2(rwNoise(p*6.7),rwNoise(p*7.29+3.))-.5);
  vec2 f=fract(v),d=min(f,1.-f);
  float lip=min(min(d.x,d.y),.61*(d.x+d.y));
  float aa=clamp(max(length(dFdx(v)),length(dFdy(v))),0.,.25);
  float cut=smoothstep(max(.014,.052-aa*.20),.086+aa*.24,lip);
  float crown=smoothstep(.065,.22,lip);
  float sampleTint=.64*rwHash(floor(v))+.36*broad;
  vec3 face=mix(vec3(.145,.137,.115),vec3(.318,.291,.220),sampleTint);
  vec3 joints=mix(vec3(.080,.078,.065),vec3(.174,.157,.119),broad);
  float wall=1.-smoothstep(.061,.61,min(abs(p.x+99.38), min(abs(p.y+45.10),abs(p.y+48.10))));
  float runoff=(1.-smoothstep(.085,.255,abs(p.x+98.73+.09*(broad-.5))))*(1.-bend);
  vec3 tone=mix(joints,face*(.87+.19*crown+.14*fine),cut);
  tone=mix(tone,tone*vec3(.54,.65,.53),max(.26*wall,.27*runoff));
  diffuseColor.rgb=mix(diffuseColor.rgb,tone,paint);
 }
`;

export function joinRopeWheelwrightBeds({base,floorY}){
 const donor=base.getObjectByName('source_ground_plane_and_added_circulation');
 if(!donor?.isMesh||!/^W0b sand(?:$| ·)/.test(donor.material?.name??''))
  throw Error('Missing original Rope Loft lane surface');
 const source=donor.material,material=source.clone(),probes=[];
 for(const [x0,z0,x1,z1] of regions){
  for(let z=z0+.31;z<z1-.21;z+=.58)for(let x=x0+.27;x<x1-.18;x+=.593){
   const y=floorY(x,z);
   if(y!==null&&y>=-.065&&y<=.22)probes.push([x,z,y]);
  }
 }
 if(probes.length<95)throw Error('Existing service-lane supports shifted: '+probes.length);
 material.name=source.name+' · Rope Loft and Wheelwright setts';
 material.customProgramCacheKey=()=>source.customProgramCacheKey()+'|rope-wheelwright-beds-v1';
 material.onBeforeCompile=(s,r)=>{
  source.onBeforeCompile.call(source,s,r);
  s.vertexShader='varying vec2 rwWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n rwWorld=(modelMatrix*vec4(transformed,1.)).xz;');
  s.fragmentShader=shader+s.fragmentShader.replace('#include <alphamap_fragment>',
    '{\n'+finish+'\n}\n#include <alphamap_fragment>');
 };
 donor.material=material;
 return {name:donor.name,regions,probes,sourceVertexCount:donor.geometry.attributes.position.count,nativeGeometryChanged:false,collisionChanged:false};
}
