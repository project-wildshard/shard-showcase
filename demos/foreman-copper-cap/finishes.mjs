// Scene-only surface treatment. The three donor files and their transforms stay pinned.
import * as T from 'three';
import {seed} from '../bracken-deck/kit.mjs';
function grain(effect){
 const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d'),f=ctx.createImageData(256,256);
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
  const a=(y*256+x)*4;
  const a1=x*Math.PI/128,b1=y*Math.PI/128;
  const lanes=(Math.sin(2*a1+b1+.9*Math.sin(3*b1))+Math.sin(b1-3*a1+.7*Math.cos(2*b1)))*.5,veins=Math.sin(7*a1+3*b1+1.3*Math.sin(5*b1));
  const fine=seed(x+256*y+effect*17),pale=seed(x+256*y+3001)>.989?42:0;
  const value=Math.min(255,Math.max(35,193+lanes*7+veins*3+43*(fine-.5)+pale*.55));
  f.data[a]=f.data[a+1]=f.data[a+2]=value;f.data[a+3]=255;
 }
 ctx.putImageData(f,0,0);
 for(let i=0;i<90;i++){
  const x=seed(i+110)*256,y=seed(i+230)*256;
  ctx.fillStyle=i%2?'rgba(14,16,13,0.07)':'rgba(237,255,224,0.07)';
  ctx.fillRect(x,y,1+seed(i+403)*3,2+seed(i+817)*(effect?15:3));
 }
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
export function patina(office){
 const roof=grain(0),concrete=grain(1),panels=grain(2),named=new Map();
 office.traverse(o=>{
  if(!o.isMesh||Array.isArray(o.material))return;
  const top=/exact[ _]11[ _]m[ _]roof/.test(o.name),m=o.material.name;
  const spec=top?['#7b8280',.87,.15,roof,.48]:
   /structural panels|flashing/i.test(m)?['#aa7967',.74,.24,panels,.49]:
   /concrete|copper earth/i.test(m)?['#b5ae9f',.94,.02,concrete,.82]:null;
  if(!spec)return;
  const [col,rough,metal,tex,scale]=spec,k=top?'roof':m;
  if(!named.has(k)){const a=o.material.clone();a.color.set(col);a.roughness=rough;a.metalness=metal;a.map=tex;named.set(k,a)}
  const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone(),p=g.attributes.position,n=g.attributes.normal,uv=[];
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i)),c=Math.abs(n.getZ(i));
   uv.push((a>b&&a>c?z:x)*scale,(b>=a&&b>=c?z:y)*scale);
  }
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));o.geometry=g;o.material=named.get(k);
 });
}
