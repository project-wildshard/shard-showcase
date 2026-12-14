import * as T from 'three';
import {thermalOutline,thermalPools,thermalWorld,thermalSurvey} from './whitecrown-thermal-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),tau=Math.PI*2;
const mineral=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
const oil=new T.MeshStandardMaterial({color:'#664434',roughness:.87});
const brass=new T.MeshStandardMaterial({color:'#b78d53',roughness:.48,metalness:.7});
function layeredStones(root,f){
 const p=[],c=[],tri=[],steps=132;
 const ledges=[1.005,1.052,1.095,1.158,1.2,1.236,1.281],tones=['#fff1c6','#d6bb8b','#9f6640','#e8be81','#cb9162','#ead7b3','#837263'].map(C);
 for(let i=0;i<=steps;i++){
  const a=i/steps*tau,k=thermalOutline(f,a);
  for(let j=0;j<ledges.length;j++){
   const r0=k*(ledges[j]+.013*Math.sin(a*9+j*.9)+.011*Math.cos(a*17+j*1.8)),s=thermalWorld(f,Math.cos(a)*r0,Math.sin(a)*r0);
   const base=groundAtWalk(s.x,s.z),y=base+(j===0?.36:j===1?.48:j===2?.29:.17)*(.78+.22*Math.sin(a*3+j));
   p.push(s.x,y,s.z);c.push(...tones[j].clone().multiplyScalar(.85+.28*hash(i,j,761385)).toArray());
   if(i&&j){const A=i*ledges.length+j,B=A-ledges.length;tri.push(B-1,A-1,B,B,A-1,A);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(tri);
 g.computeVertexNormals();const m=new T.Mesh(g,mineral);m.receiveShadow=true;root.add(m);
}
function thermalWater(root,f,clock){
 const p=[f.x,f.y,f.z],uv=[0,0],ids=[],n=126;
 for(let i=0;i<=n;i++){
  const a=i/n*tau,r=thermalOutline(f,a)*1.04,u=Math.cos(a)*r,v=Math.sin(a)*r,q=thermalWorld(f,u,v);
  p.push(q.x,f.y,q.z);uv.push(u,v);if(i)ids.push(0,i+1,i);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('thermalUv',new T.Float32BufferAttribute(uv,2)).setIndex(ids);
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{thermalClock:clock,blue:{value:C(['#3ca3a4','#28a89f','#419b88'][f.tone])}},
  vertexShader:`attribute vec2 thermalUv;varying vec2 r;void main(){r=thermalUv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float thermalClock;uniform vec3 blue;varying vec2 r;void main(){
   float a=atan(r.y,r.x),l=length(r)/(1.+.11*sin(a*3.+.49)+.045*sin(a*7.-1.18));
   float g=.52+.25*sin(36.*r.x+24.*r.y-thermalClock*2.+2.4*cos(7.7*r.y))+.11*sin(69.*r.y-51.*r.x-thermalClock*1.65);
   float rim=smoothstep(.56,1.04,l);
   vec3 v=mix(blue*vec3(.40,.59,.70),blue*vec3(1.26,1.22,1.1),rim+.13*g);
   v=mix(v,vec3(.57,.70,.48),rim*rim*.61);
   gl_FragColor=vec4(v+vec3(.10,.13,.12)*smoothstep(.65,.83,g),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`});
 const m=new T.Mesh(g,mat);m.name='Shallow geothermal mineral water';root.add(m);
}
function steam(root,clock){
 const p=[],sizes=[],seeds=[];
 for(const [j,f] of thermalPools.entries())for(let i=0;i<46;i++){
  const a=(i*.6180339887%1)*tau,r=.13+.67*hash(i,j,794712),q=thermalWorld(f,r*Math.cos(a),r*Math.sin(a));
  p.push(q.x,f.y+.26,q.z);sizes.push(1.8+3.2*hash(i,j,794718));seeds.push(hash(i,j,794723));
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('span',new T.Float32BufferAttribute(sizes,1)).setAttribute('salt',new T.Float32BufferAttribute(seeds,1));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{thermalClock:clock,pixel:{value:600}},
  vertexShader:`uniform float thermalClock,pixel; attribute float span,salt;varying float age,seed;
  void main(){age=fract(thermalClock/(9.+salt*4.)+salt);seed=salt;
  vec3 p=position+vec3(age*(2.+salt*4.),age*(6.+7.*salt),age*(3.+2.*salt));
  vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(span*(.43+age)*pixel/max(2.,-q.z),1.,92.);}`,
  fragmentShader:`varying float age,seed;void main(){vec2 p=gl_PointCoord-.5;float s=dot(p,p);
   float edges=(1.-smoothstep(.06,.249,s))*(.88+.12*sin(p.x*14.+p.y*12.+seed*9.));
   gl_FragColor=vec4(.88,.92,.93,edges*min(1.,age*8.)*pow(1.-age,1.38)*.27);}`});
 const out=new T.Points(g,m);out.frustumCulled=false;root.add(out);return m;
}
export function buildWhitecrownThermals(){
 const root=new T.Group(),clock={value:0};
 for(const f of thermalPools){layeredStones(root,f);thermalWater(root,f,clock);}
 const p=thermalSurvey,y=groundAtWalk(p.x,p.z),post=new T.Mesh(new T.CylinderGeometry(.17,.24,2.45,12),oil);
 post.position.copy(V(p.x,y+1.05,p.z));root.add(post);const head=new T.Mesh(new T.TorusGeometry(.23,.035,8,25),brass);
 head.position.copy(V(p.x,y+2.31,p.z));root.add(head);
 const mat=steam(root,clock);
 return {root,receipt:{pools:3,steamSources:138},update(t,pixel){clock.value=t;mat.uniforms.pixel.value=pixel;}};
}
