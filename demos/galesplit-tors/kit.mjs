// Erosion, bedding colour and crown architecture are independent of placement.
// Coordinates are y-up, origin at the foot of the shared talus apron.
import * as T from 'three';
import {batch,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const V=(...p)=>new T.Vector3(...p);
const palette=['#42494a','#545851','#646356','#777264','#968975','#b2a089'].map(c=>new T.Color(c));
function bedTexture(){
 const c=document.createElement('canvas');c.width=c.height=192;const ctx=c.getContext('2d'),img=ctx.createImageData(192,192);
 for(let y=0;y<192;y++)for(let x=0;x<192;x++){
  const a=x*Math.PI/96,b=y*Math.PI/96,v=217+8*Math.sin(b*19+a*2+Math.sin(a*5)*.66)+6*Math.cos(a*27+b*8)+4*Math.sin(b*41-a*33)+22*(seed(x+y*193)-.5);
  const i=(x+y*192)*4;img.data[i]=v;img.data[i+1]=v*.985;img.data[i+2]=v*.951;img.data[i+3]=255;
 }
 ctx.putImageData(img,0,0);
 for(let i=0;i<660;i++){
  const x=seed(i*13+23)*192,y=seed(i*91+42)*192;
  ctx.fillStyle=i%3?'rgba(40,43,37,.15)':'rgba(227,205,148,.35)';
  ctx.fillRect(x,y,.7+seed(i*19+25)*4.4,.3+seed(i*7+4)*1.3);
 }
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
const rock=new T.MeshStandardMaterial({vertexColors:true,roughness:.97,map:bedTexture()});
function shape(g,x,y,z,h,rx,rz,tilt,key){
 const p=[],uv=[],colors=[],idx=[],N=64,L=46;
 for(let i=0;i<=L;i++){
  const t=i/L;
  const toe=.54*Math.exp(-5.2*t);
  const shoulder=.16*Math.exp(-Math.pow((t-.49)/.22,2))+.07*Math.sin(t*21+key);
  const profile=(.38+toe+shoulder+.027*Math.sin(t*101+key)+.024*Math.sin(t*171+.3))*
   (t>.78?Math.sqrt(Math.max(.00013,1-((t-.78)/.22)**2)):1);
  for(let j=0;j<=N;j++){
   const a=(j%N)*Math.PI*2/N;
   const seam=1-.18*Math.max(0,Math.cos(7*a+.29*key+t*.8))**14;
   const facet=(.86+.12*Math.sin(3*a+.13*key)+.13*Math.sin(5*a+.23*key)+.06*Math.sin(11*a+t*.7)+.024*Math.cos(17*a+t*3))*seam;
   const notch=1-.18*Math.max(0,Math.cos(3*a+key+t*1.8))**9*Math.sin(Math.PI*t);
   const xx=rx*Math.cos(a)*profile*facet*notch,zz=rz*Math.sin(a)*profile*facet;
   const bed=.18*xx-.11*zz;
   const yy=y+t*h+bed*Math.sin(t*Math.PI*.89)+Math.sin(5*a+.2*key)*.63*Math.sin(t*Math.PI)+.35*Math.sin(3*a)*Math.exp(-((t-.89)**2)*85);
   p.push(x+xx+tilt*t,yy,z+zz+Math.sin(t*2)*rz*.15);uv.push(j/N*11,t*h*.65+bed*.16);
   const f=Math.min(4.999,Math.max(0,.68+t*2.6+.76*Math.sin(t*63+key)+.49*Math.sin(t*172)+.68*Math.sin(6*a+t*7)+.16*Math.cos((j%N)*7+i*.9)));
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
 shape(g,-6,-.15,3,40,12,15,-6,29);
 shape(g,8,-.19,-8,28.5,12.4,13,4.8,11);
 shape(g,-2,-.24,-1,12.5,12.7,12.3,3.8,15);
 shape(g,-11,-.19,10,16.7,9,8,-1.1,23);
 for(let i=0;i<38;i++){
  const a=i*2.39996,r=6+seed(i*37+18)*11;
  const o=mesh(g,new T.IcosahedronGeometry(1,1),rubble[i%4],Math.sin(a)*r,-.04,Math.cos(a)*r*1.18-.4);
  const s=.3+seed(i*7+14)**1.75*1.94;o.scale.set(s*(1.1+seed(i)),s*.49,s*.82);
  o.rotation.set(seed(i*41)*.35,a,i*.035);
 }
 return batch(g);
}
const bark=mat('#514337',.96),dead=mat('#91826c',.95);
const leaves=['#30473a','#3a5443','#527251','#70825b'].map(c=>mat(c,.93));
const needles=leaves.map(c=>{const a=c.clone();a.side=T.DoubleSide;return a;});
function spray(g,i,j,q){
 const p=[];
 for(let k=0;k<22;k++){
  const a=k*2.39996+j*.13, u=(.16+seed(i*23+j*17+k*11)*.84),l=.09+seed(i*33+j*14+k*77)*.14;
  const x=q.x+Math.cos(a)*u*.40,y=q.y+(seed(i*29+j*27+k*31)-.55)*.18,z=q.z+Math.sin(a)*u*.26;
  const tx=x+Math.cos(a)*l+.08,tz=z+Math.sin(a)*l,ty=y+.08+seed(k*71+i)*.05;
  p.push(x-.013,y,z-.006,x+.013,y-.006,z+.006,tx,ty,tz);
 }
 const a=new T.BufferGeometry();a.setAttribute('position',new T.Float32BufferAttribute(p,3));a.computeVertexNormals();mesh(g,a,needles[(i+j)%4]);
}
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
   const l=.30+seed(i*41+j*593)*.25;o.scale.set(l*1.14,l*(.20+seed(i*39+j)*.24),l*.57);o.rotation.set(-.17,.40*Math.cos(i),.12);if(j%2===0) spray(g,i,j,q.clone().add(V(.08,.065,0)));
  }
 }
 return batch(g);
}
