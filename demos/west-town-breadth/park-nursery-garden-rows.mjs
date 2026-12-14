import * as T from 'three';
const V=(...x)=>new T.Vector3(...x),C=x=>new T.Color(x),L=T.MathUtils.lerp,S=T.MathUtils.smoothstep;
const J=(a,b)=>{const x=Math.sin(a*47.111+b*199.14+17.81)*41869.513;return x-Math.floor(x);};
const greens=['#395638','#567141','#798447','#6a8650','#8a8d5e'].map(C);
const browns=['#4a3d2b','#61503a','#7e6c4e','#8d7a56'].map(C);
const TAU=2*Math.PI;
function plant(){
 const p=[],k=[],i=[];
 for(let n=0;n<15;n++){
  const s=n+.41,a=n*2.399963+J(n,2)*.44,r=.13+.18*J(n,5),L0=.25+.24*J(n,32),h=.12+.26*J(n,7),w=.080+.065*J(n,77);
  const c=greens[n%greens.length].clone().multiplyScalar(.78+.24*J(n,88));
  const dx=Math.cos(a),dz=Math.sin(a),x=r*dx,z=r*dz;
  const o=p.length/3;
  for(const [j,[u,v]] of [[0,0],[.19,-.52],[.36,-.77],[.59,-.72],[.79,-.54],[1.,0],[.80,.42],[.60,.64],[.41,.83],[.20,.48],[.55,0]].entries()){
   const cx=x+u*L0*dx+v*w*dz,cz=z+u*L0*dz-v*w*dx,yy=h*u+(j===10?.034:.006)-.11*u**3;
   p.push(cx,yy,cz);k.push(...c.clone().multiplyScalar(.89+.19*J(n,j)+(j===10?.12:0)).toArray());
   if(j<10)i.push(o+j,o+(j+1)%10,o+10);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(k,3)).setIndex(i);
 g.computeVertexNormals();g.computeBoundingSphere();return g;
}
export function buildParkNurseryGardenRows(scene,base,originalFloor){
 const source=scene.getObjectByName('Park orchard · vaulted propagation house'),ground=base.getObjectByName('WIP_precinct_ground');
 const substrate=scene.getObjectByName('Visible meadow substrate and sand fade');
 if(!source?.isGroup||!ground?.isMesh)throw Error('Expected existing native Park propagation meadow');
 scene.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(source,true),xc=(bounds.min.x+bounds.max.x)*.5;
 const zc=(bounds.min.z+bounds.max.z)*.5;
 const blocks=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===ground||o===substrate||o.isInstancedMesh)return;
  const b=new T.Box3().setFromObject(o,true);
  if(b.min.x>xc+22||b.max.x<xc+6.8||b.min.z>zc+20||b.max.z<zc-17)return;
  if(b.max.y<-.15||b.min.y>1.3||/terrain|grass|glass|bedroom|sands|limestone fold/i.test(o.name))return;
  const f=/road|route|pad|platform|threshold|footpath|ramp|walk|step|station|fence/i.test(o.name);
  if(f)blocks.push([o,b]);
 });
 const down=V(0,-1,0),ray=new T.Raycaster(V(0,3.2,0),down,0,4.3);
 const terrain=substrate?[ground,substrate]:[ground];
 function low(x,z){
  ray.ray.origin.set(x,3.2,z);
  const t=ray.intersectObjects(terrain,false)[0]?.point.y;
  const n=typeof originalFloor==='function'?originalFloor(x,z):null;
  return Number.isFinite(n)&&(!Number.isFinite(t)||Math.abs(t-n)>.25)?n:t;
 }
 function blocked(x,z,y){
  ray.ray.origin.set(x,1.2,z);
  const group=blocks.filter(([,b])=>x>=b.min.x-.02&&x<=b.max.x+.02&&z>=b.min.z-.02&&z<=b.max.z+.02).map(([o])=>o);
  const p=group.length?ray.intersectObjects(group,false)[0]:null;return p&&p.point.y>=y-.035;
 }
 const rows=[];
 const choices=[-1.0,3.4,-4.2,7.4,-8.1,11.6];
 for(const [j,offs] of [8.35,11.45,14.45,17.35].entries()){
  const x=xc+offs,w=1.66,l=8.25-j*.13;
  for(const [i,shift] of choices.entries()){
   const z=zc+shift+.63*J(j,i+1);
   let good=true;
   for(let k=0;k<10&&good;k++)for(const u of [-w*.57,-w*.27,0,w*.27,w*.57]){
    const t=z+L(-l*.54,l*.54,k/9),y=low(x+u,t);
    if(!Number.isFinite(y)||y<-.37||y>.68||blocked(x+u,t,y)){good=false;break;}
   }
   if(good){rows.push([x,z,w,l]);break;}
  }
 }
 if(rows.length<2)throw Error('Fewer than two fully supported garden rows');
 const group=new T.Group();group.name='Park nursery rows · irrigated cuttings outside the original glasshouse';
 const P=[],COL=[],I=[],plants=[];
 let samples=0;
 for(const [k,[x,z,w,l]] of rows.entries()){
  const a=P.length/3,nx=13,nz=54;
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
   const u=i/nx,v=j/nz,s=L(-w/2,w/2,u),t=L(-l/2,l/2,v),e=.03*Math.sin((t+k)*3.1);
   const yy=low(x+s+e,z+t);
   if(!Number.isFinite(yy))throw Error('Unsupported garden row vertex');
   const edge=S(u,.00,.12)*(1.-S(u,.88,1.)),end=S(v,.00,.095)*(1.-S(v,.89,1.));
   const channels=(.48+.45*Math.sin(u*TAU*4.0+.17*Math.sin(t*1.8)));
   const rel=.109+.082*channels+.022*Math.sin(t*2.2+k);
   P.push(x+s+e,yy+.021+edge*end*rel,z+t);samples++;
   const c=browns[k%browns.length].clone().lerp(browns[2],.34+.27*J(i,j)).multiplyScalar(.80+.24*channels+.110*J(k,i+j));
   COL.push(...c.toArray());
   if(i&&j){const a0=a+j*(nx+1)+i,a1=a0-nx-1;I.push(a1-1,a0-1,a1,a1,a0-1,a0);}
  }
  for(let j=0;j<16;j++)for(const side of [-1,1]){
   const t=L(-l*.426,l*.426,j/15),a=x+w*.29*side-.063*Math.sin(t*3),b=z+t+.076*J(k,j+side);
   const y=low(a,b);if(!Number.isFinite(y))continue;
   plants.push([a,y+.125,b,.72+.41*J(j,k+side),TAU*J(k,j)]);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(COL,3)).setIndex(I);g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.96});const soil=new T.Mesh(g,m);soil.receiveShadow=true;group.add(soil);
 const leafMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.89});
 const canopy=new T.InstancedMesh(plant(),leafMat,plants.length),pos=new T.Object3D();
 for(const [i,[x,y,z,h,a]] of plants.entries()){
  pos.position.set(x,y,z);pos.scale.setScalar(h);pos.rotation.set(0,a,0);pos.updateMatrix();canopy.setMatrixAt(i,pos.matrix);
 }
 canopy.computeBoundingSphere();canopy.receiveShadow=true;group.add(canopy);scene.add(group);
 const original=ground.geometry;
 return {root:group,toggle:on=>{if(ground.geometry!==original)throw Error('Native Park ground changed');group.visible=!!on;},receipt:{
  sceneryOnly:true,nativeMeadowUnchanged:true,originalGlasshouseUntouched:true,nurseryRows:rows.length,groundedStarts:plants.length,groundSupportSamples:samples,originalDoorwayUnchanged:true,addedColliders:0,drawBatches:2
 }};
}
