import * as T from 'three';
import {finish,anchorWeave} from './garment-finish.mjs';

export const OXBOW='ink-cartographer-pants-oxbow';
const {smoothstep:sm}=T.MathUtils;
export function oxbowTwill(top){
 const mat=finish(0x8f583d,'linen');
 mat.userData.oxbow=true;mat.userData.oxbowTop=top??null;return mat;
}
export function seatOxbowWaist([x,y,z],restY,L,top){
 if(!top)return [x,y,z];
 const covered=['tide-physician-body-0','thornrunner-body-0','glass-oracle-body-0','ink-cartographer-body-0'].includes(top);
 const crown=sm(restY,-.620,-.490),back=1-sm(z,-.065,.063);
 // Lower and recess only the portion buried under a long top, with extra
 // ease at its back sweep. The belt is still present and unchanged alone.
 const k=crown*(covered?1:.55),depth=(.055+.136*back)*k,side=(.108+.025*back)*k;
 return[x*(1-side),y-(.014+.023*back)*L*k,.012+(z-.012)*(1-depth)];
}

export function tuckOxbowAnkle([x,y,z],L,boots){
 if(!boots)return [x,y,z];
 const thorn=boots.startsWith('thornrunner-boots-'),marshal=boots.startsWith('salt-marshal-boots-'),oracle=boots.startsWith('glass-oracle-boots-');
 const lip=thorn?-.171:marshal?-.157:oracle?-.235:-.202;
 const touch=sm(-y/L,-lip-(thorn?.076:.057),-lip-(thorn?.012:.004));
 const low=sm(-y/L,-lip,.395),cx=.0015*(1-low),cz=.002+.002*low;
 const rx=T.MathUtils.lerp(thorn?.042:marshal?.049:.046,thorn?.028:.033,low);
 const rz=T.MathUtils.lerp(thorn?.050:marshal?.062:.055,thorn?.034:.039,low);
 const span=Math.hypot((x-cx)/rx,(z-cz)/rz);
 const cap=span>1?1/span:1;
 return [cx+(x-cx)*(1-touch*(1-cap)),y,cz+(z-cz)*(1-touch*(1-cap))];
}

export function oxbowLayerField(layer,x,y,z){
 const waist=(y+.491)-.028*z;
 if(layer==='waist')return Math.min(.026-waist,waist+.031);
 if(layer==='binding')return Math.min(.026-waist,waist-.004);
 if(layer==='welt')return Math.min(z-.021,Math.min(.045-x,x+.048),Math.min(-.489-y,y+.510));
 const t=(-y-.686)/.411;
 const center=.154+.080*t-.018*Math.sin(2*Math.PI*t);
 const midZ=.033-.063*t;
 const oval=1-((t-.51)/.485)**2-((Math.abs(x)-center)/(.026+.024*Math.sin(Math.PI*t)))**2-((z-midZ)/.080)**2;
 return layer==='stitch'?Math.min(oval,.092-oval):oval;
}
function cutFace(weights,field){
 const verts=weights.map(w=>({w,d:field(w)})),result=[];
 for(let i=0;i<verts.length;i++){
  const a=verts[i],b=verts[(i+1)%verts.length];
  if(a.d>=0)result.push(a.w);
  if((a.d>=0)!==(b.d>=0)){
   const t=a.d/(a.d-b.d);result.push(a.w.map((w,j)=>w+(b.w[j]-w)*t));
  }
 }
 return result;
}

export function bindOxbowLayers(host,rest){
 const base=host.geometry,index=base.index.array;
 anchorWeave(host,rest);
 const layers=[];
 for(const [name,color,finishType,height] of [
  ['waist',0x213a32,'waxed',.0042],['binding',0x547263,'linen',.006],['welt',0x554235,'waxed',.0085],
  ['panel',0x593a2f,'waxed',.0017],['stitch',0x7e5c42,'linen',.00225]
 ]){
  const mat=finish(color,finishType),samples=[],flat=[];
  for(let i=0;i<index.length;i+=3){
   const ids=[index[i],index[i+1],index[i+2]];
   const interp=(weights,k)=>ids.reduce((sum,id,q)=>sum+weights[q]*rest[id*3+k],0);
   const weights=[[1,0,0],[0,1,0],[0,0,1]];
   const waist=w=>interp(w,1)+.491-.028*interp(w,2);
   let cut;
   if(name==='waist'||name==='binding')cut=cutFace(cutFace(weights,w=>.026-waist(w)),w=>waist(w)+(name==='waist'?.031:-.004));
   else if(name==='welt'){
    cut=weights;
    for(const f of [w=>interp(w,2)-.021,w=>.045-interp(w,0),w=>interp(w,0)+.048,w=>-.489-interp(w,1),w=>interp(w,1)+.510])cut=cutFace(cut,f);
   }else if(name==='stitch'){
    const oval=w=>oxbowLayerField('panel',interp(w,0),interp(w,1),interp(w,2));
    cut=cutFace(cutFace(weights,oval),w=>.092-oval(w));
   }else cut=cutFace(weights,w=>oxbowLayerField(name,interp(w,0),interp(w,1),interp(w,2)));
   for(let j=1;j<cut.length-1;j++)for(const weights of [cut[0],cut[j],cut[j+1]]){
    samples.push({ids,weights});for(let k=0;k<3;k++)flat.push(ids.reduce((v,id,q)=>v+weights[q]*rest[id*3+k],0));
   }
  }
  const out=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(new Float32Array(samples.length*3),3))
   .setAttribute('normal',new T.BufferAttribute(new Float32Array(samples.length*3),3));
  const mesh=new T.Mesh(out,mat);mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.name='Oxbow / physically cut '+name;
  host.add(mesh);anchorWeave(mesh,Float32Array.from(flat));
  layers.push({out,samples,height});
 }
 const points=base.attributes.position,p=new T.Vector3(),n=new T.Vector3(),t=new T.Vector3();
 return ()=>{
  const normals=base.attributes.normal;
  for(const {out,samples,height} of layers){
   const buffer=out.attributes.position,reliefNormals=out.attributes.normal;
   for(let i=0;i<samples.length;i++){
    const {ids,weights}=samples[i];p.set(0,0,0);n.set(0,0,0);
    for(let j=0;j<3;j++){
     p.addScaledVector(t.fromBufferAttribute(points,ids[j]),weights[j]);n.addScaledVector(t.fromBufferAttribute(normals,ids[j]),weights[j]);
    }
    n.normalize();reliefNormals.setXYZ(i,n.x,n.y,n.z);
    p.addScaledVector(n,height);buffer.setXYZ(i,p.x,p.y,p.z);
   }
   buffer.needsUpdate=true;reliefNormals.needsUpdate=true;
  }
 };
}
