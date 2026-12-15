import * as T from 'three';
import {buildOpalPierCargo} from './opal-pier-cargo.mjs';
import {OPAL_REED_PIER,opalPierLocal,opalPierPoint} from './opal-reed-pier-field.mjs';
import {groundAtWalk,hash} from './world.mjs';
const O=OPAL_REED_PIER,R=(a,b)=>hash(a,b,871201);
const warm=['#ac8a58','#806752','#9c8262','#ad8d66','#64574a','#bca57a','#8a8768'].map(c=>new T.Color(c));
const clothInk=['#ad633d','#d4bc83','#31605b'].map(c=>new T.Color(c));
const cap=(a,b,s)=>{const u=Math.max(0,Math.min(1,(s-a)/(b-a)));return u*u*(3-2*u);};
const width=s=>2.45+3.54*cap(64,80,s);
let heights;
export function opalPierY(s){
 if(!heights){
  heights=Array.from({length:116},(_,n)=>{
   const t=.75*n,local=width(t)*.86;
   const us=[-local,0,local].map(i=>{const p=opalPierPoint(t,i);return groundAtWalk(p.x,p.z);});
   return Math.max(O.waterY+1.85,Math.max(...us)+.17);
  });
 }
 const q=Math.max(0,Math.min(114.999,s/.75)),k=Math.floor(q),f=q-k;
 return heights[k]*(1-f)+heights[k+1]*f;
}
export const opalPierNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<940;
export function opalPierFloor(x,z,native,current=Infinity){
 if(Math.hypot(x-O.x,z-O.z)>94)return native;
 const p=opalPierLocal(x,z),y=opalPierY(p.s);
 if(p.s<-.7||p.s>O.span||Math.abs(p.v)>width(p.s)||current<y-.68)return native;
 return Math.max(y,native);
}
export function opalPierClear(state,x,z){
 if(Math.hypot(x-O.x,z-O.z)>100)return true;
 const a=opalPierLocal(state.x,state.z),b=opalPierLocal(x,z);
 if(a.s<5.5||a.s>O.span||Math.abs(a.v)>width(a.s)+.01||Math.abs(state.y-opalPierY(a.s))>.58)return true;
 return b.s<1||(b.s<O.span-.06&&Math.abs(b.v)<width(b.s)-.07);
}
export function buildOpalPier(){
 const root=new T.Group();root.name='Opal · Reed Pier';root.position.set(O.x,0,O.z);
 const P=[],C=[],I=[],cloth=[],clothColor=[],clothIndices=[],rope=[];
 const tint=(i,k)=>warm[k].clone().multiplyScalar(.88+.23*R(i,k));
 function insert(A,s,v,y){const p=opalPierPoint(s,v);A.push(p.x-O.x,y,p.z-O.z);}
 function face(a,b,c,d,ink){const j=P.length/3;for(const p of [a,b,c,d]){insert(P,...p);C.push(...ink.toArray());}I.push(j,j+1,j+2,j,j+2,j+3);}
 function box(s,v,y,l,d,h,k,id){
  const S=[[s-l,v-d],[s+l,v-d],[s+l,v+d],[s-l,v+d]],low=S.map(([s,t])=>[s,t,y]),up=S.map(([s,t])=>[s,t,y+h]);
  for(let i=0;i<4;i++){const j=(i+1)%4;face(low[i],low[j],up[j],up[i],tint(i+id,k));}
  face(up[0],up[1],up[2],up[3],tint(id,k));
 }
 let planks=0,legs=0,rails=0;
 for(let i=0;i<Math.ceil(O.span/.61);i++){
  const a=i*.61,b=Math.min(a+.588,O.span),w=width(a)-.045,y=opalPierY(a),z=opalPierY(b),tint0=tint(i,i%9===0?3:1+i%2);
  face([a,-w,y],[b,-w,z],[b,w,z],[a,w,y],tint0);planks++;
  for(const side of [-1,1])face([a,w*side,y],[b,w*side,z],[b,w*side,z-.18],[a,w*side,y-.18],tint(i+4,4));
 }
 for(let s=5.9;s<85;s+=5.92){
  const y=opalPierY(s),w=width(s)-.27;
  for(const sign of [-1,1]){
   const v=sign*w,p=opalPierPoint(s,v),floor=groundAtWalk(p.x,p.z)-.46;
   if(y>floor){box(s,v,floor,.115,.145,y-floor+.99,4,s*10);legs++;}
   const n=Math.min(85,s+5.88),other=sign*(width(n)-.27);
   for(const h of [.41,.94]){
    face([s,v,y+h],[n,other,opalPierY(n)+h],[n,other,opalPierY(n)+h+.085],[s,v,y+h+.085],tint(s*10,3));rails++;
   }
  }
 }
 for(const s of [68,75.1,83]){
  for(const v of [-(width(s)-.35),width(s)-.35])box(s,v,opalPierY(s)-.20,.12,.12,3.25,4,s*3);
  const y=opalPierY(s)+2.76;
  face([s-.12,-4.66,y],[s-.12,4.66,y],[s-.12,4.66,y+.21],[s-.12,-4.66,y+.21],tint(s*10,1));
  face([s+.14,-4.66,y],[s+.14,4.66,y],[s+.14,4.66,y+.21],[s+.14,-4.66,y+.21],tint(s*10,2));
  face([s-.12,-4.66,y],[s-.12,4.66,y],[s+.14,4.66,y],[s+.14,-4.66,y],tint(s*10,4));
 }
 for(let wing=0;wing<2;wing++){
  const n=cloth.length/3,M=40,H=18,sign=wing?1:-1;
  for(let j=0;j<=M;j++)for(let i=0;i<=H;i++){
   const u=j/M,v=i/H,s=68+15*u,m=sign*(.32+4.28*v);
   const y=opalPierY(s)+3.14-.63*Math.sin(Math.PI*u)-.36*Math.sin(Math.PI*v)+.16*Math.sin(u*8+v*3);
   insert(cloth,s,m,y);const base=clothInk[wing?2:0], seam=i===1||i===H-1||j===1||j===M-1;
   const stripe=v>.70&&v<.89, pattern=stripe&&(j%6===2||j%6===3)&&i%3!==0;
   const color=(seam||pattern?clothInk[1]:base).clone().multiplyScalar(.86+.24*Math.sin(u*2.8+.17));
   clothColor.push(...color.toArray());
   if(j&&i){const q=n+j*(H+1)+i;clothIndices.push(q-H-2,q-1,q,q-H-2,q,q-H-1);}
  }
  for(const [s,t] of [[68,sign*4.56],[83,sign*4.56],[68,sign*.32],[83,sign*.32]]){
   insert(rope,s,t,opalPierY(s)+3.19);insert(rope,s,0,opalPierY(s)+2.82);
  }
 }
 const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
 geom.computeVertexNormals();geom.computeBoundingSphere();
 const wood=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91});
 wood.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 reedWood;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n reedWood=position;');
  s.fragmentShader='varying vec3 reedWood;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float thread=sin(reedWood.z*51.+reedWood.x*6.3+1.45*sin(.62*reedWood.z-.92*reedWood.x));
   float gr=.36+.64*sin(reedWood.x*19.+.81*sin(reedWood.z*4.3));
   diffuseColor.rgb *= .97 + (.074*thread+.046*gr)*(1.-smoothstep(.17,1.48,length(fwidth(reedWood))));
  `);
 };
 const mesh=new T.Mesh(geom,wood);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
 const canvas=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(cloth,3)).setAttribute('color',new T.Float32BufferAttribute(clothColor,3)).setIndex(clothIndices);
 canvas.computeVertexNormals();const flax=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide}),loom=new T.Mesh(canvas,flax);loom.castShadow=true;root.add(loom);
 const ropeGeometry=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(rope,3)),ropeMat=new T.LineBasicMaterial({color:'#b5a087'}),wires=new T.LineSegments(ropeGeometry,ropeMat);root.add(wires);
 const gear=buildOpalPierCargo((s,v,y)=>{const p=opalPierPoint(s,v);return[p.x-O.x,y,p.z-O.z];},opalPierY);
 root.add(gear.mesh);
 const waveClock={value:0};
 flax.onBeforeCompile=shader=>{
  shader.uniforms.reedFlaxTime=waveClock;
  shader.vertexShader='uniform float reedFlaxTime; varying vec3 reedFlax;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   reedFlax=position;
   transformed.y += .052*sin(2.4*reedFlaxTime+.86*position.x+.57*position.z);
  `);
  shader.fragmentShader='varying vec3 reedFlax;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 warp=(mat2(.81,-.59,.59,.81)*reedFlax.xz)*96.0;
   float threads=sin(warp.x)*sin(warp.y);
   diffuseColor.rgb *= .96 + .10*threads * (1.-smoothstep(.32,2.0,length(fwidth(warp))));
  `);
 };
 return {root,update(t){waveClock.value=t;},receipt:{...gear.counts,opalPierMetres:O.span,opalPierPlanks:planks,opalPierSupports:legs,opalPierRailFaces:rails,opalPierCanopies:2},
  dispose(){gear.dispose();geom.dispose();wood.dispose();canvas.dispose();flax.dispose();ropeGeometry.dispose();ropeMat.dispose();}};
}
