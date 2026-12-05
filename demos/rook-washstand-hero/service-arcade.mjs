import * as T from 'three';
import {linkedWallBands,shopLink} from './shop-link.mjs';
import {tagAshlar,quarryMaterial} from './quarried-stone.mjs';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Local Rook building coordinates. This is an interior visual cut, not a door
// into the navigation mesh. The original wash recess and forge stay to its left.
export const serviceOpening={left:1.10,right:3.36,bottom:.075,top:2.65,back:-3.54};
const C=2.23, span=.884, rise=.647, spring=1.64;
const copper=finish('Worked copper','#a87447',.68,.61), strap=finish('Scraped brass','#9b8056',.62,.49);
const rand=i=>{const x=Math.sin(i*377.41+.182)*61737.99;return x-Math.floor(x)};
const noise=`
float arHash(vec3 x){x=fract(x*.1031);x+=dot(x,x.yzx+33.33);return fract((x.x+x.y)*x.z);}
float arNoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(arHash(i),arHash(i+vec3(1,0,0)),f.x),mix(arHash(i+vec3(0,1,0)),arHash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(arHash(i+vec3(0,0,1)),arHash(i+vec3(1,0,1)),f.x),mix(arHash(i+vec3(0,1,1)),arHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`;
function finish(name,color,r,metal=0){
 const m=new T.MeshStandardMaterial({name,color,roughness:r,metalness:metal,vertexColors:true});
 if(metal)return m;
 m.customProgramCacheKey=()=>name;
 m.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 arPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n arPos=position;');
   s.fragmentShader='varying vec3 arPos;\n'+noise+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 ap=arPos;
   float fleck=arNoise(ap*${name==='Checked oak'?'vec3(9.,74.,63.)':'vec3(29.,52.,40.)'});
   float mottle=arNoise(ap*vec3(4.,7.,5.));
   float joint=smoothstep(.1,.77,1.-ap.y)*smoothstep(.47,.72,mottle);
   diffuseColor.rgb*=mix(vec3(.86,.92,.88),vec3(1.16,1.10,1.03),.57*fleck+.43*mottle)*(1.-.14*joint);
   float ah=(fleck-.5)*.0017+(mottle-.5)*.0038;
   ah*=1.-smoothstep(.007,.031,max(length(dFdx(ap)),length(dFdy(ap))));
   `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec3 ax=dFdx(-vViewPosition), ay=dFdy(-vViewPosition), arx=cross(ay,normal), ary=cross(normal,ax);
   float adet=dot(ax,arx);normal=normalize(abs(adet)*normal-sign(adet)*(dFdx(ah)*arx+dFdy(ah)*ary));
   `);
 };
 return m;
}
const lime=finish('Sluice carved sandstone','#928877',.89), ash=finish('Arcade lime mortar','#6e6658',.98),
 floor=finish('Shop flag floor','#7a7365',.92), oak=finish('Checked oak','#6e503a',.87),
 iron=finish('Blackened brackets','#585350',.56,.69), clay=finish('Workshop clay','#796046',.85);
function block(w,h,d,x,y,z,e){
 const q=Math.min(e,w*.23,h*.23),a=w/2,b=h/2;
 const pts=[[-a+q,-b], [a-q,-b],[a,-b+q],[a,b-q],[a-q,b],[-a+q,b],[-a,b-q],[-a,-b+q]];
 const s=new T.Shape(pts.map(([i,j])=>new T.Vector2(i,j)));
 return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:q*.45,bevelSize:q*.36,bevelSegments:1,steps:1}).translate(x,y,z-d/2);
}
export function buildServiceArcade(linked=false,quarried=false){
 const g=new T.Group(),mats=new Map(),{left,right,bottom,top,back}=serviceOpening;
 g.name='Rook stone service arcade';
 const add=(geo,m,k=5,variation=.1)=>{
  if(geo.index){const old=geo;geo=geo.toNonIndexed();old.dispose();}
  if(!geo.attributes.uv)geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));
  const t=.98+(rand(k)-.5)*variation, a=[];
  for(let j=0;j<geo.attributes.position.count;j++)a.push(t,t*(.99+.026*rand(k+187)),t*(.98+.03*rand(k+197)));
  geo.setAttribute('color',new T.Float32BufferAttribute(a,3));
  if(quarried&&m===lime)tagAshlar(geo,k,1);
  if(!mats.has(m))mats.set(m,[]);
  mats.get(m).push(geo);
 };
 const b=(m,x,y,z,w,h,d,k=5,e=.021)=>add(block(w,h,d,x,y,z,e),m,k,.22);
 // A real continuous slab behind the opening, plus individual battered flags.
 b(ash,C,.062,-1.61,2.23,.074,3.70,1);
 for(let z=0;z<7;z++)for(let x=0;x<4;x++){
   const k=220+z*11+x;
   b(floor,left+.283+x*.558+(rand(k)-.5)*.025,.111+(rand(k+9)-.5)*.008,.04-z*.495+(rand(k+21)-.5)*.019,.53,.049,.475,k,.040);
 }
 b(lime,C,.075,.253,2.21,.11,.23,2,.034);
 // Full-depth side and rear surfaces; dissimilar masonry width avoids the
 // repeated square-kit look. Central former shop wall is now a stone pier.
 b(ash,C,1.34,back+.045,2.22,2.51,.085,3);
 for(let row=0;row<8;row++){
   const widths=row%2?[.27,.48,.44,.52,.55]:[.52,.39,.62,.42,.31];
   let x=left;
   for(const [j,w] of widths.entries()){
     const k=300+row*13+j;
     b(lime,x+w/2,.242+row*.292+(rand(k)-.5)*.029,back+.098+(rand(k+127)-.5)*.03,w-.020,.274,.118,k,.044);
     x+=w;
   }
 }
 for(const x of [left+.029,right-.029]){
   const openingSide=linked&&x<2;
   if(openingSide){
     for(const [a,z,lo,hi] of linkedWallBands(.085,-3.485,.095,2.665))
       b(ash,x,(hi+lo)/2,(a+z)/2,.104,hi-lo,z-a,73+x,.006);
     const {near,far,sill}=shopLink;
     b(lime,1.08,sill-.028,(near+far)/2,.183,.046,near-far-.016,48,.012);
   }else b(ash,x,1.38,-1.70,.104,2.57,3.57,73+x);
   b(lime,x,1.30,-.57,.14,2.36,.51,34+x);
   for(let row=0;row<4;row++)for(let j=0;j<6;j++){
     const z0=-.35-j*.51;
     if(openingSide&&z0-.249<shopLink.near&&z0+.249>shopLink.far)continue;
     const k=(x>2?200:500)+row*8+j;
     b(lime,x, .275+row*.274,-.35-j*.51,.133,.25,.478,k,.027);
   }
 }
 b(ash,C,2.535,-1.64,2.22,.105,3.68,8);
 for(let j=0;j<6;j++){
   const z=.01-j*.55;
   b(oak,C,2.443,z,2.19,.123,.128,11+j);
 }
 // Open arch with individual keystones and real soffit depth, not a decal or
 // a boolean hole that is black from every angle. Small closed spandrels sit behind it.
 for(const side of [-1,1]){
  const x=C+side*(span+.073);
  for(const [j,[y,h]] of [[.244,.206],[.466,.216],[.692,.224],[.921,.217],[1.152,.224],[1.397,.242]].entries()){
    b(lime,x+(rand(j+side*8)-.5)*.018,y,.066,.224,h,.564,101+j+side*10,.035);
  }
  b(lime,x,1.563,.082,.266,.113,.619,83+side,.028);
 }
 for(let j=0;j<13;j++){
   const a=j*Math.PI/13+.017,end=(j+1)*Math.PI/13-.017;
   const pts=[], z=.407+rand(j+8)*.023;
   const p=(t,out)=>new T.Vector2(C+(span+out)*Math.cos(t),spring+(rise+out)*Math.sin(t));
   for(let k=0;k<=4;k++)pts.push(p(T.MathUtils.lerp(a,end,k/4),0));
   for(let k=4;k>=0;k--)pts.push(p(T.MathUtils.lerp(a,end,k/4),j===6?.274:.215+rand(j+30)*.028));
   add(new T.ExtrudeGeometry(new T.Shape(pts),{depth:.53,bevelEnabled:true,bevelThickness:.012,bevelSize:.014,bevelSegments:1,steps:1}).translate(0,0,z-.53),lime,80+j,.23);
   // Spandrels close behind the crown without coincident planes.
   const x0=C+(span+.139)*Math.cos(end),x1=C+(span+.139)*Math.cos(a);
   const lo=spring+(rise+.150)*Math.sin((a+end)/2)-.013;
   b(ash,(x0+x1)/2,(lo+top)/2,-.144,x1-x0+.025,top-lo,.28,110+j);
 }
 b(lime,C,2.617,.118,2.24,.107,.378,34);
 // Real low work fence behind the front stone, not an invitation to walk through.
 for(const x of [1.39,3.04])b(oak,x,.41,-.39,.122,.59,.116,82+x);
 b(oak,C,.682,-.39,1.72,.075,.082,91);
 for(let j=0;j<7;j++)b(iron,1.52+j*.232,.418,-.39,.022,.500,.026,j,.005);
 // A recessed full-scale repair bench and its backwall stock, rather than more
 // frontage display items. All modeled depth is visible across the camera sweep.
 for(const x of [1.64,2.92]){
   b(oak,x,.55,-2.67,.096,.81,.445,57+x);
   b(iron,x,.328,-2.55,.108,.064,.096,84+x);
 }
 for(let j=0;j<4;j++)b(oak,C,.963,-2.97+j*.149,1.62,.10,.143,90+j,.010);
 b(oak,C,.443,-2.71,1.57,.065,.354,74);
 for(const y of [1.365,1.79]){
   b(oak,C,y,-3.285,1.68,.064,.269,90+y);
   for(const x of [1.57,2.23,2.89])b(iron,x,y-.10,-3.31,.033,.172,.163,97+x,.006);
 }
 const rims=[[0,.00],[.08,.006],[.103,.086],[.104,.128],[.077,.161],[.079,.207],[.064,.210],[.055,.160]];
 for(const [i,x] of [1.64,1.922,2.594,2.841].entries()){
  const y=i<2?1.40:1.826;
  add(new T.LatheGeometry(rims.map(([a,h])=>new T.Vector2(a,h)),16).scale(1+i*.04,.92+rand(i+7)*.28,1).translate(x,y,-3.262),clay,125+i);
 }
 // Slight foreground overlap of a weighted clamp and raw boards gives scale.
 b(iron,2.63,1.05,-2.46,.22,.079,.119,111,.010);
 b(iron,2.707,1.127,-2.465,.044,.102,.127,112,.009);
 b(iron,2.56,1.114,-2.465,.038,.069,.111,113,.010);
 add(new T.CylinderGeometry(.011,.011,.142,12).rotateZ(Math.PI/2).translate(2.507,1.09,-2.465),iron,99);
 for(let j=0;j<5;j++)b(oak,1.71+j*.052,.984,-2.55+j*.04,.67-.033*j,.035,.041,129+j,.007);
 if(linked){
   // A dented wash pan is held against a low wooden repair stake. The bright
   // exposed edge and patch are separate geometry, not emissive decoration.
   const p=[[0,.018],[.091,.016],[.175,.028],[.237,.065],[.268,.143],[.274,.176],
     [.269,.184],[.256,.179],[.253,.148],[.224,.079],[.162,.046],[.083,.033],[0,.031]];
   const g=new T.LatheGeometry(p.map(([x,y])=>new T.Vector2(x,y)),40);
   const v=g.attributes.position;
   for(let i=0;i<v.count;i++){
     const x=v.getX(i),y=v.getY(i),z=v.getZ(i),a=Math.atan2(x,z);
     const dent=1-.077*Math.pow(Math.max(0,Math.cos(a+.83)),11)*T.MathUtils.smoothstep(y,.035,.16);
     v.setXYZ(i,x*dent,y+(.005*Math.sin(a*3)+.004*Math.cos(a*7))*T.MathUtils.smoothstep(y,.045,.17),z*dent);
   }
   g.computeVertexNormals();g.rotateX(.16).rotateZ(-.08).translate(2.167,1.075,-2.62);
   add(g,copper,341,.21);
   // Thin peened patch beside the bowl, with a small row of partially set pins.
   b(strap,2.51,1.025,-2.77,.164,.009,.111,88,.018);
   for(let k=0;k<4;k++)
     add(new T.CylinderGeometry(.012,.015,.014,8).translate(2.456+.036*k,1.039,-2.773),copper,k,.18);
   b(oak,2.155,1.038,-2.605,.39,.088,.25,90,.024);
   add(new T.CylinderGeometry(.015,.018,.265,12).rotateZ(1.18).rotateY(.30).translate(1.86,1.047,-2.73),oak,78,.31);
   b(iron,1.773,1.044,-2.686,.056,.049,.14,76,.012);
 }
 for(const [m,geos] of mats){
   const merged=mergeGeometries(geos),mesh=new T.Mesh(merged,quarried&&m===lime?quarryMaterial(m,'arcade-cut'):m);
   mesh.name=m.name;
   for(const q of geos)q.dispose();
   mesh.receiveShadow=true;mesh.castShadow=[lime,oak].includes(m);
   g.add(mesh);
 }
 if(linked){
   // Soft indirect spill across the open pier, not another visible lamp.
   const spill=new T.PointLight('#eeb584',.85,2.3,2);
   spill.name='Borrowed hearth bounce';
   spill.position.set(1.31,1.37,-2.07);
   g.add(spill);
 }
 g.userData.arcade={opening:serviceOpening,columns:2,archStones:13,flagstones:28,roomDepth:3.54,visualOnly:true,...(linked?{sharedPassage:shopLink,workpiece:"hand-repaired wash pan"}:{})};
 return g;
}
