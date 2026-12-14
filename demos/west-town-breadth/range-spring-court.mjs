import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';

const C=x=>new T.Color(x),V=(...p)=>new T.Vector3(...p),PI=Math.PI;
const uRand=(a,b)=>{const h=Math.sin(a*83.17+b*19.73+.6)*34569.795;return h-Math.floor(h);};

export function buildRangeSpringCourt(scene,floorY,aqueduct,approach){
 const a=aqueduct?.mount;
 if(!a||a.length!==3||aqueduct.masonryArches!==4||typeof floorY!=='function'||typeof approach!=='function')
  throw Error('Need the signed four-arch spring and original Range approach');
 const [sx,sz,bearing]=a,cos=Math.cos(bearing),sin=Math.sin(bearing);
 const v=(u,y,w)=>V(sx+cos*u+sin*w,y,sz-sin*u+cos*w);
 const testView=Array.from({length:141},(_,i)=>approach(i/140).eye);
 let selected=null;
 for(const u of [5.2,-5.2]){
  const clear=[],levels=[];
  for(let i=0;i<=8;i++)for(let j=0;j<=5;j++){
   const p=v(u-2.10+i*.525,0,1.25+j*.69);
   const y=floorY(p.x,p.z);
   if(Number.isFinite(y))levels.push(y);
   clear.push(Math.min(...testView.map(([x,,z])=>Math.hypot(x-p.x,z-p.z))));
  }
  if(levels.length===54&&Math.max(...levels)-Math.min(...levels)<.13&&Math.min(...clear)>6.7){
   selected={u,levels,clear};break;
  }
 }
 if(!selected)throw Error('No native footing and setback for the spring court');
 const {u,levels,clear}=selected,fy=Math.max(...levels),ground=fy+.033;
 const d=drafter(),t=new T.Matrix4().makeRotationY(bearing).setPosition(sx,0,sz),court=new T.Group();
 court.name='South Range aqueduct · spring gate, falling water and catchcourt';
 const lime=C('#938777'),silt=C('#6c6957'),ox=C('#71614a'),bronze=C('#73694d');
 const box=(m,w,h,z,x,y,q,c)=>d.box(m,w,h,z,x,y,q,c,t);
 const outline=[];
 const boundR=(a)=>[u+2.04*Math.cos(a),3.00+1.49*Math.sin(a)];
 for(let i=0;i<37;i++)outline.push(boundR(i/36*PI*2));
 for(let i=0;i<36;i++){
  const A=outline[i],B=outline[i+1];
  const n=(B[0]+A[0]-2*u)*.135,k=(B[1]+A[1]-6)*.175;
  const start=[A[0],ground+.123,A[1]],end=[B[0],ground+.125,B[1]];
  const tint=lime.clone().multiplyScalar(.81+.31*uRand(i,6));
  d.bar('limestone',start,end,.231,.34,tint,t);
  d.bar('limestone',[A[0]+n*.095,ground+.254,A[1]+k*.095],[B[0]+n*.095,ground+.254,B[1]+k*.095],
   .066,.39,tint.clone().multiplyScalar(1.13),t);
 }
 for(const sign of [-1,1]){
  box('limestone',.342,.415,1.032,u+sign*.51,ground+.20,1.47,lime);
  box('limestone',.256,3.75,.352,u+sign*.55,2.32,1.264,lime.clone().multiplyScalar(.91));
  box('iron',.061,3.59,.061,u+sign*.30,2.27,1.394,ox);
  d.bar('iron',[u+sign*.76,4.44,1.289],[u+sign*.30,4.86,1.329],.074,.083,bronze,t);
 }
 box('oak',1.43,.165,.764,u,4.83,1.36,ox);
 box('limestone',1.566,.179,.893,u,4.91,1.51,lime.clone().multiplyScalar(1.15));
 for(let j=0;j<12;j++)box('limestone',.201,.064,.692,u+(j-5.5)*.148,ground+.083,4.56,
  silt.clone().multiplyScalar(.89+.27*uRand(j,18)));
 d.attach(court);
 const P=[],I=[],U=[],rows=44,columns=20;
 for(let i=0;i<=rows;i++)for(let j=0;j<=columns;j++){
  const q=i/rows,k=j/columns,f=(1-q)**1.9,h=.73+.14*q;
  const x=u+(k-.5)*h+.034*(k-.5)*Math.sin(q*14.7),
   y=T.MathUtils.lerp(4.833,ground+.224,q)-.008*Math.sin(k*24),
   w=1.64+.905*q+.14*Math.sin(q*PI)-.063*f;
  P.push(x,y,w);U.push(k,q);
  if(i<rows&&j<columns){const z=i*(columns+1)+j;I.push(z,z+1,z+columns+1,z+1,z+columns+2,z+columns+1);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('uv',new T.Float32BufferAttribute(U,2)).setIndex(I);
 g.computeVertexNormals();g.applyMatrix4(t);
 const seconds={value:0};
 const falling=new T.ShaderMaterial({uniforms:{seconds},side:T.DoubleSide,transparent:true,depthWrite:false,
  vertexShader:`varying vec2 washUV;
  void main(){washUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 washUV; uniform float seconds;
  void main(){
   vec2 v=washUV;
   float streams=pow(.5+.5*sin(v.x*111.+sin(v.y*12.+seconds*1.8)*1.43+sin(v.x*39.)*1.9),4.);
   float white=sin(v.y*42.-seconds*5.0+v.x*10.)*.12+streams*.65;
   float edge=smoothstep(0.,.13,v.x)*smoothstep(0.,.15,1.-v.x);
   vec3 tint=mix(vec3(.28,.54,.52),vec3(.71,.84,.81),clamp(.18+white,0.,1.));
   gl_FragColor=vec4(tint,edge*(.50+.31*streams));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 const ribbon=new T.Mesh(g,falling);ribbon.name='Continuous spring spill';ribbon.renderOrder=5;court.add(ribbon);
 const bowl=new T.CircleGeometry(1,80).rotateX(-PI/2).scale(1.93,1,1.38).translate(u,ground+.183,3.00).applyMatrix4(t);
 const wet=new T.ShaderMaterial({uniforms:{seconds},side:T.DoubleSide,
  vertexShader:`varying vec2 waterUV;void main(){waterUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 waterUV;uniform float seconds;
  void main(){
   vec2 p=waterUV;
   float r=length((p-vec2(.50,.34))*vec2(1.9,1.0));
   float ripple=sin(r*92.-seconds*5.8)*.066+sin(dot(p,vec2(44.,25.))+seconds*2.2)*.041;
   float foam=exp(-r*17.)*(.5+.5*sin(r*183.-seconds*3.1))*.56;
   vec3 c=mix(vec3(.13,.343,.297),vec3(.35,.59,.48),clamp(.22+.5*p.y+ripple,0.,1.));
   gl_FragColor=vec4(c+foam*.27,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 const pool=new T.Mesh(bowl,wet);pool.name='Flowing catchcourt surface';court.add(pool);
 scene.add(court);
 return {root:court,toggle(on){court.visible=!!on;},time(t){if(Number.isFinite(t))seconds.value=t;},
  receipt:{originalSpringMount:a,workingSpringCourt:true,archedMasonryRetained:true,nativeFootings:levels.length,minimumPathSetback:+Math.min(...clear).toFixed(2),addedColliders:0,animatedSurface:true}};
}
