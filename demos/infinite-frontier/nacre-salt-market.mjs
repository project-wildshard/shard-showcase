import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {NACRE,nacreSeat,nacreWalk} from './nacre-sound-field.mjs';
import {marketRows,NACRE_SALT_MARKET as O,NACRE_MARKET_LEDGER} from './nacre-salt-market-field.mjs';
const colors=[[0x855543,0xe4b988],[0x2d655c,0xd4c8a1],[0x24495f,0xa2c4bd],[0xa77b47,0xeee0b9],[0x557a65,0xc4b8b0],[0x624d76,0xd1bbaa],[0xad6349,0xead2a7]];
const wood=new T.MeshStandardMaterial({color:'#785d49',roughness:.96}),stone=new T.MeshStandardMaterial({color:'#8b8b73',roughness:.92}),bronze=new T.MeshStandardMaterial({color:'#aa8261',metalness:.51,roughness:.42});
const R=(s,t)=>hash(s,t,533169);
export function buildNacreSaltMarket(recorded=false){
 const root=new T.Group();root.name='Nacre · salt market and tide ledger';root.position.set(O.x,0,O.z);
 const P=[],C=[],U=[],F=[],owned=[],wind={value:0};
 const loc=(s,v,y)=>{const a=nacreSeat(s,v);return new T.Vector3(a.x-O.x,y,a.z-O.z);};
 const beam=(a,b,r1,r2,ink)=>{
  const d=b.clone().sub(a),g=new T.CylinderGeometry(r2,r1,d.length(),7),o=new T.Mesh(g,ink);
  o.position.copy(a.clone().addScaledVector(d,.5));o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());o.castShadow=true;o.receiveShadow=true;root.add(o);owned.push(g);return o;
 };
 const surface=(tint,g,y,shade)=>{P.push(g.x,y,g.z);C.push(...tint.toArray());U.push(shade[0],shade[1]);return P.length/3-1;};
 for(const [k,[s,off,w,d]] of marketRows.entries()){
  const v=nacreWalk(s)+off,pts=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>{const v0=v+b*(d*.5-.11),s0=s+a*(w*.5-.15),p=nacreSeat(s0,v0);return {q:loc(s0,v0,groundAtWalk(p.x,p.z)),s:s0,v:v0};}),
   y=Math.max(...pts.map(a=>a.q.y))+2.54+(k%3)*.18;
  for(const [i,a] of pts.entries()){
   const top=a.q.clone();top.y=y+(i<2?.35:0);
   beam(a.q.clone().add(new T.Vector3(0,-.13,0)),top,.087,.063,wood);
   beam(a.q.clone().add(new T.Vector3(0,-.19,0)),a.q.clone().add(new T.Vector3(0,.23,0)),.21,.22,stone);
  }
  for(const [[a,b],lift] of [[[0,1],.35],[[2,3],0]]){
   const p=pts[a].q.clone(),q=pts[b].q.clone();p.y=q.y=y+lift;beam(p,q,.063,.055,wood);
  }
  const n=18,m=10,palette=colors[k].map(c=>new T.Color(c)),phase=k*.72;
  for(let iz=0;iz<=m;iz++)for(let ix=0;ix<=n;ix++){
   const u=ix/n,t=iz/m,span=(u-.5)*(w+.82),depth=(t-.5)*(d+.64),r=loc(s+span,v+depth,y),
    sag=.22*Math.sin(u*Math.PI)*Math.sin(t*Math.PI),
    scallop=.07*Math.sin(u*7*Math.PI+phase)*(Math.abs(t-.5)*2)**5,
    tint=palette[0].clone().lerp(palette[1],.08+.78*+(Math.floor(u*(8+(k%3)*2))%2===0)).multiplyScalar(.87+.15*R(ix,k)),
    a=surface(tint,r,y+.35*(1-t)-sag+scallop,[u,k+t]);
   if(iz&&ix)F.push(a-n-2,a-1,a,a-n-2,a,a-n-1);
  }
  const tableDepth=v+(k%2?.55:-.64),f=loc(s,tableDepth,0),g0=groundAtWalk(f.x+O.x,f.z+O.z);
  const top=new T.Mesh(new T.BoxGeometry(w*.63,.081,.72),wood);top.rotation.y=NACRE.yaw;top.position.set(f.x,g0+.89,f.z);root.add(top);owned.push(top.geometry);
  for(let j=0;j<4;j++){
   const g=new T.LatheGeometry([new T.Vector2(.08,0),new T.Vector2(.169,.04),new T.Vector2(.188,.18),new T.Vector2(.13,.29),new T.Vector2(.114,.32)],12);
   const a=new T.Mesh(g,j%3===0?bronze:stone),x=loc(s-.33*w+j*.205*w,tableDepth-.12,g0+.93);a.position.copy(x);a.rotation.y=k*.6;root.add(a);owned.push(g);
  }
 }
 const cloth=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('uv',new T.Float32BufferAttribute(U,2)).setIndex(F);cloth.computeVertexNormals();
 const cotton=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91});
 cotton.onBeforeCompile=sh=>{
  sh.uniforms.coastalMarketWind=wind;
  sh.vertexShader='uniform float coastalMarketWind; varying vec2 saltClothUV;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   saltClothUV=uv;
   float e=sin(fract(uv.y)*3.1415926);
   transformed.y+=e*(.113*sin(4.1*uv.x+2.2*coastalMarketWind+uv.y*.89)+.052*sin(15.*uv.x-4.22*coastalMarketWind));
  `);
  sh.fragmentShader='varying vec2 saltClothUV;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 knots=saltClothUV*vec2(157.,98.);
   float thread=sin(knots.x)*sin(knots.y)*(1.-smoothstep(.5,2.1,max(fwidth(knots.x),fwidth(knots.y))));
   diffuseColor.rgb*=.98+.059*thread;
  `);
 };
 const canopies=new T.Mesh(cloth,cotton);canopies.castShadow=true;canopies.receiveShadow=true;root.add(canopies);owned.push(cloth);
 const ledgerGround=groundAtWalk(NACRE_MARKET_LEDGER.x,NACRE_MARKET_LEDGER.z),w=loc(-1508,nacreWalk(-1508)-11.4,ledgerGround);
 beam(w.clone(),w.clone().add(new T.Vector3(0,.79,0)),.45,.32,stone);
 const signal=new T.MeshStandardMaterial({color:'#ba8d53',metalness:.44,roughness:.28,emissive:'#d59a43',emissiveIntensity:recorded?.45:0});
 const obj=new T.Mesh(new T.OctahedronGeometry(.22,0),signal);obj.position.copy(w).y=ledgerGround+1.11;root.add(obj);owned.push(obj.geometry);
 let marked=recorded;
 return {root,ledgerGround,receipt:{stalls:marketRows.length,clothFaces:F.length/3,vessels:marketRows.length*4},mark(){marked=true;},state(){return {clock:wind.value,recorded:marked};},tick(t){wind.value=t;obj.rotation.y=.28*t;signal.emissiveIntensity=marked?.55:0;},dispose(){for(const q of owned)q.dispose();cotton.dispose();signal.dispose();}};
}
