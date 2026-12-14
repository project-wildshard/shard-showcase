import * as T from 'three';
import {hash,SEED} from './world.mjs';
const W=256,H=132;
const pixels=new Uint8Array(W*H*4);
const fade=t=>Math.max(0,Math.min(1,t));
function raster(x0,y0,x1,y1,base,tip,colour,alpha=255){
 const m=Math.max(base,tip)+1,mx=Math.max(x0,x1)+m,Mx=Math.min(x0,x1)-m,my=Math.max(y0,y1)+m,My=Math.min(y0,y1)-m;
 const vx=x1-x0,vy=y1-y0,L=Math.max(.0001,vx*vx+vy*vy);
 for(let y=Math.max(0,Math.floor(My));y<Math.min(H,Math.floor(my+1));y++){
  for(let x=Math.max(0,Math.floor(Mx));x<Math.min(W,Math.floor(mx+1));x++){
   const t=fade(((x+.5-x0)*vx+(y+.5-y0)*vy)/L);
   const d=Math.hypot(x+.5-x0-t*vx,y+.5-y0-t*vy),r=base+(tip-base)*t;
   const a=Math.round(fade((r-d)*.85+.58)*alpha),k=(x+y*W)*4;
   if(a<=pixels[k+3])continue;
   pixels.set([colour[0],colour[1],colour[2],a],k);
  }
 }
}
const forestP=[[129,145,90],[114,128,72],[155,158,96],[83,113,71],[113,135,88],[153,146,92]];
export function composeNeedleSheet(){
 pixels.fill(0);
 // Draw several coherent feathered sprays, not opaque leaf-shaped planes.
 for(let i=0;i<13;i++){
  const f=i/12,t=hash(i,17,SEED+2003),a=(i%2?1:-1),root=[20+i*13.92,65+Math.sin(f*6.2)*11.0];
  const span=(23+73*Math.sin(f*Math.PI)**.79)*(.65+.55*t);
  const end=[root[0]+32+11*t,root[1]+a*span*.68];
  raster(...root,...end,1.82,.36,[103,92,64],236);
  for(let j=1;j<=22;j++){
   const u=j/23,k=hash(i+6,j,SEED+2014),x=root[0]+(end[0]-root[0])*u,y=root[1]+(end[1]-root[1])*u;
   const width=(8.9+11.0*Math.sin(u*Math.PI))*(1.07-.64*u)*(.90+k*.43),side=j%2?1:-1;
   const nx=x+width*(.63+.29*k),ny=y+side*a*width;
   const tint=forestP[(i+j)%forestP.length],R=1.68+k*1.68;
   raster(x,y,nx,ny,R,.39,tint);
   if(k>.45)raster(x+1,y,nx+6,ny*.981,R*.65,.38,forestP[(i+j+3)%forestP.length],231);
  }
 }
 raster(13,65,217,61,2.1,.75,[103,87,55],244);
 const tex=new T.DataTexture(new Uint8Array(pixels),W,H);
 tex.colorSpace=T.SRGBColorSpace;tex.needsUpdate=true;
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;
 return tex;
}
const texture=composeNeedleSheet();
export const canopyCardMat=new T.MeshStandardMaterial({
 map:texture,alphaTest:.455,alphaToCoverage:true,vertexColors:true,roughness:.94,side:T.DoubleSide
});
// Allow coverage of thin needles to survive distant mip footprints.
canopyCardMat.onBeforeCompile=s=>{
 s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>',`
  #ifdef USE_ALPHATEST
   float needleCut=alphaTest;
   #ifdef USE_MAP
    needleCut-=min(.24,max(0.,length(fwidth(vMapUv))-.018)*1.28);
   #endif
   #ifdef ALPHA_TO_COVERAGE
    diffuseColor.a=smoothstep(needleCut,needleCut+fwidth(diffuseColor.a),diffuseColor.a);
    if(diffuseColor.a==0.0)discard;
   #else
    if(diffuseColor.a<needleCut)discard;
   #endif
  #endif
 `);
};
canopyCardMat.customProgramCacheKey=()=>'distant-needle-coverage-1';
export function needleCardBuilder(){
 const positions=[],uv=[],rgb=[],ix=[];
 const add=(p,u,v,c)=>{const k=positions.length/3;positions.push(p.x,p.y,p.z);uv.push(u,v);rgb.push(...c.toArray());return k;};
 function append(from,direction,across,len,width,sideSag,tint,bend){
  let last=null;
  for(let i=0;i<=2;i++){
   const u=i/2,centre=from.clone().addScaledVector(direction,u*len);
   centre.y+=Math.sin(u*Math.PI)*bend-u*u*sideSag;
   const n=width*(.45+.55*Math.sin(u*Math.PI*.91));
   const a=add(centre.clone().addScaledVector(across,-n),u,0,tint);
   const hump=centre.clone();hump.y+=.21*Math.sin(u*Math.PI);
   const b=add(hump,u,.48,tint);
   const c=add(centre.clone().addScaledVector(across,n),u,1,tint.clone().multiplyScalar(.89));
   if(last)ix.push(last[0],last[1],a,last[1],b,a,last[1],last[2],b,last[2],c,b);
   last=[a,b,c];
  }
 }
 function bake(){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3))
   .setAttribute('uv',new T.Float32BufferAttribute(uv,2))
   .setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(ix);
  g.computeVertexNormals();g.computeBoundingSphere();return g;
 }
 return {append,bake};
}
