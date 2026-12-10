import * as T from 'three';

const donors=[
 'source_ground_plane_and_added_circulation',
 'R02_source_cross_lane_north_fragment',
 'R02_source_north_back_alley_west',
 'R02_source_north_back_alley_east',
];
const apronName='Two original Market ground approaches with dressed stone aprons';
const common=`
varying vec3 clWorld;
float clHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1071,.0876));q+=dot(q,q.yzx+31.31);
 return fract((q.x+q.y)*q.z);
}
float clNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(clHash(i),clHash(i+vec2(1.,0.)),f.x),mix(clHash(i+vec2(0.,1.)),clHash(i+vec2(1.)),f.x),f.y);
}
vec3 clSetts(vec2 p){
 vec2 v=p/vec2(.58,.41);
 v+=vec2(clNoise(p*.82+3.2),clNoise(p*1.32))*vec2(.18,.12);
 float row=floor(v.y);v.x+=.51*mod(row,2.)+.24*(clHash(vec2(row,6.1))-.5);
 vec2 d=abs(fract(v)-.5);
 float k=min(.5-max(d.x,d.y),(.92-d.x-d.y)*.71);
 float a=clamp(max(length(dFdx(v)),length(dFdy(v)))*.52,.004,.116);
 return vec3(smoothstep(.023-a,.066+a,k),smoothstep(.030,.105,k),clHash(floor(v)+8.5));
}
`;
const patch=`
 vec2 clP=clWorld.xz;
 float clX=clP.x,clZ=clP.y;
 float clCloud=clNoise(clP*vec2(.57,.46));
 float clMeal=clNoise(clP*vec2(3.3,2.4)+47.3);
 float clStone=clNoise(clP*24.);
 float clCurvature=clZ+31.8-.70*sin((clX+102.1)*.225);
 float clLeft=smoothstep(-104.65,-100.65,clX+.85*(clCloud-.5));
 float clRight=1.-smoothstep(-91.18,-90.44,clX-.45*(clCloud-.5));
 float clLow=smoothstep(-38.8,-34.9,clZ+.62*(clCloud-.5));
 float clHigh=1.-smoothstep(-25.6,-21.2,clZ+1.33*(clCloud-.52));
 float clShape=clLeft*clRight*clLow*clHigh;
 float clGutter=1.-smoothstep(.085,.209,abs(clX+92.26-.22*sin(clZ*.48)));
 float clEdge=1.-smoothstep(.22,.50,abs(clX+92.26-.22*sin(clZ*.48)));
 float clTrack=(1.-smoothstep(.15,.44,abs(abs(clX+96.2+.59*sin((clZ+33.)*.27))-.73)))*(.37+.51*clCloud);
 float clWear=clTrack*(.63+.37*clMeal);
 vec3 clSmall=clSetts(vec2(clP.y,-clP.x));
 vec3 clMortar=mix(vec3(.119,.109,.084),vec3(.231,.203,.153),.50*clCloud+.50*clMeal);
 vec3 clRock=mix(vec3(.189,.187,.157),vec3(.391,.375,.316),.45*clSmall.z+.35*clCloud+.17*clMeal);
 clRock*=.92+.146*clStone-.13*clWear;
 vec3 clColor=mix(clMortar,clRock,clSmall.x);
 clColor=mix(clColor,clColor*vec3(.69,.72,.75),clGutter*.83);
 clColor=mix(clColor,clRock*.88,max(0.,clEdge-clGutter)*.39);
 float clRelief=.0088*clSmall.y*clShape-.0021*clGutter*clShape;
 #if CL_APRON == 1
  // Keep the dressed shape of the apron stones; just extend lane wear into
  // a few irregular northern rows, not across the full Market apron.
  float seam=clShape*(1.-smoothstep(-30.4,-26.4,clZ+.85*(clCloud-.5)));
  vec3 tint=diffuseColor.rgb*mix(vec3(.64,.65,.62),vec3(.95,.94,.88),clCloud);
  diffuseColor.rgb=mix(diffuseColor.rgb,tint,seam*.71);
  clRelief=0.;
 #else
  float link=1.-smoothstep(2.5,7.3,abs(clCurvature));
  diffuseColor.rgb=mix(diffuseColor.rgb,clColor,clShape*(.86+.12*link));
 #endif
`;
const normal=`
 vec3 clDX=dFdx(-vViewPosition),clDY=dFdy(-vViewPosition);
 vec3 clU=cross(clDY,normal),clV=cross(normal,clDX);
 float clDet=dot(clDX,clU);
 vec3 clGradient=sign(clDet)*(dFdx(clRelief)*clU+dFdy(clRelief)*clV);
 if(abs(clDet)>1e-8&&length(clGradient)>1e-10)normal=normalize(abs(clDet)*normal-clGradient);
`;

export function fitCrossLaneSaddle({base,scene,floorY,apron}){
 const native=new Map();
 base.traverse(o=>{if(o.isMesh&&donors.includes(o.name)){
   if(native.has(o.name))throw Error('Duplicate lane donor '+o.name);
   native.set(o.name,o);
 }});
 if(native.size!==donors.length)throw Error('Cross-lane native donors missing');
 const seams=[];
 if(apron){
  const root=scene.getObjectByName(apronName);
  if(!root)throw Error('Cross-lane apron was not staged');
  root.traverse(o=>{if(o.isMesh&&/^Rebuilt block (road|limestone)$/.test(o.name))seams.push(o);});
  if(seams.length!==2)throw Error('Expected Market apron road and curb');
 }
 const track=[];
 for(const z of [-37.8,-36.2,-34.4,-32.3,-30.9,-29.7,-28.4,-26.7,-25.2,-23.1]){
  for(const x of [-102.2,-101.3,-100.2,-98.7,-97.5,-96.5,-95.3,-94.4,-93.5,-92.6,-91.7]){
   if(x< -99.1&&z< -36)continue;
   const y=floorY(x,z);
   if(y===null||y<-.015||y>.115)throw Error('Cross lane needs original stable support: '+[x,y,z]);
   track.push(y);
  }
 }
 const painted=[...donors.map(n=>native.get(n)),...seams].map((o,i)=>{
  if(Array.isArray(o.material)||!o.material?.isMeshStandardMaterial)throw Error('Missing cross-lane base material '+o.name);
  const prior=o.material,m=prior.clone(),fix=i>=donors.length?1:0;
  m.name=prior.name+' · cross-lane saddle';
  m.customProgramCacheKey=()=>prior.customProgramCacheKey()+'|cross-lane-saddle-v1/'+fix;
  m.onBeforeCompile=(s,r)=>{
   prior.onBeforeCompile.call(prior,s,r);
   s.vertexShader='varying vec3 clWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
       '#include <worldpos_vertex>\n clWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader='#define CL_APRON '+fix+'\n'+common+s.fragmentShader.replace('#include <alphamap_fragment>',
       patch+'\n#include <alphamap_fragment>').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normal);
  };
  const bound=new T.Box3().setFromObject(o,true);
  o.material=m;
  return {name:o.name,mode:fix?'tint original raised setts':'paint native faces',bounds:[bound.min.toArray(),bound.max.toArray()]};
 });
 return {painted,heightRange:[Math.min(...track),Math.max(...track)],samples:track.length,bounds:[-105.1,-90.2,-39.2,-20.5],materialOnly:true};
}
