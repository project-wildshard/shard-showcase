import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const rand=i=>{const v=Math.sin(i*71.731+.31)*42915.722;return v-Math.floor(v);};
const rows=4,contour=[.06,.78,1,.69,.012];
export function terraceLeaf(base,angle,length,width,key){
 const forward=V(Math.cos(angle),.18+rand(key+9)*.49,Math.sin(angle)).normalize();
 const lateral=V(-forward.z,0,forward.x).normalize(),top=V(0,1,0);
 const bank=(rand(key+11)-.5)*1.15; lateral.applyAxisAngle(forward,bank);
 top.crossVectors(lateral,forward).normalize();
 const verts=[],tris=[];
 for(let i=0;i<=rows;i++){
  const u=i/rows;
  const center=V(...base).addScaledVector(forward,length*u);
  center.y+=length*(.16*Math.sin(Math.PI*u)-.27*u*u);
  for(let j=-1;j<=1;j++){
   const serration=1+(rand(key+i*59+j*2)-.5)*.18;
   const p=center.clone().addScaledVector(lateral,j*width*contour[i]*serration)
     .addScaledVector(top,(j===0?.078:-.076)*contour[i]*length);
   verts.push(...p.toArray());
  }
  if(i){
   const k=(i-1)*3;
   tris.push(k,k+3,k+1,k+1,k+3,k+4,k+1,k+4,k+2,k+2,k+4,k+5);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3));
 g.setIndex(tris);g.computeVertexNormals();
 return g;
}
const coreLabel=o=>/layered[ _]+asymmetric[ _]+crown[ _]+cores/i.test(o.name);
export const isOakCrownCore=o=>o.isMesh&&coreLabel(o);
export function oakCoreInfo(src){
 let coreNodes=0,coreMeshes=0;
 src.traverse(o=>{
  if(coreLabel(o)&&!coreLabel(o.parent??{name:''}))coreNodes++;
  if(isOakCrownCore(o))coreMeshes++;
 });
 if(!coreNodes||!coreMeshes)throw Error('Archived crown cores not found');
 return {coreNodes,coreMeshes};
}
