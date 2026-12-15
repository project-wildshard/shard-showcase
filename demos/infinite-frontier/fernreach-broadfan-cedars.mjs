import {fernTrailNear} from './fernreach-high-route.mjs';
import * as T from 'three';
import {fernLocal,fernSeat,fernValleyCentre} from './fernreach-fall-line.mjs';
import {groundAtWalk,hash} from './world.mjs';
const origin=fernSeat(0,0),tau=Math.PI*2,V=(x,y,z)=>new T.Vector3(x,y,z);
const seeds=419802;
let sites;
export function fernCedarSites(){
 if(sites)return sites;
 const out=[];
 for(let j=-55;j<=55;j++)for(let i=-42;i<=42;i++){
  if(i===0)continue;
  const v=j*37+(hash(i,j,seeds+1)-.5)*29,sign=Math.sign(i),d=44+Math.abs(i)*22.1+(hash(j,i,seeds+3)-.5)*20.4,
   u=fernValleyCentre(v)+sign*d,r=hash(i,j,seeds+4);
  const grove=.45+.21*Math.sin(v*.013)*Math.cos(u*.009)+.10*Math.cos(d*.027+v*.006);
  if(r>grove || d>680)continue;
  if((fernTrailNear(u,v)?.d??Infinity)<4.5)continue;
  const p=fernSeat(u,v),h=groundAtWalk(p.x,p.z),grade=Math.hypot(groundAtWalk(p.x+3,p.z)-h,groundAtWalk(p.x,p.z+3)-h)/3;
  if(grade>.57||h<24||h>362)continue;
  out.push({x:p.x,z:p.z,h,tree:12.6+14.5*hash(i,j,seeds+6),r:.42+.38*hash(j,i,seeds+9),swivel:tau*hash(i,j,seeds+10)});
 }
 return sites=out;
}
function makeLeafLayer(){
 // Six separate, asymmetric boughs. Each has a drooping rib and three
 // slotted pairs of flattened sprays instead of concentric closed tiers.
 const pos=[],idx=[],cc=[];
 const add=(x,y,z,t)=>{const i=pos.length/3;pos.push(x,y,z);cc.push(t,t,t);return i;};
 for(let branch=0;branch<6;branch++){
  const theta=branch*tau/6+.26*Math.sin(branch*2.41),c=Math.cos(theta),s=Math.sin(theta);
  const len=.68+.25*Math.sin(.9+branch*1.84)**2;
  const bend=.16*Math.cos(branch*1.33),drop=.27+.14*Math.cos(branch*3.1);
  const local=(x,t,y,tone)=>add(c*(len*t)-s*(x+bend*t*t),y+.58-.60*t*t*drop,s*(len*t)+c*(x+bend*t*t),tone);
  const ribs=[];
  for(let k=0;k<=5;k++){
   const t=k/5,w=(.16+.019*Math.cos(branch))*Math.sin(Math.PI*t)**.58+.012;
   const peak=local(0,t,.20*(1-t),.92+.12*t);
   const left=local(-w,t,-.08,.64+.21*t),right=local(w,t,-.10,.73+.16*t);
   if(k){const [p,l,r]=ribs.at(-1);idx.push(p,l,left,p,left,peak,p,peak,right,p,right,r);}
   ribs.push([peak,left,right]);
  }
  for(let j=1;j<=4;j++)for(const sign of [-1,1]){
   const t=(j-.32+(sign===1?.12:0))/5, width=(.20+.08*Math.sin(branch+j))*Math.sin(Math.PI*t)**.70;
   const base=local(sign*.035,t-.08,.12*(1-t),.91);
   const tip=local(sign*(width+.105),t+.20,-.17-.05*Math.sin(j+branch),1.13);
   const v=local(sign*width*.83,t+.055,-.063,.81);
   const w=local(sign*width*.66,t+.165,-.18,.72);
   const barb=local(sign*(width+.051),t+.12,-.15,.98);
   idx.push(base,v,barb,base,barb,w,v,tip,barb,barb,tip,w);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3))
   .setAttribute('color',new T.Float32BufferAttribute(cc,3)).setIndex(idx);g.computeVertexNormals();g.computeBoundingSphere();return g;
}
export function fernCedarClear(x,z){
 const a=fernLocal(x,z);if(Math.abs(a.v)>2250||Math.abs(a.u-fernValleyCentre(a.v))>750)return true;
 return !fernCedarSites().some(s=>(x-s.x)**2+(z-s.z)**2<(s.r+.1)**2);
}
export function buildFernreachCedarBanks(){
 const root=new T.Group();root.name='Fernreach broadfan cedar banks';root.position.set(origin.x,0,origin.z);
 const treeMaterial=new T.MeshStandardMaterial({roughness:.89}),foliage=new T.MeshStandardMaterial({roughness:.93,side:T.DoubleSide,vertexColors:true});
 const farMaterial=new T.MeshStandardMaterial({roughness:.90});
 const trunks=new T.CylinderGeometry(.34,.79,1,12),leaves=makeLeafLayer(),distant=new T.IcosahedronGeometry(1,0);
 const regions=new Map(),o=new T.Object3D();
 for(const a of fernCedarSites()){
  const bx=Math.floor(a.x/610),bz=Math.floor(a.z/610),key=bx+':'+bz;
  if(!regions.has(key))regions.set(key,{x:bx*610+305,z:bz*610+305,items:[]});
  regions.get(key).items.push(a);
 }
 const green='#3f6843',grey='#56704d',bark=new T.Color('#684d41'),plant=new T.Color(green),shade=new T.Color(grey),TINT=new T.Color('#5e774c');
 let visibleDetailed=0;
 const groups=[...regions.values()].map(r=>{
  const a=new T.InstancedMesh(trunks,treeMaterial,r.items.length),
   b=new T.InstancedMesh(leaves,foliage,r.items.length*7),
   c=new T.InstancedMesh(distant,farMaterial,r.items.length*2);
  for(const [i,s] of r.items.entries()){
   const x=s.x-origin.x,z=s.z-origin.z, a0=s.swivel;
   o.position.set(x,s.h+s.tree*.435,z);o.rotation.set(.033*Math.sin(a0),a0,.035*Math.cos(a0));o.scale.set(s.r*1.91,s.tree*.91,s.r*1.83);o.updateMatrix();
   a.setMatrixAt(i,o.matrix);a.setColorAt(i,bark.clone().multiplyScalar(.74+.28*Math.abs(Math.sin(a0))));
   for(let j=0;j<7;j++){
    const p=j/7,q=s.tree*(.23+.101*j+.014*Math.sin(j+a0)),rad=s.tree*(.28-.21*p)*(.89+.24*Math.sin(a0+j*3.78)**2);
    o.position.set(x+.49*Math.sin(j+a0)*p,s.h+q,z+.61*Math.cos(j+a0)*p);
    o.rotation.set(.036*Math.cos(a0+j),a0+j*.77,.045*Math.sin(a0+j));o.scale.set(rad,3.96+.53*p,rad*.88);o.updateMatrix();
    b.setMatrixAt(i*7+j,o.matrix);b.setColorAt(i*7+j,plant.clone().lerp(TINT,p*.61+.1*Math.sin(j)).multiplyScalar(.81+.18*Math.sin(j+a0)**2));
   }
   for(let j=0;j<2;j++){
    const width=s.tree*(.23-.075*j);
    o.position.set(x,s.h+s.tree*(.53+j*.22),z);o.scale.set(width,s.tree*.21,width*.86);o.rotation.set(.023,a0,.036);o.updateMatrix();
    c.setMatrixAt(i*2+j,o.matrix);c.setColorAt(i*2+j,shade.clone().lerp(plant,.16+.31*j));
   }
  }
  for(const m of [a,b,c]){m.castShadow=m!==c;m.receiveShadow=true;m.computeBoundingSphere();root.add(m);}
  return {x:r.x,z:r.z,near:[a,b],far:c};
 });
 return {root,receipt:{trees:fernCedarSites().length,canopyFamilies:groups.length,regionalLeafBands:fernCedarSites().length*7},
  update(x,z,air){
   visibleDetailed=0;
   for(const u of groups){
    const near=!air&&Math.hypot(u.x-x,u.z-z)<617;
    for(const m of u.near)m.visible=near;u.far.visible=!near;if(near)visibleDetailed++;
   }
  },
  get visibleDetailed(){return visibleDetailed;},
  dispose(){for(const u of groups)for(const m of [...u.near,u.far])m.dispose();[trunks,leaves,distant,treeMaterial,foliage,farMaterial].forEach(m=>m.dispose());}};
}
