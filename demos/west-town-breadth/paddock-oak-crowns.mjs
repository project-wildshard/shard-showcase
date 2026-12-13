import * as T from 'three';
const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x);
const Rand=(i,j=0)=>{const f=Math.sin(i*23.8781+j*121.87+19.712)*43758.5453;return f-Math.floor(f);};
const crownC=[C('#3d5332'),C('#5d7044'),C('#76844d'),C('#6d7b47'),C('#9b9858'),C('#4d6843')];
function components(o){
 const a=o.geometry.getAttribute('position'),ix=o.geometry.index;
 const v=new T.Vector3(),pts=[],index=new Map(),links=[];
 const get=i=>{
  v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);
  const k=v.toArray().map(n=>Math.round(n*1000)).join('/');
  if(!index.has(k)){index.set(k,pts.length);links.push(pts.length);pts.push(v.clone());}
  return index.get(k);
 };
 const root=x=>{while(x!==links[x]){links[x]=links[links[x]];x=links[x];}return x;};
 for(let i=0,n=ix?.count??a.count;i<n;i+=3){
  const x=get(ix?ix.getX(i):i),y=get(ix?ix.getX(i+1):i+1),z=get(ix?ix.getX(i+2):i+2);links[root(y)]=root(x);links[root(z)]=root(x);
 }
 const boxes=new Map();
 for(const [i,p] of pts.entries()){
  const j=root(i);if(!boxes.has(j))boxes.set(j,new T.Box3());boxes.get(j).expandByPoint(p);
 }
 return [...boxes.values()].filter(b=>{const s=b.getSize(V());return s.x>.09&&s.y>.075&&s.z>.09;});
}
const boundary=[-90,-10,-154,-61];
export function buildPaddockOakCrowns(scene,base){
 base.updateMatrixWorld(true);
 const core=[],cards=[],trunks=[];
 for(const o of base.children){
  if(!o.name.startsWith('Existing_oak_planted_verge_|_Oak_'))continue;
  const b=new T.Box3().setFromObject(o,true),p=b.getCenter(V());
  if(p.x<boundary[0]||p.x>boundary[1]||p.z<boundary[2]||p.z>boundary[3])continue;
  if(o.name.includes('layered_asym'))core.push([o,b]);
  if(o.name.includes('individual_folded'))cards.push([o,b]);
  if(o.name.includes('flared_trunk'))trunks.push([o,b]);
 }
 if(core.length!==8||cards.length!==8||trunks.length!==8)throw Error('Expected eight signed Stable paddock oak assemblies');
 const root=new T.Group();root.name='Paddock oaks with modeled lobed crowns at original stems';
 let p=[],color=[],ix=[];const old=new Map([...core,...cards].map(([o])=>[o,o.visible]));
 const leafMaterial=new T.MeshStandardMaterial({vertexColors:true,roughness:.87,side:T.DoubleSide});
 let leaves=0,lobes=0;
 function leaf(center,axis,side,lung,k,tone){
  const a=p.length/3,normal=V().crossVectors(axis,side).normalize();
  const cuts=[[-1,0],[-.68,-.41],[-.45,-.83],[-.21,-.67],[-.04,-1],[.25,-.70],[.51,-.67],[1,0],[.59,.54],[.32,.78],[.03,.83],[-.21,.62],[-.55,.74],[-.76,.32],[0,0]];
  for(const [i,[x,y]] of cuts.entries()){
   const fold=(i===14?.32:.08-.29*Math.abs(x))*lung;
   const v=center.clone().addScaledVector(axis,x).addScaledVector(side,y).addScaledVector(normal,fold);
   p.push(...v.toArray());color.push(...tone.clone().multiplyScalar(.85+.22*Rand(i,k)+(i===14?.11:0)).toArray());
   if(i<14)ix.push(a+i,a+(i+1)%14,a+14);
  }
 }
 for(const [id,[o,b]] of core.entries()){
  p=[];color=[];ix=[];
  const center=b.getCenter(V()),near=cards.find(([,q])=>q.getCenter(V()).setY(center.y).distanceTo(center)<.45)?.[1];
  if(!near)throw Error('Oak crown cards do not pair with their native core');
  const limit=b.clone().union(near).expandByScalar(.035);
  for(const [mi,m] of o.children.entries())for(const [j,part] of components(m).entries()){
   const pos=part.getCenter(V()),r=part.getSize(V()).multiplyScalar(.5);
   const vol=Math.cbrt(r.x*r.y*r.z),count=Math.max(12,Math.min(150,Math.round(89*vol)));
   if(vol<.08)continue;
   lobes++;
   for(let i=0;i<count;i++){
    const k=id*9913+j*313+mi*577+i*716;
    const t=Rand(k,3)*2-1,a=2.3999632297*i+Rand(k,7)*.74,radius=.28+.70*Math.cbrt(Rand(k,17));
    const horiz=Math.sqrt(1-t*t)*radius;
    const local=V(pos.x+r.x*horiz*Math.cos(a)*1.06,pos.y+r.y*radius*t*.96,pos.z+r.z*horiz*Math.sin(a)*1.07);
    const len=.049+.091*Rand(k,11),width=len*(.39+.15*Rand(k,13));
    if(!limit.containsPoint(local.clone().addScalar(len))||!limit.containsPoint(local.clone().addScalar(-len)))continue;
    const heading=Rand(k,25)*Math.PI*2;
    const direction=V(Math.cos(heading),-.26+.78*Rand(k,27),Math.sin(heading)).normalize().multiplyScalar(len);
    const side=V(-Math.sin(heading),(.52-Rand(k,29))*.71,Math.cos(heading)).normalize().multiplyScalar(width);
    const light=T.MathUtils.smoothstep(local.y,limit.min.y,limit.max.y),tone=crownC[(j+i+id*2)%crownC.length].clone();
    tone.multiplyScalar(.67+.34*light+.15*Rand(k,33));leaf(local,direction,side,width,k,tone);leaves++;
   }
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(color,3)).setIndex(ix);
  g.computeVertexNormals();g.computeBoundingSphere();
  const canopy=new T.Mesh(g,leafMaterial);canopy.name='Paddock oak replacement crown '+id;
  canopy.castShadow=true;canopy.receiveShadow=true;root.add(canopy);
 }
 if(leaves<20000||lobes<100)throw Error('Original lobes did not yield a complete canopy: '+[leaves,lobes]);
 scene.add(root);
 const toggle=enabled=>{root.visible=!!enabled;for(const [o,v] of old)o.visible=enabled?false:v;};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,nativeStems:trunks.length,oldCanopies:old.size,modeledLeaves:leaves,sourceLobes:lobes,originalStemsUnchanged:true}};
}
