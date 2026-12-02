import * as T from 'three';
import {batch,box,mat,mesh,rod,seed,extrude} from '../bracken-deck/kit.mjs';
import {origin,station,rock} from '../aldersill-way/kit.mjs';
const V=(...a)=>new T.Vector3(...a);
const old=station(1);
export const start=old.p.clone().add(V(...origin));
export const north=V(-178,1.28,80),south=V(-181,1.28,94),finish=V(-191,.051,118.25);
export const axis=south.clone().sub(north).normalize();
export const across=V(axis.z,0,-axis.x),span=south.distanceTo(north),center=north.clone().lerp(south,.5);
export const angle=Math.atan2(axis.x,axis.z);
const deriv=V(-.25,0,.968).normalize();
const wood=['#a78261','#957456','#a07d60','#9e7d61','#ab845f','#8e6c54','#997a5d'].map(c=>mat(c,.85));
const stone=['#7a7869','#91866a','#6b6e63','#8f8270','#777564'].map(c=>mat(c,.94));
const iron=mat('#374e4c',.7,.52),bronze=mat('#92724c',.63,.59),arch=mat('#5b6054',.76,.48);
const yellow=mat('#e5aa5a',.42,.14);yellow.emissive.set('#ffb567');yellow.emissiveIntensity=.33;
const rest=mat('#8a8774',.88);
function grain(){
 const a=document.createElement('canvas');a.width=256;a.height=128;
 const c=a.getContext('2d');c.fillStyle='#c0afa1';c.fillRect(0,0,256,128);
 for(let i=0;i<1200;i++){
  const x=seed(i*61+29)*256,y=seed(i*53+6)*128,r=seed(i*97);
  c.globalAlpha=.045+r*.26;c.strokeStyle=i%3?'#77523e':'#e8c7a2';c.lineWidth=.5+r*1.23;
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+64,y+Math.sin(i*2.4)*6,x+17+r*163,y+1.9*Math.cos(i));c.stroke();
 }
 const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
export function bridge(){
 const tex=grain();
 for(const w of wood){w.map=tex;w.roughness=.88;}
 const g=new T.Group();g.name='WSC-MODULE-086 Aldersill creek footbridge';
 // Asset-local deck datum is y=0. Origin is midspan and local z aligns to the span.
 const count=61,step=span/count;
 for(let i=0;i<count;i++){
  const z=-span/2+(i+.5)*step,x=(seed(i*58)-.5)*.012;
  box(g,wood[i%wood.length],x,-.062,z,4.75,.124,step-.0048);
  for(const s of [-1,1]){
   if(i%2===1)rod(g,bronze,[s*2.02,.0003,z],[s*2.02,.009,z],.0144,.013,7);
  }
 }
 box(g,wood[1],0,-.103,0,4.61,.183,span).name='Continuous deck backing';
 for(const s of [-1,1]){
  const x=s*2.41;
  box(g,iron,x,-.206,0,.19,.37,span+.09);
  for(let i=0;i<8;i++){
   const z=-span/2+.22+i*(span-.44)/7;
   rod(g,iron,[x,-.29,z],[x,1.025,z],.067,.056,9);
   box(g,arch,x,.13,z,.194,.094,.194);
   rod(g,bronze,[x,.998,z],[x,1.079,z],.076,.054,9);
   for(const side of [-1,1])rod(g,bronze,[x+side*.063,-.200,z],[x+side*.102,-.2,z],.026,.021,8);
  }
  for(const h of [0.31,.60,.91])rod(g,h>.8?wood[2]:iron,[x,h,-span/2+.14],[x,h,span/2-.14],h>.8?.062:.021,undefined,10);
  const nodes=[];
  for(let i=0;i<=18;i++){
   const z=-span/2+i*span/18,y=-.53-1.17*(2*z/span)**2;
   nodes.push([x,y,z]);if(i)rod(g,arch,nodes[i-1],nodes[i],.106,.102,8);
   if(i%3===0){
    rod(g,iron,[x,y,z],[x,-.329,z],.054,.047,8);
    rod(g,bronze,[x+s*.021,y+.014,z],[x+s*.139,y+.014,z],.042,.034,8);
   }
  }
  for(const q of [-1,1]){
   const z=q*(span/2-.25);
   for(let j=0;j<4;j++)for(let i=0;i<4;i++){
    const xx=s*(1.24+i*.55+(j%2?.06:0));
    rock(g,stone[(j*3+i)%5],xx,-.49-j*.35,z,.41,.285,.64,3711+s*159+q*11+j*37+i);
   }
   box(g,rest,s*1.6,-.329,z,1.65,.20,1.12);
  }
 }
 return batch(g);
}

function enamel(){
 const c=document.createElement('canvas');c.width=512;c.height=256;const ctx=c.getContext('2d');
 ctx.fillStyle='#123f40';ctx.fillRect(0,0,512,256);
 ctx.strokeStyle='#d2b68a';ctx.lineWidth=6;ctx.strokeRect(16,16,480,224);
 ctx.textAlign='center';ctx.fillStyle='#e9d5a6';ctx.font='bold 57px Arial';ctx.fillText('HOVER PARK',256,111);
 ctx.font='bold 37px Arial';ctx.fillText('NORTH WALK',256,178);
 for(let k=0;k<2300;k++){
  const n=seed(k*37+9),x=seed(k*65)*512,y=seed(k*44+84)*256;ctx.globalAlpha=.05+n*.17;
  ctx.fillStyle=k%2?'#bdb7a3':'#423c2a';ctx.fillRect(x,y,1+n*2,.5+n*.90);
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
export function milestone(){
 const g=new T.Group();g.name='WSC-PROP-141 Hover Park enamel milepost';
 for(let j=0;j<3;j++)for(let i=0;i<3;i++)rock(g,stone[(i+j*2)%5],(i-1)*.27+(j%2?.06:0),.11+j*.168,0,.242,.235,.34,i+71*j+833);
 box(g,rest,0,.527,0,1.005,.125,.67);
 const silhouette=[[-.49,0],[-.36,1.60],[-.19,1.89],[.28,1.85],[.41,1.59],[.43,.0]];
 const o=extrude(g,rest,silhouette,.275,.060);o.position.set(0,.56,-.149);
 box(g,iron,0,1.65,.194,.75,.384,.043);
 const face=new T.MeshStandardMaterial({map:enamel(),roughness:.6,metalness:.08});
 mesh(g,new T.PlaneGeometry(.70,.35),face,0,1.65,.219);
 for(const u of [-.365,.365])for(const h of [1.47,1.829])rod(g,bronze,[u,h,.20],[u,h,.236],.018,.014,8);
 rod(g,iron,[0,2.48,0],[0,2.68,0],.089,.131,9);
 rod(g,yellow,[0,2.66,0],[0,2.82,0],.11,.079,9);
 rod(g,bronze,[0,2.814,0],[0,2.94,0],.148,.036,9);
 return batch(g);
}
function cubic(a,b,p,q,t){
 const tt=t*t,ttt=tt*t;
 return a.clone().multiplyScalar(2*ttt-3*tt+1).addScaledVector(p,ttt-2*tt+t).addScaledVector(b,-2*ttt+3*tt).addScaledVector(q,ttt-tt);
}
export function at(which,t){
 const f=which===0;
 const a=f?start:south,b=f?north:finish;
 const q=f?old.t.clone().multiplyScalar(22):axis.clone().multiplyScalar(23);
 const r=(f?axis:deriv).clone().multiplyScalar(26);
 const p=cubic(a,b,q,r,t);
 const d=cubic(a,b,q,r,Math.min(1,t+.001)).sub(cubic(a,b,q,r,Math.max(0,t-.001)));d.y=0;d.normalize();
 return {p,n:V(d.z,0,-d.x),t:d};
}
function jointCrown(s){
 const x=old.p.x+old.n.x*2.3*s,z=old.p.z+old.n.z*2.3*s;
 return .046*(1-s*s)+.014*Math.sin(.8*x+1.3*z);
}
export function ribbon(which){
 const g=new T.BufferGeometry(),p=[],c=[],u=[],idx=[];
 const oo=['#74664e','#99856a','#927b60','#8a785f'].map(v=>new T.Color(v)),N=100,M=16;
 for(let i=0;i<=N;i++){
  const a=i/N,{p:v,n}=at(which,a);
  // Use exact prior endpoint orientation at the shared first row; blend width toward park.
  if(which===0&&i===0)n.copy(old.n);
  for(let j=0;j<=M;j++){
   const s=j/M*2-1,w=2.3+(which===1?Math.max(0,a-.4)*.69:0);
   const q=v.clone().addScaledVector(n,s*w);
   const rough=.031*(1-s*s)+.012*Math.sin(q.x*.8+q.z*1.3);
   const easing=Math.max(0,1-a*6);
   const flatten=Math.min(1,(which===0?1-a:a)*7);
   q.y+=(which===0?(jointCrown(s)*easing+rough*(1-easing))*flatten:rough*flatten);
   p.push(...q.toArray());u.push(q.x*.6,q.z*.6);
   const o=oo[Math.floor(seed(i*21+j*13+2)*oo.length)].clone().lerp(oo[2],.55).multiplyScalar(1-.20*Math.abs(s)**2);
   c.push(o.r,o.g,o.b);
   const k=i*(M+1)+j,h=k+M+1;if(i<N&&j<M)idx.push(k,k+1,h,h,k+1,h+1);
  }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(idx);g.computeVertexNormals();
 if(g.attributes.normal.getY(10)<0){for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];g.setIndex(idx);g.computeVertexNormals();}
 return g;
}
