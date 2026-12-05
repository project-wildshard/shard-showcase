import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const center=.465,spring=1.52,zFront=-2.31,zBack=-2.955;
const xRadius=.421,yRadius=.414;
const seed=i=>{const u=Math.sin(i*31.741+5.7)*21413.473;return u-Math.floor(u);};
const ashGray=new T.Color('#5a504a'), ocher=new T.Color('#98705b');
function extrude(points,z,depth,bevel){
 const s=new T.Shape();
 points.forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x,y));s.closePath();
 return new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,steps:1}).translate(0,0,z);
}
function block(x,y,w,h,a,b,i){
 const q=.013+.02*seed(i+13);
 return extrude([[x-w/2+q,y-h/2],[x+w/2-q,y-h/2],[x+w/2,y-h/2+q],
 [x+w/2,y+h/2-q],[x+w/2-q,y+h/2],[x-w/2+q,y+h/2],[x-w/2,y+h/2-q],[x-w/2,y-h/2+q]],a,b-a,.009);
}
function wedge(a,b,row){
 const points=[],rim=.161+.017*seed(row+18);
 function point(t,inset){return [center+(xRadius+inset)*Math.cos(t),spring+(yRadius+inset)*Math.sin(t)];}
 for(let k=0;k<=5;k++)points.push(point(T.MathUtils.lerp(a,b,k/5),rim));
 for(let k=5;k>=0;k--)points.push(point(T.MathUtils.lerp(a,b,k/5),0));
 const z=zFront+(seed(row+3)-.5)*.023;
 return extrude(points,-2.704,z+2.704,.009);
}
function assign(g,i,brick){
 const P=g.attributes.position, rgb=[];
 for(let j=0;j<P.count;j++){
  const x=P.getX(j),y=P.getY(j),z=P.getZ(j);
  const soot=Math.exp(-Math.pow((x-center)/.39,2))*T.MathUtils.smoothstep(y,1.24,2.03);
  const color=ocher.clone().lerp(ashGray,Math.min(1,(brick?.38:.59)+.29*seed(i)+.36*soot));
  const tint=.79+.18*seed(i+7)+.065*Math.cos(x*18+y*8+z*4);
  rgb.push(color.r*tint,color.g*tint,color.b*tint);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 return g;
}
export function buildForgeVault(){
 const root=new T.Group();
 root.name='Rook refractory vault';
 const parts=[];
 for(let j=0;j<13;j++){
  const t=Math.PI/13;
  parts.push(assign(wedge(j*t+.023,(j+1)*t-.023,j),j,true));
 }
 for(const side of [-1,1]){
  for(let j=0;j<3;j++){
   const w=.162+.014*seed(j+15),x=center+side*(xRadius+w/2);
   parts.push(assign(block(x,1.225+j*.115,w,.106,-2.707,zFront+.008*seed(j+2),j),29+j+side,true));
  }
  for(let j=0;j<3;j++){
   parts.push(assign(block(center+side*.438,1.20+j*.146,.097,.135,-2.949,-2.696,j+13),39+j+side,false));
  }
 }
 for(let row=0;row<5;row++){
  const h=.144,y=1.184+row*h;
  for(let i=0;i<4;i++){
   const x=.097+i*.246+.012*(row%2);
   parts.push(assign(block(x,y,.232,.130,zBack-.047,zBack,i+row),50+i+row*4,false));
  }
 }
 parts.push(assign(block(center,1.145,1.134,.102,-2.995,-2.287,61),61,true));
 const g=mergeGeometries(parts);parts.forEach(p=>p.dispose());
 const mat=new T.MeshStandardMaterial({name:'Kiln bricks and deep soot',vertexColors:true,roughness:.91});
 mat.customProgramCacheKey=()=> 'rook-vault:1';
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 forgeP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n forgeP=position;');
  s.fragmentShader=`varying vec3 forgeP;
  float fvNoise(vec3 q){q=fract(q*.1031); q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=forgeP;
   float ash=fvNoise(floor(p*vec3(153.,141.,183.)));
   float grit=1.-smoothstep(.002,.027,max(length(dFdx(p)),length(dFdy(p))));
   float striae=(.5+.5*sin(p.y*267.+sin(p.x*27.)*1.3))*grit;
   diffuseColor.rgb*=1.+grit*.20*(ash-.5)-.11*striae;
   float space=smoothstep(.08,.53,-p.z-2.38)*(1.-smoothstep(1.20,1.91,p.y));
   diffuseColor.rgb*=1.-.32*space;
  `);
 };
 const stones=new T.Mesh(g,mat);stones.name='Refractory arch and back chamber';stones.receiveShadow=true;root.add(stones);
 const light=new T.PointLight('#f65d29',1.39,1.19,2);
 light.position.set(.45,1.246,-2.57);root.add(light);
 const coalLow=.24,coalHot=new T.MeshStandardMaterial({name:'Vault coals',color:'#8d2915',emissive:'#f54a15',emissiveIntensity:coalLow,roughness:.84});
 const coals=[];
 for(let i=0;i<40;i++){
  const f=seed(100+i), a=2.39996*i, r=.61*Math.sqrt(f);
  coals.push(new T.DodecahedronGeometry(.014+seed(i+3)*.022).scale(1.21,.69,.87)
   .translate(center+Math.cos(a)*r*.52,1.196+.067*seed(180+i),-2.584+Math.sin(a)*r*.41));
 }
 const bed=new T.Mesh(mergeGeometries(coals),coalHot);bed.name='Visible banked coals';root.add(bed);coals.forEach(p=>p.dispose());
 const move=t=>{
  const wave=.57+.24*Math.sin(t*3.41)+.13*Math.sin(t*6.15+.7)+.06*Math.cos(t*9.08);
  light.intensity=1.02+wave*.57;
  coalHot.emissiveIntensity=coalLow+.48*wave;
 };
 move(.52);
 root.userData.move=move;
 root.userData.vault={archStones:13,chamberDepthM:zFront-zBack,openingM:[2*xRadius,yRadius+.34],lightAnimated:true};
 return root;
}
