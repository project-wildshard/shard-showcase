import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const stalls=[
 {id:'east south stall',x:-24,z:7,colors:['#a89c83','#74604d','#727d69']},
 {id:'east north stall',x:-24,z:-7,colors:['#a69c86','#837650','#867958']},
 {id:'west south stall',x:-48,z:7,colors:['#a79b87','#886955','#998974']},
];
const signs=[
 {role:'Quest Board',x:-36,z:-17,w:6,f:1},
 {role:'Contracts',x:-26,z:17,w:6,f:-1},
 {role:'Trophies',x:-42,z:18,w:10,f:-1},
 {role:'Feats',x:-54,z:12,w:4,f:-1},
];
const C=s=>new T.Color(s);
const seed=k=>{const u=Math.sin(k*73.519+.73)*29872.73;return u-Math.floor(u);};
function geom(pos,idx=null){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3));
 if(idx)g.setIndex(idx);g.computeVertexNormals();return g;
}
function textile(name,side=T.DoubleSide){
 const m=new T.MeshStandardMaterial({name,color:'#ffffff',vertexColors:true,side,roughness:.96});
 m.customProgramCacheKey=()=> 'w0b-civic-textile-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 civicP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n civicP=position;');
  s.fragmentShader='varying vec3 civicP;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 q=civicP;
   float samp=max(length(dFdx(q)),length(dFdy(q)));
   float clothFine=(1.-smoothstep(.006,.032,samp));
   float weave=sin(q.x*187.+2.*sin(q.z*82.))*sin((q.y+q.z)*192.);
   float broad=sin(q.x*19.1+q.z*10.1)*sin(q.y*11.+q.z*17.2);
   diffuseColor.rgb*=.94+(.028+.038*clothFine)*weave+.052*broad;
  `);
 };
 return m;
}

export function furnishCivicCourt({scene}){
 const root=new T.Group();root.name='West Town civic and vendor footprint renovation';
 const bins=new Map(),changes=[],checks=[];
 let activeBounds=null;
 function add(type,mesh,col,k){
  if(!bins.has(type))bins.set(type,[]);
  const g=mesh.index?mesh.toNonIndexed():mesh;
  if(g!==mesh)mesh.dispose();
  const p=g.attributes.position;
  if(!g.attributes.uv)g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.count*2),2));
  const v=new Float32Array(p.count*3),lo=new T.Vector3(),bounds=new T.Box3();
  for(let i=0;i<p.count;i++){
   lo.fromBufferAttribute(p,i); bounds.expandByPoint(lo);
   const t=.91+.047*Math.sin(lo.y*14.2+k)+.054*seed(k+lo.x*31.6+lo.z*40.11);
   v.set([col.r*t,col.g*t,col.b*t],i*3);
  }
  g.setAttribute('color',new T.BufferAttribute(v,3));
  bins.get(type).push(g);if(activeBounds)activeBounds.union(bounds);
 }
 function box(type,x,y,z,w,h,d,tint,k){
  add(type,new T.BoxGeometry(w,h,d).translate(x,y,z),tint,k);
 }
 function cloth(stall,i,part){
  const pos=[],idx=[],nx=8,nz=14;
  for(let b=0;b<=nz;b++)for(let a=0;a<=nx;a++){
   const u=(part+a/nx)/7,v=b/nz;
   const x=3.62*(u-.5),z=2.48*(v-.5);
   const y=3.072+.26*(1.-Math.pow(Math.abs(z)/1.24,1.6))+
    .024*Math.sin(u*34.+v*4+i)*Math.sin(v*Math.PI);
   pos.push(stall.x+x,y,stall.z+z);
   if(a&&b){const k=b*(nx+1)+a;idx.push(k,k-nx-1,k-1,k-nx-1,k-nx-2,k-1);}
  }
  add('cloth',geom(pos,idx),C(stall.colors[part%3]),i*11+part);
  for(const side of [-1,1]){
   const v=[],ix=[];
   for(let j=0;j<=14;j++){
    const t=j/14,u=(part+t)/7,x=3.62*(u-.5),z=side*(1.240+.014*Math.sin(t*Math.PI));
    const drop=.105+.086*Math.sin(Math.PI*t)**2;
    v.push(stall.x+x,3.075,stall.z+z, stall.x+x,3.075-drop,stall.z+z+.012*side);
    if(j){const k=j*2;ix.push(k-2,k,k+1,k-2,k+1,k-1);}
   }
   add('cloth',geom(v,ix),C(stall.colors[part%3]).multiplyScalar(.86),i*41+part+side);
  }
 }
 const dark=C('#565047'),oak=C('#775f48'),toe=C('#5b4d3d');
 const pottery=['#5d6d62','#9a795d','#b29970','#6b887d','#a3836c'].map(C);
 const vol0=[[0,0],[.82,0],[1,.08],[.95,.53],[.84,.69],[.60,.77],[.53,.94],[.6,1],[.45,1],[.42,.9],[.02,.45]];
 const vol1=[[0,0],[.84,0],[.97,.26],[1,.72],[.93,.94],[.96,1],[.84,1],[.77,.87],[0,.26]];
 for(const [i,stall] of stalls.entries()){
  const {x,z}=stall;activeBounds=new T.Box3();
  for(let j=0;j<7;j++)cloth(stall,i,j);
  for(let j=0;j<5;j++)box('wood',x,1.298,z+(j-2)*.355,3.21,.050,.344,j%2?oak:toe,i*13+j);
  for(const edge of [-1,1]){
   box('wood',x,1.265,z+edge*.871,3.28,.094,.061,oak,i*71+edge);
   for(let q=0;q<12;q++){
    const t=(q-5.5)*.25;
    box('wood',x+t,.56,z+edge*.906,.229,.963,.025,(q+i)%3?oak:toe,i*41+q+edge);
   }
   box('wood',x,.928,z+edge*.929,3.12,.081,.033,dark,i*41+edge);
  }
  const jars=i===2?8:10;
  for(let j=0;j<jars;j++){
   const k=140+i*37+j*19,col=pottery[(i+j)%pottery.length],w=.085+.091*seed(k),h=.119+.22*seed(k+1);
   const profile=(j%3===1?vol1:vol0).map(([r,y])=>new T.Vector2(r*w,y*h));
   const jt=x+(j%5-2)*.47+(seed(k+3)-.5)*.13;
   const jz=z+(Math.floor(j/5)-.5)*.51+(seed(k+9)-.5)*.12;
   add('clay',new T.LatheGeometry(profile,10).translate(jt,1.323,jz),col,k);
  }
  const min=activeBounds.min,max=activeBounds.max;
  const maxW=1.86,maxD=1.28;
  if(min.x<x-maxW||max.x>x+maxW||min.z<z-maxD||max.z>z+maxD)throw Error('Stall reno escaped donor footprint');
  checks.push({kind:'stall',anchor:[x,z],originalFootprint:[maxW*2,maxD*2],bounds:[min.toArray(),max.toArray()]});
  changes.push({id:stall.id,canopyRuns:7,pots:jars});
 }
 for(const [i,s] of signs.entries()){
  const {x,z,w,f}=s, k=i*31;
  activeBounds=new T.Box3();
  // Existing titles and twelve trophy recesses remain visible. Add frame
  // surround inside the original panel span and small notice sheets only
  // on the other three boards. Decorative texture, no quest promise.
  for(const x0 of [-1,1])box('wood',x+x0*(w*.5-.10),2.155,z+f*.228,.17,2.24,.079,oak,k+x0);
  for(const y of [1.06,3.21])box('wood',x,y,z+f*.228,w-.07,.12,.09,toe,k+y);
  if(s.role!=='Trophies'){
   for(let j=0;j<Math.floor(w*.87);j++){
    const px=x+(seed(k+j*313)-.5)*w*.72;
    const py=1.18+.96*seed(k+j*161),paper=C(j%2?'#aa9c7e':'#c1b597');
    box('wood',px,py+.28,z+f*.267,.25+.21*seed(k+j*611),.34+.34*seed(k+j*761),.012,paper,k+j*61);
    box('wood',px,py+.38,z+f*.275,.18,.016,.006,C('#716957'),k+j*31);
   }
  }
  const min=activeBounds.min,max=activeBounds.max;
  if(min.x<x-w*.5||max.x>x+w*.5||Math.max(Math.abs(min.z-z),Math.abs(max.z-z))>.285)throw Error('Board fascia left its donor frontage');
  checks.push({kind:'service board',name:s.role,anchor:[x,z],width:w,bounds:[min.toArray(),max.toArray()]});
 }
 const m=new Map([
  ['cloth',textile('W0b civic dyed canopy cloth')],
  ['wood',new T.MeshStandardMaterial({name:'W0b plain and dressed timber',vertexColors:true,roughness:.88})],
  ['clay',new T.MeshStandardMaterial({name:'W0b local matte pottery',vertexColors:true,roughness:.78})]
 ]);
 for(const [type,list] of bins){
  const g=mergeGeometries(list);if(!g)throw Error('Cannot merge civic layer '+type);
  list.forEach(a=>a.dispose());
  const msh=new T.Mesh(g,m.get(type));msh.name='Civic '+type;
  msh.castShadow=type==='cloth';msh.receiveShadow=true;root.add(msh);
 }
 const tris=root.children.reduce((n,o)=>n+o.geometry.attributes.position.count/3,0);
 scene.add(root);
 return {visualOnly:true,plaza:[-56,-16,-20,20],landmark:[-34,0],stalls:changes,boards:signs.length,trophyFramesUnchanged:12,dimensions:checks,triangles:tris,draws:root.children.length};
}
