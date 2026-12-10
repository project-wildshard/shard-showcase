import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const R=k=>{const v=Math.sin(k*78.23+4.17)*57112.37;return v-Math.floor(v);};
const C=x=>new T.Color(x);
const bounds=[-55.52,-52.53,-59.31,-47.53];
const shoulderBounds=[-56.27,-51.90];
const margins=[bounds[0]+.075,bounds[1]-.091];
const central=z=>-53.98+.071*Math.sin((z+59.31)*.45);
const stone=['#a1957e','#9b9079','#857e6e','#aba08a','#8d897b','#89826f'].map(C);
function cell(d,x0,x1,z0,z1,read,rise,key,tone,kind='road'){
 const a=Math.max(.018,Math.min((x1-x0)*.21,(z1-z0)*.2,.043+.05*R(key)));
 const poly=[[x0+a,z0],[x1-a*.62,z0+.012],[x1,z0+a],[x1-.013,z1-a*.67],
  [x1-a,z1],[x0+a*.63,z1-.008],[x0,z1-a],[x0+.012,z0+a*.79]];
 const roofs=poly.map(([x,z])=>read(x,z));
 if(roofs.some(y=>y===null)||Math.max(...roofs)-Math.min(...roofs)>.033)return false;
 const cx=(x0+x1)*.5,cz=(z0+z1)*.5,verts=[],idx=[];
 for(const [j,v] of [[0,.002],[1,rise-.008],[2,rise]])for(const [i,[x,z]] of poly.entries()){
  const s=j===2?.91:1;
  verts.push(cx+(x-cx)*s,roofs[i]+v+.005*(R(key+i*43)-.5),cz+(z-cz)*s);
  if(j){const k=(j-1)*8+i,n=(j-1)*8+(i+1)%8;idx.push(k,k+8,n,n,k+8,n+8);}
 }
 for(let i=1;i<7;i++)idx.push(16,17+i,16+i);
 d.add(kind,surf(verts,idx),tone,null,.022);
 return true;
}
export function fitNorthYardFloor({scene,floorY,joinedMouths=false}){
 const d=drafter(),pointCache=new Map(),maxRise=.037,native=[],supported=[];
 const get=(x,z)=>{
  if(x<shoulderBounds[0]||x>shoulderBounds[1]||z<bounds[2]||z>bounds[3])return null;
  const key=x.toFixed(3)+','+z.toFixed(3);
  if(!pointCache.has(key)){const y=floorY(x,z);pointCache.set(key,(y!==null&&y>=-.05&&y<=.13)?y:null);}
  return pointCache.get(key);
 };
 // Source floor remains; a thin dark bedding joins the irregular joints and
 // exposes a narrow gutter instead of drawing a trench onto a flat texture.
 const pos=[],ix=[],rx=11,rz=34;
 for(let j=0;j<=rz;j++)for(let i=0;i<=rx;i++){
  const x=T.MathUtils.lerp(bounds[0]+.001,bounds[1]-.001,i/rx),z=T.MathUtils.lerp(bounds[2]+.001,bounds[3]-.001,j/rz),y=get(x,z);
  if(y===null)throw Error('North Yard bedding has no original floor '+[x,z]);
  pos.push(x,y+.007,z);
  if(i&&j){const k=j*(rx+1)+i;ix.push(k,k-rx-1,k-1,k-1,k-rx-1,k-rx-2);}
 }
 d.add('bed',surf(pos,ix),C('#676452'));
 let fitted=0,edge=0,channels=0,omitted=0,shoulder=0,mouthFlags=0;
 for(let j=0,z=bounds[2]+.051;z<bounds[3]-.20;j++){
  const k=517+j*311,q=Math.min(bounds[3]-.026,z+.255+.196*R(k+20)),mid=(z+q)*.5,m=central(mid);
  // Flaring sills are inside the supported lane, not outside it. The
  // original longitudinal drainage path and grate locations do not move.
  const atMouth=joinedMouths&&Math.min(mid-bounds[2],bounds[3]-mid)<2.45;
  const gutter=m-.174-.033*R(k+17),right=m+.192+.019*Math.cos(mid);
  for(const [i,[l,r]] of [[margins[0]+.21,gutter-.065],[right+.076,margins[1]-.18]].entries()){
   let x=l+.015;const n=atMouth?2:3+(j+i)%2;
   for(let k0=0;k0<n;k0++){
    const e=k0===n-1?r:l+(r-l)*(k0+1)/n+.042*(R(k+i*431+k0*137)-.5),s=k+i*179+k0*87;
    const tone=stone[Math.floor(R(s+15)*stone.length)].clone().multiplyScalar(.86+.25*R(s+44));
    const shade=.12+.10*Math.sin(mid*.56)*Math.sin(x*5.1);
    tone.lerp(C('#777466'),shade*(i===0?1:.59));
    if(atMouth)tone.lerp(C(i===0?'#85745e':'#8d7a61'),.76).multiplyScalar(.97+.075*R(s+6));
    if(cell(d,x,e-.013,z+.018,q-.016,get,.024+.010*R(s+77),s,tone)){fitted++;if(atMouth)mouthFlags++;}else omitted++;
    x=e+.016;
   }
  }
  for(const [l,r,side] of [[margins[0],margins[0]+.18,-1],[margins[1]-.165,margins[1],1]]){
   const tone=C(side<0?'#93907d':'#a49a81').multiplyScalar(.82+.27*R(k+side*79));
   if(cell(d,l,r,z+.011,q-.014,get,.031+.005*R(k+22*side),k+side*3,tone,'limestone'))edge++;
   else omitted++;
  }
  for(const [l,r] of [[gutter-.055,gutter+.015],[right-.012,right+.068]]){
   const y=get((l+r)*.5,mid);
   if(y===null)continue;
   const tint=C('#6b6957').multiplyScalar(.80+.27*R(k+77));
   d.box('limestone',r-l,.017,q-z-.021,(l+r)*.5,y+.021,mid,tint);
   channels++;
  }
  if(j%3===0)for(const x of [gutter-.55,gutter+.17,right+.54]){
   const y=get(x,mid);if(y===null)throw Error('No original passage support');
   native.push([x,y,mid]);
  }
  z=q;
 }
 // Wider edges use coarser stone against both house bases. Individual
 // pieces must touch the original ground; no buried collision proxies.
 const shoulderBoxes=[[shoulderBounds[0]+.027,bounds[0]+.048],[bounds[1]-.048,shoulderBounds[1]-.026]];
 for(const [side,[a,b]] of shoulderBoxes.entries()){
  for(let row=0,z=bounds[2]+.021;z<bounds[3]-.137;row++){
   const k=side*1387+row*361,e=Math.min(bounds[3]-.023,z+.34+.27*R(k));
   let x=a+.012;
   for(let i=0;i<2;i++){
    const end=i===1?b:(a+b)*.5+.117*(R(k+95)-.5);
    const endCourse=joinedMouths&&Math.min((z+e)*.5-bounds[2],bounds[3]-(z+e)*.5)<2.45;
    const tone=C(endCourse?'#7e705b':side?'#958b72':'#a49a80').lerp(C('#7e7765'),.14+.51*R(k+i*916));
    const f=cell(d,x,end-.012,z+.012,e-.011,get,.020+.009*R(k+i*731),k+i*211,tone,'limestone');
    if(f)shoulder++;
    x=end+.016;
   }
   z=e;
  }
 }
 const grates=[-57.79,-54.31,-50.01];
 for(const [i,z] of grates.entries()){
  const x=central(z)+.009,y=get(x,z);
  if(y===null)throw Error('Grate lacks floor');
  const steel=C('#555a53'),sill=C('#756e5b');
  d.box('limestone',.378,.026,.597,x,y+.013,z,sill);
  for(const side of [-1,1]){
   d.box('iron',.039,.025,.512,x+side*.165,y+.021,z,steel);
   d.box('iron',.37,.027,.037,x,y+.022,z+side*.263,steel);
  }
  for(let r=0;r<8;r++)d.box('iron',.32,.019,.024,x,y+.022,z+(r-3.5)*.068,steel.clone().multiplyScalar(.84+.26*R(i*73+r*105)));
  supported.push([x,y,z]);
 }
 if(fitted<(joinedMouths?174:200)||edge<55||omitted>6||shoulder<68)throw Error('North Yard fitted floor is incomplete '+[fitted,edge,omitted]);
 const root=new T.Group();root.name='North Yard hand-set floor and three iron drainage crossings';
 const batches=d.attach(root);scene.add(root);
 return {...(joinedMouths?{relaidMouthFlags:mouthFlags,nativeDrainageKept:true}:{}),bounds,fitted,edge,channels,shoulder,omitted,maxRise,originalRouteChecks:native.length,grates:supported,batches,visualOnly:true,colliderChange:false};
}
