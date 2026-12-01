import * as T from 'three';
import {batch,box,mat,mesh,rod,extrude,seed} from '../bracken-deck/kit.mjs';
const black=mat('#242f30',.58,.65),iron=mat('#536361',.67,.53),brass=mat('#bd9154',.50,.61),wood=mat('#665040',.92),cream=mat('#ead5a5',.91),red=mat('#9a4f33',.75,.34);
const sheets=['#52776d','#557e72','#648779','#496d62','#5b8176'].map(c=>mat(c,.73,.43));
const glass=new T.MeshStandardMaterial({color:'#ebc788',roughness:.38,emissive:'#e2a85c',emissiveIntensity:1.04});
export function canopy(){
 const g=new T.Group();g.name='WSC-MODULE-067 Verdigris inspection shelter';
 for(const x of [-2.66,2.66])for(const z of [-1.23,1.23]){
  const h=z>0?2.70:3.15;
  box(g,iron,x,.041,z,.37,.082,.35);box(g,black,x,h/2,z,.148,h,.15);
  box(g,iron,x,.204,z,.194,.318,.194);
  for(const s of [-1,1])for(const t of [-1,1])rod(g,brass,[x+s*.126,.074,z+t*.12],[x+s*.126,.107,z+t*.12],.025,.025,6);
  rod(g,iron,[x,2.13,z],[x-Math.sign(x)*.66,h-.10,z],.043,.035,8);
 }
 for(const x of [-2.72,-1.81,-.91,0,.91,1.81,2.72])rod(g,black,[x,3.25,-1.58],[x,2.67,1.61],.049,.043,8);
 for(let i=0;i<26;i++){
  const x=(i-12.5)*.228;
  const panel=box(g,sheets[i%5],x,3.004,.025,.228,.055,3.383);panel.rotation.x=.18;
  rod(g,iron,[x+.114,3.328,-1.63],[x+.114,2.727,1.66],.018,.016,7);
 }
 for(const [z,y] of [[-1.66,3.294],[1.69,2.681]])rod(g,iron,[-3.00,y,z],[3.00,y,z],.061,.061,8);
 for(const z of [-1.23,1.23])for(const y of [2.584+(z<0?.46:0)])box(g,black,0,y,z,5.56,.152,.108);
 for(const x of [-1.65,1.65]){
  box(g,black,x,2.54,1.13,.49,.085,.18);box(g,glass,x,2.49,1.13,.40,.048,.105);
 }
 for(let i=0;i<17;i++){
  const x=(i-8)*.3;
  box(g,wood,x,.59,-1.34,.277,1.14,.086);
 }
 box(g,iron,0,1.17,-1.33,5.25,.10,.137);
 box(g,iron,0,.10,-1.34,5.25,.12,.115);
 return batch(g);
}
export function station(){
 const g=new T.Group();g.name='WSC-PROP-116 Mechanical cargo tally station';
 const body=extrude(g,iron,[[-.59,0],[.59,0],[.59,.90],[.45,1.03],[-.45,1.03],[-.59,.90]],.58,.024);body.position.z=-.29;
 box(g,black,0,.095,0,1.30,.15,.73);box(g,red,0,.605,.307,1.04,.43,.056);
 box(g,black,0,.96,.10,1.29,.107,.83);
 for(let j=0;j<11;j++)box(g,iron,(j-5)*.106,1.021,.21,.072,.021,.57);
 const cyl=(material,x,y,z,r,d,n=32)=>rod(g,material,[x,y,z-d/2],[x,y,z+d/2],r,r,n);
 for(const x of [-.40,.40])for(const y of [.45,.76])cyl(brass,x,y,.347,.026,.034,6);
 box(g,iron,-.36,1.22,-.16,.11,.44,.10);
 cyl(black,-.36,1.48,-.125,.264,.163);
 cyl(brass,-.36,1.48,-.024,.255,.048);
 cyl(cream,-.36,1.48,.005,.211,.013);
 for(let j=0;j<23;j++){
  const a=-2.25+j*4.5/22;
  rod(g,black,[-.36+Math.sin(a)*.191,1.48+Math.cos(a)*.191,.018],[-.36+Math.sin(a)*(j%4?.166:.155),1.48+Math.cos(a)*(j%4?.166:.155),.018],j%4?.005:.008,undefined,5);
 }
 rod(g,red,[-.36,1.48,.035],[-.442,1.606,.037],.011,.004,8);
 cyl(brass,-.36,1.48,.036,.025,.020,16);
 rod(g,brass,[.44,1.037,-.19],[.51,1.29,-.16],.020,.016,10);
 mesh(g,new T.SphereGeometry(.054,12,8),red,.51,1.29,-.16);
 for(let i=0;i<5;i++)box(g,black,.09+i*.073,.604,.347,.051,.175,.026);
 return batch(g);
}
