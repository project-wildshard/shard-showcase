import * as T from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';
import {carveCivicCrossingRails} from './civic-watercourt-bridgework.mjs';
import {drafter,surf,prism} from './rebuilt-block.mjs';

const C=h=>new T.Color(h),V=(...p)=>new T.Vector3(...p);
const {lerp:L,smoothstep:S,clamp}=T.MathUtils;
const r=k=>{const x=Math.sin(76.717*k+18.22)*42598.54;return x-Math.floor(x);};
const shade=(a,b,k)=>C(a).lerp(C(b),r(k));
const start=22.36,end=58.35;
const home=z=>-40.04+.17*Math.sin((z-24)*.27)+.10*Math.sin(z*.71);
const span=z=>(1.095+.119*Math.sin(z*.29)+.072*Math.sin(z*.87))*Math.min(.84+.42*S(z,start,start+1.1),.84+.42*(1-S(z,end-1.2,end)),1.0);
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const waterY=-.31;
const overlaps=(z,lo,hi)=>z>=lo&&z<=hi;
const crossings=[{z:34.02,width:3.24,lift:.125,seed:321},{z:51.85,width:2.06,lift:.192,seed:421}];
const bridgePath=(at,z)=>Math.max(0,1-Math.abs(z-at.z)/(at.width*.50));
const fmt=n=>+n.toFixed(4);

const basinMask=`
{
 vec3 wcP=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
 float z=wcP.z;
 float c=-40.04+.17*sin((z-24.)*.27)+.10*sin(z*.71);
 float h=(1.095+.119*sin(z*.29)+.072*sin(z*.87))*min(1.,min(.84+.42*smoothstep(22.36,23.46,z),.84+.42*(1.-smoothstep(57.15,58.35,z))));
 if(wcP.y>-.78&&wcP.y<.31&&z>=22.36&&z<=58.35&&abs(wcP.x-c)<h-.026)discard;
}
`;

function cutWatercourtFloor(scene){
 scene.updateMatrixWorld(true);
 const materials=new Set(),names=[],box=new T.Box3();
 const mask=new T.Box3(V(-41.46,-.78,start),V(-38.53,.31,end));
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||!o.material?.isMeshStandardMaterial)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  if(box.min.y>.31||box.max.y<-.78||!box.intersectsBox(mask))return;
  // The mask is three dimensional and cannot cut pillars above the bank.
  // Select all intersecting ground overlays, including the source plane.
  if(box.max.y>.42&&!/floor|ground|footway|paving|paved|road|setts|courtyard|runoff/i.test(o.name+' '+o.parent?.name))return;
  materials.add(o.material);names.push(o.name);
 });
 if(names.length<3)throw Error('Watercourt ground layers were not resolved');
 for(const m of materials){
  const compile=m.onBeforeCompile,key=m.customProgramCacheKey();
  m.onBeforeCompile=(s,r)=>{
   compile.call(m,s,r);
   s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>',basinMask+'\n#include <alphatest_fragment>');
  };
  m.customProgramCacheKey=()=>key+'|watercourt-conduit-mask-v1';
  m.needsUpdate=true;
 }
 return {meshSlots:names.length,shaders:materials.size,hideOnly:true};
}
const vertex=`
 uniform mat4 textureMatrix;
 varying vec4 vUv; varying vec3 wcPos;
 #include <common>
 #include <logdepthbuf_pars_vertex>
 void main(){
  vUv=textureMatrix*vec4(position,1.);
  wcPos=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  #include <logdepthbuf_vertex>
 }
`;
const water=`
 uniform sampler2D tDiffuse;uniform vec3 color;uniform float clock;
 varying vec4 vUv;varying vec3 wcPos;
 #include <logdepthbuf_pars_fragment>
 float wh(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.119));q+=dot(q,q.yzx+27.31);return fract((q.x+q.y)*q.z);}
 float wn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wh(i),wh(i+vec2(1,0)),f.x),mix(wh(i+vec2(0,1)),wh(i+1.),f.x),f.y);}
 void main(){
  #include <logdepthbuf_fragment>
  vec2 p=wcPos.xz;
  float w0=sin(p.x*8.68+p.y*1.4-clock*1.84),w1=sin(p.y*9.8-p.x*2.71-clock*2.65);
  float w2=sin(p.y*19.1+p.x*4.6+2.4*wn(p*1.5)-clock*2.89);
  float w3=sin(p.y*27.-p.x*2.1-clock*4.3);
  vec2 d=vec2(w0+.42*w3,w1+.5*w2)*vec2(.008,.0057);
  vec2 coords=vUv.xy/vUv.w;
  vec3 ref=texture2D(tDiffuse,clamp(coords+d,.004,.996)).rgb;
  vec3 view=normalize(cameraPosition-wcPos);
  vec3 normal=normalize(vec3(-.05*w0,.94,.072*w1+.036*w3));
  float fr=.05+.86*pow(1.-max(0.,dot(view,normal)),3.6);
  float z=p.y, c=-40.04+.17*sin((z-24.)*.27)+.10*sin(z*.71),rim=abs(p.x-c);
  float contact=smoothstep(.68,1.08,rim);
  float caustic=pow(max(0.,.41+.29*w2+.22*w0+.09*w1),6.)*.20;
  vec3 body=color*mix(.70,1.38,wn(p*.71))+(1.-fr)*caustic*vec3(.59,.75,.47);
  vec3 finalColor=mix(body,ref*vec3(.60,.78,.76),clamp(fr+.14,.14,.91));
  finalColor*=1.-.31*contact;
  gl_FragColor=vec4(finalColor,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`;
function waterSurface(root){
 const p=[],ix=[],n=194;
 for(let i=0;i<=n;i++){
  const z=L(start,end,i/n),x=home(z),w=span(z);
  p.push(x-w,-z,0,x+w,-z,0);
  if(i){const j=i*2;ix.push(j-2,j,j-1,j-1,j,j+1);}
 }
 const g=surf(p,ix);
 const reflection=new Reflector(g,{color:'#295953',textureWidth:480,textureHeight:272,multisample:0,clipBias:.001,
  shader:{name:'Watercourt reflecting copper runoff',uniforms:{...Reflector.ReflectorShader.uniforms,clock:{value:0}},vertexShader:vertex,fragmentShader:water}});
 reflection.rotation.x=-Math.PI*.5;reflection.position.y=waterY;
 reflection.name='Working Watercourt · animated planar reflection';root.add(reflection);
 return reflection;
}

function buildBank(d){
 const lengths=152,steps=[],base=C('#6d6857');
 for(const side of [-1,1]){
  const wall=[],I=[];
  for(let i=0;i<=lengths;i++){
   const z=L(start,end,i/lengths),at=home(z)+side*span(z);
   wall.push(at+side*.04,.079,z,at-side*.15,-.87,z);
   if(i){const j=i*2;I.push(...(side<0?[j-2,j,j-1,j-1,j,j+1]:[j-2,j-1,j,j-1,j+1,j]));}
  }
  d.add('limestone',surf(wall,I),base,null,.032,650+side);
  for(let row=0;row<4;row++)for(let i=0,n=74;i<n;i++){
   const u=(i+(row%2)*.29)/n,v=Math.min(1,(i+.965+(row%2)*.29)/n),z=L(start,end,u),Z=L(start,end,v);
   if(Z-z<.15)continue;
   const x=home(z)+side*span(z),X=home(Z)+side*span(Z),y=-.69+row*.20,h=.176+.011*r(i+row*393);
   const a=V(x,y,z),b=V(X,y,Z),len=a.distanceTo(b);
   const m=new T.Matrix4().makeRotationY(Math.atan2(-(Z-z),X-x)).setPosition((x+X)/2,y,(z+Z)/2);
   const w=row===3?.296:.16;
   const shape=[[-len*.47,.04],[len*.43,.016],[len*.49,.063],[len*.46,h],[-len*.47,h+.008],[-len*.50,.085]];
   d.add('limestone',prism(shape,-w/2,w/2),shade('#646753','#9f9681',row*113+i*69+side),m,.022,211+i);
   if(row===3)steps.push([x,z,z+len]);
  }
 }
 for(const z of [start,end]){
  const x=home(z),w=span(z);
  d.box('limestone',w*2+.27,.77,.29,x,-.24,z,base);
  d.box('limestone',w*2+.43,.147,.44,x,.145,z,C('#9a8d71'));
 }
 return steps.length;
}
function buildBridge(d,q,oldRails=d,newRails=null){
 const x0=-41.64,x1=-38.43,n=21,z0=q.z-q.width*.5,z1=q.z+q.width*.5;
 const y=x=>.074+q.lift*Math.sin(clamp((x-x0)/(x1-x0),0,1)*Math.PI)**1.30;
 const rail=C('#743d2c'),beam=C('#584333'),wear=C('#9b744d');
 for(let i=0;i<n;i++){
  const a=L(x0,x1,i/n),b=L(x0,x1,(i+.965)/n),mid=(a+b)*.5,Y=y(mid);
  const skew=new T.Matrix4().makeRotationZ(Math.atan2(y(b)-y(a),b-a)).setPosition(mid,Y,q.z);
  d.box('oak',b-a,.081,q.width+.07,0,0,.0,shade('#846046','#b58b5d',i+q.seed),skew);
 }
 for(const z of [z0,z1]){
  for(let i=0;i<36;i++){
   const a=L(x0,x1,i/36),b=L(x0,x1,(i+1)/36);
   for(const [p,w,h,c] of [[-.155,.22,.36,beam],[.945,.095,.12,rail],[.43,.067,.081,wear]]){
    (p<0?d:oldRails).bar('oak',[a,y(a)+p,z],[b,y(b)+p,z],w,h,c);
   }
  }
  for(let i=0;i<=7;i++){
   const x=L(x0,x1,i/7),Y=y(x),w=i===0||i===7?.14:.092;
   oldRails.box('oak',w,.91,w,x,Y+.45,z,rail);
   oldRails.add('iron',new T.SphereGeometry(w*.71,9,6).scale(1,.75,1).translate(x,Y+.990,z),C('#826446'),null,.028,403+i);
  }
 }
 for(const x of [x0,x1])d.box('limestone',.23,.135,q.width+.33,x,.072,q.z,C('#91856e'));
 const joinery=newRails?carveCivicCrossingRails(newRails,{x0,x1,y,z0,z1,seed:q.seed}):null;
 return {center:q.z,width:q.width,length:x1-x0,deckMax:.074+q.lift,deckMin:.074,planks:n,...(joinery?{joinery}:{})};
}
function pumpPavilion(root){
 const d=drafter(),frame=C('#563b2e'),copper=C('#64877b'),bronze=C('#9d7950');
 // A continuous work gallery is attached to the Pump House wall. The
 // recessed pump and open working bay are readable from the crossing.
 const y=(x,z)=>4.95-.61*S(x,-42.04,-39.06)+.21*Math.sin((z-24.4)*Math.PI/6.92);
 const x0=-42.34,x1=-39.06,z0=24.4,z1=31.32;
 const tech=new T.Group();tech.name='Pumpworks sluice and loading gallery';root.add(tech);
 for(let i=0;i<31;i++)for(let j=0;j<7;j++){
  const z=L(z0,z1,i/31),Z=L(z0,z1,(i+.980)/31),x=L(x0,x1,j/7),X=L(x0,x1,(j+1)/7);
  const trip=[[x,y(x,z),z],[X,y(X,z),z],[X,y(X,Z),Z],[x,y(x,Z),Z]];
  d.add('tile',surf(trip.flat(),[0,2,1,0,3,2]),shade('#4e766c','#82988a',i*43+j*89),null,.023,322+i);
  const under=trip.map(p=>[p[0],p[1]-.11,p[2]]);
  d.add('oak',surf(under.flat(),[0,1,2,0,2,3]),frame,null,.014,445+i);
  if(j===6)d.bar('iron',[X,y(X,z)-.029,z],[X,y(X,Z)-.029,Z],.13,.09,copper);
 }
 for(const z of [24.50,26.78,29.26,31.22]){
  const top=[x1,y(x1,z)-.082,z];
  d.box('limestone',.54,.83,.42,-42.09,3.07,z,C('#94866e'));
  d.bar('oak',[-42.18,2.95,z],[-41.26,3.48,z],.196,.206,frame);
  d.bar('oak',[-41.26,3.48,z],top,.218,.233,frame);
  d.bar('oak',[-42.18,y(-42.18,z)-.11,z],top,.157,.158,frame);
  d.bar('iron',[top[0]-.19,top[1],z],[top[0]-.19,top[1]-.43,z],.022,.032,bronze);
  d.add('iron',new T.CylinderGeometry(.155,.123,.082,10).translate(top[0]-.19,top[1]-.43,z),bronze,null,.018,311);
 }
 d.box('oak',.71,.188,5.94,-41.67,.12,27.78,frame);
 for(let i=0;i<18;i++){
  const z=L(25,30.56,(i+.45)/18);
  d.box('oak',.63,.024,.283,-41.67,.227,z,shade('#745b43','#a58360',161+i));
 }
 const wheelGroup=new T.Group();wheelGroup.name='Interactive sluice handwheel';wheelGroup.position.set(-41.70,1.46,28.15);
 const wd=drafter(),w=.82;
 wd.add('iron',new T.TorusGeometry(w,.11,11,44).rotateY(Math.PI/2),bronze,null,.021,671);
 wd.add('oak',new T.CylinderGeometry(.14,.17,.41,12).rotateZ(-Math.PI/2),frame,null,.021,672);
 for(let i=0;i<8;i++){
  const k=i*Math.PI/4,Y=Math.sin(k),Z=Math.cos(k);
  wd.bar('oak',[.05,Y*.10,Z*.10],[.05,Y*(w-.052),Z*(w-.052)],.102,.099,frame);
  if(i%2===0)wd.add('iron',new T.SphereGeometry(.126,10,6).translate(.085,Y*w,Z*w),bronze,null,.026,673+i);
 }
 wd.attach(wheelGroup);tech.add(wheelGroup);
 d.box('limestone',.48,1.81,.67,-42.11,1.041,28.15,C('#998b73'));
 d.box('iron',.61,.112,.31,-42.00,1.46,28.15,C('#784f31'));
 for(const z of [26.44,29.78]){
  const shape=[[-.114,.1],[-.142,1.7],[.142,1.7],[.114,.1]];
  const m=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(-41.96,0,z);
  d.add('iron',prism(shape,-.02,.07),shade('#343c35','#6e7d66',z*219),m,.018,341);
 }
 d.attach(tech);
 return {wheelGroup,pavilion:{wall:'Pump House east',length:z1-z0,projection:x1-x0,staffedBy:'player at handwheel',action:'toggle sluice and water flow'}};
}

export function buildWorkingWatercourt({scene,civicBridgework=false}){
 const mask=cutWatercourtFloor(scene),root=new T.Group();root.name='Working Watercourt · raised bridge and cut stone basin';scene.add(root);
 const d=drafter(),bankCaps=buildBank(d);
 const oldRails=civicBridgework?{draft:drafter(),root:new T.Group()}:null;
 const newRails=civicBridgework?{draft:drafter(),root:new T.Group()}:null;
 const bridges=crossings.map(q=>buildBridge(d,q,oldRails?.draft??d,newRails?.draft));d.attach(root);
 if(oldRails&&newRails){
  oldRails.root.name='Original paired Watercourt bridge rails';
  newRails.root.name='Civic iron and open timber crossing rails';
  root.add(oldRails.root,newRails.root);
  oldRails.draft.attach(oldRails.root);newRails.draft.attach(newRails.root);oldRails.root.visible=false;
 }
 const toggleBridgework=on=>{if(newRails&&oldRails){newRails.root.visible=!!on;oldRails.root.visible=!on;}};
 const reflect=waterSurface(root),{wheelGroup,pavilion}=pumpPavilion(root);
 let opened=true,clock=0,last=0;
 const setTime=t=>{if(t<last)clock=t;else clock+=(t-last)*(opened?1:.15);last=t;reflect.material.uniforms.clock.value=clock;};
 const toggle=()=>{opened=!opened;wheelGroup.rotation.x+=Math.PI*.44;return opened;};
 return {setTime,toggle,toggleBridgework,receipt:{mask,course:[start,end],waterY,bankCaps,bridges,pavilion,
  originalNativeCollisionChanged:false,look:'real planar reflections, curved wood crossings and stone revetments'}};
}
