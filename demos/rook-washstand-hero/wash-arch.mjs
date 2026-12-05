import * as T from 'three';
import {tagAshlar,quarryMaterial} from './quarried-stone.mjs';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const washOpening={x:-2.49,left:-3.352,right:-1.628,base:.72,top:2.61};
const sideMat=new T.MeshStandardMaterial({name:'Older split ashlar spandrel',roughness:.92,vertexColors:true});
const cutMat=new T.MeshStandardMaterial({name:'Hand-dressed gray sandstone',roughness:.88,vertexColors:true});
const coreMat=new T.MeshStandardMaterial({name:'Porous shaded lime mortar',roughness:.96,vertexColors:true});
const ironMat=new T.MeshStandardMaterial({name:'Blue-black water service iron',color:'#484a43',roughness:.71,metalness:.36});
const blue=new T.MeshStandardMaterial({name:'Mineral sweep marks on damp sandstone',color:'#a0aeaa',roughness:.88,vertexColors:true});
const rnd=n=>{const x=Math.sin(n*134.512+1.)*42651.316;return x-Math.floor(x)};
const noise=`
varying vec3 vStone;
float grainHash(vec3 p){
 p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
}
float grainAt(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec4 z=vec4(grainHash(i),grainHash(i+vec3(1,0,0)),grainHash(i+vec3(0,1,0)),grainHash(i+vec3(1,1,0)));
 vec4 w=vec4(grainHash(i+vec3(0,0,1)),grainHash(i+vec3(1,0,1)),grainHash(i+vec3(0,1,1)),grainHash(i+vec3(1,1,1)));
 vec4 h=mix(z,w,f.z);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);
}
vec3 reliefStone(vec3 p,vec3 n,float h){
 vec3 x=dFdx(p),y=dFdy(p),a=cross(y,n),b=cross(n,x);
 float d=dot(x,a);return normalize(abs(d)*n-sign(d)*(dFdx(h)*a+dFdy(h)*b));
}
`;
for(const [material,key] of [[cutMat,'quoin'],[coreMat,'mortar'],[blue,'water-seat'],[sideMat,'split-ashlar']]){
 material.customProgramCacheKey=()=>`wash-arch-${key}:1`;
 material.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 vStone;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vStone=position;');
  s.fragmentShader=noise+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=vStone;
   float bed=grainAt(p*vec3(5.7,54.,9.3)),dirt=grainAt(p*vec3(8.,9.2,12.));
   float grit=grainAt(p*92.),micro=grainAt(p*185.);
   float tool=grainAt(vec3((p.x+.35*p.y)*101.,(p.y-.05*p.x)*67.,p.z*18.));
   float damp=exp(-pow(p.x/.24,2.))*(1.-smoothstep(.73,1.69,p.y))*smoothstep(.15,.73,-p.z);
   vec3 weathered=mix(vec3(.72,.78,.83),vec3(1.18,1.06,.86),bed);
   diffuseColor.rgb*=weathered*(.73+.21*grit+.15*dirt+.07*micro)*(1.-.25*damp)*(.91+.19*tool);
   float h=((bed-.5)*.0035+(grit-.5)*.0012+(micro-.5)*.0007+(tool-.5)*.0012)*(1.-smoothstep(.002,.018,max(length(dFdx(p)),length(dFdy(p)))));
  `).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=reliefStone(-vViewPosition,normal,h);');
 };
}

function section(poly,depth,z=.03,bevel=.018){
 const s=new T.Shape();
 poly.forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x,y));s.closePath();
 return new T.ExtrudeGeometry(s,{depth,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,curveSegments:5,steps:1}).translate(0,0,z);
}
function stoneBox(cx,cy,w,h,d,z,seed){
 const l=cx-w/2,r=cx+w/2,b=cy-h/2,t=cy+h/2;
 const a=.025+.041*rnd(seed+37),e=.019+.035*rnd(seed+12);
 return section([[l+a,b],[r-e,b+.007*rnd(seed)],[r,b+e],[r-.009,t-a],[r-e,t],[l+a,t-.009],[l,t-e],[l+.008,b+e]],d,z,.014+.008*rnd(seed+38));
}
function segment(a,b,inWidth,inHeight,outerWidth,outerHeight,spring,depth,z,seed){
 const p=(r,h,t)=>[r*Math.cos(t),spring+h*Math.sin(t)];
 const points=[];
 for(let i=0;i<=3;i++)points.push(p(outerWidth,outerHeight,T.MathUtils.lerp(a,b,i/3)));
 for(let i=3;i>=0;i--)points.push(p(inWidth,inHeight,T.MathUtils.lerp(a,b,i/3)));
 return section(points,depth,z,.012+.008*rnd(seed+17));
}
export function buildWashArch(quarried=false){
 const groups=new Map(),counts={dressed:0,layers:0};
 const root=new T.Group();
 root.name='Rook washstand — recessed draw-water niche';
 root.position.x=washOpening.x;
 function add(g,m,k=0){
  const a=g.attributes.position,rgb=[];
  const value=.82+.18*rnd(k+1),sep=rnd(k+33)-.5;
  const color=m===cutMat?new T.Color('#78776f'):m===sideMat?new T.Color('#635e54'):m===blue?new T.Color('#777c75'):new T.Color('#34302a');
  for(let i=0;i<a.count;i++){
   const v=value+.06*Math.sin(a.getX(i)*13.2+a.getY(i)*6.1+a.getZ(i)*9.7+k);
   rgb.push(color.r*v,color.g*v*(1.+sep*.08),color.b*v*(1.+sep*.19));
  }
  if(!g.hasAttribute('uv'))g.setAttribute('uv',new T.BufferAttribute(new Float32Array(a.count*2),2));
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  if(quarried&&m!==coreMat)tagAshlar(g,k,m===blue?2:m===sideMat?1:0);
  if(!groups.has(m))groups.set(m,[]);
  groups.get(m).push(g);
 }
 // Structural voussoirs hold a negative opening, with visible return depth.
 // The rear seat is closed, so the niche cannot read as a playable doorway.
 const spring=1.77,iw=.604,ih=.625,ow=.843,oh=.845;
 for(let n=0;n<11;n++){
  const q=Math.PI/11;
  add(segment(q*n+.015+.005*rnd(n),q*(n+1)-.017,iw,ih,ow+.018*(rnd(n+4)-.5),oh+.011*(rnd(n+6)-.5),spring,.413+.031*rnd(n+5),-.167,n),cutMat,n);counts.dressed++;
 }
 for(const s of [-1,1]){
  const x=s*.710;
  for(let j=0;j<4;j++){
   const y=.851+j*.263;
   add(stoneBox(x,y,.252+.022*rnd(j+10),.243,.49,-.182,j+9),cutMat,j+s*11);counts.dressed++;
  }
  add(stoneBox(s*.610,1.183,.11,1.16,.54,-.705,81+s),coreMat,81+s);
  add(stoneBox(s*.716,1.747,.299,.094,.56,-.205,82+s),cutMat,82+s);
 }
 // Tie in to the wall plane without flashing a rectangular cut across the arch.
 add(stoneBox(0,2.721,1.748,.184,.24,-.10,123),coreMat,128);
 for(const s of [-1,1]){
  const poly=[[s*.43,2.49],[s*.68,2.22],[s*.83,1.98],[s*.879,1.98],[s*.879,2.673],[0,2.673]];
  add(section(poly,.22,-.107,.0045),coreMat,102+s);
 }
 // Irregular connector blocks under the awning tie into the main stone footing,
 // instead of leaving the new arch sitting on top of orange timber.
 for(const [j,y] of [.69,.95,1.22,1.49,1.755,2.02,2.285,2.55].entries()){
  const w=.308+.16*rnd(j+44),cx=1.249-w*.5;
  add(stoneBox(cx,y,w,.222+.019*rnd(j+51),.28,-.131,j+41),sideMat,j+56);
 }
 add(stoneBox(.99,1.63,.547,2.18,.11,-.172,39),coreMat,42);
 add(stoneBox(0,.718,1.472,.127,.63,-.36,41),cutMat,44);
 for(let i=0;i<7;i++){
  const y=.87+i*.226+.011*(rnd(i+753)-.5);
  const widths=i%2?[.41,.34,.48]:[.31,.57,.35];
  let x=-.623;
  for(let j=0;j<3;j++){
   const w=widths[j];
   add(stoneBox(x+w/2,y,w-.016,.211,.078,-.819+.019*(rnd(i*17+j+8)-.5),i*17+j),i<3?blue:cutMat,i*12+j);
   x+=w;
  }
  counts.layers++;
 }
 add(stoneBox(0,1.59,1.35,1.80,.10,-.943,720),coreMat,721);
 // A shut iron clean-out and a low seat tell what the recess is for.
 const cap=new T.Mesh(new T.CylinderGeometry(.093,.107,.035,18),ironMat);
 cap.rotation.x=Math.PI/2;cap.position.set(-.22,1.129,-.709);root.add(cap);
 const rim=new T.Mesh(new T.TorusGeometry(.112,.011,6,18),ironMat);
 rim.position.copy(cap.position);rim.position.z+=.017;root.add(rim);
 for(const [m,gs] of groups){
  const g=mergeGeometries(gs);
  if(!g)throw Error('Failed to merge original wash niche geometry');
  const o=new T.Mesh(g,quarried&&m!==coreMat?quarryMaterial(m,'wash-'+m.name):m);o.name=m.name;o.receiveShadow=true;o.castShadow=true;root.add(o);
  gs.forEach(i=>i.dispose());
 }
 const bounds=new T.Box3().setFromObject(root,true);
 root.userData.washArch={...counts,bounds:[bounds.min.toArray(),bounds.max.toArray()],recessM:.85,walkable:false};
 return root;
}
