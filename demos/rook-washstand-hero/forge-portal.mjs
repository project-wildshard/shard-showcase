import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {quarryMaterial,tagAshlar} from './quarried-stone.mjs';
const rng=i=>{const x=Math.sin(i*334.62+.18)*21973.61;return x-Math.floor(x);};
const cuts=[.124,.371,.727,1.102,1.468,1.861,2.262,2.609];
function shaped(points,z,d,e){
 const s=new T.Shape();
 for(const [i,[x,y]] of points.entries())s[i?'lineTo':'moveTo'](x,y);
 s.closePath();
 return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:e,bevelSize:e,bevelSegments:2,steps:1}).translate(0,0,z);
}
function block(x,y,w,h,z,d,k,e){
 const [L,R,B,T]=[x-w/2,x+w/2,y-h/2,y+h/2];
 const f=(i)=>.014+.019*rng(k*76+i*5.9);
 return shaped([[L+f(1),B],[R-f(2),B+.003],[R,B+f(3)],[R-.003,T-f(4)],
  [R-f(5),T],[L+f(6),T-.005],[L,T-f(7)],[L+.003,B+f(8)]],z,d,e);
}
function merge(list,m,name,{shadow=false}={}){
 const geo=mergeGeometries(list);list.forEach(g=>g.dispose());
 const mesh=new T.Mesh(geo,m);mesh.name=name;
 mesh.receiveShadow=true;mesh.castShadow=shadow;
 return mesh;
}
function oak(){
 const o=new T.MeshStandardMaterial({name:'Seasoned Rook lintel oak',color:'#635542',roughness:.88});
 o.customProgramCacheKey=()=> 'rook-portal-oak:1';
 o.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 vLintel;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vLintel=position;');
 s.fragmentShader=`varying vec3 vLintel;
 float lth(vec3 q){q=fract(q*vec3(.1031,.0983,.1173));q+=dot(q,q.yxz+33.33);return fract((q.x+q.y)*q.z);}
 float ltn(vec3 p){
  vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  vec2 a=mix(vec2(lth(i),lth(i+vec3(0,1,0))),vec2(lth(i+vec3(1,0,0)),lth(i+vec3(1,1,0))),u.x);
  vec2 b=mix(vec2(lth(i+vec3(0,0,1)),lth(i+vec3(0,1,1))),vec2(lth(i+vec3(1,0,1)),lth(i+vec3(1,1,1))),u.x);
  return mix(mix(a.x,a.y,u.y),mix(b.x,b.y,u.y),u.z);
 }
 `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec3 p=vLintel;
  float nearGrain=ltn(vec3(p.x*8.,p.y*189.,p.z*83.));
  float heel=ltn(vec3(p.x*4.,p.y*24.,p.z*12.));
  float broad=ltn(vec3(p.x*2.5,p.y*9.4,p.z*3.6));
  float vein=sin((p.y+.036*heel+.019*p.z)*166.)*.5+.5;
  float fade=1.-smoothstep(.003,.019,max(length(dFdx(p)),length(dFdy(p))));
  float oil=smoothstep(.61,.88,heel);
  diffuseColor.rgb*=mix(vec3(.58,.56,.49),vec3(1.25,1.21,1.14),broad)*(.82+.24*heel+.14*vein+.17*(nearGrain-.5)*fade);
  diffuseColor.rgb*=1.-.18*oil;
 `);
 };
 return o;
}
export function buildForgePortal(){
 const stone=new T.MeshStandardMaterial({name:'Blue-grey Rook forge jamb stone',color:'#92968c',roughness:.91});
 const iron=new T.MeshStandardMaterial({name:'Oxidized forged straps',color:'#495450',roughness:.74,metalness:.47});
 const root=new T.Group();root.name='Rook cut-stone forge portal';
 const blocks=[],listed=[];
 for(const side of [-1,1]){
  for(let j=0;j<cuts.length-1;j++){
   const h=cuts[j+1]-cuts[j],i=j+13*(side+1),w=(j===0?.39:.294)+.032*rng(i+1);
   // Keep the inward arris aligned to the original opening rather than
   // widening into the neighbouring wash niche / service arcade.
   const mid=side*(.923+w*.5+.009*rng(i+6));
   const f=.226+.02*(rng(i+40)-.5);
   const a=block(mid,cuts[j]+h*.5,w-.018,h-.019,-.284,f+.284,i,.016+.007*rng(i+37));
   tagAshlar(a,101+i,0);
   blocks.push(a);listed.push(a.boundingBox.clone());
  }
  const base=block(side*1.108,.082,.421,.114,-.27,.539,8+side,.019);
  tagAshlar(base,54+side,0);blocks.push(base);listed.push(base.boundingBox.clone());
 }
 root.add(merge(blocks,quarryMaterial(stone,'forge-portal'),'Chisel-dressed jambs'));
 const oakParts=[
  shaped([[-1.248,2.588],[-1.064,2.571],[-.49,2.581],[.03,2.588],[.61,2.581],[1.219,2.589],[1.255,2.643],[1.239,2.824],[1.185,2.86],[-.16,2.873],[-1.209,2.849],[-1.251,2.805]],-.264,.501,.023),
  block(0,2.872,2.49,.058,-.204,.421,51,.01)
 ];
 root.add(merge(oakParts,oak(),'Waned oak lintel'));
 const straps=[];
 for(const sign of [-1,1]){
  const x=sign*1.075;
  straps.push(block(x,2.721,.116,.256,.25,.018,46+sign,.006));
  for(const y of [2.633,2.761,2.814])straps.push(new T.SphereGeometry(.013,7,4).toNonIndexed().scale(1,1,.65).translate(x,y,.273));
 }
 root.add(merge(straps,iron,'Old iron lintel straps'));
 root.userData.portal={jambUnits:listed.length,openSpanM:1.82,visualOnly:true};
 return root;
}
