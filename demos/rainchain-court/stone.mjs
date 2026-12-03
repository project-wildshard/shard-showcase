import * as T from 'three';
export function stone(seed=23){
 const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d'),d=ctx.createImageData(256,256);
 let s=seed;const rand=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
 for(let y=0,i=0;y<256;y++)for(let x=0;x<256;x++,i+=4){
  const a=9*Math.sin(x*.036+y*.011)*Math.sin(y*.025)+3*Math.sin(x*.22+y*.075)+6*Math.sin(x*.11-y*.14)+rand()*20;
  d.data[i]=142+a;d.data[i+1]=128+a*.93;d.data[i+2]=106+a*.88;d.data[i+3]=255;
 }
 ctx.putImageData(d,0,0);
 for(let i=0;i<450;i++){ctx.fillStyle=i%3?'#32291d33':'#ffe8c22e';ctx.fillRect(rand()*256,rand()*256,1+rand()*4,1+rand()*2);}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;return tex;
}
