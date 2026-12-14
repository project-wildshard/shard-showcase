import * as T from 'three';
const donorTypes=[
 ['stone','footing'],['gold','bronze'],['lime','slate'],['ochre','band']
];
const common=`
 varying vec3 beaconStoneP;
 float bsHash(vec2 f){vec3 p=fract(f.xyx*vec3(.1163,.1058,.1397));p+=dot(p,p.yzx+18.89);return fract((p.x+p.y)*p.z);}
 float bsNoise(vec2 p){
  vec2 f=floor(p),g=fract(p);g=g*g*(3.-2.*g);
  return mix(mix(bsHash(f),bsHash(f+vec2(1,0)),g.x),mix(bsHash(f+vec2(0,1)),bsHash(f+vec2(1,1)),g.x),g.y);
 }
`;
const field=`
 vec3 p=beaconStoneP+vec3(34.,0,0);
 vec3 nn=abs(normalize(cross(dFdx(p),dFdy(p))));
 vec2 uv=nn.y>.61?p.xz:nn.x>nn.z?p.zy:p.xy;
 float w=max(length(dFdx(uv)),length(dFdy(uv)));
 float close=1.-smoothstep(.016,.115,w);
 float big=bsNoise(uv*vec2(1.44,.62)+p.y*.031);
 float grit=bsNoise(uv*vec2(14.7,12.3)+16.57)*close;
 float streak=bsNoise(uv*vec2(21.3,.46)+15.6);
 float base=1.-smoothstep(.18,1.57,p.y);
`;
const palettes={
 footing:`
  float row=floor(uv.y*2.48);
  vec2 stone=vec2(uv.x*.97+.43*mod(row,2.),uv.y*2.48)+.053*vec2(big,streak);
  vec2 edge=min(fract(stone),1.-fract(stone));
  float joint=1.-smoothstep(.008,.036,min(edge.x,edge.y));
  float lichen=smoothstep(.61,.84,big*.67+streak*.33)*base;
  vec3 old=mix(vec3(.21,.23,.23),vec3(.38,.38,.32),bsHash(floor(stone))*.70+big*.27);
  diffuseColor.rgb=mix(old*(.86+.18*big+.14*grit),vec3(.105,.108,.097),joint*.74);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.29,.32,.20),lichen*.54);
  roughnessFactor=.86+.10*big-joint*.03;
  beaconHeight=.011*big+.006*grit-.016*joint*close;
 `,
 bronze:`
  float droplets=smoothstep(.46,.74,streak*.53+big*.47);
  float r=abs(uv.x);
  float reliefGate=smoothstep(.027,.113,abs(r-.62-.052*sin(p.y*.81)));
  vec3 patina=mix(vec3(.265,.174,.087),vec3(.126,.233,.223),droplets*(.66+.19*base));
  diffuseColor.rgb=patina*(.76+.20*big+grit*.16)*mix(1.02,.49,(1.-reliefGate)*.58);
  roughnessFactor=mix(.41,.83,droplets);
  metalnessFactor=.43+.16*(1.-droplets);
  beaconHeight=.007*streak+.003*grit-.009*(1.-reliefGate)*close;
 `,
 slate:`
  float split=bsNoise(uv*vec2(4.8,1.93)+big*.36);
  float cream=.36*big+.47*split+.055*grit;
  float drift=(1.-smoothstep(.027,.11,abs(fract(p.y*.85+.10*big)-.5)))*smoothstep(2.2,5.9,p.y);
  vec3 slate=mix(vec3(.229,.235,.229),vec3(.453,.403,.315),cream);
  vec3 horn=mix(vec3(.13,.183,.179),vec3(.23,.306,.273),big);
  diffuseColor.rgb=mix(slate*(.75+.34*streak+.082*grit),horn,.47*base+.19*drift);
  roughnessFactor=.91-.12*base+.047*split;
  beaconHeight=.009*split+.0037*grit-.0034*drift*close;
 `,
 band:`
  float grain=clamp(1.3*(.47*big+.53*streak)-.22,0.,1.);
  diffuseColor.rgb=mix(vec3(.118,.213,.196),vec3(.364,.295,.124),grain)*(.81+.24*big+.15*grit);
  roughnessFactor=.66-.14*streak;
  metalnessFactor=.38+.22*grain;
  beaconHeight=.0056*streak+.0022*grit;
 `
};
const normalHook=`#include <normal_fragment_maps>
{
 vec3 bX=dFdx(-vViewPosition),bY=dFdy(-vViewPosition);
 vec3 bc=cross(bY,normal),bd=cross(normal,bX);
 float det=dot(bX,bc);
 if(abs(det)>1e-7)normal=normalize(abs(det)*normal-sign(det)*(bc*dFdx(beaconHeight)+bd*dFdy(beaconHeight)));
}
`;
export function shadeCivicBeaconStonework(base,armillary){
 const lens=base.getObjectByName('22m_obelisk_source_landmark_3');
 if(!lens?.isMesh||!lens.visible||!armillary?.receipt?.originalLandmarkUnchanged)
  throw Error('Signed Beacon lens and armillary are required');
 const holder=lens.parent,rows=[];
 const bbox=new T.Box3().setFromObject(holder,true);
 if(Math.abs(bbox.max.y-22)>.007||Math.abs(bbox.min.x+36.5)>.01||Math.abs(bbox.max.z-2.5)>.01)
  throw Error('Native Civic Beacon envelope changed');
 for(const [source,kind] of donorTypes){
  const o=holder.children.find(m=>m.isMesh&&m.material?.name==='W0b '+source);
  if(!o)throw Error('Signed Beacon donor missing: '+source);
  const old=o.material,shape=o.geometry,aged=old.clone();
  aged.customProgramCacheKey=()=>old.customProgramCacheKey()+'/weathered-beacon-v1/'+kind;
  aged.onBeforeCompile=(shader,renderer)=>{
   old.onBeforeCompile(shader,renderer);
   shader.vertexShader='varying vec3 beaconStoneP;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nbeaconStoneP=(modelMatrix*vec4(transformed,1.)).xyz;');
   // Standard material has declared both factors here. The physical BRDF
   // consumes the revised channels at lights_fragment_begin below.
   shader.fragmentShader=common+shader.fragmentShader.replace('#include <metalnessmap_fragment>',
    '#include <metalnessmap_fragment>\nfloat beaconHeight=0.;\n{'+field+palettes[kind]+'}').replace('#include <normal_fragment_maps>',normalHook);
  };
  rows.push({o,old,shape,aged});
 }
 const sameLens=lens.geometry;
 function toggle(on){
  if(lens.geometry!==sameLens||!lens.visible)throw Error('Signed Beacon Lens may not be altered');
  for(const k of rows){if(k.o.geometry!==k.shape)throw Error('Signed Beacon mesh changed');k.o.material=on?k.aged:k.old;}
 }
 toggle(true);
 return {toggle,receipt:{height:22,footprint:[5,5],physicalLensRetained:true,finishBatches:rows.length,
  newGeometry:0,newLights:0,colliderEdits:0,retrofit:'weathered limestone, bronze, and lime slate'}};
}
