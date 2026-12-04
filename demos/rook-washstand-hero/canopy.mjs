import * as T from 'three';
import {batch,pipe,rod} from '../rook-parade/kit.mjs';
const twopi=Math.PI*2;
const V=(...a)=> new T.Vector3(...a);
const span=2.41,supportZ=1.18;
const surface=(x,t)=>{
 const u=(x+span)/(span*2),tension=.019+.012*Math.sin(u*Math.PI*3.1+.6);
 const sag=tension*Math.sin(t*Math.PI)*(1+.38*Math.sin(u*twopi*8.4));
 const wrinkle=.006*Math.sin(u*twopi*15.8+t*2)*Math.sin(t*Math.PI);
 return [x,.282-.421*t-.100*t*t-sag+wrinkle,.052+supportZ*t];
};
const paint=(face)=>{
 const c=document.createElement('canvas');c.width=1536;c.height=640;
 const g=c.getContext('2d');
 const f=g.createLinearGradient(0,0,0,640);
 f.addColorStop(0,'#5b7163');f.addColorStop(.18,'#6a7f6a');f.addColorStop(.49,'#758373');f.addColorStop(.91,'#536d61');f.addColorStop(1,'#405b50');
 g.fillStyle=f;g.fillRect(0,0,1536,640);
 for(let i=0;i<18;i++){
  const x=i*1536/18;
  const st=g.createLinearGradient(x-11,0,x+36,0);
  st.addColorStop(0,'rgba(247,217,152,0)');
  st.addColorStop(.42,'rgba(223,196,155,.29)');
  st.addColorStop(.78,'rgba(53,57,32,.14)');
  st.addColorStop(1,'rgba(76,70,43,0)');
  g.fillStyle=st;g.fillRect(x-11,0,47,640);
  g.fillStyle='rgba(29,46,38,.23)';g.fillRect(x+2,0,1.6,640);
  g.fillStyle='rgba(213,200,152,.46)';
  for(let j=0;j<115;j++)g.fillRect(x+.4,j*5.66,1.5,3.2);
 }
 for(let i=0;i<480;i++){
  const z=(Math.sin(i*482.72)*75841.2)%1,w=17+Math.abs(Math.sin(76.25*i))*92;
  const x=1536*Math.abs(z),y=640*Math.abs((Math.sin(i*7.39+4.)*8192.8)%1);
  const rim=g.createRadialGradient(x,y,0,x,y,w);
  rim.addColorStop(0,i%4?'rgba(25,49,41,.073)':'rgba(225,198,143,.11)');rim.addColorStop(1,'rgba(25,49,41,0)');
  g.fillStyle=rim;g.fillRect(x-w,y-w,2*w,2*w);
 }
 for(let y=0;y<640;y+=3){
  g.fillStyle=y%6===0?'rgba(41,55,40,.15)':'rgba(225,217,169,.09)';g.fillRect(0,y,1536,.9);
 }
 if(face){
  for(const [y,w] of [[120,7.5],[149,5.2],[395,2.5],[521,6.8]]){
   g.fillStyle='rgba(225,203,149,.65)';g.fillRect(0,y,1536,w);
  }
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
};
function sheet(face,mat){
 const p=[],tex=[],idx=[],PL=96,ROWS=face?12:20;
 for(let j=0;j<=ROWS;j++)for(let i=0;i<=PL;i++){
  const u=i/PL,t=j/ROWS,x=(2*u-1)*span;
  let [a,y,z]=surface(x,face?1:t);
  if(face){
   y-=t*(.178+.012*Math.sin(u*twopi*11.)+.010*Math.sin(u*twopi*3.3+1.4));
   z+=t*(.013+.024*Math.sin(u*twopi*12.4+t*.8)+.008*Math.sin(u*twopi*19.1));
  }
  p.push(a,y,z);tex.push(u,1-t);
  if(j&&i){const k=p.length/3-1,N=PL+1;idx.push(k-N-1,k-1,k-N,k-1,k,k-N);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(tex,2));
 g.setIndex(idx);g.computeVertexNormals();
 const out=new T.Mesh(g,mat);
 out.castShadow=out.receiveShadow=true;return out;
}
export function canvasAwning(){
 const g=new T.Group();
 const iron=new T.MeshStandardMaterial({color:'#30332b',metalness:.62,roughness:.56});
 const brass=new T.MeshStandardMaterial({color:'#8a7151',metalness:.61,roughness:.69});
 const cotton=new T.MeshStandardMaterial({map:paint(false),roughness:.91,side:T.DoubleSide});
 const edge=new T.MeshStandardMaterial({map:paint(true),roughness:.88,side:T.DoubleSide});
 g.add(sheet(false,cotton),sheet(true,edge));
 rod(g,iron,[-2.43,-.247,1.205],[2.43,-.247,1.205],.027,.027,12);
 rod(g,iron,[-2.42,.248,.061],[2.42,.248,.061],.024,.025,12);
 for(const x of [-2.24,-1.12,0,1.12,2.24]){
  pipe(g,iron,[[x,-.076,.012],[x,-.444,.085],[x,-.528,.263],[x,-.434,.66],[x,-.252,1.20]],.022,16);
  for(const y of [-.091,-.338])rod(g,brass,[x,y,.013],[x,y,.071],.024,.019,10);
  pipe(g,iron,[surface(x,.04),surface(x,.28),surface(x,.62),surface(x,.96)].map(([x,y,z])=>[x,y-.014,z]),.013,16);
 }
 for(const x of [-2.41,2.41])pipe(g,brass,Array.from({length:9},(_,i)=>surface(x,i/8)),.009,24);
 for(const x of [-2.43,2.43])rod(g,brass,[x-.019,-.247,1.205],[x+.019,-.247,1.205],.043,.032,12);
 const out=batch(g);out.name='Tensioned Rook canvas and ironwork';return out;
}
