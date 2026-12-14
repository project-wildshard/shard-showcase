import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
export const signal={x:9912,z:8100};
const h=(x,z)=>groundAtWalk(signal.x+x,signal.z+z);
signal.base=Math.min(...[[-6,-6],[-6,6],[6,6],[6,-6],[0,0]].map(([x,z])=>h(x,z)))-.48;
signal.lens=31.3;
export const station={x:signal.x-7.38,z:signal.z-3.6,y:h(-7.38,-3.6)};
export const signalEntry={x:signal.x-37,z:signal.z-16.4,yaw:Math.atan2(29.62,12.8),pitch:.105};
export const signalVisibleSeat={x:signal.x-67,z:signal.z-13,yaw:Math.atan2(67,13)+.24,pitch:.07};
export const atSignal=(x,z)=>Math.hypot(x-station.x,z-station.z)<2.9;
export const signalCanAdvance=(x,z)=>Math.hypot(x-signal.x,z-signal.z)>6.45;
const TAU=Math.PI*2;
const mat=(rgb,r=.87,m=0)=>new T.MeshStandardMaterial({color:rgb,roughness:r,metalness:m});
const textureRock=new T.MeshStandardMaterial({color:'#aaa28e',roughness:.92});
textureRock.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 wallSeat;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n wallSeat=position;');
 s.fragmentShader=`varying vec3 wallSeat;
 float ashHash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.1137,.1379));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float ash(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ashHash(i),ashHash(i+vec2(1,0)),f.x),mix(ashHash(i+vec2(0,1)),ashHash(i+1.),f.x),f.y);}
 `+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 float a=atan(wallSeat.x,wallSeat.z)*11.46;
 float y=wallSeat.y+ash(vec2(a*.81,wallSeat.y*.24))*.19;
 float course=fract(y/.48),r=floor(y/.48);
 float along=fract(a+mod(r,2.)*.49);
 float mortar=min(smoothstep(.013,.055,along),smoothstep(.012,.066,course));
 float ashNoise=ash(vec2(a*2.5,wallSeat.y*3.2));
 float stain=ash(vec2(a*.13,wallSeat.y*.13+3.));
 diffuseColor.rgb*=mix(.52,.79+.18*ashNoise+.21*stain,mortar);
 `);
};
export function buildBlackglassSignal(){
 const root=new T.Group();root.position.set(signal.x,signal.base,signal.z);
 const green=mat('#436d61',.72,.34),copper=mat('#853f2c',.57,.43),iron=mat('#3d3330',.81,.48),arch=mat('#a19a83'),limestone=mat('#c0bca5'),black=mat('#211f1c'),glass=new T.MeshStandardMaterial({color:'#e6ddbc',roughness:.22,metalness:.16,transparent:true,opacity:.20,depthWrite:false,side:T.DoubleSide});
 const emit=new T.MeshBasicMaterial({color:'#fff2a3'});
 const make=(g,m,x=0,y=0,z=0,p=root)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.receiveShadow=true;p.add(o);return o;};
 const lathe=(list,m,n=96,x=0,z=0)=>make(new T.LatheGeometry(list.map(([r,y])=>new T.Vector2(r,y)),n),m,x,0,z);
 const ring=(radius,y,tube,m)=>{const o=make(new T.TorusGeometry(radius,tube,8,74),m,0,y,0);o.rotation.x=Math.PI*.5;return o;};
 const bar=(from,to,r,m,n=7,parent=root)=>{
  const a=new T.Vector3(...from),b=new T.Vector3(...to),v=b.clone().sub(a),p=a.clone().addScaledVector(v,.5);
  const o=make(new T.CylinderGeometry(r*.96,r,v.length(),n),m,p.x,p.y,p.z,parent);
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;
 };
 const shell=lathe([[6.1,-.28],[6.18,.36],[5.64,.72],[5.23,1.18],[5.14,3.7],[4.76,5.6],[4.21,11.1],[3.85,18.1],[3.63,24.8],[3.85,26.8],[4.22,27.3],[4.7,27.9],[4.81,28.45]],textureRock);
 shell.castShadow=true;
 lathe([[6.1,.40],[6.1,.72],[5.54,.77],[5.48,.82]],arch);
 for(const [r,y] of [[5.08,3.9],[4.38,9.04],[3.95,15.5],[3.60,23.1],[3.76,25.9]]){
  ring(r,y,.14,arch);ring(r+.025,y+.20,.073,limestone);
 }
 lathe([[4.59,27.57],[5.13,27.84],[5.14,28.28],[4.99,28.58],[3.51,28.58],[3.47,28.31]],limestone);
 const bounds=[];
 for(let i=0;i<12;i++){
  const a=i/12*TAU+Math.PI*.044,dx=Math.sin(a),dz=Math.cos(a),at=(r,y)=>[dx*r,y,dz*r];
  if(i%2===0){
   const cheek=make(new T.BoxGeometry(.58,3.1,1.1),arch,dx*4.95,2.1,dz*4.95);
   cheek.rotation.y=a;cheek.castShadow=true;
   bar(at(5.61,.67),at(5.2,3.55),.21,arch);
  }
  const ra=4.77,b=(i+.5)/12*TAU+Math.PI*.044;
  const q=[Math.sin(b)*ra,29.2,Math.cos(b)*ra];
  bar(at(ra,28.36),at(ra,29.95),.077,iron);
  bar(at(ra,28.73),q,.032,iron);bar(at(ra,29.64),q,.032,iron);
  bar(at(3.37,28.27),at(3.29,34.17),.102,iron,10);
  const cor=make(new T.BoxGeometry(.46,.73,.90),limestone,dx*4.18,27.49,dz*4.18);
  cor.rotation.y=a;bounds.push([dx,dz]);
 }
 for(const y of [28.81,29.35,29.95])ring(4.77,y,.062,iron);
 ring(3.36,29.36,.104,copper);ring(3.32,31.81,.12,copper);ring(3.29,33.66,.11,copper);
 const gl=make(new T.CylinderGeometry(3.29,3.37,4.53,24,1,true),glass,0,31.72);
 gl.renderOrder=1;
 lathe([[3.22,33.97],[3.68,34.03],[3.77,34.47],[3.40,35.06],[2.96,35.67],[2.47,36.43],[1.85,37.37],[1.09,38.39],[.53,39.11],[.19,39.45],[0,39.55]],green);
 for(let i=0;i<16;i++){
  const t=i/16*TAU;
  const p=[[3.66,34.31],[3.15,35.51],[2.49,36.46],[1.83,37.39],[1.08,38.41],[.39,39.32]].map(([r,y])=>[Math.sin(t)*r,y,Math.cos(t)*r]);
  for(let j=1;j<p.length;j++)bar(p[j-1],p[j],.088,copper);
 }
 for(const [r,y] of [[3.73,34.38],[3.48,34.95],[.42,39.35]])ring(r,y,.10,copper);
 const fin=make(new T.SphereGeometry(.22,12,8),copper,0,40.42);fin.scale.set(.75,1.35,.75);
 bar([0,39.42,0],[0,40.78,0],.073,iron);
 const lens=new T.Group();lens.position.y=signal.lens;root.add(lens);
 const lensScale=make(new T.SphereGeometry(.63,18,12),emit,0,0,0,lens);lensScale.scale.y=1.69;
 const o=make(new T.TorusGeometry(.94,.073,8,32),copper,0,0,0,lens);o.rotation.x=Math.PI*.5;
 const beam=new T.Mesh(new T.CylinderGeometry(7,.74,165,16,1,true),new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  vertexShader:`varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 u;void main(){float q=pow(sin(6.283185*u.x)*.5+.5,2.);gl_FragColor=vec4(1.,.77,.42,.08*(1.-u.y)*(.45+.55*q));}`
 }));
 beam.position.z=82.5;beam.rotation.x=Math.PI*.5;beam.renderOrder=2;lens.add(beam);
 const gx=station.x-signal.x,gz=station.z-signal.z,gy=station.y-signal.base;
 make(new T.CylinderGeometry(.32,.52,1.31,10),iron,gx,gy+.57,gz);
 const wheel=make(new T.TorusGeometry(.39,.044,8,28),copper,gx-.17,gy+1.38,gz);
 wheel.rotation.y=Math.PI*.42;
 for(let i=0;i<5;i++){
  const a=TAU*i/5;
  bar([gx-.17,gy+1.38,gz],[gx-.17+Math.sin(a)*.13,gy+1.38+Math.cos(a)*.39,gz+Math.sin(a)*.36],.022,iron);
 }
 for(let i=0;i<5;i++){
  const y=5.3+i*4.55,r=4.69-i*.322;
  const a=Math.PI*1.44+i*.016;
  const v=make(new T.BoxGeometry(.36,1.18,.25),black,Math.sin(a)*r,y,Math.cos(a)*r);
  v.rotation.y=a;
 }
 function tick(t,on){lens.visible=on;lens.rotation.y=t*.228+.82;wheel.rotation.z=on?t*.115:0;}
 tick(0,false);return {root,tick};
}
