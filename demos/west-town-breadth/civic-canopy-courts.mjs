import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),UP=V(0,1,0);
const BOX=new T.BoxGeometry(1,1,1),TAU=2*Math.PI,{lerp:L,smoothstep:S}=T.MathUtils;
const R=(i,j)=>{const n=Math.sin(i*93.197+j*36.192+12.801)*40753.81;return n-Math.floor(n);};
const courts=[
 {x:-42.5,z:-12.87,w:5.9,d:3.36,rot:0,height:1.35,c:['#854936','#a56751','#c6a27b','#634637'],type:'hip'},
 {x:-39.1,z:12.28,w:6.65,d:3.48,rot:0,height:1.42,c:['#436d6a','#5d7f77','#bf9a6d','#414b44'],type:'ridge'},
 {x:-20.03,z:12.67,w:4.91,d:3.09,rot:Math.PI/2,height:1.18,c:['#806543','#b58c55','#cbb692','#665846'],type:'hip'}
];
function collect(){
 const parts=[];
 function add(g,c){const t=new Float32Array(g.attributes.position.count*3);for(let i=0;i<t.length;i+=3)t.set(c.toArray(),i);g.setAttribute('color',new T.Float32BufferAttribute(t,3));g.deleteAttribute('uv');parts.push(g.index?g.toNonIndexed():g);}
 return {add,get:()=>mergeGeometries(parts)};
}
export function buildCivicCanopyCourts(scene,base,floorY){
 const group=scene.getObjectByName('Civic edge shelters outside the central plaza routes');
 const src=group?.children.find(o=>o.isMesh&&/^Plaza shelters canvas/.test(o.material?.name??''));
 if(!src||typeof floorY!=='function')throw Error('Original three resolved Civic canopies not found');
 scene.updateMatrixWorld(true);
 const before=src.geometry,old=src.visible;
 const roofP=[],roofC=[],roofI=[],b=collect(),straps=collect(),counts=[];
 const bronze=C('#8b7453'),oak=C('#6d5a45');let probes=0,low=Infinity,high=-Infinity;
 function bar(layer,tint,a,c,w,d){const v=c.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(UP,v.clone().normalize());layer.add(BOX.clone().applyMatrix4(new T.Matrix4().compose(a.clone().lerp(c,.5),q,V(w,v.length(),d))),tint);}
 for(const [id,q] of courts.entries()){
  const y=floorY(q.x,q.z);if(y===null||!Number.isFinite(y)||y<.01||y>.24)throw Error('Shelter foundation differs');
  const local=(x,h,z)=>V(q.x+Math.cos(q.rot)*x+Math.sin(q.rot)*z,y+h,q.z-Math.sin(q.rot)*x+Math.cos(q.rot)*z);
  const hx=q.w/2,hz=q.d/2;
  for(const i of [-1,1])for(const j of [-1,1]){
   const t=local(i*(hx-.44),0,j*(hz-.39));
   const g=floorY(t.x,t.z);if(g===null||Math.abs(y-g)>.05)throw Error('Civic shelter did not retain its old footprint');
   if(Math.abs(t.z)<6.2)throw Error('Civic canopy supports enter open route');
   probes++;
  }
  const color=q.c.map(C);
  function at(u,v){
   const k=1-Math.abs(v),run=q.type==='hip'?S(1-Math.abs(u),.006,.39):.97+.035*Math.cos(u*3.1);
   const sag=.067*Math.sin(u*TAU*1.75)*Math.sin(v*Math.PI)*Math.pow(Math.max(0,k),.32);
   const h=2.91+q.height*Math.sin(k*Math.PI*.5)**.94*run+sag+.06*u*u+.023*Math.cos(u*14.+id);
   return local(u*(hx+.095),h,v*(hz+.071));
  }
  const NX=52,NZ=34,start=roofP.length/3;
  for(let i=0;i<=NX;i++)for(let j=0;j<=NZ;j++){
   const u=L(-1,1,i/NX),v=L(-1,1,j/NZ),p=at(u,v);
   low=Math.min(low,p.y);high=Math.max(high,p.y);roofP.push(...p.toArray());
   const hem=1-Math.abs(v),panel=Math.floor(i/NX*9),g=R(panel,id);
   const band=S(hem,.008,.033)*(1.-S(hem,.100,.153));
   const stitch=Math.abs(hem-.178)<.015?.78:0;
   const halo=Math.abs(u)*1.65+Math.abs(v)*1.57;
   const gold=halo<.207+.071*Math.sin(u*42.)&&halo>.144?1:0;
   const tonal=color[0].clone().lerp(color[1],.17+.49*g+.079*Math.sin(v*18+u*13+id)).lerp(color[2],Math.max(band*.76,stitch,gold*.84)).lerp(color[3],hem<.022?.65:0).multiplyScalar(.89+.22*R(i,j*17+id));
   roofC.push(...tonal.toArray());
   if(i&&j){const k=start+i*(NZ+1)+j,l=k-NZ-1;roofI.push(l-1,k-1,l,l,k-1,k);}
  }
  const A=at(-.95,0),B=at(.95,0);bar(b,oak,A.clone().add(V(0,-.11,0)),B.clone().add(V(0,-.11,0)),.093,.112);
  for(const u of [-.86,-.55,-.22,.22,.55,.86]){
   for(const side of [-1,1]){
    const P=[0,.27,.56,.82,1].map(v=>at(u,v*side).add(V(0,-.063,0)));
    for(let j=1;j<P.length;j++)bar(b,oak.clone().multiplyScalar(.85+.17*R(id,j)),P[j-1],P[j],.078,.079);
   }
  }
  for(const s of [-1,1]){
   const course=Array.from({length:26},(_,i)=>at(L(-1,1,i/25),s).add(V(0,-.011,0)));
   straps.add(new T.TubeGeometry(new T.CatmullRomCurve3(course),60,.027,6),bronze);
   const side=[at(-.92,s).add(V(0,-.085,0)),at(.92,s).add(V(0,-.085,0))];
   bar(b,oak,side[0],side[1],.085,.135);
   for(let i=0;i<7;i++){
    const u=L(-.9,.9,i/6),p=at(u,s),n=V(Math.sin(q.rot)*s,.0,Math.cos(q.rot)*s);
    const ends=[p.clone().add(V(0,-.014,0)),p.clone().addScaledVector(n,-.009).add(V(0,-.081,0)),p.clone().addScaledVector(n,-.027).add(V(0,-.137-.016*R(i,id),0))];
    straps.add(new T.TubeGeometry(new T.CatmullRomCurve3(ends),6,.017,6),bronze.clone().multiplyScalar(.84+.27*R(i,id)));
   }
  }
  counts.push({name:['Guild petitions','Merchant registry','East waiting court'][id],rise:q.height,clothTriangles:NX*NZ*2});
 }
 const roof=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(roofP,3)).setAttribute('color',new T.Float32BufferAttribute(roofC,3)).setIndex(roofI);roof.computeVertexNormals();roof.computeBoundingSphere();
 const cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
 cloth.customProgramCacheKey=()=> 'wildshard-civic-courts-sailcloth-v1';
 cloth.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 threadPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nthreadPos=position;');
  s.fragmentShader='varying vec3 threadPos;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 p=threadPos.xz;float lod=max(length(dFdx(p)),length(dFdy(p)));
   diffuseColor.rgb*=.94+.11*sin(p.x*38.+sin(p.y*9.3))*sin(p.y*14.3)+.19*(1.-smoothstep(.006,.028,lod))*sin(p.x*181.)*sin(p.y*143.);
  `);
 };
 const dark=new T.MeshStandardMaterial({vertexColors:true,roughness:.85});
 const metal=new T.MeshStandardMaterial({vertexColors:true,roughness:.65,metalness:.33});
 const root=new T.Group();root.name='Civic square guild courts · three colored reinforced fabric roofs';
 const rr=new T.Mesh(roof,cloth),wood=new T.Mesh(b.get(),dark),iron=new T.Mesh(straps.get(),metal);
 for(const v of [rr,wood,iron]){v.castShadow=true;v.receiveShadow=true;root.add(v);}
 scene.add(root);const toggle=on=>{if(src.geometry!==before)throw Error('Original canopy geometry changed');src.visible=on?false:old;root.visible=!!on;};
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,nativePlazaRoutesUnchanged:true,originalShelterPostsAndBenchesUnchanged:true,originalClothReversible:true,roofPitches:counts,sourceSupportPoints:probes,lowestEave:+low.toFixed(3),highestCrest:+high.toFixed(3),addedColliders:0,drawBatches:3}};
}
