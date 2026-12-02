import * as T from 'three';
import {batch,box,mat,mesh,rod,seed,extrude} from '../bracken-deck/kit.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z);
export const origin=[-150,0,0];
export const spine=new T.CatmullRomCurve3([V(0,.056,0),V(-6,.056,.55),V(-15,.22,4.2),V(-23,.59,11),V(-29,.94,21),V(-36,1.38,31),V(-45,1.72,39)],false,'centripetal');
export const length=spine.getLength();
export function station(u){
 const p=spine.getPointAt(u),t=spine.getTangentAt(u);t.y=0;t.normalize();
 return {p,t,n:V(t.z,0,-t.x),w:2.3+Math.max(0,1-u*4)*3.7};
}
export const grass=['#374234','#4a5235','#525e3d','#6f7049','#3d5441','#6a6850'].map(c=>new T.Color(c));
const grit=['#756351','#89755f','#a28a70','#9d8a6f','#967858'].map(c=>new T.Color(c));
const slate=['#565751','#706c5b','#8a7d69','#807560','#69685d','#7c795e'].map(c=>mat(c,.93));
const cap=mat('#a7987b',.86),wood=mat('#805a39',.77),char=mat('#263938',.73,.44),bronze=mat('#a47846',.56,.55);
const amber=mat('#edac54',.32,.08);amber.emissive.set('#ff9d31');amber.emissiveIntensity=.48;
const coal=mat('#314139',.92);
export function rock(g,m,x,y,z,a,b,c,key){
 const geo=new T.IcosahedronGeometry(1,1),p=geo.attributes.position;
 for(let j=0;j<p.count;j++){
  const u=p.getX(j),v=p.getY(j),w=p.getZ(j),q=.83+seed(u*87+v*27+w*91+key)*.26;
  p.setXYZ(j,u*q*a,Math.max(-.65,Math.min(.75,v*q))*b,w*q*c);
 }
 geo.computeVertexNormals();
 const o=mesh(g,geo,m,x,y,z);o.rotation.y=(seed(key*71)-.5)*.38;return o;
}
function surface(){
 const g=new T.BufferGeometry(),p=[],c=[],uv=[],ix=[];
 const N=108,M=16;
 for(let i=0;i<=N;i++){
  const {p:J,n,w}=station(i/N);
  for(let j=0;j<=M;j++){
   const s=j/M*2-1,k=i*(M+1)+j,mix=Math.min(1,i/4),x=J.x+n.x*s*w,z=J.z+n.z*s*w;
   const y=J.y+mix*(.046*(1-s*s)+.014*Math.sin(x*.8+z*1.3));
   p.push(x,y,z);
   const r=grit[Math.floor(seed(k*29+1)*grit.length)].clone().lerp(grit[2],.44).multiplyScalar(.92+.1*Math.cos(s*3.7)+seed(k*31)*.10);
   c.push(r.r,r.g,r.b);uv.push(x*.5,z*.5);
   if(i<N&&j<M){let b=k+M+1;ix.push(k,k+1,b,b,k+1,b+1);}
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
 g.computeVertexNormals(); if(g.attributes.normal.getY(1)<0){for(let i=0;i<ix.length;i+=3)[ix[i+1],ix[i+2]]=[ix[i+2],ix[i+1]];g.setIndex(ix);g.computeVertexNormals();}
 return g;
}
export function trail(){
 const g=new T.Group();g.name='WSC-MODULE-085 Aldersill graded trail';
 const road=new T.MeshStandardMaterial({name:'Gravel ribbon',vertexColors:true,roughness:.97});
 mesh(g,surface(),road).name='Continuous foot surface';
 const stones=new T.Group();
 for(let i=2;i<102;i++){
  const {p,n,w}=station(i/102);
  for(const s of [-1,1]){
   if(seed(51+i*11+s*321)<.19)continue;
   const k=i*177+s,v=p.clone().addScaledVector(n,s*(w+.19+seed(k)*.13));
   rock(stones,slate[Math.floor(seed(k+89)*slate.length)],v.x,v.y-.083,v.z,.27+seed(k*47)*.17,.17+seed(k*35)*.11,.21+seed(k*61)*.14,k);
  }
 }
 g.add(batch(stones));return g;
}
export function sill(){
 const g=new T.Group();g.name='WSC-PROP-140 Aldersill drystone rest';
 for(let j=0;j<3;j++)for(let i=0;i<9;i++){
  const x=-2.19+i*.545+(j%2?.18:0),k=165+i*23+j*13;
  rock(g,slate[(i+j*2)%slate.length],x,.14+j*.218,0,.38,.30,.37-j*.024,k);
 }
 for(let i=0;i<5;i++){
  const o=extrude(g,cap,[[-.5,-.29],[-.41,-.38],[.39,-.36],[.47,-.29],[.48,.25],[.27,.32],[-.42,.3]],.092,.016);
  o.rotation.x=-Math.PI/2;o.position.set(-1.94+i*.954,.619,.016);o.rotation.z=(seed(i*91)-.5)*.07;
 }
 for(let i=0;i<3;i++)box(g,wood,-.3,.747,-.18+i*.153,2.71,.065,.138);
 for(const x of [-1.21,.66]){
  box(g,bronze,x,.742,.0,.045,.043,.55);
  for(const z of [-.241,.24])rod(g,char,[x,.745,z],[x,.783,z],.023,.022);
 }
 const x=1.81,z=-.28;
 rock(g,slate[0],x,.33,z,.27,.47,.26,557);
 rod(g,char,[x,.67,z],[x,1.78,z],.067,.043,10);
 rod(g,char,[x,1.78,z],[x,2,z],.165,.24,8);
 rod(g,amber,[x,1.99,z],[x,2.30,z],.196,.143,8);
 for(let i=0;i<8;i++){
  const d=(i+.5)*Math.PI/4,c=Math.cos(d),s=Math.sin(d);
  rod(g,char,[x+c*.183,1.97,z+s*.183],[x+c*.133,2.33,z+s*.133],.017,.016,6);
 }
 rod(g,char,[x,2.31,z],[x,2.46,z],.246,.09,8);rod(g,bronze,[x,2.44,z],[x,2.52,z],.06,.04,10);
 for(let i=0;i<32;i++){
  const k=seed(i*81),u=-2.4+seed(i*27)*4.8;
  rock(g,coal,u,.04+k*.44,-.26+(i%3)*.28,.036+seed(i*57)*.09,.028,.056,i+101);
 }
 return batch(g);
}
