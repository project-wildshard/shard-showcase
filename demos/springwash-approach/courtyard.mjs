import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const S=T.MathUtils.smoothstep;
const R=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
export const walk=new T.CatmullRomCurve3([
 V(-12.7,0,8.34),V(-7.5,0,8.48),V(-2,0,8.43),V(2.5,0,8.26),
 V(5.4,0,8.74),V(7.27,0,10.12),V(7.26,0,11.23)
]);
export function buildYard(){
 const rng=R(140521),surf=new T.Group(),decor=new T.Group(),stone=[],wood=[],grass=[],hardware=[],hills=[];
 const color=k=>new T.Color(k);
 function tint(g,base,noise){
  if(g.index)g=g.toNonIndexed();
  g.deleteAttribute('uv');const p=g.attributes.position,c=[];
  for(let i=0;i<p.count;i++){const gl=.89+noise*(.48+Math.sin(p.getX(i)*15.4+p.getZ(i)*13.4)*.28)+.065*Math.sin(p.getY(i)*45.9-p.getX(i)*1.7);
   c.push(base.r*gl,base.g*gl,base.b*gl);}
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g;
 }
 function bevel(x,y,z,w,h,d,rot,key){
  const a=new T.BoxGeometry(w,h,d,2,2,2).toNonIndexed(),p=a.attributes.position;
  for(let i=0;i<p.count;i++){
   const xx=p.getX(i),yy=p.getY(i),zz=p.getZ(i),factor=.90+.075*Math.cos(11*xx+key+17*zz)+.045*Math.sin(14*yy+9*zz+key*.3);
   p.setXYZ(i,xx*factor,yy*(.9+.10*Math.cos(xx*7.2-zz*8+key)),zz*factor);
  }
  a.computeVertexNormals();a.rotateY(rot);a.translate(x,y,z);return a;
 }
 function stoneBlock(x,y,z,w,h,d,rot){
  const n=(rng()*4)|0;
  stone.push(tint(bevel(x,y,z,w,h,d,rot,rng()*11),color([0x7e7563,0x8f8470,0x7a7568,0x94886d][n]),.19));
 }
 function timber(x,y,z,w,h,d,rot){
  const g=bevel(x,y,z,w,h,d,rot,rng()*11);
  const p=g.attributes.position,q=new T.Color(0x655149),c=[];
  for(let i=0;i<p.count;i++){
   const a=.85+.13*Math.sin(75*p.getZ(i)+4*p.getX(i))+.12*Math.cos(52*p.getY(i)+p.getX(i)*1.3);
   c.push(q.r*a,q.g*a,q.b*a);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.deleteAttribute('uv');wood.push(g);
 }
 // One flush variable-width gravel patch, fading at the turn into the original wash apron.
 const geo=new T.PlaneGeometry(24.8,7.8,143,56);geo.rotateX(-Math.PI/2);geo.translate(-2.35,.012,9.97);
 const p=geo.attributes.position,info=[];
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i);let d=999;
  for(let j=0;j<=116;j++){const t=walk.getPointAt(j/116);d=Math.min(d,Math.hypot(x-t.x,z-t.z));}
  const end=1-S(z,9.85,11.85),side=(1-S(d,.61,1.35))*end*S(z,6.12,6.55),yard=(1-S(Math.hypot((x+4.2)/4.4,(z-11.38)/2.4),.60,1))*S(z,9.4,10.5)*.82;
  info.push(Math.max(side,yard));
 }
 geo.setAttribute('yardBlend',new T.Float32BufferAttribute(info,1));
 const material=new T.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
 material.customProgramCacheKey=()=> 'springwash foot surface 1';
 material.onBeforeCompile=sh=>{
  sh.vertexShader='attribute float yardBlend;varying float vYardBlend;varying vec3 footP;\n'+sh.vertexShader;
  sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvYardBlend=yardBlend;footP=position;');
  sh.fragmentShader='varying float vYardBlend;varying vec3 footP;\n'+sh.fragmentShader;
  sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 f=footP.xz;
   float pieces=fract(sin(dot(floor(f*37.),vec2(38.121,27.619)))*2784.225);
   float worn=.5+.5*sin(f.x*.66+sin(f.y*1.4));
   float muddle=.5+.5*sin(f.x*3.3+f.y*1.8)*cos(f.y*5.3-f.x*1.2);
   vec3 damp=vec3(.087,.080,.065);
   vec3 dry=vec3(.238,.194,.126);
   float gravel=(1.-smoothstep(.05,.34,pieces))*muddle;
   float seam=sin(f.x*1.17+f.y*.29);
   diffuseColor.rgb*=mix(damp,dry,worn*.43+muddle*.31+pieces*.21)*(1.-gravel*.12+.06*seam);
   diffuseColor.a*=vYardBlend;
   if(diffuseColor.a<.012)discard;`);
 };
 const path=new T.Mesh(geo,material);path.receiveShadow=true;surf.add(path);
 // Broken course-side curb, deliberately separated from the mounted lane.
 for(let j=0;j<40;j++){
  const x=-12.65+j*.425,z=6.82+.072*Math.sin(x*.69);
  if(x>-.8&&x<.85||x>3.93&&x<5.04||j%13===7)continue;
  stoneBlock(x,.05+rng()*.012,z,.34+rng()*.081,.11,.34,(rng()-.5)*.19);
 }
 // Dry-stacked limestone around a widened waiting recess, a working seat and two hitch rails.
 for(let j=0;j<21;j++){
  const x=-9+j*.408,z=12.89+.18*Math.sin((x+8)*.50);
  if(x>-2.62&&x<-1.68)continue;
  for(let k=0;k<2;k++)stoneBlock(x+(k%2?.14:0),.11+k*.178,z,.36+rng()*.10,.202,.45,(rng()-.5)*.18);
  if(j%6===0)stoneBlock(x,.423,z,.55,.095,.52,.025);
 }
 for(const x of [-6.87,-5.35]){
  stoneBlock(x,.15,12.21,.39,.30,.44,.022);
  stoneBlock(x,.33,12.21,.24,.19,.36,-.018);
 }
 timber(-6.09,.47,12.21,2.16,.125,.43,0);
 for(const x of [-8.64,-7.24]){
  timber(x,.55,11.69,.122,1.12,.13,.06);
  stoneBlock(x,.073,11.69,.28,.16,.25,.04);
 }
 timber(-7.95,.89,11.69,1.54,.11,.097,0);
 // A galvanized wash pail with an open mouth, rolled rim and iron bail.
 const bx=-6.58,bz=12.10,bh=.478;
 const section=[[.116,0],[.128,.007],[.154,.194],[.153,.209],[.145,.215],[.137,.213],[.136,.200],[.111,.025],[0,.025]];
 const bucket=new T.LatheGeometry(section.map(([x,y])=>new T.Vector2(x,y)),22);
 bucket.translate(bx,bh,bz);hardware.push(tint(bucket,color(0x766f59),.26));
 const curve=new T.CatmullRomCurve3(Array.from({length:13},(_,i)=>{
  const a=Math.PI*i/12;return V(bx+.158*Math.cos(a),bh+.152+.161*Math.sin(a),bz+.028*Math.sin(a));
 }));
 hardware.push(tint(new T.TubeGeometry(curve,14,.009,5,false),color(0x403d33),.13));
 timber(-5.79,.558,12.14,.24,.052,.105,.24);
 // Two low meadow profiles live beyond the wash yard. They are background
 // framing only, not new playable terrain, and cannot intersect protected lane.
 for(const [cx,cz,w,d,angle,peak] of [[32,36,101,22,-.12,3.8],[64,62,182,37,-.14,7.2]]){
  const g=new T.PlaneGeometry(w,d,Math.ceil(w/2.2),Math.ceil(d/2.0));g.rotateX(-Math.PI/2);
  const a=g.attributes.position,colors=[];
  for(let j=0;j<a.count;j++){
   const u=a.getX(j),v=a.getZ(j),x=u*Math.cos(angle)-v*Math.sin(angle)+cx,z=u*Math.sin(angle)+v*Math.cos(angle)+cz;
   const safe=S(z,21,29),taper=S(w*.5-Math.abs(u),0,17)*S(d*.5-Math.abs(v),0,9)*safe;
   const ridge=peak*(.69+.18*Math.sin(u*.11)+.075*Math.cos(u*.23+v*.19)+.11*Math.sin(u*.041-1));
   a.setXYZ(j,x,Math.max(taper*ridge-.13,-.13),z);
   const c=color(peak>5?0x7c8571:0x717d59).lerp(color(0x969571),.36+.31*Math.sin(u*.21+v*.33));
   colors.push(c.r,c.g,c.b);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.deleteAttribute('uv');g.computeVertexNormals();hills.push(g);
 }
 const silhouette=new T.Mesh(mergeGeometries(hills),new T.MeshStandardMaterial({vertexColors:true,roughness:1}));
 surf.add(silhouette);
 // Low tuft islands never encroach the sampled passage or board read zone.
 for(let j=0;j<325;j++){
  const x=-13+rng()*23.4,z=12.63+rng()*3.27;
  if(x>3.05&&x<11.2||x>-2.3&&x<1.73)continue;
  if(rng()>.38+.30*Math.cos(x*.66+z*1.29))continue;
  const height=.15+rng()*.36;
  for(let k=0;k<7;k++){
   const theta=rng()*6.28,w=.027+rng()*.024,tall=height*(.41+rng()*.57),dx=Math.cos(theta),dz=Math.sin(theta),s=rng()*.12;
   const pp=[x+dx*s-dz*w,.004,z+dz*s+dx*w,x+dx*s+dz*w,.004,z+dz*s-dx*w,x+dx*(s+tall*.48),tall,z+dz*(s+tall*.48)];
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pp,3));g.computeVertexNormals();
   grass.push(tint(g,color([0x65724a,0x767b43,0x505c39,0x746a48][k%4]),.13));
  }
 }
 for(const [g,r,ss] of [[stone,.94,T.FrontSide],[wood,.83,T.FrontSide],[grass,.94,T.DoubleSide],[hardware,.76,T.FrontSide]]){
  const m=new T.Mesh(mergeGeometries(g),new T.MeshStandardMaterial({vertexColors:true,roughness:r,side:ss}));
  m.receiveShadow=true;m.castShadow=g===stone||g===wood;decor.add(m);
 }
 return {surf,decor};
}
