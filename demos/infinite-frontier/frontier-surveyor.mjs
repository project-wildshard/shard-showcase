import * as T from 'three';
import {hash,SEED,WATER} from './world.mjs';
import {surveyorPose,surveyorSwimPose} from './frontier-surveyor-pose.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=c=>new T.Color(c),TAU=Math.PI*2;
const top=[C('#56675c'),C('#4a5a50'),C('#777d61'),C('#9a8b68')];
const leather=[C('#593d2e'),C('#6d513b'),C('#795c41'),C('#43382f')];
const hood=[C('#365952'),C('#446a62'),C('#627f72'),C('#6d806d')];
const pant=[C('#81765a'),C('#93846a'),C('#716a57'),C('#ac9a77')];
const gild=C('#ae8e53'),edge=C('#a99e77'),hide=C('#ae7f60'),dark=C('#232925');
const outfit=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,side:T.DoubleSide});
outfit.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 weaveP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n weaveP=position;');
 s.fragmentShader=`varying vec3 weaveP;
 float strH(vec2 q){vec3 p=fract(q.xyx*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
 float strN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(strH(i),strH(i+vec2(1,0)),f.x),mix(strH(i+vec2(0,1)),strH(i+1.),f.x),f.y);}
 `+s.fragmentShader.replace('#include <normal_fragment_begin>',`
 #include <normal_fragment_begin>
 {
  vec3 p=weaveP;vec2 q=vec2(p.x*.67+p.z*.43,p.y);
  float fibers=sin(q.x*233.)*sin(q.y*243.)*(1.-smoothstep(.003,.027,length(dFdx(p))+length(dFdy(p))));
  float dye=strN(q*7.3)*.11+strN(q*23.5)*.14;
  diffuseColor.rgb*=.88+dye+.14*fibers;
 }
 `);
};
outfit.customProgramCacheKey=()=>'salt-surveyor-cloth-1';

function model() {
 const p=[],c=[],idx=[],bi=[],w=[];
 const v=(a,t,k=[0],y=[1])=>{
  const n=p.length/3;p.push(...a.toArray());c.push(...t.toArray());
  for(let i=0;i<4;i++){bi.push(k[i]??0);w.push(y[i]??0);}return n;
 };
 const tri=(a,b,c)=>idx.push(a,b,c),quad=(a,b,c,d)=>idx.push(a,b,c,a,c,d);
 const finish=()=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3))
   .setAttribute('skinIndex',new T.Uint16BufferAttribute(bi,4)).setAttribute('skinWeight',new T.Float32BufferAttribute(w,4)).setIndex(idx);
  g.computeVertexNormals();g.computeBoundingSphere();return g;
 };
 return {v,tri,quad,finish};
}
const spread=(j,i,s)=>.89+.20*hash(j,i,s);
function loft(g,centres,r1,r2,weights,pigment,sides=15,ends=true){
 let prev=[];
 for(const [k,centre] of centres.entries()){
  const axis=centres[Math.min(k+1,centres.length-1)].clone().sub(centres[Math.max(k-1,0)]).normalize();
  const u=V(0,0,1).cross(axis);if(u.lengthSq()<.001)u.set(1,0,0);u.normalize();
  const z=axis.clone().cross(u).normalize(),row=[];
  for(let i=0;i<sides;i++){
   const t=i/sides*TAU,r=Math.cos(t),s=Math.sin(t),p=centre.clone().addScaledVector(u,r*r1[k]).addScaledVector(z,s*r2[k]);
   const [idx,wt]=weights(k,i);
   row.push(g.v(p,pigment(k,i,r,s),idx,wt));
   if(k&&i)g.quad(prev[i-1],prev[i],row[i],row[i-1]);
  }
  if(k)g.quad(prev[sides-1],prev[0],row[0],row[sides-1]);
  if(ends&&(k===0||k===centres.length-1))for(let i=1;i<sides-1;i++)g.tri(row[0],row[i],row[i+1]);
  prev=row;
 }
}
const rigid=b=>()=>[[b],[1]];
const flat=(p,seed)=> (i,j)=>p.clone().multiplyScalar(spread(i,j,seed));
function oval(g,pos,a,b,c,mat,bind,n=10){
 const path=[],rw=[],ry=[];
 for(let i=0;i<=n;i++){
  const t=i/n*Math.PI,r=Math.max(.005,Math.sin(t));
  path.push(pos.clone().add(V(0,-b*Math.cos(t),0)));rw.push(a*r);ry.push(c*r);
 }
 loft(g,path,rw,ry,rigid(bind),flat(mat,n*82+bind),14);
}
const hipY=1.066,kneeY=.565,footY=.113,l0=hipY-kneeY,l1=kneeY-footY;
function trunkArt(g){
 const torso=[V(0,1.00,-.02),V(0,1.094,-.014),V(0,1.219,.007),V(0,1.38,.015),V(0,1.51,.013),V(0,1.60,.004),V(0,1.645,.004)];
 loft(g,torso,[.186,.211,.202,.219,.265,.238,.132],[.154,.167,.151,.154,.153,.142,.086],(k)=>k<2?[[0,1],[.56-.17*k,.44+.17*k]]:[[1],[1]],
  (j,i,x,z)=>top[(i>>2)%4].clone().multiplyScalar(spread(j,i,2319)).lerp(edge,Math.max(0,z)*.073),22);
 loft(g,[V(0,1.048,0),V(0,1.081,0),V(0,1.167,0),V(0,1.177,0)],
  [.218,.230,.217,.213],[.169,.182,.177,.167],rigid(1),flat(leather[0],1014),26);
 oval(g,V(0,1.107,.193),.056,.042,.028,gild,1);
 // Offset satchel and rolled scout canvas behind the right shoulder.
 oval(g,V(-.218,1.224,-.064),.074,.156,.115,leather[1],1);
 oval(g,V(.151,1.402,-.202),.123,.230,.081,top[3],1);
 loft(g,[V(.150,1.586,-.106),V(.100,1.42,-.187),V(.055,1.20,-.185)],
  [.038,.039,.037],[.033,.036,.034],rigid(1),flat(leather[2],2219),10);
 const rows=[];
 for(let j=0;j<=21;j++){
  const t=j/21,row=[];rows.push(row);
  for(let i=0;i<=14;i++){
   const v=(i/14-.5)*2,span=(.205+.16*t)*(1.-.13*t*t);
   const x=v*span+.023*t*t*Math.sin(v*5.24),y=1.584-.68*t-.13*t*t*Math.abs(v)*.35,
    z=-.086-.09*t-.17*(1-v*v)*t+.028*Math.cos(v*12.17+1.4*t);
   const k=(i===0||i===14||j===21)?edge:hood[Math.floor(hash(i>>1,j>>2,73231)*hood.length)];
   row.push(g.v(V(x,y,z),k.clone().multiplyScalar(spread(j,i,3081)),[1,4],[1-t,t]));
   if(j&&i)g.quad(rows[j-1][i-1],row[i-1],row[i],rows[j-1][i]);
  }
 }
}
function headArt(g){
 oval(g,V(0,1.734,.015),.062,.146,.067,hide,2);
 oval(g,V(0,1.843,.044),.103,.142,.124,hide,3,13);
 oval(g,V(0,1.838,.141),.080,.104,.037,hide.clone().lerp(top[3],.23),3,9);
 const rows=[],N=17,M=23;
 for(let j=0;j<=N;j++){
  const t=j/N,a=L(.39,2.66,t),r=Math.sin(a),row=[];
  rows.push(row);
  for(let i=0;i<=M;i++){
   const u=i/M,b=L(.68,TAU-.68,u),rim=(i<2||i>M-2),y=1.857+.174*Math.cos(a)+.035*(1-Math.abs(2*u-1)),
    x=Math.sin(b)*r*(.144+.011*Math.sin(t*7.3)),z=Math.cos(b)*r*.167-.049-.034*t*t;
   const pigment=(rim?edge:hood[(i>>3)%hood.length]).clone().multiplyScalar(spread(i,j,2047));
   row.push(g.v(V(x,y,z),pigment,[3],[1]));
   if(j&&i)g.quad(rows[j-1][i-1],rows[j-1][i],row[i],row[i-1]);
  }
 }
 oval(g,V(0,1.768,.103),.113,.063,.072,hood[1],3);
 for(const a of [-1,1])oval(g,V(a*.038,1.879,.164),.013,.011,.008,dark,3,6);
}
const L=T.MathUtils.lerp;
function armsArt(g){
 for(const a of [-1,1]){
  const i=a<0?5:8;
  const path=[V(a*.178,1.559,.003),V(a*.281,1.495,.003),V(a*.317,1.38,-.001),V(a*.325,1.251,.001),V(a*.326,1.218,.013)];
  loft(g,path,[.072,.092,.071,.055,.046],[.067,.095,.064,.053,.046],k=>k<2?[[1,i],[.55-.35*k,.45+.35*k]]:k===4?[[i,i+1],[.49,.51]]:[[i],[1]],
   (k,j,r,s)=>(k>1?top[0]:top[2]).clone().lerp(s>.57?hood[2]:top[1],.22).multiplyScalar(spread(k,j,4851+i)),14);
  loft(g,[V(a*.326,1.218,.013),V(a*.339,1.163,.017),V(a*.348,1.076,.011),V(a*.355,1.002,.017)], [.046,.056,.048,.039],[.047,.054,.049,.038],
    rigid(i+1),flat(leather[1],4969+i),13);
  oval(g,V(a*.359,.982,.022),.047,.071,.038,hide,i+2);
  for(const k of [1.015,1.151])oval(g,V(a*.348,k,.024),.049,.017,.052,gild,i+1,7);
 }
}
function legArt(g){
 for(const a of [-1,1]){
  const i=a<0?11:14;
  const pos=[V(a*.105,1.104,-.008),V(a*.113,1.046,-.004),V(a*.124,.918,-.007),V(a*.132,.731,-.004),V(a*.131,kneeY,0)];
  loft(g,pos,[.114,.118,.103,.085,.066],[.128,.137,.116,.098,.071],
    j=>j===0?[[0,i],[.31,.69]]:j===4?[[i,i+1],[.49,.51]]:[[i],[1]],(q,j,y,s)=>pant[j%4].clone().multiplyScalar(spread(q,j,i*18)),16);
  loft(g,[V(a*.131,kneeY,0),V(a*.139,.479,.014),V(a*.143,.344,.023),V(a*.142,.223,.013),V(a*.144,footY,.011)],
  [.066,.075,.064,.053,.052],[.075,.075,.065,.060,.066],
   j=>j===4?[[i+1,i+2],[.29,.71]]:[[i+1],[1]],(k,j)=> (k>1?leather[j%4]:pant[j%4]).clone().multiplyScalar(spread(k,j,i*55)),13);
  oval(g,V(a*.144,.069,.075),.063,.072,.150,leather[0],i+2,11);
  oval(g,V(a*.145,.027,.078),.065,.029,.157,dark,i+2,10);
 }
}
function buildGeometry(){
 const g=model();trunkArt(g);headArt(g);armsArt(g);legArt(g);return g.finish();
}
const geometry=buildGeometry();
export function makeFrontierSurveyor(){
 const mesh=new T.SkinnedMesh(geometry,outfit);mesh.name='Salt Surveyor, rigged travelling kit';
 const bones=[];
 const bone=(name,parent,p)=>{
  const a=new T.Bone();a.name=name;a.position.copy(p);if(parent<0)mesh.add(a);else bones[parent].add(a);bones.push(a);return a;
 };
 const root=bone('hips',-1,V(0,0,0)),spine=bone('spine',0,V(0,1.12,0)),neck=bone('neck',1,V(0,.49,.012)),head=bone('head',2,V(0,.208,.024)),cloak=bone('cape',1,V(0,.42,-.15));
 for(const a of [-1,1]){
  const i=a<0?5:8;
  bone(a<0?'upper arm L':'upper arm R',1,V(a*.24,.419,0));
  bone('elbow',i,V(a*.086,-.321,.013));
  bone('hand',i+1,V(a*.031,-.220,.004));
 }
 for(const a of [-1,1]){
  const i=a<0?11:14;
  bone(a<0?'hip L':'hip R',0,V(a*.109,hipY,0));
  bone('knee',i,V(a*.022,-l0,0));
  bone('foot',i+1,V(a*.013,-l1,.0108));
 }
 mesh.updateMatrixWorld(true);mesh.bind(new T.Skeleton(bones));mesh.normalizeSkinWeights();mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true;
 let last;
 mesh.rotation.order='YXZ';
 let swimBlend=0;
 function tick(state,t,dt,speed,fast,swimming=false){
  swimBlend+=((swimming?1:0)-swimBlend)*Math.min(1,dt*9);

  const air=Math.abs(state.vy??0)>.72,pose=surveyorPose(speed,t,state.yaw,air,fast);
  mesh.position.set(state.x,state.y,state.z);mesh.rotation.y=state.yaw;
  root.position.y=pose.breathe+Math.abs(pose.sine)*.029*pose.gain;
  spine.rotation.x=pose.spineLean;spine.rotation.z=pose.hipTurn*.34;
  neck.rotation.x=-pose.spineLean*.31;head.rotation.y=.07*Math.sin(t*.72)*(1-pose.gain);
  cloak.rotation.x=pose.capeWind;cloak.rotation.y=.12*pose.sine*pose.gain;
  for(let i=0;i<2;i++){
   const sign=i?1:-1,arm=5+i*3,leg=11+i*3;
   bones[arm].rotation.x=sign*pose.armForward-.11*pose.hop;bones[arm].rotation.z=sign*(.03+pose.gain*.12)-.04*pose.hop;
   bones[arm+1].rotation.x=-pose.elbowClose-sign*.091*pose.armForward;
   bones[leg].rotation.x=sign*pose.armForward*.97-pose.hop*.45;
   bones[leg+1].rotation.x=Math.max(0,sign*pose.kneePhase)*pose.kneeLift+pose.hop*.56;
   bones[leg+2].rotation.x=-.24*(bones[leg].rotation.x+bones[leg+1].rotation.x);
  }

  const wet=swimBlend,w=surveyorSwimPose(speed,t);
  mesh.rotation.x=L(0,w.bodyPitch,wet);
  mesh.position.y=L(mesh.position.y,WATER-.54+w.bob+w.gain*.35,wet);
  root.position.y=L(root.position.y,0,wet);
  spine.rotation.x=L(spine.rotation.x,-.025+.09*Math.sin(w.cycle),wet);
  neck.rotation.x=L(neck.rotation.x,w.headTilt*.32,wet);
  head.rotation.x=L(0,w.headTilt*.68,wet);
  cloak.rotation.x=L(cloak.rotation.x,-.16+.12*Math.sin(w.cycle-.3),wet);
  for(let i=0;i<2;i++){
   const sign=i?1:-1,arm=5+i*3,leg=11+i*3;
   bones[arm].rotation.x=L(bones[arm].rotation.x,-w.reach,wet);
   bones[arm].rotation.z=L(bones[arm].rotation.z,sign*w.sweep,wet);
   bones[arm+1].rotation.x=L(bones[arm+1].rotation.x,-w.bend,wet);
   bones[leg].rotation.x=L(bones[leg].rotation.x,sign*w.flutter,wet);
   bones[leg+1].rotation.x=L(bones[leg+1].rotation.x,Math.max(0,w.flutter*sign)*.47+.11,wet);
   bones[leg+2].rotation.x=L(bones[leg+2].rotation.x,.31,wet);
  }
  last={gain:pose.gain,cycle:pose.cycle,faceYaw:pose.faceYaw,air,swimming,swimBlend:wet,bodyPitch:mesh.rotation.x,stroke:w.cycle};

 }
 return {root:mesh,tick,state:()=>last??null,bones:bones.length};
}
