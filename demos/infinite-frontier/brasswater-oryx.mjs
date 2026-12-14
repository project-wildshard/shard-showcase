import * as T from 'three';
import {hash,SEED} from './world.mjs';
import {oryxHomes,oryxState,nearOryx,oryxLegIK} from './brasswater-herd-field.mjs';

const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),tau=Math.PI*2;
const dark=C('#40332c'),charcoal=C('#292927'),cream=C('#ded9c1'),buckskin=C('#b8a17e');
const shades=[['#b8aa92','#84755c'],['#c5b39a','#9a866a'],['#adc0b6','#77857e']].map(k=>k.map(C));
const pelvis=[
 {x:-.273,z:.62,front:true},{x:.273,z:.62,front:true},
 {x:-.273,z:-.62,front:false},{x:.273,z:-.62,front:false}
];
const upLen=.525,lowLen=.498,hipY=1.116;
const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide});
material.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 pelt;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n pelt=position;');
 s.fragmentShader=`varying vec3 pelt;
 float hir(vec2 q){vec3 p=fract(q.xyx*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
 float blr(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hir(i),hir(i+vec2(1,0)),f.x),mix(hir(i+vec2(0,1)),hir(i+1.),f.x),f.y);}
 `+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 {
  vec3 p=pelt;float fine=blr(vec2(p.z*43.+p.x*46.,p.y*18.))-.5;
  float blot=blr(vec2(p.x*8.+p.z*5.6,p.y*5.1));
  diffuseColor.rgb*=.88+.21*blot+.18*fine*(1.-smoothstep(.025,.092,length(dFdx(p))+length(dFdy(p))));
 }
 `);
};
material.customProgramCacheKey=()=>'brasswater-oryx-pelt1';

function Geo(){
 const pos=[],colour=[],idx=[],wt=[],bi=[];
 return {
  v(p,t,b=[1],w=[1]){
   const k=pos.length/3;pos.push(...p.toArray());colour.push(...t.toArray());
   for(let i=0;i<4;i++){bi.push(b[i]??0);wt.push(w[i]??0);}return k;
  },
  tri(a,b,c){idx.push(a,b,c);},
  quad(a,b,c,d){idx.push(a,b,c,a,c,d);},
  build(){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(colour,3))
    .setAttribute('skinIndex',new T.Uint16BufferAttribute(bi,4)).setAttribute('skinWeight',new T.Float32BufferAttribute(wt,4)).setIndex(idx);
   g.computeVertexNormals();g.computeBoundingSphere();return g;
  }
 };
}
function sweep(g,path,width,yWidth,skin,shade,N=12){
 let last=[];
 for(let k=0;k<path.length;k++){
  const dir=path[Math.min(k+1,path.length-1)].clone().sub(path[Math.max(k-1,0)]).normalize();
  const left=V(0,1,0).cross(dir);
  if(left.lengthSq()<.001)left.set(1,0,0);left.normalize();
  const lift=dir.clone().cross(left).normalize(),r=Math.max(.001,width[k]),h=Math.max(.001,yWidth[k]),row=[];
  for(let j=0;j<N;j++){
   const a=j/N*tau,side=Math.cos(a),y=Math.sin(a),p=path[k].clone().addScaledVector(left,r*side).addScaledVector(lift,h*y),[bones,weights]=skin(k,j);
   row.push(g.v(p,shade(k,j,y,side,p),bones,weights));
   if(k&&j)g.quad(last[j-1],last[j],row[j],row[j-1]);
  }
  if(k)g.quad(last[N-1],last[0],row[0],row[N-1]);
  if(!k||k===path.length-1)for(let i=1;i<N-1;i++)g.tri(row[0],row[i],row[i+1]);
  last=row;
 }
}
function shape(g,center,sizes,colour,b,segments=9){
 const v=[],w=[],h=[];
 for(let i=0;i<=segments;i++){
  const t=i/segments,a=t*Math.PI,r=Math.sin(a);
  v.push(center.clone().add(V(0,0,-sizes.z*Math.cos(a))));w.push(r*sizes.x);h.push(r*sizes.y);
 }
 sweep(g,v,w,h,()=>[[b],[1]],()=>colour,12);
}
function bodyGeometry(style) {
 const g=Geo(),[tan,shade]=shades[style];
 const path=[[0,1.32,-.93],[0,1.42,-.76],[0,1.47,-.49],[0,1.51,-.16],[0,1.50,.19],[0,1.55,.49],[0,1.61,.68],[0,1.64,.84]].map(p=>V(...p));
 sweep(g,path,[.043,.34,.415,.377,.367,.443,.351,.094],[.11,.383,.463,.411,.41,.45,.36,.12],
 ()=>[[1],[1]],(i,j,y,s,p)=>{
  const t=tan.clone().lerp(y>.11?shade:cream,y>.11?.29+.14*y:.19-.32*y);
  const belt=Math.abs(s)>.85&&y<.13&&y>-.23;
  if(belt)t.lerp(dark,.65-.32*Math.abs(y));
  return t.multiplyScalar(.91+.15*hash(i,j,SEED+3451));
 },23);
 const neck=[V(0,1.44,.63),V(0,1.62,.69),V(0,1.79,.82),V(0,1.88,.99),V(0,1.87,1.103)];
 sweep(g,neck,[.32,.243,.183,.145,.129],[.259,.24,.197,.148,.13],i=>i<2?[[1,2],[.65-.22*i,.35+.22*i]]:[[2,3],[i===4?.16:.86,i===4?.84:.14]],
  (i,j,y,s)=>tan.clone().lerp(s<-.7?shade:cream,.22+.29*Math.max(0,y)),16);
 const skull=[V(0,1.86,.96),V(0,1.90,1.102),V(0,1.86,1.22),V(0,1.80,1.343),V(0,1.74,1.45),V(0,1.727,1.503)];
 sweep(g,skull,[.113,.157,.148,.11,.071,.049],[.12,.157,.133,.102,.073,.054],()=>[[3],[1]],(i,j,y,s)=>{
  const mask=i>3||Math.abs(s)>.63&&y>-.42;
  return cream.clone().lerp(mask?charcoal:tan,mask?.88:.23).multiplyScalar(.91+.18*y);
 },14);
 for(const side of [-1,1]){
  shape(g,V(side*.139,1.912,1.152),V(.023,.022,.025),charcoal,3,6);
  const ps=[V(side*.11,1.966,1.03),V(side*.21,2.04,.985),V(side*.31,2.083,.924),V(side*.383,2.142,.897)];
  sweep(g,ps,[.071,.062,.037,.006],[.042,.038,.026,.004],()=>[[3],[1]],(i,j,y)=>y>.0?tan.clone().lerp(cream,.43):dark,8);
  const horn=[];
  for(let j=0;j<=23;j++){
   const t=j/23;horn.push(V(side*(.092+.15*t+.033*t*t),2.003+.83*t-.17*t*t,1.043-.43*t-.39*t*t));
  }
  const widths=horn.map((_,i)=>.057*(1-i/24)**.82*(1+.11*Math.sin(i*2.2))+.004);
  sweep(g,horn,widths,widths,()=>[[3],[1]],(j,i,y)=>dark.clone().lerp(charcoal,.26+.32*j/24).multiplyScalar(.72+.26*hash(i,j,SEED+3469)),9);
 }
 const tail=[V(0,1.442,-.733),V(-.013,1.24,-.970),V(.04,1.03,-1.056),V(.085,.893,-1.109)];
 sweep(g,tail,[.052,.044,.065,.018],[.046,.042,.061,.016],i=>i===0?[[1,4],[.52,.48]]:[[4],[1]],i=>i<2?tan:dark,9);
 for(const [i,h] of pelvis.entries()){
  const id=5+i*3,sign=Math.sign(h.x),front=h.front;
  const upper=[
   V(h.x*.88,hipY+.258,h.z+(front?.015:-.011)),V(h.x,hipY+.083,h.z),
   V(h.x*1.025,hipY-.115,h.z),V(h.x,hipY-.27,h.z),V(h.x,hipY-upLen,h.z)];
  sweep(g,upper,front?[.074,.15,.113,.067,.047]:[.145,.18,.124,.073,.047],[.111,.202,.159,.116,.052],
   i=>i<2?[[1,id],[i===0?.70:.30,i===0?.30:.70]]:i===4?[[id,id+1],[.45,.55]]:[[id],[1]],
   (i,j,y,s)=>(i<3?tan:cream).clone().lerp(i===3?dark:shade,.46+Math.abs(s)*.16),13);
  const lower=Array.from({length:6},(_,j)=>V(h.x,hipY-upLen-j/5*lowLen,h.z+(j===4?.016:0)));
  sweep(g,lower,[.050,.041,.034,.036,.034,.032],[.05,.046,.038,.038,.036,.038],
   k=>k===0?[[id,id+1],[.23,.77]]:k===5?[[id+1,id+2],[.29,.71]]:[[id+1],[1]],
   (k,j)=>cream.clone().lerp(dark,k===1?.11:k>3?.62:.28),9);
  shape(g,V(h.x-.025*sign,hipY-upLen-lowLen+.014,h.z+.029),V(.062,.069,.143),charcoal,id+2,6);
 }
 return g.build();
}
const bodies=[0,1,2].map(bodyGeometry);

export function buildFrontierUngulate(type,scale){
 const mesh=new T.SkinnedMesh(bodies[type],material);
 mesh.name='Brasswater oryx, bone-skinned';
 const bones=[];
 function bone(name,parent,p){
  const a=new T.Bone();a.name=name;a.position.copy(p);if(parent===null)mesh.add(a);else bones[parent].add(a);
  bones.push(a);return a;
 }
 const root=bone('pelvis',null,V(0,0,0)),spine=bone('spine',0,V(0,0,0)),neck=bone('neck',1,V(0,1.44,.63)),head=bone('head',2,V(0,.42,.43)),tail=bone('tail',1,V(0,1.442,-.733));
 const legs=[];
 for(const [k,q] of pelvis.entries()){
  const j=5+k*3,thigh=bone('upper'+k,0,V(q.x,hipY,q.z)),knee=bone('cannon'+k,j,V(0,-upLen,0)),foot=bone('hoof'+k,j+1,V(0,-lowLen,0));
  legs.push({thigh,knee,foot,...q});
 }
 mesh.updateMatrixWorld(true);
 const skeleton=new T.Skeleton(bones);mesh.bind(skeleton);mesh.normalizeSkinWeights();
 mesh.scale.setScalar(scale);mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true;
 function pose(q,t){
  mesh.position.set(q.x,q.y,q.z);mesh.rotation.y=q.heading;
  const move=Math.min(1,q.pace/4.8),ambling=q.pace>.35;
  const rise=.029*Math.sin(q.phase*2)*move;
  root.position.y=rise;spine.rotation.x=.022*Math.cos(q.phase)*move;
  neck.rotation.x=.08+.59*q.browse*(1-move)+.056*Math.sin(q.phase)*move;
  head.rotation.x=-.036-.077*Math.sin(q.phase+.44)*move;
  tail.rotation.x=.13+.32*Math.sin(t*2.7+q.key*.3)*move;tail.rotation.z=.17*Math.sin(t*1.95+q.key);
  for(const [i,b] of legs.entries()){
   const ph=q.phase+(i===0||i===3?0:Math.PI)+(!b.front?.38:0);
   const stance=Math.sin(ph),height=ambling?Math.max(0,stance)*(.07+.21*move):.025*Math.max(0,stance),dz=(.086+.23*move)*Math.cos(ph)*(ambling?1:.16);
   const k=oryxLegIK(-upLen-lowLen+.006+height-rise,dz,upLen,lowLen,b.front?1:-1);
   b.thigh.rotation.x=k.hip;b.knee.rotation.x=k.knee;b.foot.rotation.x=-.37*(k.hip+k.knee)+.09*height;
  }
 }
 return {mesh,pose,bones};
}
export function buildBrasswaterHerd(){
 const root=new T.Group();root.name='Brasswater oryx herd';
 const actors=oryxHomes.map(h=>{const a=buildFrontierUngulate(h.colour,h.scale);root.add(a.mesh);return {h,...a};});
 let first=-1,latest=[];
 function tick(t,player,active){
  if(active&&first<0&&nearOryx(player.x,player.z,player.y))first=t;
  if(first>0&&t-first>86&&!nearOryx(player.x,player.z,player.y))first=-1;
  const age=first<0?-1:t-first;
  latest=actors.map(a=>{const q=oryxState(a.h,age,t);a.pose(q,t);return q;});
 }
 tick(0,{x:0,z:0,y:0},false);
 return {root,tick,state:()=>({animals:actors.length,bonesPerAnimal:actors[0].bones.length,cameraReactive:true,
  aware:first>=0,fled:latest.filter(q=>q.fled).length,first:latest[0]})};
}
