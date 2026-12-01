import * as T from 'three';
import {batch,box,mat,mesh,rod,extrude,seed} from '../bracken-deck/kit.mjs';
const limestone=['#a59679','#8f826a','#ac9d81'].map(n=>mat(n,.92));
const black=mat('#263d41',.72,.39),iron=mat('#52635d',.65,.52),brass=mat('#ad8950',.59,.53),bright=mat('#c6a868',.56,.46),enamel=mat('#355b62',.53,.20);
const wood=['#9c6947','#88644d','#ab7852','#7f563c'].map(c=>mat(c,.88));
const tileAmber=mat('#d99451',.74,.18),tileTeal=mat('#67a9a3',.69,.22);
const facets=(g,m,coords,d,x,y,z,bev=.011)=>{
 const o=extrude(g,m,coords,d,bev);o.position.set(x,y,z);return o;
};
function bolt(g,x,y,z){
 rod(g,brass,[x,y,z],[x,y,z+.018],.024,.019,7);
}
function label(){
 const c=document.createElement('canvas');c.width=768;c.height=256;const p=c.getContext('2d'),w=c.width,h=c.height;
 const grad=p.createLinearGradient(0,0,w,h);grad.addColorStop(0,'#223f44');grad.addColorStop(.47,'#39626b');grad.addColorStop(1,'#233e43');
 p.fillStyle=grad;p.fillRect(0,0,w,h);
 for(let k=0;k<4100;k++){
  const x=seed(k*23+71)*w,y=seed(k*53+33)*h;
  p.fillStyle=k%2?'rgba(234,221,183,.12)':'rgba(12,17,14,.15)';
  p.fillRect(x,y,.5+seed(k*44)*3,.5+seed(k*7)*1.9);
 }
 p.lineWidth=4;p.strokeStyle='#d3a96b';p.strokeRect(13,14,w-26,h-28);p.lineWidth=1;p.strokeRect(25,24,w-50,h-48);
 for(const x of [66,w-66]){
   p.strokeStyle='#c7aa7a';p.lineWidth=1.5;
   p.beginPath();p.moveTo(x,67);p.lineTo(x,161);p.stroke();
   for(const [i,h] of [0,1,2,3].entries()){p.fillStyle=i%2?'#95c7bf':'#cc9d57';p.fillRect(x-14+i*7,180-h*5,4,28);}
 }
 p.textAlign='center';p.textBaseline='middle';
 p.font='bold 24px Georgia';p.fillStyle='#e1c998';p.fillText('BRASSWICK  /  HOVER PARK',w/2,63);
 p.font='bold 65px Georgia';p.fillStyle='#f4deac';p.fillText('GLINTLINE',w/2,131);
 p.font='bold 28px Georgia';p.fillStyle='#aecfc2';p.fillText('D7  •  LAUNCH CHANNEL',w/2,198);
 const rgb=new T.CanvasTexture(c);rgb.colorSpace=T.SRGBColorSpace;rgb.anisotropy=8;
 return new T.MeshStandardMaterial({name:'Glintline kiln-fired lettering',map:rgb,roughness:.67,metalness:.09});
}
const corner=(w,h,k)=>[[-w+k,-h],[w-k,-h],[w,-h+k],[w,h-k],[w-k,h],[-w+k,h],[-w,h-k],[-w,-h+k]];
export function marker(){
 const g=new T.Group();g.name='WSC-PROP-135 | Glintline entry marker';
 for(const s of [-1,1]){
  const x=s*1.46;
  facets(g,limestone[0],corner(.24,.09,.043),.41,x,.092,-.22,.011);
  facets(g,limestone[2],corner(.20,.078,.04),.37,x,.23,-.20,.011);
  rod(g,black,[x,.29,0],[x,2.62,0],.081,.056,10);
  for(const y of [.372,.49,2.01,2.52])rod(g,brass,[x,y,0],[x,y+.047,0],.107,.104,10);
  rod(g,bright,[x,2.629,0],[x,2.721,0],.072,.019,9);
  rod(g,iron,[x,.48,0],[x-s*.30,.07,.177],.032,.029,8);
  for(const y of [1.52,2.36]){
   rod(g,black,[x,y,0],[x-s*.392,y-.10,.01],.039,.032,8);bolt(g,x-s*.139,y-.034,.031);
  }
 }
 const p=corner(1.316,.55,.112);
 facets(g,black,p,.123,0,1.938,-.055,.026);
 facets(g,brass,corner(1.284,.509,.086),.021,0,1.938,.061,.012);
 facets(g,enamel,corner(1.247,.465,.073),.015,0,1.938,.080,.010);
 const front=mesh(g,new T.PlaneGeometry(2.28,.760),label(),0,1.935,.109);
 front.castShadow=false;
 for(const x of [-1.176,1.176])for(const y of [1.565,2.305])bolt(g,x,y,.101);
 // Raised brass curves repeat the shallow rise rather than promising a vertical ramp.
 for(const [s,y] of [[1,1.26],[-1,2.61]]){
  const pts=[-.95,-.62,-.31,0,.31,.62,.95].map(x=>new T.Vector3(x,y+s*(.026+.102*x*x),0.012));
  mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts),26,.018,7,false),brass);
 }
 return batch(g);
}
export function rack(){
 const g=new T.Group();g.name='WSC-PROP-136 | Glintline board rack and rest';
 for(const x of [-1.00,.98]){
  box(g,limestone[x>0?1:0],x,.0625,0,.35,.125,.664);
  rod(g,black,[x,.12,-.16],[x,1.15,-.29],.044,.035,8);
  rod(g,black,[x,.13,.24],[x,.51,-.13],.033,.026,8);
  for(const y of [.165,.42,1.01])rod(g,brass,[x,y,-.27],[x,y+.033,-.27],.062,.061,9);
 }
 for(const y of [.405,1.071])rod(g,black,[-1.03,y,-.269],[1.03,y,-.269],.049,.047,9);
 for(let i=0;i<6;i++){
  const o=box(g,wood[i%4],-.445,.475,-.203+i*.074,1.17,.057,.061);
  o.rotation.y=(seed(i*32)-.5)*.012;
  for(const x of [-.98,.10])rod(g,bright,[x,.501,o.position.z],[x,.509,o.position.z],.008,.009,7);
 }
 for(const x of [.315,.539,.783]){
  for(const v of [-1,1])rod(g,brass,[x+v*.083,.915,-.248],[x+v*.083,.945,.078],.020,.017,8);
  const c=mat(x===.539?'#ca8547':'#579b96',.67,.16);
  box(g,c,x,.920,.074,.241,.007,.040);
 }
 for(const [i,x] of [-.91,-.43,.06].entries()){
  box(g,wood[(i+1)%4],x,.836,-.232,.498,.049,.026);
  bolt(g,x-.16,.835,-.213);bolt(g,x+.16,.835,-.213);
 }
 return batch(g);
}
