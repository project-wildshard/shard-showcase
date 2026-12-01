import * as T from 'three';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const wood=mat('#594136',.79),pale=mat('#94714d',.82),bronze=mat('#ac8144',.57,.64);
const palettes=[
 ['#aa4723','#f6cd85','#602e2b','#d39351'],
 ['#214e64','#97c3bb','#1d3440','#d6ab63'],
 ['#c08028','#f0e3ae','#85403b','#e8a957'],
 ['#47644a','#bfc77c','#355249','#d9a570'],
 ['#6f253d','#edbd94','#3e2940','#b66864'],
];
const fib=palettes.map(p=>mat(p[1],.95));
const mats=palettes.map((p,i)=>{
 const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
 g.fillStyle=p[0];g.fillRect(0,0,256,256);
 for(const x of [10,17,28,228,239,246]){
  g.fillStyle=x===28||x===228?p[2]:p[1];g.fillRect(x,0,x===28||x===228?5:2,256);
 }
 const line=(points,color,w=1)=>{g.strokeStyle=color;g.lineWidth=w;g.beginPath();points.forEach(([x,y],j)=>j?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
 for(let b=-1;b<5;b++){
  const y=b*64;
  if(i===0||i===2){
   for(const x of [64,128,192]){
    for(const [w,h,col] of [[27,29,p[2]],[21,22,p[1]],[13,14,p[3]]])
     line([[x,y-h],[x+w,y],[x,y+h],[x-w,y],[x,y-h]],col,3);
    line([[x-5,y],[x+5,y],[x,y],[x,y-6],[x,y+6]],p[1],1.5);
   }
  }else if(i===1||i===3){
   for(let a=0;a<6;a++){
    const x=35+a*32;
    line([[x,y+12],[x+9,y+25],[x+17,y+18],[x+27,y+32]],p[1],2);
    line([[x+4,y+49],[x+16,y+40],[x+28,y+49]],p[3],2);
   }
   g.fillStyle=p[2];g.fillRect(36,y+60,184,3);
  }else{
   g.fillStyle=p[1];g.fillRect(32,y,192,2);
   for(let x=42;x<225;x+=19){
    g.fillStyle=p[3];g.fillRect(x,y+8,2,46);
    line([[x,y+10],[x+9,y+20],[x,y+28],[x-9,y+20],[x,y+10]],p[1]);
   }
  }
 }
 for(let x=0;x<256;x+=2){g.fillStyle=x%4?'rgba(255,245,210,.16)':'rgba(34,15,15,.22)';g.fillRect(x,0,1,256)}
 for(let y=0;y<256;y+=3){g.fillStyle=y%2?'rgba(255,240,196,.11)':'rgba(22,12,5,.17)';g.fillRect(0,y,256,1)}
 for(let n=0;n<1300;n++){
  g.fillStyle=n%2?'rgba(255,246,206,.18)':'rgba(35,21,19,.17)';
  g.fillRect(seed(n*131+i)*256,seed(n*19+38)*256,.5+seed(n)*4,1);
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
 const m=new T.MeshStandardMaterial({name:'Dyeguild handwoven '+i,map,roughness:.93,side:T.DoubleSide});return m;
});
function fabric(g,m,cols,rows,surface){
 const p=[],uv=[],indices=[];
 for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const u=i/cols,v=j/rows;p.push(...surface(u,v));uv.push(u,v);
  if(i<cols&&j<rows){const a=j*(cols+1)+i;indices.push(a,a+1,a+cols+1,a+1,a+cols+2,a+cols+1);}
 }
 const geo=new T.BufferGeometry();geo.setIndex(indices);geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.computeVertexNormals();
 return mesh(g,geo,m);
}
const wave=(u,v,seed)=>Math.sin(u*Math.PI*8+seed+v*3)*.009+Math.sin(u*Math.PI*3.6-v*4+seed)*.007;
function turned(g,y,z,x,w,r,i){
 // Cylinder surface uses continuous axial artwork; inset spiral represents successive fabric layers.
 fabric(g,mats[i],16,38,(u,v)=>{
   const a=v*Math.PI*2,rr=r*(1+.022*Math.sin(u*19+a*3)+.015*Math.cos(a*7));
   return [x+(u-.5)*w+.002*Math.sin(a*4),y+rr*Math.cos(a),z+rr*Math.sin(a)];
 });
 const end=mat(palettes[i][0],.94);
 for(const sign of [-1,1]){
  const edge=x+sign*w/2;
  rod(g,end,[edge-sign*.003,y,z],[edge+sign*.002,y,z],r*.984,r*.984,44);
  const pts=[];
  for(let n=0;n<=120;n++){
   const theta=n/120*Math.PI*12,rr=r*(.18+n/120*.745);
   pts.push(new T.Vector3(edge+sign*.003,y+rr*Math.cos(theta),z+rr*Math.sin(theta)));
  }
  mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts),80,.00085,3,false),fib[i]);
  rod(g,pale,[edge,y,z],[edge+sign*.023,y,z],r*.224,r*.22,14);
  rod(g,bronze,[edge+sign*.02,y,z],[edge+sign*.033,y,z],r*.24,r*.21,14);
 }
}
export function bolts(){
 const g=new T.Group();g.name='WSC-PROP-131 | Saffron Bolt wooden loom rack';
 for(const x of [-.629,.266]){
  box(g,wood,x,.016,-.032,.09,.032,.446);
  for(const z of [-.17,.006]){
   box(g,pale,x,.134,z,.037,.238,.038);
   box(g,bronze,x,.107,z,.040,.014,.044);
  }
 }
 box(g,pale,-.181,.046,-.026,.971,.025,.32);
 const rolls=[[.13,.005,-.183,.780,.068,0],[.174,-.142,-.18,.82,.071,1],[.273,-.17,-.184,.753,.057,3]];
 for(const t of rolls)turned(g,...t);
 for(const [x0,w,y,z,i,l] of [[-.18,.762,.13,.005,0,.285],[-.20,.764,.174,-.142,1,.235],[-.18,.739,.273,-.17,3,.19]]){
  const s=(u,v)=>[x0+(u-.5)*w+.011*Math.sin(v*3+u*7)*v,y+.061*Math.cos(v*1.75)-.082*v+wave(u,v,i)*v,z+.008+(l*v)-.018*v*v+wave(u,v,i)*v];
  fabric(g,mats[i],29,18,s);
  for(let k=0;k<38;k++){
   const a=s(k/37,1),b=[a[0]+(seed(k*41+i)-.5)*.007,Math.max(.004,a[1]-.018-seed(i*179+k)*.017),a[2]+.007+seed(k*17+i)*.006];
   rod(g,fib[i],a,b,.0019,.00085,4);
  }
 }
 return batch(g);
}
export function swatch(){
 const g=new T.Group();g.name='WSC-PROP-132 | Brasswick dyeguild swatch frame';
 for(const x of [-.126,.126]){
  box(g,wood,x,.014,-.042,.051,.028,.284);
  rod(g,pale,[x,.026,-.065],[x,.333,-.135],.014,.012,7);
  rod(g,wood,[x,.025,.077],[x,.218,-.093],.009,.008,6);
  for(const y of [.15,.29])rod(g,bronze,[x,y,-.118],[x,y,-.146],.016,.012,12);
 }
 for(const a of [[.309,-.132],[.219,-.103],[.128,-.074]])rod(g,bronze,[-.145,...a],[.145,...a],.009,.007,11);
 for(const [i,w,y,z] of [[1,.083,.300,-.118],[2,.104,.266,-.061],[4,.087,.225,-.051]]){
  const x=(i===1?-.068:i===2?-.006:.064);
  const s=(u,v)=>[x+(u-.5)*w+.007*v*Math.sin(u*8+i),y-v*(.122+i*.009)+wave(u,v,i)*.32,z+.035*v+wave(u,v,i)*.78];
  fabric(g,mats[i],17,19,s);
  for(let j=0;j<10;j++){
   const a=s(j/9,1);rod(g,fib[i],a,[a[0]+(seed(j*87+i)-.5)*.006,a[1]-.017-seed(j*3)*.008,a[2]+.004],.0014,.0006,4);
  }
 }
 return batch(g);
}
