import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const cx=-62.01,planeZ=59.4,half=1.301,spring=1.98,rise=.89,sill=.42;
const hue=x=>new T.Color(x);
const seed=i=>{const f=Math.sin(i*41.31+.82)*33711.93;return f-Math.floor(f);};
const arc=(t,pad=0)=>[(half+pad)*Math.cos(t),spring+(rise+pad)*Math.sin(t)];
const opening=[[-half,sill],[half,sill],...Array.from({length:33},(_,j)=>arc(j*Math.PI/32))];
const smooth=`
float scwcHash(vec2 p){p=fract(p*vec2(.1231,.1039));p+=dot(p,p.yx+27.35);return fract(p.x*p.y);}
float scwcNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(scwcHash(i),scwcHash(i+vec2(1,0)),f.x),mix(scwcHash(i+vec2(0,1)),scwcHash(i+1.),f.x),f.y);
}`;
function shade(source,name,fragment,preamble=''){
 const m=source.clone(),base=source.onBeforeCompile.bind(source);
 m.customProgramCacheKey=()=>source.customProgramCacheKey()+'|'+name;
 m.onBeforeCompile=(s,r)=>{
  base(s,r);
  s.vertexShader='varying vec3 washWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n washWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 washWorld;\n'+preamble+s.fragmentShader.replace('#include <alphamap_fragment>','{\n'+fragment+'\n}\n#include <alphamap_fragment>');
 };
 return m;
}
const trace=`
 vec3 p=washWorld; float u=abs(p.x-(${cx}));
 if(abs(p.z-${planeZ})<.012&&u<${half}&&p.y>${sill}&&
    p.y<${spring}+${rise}*sqrt(max(0.,1.-pow(u/${half},2.))))discard;
`;
const edges=`
 vec2 p=washWorld.xz;
 float u=abs(p.x+62.),v=p.y;
 float broad=scwcNoise(p*vec2(2.9,1.51)),fine=scwcNoise(p*27.);
 float fade=smoothstep(47.0,48.8,v)*(1.-smoothstep(59.40,59.58,v));
 float border=smoothstep(1.24,1.75,u)*(1.-smoothstep(2.47,2.58,u));
 float apron=1.-smoothstep(1.65,1.99,length(vec2(.64*(p.x+62.01),v-59.80)));
 float g=max(border,apron)*fade;
 vec2 q=vec2((u-1.39)*4.61,v*2.87);
 q.x+=.5*mod(floor(q.y),2.);
 q+=.09*(vec2(scwcNoise(p*7.1),scwcNoise(p*6.31+9.))-.5);
 vec2 f=fract(q),d=min(f,1.-f);
 float e=min(min(d.x,d.y),.64*(d.x+d.y));
 float aa=max(length(dFdx(q)),length(dFdy(q)));
 float face=smoothstep(max(0.,.040-aa*.18),.087+min(.17,aa*.22),e);
 float shade=.72*scwcHash(floor(q))+.28*broad;
 vec3 mortar=mix(vec3(.045,.055,.042),vec3(.123,.108,.079),broad);
 vec3 rock=mix(vec3(.132,.153,.137),vec3(.305,.276,.218),shade);
 float waterRun=(1.-smoothstep(.09,.19,abs(u-1.87+.04*(broad-.5))))*smoothstep(49.1,55.8,v);
 float wallDamp=smoothstep(1.96,2.43,u)*(.3+.7*broad);
 float bedShadow=smoothstep(58.72,59.43,v)*.55;
 vec3 color=mix(mortar,rock*(.88+.13*fine+.12*smoothstep(.08,.22,e)),face);
 color=mix(color,vec3(.058,.067,.053),max(max(waterRun*.72,wallDamp*.61),bedShadow));
 diffuseColor.rgb=mix(diffuseColor.rgb,color,g);
`;

// Recess only the inward face of a shared wall; its outer face, geometry,
// shadow donor and navigation remain intact. All structures fit at or
// behind the original passage endpoint except the 86 mm face trim.
export function fitSouthCrossWashCourt({scene,base,floorY}){
 const wall=base.getObjectByName('east_south_walls_and_three_gates');
 const ground=base.getObjectByName('source_ground_plane_and_added_circulation');
 if(!wall?.isMesh||!/^W0b Lime/i.test(wall.material?.name??'')||!ground?.isMesh)throw Error('South Cross source meshes changed');
 const floor=[];
 for(let z=47.5;z<=59;z+=.5)for(const x of [-64.25,-63.6,-62,-60.4,-59.75]){
  const y=floorY(x,z);
  if(y===null||Math.abs(y)>.12)throw Error('Lost original South Cross support: '+[x,z,y]);
  floor.push([x,z,y]);
 }
 const d=drafter(),root=new T.Group();root.name='South Cross public wash niche';
 const t=new T.Matrix4().makeRotationY(Math.PI).setPosition(cx,0,planeZ);
 const add=(poly,a,b,c,i,mat='limestone')=>d.add(mat,prism(poly,a,b),hue(c),t,.029,i);
 const block=(x,y,w,h,z0,z1,c,i,mat='limestone')=>add([[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]],z0,z1,c,i,mat);
 // Inside the cut there is real depth, not a surface decal. Inner reveal
 // curves continuously and a rough back wall catches the ambient light.
 add(opening,-.51,-.475,'#615c4b',103);
 for(let j=0;j<opening.length;j++){
  const a=opening[j],b=opening[(j+1)%opening.length];
  d.add('limestone',surf([a[0],a[1],-.49,b[0],b[1],-.49,b[0],b[1],.035,a[0],a[1],.035],[0,1,2,0,2,3,0,2,1,0,3,2]),
   hue('#8c7d62').multiplyScalar(.76+.23*seed(j+24)),t,.022,j+641);
 }
 for(let j=0;j<15;j++){
  const a=j*Math.PI/15+.009,b=(j+1)*Math.PI/15-.009,p=.21+(j===7?.075:.031*seed(j+20));
  add([arc(a,-.006),arc(a,p),arc(b,p),arc(b,-.006)],-.073,.068+(j===7?.017:0),
      j===7?'#b4a387':['#988976','#ac9b7a','#93836c','#a99a81'][j%4],j+400);
 }
 for(const sign of [-1,1])for(let j=0;j<5;j++){
  const w=.25+.075*seed(j+sign*21),a=sign*(half+w*.50-.007),y=sill+j*(spring-sill)/5;
  block(a,y,w,(spring-sill)/5-.014,-.10,.058+.015*seed(j+8),'#9b8d72',j+sign*70);
 }
 // A stone trough occupies the lower opening to read unmistakably as a
 // wash point rather than a door. Its lip and spill stone seat in the wall.
 const p=[[-1.18,.445],[1.18,.445],[1.25,.54],[1.25,.78],[1.13,.852],[-1.13,.852],[-1.25,.78],[-1.25,.54]];
 add(p,-.079,.038,'#817960',871);
 block(0,.797,2.54,.144,-.140,.078,'#aba085',874);
 for(const x of [-1.171,1.171])block(x,.748,.187,.184,-.475,-.135,'#989079',875);
 d.add('limestone',surf([-1.083,.815,-.45,1.083,.815,-.45,1.083,.815,-.12,-1.083,.815,-.12],[0,1,2,0,2,3,0,2,1,0,3,2]),hue('#566253'),t,.012,313);
 // Twin bronze spouts emerge from stone bosses and drain into the trough.
 for(const x of [-.552,.552]){
  const pipe=new T.CylinderGeometry(.063,.093,.285,9).rotateX(Math.PI/2).translate(x,1.262,-.361);
  d.add('iron',pipe,hue('#73654a'),t,.018,x<0?56:57);
  const lip=new T.CylinderGeometry(.060,.070,.092,9).translate(x,1.222,-.235);
  d.add('iron',lip,hue('#857357'),t,.018,58);
 }
 const bins=d.attach(root),bounds=new T.Box3().setFromObject(root,true);
 if(bounds.min.z<59.312||bounds.max.z>59.92||bounds.max.y>3.21)throw Error('Wash court exceeds approved trim envelope');
 wall.material=shade(wall.material,'south-cross-wash-recess/v1',trace);
 ground.material=shade(ground.material,'south-cross-wash-lane-edges/v1',edges,smooth);
 scene.add(root);
 return {wall:wall.name,ground:ground.name,archStones:15,drawBins:bins,pairedSpouts:2,recessDepth:.475,
  worldBounds:[bounds.min.toArray(),bounds.max.toArray()],surfaceOnlyLane:true,originalGeometry:true,collisionChanged:false,floor};
}
