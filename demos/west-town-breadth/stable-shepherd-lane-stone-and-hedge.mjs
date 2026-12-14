import * as T from 'three';
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),lerp=T.MathUtils.lerp,rad=Math.PI*2;
const rnd=(i,j)=>{const t=Math.sin((i+.12)*73.12+(j+.1)*139.73)*42911.43;return t-Math.floor(t);};
const weather=['#817d67','#a39679','#776e5c','#948a71','#8f9279','#b4a48a'].map(C);
const greens=['#3a4a35','#465c3d','#536747','#61764b','#748658','#889263'].map(C);
const flowers=['#a68e56','#b6a766','#bcb48a','#a6a478'].map(C);
const reaches=[
 {x:-46.9,a:-122.8,b:-112.9,d:-.77,h:.61,key:53},
 {x:-46.1,a:-109.9,b:-97.2,d:.62,h:.65,key:67},
 {x:-46.2,a:-92.6,b:-83.7,d:-.62,h:.54,key:101},
 {x:-27.15,a:-122.9,b:-111.1,d:1.23,h:.61,key:151},
 {x:-27.8,a:-108.0,b:-92.3,d:-.32,h:.62,key:197},
 {x:-28.65,a:-88.6,b:-82.6,d:.52,h:.51,key:251},
];
function layers(){
 const xyz=[],colors=[],idx=[];
 return {
  vertex(q,m){const i=xyz.length/3;xyz.push(...q.toArray());colors.push(...m.toArray());return i;},
  face(...i){idx.push(...i);},
  add(g,m){
   const p=g.attributes.position,n=xyz.length/3;
   for(let k=0;k<p.count;k++)this.vertex(v(p.getX(k),p.getY(k),p.getZ(k)),m.clone().multiplyScalar(.83+.30*rnd(k,291)));
   for(const k of g.index?.array??Array.from({length:p.count},(_,i)=>i))idx.push(n+k);
   g.dispose();
  },
  pack(){const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(idx);
   g.computeVertexNormals();g.computeBoundingSphere();return g;}
 };
}
function rubble(block,id){
 const a=block.attributes.position;
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),y=a.getY(i),z=a.getZ(i),k=(x<0?1:0)+(y<0?2:0)+(z<0?4:0);
  a.setXYZ(i,x*(.84+.23*rnd(id,k)),y*(.86+.22*rnd(id,k+9)),z*(.91+.18*rnd(id,k+23)));
 }
 return block;
}
function shrubGeo(){
 const mesh=layers();
 for(let i=0;i<185;i++){
  const y=1-2*(i+.51)/185,phi=i*2.3999632+.48*rnd(i,9),rr=Math.sqrt(1-y*y),r=(.70+.23*rnd(i,33))*(.91+.19*Math.sin(4.1*phi+y*2.5)),
    p=v(Math.cos(phi)*r*rr,y*r,Math.sin(phi)*r*rr),d=v(Math.cos(phi),.29*(rnd(i,41)-.49),Math.sin(phi)).normalize();
  const u=v(-d.z,.33+.29*rnd(i,38),d.x).normalize(),w=.099+.133*rnd(i,16),leaf=greens[i%greens.length].clone().multiplyScalar(.83+.27*rnd(i,21)+.093*y);
  const ring=[[-1,0],[-.52,-.63],[.23,-.73],[1,0],[.33,.68],[-.47,.55]].map(([x,z])=>
   mesh.vertex(p.clone().addScaledVector(d,w*x).addScaledVector(u,w*z*.68),leaf));
  const c=mesh.vertex(p.clone().add(v(0,w*.26,0)),leaf.clone().multiplyScalar(1.16));
  for(let j=0;j<ring.length;j++)mesh.face(ring[j],ring[(j+1)%ring.length],c);
 }
 return mesh.pack();
}
function seedTuft(o,p,id,size){
 for(let j=0;j<7;j++){
  const k=id*23+j,a=j*2.399963+1.45*rnd(k,11),x=Math.cos(a),z=Math.sin(a),l=size*(.48+.57*rnd(k,91)),b=size*(.015+.029*rnd(k,77)),s=.079+.21*rnd(k,32);
  let last=null;
  for(let u=0;u<=6;u++){
   const t=u/6,point=p.clone().add(v(x*s*t*t,l*(t-.26*t*t*t),z*s*t*t)),
    w=b*(1-.89*t)*(.5+.59*Math.sin(t*Math.PI)),tint=greens[(k+j)%greens.length].clone().multiplyScalar(.90+.19*t);
   const e=[o.vertex(point.clone().add(v(-z*w,0,x*w)),tint),o.vertex(point.clone().add(v(z*w,0,-x*w)),tint)];
   if(last)o.face(last[0],last[1],e[0],e[0],last[1],e[1]);last=e;
  }
 }
 if(rnd(id,9)>.54){
  const h=size*(.38+.49*rnd(id,39)),tip=p.clone().add(v(.09,h,.034)),base=tip.clone().add(v(.035,-h*.65,-.03)),m=flowers[id%flowers.length];
  o.face(o.vertex(base.clone().add(v(.006,0,0)),m),o.vertex(base.clone().add(v(-.008,0,0)),m),o.vertex(tip,m));
  for(let j=0;j<5;j++){
   const a=(j*.72+id),q=tip.clone().add(v(Math.cos(a)*.043,.012*j,Math.sin(a)*.043));
   o.face(o.vertex(q,m),o.vertex(q.clone().add(v(.027,-.016,.016)),m),o.vertex(q.clone().add(v(-.012,.031,-.006)),m));
  }
 }
}
export function buildStableShepherdLane(scene,base,floorY){
 const pasture=scene.getObjectByName('Stable paddock scalloped turf banks beyond the hoof track'),road=base.getObjectByName('Paddock_central_route');
 if(!road?.isMesh||pasture?.children.length!==2)throw Error('Original paddock road and measured banks are required');
 const native=road.geometry,stones=layers(),lowPlants=layers(),roots=[],rows=[],ray=new T.Raycaster(v(0,1.35,0),v(0,-1,0),0,1.41);
 scene.updateMatrixWorld(true);
 const blockers=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||!/(path|portal|fence|walk|pasture|bank|water|forage|track|tree|root)/i.test(o.name+' '+o.parent?.name))return;
  const b=new T.Box3().setFromObject(o);
  if(b.max.x<-54||b.min.x>-22||b.min.z> -72||b.max.z< -132||b.max.y<.078||b.min.y>2.4)return;
  blockers.push([o,b]);
 });
 let probes=0;
 function ground(x,z){
  if(Math.abs(x+37.6)<6.1||z> -81.37||z< -125.1)return null;
  const y=floorY(x,z);if(!Number.isFinite(y)||y<-.09||y>.15)return null;
  probes++;
  const pick=blockers.filter(([,b])=>b.min.x<x&&b.max.x>x&&b.min.z<z&&b.max.z>z).map(([o])=>o);
  ray.ray.origin.set(x,1.35,z);
  if(ray.intersectObjects(pick,false).some(h=>h.point.y>y+.103))return null;
  return y;
 }
 const side=(s,t)=>s.x+s.d*t+.18*Math.sin(t*9.33+s.key)+.15*Math.cos(t*17.2);
 for(const original of reaches){
  const length=original.b-original.a,count=Math.ceil(length/.56),sign=original.x<-37?-1:1;
  const options=[0,1.45,2.7,4.15,5.6,7.4].map(n=>({...original,x:original.x+sign*n}));
  const safe=(q,z)=>ground(q,z)!==null&&[[-.31,0],[.31,0],[0,-.24],[0,.24]].every(([a,b])=>ground(q+a,z+b)!==null);
  const s=options.find(option=>{
   let seats=0;
   for(let i=0;i<count;i++){const t=(i+.5)/count,z=lerp(option.a,option.b,t);if(safe(side(option,t),z))seats++;}
   return seats>=Math.min(count,Math.max(6,Math.ceil(count*.53)));
  });
  if(!s)throw Error('No unobstructed stable stone verge found for '+original.key);
  let tiles=0,copings=0;
  for(let i=0;i<count;i++){
   const t=(i+.5)/count,z=lerp(s.a,s.b,t),x=side(s,t),h=s.h*(.80+.216*rnd(i,s.key));
   const y=ground(x,z);
   if(y===null||!safe(x,z))continue;
   for(let j=0;j<3;j++){
    const brush=i*17+j+s.key*151,qz=z+(.086*(j%2?1:-1))*(rnd(i,j+4)-.64),q=x+.096*(rnd(i,j)-.46),
     w=.49-.055*j+.075*rnd(brush,14),depth=.51+.12*rnd(brush,66),rows=h/3;
    const stamp=rubble(new T.BoxGeometry(w,rows+.013,depth),brush).rotateY((rnd(brush,61)-.50)*.204).translate(q,y+(j+.45)*rows-.045,qz);
    stones.add(stamp,weather[(s.key+i*3+j)%weather.length]);tiles++;
   }
   if(rnd(i,s.key+45)>.22){
    const cap=rubble(new T.BoxGeometry(.50,.125,.58),i+139*s.key).rotateY(.12*Math.sin(i*3.56)).translate(x,y+h-.016,z+.04);
    stones.add(cap,weather[(s.key+i+2)%weather.length]);copings++;
   }
   if(i%2===0){
    const away=x<-37?-1:1,u=x+away*(.43+.49*rnd(i,s.key+57)),r=ground(u,z+.17);
    if(r!==null){seedTuft(lowPlants,v(u,r-.012,z+.17),s.key*129+i,.40+.38*rnd(i,s.key+57));
     if(rnd(i,s.key+2)>.24)roots.push([u,r,z+.17,s.key+i]);}
   }
  }
  if(tiles<15)throw Error('Stable section must retain a usable verge seat '+[s.key,tiles]);
  rows.push({length:+length.toFixed(2),stones:tiles,copings,centerX:+s.x.toFixed(2),side:s.x<-37?'west':'east'});
 }
 const root=new T.Group();root.name='North Stable · riding verge stonework and low autumn hedges';
 const grey=new T.Mesh(stones.pack(),new T.MeshStandardMaterial({vertexColors:true,roughness:.94}));grey.name='Tapered dry-stone wall runs and saddle caps';grey.receiveShadow=true;grey.castShadow=true;
 const weeds=new T.Mesh(lowPlants.pack(),new T.MeshStandardMaterial({vertexColors:true,roughness:.89,side:T.DoubleSide}));weeds.name='Lime-loving seed stalks beyond the original track';weeds.receiveShadow=true;
 const hedgeGeometry=shrubGeo(),hedgeMaterial=new T.MeshStandardMaterial({vertexColors:true,roughness:.90,side:T.DoubleSide}),o=new T.Object3D();
 const hedge=new T.InstancedMesh(hedgeGeometry,hedgeMaterial,roots.length);hedge.name='Low branching hedges with actual individual leaves';
 for(const [i,[x,y,z,k]] of roots.entries()){
  const u=.55+.48*rnd(k,9),h=.40+.37*rnd(k,25);
  o.position.set(x,y+h*.62,z);o.scale.set(u*.93,h,u*1.23);o.rotation.set(.18*(rnd(k,37)-.5),rnd(k,57)*rad,.42*(rnd(k,29)-.5));o.updateMatrix();hedge.setMatrixAt(i,o.matrix);
 }
 hedge.receiveShadow=true;hedge.computeBoundingSphere();
 root.add(grey,weeds,hedge);scene.add(root);
 return {root,toggle:on=>{if(native!==road.geometry)throw Error('Native paddock route changed');root.visible=!!on;},receipt:{sceneryOnly:true,
  nativeTrackAndFencesUnchanged:true,seatProbes:probes,hedgeClumps:roots.length,walls:rows,
  wallStones:rows.reduce((n,x)=>n+x.stones+x.copings,0),batchCount:root.children.length,addedColliders:0}};
}
