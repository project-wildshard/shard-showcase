import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const storesOpening={x:-6.21,left:-7.105,right:-5.315,low:.88,high:2.51};
const colors={brick:'#696c63',oak:'#655043',dark:'#342b27',slate:'#4e5853',
 flax:'#ae9b7b',rust:'#704b40',bound:'#49696b',rug:'#ffffff',brass:'#5a5647'};
function texture(key){
 const m=new T.MeshStandardMaterial({name:'Rook cloth stores: '+key,color:colors[key],roughness:.89,
  metalness:key==='brass'?.48:0,vertexColors:true});
 const cloth=['flax','rust','bound','rug'].includes(key);
 m.customProgramCacheKey=()=>`rook-stores-${key}-1`;
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 vStore;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vStore=position;');
  s.fragmentShader='varying vec3 vStore;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=vStore;
   float distanceL=max(length(dFdx(p)),length(dFdy(p)));
   float scale=1.-smoothstep(.001,.012,distanceL);
   float twist=.91+.09*sin(p.x*43.+p.y*8.+p.z*24.);
   float weave=sin(p.x*710.+sin(p.z*94.))*cos(p.y*720.+p.z*341.);
   float tooth=sin(p.x*125.+6.*sin(p.y*8.5))+sin(p.z*98.+sin(p.x*54.));
   diffuseColor.rgb*=${cloth?'twist*(.96+.035*scale*weave)':'twist*(.92+.030*scale*tooth)'};
  `);
 };
 return m;
}
function clothFold(w,h,d,seed){
 const n=17,k=15,p=[],idx=[];
 for(let y=0;y<=k;y++)for(let x=0;x<=n;x++){
  const u=x/n,v=y/k;
  const fall=(u-.5)*(1.+v*.07)*w;
  const crimp=.012*Math.sin(Math.PI*7*u+seed)*(.35+.65*v);
  p.push(fall, -h*v+.019*v*v*Math.cos(u*11+seed),
         d*Math.cos(u*15.+v*1.68)*(.66+.25*v)+crimp);
  if(x>0&&y>0){const q=y*(n+1)+x;idx.push(q,q-1,q-n-1,q-1,q-n-2,q-n-1);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setIndex(idx);g.computeVertexNormals();return g;
}
export function buildClothStores(){
 const root=new T.Group();root.name='Rook covered cloth store';
 root.position.x=storesOpening.x;
 const batches=new Map();
 function add(type,geo,x,y,z,rx=0,rz=0){
  if(rx)geo.rotateX(rx);if(rz)geo.rotateZ(rz);
  if(geo.index){const n=geo.toNonIndexed();geo.dispose();geo=n;}
  geo.translate(x,y,z);
  const p=geo.attributes.position,a=[];
  for(let i=0;i<p.count;i++){
   const source=geo.getAttribute('color');
   const sep=(.88+.10*Math.sin(p.getX(i)*14.8+p.getY(i)*13.7))* (.76+.24*T.MathUtils.smoothstep(p.getZ(i),-1.46,.17));
   a.push(sep*(source?.getX(i)??1),sep*.982*(source?.getY(i)??1),sep*.96*(source?.getZ(i)??1));
  }
  if(!geo.hasAttribute('uv'))geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.count*2),2));
  geo.setAttribute('color',new T.Float32BufferAttribute(a,3));
  if(!batches.has(type))batches.set(type,[]);batches.get(type).push(geo);
 }
 const b=(t,x,y,z,w,h,d,a=0)=>add(t,new T.BoxGeometry(w,h,d),x,y,z,0,a);
 const cyl=(t,x,y,z,h,r,rx=0,rz=0)=>add(t,new T.CylinderGeometry(r*.98,r,h,12),x,y,z,rx,rz);
 // The storage bay is visibly closed at the far end and under the sill.
 for(const x of [-.875,.875])b('brick',x,1.69,-.636,.076,1.66,1.41);
 for(const y of [.884,2.493])b('dark',0,y,-.645,1.73,.09,1.45);
 b('dark',0,1.66,-1.356,1.77,1.59,.13);
 for(let i=0;i<6;i++)for(let j=0;j<4;j++){
  const spread=(i%2?-.022:.028);
  b('brick',-.656+j*.431+spread,.99+i*.237,-1.278+i*.001,.408,.215,.041,.016*Math.cos(i*3+j*14));
 }
 for(const x of [-.806,.803])b('oak',x,1.663,.102,.132,1.66,.254);
 b('oak',0,2.488,.081,1.786,.207,.289);
 b('slate',0,.918,.091,1.77,.106,.33);
 b('oak',0,1.237,-.66,1.53,.092,.52);
 b('oak',.132,1.82,-1.043,1.21,.081,.48);
 for(const x of [-.645,.642])b('dark',x,1.067,-.64,.096,.322,.226,Math.sign(x)*.035);
 // The shop is mid-work: a woven runner hangs in front, and the heavier
 // bolts sit on a single high shelf behind it, not on matching display rails.
 const dye=['#315657','#a65030','#bd9b63','#564031','#92492f'].map(hex=>new T.Color(hex));
 const n=40,k=64,positions=[],colors=[],indices=[];
 const rugPoint=(u,v)=>[
  -.59+.87*u+.012*Math.sin(v*10.+u*11.)*v,
  2.356-1.24*v-.027*Math.sin(u*Math.PI)*(.65+v*.35),
  -.135+.047*Math.sin(u*13.7+v*2.)+.061*Math.sin(u*3.1)*Math.sin(v*4.)];
 for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){
   const u=i/n,v=j/k;
   const edge=Math.min(u,1-u),tip=Math.min(v,1-v);
   const chevron=Math.abs(Math.abs(u-.5)*1.12+Math.abs(v-.49)*1.33-.344);
   const teeth=Math.abs((u*9+.5)%1-.5)*.075;
   const panel=tip>.17&&edge>.13;
   const border=edge<.049||tip<.037||(edge>.088&&edge<.126)||(tip>.093&&tip<.125);
   const pigment=border?dye[2]:panel&&chevron<.056?dye[2]:panel&&chevron<.099?dye[0]:
       (tip>.055&&tip<.149+teeth)?dye[4]:panel&&chevron>.27?dye[0]:dye[1];
   positions.push(...rugPoint(u,v));
   const texture=.82+.13*Math.sin(i*22.61+j*57.3)+.05*Math.sin(j*1.9);
   colors.push(pigment.r*texture,pigment.g*texture,pigment.b*texture);
   if(i>0&&j>0){
     const q=j*(n+1)+i;indices.push(q,q-1,q-n-1,q-1,q-n-2,q-n-1);
   }
 }
 const woven=new T.BufferGeometry()
  .setAttribute('position',new T.Float32BufferAttribute(positions,3))
  .setAttribute('color',new T.Float32BufferAttribute(colors,3));
 woven.setIndex(indices);woven.computeVertexNormals();add('rug',woven,0,0,0);
 cyl('dark',-.154,2.372,-.092,1.036,.024,0,Math.PI/2);
 for(let i=0;i<34;i++){
   const u=(i+.5)/34,[x,y,z]=rugPoint(u,1),len=.031+.035*(.5+.5*Math.cos(i*24.9));
   cyl('flax',x+.005*Math.sin(i*3),y-len*.47,z,len,.003,0,.16*Math.sin(i*6.1));
 }
 for(const [i,[type,x,y,z,w,r]] of [
  ['flax',.34,1.389,-.61,.48,.109],['rust',.503,1.543,-.658,.411,.073],
  ['bound',.382,1.671,-.711,.412,.069],['flax',.498,1.941,-.978,.42,.055],
  ['bound',.340,1.939,-1.139,.37,.059],
 ].entries()){
   cyl(type,x,y,z,w,r,0,Math.PI/2+.037*Math.sin(i));
   for(const side of [-1,1])add('brass',new T.TorusGeometry(r*.99,.007,5,18)
     .rotateY(Math.PI/2),x+side*w*.29,y,z);
 }
 // Augered brace, two staggered joiners and broken, not painted-on, shadows.
 b('dark',.634,1.661,-.175,.088,1.43,.111,-.19);
 for(const y of [.981,2.326])cyl('brass',.570,y,.004,.039,.016,Math.PI/2);
 add('flax',clothFold(.336,.263,.053,8),.426,1.351,-.424);
 for(const [type,bits] of batches){
  const merged=mergeGeometries(bits);
  if(!merged)throw Error('Cloth store batch mismatch');
  const mat=texture(type);
  if(['flax','rust','bound','rug'].includes(type))mat.side=T.DoubleSide;
  const o=new T.Mesh(merged,mat);o.castShadow=false;o.receiveShadow=true;
  root.add(o);bits.forEach(g=>g.dispose());
 }
 const box=new T.Box3().setFromObject(root,true);
 root.userData.clothStores={bounds:[box.min.toArray(),box.max.toArray()],fabricBolts:5,foldedStock:1,wovenRunner:1,nonWalkable:true};
 return root;
}
