import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {fitStoneToGround,chippedCorners} from './market-aprons.mjs';

const R=k=>{const h=Math.sin(k*15.5487+3.414)*57143.77;return h-Math.floor(h);},C=h=>new T.Color(h);
const bounds=[
 {name:'Pump House west workcourt',q:[-69.8,21.02,-55.655,31.58],seed:34,grit:'#827c6b',stone:'#a39a84',wear:-.15},
 {name:'Lace Hall southeast yard',q:[-81.382,20.99,-72.43,35.66],seed:33,grit:'#847965',stone:'#a49a83',wear:.16},
 {name:'Dye Hall north walking court',q:[-90.65,31.615,-81.392,35.70],seed:35,grit:'#827363',stone:'#9c8e77',wear:-.12},
];
// Lanes fall within source paths. New texture and stones are visual and
// no pushed surface can cover a missing original ground contact.
export function finishWardCourts({scene,floorY}){
 const d=drafter(),areas=[];
 for(const s of bounds){
  const [a,b,c,e]=s.q,w=c-a,l=e-b,cache=new Map(),floorProof=[];
  const bed=C(s.grit),stone=C(s.stone),green=C('#63715c');
  const ground=(x,z)=>{
   if(x<a-1e-5||x>c+1e-5||z<b-1e-5||z>e+1e-5)return null;
   const k=x.toFixed(4)+'/'+z.toFixed(4);
   if(!cache.has(k)){
    const y=floorY(x,z);
    cache.set(k,y!==null&&y>=-.09&&y<=.195?y:null);
   }
   return cache.get(k);
  };
  for(let i=0;i<=14;i++)for(let j=0;j<=6;j++){
   const x=a+w*i/14,z=b+l*j/6,g=ground(x,z);
   if(g!==null)floorProof.push([x,g,z]);
  }
  const nx=Math.ceil(w/.405),nz=Math.ceil(l/.336);
  let earth=0,flags=0,unsupported=0;
  for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
   const x=a+w*i/nx,z=b+l*j/nz,x1=a+w*(i+1)/nx,z1=b+l*(j+1)/nz,xc=(x+x1)*.5,zc=(z+z1)*.5;
   const seed=s.seed*271+j*541+i*71;
   const pts=[[x,z],[x1,z],[x,z1],[x1,z1]],heights=pts.map(([x,z])=>ground(x,z));
   if(heights.some(v=>v===null)||Math.max(...heights)-Math.min(...heights)>.06)continue;
   // Feather along exposed gravel edges with grounded smaller broken patches,
   // not a rectangular perimeter frame or new step into the street.
   if(s.seed===33&&i>=nx-2&&((i===nx-1&&R(seed+73)<.56)||(i===nx-2&&R(seed+81)<.17)))continue;
   const mottling=.5+.5*Math.sin(x*.77+Math.cos(z*.83)*.71)*Math.cos(z*.72+x*.42),damp=.13+.26*mottling;
   const tint=bed.clone().lerp(green,damp).multiplyScalar(.91+.19*R(seed+737));
   d.add('road',surf(pts.flatMap(([x,z],k)=>[x,heights[k]+.0065,z]),[0,2,1,1,2,3]),tint,null,.011);earth++;
   const u=(xc-a)/w,v=(zc-b)/l;
   // Two irregular worn foot tracks, edged by a narrower apron against the wall.
   const f=s.seed===34?Math.min(Math.abs(v-(.29+.17*u)),Math.abs(v-(.75-.145*u))):
    s.seed===33?Math.min(Math.abs(u-(.25+.14*v)),Math.abs(v-.86)*.86):Math.min(Math.abs(v-(.30+.29*u)),Math.abs(v-.81));
   const edge=(s.seed===34?u>.86:s.seed===33?u<.24:v<.16);
   if(!edge&&(f>.095+.054*R(seed+33)||R(seed+78)>.92)&&R(seed+97)>.063)continue;
   const lo=x+.011,hi=x1-.012,v0=z+.014,v1=z1-.014;
   const col=stone.clone().lerp(tint,.14+.30*R(seed+75)).multiplyScalar(.87+.27*R(seed+995));
   if(fitStoneToGround(d,chippedCorners(lo,hi,v0,v1,seed),ground,.022+.008*R(seed+335),col,seed,'road'))flags++;else unsupported++;
  }
  if(floorProof.length<75||flags<55||earth<113)throw Error('Missing original courtyard contact '+[s.name,floorProof.length,flags,earth]);
  areas.push({name:s.name,bounds:s.q,floorProof,earth,flags,unsupported,maxRaise:.033});
 }
 const group=new T.Group();group.name='Grounded grit yards with worn freestone paths';
 const triangles=d.attach(group);scene.add(group);
 return {areas,triangles,nativeCollisionChanged:false,nativeFloorChanged:false};
}
