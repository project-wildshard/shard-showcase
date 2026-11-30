// Scene-only weathering on the apron and stone. Three overlapping grain scales
// keep the texture from becoming a high-contrast repeated tile.
import * as T from 'three';
import {seed} from '../bracken-deck/kit.mjs';
function texture(rock){
 const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d'),i=ctx.createImageData(256,256);
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){
  const a=x*Math.PI/128,b=y*Math.PI/128;
  const meander=Math.sin(3*a+b)*.5+Math.cos(a-3*b)*.2;
  const band=rock?Math.sin(11*b+meander)*6+Math.sin(2*b+.55*Math.cos(a+b))*8:Math.sin(4*a-5*b+meander)*3;
  const dust=(seed(x+257*y+(rock?33:221))-0.5)*28;
  const n=(x+256*y)*4,v=214+band+dust;
  i.data[n]=v;i.data[n+1]=v;i.data[n+2]=v;i.data[n+3]=255;
 }
 ctx.putImageData(i,0,0);
 for(let j=0;j<210;j++){
  ctx.fillStyle=j%2?'rgba(39,37,33,0.06)':'rgba(252,242,217,0.09)';
  ctx.fillRect(seed(j+19)*256,seed(j+200)*256,1+seed(j+277)*(rock?10:3),1+seed(j+277)*2);
 }
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
function coat(o,tex,scale,project){
 if(!o.isMesh)return;
 const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,uv=[];
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.abs(n.getX(i)),b=Math.abs(n.getY(i)),c=Math.abs(n.getZ(i));
  uv.push((project&&a>b&&a>c?z:x)*scale,(project&&b<Math.max(a,c)?y:z)*scale);
 }
 o.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 o.material=o.material.clone();o.material.map=tex;o.material.needsUpdate=true;
}
export function weather(groups,terrain){
 const rock=texture(true), dirt=texture(false);
 for(const g of groups)g.traverse(o=>coat(o,rock,.39,true));
 coat(terrain,dirt,1.18,false);
}
