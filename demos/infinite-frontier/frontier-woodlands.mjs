import * as T from 'three';
import {TILE,SEED,hash,treeSeeds,renderedHeight,land} from './world.mjs';
import {climate} from './frontier-climate.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const tau=Math.PI*2,Tone=[
 ['#243b2a','#395236','#5d6d42','#8d9661'],
 ['#3a5046','#486a56','#627d5b','#8fa37a'],
 ['#484135','#665d3b','#807249','#958965']
].map(p=>p.map(C));
const Bark=['#3e3427','#695943','#817352','#423d31'].map(C);
const matWood=new T.MeshStandardMaterial({vertexColors:true,roughness:.94});
const matLeaf=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide});
function layer(){
 const p=[],c=[],i=[];
 function v(q,t){const a=p.length/3;p.push(q.x,q.y,q.z);c.push(...t.toArray());return a;}
 return {v,tri(a,b,c){i.push(a,b,c);},
  mesh(){const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(i);g.computeVertexNormals();g.computeBoundingSphere();return g;}};
}
function tube(b,centres,radii,seed,sides){
 let previous=[];
 for(const [j,p] of centres.entries()){
  const a=centres[Math.min(j+1,centres.length-1)].clone().sub(centres[Math.max(j-1,0)]).normalize();
  const u=V(1,.2,0).cross(a).normalize(),v=a.clone().cross(u),ring=[];
  for(let k=0;k<sides;k++){
   const t=k/sides*tau,c=.88+.21*hash(seed+k,j,SEED+540),r=radii[j]*c;
   const q=p.clone().addScaledVector(u,r*Math.cos(t)).addScaledVector(v,r*Math.sin(t)),g=Bark[(k+Math.round(t/5))%4].clone().multiplyScalar(.80+.33*hash(k,seed+17*j,SEED+542));
   ring.push(b.v(q,g));
  }
  if(j)for(let k=0;k<sides;k++){
   const m=(k+1)%sides;b.tri(previous[k],previous[m],ring[k]);b.tri(previous[m],ring[m],ring[k]);
  }
  previous=ring;
 }
}
function blade(b,p,r,rotation,tilt,seed,pal){
 const d=V(Math.cos(rotation),tilt,Math.sin(rotation)).normalize(),u=V(-d.z,.03,d.x).normalize(),n=d.clone().cross(u),w=r*(.41+.20*hash(seed,29,SEED+545));
 const c=pal[Math.floor(hash(seed,31,SEED+548)*pal.length)].clone().multiplyScalar(.83+.26*hash(seed,33,SEED+550));
 const a=b.v(p.clone().addScaledVector(d,-r),c.clone().multiplyScalar(.82)),
  x=b.v(p.clone().addScaledVector(d,-.28*r).addScaledVector(u,-w),c),
  m=b.v(p.clone().addScaledVector(n,.22*r),c.clone().multiplyScalar(1.14)),
  z=b.v(p.clone().addScaledVector(d,.23*r).addScaledVector(u,w*.85),c),q=b.v(p.clone().addScaledVector(d,r).addScaledVector(n,-.15*r),c.clone().multiplyScalar(.98));
 b.tri(a,x,m);b.tri(a,m,z);b.tri(x,q,m);b.tri(m,q,z);
}
function treePrototype(kind,detail){
 const wood=layer(),leaf=layer(),s=7823+kind*419+detail*61,twig=count=>count+(detail?2:0);
 const trunk=[V(-.008,-.03,0),V(.025,.32,.034),V(.052,.63,.025),V(.093,.92,.075)];
 const pine=kind===1,dry=kind===2,branches=detail?11:7,per=detail?17:8,sub=detail?3:2;
 tube(wood,trunk,[.072,.045,.028,.006],s,twig(7));
 for(let i=0;i<branches;i++){
  const angle=(2.39996*i+.5*hash(i,s,SEED+551))%tau,level=.33+i/branches*.51;
  const extent=(pine?.36*(1.-level*.67):dry?.186+.22*Math.sin(level*3.1):.221+.19*Math.sin(level*3.73))*(.73+.42*hash(i,s,SEED+556));
  const root=V(.015+.043*level,level,.022),v=V(Math.cos(angle),0,Math.sin(angle));
  const tip=root.clone().addScaledVector(v,extent).add(V(.013,pine?.12:.14+.048*hash(i,s,SEED+558),.031));
  const elbow=root.clone().lerp(tip,.61).add(V(.021,.045,.01));
  tube(wood,[root,elbow,tip],[.031-i*.0011,.019-i*.00063,.005],s+i*83,twig(5));
  for(let j=0;j<sub;j++){
   const a=angle+(j-1)*.83,t=.076+.059*hash(i,j+s,SEED+559);
   const furt=tip.clone().lerp(elbow,.205*j).add(V(Math.cos(a)*t,.039+j*.034,Math.sin(a)*t));
   if(detail)tube(wood,[elbow,tip.clone().lerp(furt,.55),furt],[.011,.006,.002],s+i*79+j*64,5);
   const cluster=(dry?.10:pine?.124:.154)*(.79+hash(i,j,s)*.31);
   for(let k=0;k<per;k++){
    const k0=s+931*i+211*j+k,d0=hash(k0,1,SEED+560)*tau,rr=Math.cbrt(hash(k0,4,SEED+562))*cluster;
    const height=(hash(k0,11,SEED+568)-.50)*cluster*(pine?1.17:1.44);
    const p=furt.clone().add(V(Math.cos(d0)*rr,height,Math.sin(d0)*rr));
    blade(leaf,p,(detail?.030:.049)+.021*hash(k0,19,SEED+570),hash(k0,2,SEED+571)*tau,(hash(k0,5,SEED+573)-.5)*1.54,k0,Tone[kind]);
   }
  }
 }
 return [wood.mesh(),leaf.mesh()];
}
const assets=Array.from({length:3},(_,kind)=>[treePrototype(kind,false),treePrototype(kind,true)]);
export function growFrontierWoodland(cx,cz,n,ring,sample=null){
 const root=new T.Group(),placed=treeSeeds(cx,cz),groups=[[],[],[]];
 let total=0;
 for(const a of placed){
  const r=climate(a.x,a.z);
  const outer=r.macro?.weight>.60;
  if(!outer&&(r.w[0]>.45||r.w[1]>.57))continue;
  const type=outer?r.macro.blend[2]>.35?1:r.macro.blend[1]>.20?2:0:r.w[2]>.36?1:r.w[1]>.33?2:0;
  groups[type].push(a);total++;
  const seed=Math.floor(a.x*3)^Math.floor(a.z*5);
  if(type===1&&ring<=1&&hash(seed,59,SEED+582)>.29){
   const dir=hash(seed,61,SEED+582)*tau,count=hash(seed,65,SEED+582)>.70?2:1;
   for(let i=0;i<count;i++){
    const t=dir+i*2.4,x=a.x+9.2*Math.cos(t),z=a.z+9.2*Math.sin(t),b=land(x,z);
    if(x<cx*TILE+.7||x>(cx+1)*TILE-.7||z<cz*TILE+.7||z>(cz+1)*TILE-.7||b.y<11||!b.forest)continue;
    groups[type].push({x,z,scale:a.scale*(.47+.11*hash(seed,i+3,SEED+582)),rot:t});total++;
   }
  }
 }
 const m=new T.Matrix4(),q=new T.Quaternion(),p=V(),scale=V(),up=V(0,1,0);
 const active=ring<=1?1:0;
 for(const [i,list] of groups.entries()){
  if(!list.length)continue;
  const dw=new T.InstancedMesh(assets[i][active][0],matWood,list.length),dl=new T.InstancedMesh(assets[i][active][1],matLeaf,list.length);
  dw.receiveShadow=true;dl.receiveShadow=true;
  for(const [j,a] of list.entries()){
   const y=(sample?sample(a.x,a.z):renderedHeight(cx,cz,a.x,a.z,n))-.17,variation=.77+.43*hash(Math.floor(a.x),Math.floor(a.z),SEED+581);
   q.setFromAxisAngle(up,a.rot);
   p.set(a.x-cx*TILE,y,a.z-cz*TILE);scale.set(a.scale*variation,a.scale*(i===1?1.32:.92),a.scale*variation);
   m.compose(p,q,scale);dw.setMatrixAt(j,m);dl.setMatrixAt(j,m);
  }
  root.add(dw,dl);
 }
 return {root,total,groups:groups.map(a=>a.length)};
}
