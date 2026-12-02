import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {at,tangent,vergeGround,length} from '../park-gate-verge/gate-walk.mjs';

export const name='Foxglove Hollow';
export const range=Object.freeze({t0:.24,t1:.524,v0:3.75,v1:17.25});
export const seed=n=>{const a=Math.sin(n*71.1824+4.879)*43758.5453;return a-Math.floor(a)};
const origin=at(.384);
const clamp=(v)=>T.MathUtils.clamp(v,0,1);
const H=(u)=>{const t=clamp(u);return t*t*(3-2*t)};
const blend=(a,b,x)=>a+(b-a)*x;
const pos=(t,v)=>{
 const p=at(t),d=tangent(t);
 return new T.Vector3(p.x+d.z*v,0,p.z-d.x*v);
};
const surface=(t,v)=>{
 const p=pos(t,v),s=(t-range.t0)/(range.t1-range.t0),w=(v-range.v0)/(range.v1-range.v0);
 const edge=H(s/.15)*H((1-s)/.14)*H(w/.18)*H((1-w)/.20);
 const crease=.46+.085*Math.sin(s*10)+.088*Math.cos(s*4+1.4);
 const swell=1.26*Math.exp(-((w-crease)**2)/.044)+.34*Math.exp(-((w-.74)**2)/.028);
 return Math.max(-.072,vergeGround(p.x,p.z))+.007+edge*(swell+.10*Math.sin(s*21+w*11)+.045*Math.cos(s*43));
};
const material=(name,color,r=.93)=>new T.MeshStandardMaterial({name,color,roughness:r});
const grass=material('Grass blades · dusty sage','#59734b');
const grass2=material('Grass blades · warm seed tips','#a29e58');
const stem=material('Foxglove stems','#477343');
const leaf=material('Foxglove leathery leaves','#ffffff');leaf.vertexColors=true;
const petal=material('Foxglove bells · pomegranate pink','#ffffff',.90);petal.vertexColors=true;
const throat=material('Warm pink throat and fleck','#ffffff',.9);throat.vertexColors=true;
const bud=material('Unopened green-pink buds','#a18f67');
const shade=material('Rust pink inner freckle','#6d3f68');
function mesh(p,ind,m,color,uv){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 if(color)g.setAttribute('color',new T.Float32BufferAttribute(color,3));
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 if(ind)g.setIndex(ind);
 g.computeVertexNormals();
 return new T.Mesh(g,m);
}
function texture(ground){
 const c=document.createElement('canvas');c.width=c.height=256;
 const ctx=c.getContext('2d');ctx.fillStyle=ground?'#827d63':'#b2a48c';ctx.fillRect(0,0,256,256);
 for(let n=0;n<4200;n++){
  const x=seed(n*7+1)*256,y=seed(n*13+9)*256;
  ctx.globalAlpha=.09+seed(n*11)*.33;
  ctx.fillStyle=ground?(n%2?'#c0b68f':'#635a3c'):(n%2?'#e0d9b6':'#706652');
  ctx.fillRect(x,y,ground?1.5+seed(n*61)*2.4:2+seed(n*71)*8,ground?.6+seed(n*57)*1.9:.4+seed(n*11));
 }
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=5;return m;
}
function groveland(){
 const p=[],n=[],uv=[],col=[],seams=[],N=82,M=26;
 const palette=['#798251','#596145','#677344','#9b955b','#5b5837'].map(c=>new T.Color(c));
 for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
  const u=i/N,w=j/M,t=blend(range.t0,range.t1,u),v=blend(range.v0,range.v1,w),q=pos(t,v);
  p.push(q.x-origin.x,surface(t,v),q.z-origin.z);
  uv.push(q.x/2.55,q.z/2.55);
  seams.push(H(u/.105)*H((1-u)/.105)*H(w/.21)*H((1-w)/.21));
  const val=.54+.23*Math.sin(u*11+w*9)+.13*Math.cos(u*37-w*27)+.10*(seed(i*917+j)-.5);
  const a=palette[Math.min(3,Math.floor(val*4))].clone().lerp(palette[Math.min(4,Math.ceil(val*4))],(val*4)%1);
  col.push(a.r,a.g,a.b);
  if(i&&j){const k=i*(M+1)+j;n.push(k-M-2,k-1,k,k-M-2,k,k-M-1)}
 }
 const mat=new T.MeshStandardMaterial({name:'Meadow grass, loam and moss',map:texture(true),vertexColors:true,roughness:.94,side:T.DoubleSide});
 const o=mesh(p,n,mat,col,uv);o.name='Fitted shoulder terrain';o.receiveShadow=true;o.userData.seams=seams;return o;
}
function stone(t,v,rx,rz,h,index){
 const q=pos(t,v),X=q.x-origin.x,Z=q.z-origin.z,Y=surface(t,v)-h*.36;
 const p=[],ind=[],co=[],uv=[],N=11,R=7;
 const m=new T.Color('#c7bfaa'),wet=new T.Color('#645c4c'),green=new T.Color('#8a8761');
 const a=seed(index*23)*6.28;
 for(let j=0;j<R;j++){
  const scale=[.68,1,.92,.98,.84,.77,.48][j];
  for(let i=0;i<N;i++){
   const b=i/N*6.28318530718,w=1+(seed(i*43+index*77)-.5)*.23;
   const u=rx*cos(b)*w*scale,k=rz*sin(b)*w*scale;
   const x=X+u*cos(a)-k*sin(a),z=Z+u*sin(a)+k*cos(a);
   const y=Y+h*([0,.20,.23,.42,.46,.62,1][j]+.075*sin(i*1.96+index)+.087*cos(b+a)+.05*j/(R-1)*sin(b));
   p.push(x,y,z);
   const c=m.clone().lerp(j>4?green:wet,[.68,.16,.62,.12,.56,.19,.42][j]).multiplyScalar(.83+.24*seed(i*91+7*j+index));
   co.push(c.r,c.g,c.b);uv.push(x/1.7,2.9*y+z*.14);
   if(j){const u=j*N+i,vv=j*N+(i+1)%N;ind.push(u-N,u,vv,vv-N,u-N,vv)}
  }
 }
 for(let i=1;i<N-1;i++)ind.push((R-1)*N,(R-1)*N+i,(R-1)*N+i+1);
 return mesh(p,ind,new T.MeshStandardMaterial({name:'Weathered laminated limestone',vertexColors:true,map:texture(false),roughness:.93,side:T.DoubleSide}),co,uv);
}
const sin=Math.sin,cos=Math.cos;
function rod(a,b,r0,r1,m,n=6){
 const from=new T.Vector3(...a),to=new T.Vector3(...b),v=to.clone().sub(from),d=v.length();
 const g=new T.CylinderGeometry(r1,r0,d,n,1);
 g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));
 const p=from.add(to).multiplyScalar(.5);
 g.translate(p.x,p.y,p.z);return new T.Mesh(g,m);
}
function ribbonLeaf(p,len,wide,angle,rise,m,serrated){
 const [x,y,z]=p,vert=[],ix=[],col=[];
 const dark=new T.Color('#315745'),pale=new T.Color('#749160');
 for(let i=0;i<=7;i++){
  const f=i/7,r=sin(Math.PI*f)**.87*wide*(i%2&&serrated?.84:1);
  for(const s of [-1,0,1]){
   vert.push(x-f*len*sin(angle)+s*cos(angle)*r,y+rise*f+.095*sin(f*Math.PI)+(s?-(.34+.05*sin(i))*r:0),z+f*len*cos(angle)+s*sin(angle)*r);
   const c=dark.clone().lerp(pale,s===0?.46:.16+.18*sin(f*7+angle));col.push(c.r,c.g,c.b);
  }
  if(i){const k=i*3;ix.push(k-3,k-2,k,k,k-2,k+1,k-2,k-1,k+1,k+1,k-1,k+2)}
 }
 return mesh(vert,ix,m,col);
}
function spire(group,p,h,angle,serial){
 const [x,y,z]=p;let last=p;
 for(let j=1;j<=8;j++){
  const u=j/8,bend=.11*u*u,n=[x+sin(angle)*bend,y+h*u,z+cos(angle)*bend];
  group.add(rod(last,n,.0107*(1-.79*(j-1)/8),.0105*(1-.88*j/8),stem));
  last=n;
 }
 for(let i=0;i<11;i++){
  const angle2=i*2.399963+angle,f=i/12;
  const width=.046+.018*(1-f),L=.32-.17*f;
  group.add(ribbonLeaf([x+sin(angle)*.11*f*f,y+.09+f*h*.79,z+cos(angle)*.11*f*f],L,width,angle2,.035+.04*seed(i+serial),leaf,true));
 }
 for(let j=0;j<10;j++){
  const f=.46+.051*j,ph=angle+j*.51;
  const sx=x+sin(angle)*.11*f*f,sz=z+cos(angle)*.11*f*f,sy=y+f*h;
  const tip=[sx+.052*sin(ph),sy+.019,sz+.052*cos(ph)];
  group.add(rod([sx,sy,sz],tip,.0047,.0029,stem));
  if(j>=7){
   const b=new T.SphereGeometry(.026*(1-(j-7)*.13),6,4);b.scale(.79,1.28,.85);b.translate(...tip);
   group.add(new T.Mesh(b,bud));continue;
  }
  bell(group,tip,ph,(1-.045*j)*(.83+.28*seed(serial*19+j)),serial*13+j);
 }
}
function bell(g,[x,y,z],a,scale,k){
 const outer=[],inner=[],ix=[],oc=[],ic=[],N=13,rings=7;
 const d0=new T.Color('#7b315b'),d1=new T.Color('#bd557f'),d2=new T.Color('#f098b0'),i0=new T.Color('#733758'),i1=new T.Color('#e4a6b7');
 const D=new T.Vector3(sin(a),-.50,cos(a)).normalize();
 const U=new T.Vector3(cos(a),0,-sin(a));
 const V=D.clone().cross(U).normalize();
 for(let j=0;j<rings;j++){
  const f=j/(rings-1),r=(.012+.041*f+.007*sin(f*Math.PI))*scale;
  const pos=new T.Vector3(x,y,z).addScaledVector(D,.135*f*scale);pos.y-=f*f*.039*scale;
  for(let i=0;i<N;i++){
   const theta=i/N*6.28,lobes=(1+.085*cos(theta*5)*f*f),b=pos.clone().addScaledVector(U,cos(theta)*r*lobes).addScaledVector(V,sin(theta)*r*lobes*1.16);
   outer.push(...b.toArray());
   const cc0=d0.clone().lerp(d1,Math.pow(f,.34)).lerp(d2,H((f-.44)/.61)*(.55+.28*sin(theta*3+k)));oc.push(cc0.r,cc0.g,cc0.b);
   if(j>1){
    const cc=pos.clone().addScaledVector(U,cos(theta)*r*.88).addScaledVector(V,sin(theta)*r*1.015);
    inner.push(...cc.toArray());
    const tone=i0.clone().lerp(i1,H((f-.22)/.74)*(.73+.19*sin(theta*4)));ic.push(tone.r,tone.g,tone.b);
   }
   if(j){const s=j*N+i,t=j*N+(i+1)%N;ix.push(s-N,t-N,s,t-N,t,s)}
   if(j==rings-1&&i%2===0){
    const mid=pos.clone().addScaledVector(D,-.018*scale).addScaledVector(U,cos(theta)*r*.82).addScaledVector(V,sin(theta)*r*.87);
    if(seed(k*31+i)>.32){
     const dot=new T.IcosahedronGeometry(.0054*scale,0);dot.scale(.88,1,.75);dot.translate(mid.x,mid.y,mid.z);g.add(new T.Mesh(dot,shade));
    }
   }
  }
 }
 g.add(mesh(outer,ix,petal,oc));g.add(mesh(inner,ix.slice(2*N*6).map(i=>i-2*N),throat,ic));
}
for(const m of [leaf,petal,throat,grass,grass2])m.side=T.DoubleSide;
function batch(group){
 const root=new T.Group();root.name=group.name;
 const bins=new Map();
 for(const o of group.children){
  const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.deleteAttribute('uv');
  if(!bins.has(o.material))bins.set(o.material,[]);bins.get(o.material).push(geo);
 }
 for(const [m,gs] of bins){
  const joined=mergeGeometries(gs),indexed=mergeVertices(joined,1e-5);joined.dispose();
  const o=new T.Mesh(indexed,m);o.castShadow=true;o.receiveShadow=true;root.add(o);gs.forEach(g=>g.dispose());
 }
 return root;
}
export function foxglove(){
 const g=new T.Group();g.name='WSC-PROP-152 Foxglove clump';
 spire(g,[-.085,0,.072],.96,.54,5);
 spire(g,[.12,0,-.12],.81,2.41,14);
 spire(g,[.21,0,.13],.66,4.2,23);
 spire(g,[-.24,0,-.142],.59,5.5,7);
 return batch(g);
}
export function terrain(){
 const g=new T.Group();g.name='WSC-MODULE-093 Foxglove Hollow bank';
 g.add(groveland());
 const shelves=[];
 const count=47;
 for(let i=0;i<count;i++){
  const u=i/(count-1),t=.271+u*.227,v=7.5+sin(u*6.12)*1.58+seed(i*91)*1.19;
  const size=(.6+.61*seed(i*51+10))*(i%7===0?1.55:1.0);
  const o=stone(t,v,size,.26+.57*seed(i*22+98),.26+.57*seed(i*39+5),i+474);
  o.castShadow=o.receiveShadow=true;shelves.push(o);
 }
 const o=new T.Mesh(mergeGeometries(shelves.map(s=>s.geometry)),shelves[0].material);o.name='Exposed laminated strata';o.castShadow=o.receiveShadow=true;g.add(o);
 for(const s of shelves){s.geometry.dispose();if(s!==shelves[0]){s.material.map.dispose();s.material.dispose();}}
 return g;
}
export function isInHollow(x,z){
 // Cull seed-generated scene dressing only, not the original trail, gates, seats or ramps.
 for(let i=0;i<=44;i++){
  const t=.249+i*.00608,p=pos(t,8.4);
  if(Math.hypot(p.x-x,p.z-z)<4.61)return true;
 }
 return false;
}
function meadowStocks(){
 const g=new T.Group();
 for(let i=0;i<1540;i++){
  const t=blend(range.t0+.007,range.t1-.007,seed(i*17+12));
  const v=blend(3.89,13.4,seed(i*79+74));
  const q=pos(t,v),y=surface(t,v)-.022;
  const n=2+(i%5===0?3:1),phi=seed(i*914)*6.28;
  for(let j=0;j<n;j++){
   const a=phi+j*2.4,rr=.03+j*.018,L=.094+seed(i*43+j*32)*.185,w=.007+seed(i*71+j*10)*.012;
   const x=q.x+rr*sin(a),z=q.z+rr*cos(a);
   g.add(mesh([x-w*cos(a),y,z-w*sin(a),x+w*cos(a),y,z+w*sin(a),x+L*.25*sin(a),y+L*.76,z+L*.25*cos(a),x+L*.59*sin(a),y+L,z+L*.6*cos(a)],[0,1,2,0,2,3],i%5===0?grass2:grass));
  }
 }
 const o=batch(g);o.name='Seeded fine meadow grass, not exported';o.traverse(m=>m.castShadow=false);return o;
}
function grove(petalAsset,scene,trees,forest){
 const dummy=new T.Object3D(),spots=[];
 const waves=[[.281,4.5,9],[.322,6.2,10],[.371,5.30,14],[.426,6.2,11],[.479,4.75,12]];
 for(const [t,v,n] of waves)for(let j=0;j<n;j++){
  const k=spots.length+7,dt=(seed(k*37)-.5)*.039,dv=(seed(k*75+12)-.5)*1.65;
  const f=t+dt,w=Math.max(4.1,v+dv),p=pos(f,w),s=.59+seed(k*71+5)*.72;
  spots.push([p.x,surface(f,w),p.z,seed(k*67)*6.28,s]);
 }
 for(const m of petalAsset.children){
  const o=new T.InstancedMesh(m.geometry,m.material,spots.length);
  spots.forEach(([x,y,z,r,s],i)=>{dummy.position.set(x,y,z);dummy.rotation.y=r;dummy.scale.setScalar(s);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix)});
  o.castShadow=true;o.receiveShadow=true;scene.add(o);
 }
 const rim=[[.269,12.6,.82,2.23],[.331,15.0,1.21,.26],[.390,14.4,1.04,5.82],[.451,12.7,.91,3.37],[.507,12.9,1.08,.47]];
 forest(trees,rim.map(([t,v,s,r])=>{const q=pos(t,v);return [q.x,surface(t,v),q.z,r,s]}));
 return {spots,rim};
}
function seamDressToGround(original){
 const copy=original.clone(true),skin=copy.children[0];
 skin.geometry=skin.geometry.clone();
 skin.geometry.setAttribute('seam',new T.Float32BufferAttribute(skin.userData.seams,1));
 skin.material=skin.material.clone();
 skin.material.transparent=true;
 skin.material.depthWrite=true;
 skin.material.alphaToCoverage=true;
 skin.material.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute float seam; varying float bankEdge;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nbankEdge=seam;');
  shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying float bankEdge;')
   .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a*=bankEdge;');
 };
 return copy;
}
export function mountHollow({scene,walk,forest,trees,before}){
 const bank=terrain(),plant=foxglove();bank.position.copy(origin);
 const bankFloor=bank.children[0];
 bank.updateMatrixWorld(true);
 let variants={spots:[],rim:[]};
 if(!before){scene.add(seamDressToGround(bank),meadowStocks());variants=grove(plant,scene,trees,forest)}
 else bank.updateMatrixWorld(true);
 scene.updateMatrixWorld(true);
 const mark=new T.Raycaster(),down=new T.Vector3(0,-1,0);
 let original=0,clearances=0,blocked=0,maxRoadDelta=0,meadow=0,peak=-Infinity;
 for(let i=0;i<=185;i++){
  const t=.217+i*.00182,q=at(t),d=tangent(t);
  for(let j=-4;j<=4;j++){
   const a=new T.Vector3(q.x-d.z*j*.79,4,q.z+d.x*j*.79);mark.set(a,down);mark.far=Infinity;
   const old=mark.intersectObject(walk,false)[0],fit=mark.intersectObjects([walk,bank],true)[0];
   if(!old||!fit)throw Error('Original path support missing at '+t);
   maxRoadDelta=Math.max(maxRoadDelta,Math.abs(old.point.y-fit.point.y));original++;
  }
  if(!before)for(const y of [.16,.71,1.61,2.12]){
   const a=new T.Vector3(q.x-d.z*3.24,y,q.z+d.x*3.24),x=new T.Vector3(d.z,0,-d.x);
   mark.set(a,x);mark.far=6.48;clearances++;
   if(mark.intersectObject(bank,true).length)blocked++;
  }
 }
 mark.far=Infinity;
 for(let i=0;i<47;i++)for(let j=0;j<12;j++){
  const t=.244+i*.00597,v=4.02+j*1.15,p=pos(t,v);
  mark.set(new T.Vector3(p.x,9,p.z),down);
  const hit=mark.intersectObject(bankFloor,false)[0];if(!hit)throw Error('Unsupported meadow sample');
  peak=Math.max(peak,hit.point.y-vergeGround(p.x,p.z));meadow++;
 }
 if(maxRoadDelta>1e-7||blocked)throw Error('Original path changed; hollow exceeds walk clearance');
 const props=variants.spots;let rooted=0,rootError=0;
 for(const [x,y,z] of props){
  mark.set(new T.Vector3(x,9,z),down);
  const hit=mark.intersectObject(bankFloor,false)[0];
  if(!hit)throw Error('Foxglove root outside terrain');
  rootError=Math.max(rootError,Math.abs(hit.point.y-y));rooted++;
 }
 if(rootError>.035)throw Error('Foxglove root error '+rootError);
 return {bank,plant,proof:{baseline:before,range,origin:origin.toArray(),parkGateTrailM:length,original,clearances,blocked,maxRoadDelta,meadow,peak,rooted,rootError,treeComposedCount:variants.rim.length}};
}
export function pose(camera,kind,phone){
 const record={
  bank:{desk:[[.267,-.9,1.64],[.390,7.1,1.17]],phone:[[.278,-.7,1.88],[.362,6.1,1.04]]},
  spires:{desk:[[.369,2.30,1.47],[.373,5.49,.68]],phone:[[.369,2.39,1.55],[.372,5.3,.76]]},
  trail:{desk:[[.192,.5,2.65],[.326,3.65,1.03]],phone:[[.218,.37,2.24],[.316,4.12,.9]]}
 };
 const s=record[kind]??record.bank,[[t0,v0,y0],[t1,v1,y1]]=phone?s.phone:s.desk;
 const a=pos(t0,v0),b=pos(t1,v1);a.y=y0;b.y=y1;
 camera.position.copy(a);camera.lookAt(b);camera.fov=phone?59:53;
}
