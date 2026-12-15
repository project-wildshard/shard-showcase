import {tarnWoodlandForTile,tarnWoodlandSeparates} from './morrowpine-tarn-woodland.mjs';
import {morrowTarnPlantGround} from './morrowpine-headwater-field.mjs';
import {makeMorrowSpruceSilhouettes,MORROW_TREE_VARIANTS} from './morrowpine-spruce-silhouette.mjs';
import {bakeMorrowBark} from './morrowpine-aged-bark.mjs';
import {makeMorrowSpruceRGBA} from './morrowpine-spruce-needles.mjs';
import {walkCanopyForTile,walkCanopySeparates} from './morrowpine-walk-canopy-field.mjs';
import {headwaterTrailLocal} from './morrowpine-headwater-trail-field.mjs';
import {fallbankLocal} from './morrowpine-fallbank-field.mjs';
import {morrowCascadeLocal} from './morrowpine-cascade-field.mjs';
import {morrowSpanLocal,morrowSpanLength} from './morrowpine-ropebridge-field.mjs';
import * as T from 'three';
import {TILE,hash,noise,SEED,renderedHeight,NEAR,WATER} from './world.mjs';
import {morrowZone,morrowLocal,morrowChannel,morrowWetRadius,morrowTrail} from './morrowpine-basin-field.mjs';
const R=(a,b,k)=>hash(a,b,SEED+84181+k);
const bark=['#5e4b3d','#77634d','#4d473d','#8c7254'].map(c=>new T.Color(c));
const bakedTint=new T.Color('#ecddc7'),mossTint=new T.Color('#87bf80');
const needle=['#233e30','#345946','#48765a','#7a925b','#426c50'].map(c=>new T.Color(c));
let trunkMat;
function barkMaterial(){
 if(trunkMat)return trunkMat;
 const {size,color,depth}=bakeMorrowBark();
 function texture(bytes){
  const m=new T.DataTexture(bytes,size,size,T.RGBAFormat);
  m.wrapS=T.RepeatWrapping;m.wrapT=T.RepeatWrapping;m.generateMipmaps=true;m.minFilter=T.LinearMipmapLinearFilter;m.magFilter=T.LinearFilter;m.needsUpdate=true;
  return m;
 }
 const map=texture(color);map.colorSpace=T.SRGBColorSpace;
 trunkMat=new T.MeshStandardMaterial({vertexColors:true,map,bumpMap:texture(depth),bumpScale:.072,roughness:.96});
 return trunkMat;
}
const needleMeshMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide});
let alpha;
function needlesTexture(){
 if(alpha)return alpha;
 const {size,pixels}=makeMorrowSpruceRGBA();
 alpha=new T.DataTexture(pixels,size,size,T.RGBAFormat);
 alpha.colorSpace=T.SRGBColorSpace;alpha.generateMipmaps=true;alpha.minFilter=T.LinearMipmapLinearFilter;alpha.magFilter=T.LinearFilter;alpha.needsUpdate=true;
 return alpha;
}
let leaves;
const forestWind={value:0};
export const setMorrowCanopyWind=t=>{forestWind.value=t;};
const foliage=()=>{
 if(leaves)return leaves;
 leaves=new T.MeshStandardMaterial({map:needlesTexture(),vertexColors:true,roughness:.91,alphaTest:.39,alphaToCoverage:true,side:T.DoubleSide});
 leaves.onBeforeCompile=sh=>{
  sh.uniforms.morrowNeedleWind=forestWind;
  sh.vertexShader='uniform float morrowNeedleWind;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec2 stage=vec2(.028*position.x+.031*position.z,.021*position.z-.033*position.x);
   float gust=.069*sin(morrowNeedleWind*2.4+stage.x+position.y*.12)+.086*sin(morrowNeedleWind*1.08+stage.y);
   float needles=clamp(uv.y,.0,1.0);
   transformed.x+=gust*needles;
   transformed.z+=.62*gust*needles;
   transformed.y+=.34*gust*needles;
  `);
 };
 return leaves;
};
const radial=(x,y,z)=>new T.Vector3(x,y,z);
let farMaterial;
function treeLineMaterial(){
 if(farMaterial)return farMaterial;
 const {width,height,pixels}=makeMorrowSpruceSilhouettes();
 const map=new T.DataTexture(pixels,width,height,T.RGBAFormat);
 map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=true;map.minFilter=T.LinearMipmapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true;
 farMaterial=new T.MeshStandardMaterial({map,vertexColors:true,alphaTest:.28,roughness:.98,side:T.DoubleSide});
 return farMaterial;
}
function candidateStems(cx,cz,cell){
 const X=cx*TILE,Z=cz*TILE,items=[];
 for(let j=0;j<cell;j++)for(let i=0;i<cell;i++){
  const a=cx*cell+i,b=cz*cell+j,x=X+(i+.15+.70*R(a,b,1))*TILE/cell,z=Z+(j+.14+.72*R(a,b,2))*TILE/cell;
  if(walkCanopySeparates(x,z)&&tarnWoodlandSeparates(x,z))items.push({a,b,x,z,age:R(a,b,4),seed:(a*769+b*137)|0,staged:false});
 }
 for(const t of [...walkCanopyForTile(cx,cz,TILE),...tarnWoodlandForTile(cx,cz,TILE)])items.push({...t,a:t.seed,b:t.stand,staged:true});
 return items;
}
function growTreeLine(cx,cz,ground){
 const X=cx*TILE,Z=cz*TILE,N=6,P=[],UV=[],C=[],F=[];
 let adults=0,young=0,stagedStems=0;
 for(const {a,b,x,z,age,staged} of candidateStems(cx,cz,N)){
  const q=morrowLocal(x,z),edge=Math.abs(q.v-morrowChannel(q.s))-morrowWetRadius(q.s),h0=ground(x,z),
   rough=Math.hypot(h0-ground(x+3,z),h0-ground(x,z+3))/3;
  if(!morrowTarnPlantGround(x,z,h0)||edge<9||h0<WATER+1.4||h0>249||rough>.72||Math.abs(q.v-morrowTrail(q.s))<8.9||
    (!staged&&R(a,b,8)<.61-noise(q.s*.00343+16,q.v*.00388-43,SEED+84181)*.56))continue;
  if(staged)stagedStems++;
  const h=14.6+33.5*age**1.62,w=h*(.236+.048*R(a,b,19)),color=new T.Color('#ccd0ba').multiplyScalar(.89+.24*R(a,b,12));
  const type=Math.min(MORROW_TREE_VARIANTS-1,Math.floor(R(a,b,32)*MORROW_TREE_VARIANTS));
  const min=(type+.014)/MORROW_TREE_VARIANTS,max=(type+.986)/MORROW_TREE_VARIANTS;
  for(let i=0;i<2;i++){
   const f=R(a,b,13)*6.28+i*Math.PI/2,u=Math.cos(f)*w,v=Math.sin(f)*w,k=P.length/3;
   P.push(x-X-u,h0-.26,z-Z-v,x-X+u,h0-.26,z-Z+v,x-X-u,h0+h,z-Z-v,x-X+u,h0+h,z-Z+v);
   UV.push(min,0,max,0,min,1,max,1);for(let k=0;k<4;k++)C.push(...color.toArray());F.push(k,k+1,k+2,k+2,k+1,k+3);
  }
  if(age>.42)adults++;else young++;
 }
 if(!P.length)return null;
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('uv',new T.Float32BufferAttribute(UV,2)).setIndex(F);
 geo.computeVertexNormals();const mesh=new T.Mesh(geo,treeLineMaterial()),root=new T.Group();root.add(mesh);
 return {root,stems:[],adults,young,sprays:0,compact:0,stagedStems,sculptedSprays:0,dispose(){geo.dispose();}};
}
export function growMorrowCanopy(cx,cz,n=NEAR,lod=0,sample=null){
 const X=cx*TILE,Z=cz*TILE;
 if(morrowZone(X+TILE*.5,Z+TILE*.5)<.46)return null;
 const ground=sample??((x,z)=>renderedHeight(cx,cz,x,z,n));
 if(lod>=3)return growTreeLine(cx,cz,ground);
 const A=[],D=[],J=[],TUV=[],B=[],E=[],UV=[],K=[],L=[],G=[],H=[],stems=[];
 const tarnDark=new T.Color('#253e3b'),tarnLight=new T.Color('#526951');
 let adults=0,young=0,sprays=0,stagedStems=0,sculptedSprays=0,tarnCrowns=0;
 const cell=lod>2?4:6;
 function twig(p,q,r,h,id,mossY=null){
  const a=new T.Vector3().subVectors(q,p).normalize(),up=Math.abs(a.y)>.93?radial(1,0,0):radial(0,1,0);
  const u=new T.Vector3().crossVectors(a,up).normalize(),w=new T.Vector3().crossVectors(a,u),M=lod>2?5:7,k0=A.length/3;
  for(let row=0;row<2;row++)for(let j=0;j<=M;j++){
   const theta=j/M*Math.PI*2,tint=bark[(id+j)%bark.length].clone().multiplyScalar(.84+.22*R(id,j+row,71));
   const t=row?q:p,rx=(row?h:r)*(.90+.15*R(id,j%M,81));
   const v=t.clone().addScaledVector(u,Math.cos(theta)*rx).addScaledVector(w,Math.sin(theta)*rx);
   const contact=mossY===null?0:(1-T.MathUtils.smoothstep(v.y-mossY,.22,2.3))*(.39+.48*R(id,j%M,72));
   tint.lerp(bakedTint,.73).lerp(mossTint,contact);
   A.push(v.x,v.y,v.z);D.push(...tint.toArray());TUV.push(j/M,t.y*.46+t.z*.00058);
   if(row&&j){const a=k0+M+1+j,b=a-1;J.push(b-M-1,a-M-1,b,b,a-M-1,a);}
  }
 }
 function card(p,q,w,twist,tint){
  const axis=new T.Vector3().subVectors(q,p).normalize();
  const base=Math.abs(axis.y)>.92?radial(1,0,0):radial(0,1,0);
  const horizontal=new T.Vector3().crossVectors(axis,base).normalize();
  const drape=new T.Vector3().crossVectors(horizontal,axis).normalize();
  const bend=.89+.918*Math.sin(twist*.817);
  const d=horizontal.clone().multiplyScalar(Math.cos(bend)).addScaledVector(drape,Math.sin(bend)).normalize();
  const n=B.length/3,u=p.clone().addScaledVector(d,w*.04);
  const mid=p.clone().lerp(q,.52).addScaledVector(d,w*.09),wid=1.04*w;
  const c=tint.clone().multiplyScalar(.90+.16*Math.sin(twist));
  for(const [t,v,sign,h] of [[u,0,-1,w*.29],[u,0,1,w*.29],[mid,.52,-1,wid],[mid,.52,1,wid],[q,1,-1,w*.16],[q,1,1,w*.16]]){
   const p=t.clone().addScaledVector(d,h*sign);
   B.push(p.x,p.y,p.z);E.push(...c.toArray());UV.push(sign>0?1:0,v);
  }
  K.push(n,n+1,n+2,n+2,n+1,n+3,n+2,n+3,n+4,n+4,n+3,n+5);sprays++;
 }
 function solidSpray(p,q,arm,angle,tint,seed){
  const d=q.clone().sub(p).normalize(),up=radial(0,1,0),
   side=new T.Vector3().crossVectors(d,up).normalize(),lift=new T.Vector3().crossVectors(side,d).normalize();
  const contrast=tint.clone().lerp(needle[3],.13);
  for(let f=0;f<6;f++){
   const j=(f+.30)/6,hand=f%2?-1:1,
    bend=(.66+.33*R(seed,f,132))*arm*(.40-.22*j),sprig=p.clone().lerp(q,.17+.77*j);
   for(let k=0;k<5;k++){
    const u=(k+.65)/5,index=seed*13+f*5+k,n=k%2?-1:1,
      origin=sprig.clone().addScaledVector(side,hand*bend*u).addScaledVector(d,arm*.075*u),
      end=origin.clone().addScaledVector(side,hand*arm*(.09+.055*R(index,3,836)))
       .addScaledVector(d,arm*(.067+.039*R(index,5,685)))
       .addScaledVector(lift,arm*(.011+n*.075*(1-u)+.055*Math.sin(angle+u*2.1)));
    const central=origin.clone().lerp(end,.58),w=arm*(.019+.022*(1-u))*(.66+.53*R(index,5,894)),
      leafSide=d.clone().lerp(lift,n*.48).normalize(),z=L.length/3;
    const shades=[tint.clone().multiplyScalar(.74+.14*R(index,2,553)),contrast.clone().multiplyScalar(.77+.33*R(index,2,556)),contrast.clone().multiplyScalar(.87+.32*R(index,2,611)),tint];
    for(const [i,v] of [origin,central.clone().addScaledVector(leafSide,-w),end,central.clone().addScaledVector(leafSide,w)].entries()){
     L.push(v.x,v.y,v.z);G.push(...shades[i].toArray());
    }
    H.push(z,z+1,z+2,z,z+2,z+3);
   }
   sculptedSprays++;
  }
 }
 for(const {a,b,x,z,age,seed,staged,tarnWood} of candidateStems(cx,cz,cell)){
  const spill=morrowCascadeLocal(x,z),span=morrowSpanLocal(x,z);
  if(morrowZone(x,z)<.6||(fallbankLocal(x,z)?.offset??Infinity)<6||(headwaterTrailLocal(x,z)?.offset??Infinity)<5||spill.k>-30&&spill.k<1150&&Math.abs(spill.side)<19||span.s>-35&&span.s<morrowSpanLength+35&&Math.abs(span.v)<8.5)continue;
  const c=morrowLocal(x,z),water=Math.abs(c.v-morrowChannel(c.s))-morrowWetRadius(c.s),
   road=Math.abs(c.v-morrowTrail(c.s)),y=ground(x,z),
   slope=Math.hypot(y-ground(x+4,z),y-ground(x,z+4))/4,
   forest=noise(c.s*.00343+16,c.v*.00388-43,SEED+84181);
  if(!morrowTarnPlantGround(x,z,y)||water<7.2||road<9.4||y<=WATER+1.3||y>248||slope>.72||
   (!staged&&R(a,b,8)<.61-forest*.56+Math.max(0,slope-.43)*.54))continue;
  if(staged)stagedStems++;
  const h=14.3+33.7*age**1.61,base=.55+age*.94,
     theta=R(a,b,6)*6.28,lean=((R(a,b,11)+.20)**2)*h*.11;
  const anchor=t=>radial(x-X+Math.sin(theta)*lean*t*t,y-.34+h*t,z-Z+Math.cos(theta)*lean*t*t);
  const sections=lod>=2?5:9;
  for(let s=0;s<sections;s++){
   const u=s/sections,w=(s+1)/sections;
   twig(anchor(u),anchor(w),base*(1-u)**1.29+.034,base*(1-w)**1.29+.024,(seed+s)&1023,y);
  }
  if(tarnWood){
   // Sculpted lobes make a true soft silhouette viewed from across the tarn.
   // Each skirt is a low loose branch whorl, not a concentric cone around the trunk.
   const count=lod>1?7:10,sides=lod>1?12:17,type=R(seed,73,42),dense=.89+.55*type;
   const pigment=tarnDark.clone().lerp(tarnLight,.17+.62*R(seed,91,43));
   for(let layer=0;layer<count;layer++){
    const u=layer/(count-1),t=.23+u*.71+(R(seed,layer,52)-.5)*.039,top=anchor(Math.min(1.0,t+.195));
    const shoulder=anchor(Math.min(.985,t+.058)),rim=anchor(t-.044);
    const reach=h*(.218+.047*type)*(1-u*.96)**.75*(.78+.35*R(seed,layer,53));
    const phase=theta+2.39996*layer,start=L.length/3,arms=5+Math.round(type*3.);
    const shade=pigment.clone().multiplyScalar(.78+.22*u+.21*R(seed,layer,54));
    L.push(top.x,top.y,top.z);G.push(...shade.clone().multiplyScalar(1.19).toArray());
    for(let j=0;j<sides;j++){
     const f=j*2*Math.PI/sides,scallop=.78+.18*Math.cos(f*arms+phase)+.075*Math.cos(f*3+2*phase),
       span=reach*scallop*(.78+.32*R(seed+17*layer,j,55)),
       di=phase+f,dx=Math.sin(di),dz=Math.cos(di),flop=.09*Math.sin(f*4+phase)+.19*R(seed+layer,j,57),
       col=shade.clone().multiplyScalar(.91+.23*R(seed+71*layer,j,58));
     L.push(shoulder.x+dx*span*.48,shoulder.y+reach*flop*.28,shoulder.z+dz*span*.48);
     G.push(...col.clone().multiplyScalar(1.10).toArray());
     L.push(rim.x+dx*span*dense,rim.y-reach*flop,rim.z+dz*span*dense);G.push(...col.toArray());
    }
    for(let j=0;j<sides;j++){
     const a=start+1+2*j,b=start+1+2*((j+1)%sides);
     H.push(start,a,b,a,a+1,b,b,a+1,b+1);
    }
   }
   tarnCrowns++;
   stems.push({x,z,r:base*.87});if(age>.42)adults++;else young++;
   continue;
  }
  if(staged&&lod===0)for(let k=0;k<5;k++){
   const f=theta+k*1.2566+.24*R(seed,k,103),reach=base*(1.04+.60*R(seed,k,122)),
    xx=x+Math.cos(f)*reach,zz=z+Math.sin(f)*reach,
    jj=radial(xx-X,ground(xx,zz)+.035,zz-Z);
   const mid=anchor(.025).lerp(jj,.66);mid.y=Math.max(mid.y,ground(x+(xx-x)*.66,z+(zz-z)*.66)+base*.09);
   twig(anchor(.045),mid,base*.28,base*.126,(seed+k+77)&1023,y);
   twig(mid,jj,base*.126,.035,(seed+k+89)&1023,y);
  }
  const stand=R(a,b,309),compact=lod>=2,sculpt=staged&&lod===0,rings=compact?5:sculpt?11:stand>.67?10:8,arms=compact?3:sculpt?5:stand>.67?5:4;
  for(let k=0;k<rings;k++){
   const t=(sculpt?.112:.135)+(.77+.04*stand)*k/rings;
   const start=anchor(t);
   for(let l=0;l<arms;l++){
    const angle=theta+2.39996*(k*arms+l)+.28*(R(seed+k,l,18)-.5),si=Math.sin(angle),co=Math.cos(angle);
    const arm=h*(.152+.093*R(seed+k,l,21))*(.99-t)*(.93+.20*forest)*(.85+.23*stand)*(sculpt?1.18:1);
    const m=start.clone().add(radial(arm*.54*si,-.20*arm,arm*.54*co)),end=start.clone().add(radial(arm*si,-.26*arm+.12*arm*t,arm*co));
    if(!compact){twig(start,m,base*.20*(1-t),base*.12*(1-t),(seed+k+l)&1023);twig(m,end,base*.12*(1-t),.021,(seed+k+l+1)&1023);}
    const tint=needle[(k+l+(seed&3))%needle.length];
    if(staged&&lod===0){
     solidSpray(m,end,arm,angle,tint,seed+k*19+l);
     // Keep one narrow porous section deeper inside the branch, not a large plane at the tip.
     card(start.clone().lerp(m,.31),m.clone().lerp(end,.66),arm*.18,angle+1.06,tint);
    }else{
     card(start.clone().lerp(m,.29),end,arm*.35,angle,tint);
     card(m,end.clone().add(radial(si*arm*.22,arm*.21,co*arm*.22)),arm*.33,angle+1.38,tint);
     if(!compact){
      card(start.clone().lerp(m,.65),end.clone().add(radial(co*.26*arm,.19*arm,-si*.26*arm)),arm*.34,angle-.73,tint);
      card(m,end.clone().add(radial(-co*.25*arm,-.14*arm,si*.25*arm)),arm*.30,angle+3.02,tint);
     }
    }
   }
  }
  card(anchor(.83),anchor(1.025),h*.055,theta,needle[1]);card(anchor(.83),anchor(1.02),h*.049,theta+1.6,needle[3]);
  stems.push({x,z,r:base*.87});
  if(age>.42)adults++;else young++;
 }
 if(!stems.length)return null;
 function body(p,c,i,uv){const m=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(i);if(uv)m.setAttribute('uv',new T.Float32BufferAttribute(uv,2));m.computeVertexNormals();return m;}
 const trunks=new T.Mesh(body(A,D,J,TUV),barkMaterial()),canopy=new T.Mesh(body(B,E,K,UV),foliage());
 trunks.castShadow=lod<3;trunks.receiveShadow=true;canopy.castShadow=lod<2;canopy.receiveShadow=true;
 trunks.name='Morrowpine · fissured cedar and mossed roots';
 const root=new T.Group();root.name='Morrowpine · needle sprays and tapered trunks';root.add(trunks,canopy);
 const solids=H.length?new T.Mesh(body(L,G,H),needleMeshMat):null;
 if(solids){solids.name='Three-dimensional spruce needles';solids.receiveShadow=true;root.add(solids);}
 return {root,stems,adults,young,sprays,compact:lod>=2?adults+young:0,stagedStems,sculptedSprays,tarnCrowns,dispose(){trunks.geometry.dispose();canopy.geometry.dispose();solids?.geometry.dispose();}};
}
