import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),L=T.MathUtils.lerp;
const K=(i,j)=>{const x=Math.sin(i*83.941+j*137.431+21.041)*43513.231;return x-Math.floor(x);};
const leaves=['#2c4934','#3b6043','#497352','#5e8255','#788958','#a0a46d'].map(C);
const slag=['#77624d','#917761','#a18264','#594b3d'].map(C);
const frames=[
 {sgn:-1,z:[14.7,17.2,21.9],height:4.02,span:2.34},
 {sgn:1,z:[15.1,19.5,22.8],height:4.62,span:2.28},
 {sgn:-1,z:[20.2,22.6,23.4],height:3.81,span:2.51},
 {sgn:1,z:[22.2,24.9,26.4],height:3.78,span:2.48},
 {sgn:-1,z:[29.4,28.7,30.2],height:4.21,span:2.27},
 {sgn:1,z:[29.7,32.3,30.9],height:4.04,span:2.22},
];
function collect(){
 const pos=[],rgb=[],ix=[];
 const P=(v,c)=>{const i=pos.length/3;pos.push(...v.toArray());rgb.push(...c.toArray());return i;};
 return {p:P,f(a,b,c){ix.push(a,b,c);},q(a,b,c,d,t){const p=[a,b,c,d].map(x=>P(x,t));ix.push(p[0],p[1],p[2],p[0],p[2],p[3]);},
  add(g,c){const i=pos.length/3,a=g.attributes.position;
   for(let j=0;j<a.count;j++)P(V().fromBufferAttribute(a,j),c.clone().multiplyScalar(.87+.25*K(i,j)));
   for(const j of g.index?.array??Array.from({length:a.count},(_,i)=>i))ix.push(i+j);g.dispose();},
  mesh(name,roughness,metalness=0){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(ix);
   g.computeVertexNormals();g.computeBoundingSphere();
   const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness,metalness,side:T.DoubleSide}));
   m.name=name;m.castShadow=true;m.receiveShadow=true;return m;
  }};
}
function brace(g,a,b,r,s,c){
 const e=b.clone().sub(a),rot=new T.Quaternion().setFromUnitVectors(V(0,1,0),e.clone().normalize());
 const g0=new T.CylinderGeometry(.72,1,1,7);
 g.add(g0.applyMatrix4(new T.Matrix4().compose(a.clone().lerp(b,.5),rot,V(r,e.length(),s))),c);
}
export function hangWatercourseGardens(scene,base,newPath){
 const sources=[scene.getObjectByName('Range watercourt, five lots and fitted stone gutters'),
  scene.getObjectByName('Paired civic gatehouses with carved masonry')].filter(Boolean);
 const original=base.getObjectByName('WIP_precinct_ground');
 if(!sources.length||!original||!newPath?.states?.length)throw Error('Signed Watercourt route and original walls are required');
 scene.updateMatrixWorld(true);
 const geometry=original.geometry,body=collect(),support=collect(),dress=collect(),canopy=collect(),ledger=[];
 const right=V(1,0,0),left=V(-1,0,0),check=new T.Raycaster(V(),left,0,12.5);
 const native=newPath.states.filter((_,i)=>i%5===0);let rays=0,totalBlades=0,bands=0;
 function surface(sign,z,y){
  check.set(V(-36.68,y,z),sign>0?right:left);check.far=12.6;rays++;
  return check.intersectObjects(sources,true).find(r=>r.distance>2.7&&/(limestone|plaster|stone|wall)/i.test(r.object.name+' '+r.object.material?.name));
 }
 function choose(p){
  for(const z of p.z)for(const delta of [0,-.37,.41,-.66,.72]){
   const y=p.height+delta,found=[];
   for(const [u,r] of [[0,0],[-.44,-.24],[.44,-.24],[-.42,.17],[.42,.17],[0,-.61],[0,.32]]){
    const hit=surface(p.sgn,z+p.span*u,y+r);
    if(hit)found.push(hit.point);
   }
   if(found.length!==7)continue;
   const xs=found.map(q=>q.x);
   if(Math.max(...xs)-Math.min(...xs)>.233)continue;
   const x=p.sgn>0?Math.min(...xs)-.085:Math.max(...xs)+.085;
   const clear=Math.min(...native.map(s=>Math.hypot(x-s.x,z-s.z)))-.5;
   if(clear<2.1||ledger.some(r=>Math.abs(r.position[0]-x)<.6&&Math.abs(r.position[2]-z)<p.span+1.1))continue;
   return {x,y,z,clear};
  }
  return null;
 }
 for(const [i,p] of frames.entries()){
  const a=choose(p);if(!a)continue;
  const {x,z,y,clear}=a,s=-p.sgn,f=(dx,h,dz)=>V(x+dx*s,y+h,z+dz);
  const w=p.span,L0=w*.5;
  const baseH=-.297,cap=.102,front=.43;
  const floor0=f(.083,baseH,-L0*.86),floor1=f(.083,baseH,L0*.86),floor2=f(.384,baseH,L0*.86),floor3=f(.384,baseH,-L0*.86);
  const m0=f(.021,cap,-L0),m1=f(.021,cap,L0),m2=f(front,cap,L0),m3=f(front,cap,-L0);
  body.q(floor0,floor1,m1,m0,slag[0]);body.q(floor1,floor2,m2,m1,slag[1]);body.q(floor2,floor3,m3,m2,slag[2]);body.q(floor3,floor0,m0,m3,slag[1]);
  dress.q(f(.036,.099,-L0+.03),f(.036,.099,L0-.03),f(.421,.099,L0-.03),f(.421,.099,-L0+.03),C('#44462f'));
  for(let j=0;j<18;j++){
   const z0=L(-L0,L0,j/18),z1=L(-L0,L0,(j+1.025)/18);
   const c=slag[(i+j)%4].clone().multiplyScalar(.88+.24*K(i,j));
   body.q(f(.423,.135,z0),f(.423,.135,z1),f(.456,.046,z1),f(.456,.046,z0),c);
   body.q(f(.416,-.136,z0),f(.416,-.136,z1),f(.392,-.21,z1),f(.392,-.21,z0),c.clone().multiplyScalar(.89));
   bands++;
  }
  for(const u of [-.382,.383]){
   const zs=u*w,tone=slag[3];
   brace(support,f(.036,-.55,zs),f(.392,-.253,zs),.054,.066,tone);
   brace(support,f(.027,-.60,zs),f(.038,.16,zs),.048,.104,tone);
   brace(support,f(.039,-.203,zs),f(.407,-.203,zs),.049,.066,tone);
  }
  for(let j=0;j<29;j++){
   const n=i*103+j,u=L(-L0*.95,L0*.95,(j+.4)/29),root=f(.17+.22*K(n,51),.089,u);
   const trail=.39+1.12*K(n,71)**1.35,fl=.18+.31*K(n,42);
   const tip=f(.27+fl,.09+(j%3? -trail:trail*.39),u+.29*(K(n,72)-.4));
   const bend=root.clone().lerp(tip,.53).add(V(s*.11,.109,.057));
   brace(dress,root,bend,.012,.012,leaves[(j+i)%6]);
   brace(dress,bend,tip,.008,.008,leaves[(j+i)%6]);
   for(let l=0;l<10;l++){
    const q=root.clone().lerp(bend,Math.min(1,l/5));
    if(l>5)q.copy(bend).lerp(tip,(l-5)/5);
    const t=i*971+j*19+l,a=l*2.399963+K(t,7)*1.61,dir=V(Math.sin(a)*s,.19+K(t,93)*.46,Math.cos(a)).normalize(),side=V(-dir.z,.26,dir.x).normalize();
    const size=.085+.12*K(t,69),wid=size*(.39+.37*K(t,70)),tone=leaves[(j+l+i)%6].clone().multiplyScalar(.81+.24*K(t,13));
    const poly=[[-1,0],[-.53,-.61],[.28,-.64],[1,0],[.31,.63],[-.42,.55]];
    const list=poly.map(([r,v])=>canopy.p(q.clone().addScaledVector(dir,r*size).addScaledVector(side,v*wid),tone));
    const center=canopy.p(q.clone().add(V(s*.013,.024,0)),tone.clone().multiplyScalar(1.11));
    for(let k=0;k<6;k++)canopy.f(list[k],list[(k+1)%6],center);
    totalBlades++;
   }
  }
  ledger.push({position:[x,y,z].map(q=>+q.toFixed(3)),wallSeats:7,minDistanceFromNativeWalk:+clear.toFixed(2),face:p.sgn});
 }
 if(ledger.length<4||new Set(ledger.map(x=>x.face)).size!==2)throw Error('The corridor needs both surveyed native walls and at least four anchor sites.');
 const root=new T.Group();root.name='Civic to Watercourt · hanging gardens in carved wall-seat troughs';
 root.add(body.mesh('Slate-terracotta troughs and shaped ceramic lips',.91),support.mesh('Seated bronze garden brackets',.73,.12),dress.mesh('Rooted wall cascades and tapered plant ribs',.92),canopy.mesh('Layered leaves along the Watercourt corridor',.89));
 scene.add(root);
 function toggle(on){if(original.geometry!==geometry)throw Error('The original canal walking floor changed');root.visible=!!on;}
 toggle(true);
 return {root,toggle,receipt:{wallGardens:ledger,originalWallRays:rays,paintedCeramicBands:bands,modeledPlantLeaves:totalBlades,
  nativeWalkUnchanged:true,addedColliders:0,renderBatches:root.children.length}};
}
