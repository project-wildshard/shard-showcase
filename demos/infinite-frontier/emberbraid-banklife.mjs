import {makeWillowSprayRGBA} from './emberbraid-willow-cards.mjs';
import {EMBER_STATION} from './emberbraid-gauge-field.mjs';
import * as T from 'three';
import {WATER,groundAtWalk,hash} from './world.mjs';
import {EMBERBRAID,emberSeat,emberAxis,emberBranches,emberDescentAt,emberTowAt} from './emberbraid-fan-field.mjs';
const H=(a,b)=>hash(a,b,171231),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const baseY=(s,v)=>{const p=emberSeat(s,v);return groundAtWalk(p.x,p.z);};
const region=emberSeat(-310,0);
const bankWind={value:0};
let willowMap;
function willowSprayMap(){
 if(willowMap)return willowMap;
 const {width,height,pixels}=makeWillowSprayRGBA();
 willowMap=new T.DataTexture(pixels,width,height,T.RGBAFormat);
 willowMap.colorSpace=T.SRGBColorSpace;willowMap.generateMipmaps=true;willowMap.minFilter=T.LinearMipmapLinearFilter;willowMap.magFilter=T.LinearFilter;willowMap.needsUpdate=true;
 return willowMap;
}
export const setEmberBankWind=t=>{bankWind.value=t;};
export const emberBankLifeNear=(x,z)=>Math.hypot(x-region.x,z-region.z)<2260;
export function emberBraidPlants(){
 const roots=[],trees=[];
 for(let i=0;i<184;i++){
  const s=-1640+(i+.15+H(i,61)*.65)*18.9,arms=emberBranches(s);
  for(const [j,b] of arms.entries())for(const sign of [-1,1]){
   if(b.w<18||H(i*11+j,sign)<.29)continue;
   const a=b.v+sign*(b.w*1.48+1.4+27*H(i*27+j,sign)**2),h=baseY(s,a);
   if(h<WATER+.7||h>37||(emberDescentAt(s,a)?.dist??100)<10.8||(emberTowAt(s,a)?.dist??100)<4.8)continue;
   for(let k=0;k<3;k++){
    const u=s+(H(i+k,21+j)-.5)*10.8,v=a+(H(i*11+k,18+j)-.5)*8.2,y=baseY(u,v);
    if(y>WATER+.6&&y<37&&(emberDescentAt(u,v)?.dist??100)>9.8&&(emberTowAt(u,v)?.dist??100)>4.4)
     roots.push({s:u,v,y,seed:i*192+j*23+k+sign,wet:y<17.2,scale:.63+1.0*H(i+k,j+71)});
   }
   if(i%5===1&&trees.length<70&&H(i,j*17+sign)<.59&&h>12.6){
    const v=a+sign*(5.6+8.5*H(i,j)),dy=baseY(s,v);
    if(dy>12.6&&dy<29&&(emberDescentAt(s,v)?.dist??100)>16.6&&(emberTowAt(s,v)?.dist??100)>7.1)
     trees.push({s,v,y:dy,seed:i*291+j*23+sign,scale:.70+.66*H(i*5+j,sign)});
   }
  }
 }
 // A deliberately shaped station at Reed Gate: gaps frame the channel
 // rather than roots growing through the path.
 for(let j=0;j<31;j++){
  const s=-1037+(H(j,23)-.49)*98,v=emberAxis(s)+91+(H(j,24)-.46)*17,h=baseY(s,v);
  if(h>WATER+.6&&(emberTowAt(s,v)?.dist??Infinity)>4.4)
   roots.push({s,v,y:h,wet:true,seed:51826+j*943,scale:.77+1.12*H(j,25)});
 }
 for(const [j,[s,o]] of [[-1030,87],[-1045,101],[-1053,126],[-1022,122],[-993,91],[-1064,97]].entries()){
  const v=emberAxis(s)+o,y=baseY(s,v);
  if(y>WATER+2.8&&(emberTowAt(s,v)?.dist??Infinity)>8.2)
   trees.push({s,v,y,seed:83393+j*607,scale:.92+.33*H(j,61)});
 }
 const open=(t,r)=>{const p=emberSeat(t.s,t.v);return Math.hypot(p.x-EMBER_STATION.x,p.z-EMBER_STATION.z)>r;};
 return {roots:roots.filter(t=>open(t,4.9)),trees:trees.filter(t=>open(t,7.4))};
}
const blend=(a,b,u)=>a.clone().lerp(b,u),c=s=>new T.Color(s);
const shade={green:c('#4e6646'),olive:c('#77734a'),sun:c('#a49a5d'),brown:c('#5b4536'),damp:c('#81715a'),down:c('#776942'),light:c('#bca66b')};
export function buildEmberBraidBankLife(){
 const fields=emberBraidPlants(),root=new T.Group(),rows=[],up=V(0,1),o=new T.Object3D();
 root.position.set(EMBERBRAID.x,0,EMBERBRAID.z);root.rotation.y=EMBERBRAID.yaw;root.name='Emberbraid · reed fans and willow benches';
 function sheetGeo(p,colors,f){const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(f);g.computeVertexNormals();g.computeBoundingSphere();return g;}
 function reedGeo(){
  const p=[],col=[],f=[];
  for(let j=0;j<17;j++){
   const a=j*2.39996,hh=.57+2.1*H(j,4)**1.9,th=.022+.097*H(j,9);
   const u=Math.sin(a),v=Math.cos(a),r=.48+.91*H(j,16),k0=p.length/3;
   for(let i=0;i<=6;i++){
    const s=i/6,t=s**1.46,rise=hh*Math.sin(s*1.91)*.986,w=th*(1-s*.94);
    const tone=blend(shade.green,shade.light,s*.65+.21*H(j,3)).multiplyScalar(.80+.31*H(j+i,32));
    p.push(r*u*t-w*v,rise,r*v*t+w*u,r*u*t+w*v,rise,r*v*t-w*u);col.push(...tone.toArray(),...tone.toArray());
    if(i){const k=k0+i*2;f.push(k-2,k-1,k,k,k-1,k+1);}
   }
  }
  return sheetGeo(p,col,f);
 }
 const reed=reedGeo(),mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide}),clumps=new T.InstancedMesh(reed,mat,fields.roots.length);
 mat.onBeforeCompile=shader=>{
  shader.uniforms.emberWind=bankWind;
  shader.vertexShader='uniform float emberWind;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   #ifdef USE_INSTANCING
   vec2 seed=instanceMatrix[3].xz;
   float w=(.095*sin(emberWind*1.63+seed.x*.041+seed.y*.083)+.064*sin(emberWind*2.47-seed.x*.063))*smoothstep(.05,2.1,position.y);
   transformed.x+=w;
   transformed.z+=.65*w;
   #else
   float w=.075*sin(emberWind*1.12+position.z*.21+position.x*.10);
   transformed.x+=w;
   transformed.z+=.61*w;
   #endif
  `);
 };
 mat.customProgramCacheKey=()=> 'emberbraid-local-reed-and-willow-wind';

 for(let i=0;i<fields.roots.length;i++){
  const a=fields.roots[i];o.position.set(a.s,a.y-.044,a.v);o.rotation.set(0,H(a.seed,7)*6.28,0);
  o.scale.set(a.scale,a.scale*(a.wet?1.38:.86),a.scale);o.updateMatrix();clumps.setMatrixAt(i,o.matrix);
  clumps.setColorAt(i,a.wet?c('#e4ebc6'):c('#e0c5a2'));
 }
 clumps.computeBoundingSphere();clumps.receiveShadow=true;root.add(clumps);
 const P=[],COL=[],UV=[],F=[];
 const wood=new T.CylinderGeometry(.52,.63,1,7);
 const woodMat=new T.MeshStandardMaterial({roughness:.96});
 const tube=(a,b,d,tint)=>{
  const v=b.clone().sub(a);rows.push([a.clone().lerp(b,.5),V(d,v.length(),d),new T.Quaternion().setFromUnitVectors(up,v.normalize()),tint]);
 };
 for(const tree of fields.trees){
  const {s,v,y,seed,scale}=tree,point=(a,b,c)=>V(s+a*scale,y+b*scale,v+c*scale);
  const bent=H(seed,21)-.5,b0=point(0,-.31,0),b1=point(1.04*bent,2.7,.31),crown=point(2.15*bent,4.65,1.18);
  tube(b0,b1,.48*scale,shade.brown);tube(b1,crown,.34*scale,shade.damp);
  for(let j=0;j<7;j++){
   const f=j*2.39996+H(seed,3)*2.41,dx=Math.sin(f),dz=Math.cos(f),a=2.5+1.8*H(seed,j);
   const ty=2.9+2.12*H(seed,j+72),p=b1.clone().lerp(crown,H(seed,j+39)*.78);
   const tip=point(dx*a+bent,ty+.79,dz*a),mid=p.clone().lerp(tip,.62);mid.y+=.81*scale;
   tube(p,mid,.15*scale,shade.damp);tube(mid,tip,.10*scale,shade.damp);
   for(let edge=0;edge<7;edge++)for(let f0=0;f0<5;f0++){
    const s0=(edge+H(seed+j,f0))*.126;
    const x0=mid.clone().lerp(tip,.21+s0*.68),rad=1.49*scale*(.84+.33*H(seed+j,edge*19+f0));
    const theta=f+6.283*H(seed+j*8,edge+f0*5),ex=Math.sin(theta),ez=Math.cos(theta);
    x0.x+=ex*rad*s0;x0.z+=ez*rad*s0;x0.y+=rad*.43*(1-s0);
    const start=P.length/3,k=H(seed,edge*13+f0),w=rad*.29*(.71+k*.80),dy=rad*(.51+k*.62);
    const col=blend(shade.green,shade.sun,.34+k*.43).multiplyScalar(.73+.25*H(seed+edge,j+f0));
    P.push(...x0.toArray(),x0.x+w*ez,x0.y-dy*.48,x0.z-w*ex,x0.x+.40*rad*ex,x0.y-dy,x0.z+.40*rad*ez,
      x0.x-w*ez,x0.y-dy*.44,x0.z+w*ex);
    COL.push(...col.clone().multiplyScalar(1.16).toArray(),...col.toArray(),...col.clone().multiplyScalar(.86).toArray(),...col.toArray());
    UV.push(.5,0,1,.46,.5,1,0,.46);
    F.push(start,start+1,start+2,start,start+2,start+3);
   }
  }
 }
 const crown=sheetGeo(P,COL,F).setAttribute('uv',new T.Float32BufferAttribute(UV,2));
 const willowMat=new T.MeshStandardMaterial({map:willowSprayMap(),vertexColors:true,roughness:.92,alphaTest:.30,side:T.DoubleSide,alphaToCoverage:true});
 willowMat.onBeforeCompile=mat.onBeforeCompile;willowMat.customProgramCacheKey=()=> 'emberbraid-discrete-willow-lancets-v1';
 const leaves=new T.Mesh(crown,willowMat);leaves.receiveShadow=true;root.add(leaves);
 const trunks=new T.InstancedMesh(wood,woodMat,rows.length);
 for(let i=0;i<rows.length;i++){
  const [p,s,q,k]=rows[i];o.position.copy(p);o.scale.copy(s);o.quaternion.copy(q);o.updateMatrix();trunks.setMatrixAt(i,o.matrix);trunks.setColorAt(i,k);
 }
 trunks.computeBoundingSphere();trunks.castShadow=trunks.receiveShadow=true;root.add(trunks);
 return {root,clear(state,x,z){
  if(!emberBankLifeNear(x,z))return true;
  return fields.trees.every(t=>{const a=emberSeat(t.s,t.v);return Math.hypot(x-a.x,z-a.z)>.24*t.scale;});
 },receipt:{reedFans:fields.roots.length,willows:fields.trees.length,leafSheets:F.length/6,individualLeafMask:true,draws:3},dispose(){
  clumps.dispose();trunks.dispose();reed.dispose();wood.dispose();crown.dispose();mat.dispose();willowMat.dispose();woodMat.dispose();
 }};
}
