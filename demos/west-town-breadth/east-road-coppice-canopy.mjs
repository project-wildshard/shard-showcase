import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),L=T.MathUtils.lerp,TAU=2*Math.PI;
const H=(a,b)=>{const n=Math.sin(a*139.731+b*105.519+18.281)*43271.193;return n-Math.floor(n);};
const families=[
 {x:[18,32],z:[12.2,19.2],side:-1,count:3,species:0},
 {x:[28,43],z:[14.4,21.3],side:1,count:3,species:1},
 {x:[38,54],z:[12.8,19.2],side:-1,count:3,species:0},
 {x:[44,55],z:[11.6,18.1],side:1,count:2,species:2},
 {x:[69,82],z:[12.3,19.4],side:-1,count:3,species:2},
 {x:[71,88],z:[11.9,15.1],side:1,count:2,species:1},
];
const dyes=[
 ['#294031','#355341','#43664c','#557856','#788b5d'],
 ['#3c5239','#526346','#6c794c','#839264','#9a9e68'],
 ['#304c42','#486956','#5e7c66','#78977c','#93a68a']
].map(a=>a.map(C));
const bark=['#554c40','#655846','#7c6a51','#948462'].map(C);
function packet(seed,species){
 const p=[],rgb=[],ix=[];
 const put=(q,c)=>{const i=p.length/3;p.push(...q.toArray());rgb.push(...c.toArray());return i;};
 const n=species===1?141:122,col=dyes[species];
 for(let i=0;i<n;i++){
  const id=seed*177+i,y=1-2*(i+.51)/n,r=Math.sqrt(1-y*y),a=i*2.399963+.19*H(id,7);
  const limb=.79+.17*Math.cos(5.03*a+3.12*y),radius=limb*(.56+.41*H(id,9)**.47);
  const leaf=V(Math.cos(a)*r*radius,y*radius*(species===2?.92:.76),Math.sin(a)*r*radius),rot=a+H(id,33)*TAU;
  const dir=V(Math.cos(rot),-.13+.35*H(id,29),Math.sin(rot)).normalize(),side=V(-dir.z,.33,dir.x).normalize();
  const len=.125+.182*H(id,43),wide=len*(species===2?.30:.58)*(.60+.36*H(id,71));
  const tint=col[ Math.min(4, Math.floor(H(id,15)*4.5)) ].clone().multiplyScalar(.76+.30*H(id,21)+.137*y);
  const ring=[[-1,0],[-.55,-.56],[.19,-.86],[.64,-.42],[1,0],[.48,.63],[-.29,.62],[-.67,.40]];
  const f=ring.map(([x,z])=>put(leaf.clone().addScaledVector(dir,len*x).addScaledVector(side,wide*z),tint));
  const j=put(leaf.clone().add(V(0,wide*.30,0)),tint.clone().multiplyScalar(1.148));
  for(let k=0;k<8;k++)ix.push(f[k],f[(k+1)%8],j);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(ix);
 g.computeVertexNormals();g.computeBoundingSphere();return g;
}
export function buildEastRoadCoppiceCanopy(scene){
 const terrain=scene.getObjectByName('Clipped existing East road terrain'),outer=scene.getObjectByName('East Valley panorama · two flanks of broadleaf terraces');
 if(!terrain?.isMesh||!outer?.isGroup)throw Error('Original clipped East terrain and the existing outer orchards are required');
 scene.updateMatrixWorld(true);
 const geometry=terrain.geometry,ray=new T.Raycaster(V(0,11,0),V(0,-1,0),0,13);
 const obstacles=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===terrain||o.isInstancedMesh||!/oak|fir|pine|guard|shed|forge|furnace|ironwood|wall|roof|bridge|structure|aqueduct|planting table/i.test(o.name+' '+o.parent?.name))return;
  const bb=new T.Box3().setFromObject(o,true),s=bb.getSize(V());
  if(bb.max.x<12||bb.min.x>91||bb.min.z>25||bb.max.z< -25||bb.max.y<1.23||s.x>34||s.z>37)return;
  obstacles.push(bb);
 });
 let rays=0,minimum=Infinity,freeSky=Infinity,skipped=0;
 const bough=[],sprays=[[],[],[]],seats=[],ledger=[];
 function sample(x,z){
  ray.ray.origin.set(x,11,z);rays++;
  return ray.intersectObject(terrain,false)[0]?.point.y??null;
 }
 for(const [i,site] of families.entries()){
  let finished=0;
  for(let j=0;j<site.count*70&&finished<site.count;j++){
   const k=i*1521+j,x=L(...site.x,H(k,7)),z=site.side*L(...site.z,H(k,9));
   const tall=5.3+4.8*H(k,29)**1.45,span=1.25+tall*.29;
   if(Math.abs(x-64.6)<5.31||Math.abs(z)-span<7.45||seats.some(p=>Math.hypot(p.x-x,p.z-z)<4.2)||obstacles.some(b=>x>b.min.x-1.25&&x<b.max.x+1.25&&z>b.min.z-1.45&&z<b.max.z+1.45)){
    skipped++;continue;
   }
   const p=sample(x,z),others=[sample(x+.27,z+.37),sample(x-.32,z+.24),sample(x-.29,z-.42)];
   if(p===null||p<-.31||p>4.7||others.some(q=>q===null||Math.abs(q-p)>.39)){skipped++;continue;}
   const root=V(x,p-.044,z),lay=.51*(H(k,13)-.47),bend=root.clone().add(V(lay*.27,tall*.38,.21)),
    branch=root.clone().add(V(lay,tall*.67,.31*(H(k,12)-.49))),tallest=root.clone().add(V(lay*1.63,tall*.99,.19));
   const width=.134+tall*.024;
   bough.push([root,bend,width,k],[bend,branch,width*.76,k+1],[branch,tallest,width*.42,k+2]);
   const m=site.species;
   for(let i=0;i<9;i++){
    const u=i*2.399963+H(k,3)*TAU,s=i===0?.13:.48+.45*H(k,i+50),v=span*s;
    const end=root.clone().add(V(Math.cos(u)*v+lay,tall*(i===0?1.02:.64+.32*H(k,i+25)),Math.sin(u)*v));
    const base=bend.clone().lerp(branch,.48+.43*H(k,i+49)),elbow=base.clone().lerp(end,.48).add(V(.014,.24*H(k,i+31),-.056));
    bough.push([base,elbow,width*.29,k+i+50],[elbow,end,width*.178,k+i+61]);
    const w=span*(i===0?.64:.45+.19*H(k,i+71));
    sprays[m].push([end,w*(.93+.14*H(k,i)),w*(.47+.34*H(k,i+39)),w,u,k+i]);
    if(i%3===1)sprays[m].push([end.clone().lerp(branch,.28).add(V(.08,-.37,.044)),w*.63,w*.56,w*.75,u-.29,k+i+3]);
   }
   seats.push(root);finished++;minimum=Math.min(minimum,Math.abs(z)-span);freeSky=Math.min(freeSky,Math.abs(z));
  }
  ledger.push({site:i+1,rootedTrees:finished});
 }
 if(seats.length<11||ledger.filter(a=>a.rootedTrees>0).length<5||minimum<7.44)throw Error('The signed East verge no longer has enough safe overhead canopy sites');
 const group=new T.Group();group.name='East Road · rooted near-canopy copses shaping the approach';
 const work=new T.Object3D(),up=V(0,1,0),trunk=new T.InstancedMesh(new T.CylinderGeometry(.43,1,1,9),new T.MeshStandardMaterial({color:'#a19884',roughness:.94}),bough.length);
 trunk.name='Offset trunks and forked near-coppice branches';trunk.castShadow=true;trunk.receiveShadow=true;
 for(const [i,[a,b,w,k]] of bough.entries()){
  const dir=b.clone().sub(a);work.position.copy(a).lerp(b,.5);work.quaternion.setFromUnitVectors(up,dir.clone().normalize());work.scale.set(w,dir.length(),w);work.updateMatrix();
  trunk.setMatrixAt(i,work.matrix);trunk.setColorAt(i,bark[k%4].clone().multiplyScalar(.83+.25*H(k,81)));
 }
 trunk.computeBoundingSphere();group.add(trunk);
 for(const [m,list] of sprays.entries()){
  if(!list.length)continue;
  const o=new T.InstancedMesh(packet(93+m,m),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.84}),list.length);
  o.name='East canopy drifts / '+m;o.castShadow=true;o.receiveShadow=true;
  for(const [i,[p,x,y,z,a,k]] of list.entries()){
   work.position.copy(p);work.rotation.set(.19*(H(k,92)-.5),a,.16*(H(k,19)-.5));work.scale.set(x,y,z);work.updateMatrix();
   o.setMatrixAt(i,work.matrix);o.setColorAt(i,C('#ffffff').multiplyScalar(.895+.24*H(k,12)));
  }
  o.computeBoundingSphere();group.add(o);
 }
 scene.add(group);
 function toggle(on){if(terrain.geometry!==geometry)throw Error('Original East path surface changed');group.visible=!!on;}
 toggle(true);
 return {root:group,toggle,receipt:{rootedNearTrees:seats.length,plantedSites:ledger,originalTerrainRayChecks:rays,
  excludedSites:skipped,minCanopyRoadCenterMeters:+minimum.toFixed(2),closestTreeToRoadCenter:+freeSky.toFixed(2),
  originalRoadAndTerrainUnchanged:true,addedColliders:0,renderBatches:group.children.length}};
}
