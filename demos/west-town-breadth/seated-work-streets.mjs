import * as T from 'three';

// Project across the existing road, verge and apron, without painting a new
// surface above them. World coordinates carry the fabric across GLB seams.
const groundNames=new Set([
 'source_ground_plane_and_added_circulation','source_ground_plane_and_added_circulation_1',
 'source_ground_plane_and_added_circulation_2','source_ground_plane_and_added_circulation_3',
 'WIP_precinct_ground','Stable_Lane_exact_12m','R02_low_lane_curb','R02_source_north_back_alley_west',
]);
const stripes=[
 {id:'Market house south-east apron',x:[-54.4,-38.85],z:[-20.12,-17.6]},
 {id:'Zip north-west delivery turn',x:[-126.85,-111.28],z:[-32.95,-26.18]},
];
const field=`
varying vec3 wswWorld;
float wswHash(vec2 p){
 vec3 g=fract(p.xyx*vec3(.1049,.1093,.1277));g+=dot(g,g.yzx+21.71);return fract((g.x+g.y)*g.z);
}
float wswNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(wswHash(i),wswHash(i+vec2(1,0)),f.x),mix(wswHash(i+vec2(0,1)),wswHash(i+1.),f.x),f.y);
}
vec3 wswBonds(vec2 p,vec2 span,float age){
 vec2 a=p/span;
 a+=vec2(wswNoise(p*1.28),wswNoise(p*1.86+19.3))*.158;
 float row=floor(a.y);a.x+=mod(row,2.)*.512+(wswHash(vec2(47.2,row))-.5)*.38;
 vec2 d=abs(fract(a)-.5);
 float edge=min(.5-max(d.x,d.y),(.88-d.x-d.y)*.62);
 float aa=clamp(max(length(dFdx(a)),length(dFdy(a)))*.48,.012,.124);
 return vec3(smoothstep(.015-aa,.078+aa+age*.025,edge),wswHash(floor(a)),smoothstep(.025-aa,.122+aa,edge));
}
`;
const color=`
 vec2 pW=wswWorld.xz;
 float wM=wswNoise(pW*.43+4.7),wK=wswNoise(pW*2.11-6.8),wF=wswNoise(pW*28.7+9.2);
 float wJ=(wK-.5)*.32;
 // Market stone flags wear towards the junction. The low shoulder follows
 // the curve, rather than outlining the building footprint with a border.
 float wApr=pW.y+20.45+.09*sin(pW.x*.77);
 float wTurn=pW.x+42.47+.08*cos(pW.y*.96);
 float wS=smoothstep(-.27,.11,wApr)*(1.-smoothstep(1.,3.42,wApr+wJ))*
   smoothstep(-55.85,-54.1,pW.x)*(1.-smoothstep(-41.5,-38.2,pW.x+wJ));
 float wE=smoothstep(-.23,.12,wTurn)*(1.-smoothstep(.82,4.24,wTurn+wJ))*
   smoothstep(-25.67,-23.65,pW.y)*(1.-smoothstep(-19.5,-17.3,pW.y+wJ));
 float wLot=max(wS,wE);
 float wAprDrain=1.-smoothstep(.035,.23,abs(wApr-1.53-.15*sin(pW.x*.59)+wJ*.49));
 float wTurnDrain=1.-smoothstep(.035,.23,abs(wTurn-1.42-.12*cos(pW.y*.83)+wJ*.37));
 float wWetMarket=mix(wAprDrain,wTurnDrain,smoothstep(-.19,.19,wE-wS));
 vec3 wFlag=wswBonds(vec2(pW.x,pW.y),vec2(.76,.47),wK);
 // Zip is a cart lane, not a paved civic apron: interlocked setts near the
 // sill, broken into dirty pockets and paired wheel paths toward the alley.
 float wZ=1.-smoothstep(2.22,4.10,abs(pW.y+29.61+wJ*1.4));
 wZ*=smoothstep(-128.04,-125.9,pW.x+wJ)*(1.-smoothstep(-112.5,-107.6,pW.x-wJ));
 float wAx=pW.y+29.69+.41*sin((pW.x+120.)*.18);
 float wRut=(abs(wAx)-.93)/.33; float wTrack=exp(-wRut*wRut);
 float wSill=(1.-smoothstep(.42,2.67,abs(pW.y+26.13)))*smoothstep(-124.69,-123.69,pW.x);
 vec3 wSett=wswBonds(vec2(pW.x+8.7,pW.y*.94-.15),vec2(.35,.29),wK);
 vec3 wMortar=mix(vec3(.115,.091,.070),vec3(.217,.181,.132),wM*.61+wK*.39);
 vec3 wStone=mix(vec3(.252,.239,.197),vec3(.468,.428,.335),wFlag.y*.57+wM*.31+wK*.12);
 vec3 wCoat=mix(wMortar,wStone,wFlag.x);
 wCoat=mix(wCoat,vec3(.136,.124,.094),wWetMarket*(.30+.24*wK));
 vec3 wDirt=mix(vec3(.110,.085,.059),vec3(.271,.224,.160),wM*.39+wK*.61);
 vec3 wSet=mix(vec3(.170,.151,.122),vec3(.379,.333,.249),wSett.y*.53+wM*.26+wK*.21);
 float wBond=mix(clamp(.69-.46*wTrack+.31*wK,.16,1.),.98,wSill)*wSett.x;
 vec3 wZip=mix(wDirt,wSet,wBond);
 float wCut=1.-smoothstep(.204,.287,wswWorld.y);
 float wMask=max(wLot,wZ)*wCut;
 float wIsZip=(wZ>wLot?1.:0.);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(wCoat,wZip,wIsZip)*(.93+.14*wF),wMask*.98);
 float wCalc=mix(.007*wFlag.z-.003*wWetMarket,.005*wSett.z*wBond-.0021*wTrack,wIsZip);
 float wRelief=(wCalc+.00091*wK+.00031*wF)*wMask;
`;
const normals=`
 vec3 wDx=dFdx(-vViewPosition),wDy=dFdy(-vViewPosition);
 vec3 wU=cross(wDy,normal),wV=cross(normal,wDx);
 float wDet=dot(wDx,wU);
 vec3 wGradient=sign(wDet)*(dFdx(wRelief)*wU+dFdy(wRelief)*wV);
 if(abs(wDet)>1e-8&&length(wGradient)>1e-10)normal=normalize(abs(wDet)*normal-wGradient);
`;

export function seatWorkStreets({scene,base,floorY}){
 const native=new Map(),generated=[];
 base.traverse(o=>{if(o.isMesh&&groundNames.has(o.name)){
  if(native.has(o.name))throw Error('Duplicated work street donor '+o.name);
  native.set(o.name,o);
 }});
 if(native.size!==groundNames.size)throw Error('Work street donor set changed');
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  if(!o.isMesh||!o.visible||!/^Rebuilt block (road|limestone|clay)$/.test(o.name))return;
  const b=new T.Box3().setFromObject(o);
  if(b.max.y>.33||b.min.y>.22)return;
  if(stripes.some(q=>b.min.x<q.x[1]&&b.max.x>q.x[0]&&b.min.z<q.z[1]&&b.max.z>q.z[0]))generated.push(o);
 });
 const support=stripes.map(p=>{
  const heights=[];
  for(let i=0;i<17;i++)for(let j=0;j<9;j++){
   const x=T.MathUtils.lerp(...p.x,(i+.5)/17),z=T.MathUtils.lerp(...p.z,(j+.5)/9),y=floorY(x,z);
   if(y===null||y<-.085||y>.222)throw Error('Missing native foot support '+[p.id,x,z,y]);
   heights.push(y);
  }
  return {id:p.id,samples:heights.length,range:[Math.min(...heights),Math.max(...heights)]};
 });
 const variants=new Map();
 for(const o of [...native.values(),...generated]){
  const old=o.material;
  if(!old?.isMeshStandardMaterial)throw Error('Unexpected work street donor '+o.name);
  if(!variants.has(old)){
   const m=old.clone();m.name=old.name+' · Seated work street';
   m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|seated-work-streets-v1';
   m.onBeforeCompile=(s,r)=>{
    old.onBeforeCompile.call(old,s,r);
    s.vertexShader='varying vec3 wswWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
      '#include <worldpos_vertex>\n wswWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=field+s.fragmentShader.replace('#include <alphamap_fragment>',color+'\n#include <alphamap_fragment>')
      .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normals);
   };
   variants.set(old,m);
  }
  o.material=variants.get(old);
 }
 return {support,native:[...native.keys()].sort(),generated:generated.map(o=>o.parent.name+'/'+o.name).sort(),
  geometriesChanged:0,transformsChanged:0,materialOnly:true};
}
