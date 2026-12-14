import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const lines=[
 {side:-1,start:24,end:42,offset:7.34,curve:.45,name:'Forge-side west collector'},
 {side:1,start:45,end:61,offset:7.60,curve:.52,name:'Aqueduct east runoff seat'},
 {side:-1,start:68,end:83,offset:7.58,curve:.38,name:'Pass-side gravel catchway'}
];
const C=x=>new T.Color(x),L=T.MathUtils.lerp;
const rock=['#615f50','#746e59','#716e60','#807a63'].map(C);
const moss=C('#5c6650'),bronze=C('#504e45');

export function addEastRoadWatercatchRunnels(scene,sampleEast) {
 const terrain=scene.getObjectByName('Clipped existing East road terrain');
 if(!terrain?.isMesh||typeof sampleEast!=='function')throw Error('The original East terrain and signed sampler are required');
 const origin=terrain.geometry,group=new T.Group();
 group.name='Ironwash · three roadside runoff catchways';
 const build=drafter(),water=[],indices=[],uvs=[],rows=[];
 let closest=Infinity;
 for(const [i,c] of lines.entries()){
  const at=[],N=Math.ceil((c.end-c.start)/.53);let probes=0;
  for(let j=0;j<=N;j++){
   const t=j/N,x=L(c.start,c.end,t);
   const curve=c.curve*Math.sin(Math.PI*t)+.095*Math.sin(x*1.1+i);
   let z,w,feet;
   // Water naturally pinches where the unmodified rock bank steepens.
   for(const [inset,width] of [[0,.56],[.17,.41],[i===0?.29:i===1?.27:.28,.32]]){
    z=c.side*(c.offset+curve-inset);w=width+(width>.4?.08:.065)*Math.sin(t*7.6+i);
    feet=[z-w-.30,z-w,z,z+w,z+w+.30].map(a=>{probes++;return sampleEast(x,a);});
    if(feet.every(Number.isFinite)&&Math.max(...feet)-Math.min(...feet)<=.38)break;
   }
   if(feet.some(a=>!Number.isFinite(a))||Math.max(...feet)-Math.min(...feet)>.38)throw Error('Native catchway support invalid at '+[x,z]);
   const y=Math.max(feet[1],feet[2],feet[3])+.026;
   const opening=Math.abs(z)-w-.26;
   if(opening<6.35)throw Error('Catchway would occupy the original road');
   closest=Math.min(closest,opening);
   at.push({x,y,z,w,feet,t});
  }
  const wetStart=water.length/3;
  for(const [j,p] of at.entries()){
   const f=p.w*(.69+.31*Math.sin(Math.PI*p.t)**.33),yy=p.y+.004*Math.sin(j*2.1+i);
   water.push(p.x,yy,p.z-f,p.x,yy,p.z+f);uvs.push(0,p.x,1,p.x);
   if(j){
    const k=wetStart+j*2;
    indices.push(k-2,k-1,k,k,k-1,k+1);
    const q=at[j-1];
    for(const side of [-1,1]){
     const u=q.z+side*(q.w+.105),v=p.z+side*(p.w+.105);
     const qa=[q.x,q.y+.12,q.z+side*q.w],pa=[p.x,p.y+.12,p.z+side*p.w];
     const qr=[q.x,q.feet[side>0?4:0]+.021,u+side*.18],pr=[p.x,p.feet[side>0?4:0]+.021,v+side*.18];
     const f=[...qa,...pa,...pr,...qr];
     build.add('limestone',surf(f,side===1?[0,2,1,0,3,2]:[0,1,2,0,2,3]),rock[(j+i*3)%4].clone().lerp(moss,.22+.15*Math.cos(j*.64)),null,.04,j+c.start);
     if(j%9===1&&p.t>.12&&p.t<.85){
      const start=[q.x,q.y+.045,u+side*.14],end=[p.x,p.y+.055,v+side*.18];
      build.bar('limestone',start,end,.125,.21,rock[(j+2)%4]);
     }
    }
   }
  }
  for(const [j,p] of [[0,at[0]],[1,at.at(-1)]]){
   const z=p.z,y=p.y,t=p.x;
   build.box('limestone',.30,.225,p.w*2+.37,t,y+.075,z,rock[(i+j)%4]);
   for(let g=0;g<5;g++){
    const dz=(g-2)*p.w*.29;
    build.bar('iron',[t-.26,y+.11,z+dz],[t+.29,y+.11,z+dz],.025,.041,bronze);
   }
  }
  rows.push({name:c.name,length:c.end-c.start,terrainChecks:probes,nativeRoadKept:true});
 }
 const g=surf(water,indices,uvs),u={value:0};
 const m=new T.MeshStandardMaterial({color:'#729a90',roughness:.29,metalness:.12,emissive:'#274740',emissiveIntensity:.19,side:T.DoubleSide,
   vertexColors:false,transparent:false});
 m.customProgramCacheKey=()=> 'ironwash-catchway-shallow-motion-v1';
 m.onBeforeCompile=s=>{
  s.uniforms.catchwayFlowClock=u;
  s.vertexShader='varying vec2 catchUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n catchUV=uv;');
  s.fragmentShader='uniform float catchwayFlowClock; varying vec2 catchUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float runWave=.5+.5*sin(catchUV.y*12.+catchUV.x*17.-catchwayFlowClock*5.1);
   float edg=pow(clamp(abs(catchUV.x-.5)*2.,0.,1.),4.);
   float glint=.5+.5*sin(catchUV.y*22.+catchUV.x*32.+1.6*sin(catchUV.y*7.-catchwayFlowClock*4.5));
   diffuseColor.rgb*=.68+.31*runWave+.19*glint+.13*edg;
  `);
 };
 const sheet=new T.Mesh(g,m);
 sheet.name='Shallow traveling water between real collector lips';sheet.receiveShadow=true;
 group.add(sheet);
 const made=build.attach(group);scene.add(group);
 return {root:group,time(t){u.value=t;},toggle(on){
  if(terrain.geometry!==origin)throw Error('Native East terrain is not the original');
  group.visible=!!on;
 },receipt:{rows,metres:rows.reduce((n,c)=>n+c.length,0),realTerrainChecks:rows.reduce((n,c)=>n+c.terrainChecks,0),
  closestRoadCenter:Math.round(closest*1000)/1000,originalRoadAndTerrainUnchanged:true,
  addedDraws:Object.keys(made).length+1,addedColliders:0,visualRunoffNotNewGameplay:true}};
}
