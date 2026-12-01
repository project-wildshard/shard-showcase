// Erosion, bedding colour and crown architecture are independent of placement.
// Coordinates are y-up, origin at the foot of the shared talus apron.
import * as T from 'three';
import {batch,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const V=(...p)=>new T.Vector3(...p);
const palette=['#42494a','#545851','#646356','#777264','#968975','#b2a089'].map(c=>new T.Color(c));
const rock=new T.MeshStandardMaterial({vertexColors:true,roughness:.98,flatShading:false});
function shape(g,x,y,z,h,rx,rz,tilt,key){
 const p=[],uv=[],colors=[],idx=[],N=53,L=38;
 for(let i=0;i<=L;i++){
  const t=i/L;
  const profile=(.50+.39*Math.exp(-9*t)+.058*Math.sin(t*47+key)+.037*Math.sin(t*109+.3))*
   (t>.86?Math.sqrt(Math.max(.00013,1-((t-.86)/.14)**2)):1);
  for(let j=0;j<=N;j++){
   const a=(j%N)*Math.PI*2/N;
   const facet=.89+.088*Math.sin(3*a+.13*key)+.11*Math.sin(5*a+.23*key)+.052*Math.sin(11*a+t*.7)+.024*Math.cos(17*a+t*3);
   const notch=1-.18*Math.max(0,Math.cos(3*a+key+t*1.8))**9*Math.sin(Math.PI*t);
   const xx=rx*Math.cos(a)*profile*facet*notch,zz=rz*Math.sin(a)*profile*facet;
   const bed=.083*xx-.065*zz;
   const yy=y+t*h+bed*Math.sin(t*Math.PI*.89)+Math.sin(7*a+.2*key)*.7*Math.sin(t*Math.PI);
   p.push(x+xx+tilt*t,yy,z+zz+Math.sin(t*2)*rz*.15);uv.push(j/N,t);
   const f=Math.min(4.999,Math.max(0,.68+t*2.6+.78*Math.sin(t*68+key)+.34*Math.sin(t*172)+.50*Math.sin(5*a+t*8)));
   const c=palette[Math.floor(f)].clone().lerp(palette[Math.min(5,Math.floor(f)+1)],f%1);
   if(t<.22)c.lerp(palette[3],(1-t/.22)*.5);
   c.multiplyScalar(.87+.26*seed(i*97+(j%N)*7+key));colors.push(c.r,c.g,c.b);
   if(i<L&&j<N){const k=i*(N+1)+j;idx.push(k,k+N+1,k+1,k+1,k+N+1,k+N+2)}
  }
 }
 const o=new T.BufferGeometry();o.setIndex(idx);o.setAttribute('position',new T.Float32BufferAttribute(p,3));o.setAttribute('uv',new T.Float32BufferAttribute(uv,2));o.setAttribute('color',new T.Float32BufferAttribute(colors,3));o.computeVertexNormals();
 const norm=o.attributes.normal;
 for(let i=0;i<=L;i++){const a=i*(N+1),b=a+N;const n=V(norm.getX(a)+norm.getX(b),norm.getY(a)+norm.getY(b),norm.getZ(a)+norm.getZ(b)).normalize();norm.setXYZ(a,...n);norm.setXYZ(b,...n)}
 mesh(g,o,rock);
}
const rubble=['#68706a','#7f7a65','#6b6357','#8b8570'].map(c=>mat(c,.97));
export function tors(){
 const g=new T.Group();g.name='WSC-MODULE-072 Galesplit tors';
 shape(g,-6,-.15,3,40,11,14,-3,29);
 shape(g,7,-.19,-8,28.5,10.4,12,3.8,11);
 shape(g,-2,-.24,-1,13.8,12.7,12.3,1.4,15);
 for(let i=0;i<38;i++){
  const a=i*2.39996,r=6+seed(i*37+18)*11;
  const o=mesh(g,new T.IcosahedronGeometry(1,1),rubble[i%4],Math.sin(a)*r,-.04,Math.cos(a)*r*1.18-.4);
  const s=.3+seed(i*7+14)**1.75*1.94;o.scale.set(s*(1.1+seed(i)),s*.49,s*.82);
  o.rotation.set(seed(i*41)*.35,a,i*.035);
 }
 return batch(g);
}
const bark=mat('#514337',.96),dead=mat('#91826c',.95);
const leaves=['#35473e','#43584b','#54684f','#687854'].map(c=>mat(c,.93));
export function pine(){
 const g=new T.Group();g.name='WSC-PROP-123 Windhook pine';
 const stem=[[0,-.1,0],[.13,.99,-.06],[.59,2.2,-.14],[1.30,3.15,-.13],[2.21,3.72,-.33],[3.18,4.13,-.65]];
 for(let i=1;i<stem.length;i++)rod(g,bark,stem[i-1],stem[i],.19*Math.exp(-(i-1)*.45),.19*Math.exp(-i*.45),10);
 for(let i=0;i<11;i++){
  const u=.53+i*.039,k=Math.floor(u*5),base=V(...stem[k]).lerp(V(...stem[k+1]),u*5-k),span=(1.35+seed(i+20)*.48)*(1-i*.053),a=i*2.39996;
  const tip=base.clone().add(V(.61+span*.55,.13+seed(19+i)*.31,Math.sin(a)*span));
  const mid=base.clone().lerp(tip,.63).add(V(.10,.05,-.12));
  rod(g,i%4===1?dead:bark,base.toArray(),mid.toArray(),.072-i*.003,.038,7);
  rod(g,bark,mid.toArray(),tip.toArray(),.038,.011,7);
  if(i===1||i===6){rod(g,dead,mid.toArray(),tip.clone().add(V(.56,.34,.17)).toArray(),.025,.004,6);continue}
  for(let j=0;j<13;j++){
   const q=mid.clone().lerp(tip,.10+seed(j*17+i*97)*.96);
   q.add(V((seed(i*79+j*37)-.32)*.52,(seed(i*91+j*13)-.50)*.26,(seed(i*49+j*5)-.50)*.63));
   const o=mesh(g,new T.IcosahedronGeometry(1,1),leaves[(j+2*i)%4],...q);
   const l=.30+seed(i*41+j*593)*.25;o.scale.set(l*1.18,l*.31,l*.60);o.rotation.set(-.17,.40*Math.cos(i),.12);
  }
 }
 return batch(g);
}
