import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';
const C=x=>new T.Color(x);
const R=k=>{const y=Math.sin(k*92.871+.19)*39293.29;return y-Math.floor(y);};
const V=(x,y,z)=>new T.Vector3(x,y,z),X=-95,Z=60,MIN=6.245,W=6.10;
const M=new T.Matrix4().makeTranslation(X,0,Z);
export function fitParkVault({scene,base,floorY}){
 const beam=base.getObjectByName('east_south_walls_and_three_gates_2');
 if(!beam?.isMesh)throw Error('Park threshold no longer matches the source header mesh');
 const ray=new T.Raycaster(),heads=[],feet=[];
 for(const x of [-5.89,-3.4,0,3.4,5.89])for(const z of [-.6,0,.6]){
  ray.set(V(X+x,5.90,Z+z),V(0,1,0));ray.far=.97;
  const low=ray.intersectObject(beam,false)[0];
  ray.set(V(X+x,7.9,Z+z),V(0,-1,0));ray.far=1.36;
  const high=ray.intersectObject(beam,false)[0];
  if(!low||!high||Math.abs(low.point.y-MIN)>.007||Math.abs(high.point.y-6.995)>.007)throw Error('Park source clear span moved');
  heads.push([x,z,low.point.y,high.point.y]);
 }
 for(const x of [-2.2,-1.1,0,1.1,2.2])for(const z of [-2.63,-1.13,0,1.13,2.6]){
  const y=floorY(X+x,Z+z);
  if(y===null||y<-.09||y>.29)throw Error('Park threshold original grade missing');
  feet.push([X+x,y,Z+z]);
 }
 const g=beam.geometry,p=g.attributes.position,ix=g.index,local=V(0,0,0),keep=[];
 let cut=0;
 for(let i=0;i<(ix?.count??p.count);i+=3){
  const ids=[0,1,2].map(j=>ix?ix.getX(i+j):i+j);
  const candidates=ids.map(i=>local.fromBufferAttribute(p,i).applyMatrix4(beam.matrixWorld).toArray());
  if(candidates.every(([x,y,z])=>Math.abs(x-X)<=W+.003&&Math.abs(z-Z)<.88&&y>=MIN-.006&&y<=7.001)){cut++;continue;}
  keep.push(...ids);
 }
 if(cut!==12)throw Error('Unexpected Park header triangle count '+cut);
 beam.geometry=g.clone();beam.geometry.setIndex(keep);
 let labels=0;
 base.traverse(o=>{
  if(!o.isMesh||!/park[^a-z]*gate/i.test(o.name))return;
  if(o.getWorldPosition(V(0,0,0)).distanceTo(V(X,6.6,60.89))<.10){o.visible=false;labels++;}
 });
 if(labels!==1)throw Error('Park original inscription missing');
 const d=drafter(),root=new T.Group();
 root.name='Park Gate narrow stone voussoir vault beneath the kept slate gable';
 const ash=C('#a29780'),shade=C('#817763'),joints=C('#726c61'),dress=C('#b0a38a');
 const tone=(k,m=1)=>ash.clone().lerp(shade,.14+.39*R(k)).multiplyScalar(m*(.88+.22*R(k+71)));
 const rise=.613,span=t=>[W*Math.cos(t),MIN+rise*Math.sin(t)];
 const major=(t,k)=>[(W+.085)*Math.cos(t),MIN+.184+(.851+k)*Math.sin(t)];
 let stones=0,backing=0,min=Infinity;
 const add=(mode,poly,a,b,c)=>{
  const g=prism(poly,a,b);g.computeBoundingBox();
  if(g.boundingBox.min.x<W-.002&&g.boundingBox.max.x> -W+.002){
   if(g.boundingBox.min.y<MIN-.0001)throw Error('Park vault lowers original mouth');
   min=Math.min(min,g.boundingBox.min.y);
  }
  d.add(mode,g,c,M,.023);
 };
 const count=21;
 for(let i=0;i<count;i++){
  const a=i*Math.PI/count,b=(i+1)*Math.PI/count,c=(a+b)/2,k=.032*R(i*115);
  const pa=span(a),pb=span(b),A=major(a,k),B=major(b,k);
  add('limestone',[pa,pb,B,A],-.964,.964,joints);
  for(const side of [-1,1]){
   const l=a+.003,r=b-.003,f=1.044+R(i*13+side)*.037;
   add('limestone',[span(l),span(c),span(r),major(r,k),major(c,k+.015),major(l,k)],Math.min(side*.938,side*f),Math.max(side*.938,side*f),tone(i*383+side,i===10?1.10:1));stones++;
   const k0=.982+.027*R(i*191+side);
   add('limestone',[A,B,[B[0],Math.max(7.30,A[1]+.031,B[1]+.031)],[A[0],Math.max(7.30,A[1]+.031,B[1]+.031)]],Math.min(side*.942,side*k0),Math.max(side*.942,side*k0),tone(i*105+side,.95));backing++;
  }
 }
 for(const side of [-1,1])for(const front of [-1,1]){
  const c=side*6.43,a=front*.881,b=front*1.137;
  for(const [i,[y,h,w]] of [[5.981,.226,.822],[6.198,.206,.816],[6.422,.188,.782],[6.638,.194,.684],[6.854,.201,.631]].entries()){
   const x1=side>0?Math.max(6.105,c-w/2):c-w/2,x2=side<0?Math.min(-6.105,c+w/2):c+w/2;
   const p=[[x1+.034,y-h*.5],[x2-.031,y-h*.5],[x2,y-h*.27],[x2-.012,y+h*.32],[x2-.049,y+h*.5],[x1+.024,y+h*.5],[x1,y+h*.28],[x1,y-h*.23]];
   add('limestone',p,Math.min(a,b),Math.max(a,b),dress.clone().lerp(shade,.22+.19*R(i+front*11)));
  }
 }
 // Mount a compact bronze frieze against the stone below the existing gable.
 const cv=document.createElement('canvas'); cv.width=480;cv.height=83;
 const ctx=cv.getContext('2d');ctx.fillStyle='#4d5448';ctx.fillRect(0,0,480,83);
 ctx.strokeStyle='#c6b889';ctx.lineWidth=2;ctx.strokeRect(6,6,468,71);
 ctx.font='bold 37px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#e1d1a7';
 ctx.fillText('P A R K   G A T E',240,44);
 const plaque=new T.CanvasTexture(cv);plaque.colorSpace=T.SRGBColorSpace;
 const batches=d.attach(root);
 for(const sign of [-1,1]){
  const mesh=new T.Mesh(new T.PlaneGeometry(1.91,.298),new T.MeshStandardMaterial({map:plaque,roughness:.72,metalness:.12}));
  mesh.position.set(X,7.074,Z+sign*1.104);mesh.rotation.y=sign>0?0:Math.PI;mesh.receiveShadow=true;root.add(mesh);
 }
 scene.add(root);
 return {sourceMinimum:MIN,minimumNewSpan:min,sourceWidth:12,sourceRoofKept:true,cut,labels,stones,backing,heads,feet,batches,nativeGeometryChanged:false,nativeCollisionChanged:false,visualOnly:true};
}
