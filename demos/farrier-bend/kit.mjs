import * as T from 'three';
import {batch,mat,mesh,rod,box,extrude,seed} from '../bracken-deck/kit.mjs';
const shades=['#746c55','#81775e','#8c8268','#635e4e','#9a8d6e','#5c5946'].map(c=>mat(c,.94));
const green=['#636f40','#79844a','#555e37'].map(c=>mat(c,.99));
const soil=mat('#645343',1),plate=mat('#343934',.72,.57),oxide=mat('#68624a',.69,.46),gold=mat('#a97744',.58,.67),ochre=mat('#c69456',.62,.51),wood=mat('#684d35',.91);
function stone(g,x,y,z,w,h,d,k,cap=false){
 const p=[[-.48,-.24],[-.35,-.50],[.27,-.48],[.48,-.29],[.45,.32],[.21,.49],[-.32,.46],[-.47,.28]].map(([a,b],i)=>[(a+(seed(k*35+i)-.5)*.067)*w,(b+(seed(k*31+i)-.5)*.061)*h]);
 const o=extrude(g,shades[k%shades.length],p,d*.82,.009+seed(k*97)*.022);
 o.position.set(x,y,z-d*.41);o.rotation.set((seed(k)-.5)*.085,(seed(k+27)-.5)*.13,(seed(k+41)-.5)*.11);
 return o;
}
export function shoulder(){
 const g=new T.Group();g.name='WSC-MODULE-069 Farrier dry-stone turf bank';
 const geo=new T.BufferGeometry(),p=[],index=[];
 for(let i=0;i<=22;i++){
  const x=-3.35+i*6.70/22,edge=.62-.035*x*x;
  for(const [z,y] of [[-1.62,.01],[-.98,.13],[-.48,.33],[.12,.44],[edge,.49]]){
   p.push(x,y+Math.sin(i*.50+z*4)*.024*(z>-.98?1:.3),z);
  }
  if(i)for(let k=0;k<4;k++){const a=(i-1)*5+k;index.push(a,a+1,a+5,a+1,a+6,a+5)}
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(index);geo.computeVertexNormals();
 const grass=green[0].clone();grass.side=T.DoubleSide;mesh(g,geo,grass);
 for(let i=0;i<14;i++){
  const x=-3.12+i*.48,z=.57-.035*x*x;
  stone(g,x,.089,z,.474,.20,.43,i+291);
  if(i<13)stone(g,x+.20,.256,z-.023,.477,.183,.35,34+i);
  stone(g,x,.412,z-.059,.476,.184,.47,i+119);
 }
 for(let i=0;i<82;i++){
  const x=-3.22+seed(i*17)*6.44,z=.33-.038*x*x-seed(i*21+7)*.32,y=.432+seed(i*97)*.042;
  const t=seed(i*41+6)*Math.PI*2,len=.075+seed(i*94)*.12;
  rod(g,green[1+i%2],[x,y,z],[x+Math.cos(t)*len*.29,y+len,z+Math.sin(t)*len*.31],.014,.002,4);
 }
 return batch(g);
}
export function vane(){
 const g=new T.Group();g.name='WSC-PROP-119 Farrier cast horse vane';
 rod(g,shades[2],[0,0,0],[0,.14,0],.467,.405,12);
 rod(g,shades[1],[0,.13,0],[0,.37,0],.405,.317,12);
 rod(g,plate,[0,.35,0],[0,.56,0],.187,.135,12);
 rod(g,wood,[0,.50,0],[0,2.20,0],.120,.086,12);
 for(const y of [.65,1.83,2.015,2.19])rod(g,oxide,[0,y-.045,0],[0,y+.045,0],y<1?.151:.108,undefined,12);
 rod(g,plate,[0,2.16,0],[0,2.86,0],.053,.036,10);
 rod(g,ochre,[-.90,2.48,0],[.99,2.48,0],.022,.022,8);
 const pointer=extrude(g,ochre,[[.90,2.33],[1.19,2.48],[.90,2.63],[.93,2.48]],.031,.008);pointer.position.z=-.015;
 const fletch=extrude(g,oxide,[[-1.0,2.58],[-.64,2.56],[-.58,2.48],[-.64,2.40],[-1.00,2.36],[-.91,2.48]],.035,.009);fletch.position.z=-.017;
 const horse=[[-.60,2.91],[-.78,3.03],[-.67,2.82],[-.47,2.74],[-.445,2.66],[-.58,2.57],[-.47,2.568],[-.32,2.66],[-.19,2.74],[.10,2.73],[.24,2.66],[.40,2.57],[.50,2.57],[.44,2.65],[.27,2.84],[.42,2.93],[.54,3.06],[.68,3.08],[.76,3.12],[.70,3.20],[.59,3.23],[.55,3.35],[.51,3.32],[.44,3.35],[.40,3.26],[.26,3.14],[.17,3.03],[-.30,3.02],[-.46,3.02]];
 const silhouette=extrude(g,gold,horse,.036,.011);silhouette.position.z=-.017;
 for(const side of [-1,1]){
  const z=side*.033;
  mesh(g,new T.SphereGeometry(.018,8,6),plate,.568,3.204,z);
  rod(g,ochre,[.29,3.095,z],[.44,3.254,z],.014,.010,6);
 }
 for(const a of [-.34,.34]){
  rod(g,plate,[a,.37,0],[a,.435,0],.034,.030,8);
  rod(g,plate,[0,.37,a],[0,.435,a],.034,.030,8);
 }
 return batch(g);
}
