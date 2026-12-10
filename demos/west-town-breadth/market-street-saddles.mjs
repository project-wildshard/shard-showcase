import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';

const nativeNames=[
 'Stable_Lane_exact_12m',
 'R02_source_north_back_alley_east',
 'R02_low_lane_curb',
 'source_ground_plane_and_added_circulation',
];
const sampleZones=[
 {id:'guild west',x:[-69.8,-65.1],z:[-31.7,-22]},
 {id:'guild north',x:[-65.3,-56.2],z:[-35.8,-32.1]},
 {id:'service house north',x:[-55.9,-42.1],z:[-36.8,-32.1]},
 {id:'service house east',x:[-41.8,-37.1],z:[-32,-20.4]},
];
const clamp=(q,a,b)=>Math.min(b,Math.max(a,q));
const sr=(q,a,b)=>{const t=clamp((q-a)/(b-a),0,1);return t*t*(3-2*t);};
export function streetSaddleWeight(x,z){
 const s=(q,a,b)=>sr(q,a,b);
 const guild=(1-s(Math.abs(x+65.04),.22,3.86))*s(z,-36.8,-33.6)*(1-s(z,-22.8,-20.6));
 const north=(1-s(Math.abs(z+32.06),.37,3.49))*s(x,-67.7,-64.9)*(1-s(x,-42.14,-39.75));
 const service=(1-s(Math.abs(x+41.97),.42,3.81))*s(z,-35.1,-32.4)*(1-s(z,-22.7,-19.5));
 return Math.max(guild,north,service);
}
const glsl=`
varying vec3 msWorld;
float msHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.08777));q+=dot(q,q.yzx+19.19);
 return fract((q.x+q.y)*q.z);
}
float msNoise(vec2 p){
 vec2 k=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(msHash(k),msHash(k+vec2(1,0)),u.x),mix(msHash(k+vec2(0,1)),msHash(k+1.),u.x),u.y);
}
vec3 msStones(vec2 p){
 vec2 v=p/vec2(.66,.42);
 v+=vec2(msNoise(p*.72+9.1),msNoise(p*1.31+4.3))*vec2(.31,.17);
 float row=floor(v.y);v.x+=.47*mod(row,2.)+.47*(msHash(vec2(row,9.))-.5);
 vec2 a=abs(fract(v)-.5);
 float z=min(.5-max(a.x,a.y),(.875-a.x-a.y)*.54);
 float aa=clamp(max(length(dFdx(v)),length(dFdy(v)))*.49,.003,.104);
 return vec3(smoothstep(.020-aa,.069+aa,z),smoothstep(.029,.095,z),msHash(floor(v)+17.23));
}
`;
const color=`
 vec2 msP=msWorld.xz;float msX=msP.x,msZ=msP.y;
 float msBroad=msNoise(msP*.44),msSpeck=msNoise(msP*41.),msStain=msNoise(msP*3.4+3.61);
 float msWest=(1.-smoothstep(.22,3.86,abs(msX+65.04)))*smoothstep(-36.8,-33.6,msZ)*(1.-smoothstep(-22.8,-20.6,msZ));
 float msNorth=(1.-smoothstep(.37,3.49,abs(msZ+32.06)))*smoothstep(-67.7,-64.9,msX)*(1.-smoothstep(-42.14,-39.75,msX));
 float msEast=(1.-smoothstep(.42,3.81,abs(msX+41.97)))*smoothstep(-35.1,-32.4,msZ)*(1.-smoothstep(-22.7,-19.5,msZ));
 float msMask=max(msNorth,max(msWest,msEast))*(1.-smoothstep(.205,.265,msWorld.y));
 float msCenter=msNorth>max(msWest,msEast)?abs(msZ+32.06):min(abs(msX+65.04),abs(msX+41.97));
 float msBed=1.-smoothstep(.12,.76,msCenter+.21*(msStain-.47));
 float msGutter=(1.-smoothstep(.077,.212,abs(msCenter-.63-.132*(msBroad-.38))))*(.55+.45*msStain);
 vec3 msA=msStones(vec2(msZ,-msX)),msB=msStones(vec2(msX+8.7,msZ-.11));
 vec3 msCells=mix(msA,msB,smoothstep(-.14,.15,msNorth-max(msWest,msEast)));
 vec3 msGrout=mix(vec3(.094,.086,.069),vec3(.208,.177,.128),msBroad*.58+msStain*.42);
 vec3 msRock=mix(vec3(.188,.183,.147),vec3(.475,.421,.317),msCells.z*.58+msBroad*.29+msStain*.12);
 msRock*=.89+.22*msSpeck;
 vec3 msWet=vec3(.114,.115,.092)*(.73+.45*msSpeck+.46*msStain);
 vec3 msUnpolished=mix(msGrout,msRock,msCells.x);
 msUnpolished=mix(msUnpolished,msWet,.50*msBed+.39*msGutter);
 float msStrength=msMask*(.88+.11*msBroad);
 diffuseColor.rgb=mix(diffuseColor.rgb,msUnpolished,msStrength);
 float msRelief=(.008*msCells.y-.00372*msGutter+.00062*msStain)*msMask;
`;
const normal=`
 vec3 msDX=dFdx(-vViewPosition),msDY=dFdy(-vViewPosition);
 vec3 msU=cross(msDY,normal),msV=cross(normal,msDX);
 float msDet=dot(msDX,msU);
 vec3 msGrad=sign(msDet)*(dFdx(msRelief)*msU+dFdy(msRelief)*msV);
 if(abs(msDet)>1e-8&&length(msGrad)>1e-10)normal=normalize(abs(msDet)*normal-msGrad);
`;

const courses=[
 // Start near a door and taper around the corner; no uniform rectangle.
 {id:'guild western wall bench',axis:'z',range:[-31.82,-21.37],near:-64.72,far:-67.09,stone:'#8f8974',mortar:'#5e5d4b',seed:167},
 {id:'shared north service return',axis:'x',range:[-66.92,-41.71],near:-31.91,far:-34.20,stone:'#a2957c',mortar:'#6d6553',seed:312},
 {id:'service house east apron',axis:'z',range:[-31.80,-19.75],near:-42.06,far:-38.85,stone:'#a29478',mortar:'#70624e',seed:793,outward:1},
];
const rand=n=>{const k=Math.sin(n*79.731+.41)*41313.137;return k-Math.floor(k);};
function fitRecessedAprons(scene,floorY){
 const d=drafter(),root=new T.Group(),proof=[];
 root.name='Bonded Market aprons with inset runoff strips';
 const height=(x,z)=>{const y=floorY(x,z);return y!==null&&y>=-.061&&y<.201?y:null;};
 for(const p of courses){
  const [start,end]=p.range,st=new T.Color(p.stone),m=new T.Color(p.mortar);
  let flats=0,gutters=0,missing=0;
  const world=(u,v)=>p.axis==='x'?[v,u]:[u,v];
  for(let v=start,row=0;v<end-.12;row++){
   const i=p.seed*641+row*137,stop=Math.min(end,v+.28+.42*rand(i+1)),q=(v+stop-start*2)/(2*(end-start));
   const endWidth=T.MathUtils.smoothstep(q,0,.17)*(1-T.MathUtils.smoothstep(q,.79,1));
   const side=p.outward??-1,near=p.near+side*(.07+.035*Math.sin(v*1.23)),far=near+(p.far-p.near)*(.46+.54*endWidth+(.037*Math.sin(v*.91)));
   const g=near+side*(.52+.055*Math.sin(v*.71)),t=side*.126;
   for(const [ix,[a,b,gutter]] of [[near,g-t,false],[g-t,g+t,true],[g+t,far,false]].entries()){
    const h=i+ix*499;
    const l=Math.min(a,b),r=Math.max(a,b);
    if(r-l<.09||stop-v<.10)continue;
    for(let u=l,j=0;u<r-.092;j++){
     const k=h+j*917,hi=Math.min(r,u+(gutter?r-l:.38+.40*rand(k+44)));
     const A=world(u+.011,v+.011),B=world(hi-.010,stop-.010),x0=Math.min(A[0],B[0]),x1=Math.max(A[0],B[0]),z0=Math.min(A[1],B[1]),z1=Math.max(A[1],B[1]);
     if(x1-x0<.061||z1-z0<.061){u=hi;continue;}
     const cells=[[x0,z0],[x1,z0],[x0,z1],[x1,z1]],ys=cells.map(v=>height(...v));
     if(ys.some(y=>y===null)||Math.max(...ys)-Math.min(...ys)>.061){missing++;u=hi;continue;}
     d.add('road',surf(cells.flatMap(([x,z],j)=>[x,ys[j]+.039,z]),[0,2,1,1,2,3]),m.clone().multiplyScalar(.90+.14*rand(k+8)),null,.017);
     const qz=(gutter?.053:.062)+.009*rand(k+63);
     const tone=st.clone().lerp(m,(gutter?.48:.10)+.24*rand(k+93)).multiplyScalar(.79+.32*rand(k+21));
     if(fitStoneToGround(d,chippedCorners(x0,x1,z0,z1,k),height,qz,tone,k,gutter?'limestone':'road')){
      if(gutter)gutters++;else flats++;
     }else missing++;
     u=hi;
    }
   }
   v=stop;
  }
  if(flats<26||gutters<12)throw Error('Unable to fit Market apron '+[p.id,flats,gutters,missing]);
  proof.push({id:p.id,flags:flats,gutters,skippedUnsupported:missing});
 }
 d.attach(root);scene.add(root);return proof;
}

export function layMarketStreetSaddles({scene,base,floorY}){
 const native=new Map(),generated=[];
 base.traverse(o=>{if(o.isMesh&&nativeNames.includes(o.name)){
  if(native.has(o.name))throw Error('Duplicate street bed '+o.name);
  native.set(o.name,o);
 }});
 if(native.size!==nativeNames.length)throw Error('Original Market street bed changed');
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  if(!o.isMesh||!o.visible||!/^Rebuilt block (road|limestone|clay)$/.test(o.name))return;
  const b=new T.Box3().setFromObject(o);
  if(b.min.y> .22||b.max.y>.36||b.max.x< -69||b.min.x> -38||b.max.z< -36||b.min.z> -20)return;
  generated.push(o);
 });
 const sections=sampleZones.map(p=>{
  const measurements=[];
  for(let i=0;i<7;i++)for(let j=0;j<7;j++){
   const x=T.MathUtils.lerp(...p.x,(i+.5)/7),z=T.MathUtils.lerp(...p.z,(j+.5)/7),mask=streetSaddleWeight(x,z);
   if(mask<.22)continue;
   const y=floorY(x,z);
   if(y===null||y<-.06||y>.205)throw Error('Missing Market footway support '+[p.id,x,z,y]);
   measurements.push([x,y,z]);
  }
  if(measurements.length<20)throw Error('Too little supported Market approach '+p.id);
  return {id:p.id,samples:measurements.length,heightRange:[Math.min(...measurements.map(q=>q[1])),Math.max(...measurements.map(q=>q[1]))]};
 });
 const aprons=fitRecessedAprons(scene,floorY);
 const draws=[...native.values(),...generated];
 for(const o of draws){
  const prior=o.material;
  if(!prior?.isMeshStandardMaterial)throw Error('Unexpected street material '+o.name);
  const m=prior.clone();m.name=prior.name+' · Market wall saddles';
  m.customProgramCacheKey=()=>prior.customProgramCacheKey()+'|market-street-saddles-v1';
  m.onBeforeCompile=(s,r)=>{
   prior.onBeforeCompile.call(prior,s,r);
   s.vertexShader='varying vec3 msWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
       '#include <worldpos_vertex>\n msWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader=glsl+s.fragmentShader.replace('#include <alphamap_fragment>',
       color+'\n#include <alphamap_fragment>').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normal);
  };
  o.material=m;
 }
 return {nativeDonors:nativeNames,generatedDonors:generated.map(o=>o.parent.name+'/'+o.name).sort(),sections,aprons:aprons,maximumRenderLift:.074,nativeGeometryChanged:false,nativeCollisionChanged:false};
}
