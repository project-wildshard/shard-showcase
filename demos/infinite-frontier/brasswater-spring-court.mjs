import * as T from 'three';
import {groundAtWalk,SEED,hash} from './world.mjs';
import {sailWeave,tidalTimber} from './frontier-surface-craft.mjs';
import {brasswater,brasswaterWorld} from './brasswater-basin.mjs';
import {springColumnRows,springCourtY,springFloor,terraceY,bankPathWidth,springWheel} from './brasswater-spring-route.mjs';

const C=x=>new T.Color(x),V=(a,b,c)=>new T.Vector3(a,b,c),L=T.MathUtils.lerp;
const ochre=['#867260','#a58a69','#c4aa82','#b89974','#907961'].map(C);
const tile=['#617971','#43746e','#8a906e','#a88b60','#587978'].map(C);
const cloth=['#476d66','#6d876f','#97744d','#b68e5d','#4b6863'].map(C);
const brass=new T.MeshStandardMaterial({color:'#a7814f',metalness:.53,roughness:.67});
const stone=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
const glazed=new T.MeshStandardMaterial({vertexColors:true,roughness:.68,metalness:.08,side:T.DoubleSide});
const timber=tidalTimber(new T.MeshStandardMaterial({color:'#635342',roughness:.88,side:T.DoubleSide}),{abrasion:.82});
const fabric=sailWeave(new T.MeshStandardMaterial({vertexColors:true,roughness:.87,side:T.DoubleSide}));
const wick=new T.MeshBasicMaterial({color:'#ffdc88'});
const tint=(i,j,arr=ochre)=>arr[Math.floor(hash(i,j,SEED+3321)*arr.length)].clone().multiplyScalar(.86+.29*hash(j,i,SEED+3333));

function lay(root,m,name){
 const P=[],C=[],I=[];
 const set=(p,t)=>{const k=P.length/3;P.push(...p.toArray());C.push(...t.toArray());return k;};
 const draw=(a,b,c,d,t)=>{
  const [k,l,n,m]=[a,b,c,d].map(p=>set(p,t));I.push(k,l,n,k,n,m);
 };
 function bowl(x,y,z,r,n,t,slope=.04){
  const o=set(V(x,y,z),t);
  const edge=[];
  for(let i=0;i<n;i++){
   const a=i/n*Math.PI*2;edge.push(set(V(x+r*Math.cos(a),y+slope,z+r*Math.sin(a)),t));
  }
  for(let i=0;i<n;i++)I.push(o,edge[i],edge[(i+1)%n]);
 }
 const finish=(cast=true)=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();const mesh=new T.Mesh(g,m);mesh.name=name;mesh.castShadow=cast;mesh.receiveShadow=true;root.add(mesh);return mesh;
 };
 return {draw,bowl,finish};
}
function part(root,g,m,pos){
 const o=new T.Mesh(g,m);if(pos)o.position.copy(pos);o.receiveShadow=true;root.add(o);return o;
}
function pole(root,a,b,width,mat,sides=9){
 const d=b.clone().sub(a),o=part(root,new T.CylinderGeometry(width*.86,width,d.length(),sides),mat,a.clone().addScaledVector(d,.5));
 o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o;
}
function natural(u,v){const p=brasswaterWorld(u,v);return groundAtWalk(p.x,p.z);}
function bed(u,v){const p=brasswaterWorld(u,v);return springFloor(p.x,p.z,natural(u,v));}

function terrace(root){
 const p=lay(root,stone,'Spring Court lime-stone and dried bank terraces');
 const floorY=(u,v)=>bed(u,v)+.049;
 let paving=0;
 for(let i=0;i<69;i++){
  const u=L(-211,-163,i/69),U=L(-211,-163,(i+1)/69)-.018;
  for(let j=0;j<36;j++){
   const v=L(-2.65,38.65,j/36),V0=L(-2.65,38.65,(j+1)/36)-.016;
   const palette=j%7===0||i%13===1?tile:ochre;
   p.draw(V(u,floorY(u,v),v),V(U,floorY(U,v),v),V(U,floorY(U,V0),V0),V(u,floorY(u,V0),V0),tint(i,j,palette));paving++;
  }
 }
 const rows=143;
 for(let i=0;i<rows;i++){
  const u=L(-163,-90,i/rows),U=L(-163,-90,(i+1)/rows)-.018;
  for(let j=0;j<8;j++){
   const a=L(18-bankPathWidth,18+bankPathWidth,j/8),b=L(18-bankPathWidth,18+bankPathWidth,(j+1)/8)-.016;
   p.draw(V(u,floorY(u,a),a),V(U,floorY(U,a),a),V(U,floorY(U,b),b),V(u,floorY(u,b),b),tint(i,j,j%7===0?tile:ochre));paving++;
  }
  if(i%9===0)for(const k of [-1,1]){
   const v=18+k*(bankPathWidth-.16),y=bed(u,v),U2=L(-163,-90,Math.min(rows,i+9)/rows),Y=bed(U2,v);
   pole(root,V(u,Math.min(natural(u,v)-.29,y-.82),v),V(u,y+.93,v),.112,timber);
   pole(root,V(u,y+.71,v),V(U2,Y+.71,v),.066,timber);
  }
 }
 for(const v of [-2.68,38.66]){
  const y=springCourtY+.16,lo=Math.min(springCourtY-.39,natural(-166,v)-.23);
  p.draw(V(-210.8,lo,v),V(-162.46,lo,v),V(-162.46,y,v),V(-210.8,y,v),tint(v,21));
 }
 p.finish(true);
 return {paving,bankRampMetres:73};
}
function archwork(root){
 const m=lay(root,stone,'Tapered pillars, rounded arches, and carved voussoirs');
 const W=springCourtY;
 for(const [i,u] of springColumnRows.entries())for(const row of [7.24,34.47]){
  const p=[[0,.60],[.42,.77],[.77,.68],[1.17,.47],[2.72,.44],[4.48,.51],[4.7,.65],[4.88,.73],[5.13,.79]];
  let prev=[];
  for(let j=0;j<p.length;j++){
   const [h,rad]=p[j],q=Array.from({length:11},(_,k)=>V(u+Math.cos(k/11*6.28318)*rad,W+h,row+Math.sin(k/11*6.28318)*rad));
   if(j)for(let k=0;k<11;k++){const l=(k+1)%11;m.draw(prev[k],q[k],q[l],prev[l],tint(j*12+i,k,j%5===0?tile:ochre));}
   prev=q;
  }
 }
 for(let j=0;j<springColumnRows.length-1;j++){
  const u=springColumnRows[j],b=springColumnRows[j+1],ctr=(u+b)/2,rad=(b-u)*.50,h=W+4.54;
  for(const v of [7.24,34.47])for(let k=0;k<22;k++){
   const T=Math.PI*k/22+.002,l=Math.PI*(k+1)/22-.003,p=(r,a,z)=>V(ctr+r*Math.cos(a),h+r*Math.sin(a),v+z);
   const col=tint(k,j,k%7===3?tile:ochre),a=rad-.39,d=rad+.34;
   for(const k of [-.40,.40])m.draw(p(a,T,k),p(d,T,k),p(d,l,k),p(a,l,k),col);
   m.draw(p(a,T,-.40),p(a,l,-.40),p(a,l,.40),p(a,T,.40),col.clone().multiplyScalar(.76));
  }
 }
 m.finish(true);
 for(const [i,u] of springColumnRows.entries()){
  for(const v of [7.25,34.47]){
   const y=springCourtY+4.04;
   part(root,new T.CylinderGeometry(.12,.18,.41,8),wick,V(u,y,v+(v<15?.58:-.58)));
   part(root,new T.ConeGeometry(.24,.16,8),brass,V(u,y+.291,v+(v<15?.58:-.58)));
  }
 }
 return {columns:springColumnRows.length*2,archedBays:(springColumnRows.length-1)*2};
}

function softCanopy(root){
 const p=lay(root,fabric,'Suspended woven awnings and sloping seam ridges');
 const bands=[[7.36,14.47],[14.85,21.36],[22.09,27.96],[28.25,34.36]];
 for(const [i,[lo,hi]] of bands.entries()){
  const width=hi-lo,phase=hash(i,5,SEED+3327)*4.0;
  const heave=(u,v)=>{
   const a=L(-205.66,-164.44,u);
   const x=(.90+.18*Math.sin(u*2.9+phase))*Math.sin(v*Math.PI);
   return V(a,springCourtY+6.88+Math.sin(u*Math.PI*1.1)*.30-x*.81+.10*Math.sin(u*24.4+v*14.*.35),lo+v*width);
  };
  for(let i0=0;i0<36;i0++)for(let j=0;j<14;j++){
   const a=i0/36,b=(i0+1)/36,u=j/14,v=(j+1)/14;
   const c=cloth[i].clone().lerp(cloth[(i+2)%cloth.length],(j%7===6||j===0?.49:.12)*.7).multiplyScalar(.92+.10*Math.sin(i0*.31+j*.78));
   p.draw(heave(a,u),heave(b,u),heave(b,v),heave(a,v),c);
  }
  for(const j of [0,1]){
   const g=new T.CatmullRomCurve3(Array.from({length:36},(_,i)=>heave(i/35,j)));
   part(root,new T.TubeGeometry(g,39,.067,7,false),timber);
  }
 }
 for(const u of springColumnRows)for(const z of [7.36,34.36])pole(root,V(u,springCourtY+5.06,z),V(u,springCourtY+7.0,z),.092,timber);
 p.finish(true);return bands.length;
}

function makeSpring(root){
 const p=lay(root,glazed,'Carved mosaic basin and overflow lip');
 const u=-181.4,v=29.8,y=springCourtY;
 const profile=[[3.71,-.02],[4.14,.21],[4.35,.43],[4.39,.68],[4.20,.92],[3.87,1.01],[3.64,.81],[3.46,.63],[.74,.64]];
 for(let j=0;j+1<profile.length;j++){
  const [a,h0]=profile[j],[b,h1]=profile[j+1];
  for(let i=0;i<54;i++){
   const th=i/54*6.283185,l=(i+1)/54*6.283185;
   const q=(r,a,h)=>V(u+r*Math.sin(a),y+h,v+r*Math.cos(a)),q0=tint(i+3,j,j%3===1?tile:ochre);
   p.draw(q(a,th,h0),q(a,l,h0),q(b,l,h1),q(b,th,h1),q0);
  }
 }
 p.finish(true);
 const column=part(root,new T.LatheGeometry([[.26,.53],[.76,.58],[.88,.82],[.61,1.05],[.39,1.44],[.42,2.48],[.71,2.63],[.61,2.83],[.0,2.87]].map(([a,b])=>new T.Vector2(a,b)),38),brass,V(u,y,v));
 column.castShadow=true;
 const poolMat=new T.ShaderMaterial({
  uniforms:{clock:{value:0},fill:{value:0}},
  vertexShader:`varying vec2 uvPool; void main(){uvPool=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float clock,fill;varying vec2 uvPool; void main(){
   vec2 q=uvPool-.5;float r=length(q),sw=sin(r*182.-clock*5.3+sin(q.x*17.5+q.y*14.2)*.71);
   float sr=sin(q.x*25.+q.y*26.-clock*.41)*.12+.53;
   vec3 col=mix(vec3(.30,.29,.19),vec3(.043,.21,.183),fill);
   col+=vec3(.08,.17,.11)*max(0.,sw*.41)*fill;
   col+=vec3(.053,.086,.058)*sr;
   gl_FragColor=vec4(col,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 });
 const platter=part(root,new T.CircleGeometry(3.67,64).rotateX(-Math.PI*.5),poolMat,V(u,y+.677,v));
 const pos=[],params=[];
 for(let k=0;k<425;k++){
  pos.push(u,y+.63,v);
  params.push(hash(k,76,SEED+3337),hash(k,93,SEED+3339),hash(k,129,SEED+3343));
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('grain',new T.Float32BufferAttribute(params,3));
 const m=new T.ShaderMaterial({uniforms:{clock:{value:0},fill:{value:0},height:{value:560}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec3 grain;uniform float clock,fill,height;varying float mist;
   void main(){
    float a=grain.y*6.283185;
    float s=fract(grain.x+clock*(.63+.21*grain.z));
    float s2=s*s;
    vec3 q=position+vec3(cos(a)*(.38+2.96*s),2.12+1.62*s-3.72*s2,sin(a)*(.38+2.96*s));
    vec4 p=modelViewMatrix*vec4(q,1.);
    gl_PointSize=clamp((.054+.055*grain.z)*height/max(-p.z,.15),1.,5.);
    mist=fill*.45*(1.-smoothstep(.89,1.,s));
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`varying float mist;void main(){vec2 u=gl_PointCoord-.5;float a=1.-smoothstep(.12,.49,length(u));gl_FragColor=vec4(.59,.91,.83,a*mist);}`
 });
 const spout=new T.Points(g,m);root.add(spout);spout.frustumCulled=false;spout.visible=false;
 const leverV=springWheel.v-1.72,base=V(springWheel.u,y,leverV);
 pole(root,base,base.clone().add(V(0,1.31,0)),.19,brass);
 const wheel=part(root,new T.TorusGeometry(.41,.049,8,31),brass,base.clone().add(V(0,1.41,.09)));
 let fill=0;
 return {tick(t,dt,enabled,H){fill=L(fill,enabled?1:0,Math.min(1,dt*1.93));
  m.uniforms.clock.value=poolMat.uniforms.clock.value=t;m.uniforms.fill.value=poolMat.uniforms.fill.value=fill;m.uniforms.height.value=H;
  spout.visible=fill>.08;wheel.rotation.z=fill*1.52;},state:()=>fill};
}
export function buildSpringCourt(){
 const root=new T.Group();root.name='Brasswater Spring Court';root.position.set(brasswater.x,0,brasswater.z);root.rotation.y=.35;
 const path=terrace(root),arches=archwork(root),canopies=softCanopy(root),spring=makeSpring(root);
 return {root,spring,receipt:{...path,...arches,canopies,springEffect:'animated water arc'}};
}
