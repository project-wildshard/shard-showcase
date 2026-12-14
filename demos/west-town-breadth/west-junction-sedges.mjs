import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=s=>new T.Color(s),L=T.MathUtils.lerp;
const J=(i,j)=>{const a=Math.sin(i*83.733+j*172.941+81.78)*49257.0023;return a-Math.floor(a);};
const cols=['#354a32','#4b6341','#6b7446','#7e824b','#918354','#b1a572'].map(C);
const bed=(x,id)=>id===0?-108+.46*(x+205)+3.2*Math.sin(x*.087): -139+.22*(x+202)+6.5*Math.sin(x*.143);
function sedge(seed,gold){
 const xyz=[],color=[],ix=[];
 function blade(a,len,start,def,width,id){
  const z=Math.sin(a),x=Math.cos(a);
  const O=xyz.length/3,root=cols[seed%3],mids=cols[(seed+1)%4],bright=cols[gold?5:4];
  for(let s=0;s<=7;s++){
   const t=s/7,t2=t*t;
   const br=width*(.37+.93*Math.sin(t*2.57))*(1-t**1.75)+.0003;
   const out=start+def*t2;
   const yy=len*(t-.25*t2*t2);
   const curve=.009*Math.sin(t*7.4+id)*def;
   const clr=root.clone().lerp(mids,t*.95).lerp(bright,t**2*.63).multiplyScalar(.80+.26*J(id,5));
   for(const side of [-1,0,1]){
    xyz.push(x*out+z*side*br+z*curve,yy+(side===0?.015*Math.sin(t*Math.PI):0),z*out-x*br*side-x*curve);
    color.push(...clr.clone().multiplyScalar(side===0?1.03:.88+side*.06).toArray());
   }
   if(s){const m=O+s*3,n=m-3;ix.push(n,n+1,m,n+1,m+1,m,n+1,n+2,m+1,n+2,m+2,m+1);}
  }
 }
 for(let i=0;i<8;i++){
  const k=i+seed*93,a=i*2.399963+J(k,17)*1.2,len=.18+(gold?.29:.24)*J(k,20),def=.093+.12*J(k,31);
  blade(a,len,.003+.023*J(k,3),def,.009+.012*J(k,5),k);
 }
 if(gold)for(let i=0;i<3;i++){
  const k=i+seed*71,a=i*2.399963+.51,dx=Math.cos(a),dz=Math.sin(a),h=.32+.13*J(k,101);
  const start=xyz.length/3;
  for(let j=0;j<=7;j++){
   const t=j/7,d=.03*t+.067*t*t,w=.003+.012*Math.sin(t*Math.PI)**.54;
   const tone=cols[4].clone().lerp(cols[5],t*.94).multiplyScalar(.89+.15*J(k,j));
   for(const s of [-1,0,1]){
    xyz.push(dx*d-dz*w*s,h*t,dz*d+dx*w*s);color.push(...tone.toArray());
   }
   if(j){const x=start+j*3,y=x-3;ix.push(y,y+1,x,y+1,x+1,x,y+1,y+2,x+1,y+2,x+2,x+1);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('color',new T.Float32BufferAttribute(color,3)).setIndex(ix);
 g.computeVertexNormals();g.computeBoundingSphere();return g;
}
export function buildWestJunctionSedges(scene,base){
 const ground=base.getObjectByName('WIP_precinct_ground');
 if(!ground?.isMesh)throw Error('Native West meadow is missing');
 base.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(ground),holder=new T.Box3();
 const occluders=[];
 base.traverse(o=>{
  if(!o.isMesh||o===ground)return;holder.setFromObject(o,true);
  if(holder.min.y>.66||holder.max.y<-.27||holder.max.x< -245||holder.min.x> -143||holder.max.z< -157||holder.min.z> -64)return;
  occluders.push([o,holder.clone()]);
 });
 const ray=new T.Raycaster(V(0,1,0),V(0,-1,0),0,1.28);
 function clear(x,z,margin){
  const tests=[[0,0],[-margin,0],[margin,0],[0,-margin],[0,margin],[-margin,-margin],[margin,margin]];
  for(const [dx,dz] of tests){
   const a=x+dx,b=z+dz,near=occluders.filter(([,q])=>q.min.x<=a&&q.max.x>=a&&q.min.z<=b&&q.max.z>=b).map(([o])=>o);
   if(!near.length)continue;
   ray.ray.origin.set(a,1,b);
   if(ray.intersectObjects(near,false).length)return false;
  }
  return true;
 }
 const inst=[[],[],[]],roots=[];let rejected=0;
 for(let id=0;id<2;id++){
  for(let i=0;i<388;i++){
   const k=i+id*500;
   const x=(id===0?L(-242,-147,J(k,12)):L(-227,-151,J(k,12)));
   const beds=bed(x,id),jitter=(J(k,44)-.5)*(4+6.*J(k,82))+.66*Math.sin(x*.68+id);
   const pocket=.16+.76*(.5+.5*Math.sin(x*.32+id+Math.sin(x*.41)))**.64;
   const z=beds+jitter;
   if(J(k,2)>pocket||Math.hypot(x+206,z+104)<24.6||roots.some(([a,b])=>Math.hypot(x-a,z-b)<.53))continue;
   if(!clear(x,z,.78)){rejected++;continue;}
   ray.ray.origin.set(x,1,z);
   const y=ray.intersectObject(ground,false)[0]?.point.y;
   if(y===undefined||y>bounds.max.y+.006||y<-.17)continue;
   roots.push([x,z]);
   const s=.48+.72*Math.pow(J(k,33),1.7),t=J(k,40)>.80?2:(J(k,58)>.56?1:0);
   inst[t].push([x,y-.011,z,s,J(k,4)*Math.PI*2]);
  }
 }
 // A crescent of wetter vegetation outside the stone apron, where the
 // two long swales meet. Preserve the lamps and straight approach path.
 for(let i=0;i<510;i++){
  const k=1500+i,a=.24+2.57*J(k,52);
  const lobes=.46+.47*Math.sin(a*7.1+.21)**2;
  if(J(k,15)>lobes)continue;
  const r=23.75+8.18*J(k,32),x=-206+r*Math.cos(a),z=-104+r*Math.sin(a);
  if(roots.some(([q,w])=>Math.hypot(x-q,z-w)<.58))continue;
  if(!clear(x,z,.91)){rejected++;continue;}
  ray.ray.origin.set(x,1,z);const y=ray.intersectObject(ground,false)[0]?.point.y;
  if(y===undefined||y<-.17||y>bounds.max.y+.004)continue;
  roots.push([x,z]);
  const h=.93+.71*J(k,99),g=J(k,29)>.65?2:(J(k,2)>.50?1:0);
  inst[g].push([x,y-.014,z,h,J(k,81)*Math.PI*2]);
 }
 if(roots.length<135)throw Error('West swale coverage is too sparse '+roots.length);
 const root=new T.Group();root.name='Living sedges and grass through the West Junction catchment';
 const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.98});
 const o=new T.Object3D();let tallest=0;
 for(const [q,set] of inst.entries()){
  const geo=sedge(q+1,q===2),mat=new T.InstancedMesh(geo,material,set.length);
  geo.computeBoundingBox();
  for(const [i,[x,y,z,k,a]] of set.entries()){
   o.position.set(x,y,z);o.scale.set(k*(.9+.2*Math.sin(i)),k,k);o.rotation.set(0,a,0);o.updateMatrix();mat.setMatrixAt(i,o.matrix);
   tallest=Math.max(tallest,geo.boundingBox.max.y*k);
  }
  mat.name='Native-ground rooted Junction sedges '+q;mat.computeBoundingBox();mat.computeBoundingSphere();root.add(mat);
 }
 scene.add(root);
 return {root,toggle:on=>{root.visible=!!on;},receipt:{sceneryOnly:true,nativeGroundUnchanged:true,vegetationClumps:roots.length,watershedBands:2,nativeMeshesChecked:occluders.length,blockedExamples:rejected,tallestClump:+tallest.toFixed(3),sceneBatches:3,minimumReservoirClearance:23.75,apronOutsideCrescent:true}};
}
