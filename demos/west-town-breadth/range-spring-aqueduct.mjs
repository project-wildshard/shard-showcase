import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),lerp=T.MathUtils.lerp;
const decisions=[
 [-67.6,143.6,1.39],[-70.8,147,1.36],[-73.1,133.9,1.39],[-75.8,138.7,1.51],[-78.2,145.1,1.40],
 [-80.4,131.7,1.53],[-69.0,130.,1.58],[-82.8,137.1,1.50],
 ...[143,137.5,130.4,148.7,124.5].flatMap(z=>[-70,-75,-80,-85,-90,-96,-102].map(x=>[x,z,1.52]))
];
const stone=['#ae9c81','#938674','#a29985','#8a8271','#999381','#746d5a'].map(C);
const caps=['#655e50','#8f856d','#a3977d','#b2a283'].map(C);
const leaves=['#58674c','#73815a','#6a7550','#3e5340','#8b8d57'].map(C);
const h=(a,b)=>{const x=Math.sin(a*127.39+b*311.47+17.63)*43758.5453;return x-Math.floor(x);};
class Mash{
 constructor(){this.p=[];this.c=[];this.i=[];}
 pnt(v,c){const i=this.p.length/3;this.p.push(v.x,v.y,v.z);this.c.push(c.r,c.g,c.b);return i;}
 shell(planes,col){
  const a=planes.map(v=>this.pnt(v,col));
  const quads=[[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]];
  for(const [x,y,z,w] of quads)this.i.push(a[x],a[y],a[z],a[x],a[z],a[w]);
 }
 triangle(a,b,c,t){this.i.push(this.pnt(a,t),this.pnt(b,t),this.pnt(c,t.clone().multiplyScalar(1.10)));}
 mesh(m,n,cast=true){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(this.p,3))
   .setAttribute('color',new T.Float32BufferAttribute(this.c,3)).setIndex(this.i);
  g.computeVertexNormals();g.computeBoundingSphere();
  const o=new T.Mesh(g,m);o.name=n;o.receiveShadow=true;o.castShadow=cast;return o;
 }
}
function stoneMaterial(){
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.93});
 m.customProgramCacheKey=()=> 'native-range-aqueduct-weathered-shell';
 m.onBeforeCompile=s=>{
  const line='varying vec3 aqueductPos;\n';
  s.vertexShader=line+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n aqueductPos=(modelMatrix*vec4(transformed,1.0)).xyz;');
  s.fragmentShader=line+`
   float aqWh(vec3 p){p=fract(p*vec3(.1031,.1141,.1097));p+=dot(p,p.yxz+23.11);return fract((p.x+p.z)*p.y);}
   float aqWn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(aqWh(i),aqWh(i+vec3(1,0,0)),f.x),mix(aqWh(i+vec3(0,1,0)),aqWh(i+vec3(1,1,0)),f.x),f.y),
     mix(mix(aqWh(i+vec3(0,0,1)),aqWh(i+vec3(1,0,1)),f.x),mix(aqWh(i+vec3(0,1,1)),aqWh(i+vec3(1,1,1)),f.x),f.y),f.z);
   }
  `+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {
    vec3 w=aqueductPos;
    float drip=aqWn(w*vec3(1.43,.293,1.51)), broad=aqWn(w*.53), chip=aqWn(w*21.4);
    float floorFade=1.-smoothstep(.04,1.68,w.y);
    float moss=smoothstep(.44,.82,.38*drip+.28*broad+floorFade*.5);
    float powder=aqWn(w*vec3(3.3,4.8,3.68));
    float fine=1.-smoothstep(.027,.12,max(length(dFdx(w)),length(dFdy(w))));
    diffuseColor.rgb*=.77+.24*broad+.16*powder+.082*chip*fine;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.123,.142,.084),moss*.43);
    roughnessFactor=.86+.12*powder;
   }`);
 };
 return m;
}
export function buildRangeSpringAqueduct(scene,base,floor,view){
 const terrain=base.getObjectByName('WIP_precinct_ground'),stock=terrain?.geometry;
 if(!stock||typeof view!=='function')throw Error('Expected original southern terrain and walking route');
 scene.updateMatrixWorld(true);
 const path=Array.from({length:182},(_,i)=>view(i/181).eye),present=[],r=new T.Raycaster(V(),V(0,-1,0),0,4.4);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===terrain||o.isInstancedMesh||o.material?.transparent)return;
  const b=new T.Box3().setFromObject(o,true),size=b.getSize(V());
  if(b.min.x< -49&&b.max.x> -104&&b.min.z<160&&b.max.z>118&&b.max.y>.15&&b.min.y<4.6&&size.x<65&&size.z<76)
   present.push([o,b]);
 });
 const make=([x,z,a],y=0)=>(u,v,w)=>V(x+u*Math.cos(a)+w*Math.sin(a),y+v,z-u*Math.sin(a)+w*Math.cos(a));
 const piers=[-10.4,-5.2,0,5.2,10.4];let chosen=null,checked=0;
 for(const seat of decisions){
  const w=make(seat);let clear=Infinity,ys=[],sighted=0;
  outer:for(const z of [-1.3,-.66,0,.66,1.3])for(let x=-11.2;x<=11.2;x+=.8){
   const p=w(x,0,z);const f=floor(p.x,p.z);checked++;
   const gap=Math.min(...path.map(([a,,b])=>Math.hypot(a-p.x,b-p.z)));
   if(gap<7.1||!Number.isFinite(f)||f<-.11||f>.39){ys=[];break outer;}
   r.ray.origin.set(p.x,3.9,p.z);
   const pier=Math.min(...piers.map(v=>Math.abs(x-v)))<.79;
   if(r.intersectObjects(present.filter(([,q])=>p.x>=q.min.x&&p.x<=q.max.x&&p.z>=q.min.z&&p.z<=q.max.z).map(([o])=>o),false).some(h=>h.point.y>f+(pier?.16:1.21))){ys=[];break outer;}
   clear=Math.min(clear,gap);ys.push(f);
  }
  if(ys.length>=135&&Math.max(...ys)-Math.min(...ys)<.14){
   const look=new T.Raycaster(),to=w(0,4.6,-.4);
   for(const t of [.81,.94,1]){
    const from=V(...view(t).eye),outward=V(Math.sin(seat[2]),0,Math.cos(seat[2]));
    const viewing=from.clone().sub(to);viewing.y=0;
    if(viewing.normalize().dot(outward)<.73)continue;
    look.far=to.distanceTo(from)-.35;
    look.set(from,to.clone().sub(from).normalize());
    const region=new T.Box3().setFromPoints([from,to]);
    if(!look.intersectObjects(present.filter(([,q])=>q.intersectsBox(region)).map(([o])=>o),false).length)sighted++;
   }
   if(sighted>=2){chosen={seat,clear,ys,sighted};break;}
  }
 }
 if(!chosen)throw Error('No unobstructed original site for the southern aqueduct');
 const low=Math.min(...chosen.ys),w=make(chosen.seat,low-.012),surface=new Mash(),shell=new Mash(),green=new Mash();
 const block=(batch,col,x,yy,z,dx,dy,dz,ch=0)=>{
  const v=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]
   .map(([a,b,c],i)=>w(x+a*dx*.5+ch*(h(i,x)-.5),yy+b*dy*.5+ch*(h(i,x+.3)-.5),z+c*dz*.5+ch*(h(i,z)-.5)));
  batch.shell(v,col);
 };
 for(const [j,x] of piers.entries()){
  for(let i=0;i<10;i++){
   const y=(i+.5)*.267,extent=1.28-.32*i/9+(i<2?.24:0);
   if(i===2||i===7)block(shell,caps[i%caps.length],x,y-.06,0,extent+.25,.19,2.32,.022);
   for(const side of [-1,1]){
    const q=h(i,j),wid=.57*extent;
    block(surface,stone[(i+j)%stone.length].clone().multiplyScalar(.90+.21*q),x+side*.21*extent,y,0,
     wid,.259,2.10-.096*i/9,.057);
   }
  }
 }
 let gates=0,blocks=0;
 const r0=2.095,r1=2.51,spring=2.39;
 for(let i=0;i<4;i++){
  const x=(piers[i]+piers[i+1])*.5;
  gates++;
  const at=(a,r,z)=>w(x+r*Math.cos(a),spring+Math.sin(a)*r*.87,z);
  for(let q=0;q<23;q++){
   const a=Math.PI*q/23,b=Math.PI*(q+.981)/23,bulge=.034*(h(i,q)-.5),deep=1.07+.054*h(q,i);
   const ring=[at(a,r0+bulge,-deep),at(b,r0-bulge,-deep),at(b,r1+bulge,-deep),at(a,r1-bulge,-deep),
    at(a,r0+bulge,deep),at(b,r0-bulge,deep),at(b,r1+bulge,deep),at(a,r1-bulge,deep)];
   shell.shell(ring,caps[(q+i)%caps.length].clone().multiplyScalar(.88+.25*h(q,i)));
   blocks++;
  }
  for(let j=0;j<14;j++){
   const xa=-2.58+j*5.16/14,xb=-2.58+(j+1)*5.16/14;
   const s=x=>spring+.865*Math.sqrt(Math.max(0,r1*r1-x*x))-.025;
   for(const side of [-1,1]){
    const depth=side*.93,y=5.02+.029*Math.sin(x*.7+j);
    const q=[w(x+xa,s(xa),depth-.13),w(x+xb,s(xb),depth-.13),w(x+xb,y,depth-.13),w(x+xa,y,depth-.13),
     w(x+xa,s(xa),depth+.13),w(x+xb,s(xb),depth+.13),w(x+xb,y,depth+.13),w(x+xa,y,depth+.13)];
    surface.shell(q,stone[(j+i)%stone.length].clone().multiplyScalar(.91+.21*h(i,j)));
   }
  }
 }
 for(let j=0;j<43;j++){
  const x=-10.9+(j+.5)*21.8/43,palette=caps[j%caps.length];
  block(shell,palette,x,5.11,0,21.8/43-.010,.22,2.40+.024*h(j,3),.032);
  for(const rail of [-1,1]){
   block(surface,stone[(j+2)%stone.length],x,5.36,rail*.87,.499,.32,.31,.028);
   block(shell,palette.clone().lerp(stone[1],.29),x,5.54,rail*.90,.503,.105,.42,.019);
  }
 }
 // Stems show how moisture now persists along the ruin. Broken masses,
 // no planar texture or foliage in an arch opening.
 for(let i=0;i<16;i++){
  const choice=piers[i%5],x=choice+(h(i,50)-.5)*.42,face=i%2?1:-1;
  for(let j=0;j<67;j++){
   const a=h(i,j),b=h(j,i),c=h(i+j,91);
   const y=.48+3.93*a,p=w(x+.30*Math.sin(a*6.4+i)+(b-.5)*.40,y,face*(1.115+.052*c));
   let q=p.clone();q.y+=.08+.19*b;q.x+=.07*c-.025;
   const l=.044+.066*c,r=.11+.135*h(j,27);
   green.triangle(p.clone(),q.clone().add(V(l,0,.066*face)),q.clone().add(V(.023,r,0)),leaves[(j+i)%leaves.length]);
   green.triangle(p.clone(),q.clone().add(V(-l,.021,.044*face)),q.clone().add(V(.023,r,0)),leaves[(j+i+1)%leaves.length]);
  }
 }
 const root=new T.Group();root.name='South Range · four spring-water vaults outside the original approach';
 const mat=stoneMaterial();
 root.add(surface.mesh(mat,'Carved ashlar piers and spandrels'),shell.mesh(mat,'Deep fitted arches and crown channel'),
  green.mesh(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.95}),'Drooping living ivy',false));
 scene.add(root);
 return {root,toggle(on){if(terrain.geometry!==stock)throw Error('Must keep native Range collision and footing');root.visible=!!on;},
  receipt:{nativeFootingSamples:chosen.ys.length,sceneClearanceProbes:checked,clearOriginalApproachSightlines:chosen.sighted,nearestOriginalWalkMetres:+chosen.clear.toFixed(2),mount:chosen.seat,
   masonryArches:gates,cutVoussoirs:blocks,artSpanMetres:21.8,riseMetres:5.6,originalTerrainAndPathRetained:true,addedColliders:0,drawBatches:3}};
}
