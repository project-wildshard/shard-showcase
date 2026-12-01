import * as T from 'three';
import {batch,mat,mesh,seed} from '../bracken-deck/kit.mjs';
const box=o=>new T.Box3().setFromObject(o,true);
const blueprints=[
 ['wsc-prop-133-grey-willow.glb',-12.57,-.058,27.95,.48],
 ['wsc-prop-134-coppercap-deadfall.glb',-12.96,0,29.12,.58]
];
const V=(...p)=>new T.Vector3(...p);
const savedSetting=[-16.0,-9.95,25.18,30.55];
function leafLitter(){
 const g=new T.Group(),colors=['#6a6043','#a48b53','#88744d','#9d6d3b','#6d6e42'].map(c=>{const m=mat(c,.92);m.side=T.DoubleSide;return m});
 const mul=(a,b)=>a+(b-a)*.1;
 for(let i=0;i<186;i++){
  const a=i*2.39996,r=(.12+Math.sqrt(seed(i*81+62))*1.3),x=-12.58+Math.cos(a)*r*1.012,z=28.18+Math.sin(a)*r*1.31;
  const w=.011+seed(i*25)*.033,l=.033+seed(i*76+16)*.061;
  const o=mesh(g,new T.BufferGeometry().setIndex([0,1,2,0,2,3]).setAttribute('position',new T.Float32BufferAttribute([-l,0,0,0,.009,-w,l,.003,0,0,.019,w],3))
  .setAttribute('uv',new T.Float32BufferAttribute([0,.5,.5,0,1,.5,.5,1],2)),colors[i%5],x,-.046,z);
  o.geometry.computeVertexNormals();o.rotation.y=mul(a,i);
 }
 return batch(g);
}
export async function installHabitat({scene,zone,base,obstacles,loader,view}){
 const poses=[];
 const additions=await Promise.all(blueprints.map(async ([n,x,y,z,angle])=>{
  const o= (await loader.loadAsync(new URL(n,import.meta.url).href)).scene;
  o.position.set(x,y,z);o.rotation.y=angle;o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});
  if(n.includes('deadfall'))o.position.y= -.071-box(o).min.y;
  scene.add(o);return o;
 }));
 const litter=leafLitter();litter.traverse(m=>{if(m.isMesh)m.receiveShadow=true});scene.add(litter);
 const other=[...additions,litter];scene.updateMatrixWorld(true);
 const down=V(0,-1,0);
 const cast=(x,y,z,dir,targets,far=2.8)=>new T.Raycaster(V(x,y,z),dir,0,far).intersectObjects(targets,true)[0];
 const occupancy=obstacles.map(box),[lo,hi,zLo,zHi]=savedSetting;
 for(const [i,o] of other.entries()){
  const b=box(o);
  if(b.min.x<lo||b.max.x>hi||b.min.z<zLo||b.max.z>zHi)throw Error('West shoulder envelope exceeded: '+JSON.stringify(b));
  if(i<2){
   const y0=cast(o.position.x,1.35,o.position.z,down,[base],2.1)?.point.y;
   if(y0===undefined||b.min.y>y0+.006)throw Error('Plant not seated on original shoulder');
   for(const k of occupancy)if(b.intersectsBox(k))throw Error('Collides with old fixture '+JSON.stringify(k));
   poses.push({at:o.position.toArray(),aabb:[b.min.toArray(),b.max.toArray()].map(v=>v.map(x=>+x.toFixed(4))),floorY:+y0.toFixed(4)});
  }
 }
 let kept=0,clear=0;
 for(const lane of [-5,5])for(let j=0;j<81;j++)for(const offset of [-1.44,-.72,0,.72,1.44]){
  const z=6+j*.50,x=lane+offset,a=cast(x,1.70,z,down,zone),b=cast(x,1.70,z,down,[...zone,...other]);
  if(!a||!b||a.object!==b.object||Math.abs(a.distance-b.distance)>1e-6)throw Error('Original lane floor altered '+[x,z]);
  kept++;
 }
 for(let j=0;j<81;j++)for(const y of [.18,.92,1.76]){
  const z=6+j*.50;
  if(cast(-8.95,y,z,V(1,0,0),other,17.9))throw Error('Habitat interrupts lane cross-section '+z);
  clear++;
 }
 return {view,retainedFloorSamples:kept,unchangedLaneSections:clear,shoulderBounds:savedSetting,obstacleBounds:occupancy.length,poses};
}
