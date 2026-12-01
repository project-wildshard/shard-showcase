import * as T from 'three';
const names=['wsc-prop-131-saffron-bolt-rack.glb','wsc-prop-132-dyeguild-swatch-frame.glb'];
const height=1.111;
const receptacles=[
 {x:0,z:0, feet:[[-.629,-.032,.082,.424],[.266,-.032,.082,.424]]},
 {x:.513,z:.033, feet:[[-.126,-.042,.045,.266],[.126,-.042,.045,.266]]}
];
export async function installTextiles({scene,stall,loader,view}){
 const additions=await Promise.all(names.map(async n=>(await loader.loadAsync(new URL(n,import.meta.url).href)).scene));
 for(const [i,o] of additions.entries()){
  const p=receptacles[i];o.position.set(p.x,height,p.z);o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});
  stall.add(o);
 }
 scene.updateMatrixWorld(true);
 const [bounds,feet]=[[],[]];
 const inv=stall.matrixWorld.clone().invert();
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const hit=(x,y,z,d,objects)=>{
  const origin=stall.localToWorld(V(x,y,z)),dir=V(...d).transformDirection(stall.matrixWorld);
  return new T.Raycaster(origin,dir,0,d[2]?3.25:3.8).intersectObjects(objects,true)[0];
 };
 const donorChildren=stall.children.filter(c=>!additions.includes(c));
 for(const [i,o] of additions.entries()){
  const b=new T.Box3();o.traverse(m=>{
   if(!m.isMesh)return;
   const pos=m.geometry.getAttribute('position'),q=V(0,0,0);
   for(let j=0;j<pos.count;j++)b.expandByPoint(q.fromBufferAttribute(pos,j).applyMatrix4(m.matrixWorld).applyMatrix4(inv));
  });
  if(b.min.x<-.72||b.max.x>.72||b.min.z<-.37||b.max.z>.37||b.min.y<1.11||b.max.y>1.516)throw Error('Counter envelope: '+JSON.stringify(b));
  bounds.push([b.min.toArray(),b.max.toArray()].map(v=>v.map(c=>+c.toFixed(5))));
  const {x,z,feet:f}=receptacles[i];
  for(const [u,v,w,r] of f){
   let got=0,min=Infinity,max=0;
   for(let j=0;j<9;j++)for(let k=0;k<13;k++){
    const a=x+u+(j/8-.5)*w,c=z+v+(k/12-.5)*r;
    const d=hit(a,1.38,c,[0,-1,0],donorChildren);
    const n=hit(a,1.105,c,[0,1,0],[o]);
    if(!d||!n||Math.abs(n.point.applyMatrix4(inv).y-height)>.0001)continue;
    const y=d.point.applyMatrix4(inv).y;
    if(Math.abs(y-1.109)>.0011)continue;
    const gap=height-y;min=Math.min(min,gap);max=Math.max(max,gap);got++;
   }
   if(got<89||min<0||max>.0031)throw Error('Unseated counter pad: '+JSON.stringify({u,v,got,min,max}));
   feet.push({matches:got,total:117,gap:[+min.toFixed(5),+max.toFixed(5)]});
  }
 }
 let routeSamples=0;
 for(let i=0;i<38;i++)for(const h of [.16,.6,1.18,1.40,1.73]){
  const x=-2.7+5.4*i/37;
  const newHit=hit(x,h,3.9,[0,0,-1],additions);
  if(newHit)throw Error('Shelf crossed the aisle '+[x,h]);
  routeSamples++;
 }
 return {view,style:'Saffron Bolt',assetIds:['WSC-PROP-131','WSC-PROP-132'],stage:[-9.9,0,4.2,.24],counterInsertY:height,bounds,feet,routeSamples};
}
