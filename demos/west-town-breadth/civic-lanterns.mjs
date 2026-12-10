import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
const V=(...v)=>new T.Vector3(...v),D=(x,y)=>new T.Vector2(x,y),C=c=>new T.Color(c);
const sites=[[-54,-18],[-18,-18],[-54,18],[-18,18]];
export function remakeCivicLanterns({scene,base,floorY}){
 const original=[];
 base.traverse(o=>{
  if(o.isMesh&&/plaza.?four.?stands.?three.?stalls/i.test(o.name)&&/^W0b (iron|gold)/i.test(o.material.name))original.push(o);
 });
 if(original.length!==2)throw Error('Missing original plaza posts and heads');
 const ray=new T.Raycaster(),anchors=[];
 for(const [x,z] of sites){
  ray.set(V(x,5.1,z),V(0,-1,0));ray.far=.92;
  const hit=ray.intersectObjects(original,false)[0];
  if(!hit||Math.abs(hit.point.y-4.68)>.02)throw Error('Original lantern roof displaced');
  const feet=[];
  for(const ox of [-.21,0,.21])for(const oz of [-.21,0,.21]){
   const y=floorY(x+ox,z+oz);
   if(y===null||y<-.08||y>.28)throw Error('Missing original lantern foundation');
   feet.push([x+ox,y,z+oz]);
  }
  anchors.push({x,z,sourcePeak:hit.point.y,feet});
 }
 const cuts=[];
 for(const o of original){
  const g=o.geometry,p=g.attributes.position,ix=g.index,keep=[],counts=sites.map(()=>0);
  for(let j=0;j<(ix?.count??p.count);j+=3){
   const ids=[0,1,2].map(i=>ix?ix.getX(j+i):j+i);
   const world=ids.map(i=>V(0,0,0).fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld));
   const n=sites.findIndex(([x,z])=>world.every(v=>Math.abs(v.x-x)<.401&&Math.abs(v.z-z)<.401&&v.y>=-.008&&v.y<=4.686));
   if(n>=0)counts[n]++;else keep.push(...ids);
  }
  if(counts.some(n=>n!==(/^W0b iron/i.test(o.material.name)?24:12)))throw Error('Unexpected original civic fixture mesh count '+counts);
  if(keep.length){o.geometry=g.clone();o.geometry.setIndex(keep);}else o.visible=false;
  cuts.push({material:o.material.name,counts,unrelatedTriangles:keep.length/3});
 }
 const root=new T.Group(),d=drafter();
 root.name='Four original plaza lights rebuilt as cast-iron and bronze lanterns';
 const iron=C('#3d433f'),steel=C('#555950'),bronze=C('#827254'),glass=C('#b2a181'),copper=C('#67624b');
 const count=8,rot=Math.PI/8,amp=(i,r,y)=>[r*Math.cos(rot+i*2*Math.PI/count),y,r*Math.sin(rot+i*2*Math.PI/count)];
 let pans=0,frames=0,peak=0,safeBase=0;
 for(const [i,{x,z}] of anchors.entries()){
  const t=new T.Matrix4().makeTranslation(x,0,z),cold=iron.clone().lerp(steel,.11+i*.045);
  const lay=(m,g,c)=>{g.computeBoundingBox();peak=Math.max(peak,g.boundingBox.max.y);d.add(m,g,c,t,.029);};
  const lathe=(m,points,c)=>lay(m,new T.LatheGeometry(points.map(p=>D(...p)),10),c);
  lathe('iron',[[0,.003],[.149,.003],[.149,.12],[.132,.17],[.119,.18],[.119,.255],[.097,.273],[.081,.35],[.078,.43],[.062,.46],[.061,.53],[.079,.548],[.079,.611],[.071,.64],[.071,.68],[.056,3.52],[.052,3.62],[.060,3.75],[.076,3.77],[.075,3.83],[.063,3.86],[.052,3.92],[0,3.92]],cold);
  safeBase=Math.max(safeBase,.149);
  for(const [y,w,u] of [[.33,.095,.044],[.60,.08,.041],[3.68,.076,.036],[3.878,.095,.042]]){
   lay('iron',new T.CylinderGeometry(w*.91,w,u,10).translate(0,y,0),bronze.clone().lerp(steel,.39));
  }
  const lo=4.001,hi=4.458,bl=.169,tp=.255;
  for(let j=0;j<count;j++){
   const a=amp(j,bl,lo),b=amp(j+1,bl,lo),c=amp(j,tp,hi),e=amp(j+1,tp,hi);
   // Outward-facing octagonal glass with a narrower transparent-looking edge.
   lay('glass',surf([...a,...b,...c,...e],[0,2,1,1,2,3]),glass.clone().lerp(bronze,(i%2?.29:.19)+.07*Math.cos(j*2.14)));
   d.bar('iron',a,c,.035,.035,bronze,t);frames++;
   d.bar('iron',a,b,.039,.043,steel,t);
   d.bar('iron',c,e,.047,.045,copper,t);
   pans++;
  }
  lathe('iron',[[0,3.911],[.086,3.911],[.103,3.956],[.171,3.991],[.177,4.029],[0,4.029]],cold);
  lathe('iron',[[0,4.456],[.264,4.456],[.266,4.509],[.213,4.555],[.174,4.57],[.104,4.638],[.063,4.65],[.038,4.647],[.028,4.679],[0,4.679]],cold.clone().lerp(copper,.25));
  lay('oak',new T.CylinderGeometry(.055,.074,.055,8).translate(0,4.088,0),bronze);
  const inner=C('#bda678');lay('linen',new T.SphereGeometry(.073,8,6).scale(.68,1.34,.68).translate(0,4.219,0),inner);
 }
 if(peak>4.684||pans!==32||safeBase>.163)throw Error('New lanterns exceed source envelope');
 const batches=d.attach(root);scene.add(root);
 return {anchors,cuts,pans,frames,peak,safeBase,batches,visualOnly:true,postsAtSource:true,nativeCollisionChanged:false,lightRigChanged:false};
}
