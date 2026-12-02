import * as T from 'three';
import {batch,box,extrude,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const V=(...v)=>new T.Vector3(...v);
const M=(name,c,r=.8,m=0)=>Object.assign(mat(c,r,m),{name});
const rock=M('Scorched aggregate','#625c51',.97),concrete=M('Poured ash concrete','#807561',.94),iron=M('Blackened steel','#373e3c',.72,.42);
const rust=M('Worn orange oxide','#88553a',.84,.23), green=M('Faded blue enamel','#4f7470',.69,.4),oxide=M('Firebrick brown','#624036',.95),silver=M('Zinc collars','#a79a79',.68,.37),black=M('Empty furnace throat','#322c29',.9);
const warm=new T.MeshStandardMaterial({name:'Furnace telltale',color:'#ef9c51',emissive:'#ee672c',emissiveIntensity:1.2,roughness:.42});
const cool=new T.MeshStandardMaterial({name:'Instrumentation glass',color:'#7ccec0',emissive:'#56bea7',emissiveIntensity:.9,roughness:.47});
export const depotSpacing=30;
function pan(g,m,P,x,y,z,l){
 const o=extrude(g,m,P,l,.038);o.position.set(x,y,z-l/2);return o;
}
function shell(g,x,z,w,d,h,coal=green){
 box(g,concrete,x,.26,z,w+.38,.52,d+.46);
 const e=.50;pan(g,rock,[[-w/2,0],[w/2,0],[w/2,h],[-.08*w,h+e],[-w/2,h]],x,.4,z,d);
 for(let i=0;i<Math.round(w/.44);i++){
  const a=x-w/2+.20+i*.44;if(a>x+w/2-.07)continue;
  for(const s of [-1,1])box(g,i%6===1?rust:coal,a,.4+h*.5,z+s*(d*.5+.045),.35,h,.091);
 }
 for(const s of [-1,1]){
  const u=box(g,iron,x+s*w*.250,h+.66,z,w*.501,.12,d+.45);u.rotation.z=-s*Math.atan2(e,w*.5);
  for(let i=0;i<Math.round(d/.65);i++){
   const p=box(g,i%4===0?silver:iron,x+s*w*.251,h+.746,z-d*.48+i*.65,w*.502,.043,.062);p.rotation.z=-s*Math.atan2(e,w*.5);
  }
 }
 for(const a of [-1,1]){
  for(const b of [-1,1])box(g,iron,x+a*(w*.5-.115),h*.5+.3,z+b*(d*.5+.067),.218,h,.16);
  for(let i=0;i<Math.round(d/.39);i++){
   const b=z-d*.5+.20+i*.40;if(b>z+d*.5-.07)continue;
   box(g,i%9===4?rust:coal,x+a*(w*.5+.055),.39+h*.5,b,.109,h,.30);
  }
  for(const b of [-.33,.16]){
   box(g,iron,x+a*(w*.5+.122),h*.675,z+b*d,.13,.78,1.18);
   box(g,coal===rust?warm:cool,x+a*(w*.5+.195),h*.675,z+b*d,.031,.47,.91);
   for(let j=0;j<4;j++)box(g,iron,x+a*(w*.5+.224),h*.675,z+b*d+(j-1.5)*.27,.052,.51,.027);
  }
 }
}
function stack(g,x,z,h,R){
 rod(g,concrete,[x,0,z],[x,.63,z],R*1.52,R*1.40,14);
 rod(g,oxide,[x,.44,z],[x,h-.39,z],R,R*.68,15);
 for(const f of [.18,.34,.54,.77,.94,1]){
  const a=h*f,r=R*(1-.32*f);
  rod(g,f===1?oxide:iron,[x,a-.37,z],[x,a-.12,z],r*1.15,r*1.17,15);
 }
 rod(g,black,[x,h-.26,z],[x,h-.125,z],R*.54,R*.54,15);
 for(const f of [.26,.51,.72]){
  const y=h*f,D=R*(1-.32*f)*1.17;
  const t=mesh(g,new T.TorusGeometry(D,.035,5,20),silver,x,y,z);t.rotation.x=Math.PI/2;
 }
 for(let i=0;i<Math.ceil(h/.37);i++){
  const y=.55+i*.34,zL=z+R*(1-.32*y/h)+.10;
  if(y<h-.42)rod(g,silver,[x-.19,y,zL],[x+.19,y,zL],.033,.033,6);
 }
}
function truss(g,A,B,Z0,Z1,y0,y1){
 for(const z of [Z0,Z1]){
  for(const y of [y0,y1])rod(g,iron,[A,y,z],[B,y,z],.114,.114,7);
  for(let i=0;i<=6;i++){
   const x=T.MathUtils.lerp(A,B,i/6);
   rod(g,iron,[x,y0,z],[x,y1,z],.087,.087,7);
   if(i<6){const nx=T.MathUtils.lerp(A,B,(i+1)/6);rod(g,i%3===1?silver:rust,[x,i%2?y0:y1,z],[nx,i%2?y1:y0,z],.062,.062,7);}
  }
 }
 for(let i=0;i<=6;i++)for(const y of [y0,y1]){
  const x=T.MathUtils.lerp(A,B,i/6);rod(g,iron,[x,y,Z0],[x,y,Z1],.082,.082,7);
 }
}
function silo(g,x,z,h,R){
 rod(g,concrete,[x,0,z],[x,.34,z],R*1.16,R*1.12,14);
 rod(g,green,[x,.35,z],[x,h-.43,z],R,R,18);
 rod(g,iron,[x,h-.48,z],[x,h,z],R*1.035,R*.70,18);
 for(let i=0;i<18;i++){
  const a=i*Math.PI/9,u=x+Math.cos(a)*R,v=z+Math.sin(a)*R;
  rod(g,silver,[u,.32,v],[u,h-.44,v],.026,.026,5);
 }
 for(const y of [.78,h*.49,h-.61]){
  const t=mesh(g,new T.TorusGeometry(R+.04,.058,5,20),iron,x,y,z);t.rotation.x=Math.PI/2;
 }
}
function station(key){
 const g=new T.Group();g.name=key;
 if(key==='B1'){
  shell(g,0,-2.3,11.2,6.8,3.38,rust);
  for(const x of [-2.20,2.20]){
   stack(g,x,-.25,x<0?6.55:5.93,.62);
   box(g,iron,x,1.45,1.32,1.85,2.15,.66);
   box(g,warm,x,1.78,1.67,1.36,.09,.055);
  }
  const z=.15;rod(g,iron,[-2.1,4.22,z],[2.14,4.22,z],.16,.16,10);
  box(g,rust,0,5.06,1.17,5.73,.181,.58);
 }else if(key==='B2'){
  shell(g,0,1.45,9.4,6.83,4.1,green);
  for(const x of [-4.22,4.22])for(const z of [-3.4,2.72]){
   box(g,concrete,x,.37,z,1.74,.74,1.67);
   rod(g,iron,[x,.58,z],[x,9.41,z],.221,.189,8);
   rod(g,iron,[x*.91,4.62,z],[x,8.67,z],.12,.13,8);
  }
  truss(g,-6.25,6.60,-3.75,-2.73,9.16,10.65);
  box(g,rust,-1.43,8.85,-3.26,1.86,.55,.86);
  const pulley=mesh(g,new T.TorusGeometry(.24,.06,6,16),silver,-1.43,8.49,-3.23);pulley.rotation.y=Math.PI/2;
  for(const x of [-5.74,5.80])box(g,warm,x,10.72,-3.78,.14,.21,.21);
 }else if(key==='B3'){
  shell(g,0,3.9,12.4,4.8,3.51,green);
  for(const [x,z,h,r] of [[-3.66,-.9,8.55,1.46],[.13,-1.9,11.60,1.54],[4.02,-.45,9.72,1.64]])silo(g,x,z,h,r);
  truss(g,-4.55,4.86,-2.02,-1.05,6.70,7.64);
  box(g,cool,.13,9.93,-3.465,.67,.14,.073);
  rod(g,silver,[.13,11.5,-1.9],[.13,11.96,-1.9],.037,.029,7);
 }else if(key==='B4'){
  for(let i=0;i<3;i++){
   const x=(i-1)*4.94; shell(g,x,1.0,4.9,7.9,5.22-i*.38,i===1?rust:green);
   const w=4.82;
   pan(g,iron,[[-w/2,0],[w/2,0],[w/2,2.15],[-.15,1.21],[-w/2,.35]],x,5.55-i*.52,.32,8.15);
   for(const z of [-3.79,4.44])for(let j=0;j<9;j++){
    const a=x+.18+j*.218;box(g,j%2===0?cool:iron,a,6.14-i*.49+j*.087,z,.126,.38,.059);
   }
  }
  stack(g,4.82,4.69,8.83,.55);
 }
 return batch(g);
}
export function landmarks(){
 const master=new T.Group();master.name='WSC-MODULE-082 | Foundry Horizon skyline kit';
 for(const [i,k] of ['B1','B2','B3','B4'].entries()){
  const obj=station(k);obj.position.x=i*depotSpacing;master.add(obj);
 }
 return master;
}
export const bankHeight=(x,z)=>Math.sin(Math.PI*x/38)**2*Math.sin(Math.PI*z/23)**2*(2.75+.65*Math.sin(x*.34+z*.11)+.37*Math.cos(z*.62+x*.20));
export function ridge(){
 const g=new T.Group();g.name='WSC-MODULE-083 | Cinder-bank terrain';
 const c=[],p=[],uv=[],ix=[],H=48,W=76;
 const lo=new T.Color('#625649'), hi=new T.Color('#958166'),soil=new T.Color('#705f4b');
 for(let j=0;j<=H;j++)for(let i=0;i<=W;i++){
  const x=i/W*38,z=j/H*23,y=bankHeight(x,z),u=seed(i*2.98+j*11.2);
  const a=.48+.18*Math.sin(x*.32+z*.165)+.13*Math.cos(y*4.6+x*.065)+.055*Math.sin(z*.81-x*.32);
  const C=lo.clone().lerp(hi,a).lerp(soil,.47*(1-Math.min(1,y*.82))).multiplyScalar(.965+.072*u);
  p.push(x,y,z);c.push(C.r,C.g,C.b);uv.push(i/W,j/H);
  const q=j*(W+1)+i;if(j<H&&i<W)ix.push(q,q+W+1,q+1,q+1,q+W+1,q+W+2);
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(c,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
 mesh(g,geo,new T.MeshStandardMaterial({vertexColors:true,roughness:1,name:'Cinder strata tint'}));return g;
}
