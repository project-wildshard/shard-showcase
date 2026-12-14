import {tidalTimber,sailWeave} from './frontier-surface-craft.mjs';
import * as T from 'three';
import {SEED,WATER,hash,groundAtWalk} from './world.mjs';
import {quay,quayDeck,pierLeft,pierRight,fromQuay,berth,toQuay,waterLift} from './blackglass-skiff-route.mjs';
const M=(color,roughness=.85,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const V=(x,y,z)=>new T.Vector3(x,y,z);
const cord=M('#8e7d56'),bronze=M('#a78349',.49,.61),pitch=M('#313330'),oak=tidalTimber(M('#8c633b'),{abrasion:.7}),tarp=M('#5c6863');
const woodPal=['#6d513b','#855d3d','#74583e','#9b7650','#795f47','#605343'].map(c=>new T.Color(c));
const waxed=tidalTimber(new T.MeshStandardMaterial({vertexColors:true,roughness:.81,side:T.DoubleSide}),{abrasion:.79});
const twill=sailWeave(new T.MeshStandardMaterial({vertexColors:true,roughness:.83,side:T.DoubleSide}));
function craft(root,g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.receiveShadow=true;root.add(o);return o;}
function spindle(root,a,b,r,material,ends=r){
 const d=b.clone().sub(a),p=a.clone().addScaledVector(d,.5);
 const o=craft(root,new T.CylinderGeometry(ends,r,d.length(),9),material,p.x,p.y,p.z);
 o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o;
}
function ring(root,r,w,m,x,y,z){
 return craft(root,new T.TorusGeometry(r,w,7,43),m,x,y,z);
}
function meshData(label,mat,root){
 const P=[],C=[],I=[];
 const add=(p,c)=>{const o=P.length/3;P.push(p.x,p.y,p.z);C.push(...c.toArray());return o;};
 const quad=(a,b,c,d)=>I.push(a,b,c,a,c,d);
 const bake=()=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  g.computeVertexNormals();const o=craft(root,g,mat);o.name=label;return o;
 };
 return {add,quad,bake};
}
export function makeBlackglassPier(){
 const root=new T.Group();
 root.position.set(quay.x,0,quay.z);root.rotation.y=quay.yaw;
 const deck=meshData('Adzed timber deck and ramp',waxed,root);
 function boards(start,end,left,right,seed){
  const n=Math.ceil((end-start)/.32),d=(end-start)/n;
  for(let i=0;i<n;i++){
   const z=start+i*d+.007,z2=z+d-.014,blend=.11*(hash(i,seed,SEED)-.5);
   const t=woodPal[Math.floor(hash(seed,i,SEED+13)*woodPal.length)].clone().multiplyScalar(.94+.14*hash(i,seed,SEED+14));
   const L=typeof left==='function'?left:()=>left,R=typeof right==='function'?right:()=>right;
   const row=[[L(z),z],[R(z),z+blend],[R(z2),z2+blend],[L(z2),z2]],top=row.map(([x,z])=>deck.add(V(x,quayDeck(z),z),t));
   const hem=row.map(([x,z])=>deck.add(V(x,quayDeck(z)-.097,z),t.clone().multiplyScalar(.66)));
   deck.quad(top[3],top[2],top[1],top[0]);
   for(let a=0;a<4;a++){const b=(a+1)%4;deck.quad(top[a],top[b],hem[b],hem[a]);}
  }
 }
 boards(-12.4,28,pierLeft,pierRight,3419);boards(14.4,24.4,2.64,3.65,9211);deck.bake().castShadow=true;
 for(let v=5.6;v<=26;v+=3.7){
  const floor=quayDeck(v);
  for(const u of [-2.23,2.24]){
   const p=fromQuay(u,v),seat=groundAtWalk(p.x,p.z)-.48;
   const head=floor+((u>0&&v>=13&&v<25)?.24:.82);
   spindle(root,V(u,seat,v),V(u+.06,head,v+.03),.153,pitch,.126);
   for(const offset of [.08,.19,.30]){
    const o=ring(root,.169,.032,cord,u,head-offset,v);o.rotation.x=Math.PI*.5;
   }
   const next=Math.min(v+3.64,27.8);
   const beam=craft(root,new T.BoxGeometry(.20,.28,next-v+.10),oak,u,(floor+quayDeck(next))*.5-.24,(v+next)*.5);
   beam.rotation.x=Math.atan2(floor-quayDeck(next),next-v);
   if(v<-1||u<0||v<12||v>24){
    const y0=floor+.61,y1=quayDeck(next)+.55;
    const line=new T.CatmullRomCurve3([V(u,y0,v),V(u,(y0+y1)*.5-.181,(v+next)*.5),V(u,y1,next)]);
    craft(root,new T.TubeGeometry(line,11,.025,5,false),cord);
   }
  }
  spindle(root,V(-2.61,floor-.37,v),V(2.86,floor-.37,v),.124,pitch);
  const stay=fromQuay(2.24,v);
  if(floor>groundAtWalk(stay.x,stay.z)+2)
   spindle(root,V(-2.22,floor-2.14,v),V(2.27,floor-.33,v),.109,oak);
 }
 for(const [u,v] of [[-1.78,6.8],[-1.72,7.71],[-1.81,9.06],[-1.81,21.9]]){
  const floor=quayDeck(v),barrel=craft(root,new T.LatheGeometry([[.3,0],[.36,.10],[.427,.33],[.407,.53],[.34,.74],[.32,.78]].map(([x,y])=>new T.Vector2(x,y)),13),oak,u,floor,v);
  barrel.castShadow=true;
  for(const [z,r] of [[.155,.39],[.623,.384]]){
   const o=ring(root,r,.03,bronze,u,floor+z,v);o.rotation.x=Math.PI*.5;
  }
  craft(root,new T.CylinderGeometry(.32,.32,.038,14),pitch,u,floor+.772,v);
 }
 for(const [u,v,h] of [[-2.36,12,3.10],[2.36,2,2.8],[-2.37,23,2.85]]){
  const f=quayDeck(v);
  spindle(root,V(u,f,v),V(u,f+h,v),.117,pitch,.087);
  spindle(root,V(u,f+h-.09,v),V(u+.47,f+h-.09,v),.058,pitch);
  const lantern=craft(root,new T.CylinderGeometry(.123,.175,.43,8),new T.MeshBasicMaterial({color:'#f3ba6a'}),u+.46,f+h-.35,v);
  craft(root,new T.ConeGeometry(.22,.18,8),bronze,u+.46,f+h-.086,v);
  for(let i=0;i<6;i++){
   const a=i/6*Math.PI*2;
   spindle(root,V(u+.46+.17*Math.cos(a),f+h-.53,v+.17*Math.sin(a)),V(u+.46+.123*Math.cos(a),f+h-.16,v+.123*Math.sin(a)),.014,pitch);
  }
 }
 return root;
}

const profile=[[-3.77,.194,.30],[-3.31,.52,.21],[-2.58,1.08,.06],[-1.11,1.38,0],[.35,1.36,.025],[1.76,1.08,.14],[2.91,.66,.33],[3.74,.24,.71],[4.04,.022,.98]];
function beamAt(z){
 for(let i=1;i<profile.length;i++){
  const a=profile[i-1],b=profile[i];if(z>b[0])continue;
  const t=T.MathUtils.clamp((z-a[0])/(b[0]-a[0]),0,1);
  const u=t*t*(3-2*t);
  return [T.MathUtils.lerp(a[1],b[1],u),T.MathUtils.lerp(a[2],b[2],u)];
 }
 return profile.at(-1).slice(1);
}
function hullPoint(i,k,sign,inner=false){
 const z=-3.77+7.81*i/76,[w,stem]=beamAt(z),t=k/11;
 const x=w*Math.sin(t*Math.PI*.49)-(inner?.070*t:0);
 const y=-.52+stem*.94+Math.pow(t,1.39)*(1.12-.34*stem)+(inner?.071:0);
 return V(x*sign,y,z);
}
export function makeBlackglassSkiff(){
 const root=new T.Group();root.name='Blackglass spritsail skiff';
 const hull=meshData('Lofted clinker strakes, interior and exterior',waxed,root);
 for(const sign of [-1,1])for(const inner of [false,true]){
  const rows=[];
  for(let k=0;k<12;k++){
   const r=[];rows.push(r);
   for(let i=0;i<=76;i++){
    const p=hullPoint(i,k,sign,inner);
    const tone=new T.Color(k<4&&!inner?'#463a2e':inner?'#a57442':'#75523a').lerp(woodPal[(k+2)%6],.32).multiplyScalar(.89+hash(i,k,117841)*.13);
    r.push(hull.add(p,tone));
    if(i&&k)hull.quad(rows[k-1][i-1],r[i-1],r[i],rows[k-1][i]);
   }
  }
  if(!inner){
   for(const k of [4,7,10,11]){
    const path=new T.CatmullRomCurve3(Array.from({length:39},(_,i)=>hullPoint(i*2,k,sign)));
    craft(root,new T.TubeGeometry(path,76,k===11?.059:.016,6,false),k===7?bronze:pitch);
   }
  }
 }
 hull.bake().castShadow=true;
 for(let i=0;i<13;i++){
  const z=-2.99+i*.43,[w]=beamAt(z);
  const board=craft(root,new T.BoxGeometry(w*1.68,.083,.394),i%3?oak:pitch,0,-.03,z);
  board.castShadow=true;
  if(i%4===0){
   craft(root,new T.BoxGeometry(.25,.123,.06),bronze,0,.004,z);
  }
 }
 for(const z of [-2.24,-1.36,.91,2.12]){
  const [w]=beamAt(z);craft(root,new T.BoxGeometry(w*1.69,.11,.32),oak,0,.34,z);
 }
 for(const sign of [-1,1])for(const z of [-2.58,-1.33,.69,2.41]){
  const [w]=beamAt(z);spindle(root,V(sign*w*.48,.015,z),V(sign*w*.91,.52,z),.045,oak);
 }
 spindle(root,V(0,-.29,.44),V(.064,7.42,.17),.109,oak,.051);
 spindle(root,V(-.49,1.24,-2.83),V(.37,1.83,2.55),.068,oak,.046);
 spindle(root,V(-.27,2.04,-2.71),V(.39,6.93,1.01),.057,oak,.041);

 const sails=meshData('Shaped ochre linseed canvas with reefed draw',twill,root);
 const sail=(t,v)=>{
  const a=V(.31,1.86,2.35).lerp(V(.29,6.93,1.05),v);
  const b=V(-.52,1.47,-2.94).lerp(V(-.12,4.13,-1.99),v);
  return a.lerp(b,t).add(V(-.92*Math.sin(Math.PI*t)*Math.sin(Math.PI*v*.91),-.18*Math.sin(t*Math.PI)*v,.16*Math.sin(v*Math.PI)*t));
 };
 const rows=26,cols=28,S=[];
 for(let i=0;i<=rows;i++){
  const r=[];S.push(r);
  for(let j=0;j<=cols;j++){
   const u=j/cols,v=i/rows,p=sail(u,v),sel=i===0||j===0||i===rows||j===cols||j===7||j===20;
   const band=(u>.15&&u<.24)||(u>.73&&u<.84);
   const c=new T.Color(sel?'#805638':band?'#744234':'#be8d59').multiplyScalar(.89+.17*hash(i,j,98154));
   r.push(sails.add(p,c));
   if(i&&j)sails.quad(r[j-1],r[j],S[i-1][j],S[i-1][j-1]);
  }
 }
 sails.bake().castShadow=true;
 const knots=[sail(0,1),sail(1,1),sail(0,0),sail(1,0)];
 for(const [i,p] of knots.entries()){
  const q=[V(.064,7.42,.17),V(.39,6.93,1.01),V(.37,1.83,2.33),V(-.25,.47,-2.88)][i];
  const line=new T.CatmullRomCurve3([p,p.clone().lerp(q,.5).add(V(.02,-.09,.03)),q]);
  craft(root,new T.TubeGeometry(line,13,.021,6,false),cord);
 }
 for(const b of [V(-1.07,.52,-1.26),V(1.10,.55,-1.24),V(0,.53,3.46)])spindle(root,V(.06,6.95,.22),b,.023,cord);
 const tiller=craft(root,new T.BoxGeometry(.155,.09,1.42),oak,0,.78,-3.38);
 const rudder=craft(root,new T.BoxGeometry(.17,1.31,.88),pitch,0,-.112,-3.86);
 const flag=craft(root,new T.PlaneGeometry(.72,.38,6,3),tarp,.08,7.02,-.21);
 flag.rotation.y=Math.PI*.5;
 const wakeGeo=new T.PlaneGeometry(2,1,2,27).rotateX(-Math.PI*.5);
 const wakeMat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{pace:{value:0},clock:{value:0}},
  vertexShader:`varying vec2 uvWake;void main(){uvWake=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 uvWake;uniform float pace,clock;void main(){
   vec2 p=uvWake;float t=1.-p.y;float branch=abs(abs(p.x-.5)-(.023+.41*t));
   float r=sin(t*88.-clock*4.4+sin(p.x*55.+t*13.))*sin(p.x*43.+t*61.);
   float foam=exp(-branch*branch/(.00024+t*.0014))*(.26+.63*max(0.,r))+.16*exp(-abs(p.x-.5)*9.)*(1.-t);
   gl_FragColor=vec4(.81,.92,.91,foam*(1.-t)*(1.-t)*pace);
  }`
 });
 const wake=craft(root,wakeGeo,wakeMat,0,-.014,-17);
 wake.scale.set(5.7,1,26);wake.renderOrder=2;
 function update(x,z,yaw,t,speed=0,rudderTurn=0){
  root.position.set(x,WATER+waterLift(x,z,t),z);
  root.rotation.set(Math.sin(t*1.37+z*.034)*.026,yaw,Math.sin(t*1.87+x*.051)*.029-rudderTurn*.065,'YXZ');
  tiller.rotation.y=-rudderTurn*.32;rudder.rotation.y=rudderTurn*.31;
  wake.visible=speed>1.4;wakeMat.uniforms.pace.value=T.MathUtils.clamp(speed/19,0,.93);wakeMat.uniforms.clock.value=t;
 }
 update(berth.x,berth.z,quay.yaw,0);
 return {root,update};
}
