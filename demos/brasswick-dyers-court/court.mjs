import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const rng=n=>{const v=Math.sin(n*127.1+219.13)*43758.5453123;return v-Math.floor(v);};
const V=(x,y,z)=>new T.Vector3(x,y,z);

function materials(){
 function make(c,roughness=.86,metalness=0){return new T.MeshStandardMaterial({color:c,roughness,metalness,vertexColors:true});}
 const stone=make('#aba393'), plaster=make('#c2ad8b'), roof=make('#a96349'), wood=make('#573b32'), iron=make('#495152',.69,.42),
  floor=make('#b0a58f'), green=make('#627158'), cloth=make('#9c6e54'), glaze=make('#ac774c',.53,.28);
 for(const [m,k] of [[stone,1],[plaster,2],[roof,3],[wood,4],[floor,5]]){
  m.customProgramCacheKey=()=> 'court-'+k;
  m.onBeforeCompile=s=>{
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 courtP;').replace('#include <begin_vertex>','#include <begin_vertex>\ncourtP=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec3 courtP;
   float hc(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
   float nc(vec3 p){
    vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(mix(hc(i),hc(i+vec3(1,0,0)),f.x),mix(hc(i+vec3(0,1,0)),hc(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(hc(i+vec3(0,0,1)),hc(i+vec3(1,0,1)),f.x),mix(hc(i+vec3(0,1,1)),hc(i+vec3(1,1,1)),f.x),f.y),f.z);
   }`).replace('#include <color_fragment>',`#include <color_fragment>
    float coarse=nc(courtP*vec3(3.2,1.1,3.2)), tiny=nc(courtP*39.);
    float spot=nc(courtP*13.+vec3(coarse));
    diffuseColor.rgb*=.742+.24*coarse+.13*tiny+.13*spot;
    float rising=(1.-smoothstep(.04,.72,courtP.y))*smoothstep(.20,.66,coarse);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.58,.62,.45),rising*.39);
   `);
  };
 }
 return {stone,plaster,roof,wood,iron,floor,green,cloth,glaze};
}

function kit(cx){
 const m=materials(), parts=new Map(), tint=new T.Color();
 function put(geo,m,x,y,z,shade=0xffffff,rot){
  if(geo.index){const g=geo;geo=g.toNonIndexed();g.dispose();}
  if(rot)geo.applyQuaternion(rot);
  geo.translate(x,y,z);
  const count=geo.attributes.position.count, c=new Float32Array(count*3);
  tint.set(shade);
  for(let i=0;i<count;i++){
   const q=.967+.065*rng(i*8+x*27+z*17);c.set([tint.r*q,tint.g*q,tint.b*q],i*3);
  }
  geo.setAttribute('color',new T.BufferAttribute(c,3));
  const a=parts.get(m)??[];a.push(geo);parts.set(m,a);
 }
 const angle=(x=0,y=0,z=0)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z));
 const box=(m,x,y,z,W,H,D,shade,rot)=>put(new T.BoxGeometry(W,H,D),m,x,y,z,shade,rot);
 function rod(m,a,b,r,r2=r,shade){
  const d=V(...b).sub(V(...a));put(new T.CylinderGeometry(r2,r,d.length(),10),m,...a.map((n,i)=>n+d.getComponent(i)*.5),shade,new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));
 }
 function wedge(m,pts,th,x,y,z,shade,turn=0,bevel=.025) {
  const s=new T.Shape(pts.map(([a,b])=>new T.Vector2(a,b)));const g=new T.ExtrudeGeometry(s,{depth:th,steps:1,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1});
  put(g,m,x,y,z,shade,angle(0,turn,0));
 }
 function arch(x,z,turn){
  const at=(xx,z0)=>[x+Math.cos(turn)*xx+Math.sin(turn)*z0,z-Math.sin(turn)*xx+Math.cos(turn)*z0];
  for(const side of [-1,1]){
   for(let j=0;j<6;j++){
    const [a,b]=at(side*1.37,0);
    box(m.stone,a,.22+j*.333,b,.395+(j%2)*.046,.31,.54,0xe0d1ba,angle(0,turn,0));
   }
   const [a,b]=at(side*1.37,0);box(m.stone,a,2.21,b,.49,.164,.64,0xd8cab2,angle(0,turn));
  }
  for(let j=0;j<11;j++){
   const lo=j*Math.PI/11+.013, hi=(j+1)*Math.PI/11-.013;
   const p=(a,r)=>[Math.cos(a)*r,2.25+Math.sin(a)*r*.68];
   wedge(m.stone,[p(lo,1.16),p(lo,1.55),p(hi,1.55),p(hi,1.16)],.47,...[x-Math.sin(turn)*.235,0,z-Math.cos(turn)*.235],j%3?0xeee4cd:0xc9ba9e,turn,.018);
  }
 }
 // Varied courses of paving and moisture-darkened joints. Leave the original grade in place.
 for(let row=0;row<25;row++)for(let col=0;col<19;col++){
  const id=row*31+col,x=cx+(col-9)*.71+(row%2?.24:0),z=-27.54-row*.76;
  if(Math.abs(x-(cx-2.35))<.64&&Math.abs(z+30.9)<.72)continue;
  const w=.69-.055*rng(id*3),d=.735-.032*rng(id*5),a=.07+.04*rng(id*9);
  const pts=[[-w/2,-d/2+a],[-w/2+a,-d/2],[w/2-a,-d/2],[w/2,-d/2+a],[w/2,d/2-a],[w/2-a,d/2],[-w/2+a,d/2],[-w/2,d/2-a]];
  const s=new T.Shape(pts.map(p=>new T.Vector2(...p)));
  const g=new T.ExtrudeGeometry(s,{depth:.033,steps:1,bevelEnabled:false});
  put(g,m.floor,x,-.037,z,[0xa99c85,0xcfbda1,0xd9ceba,0xe4d6bd,0xb6a892][Math.floor(rng(id)*5)],angle(-Math.PI/2,0,rng(id*4)*.05));
 }
 box(m.floor,cx,-.09,-42.7,15.1,.15,9.1,0x7b7364);
 box(m.floor,cx,-.107,-37.67,22.3,.163,20.6,0x97886e);
 // Dyer's hall left at the rear, open continuation to the right. Roof is
 // profiled by individual curved tile rows for real shadow and scale.
 const hx=cx-6.9,hz=-43.2;
 box(m.stone,hx,.46,hz,5.68,.93,6.35,0xd9c8ac);
 box(m.plaster,hx,2.43,hz,5.55,3.65,6.22,0xf0d0a2);
 for(const s of [-1,1]){
  for(let j=0;j<8;j++)box(m.stone,hx+s*2.75,.53+j*.45,hz+3.08,.39,.367,.36,j%2?0xf3dfbf:0xc9baab);
  box(m.wood,hx+s*2.74,4.04,hz,.18,.20,6.62);
 }
 for(const side of [-1,1]){
  for(let row=0;row<10;row++){
   const f=row/9;
   for(let j=0;j<20;j++){
    const x=hx+side*(.15+f*2.96),y=5.96-1.89*f,z=hz+(j-9.5)*.345;
    addTile(x,y,z,side,row,j);
   }
  }
  const [a,b]=[[hx,5.99,hz+3.37],[hx+side*3.06,4.01,hz+3.37]];
  rod(m.wood,a,b,.10,.088);rod(m.wood,[b[0],4.04,b[2]],[hx,4.04,b[2]],.087,.095);
 }
 wedge(m.plaster,[[-2.72,0],[0,1.89],[2.72,0]],.15,hx,4.05,hz+3.04,0xd3b68d,0,0);
 rod(m.roof,[hx,6.00,hz-3.65],[hx,6.00,hz+3.65],.11,.103,0xe7a17b);
 function addTile(x,y,z,side,row,j){
  const shade=[0xcf8667,0xf0a486,0xc58d72,0xdea381][Math.floor(rng(row*33+j)*4)];
  box(m.roof,x,y,z,.40,.063,.338,shade,angle(0,0,side*-.56));
 }
 arch(hx,-39.98,0);
 box(m.wood,hx,1.29,-40.04,2.22,2.56,.08,0x705142);
 for(let j=0;j<12;j++)box(m.wood,hx+(j-5.5)*.19,1.28,-39.98,.178,2.52,.04,j%3?0xab7e5a:0x93684d);
 for(const y of [.42,1.41,2.23])box(m.iron,hx,y,-39.94,2.18,.077,.05);
 // One masonry wing each side and an open equipment bay on the right.
 for(const side of [-1,1])for(let j=0;j<19;j++)for(let i=0;i<3;i++){
  const x=cx+side*(7.58+side*.30),z=-28.78-j*.76+(i%2?.27:0);
  box(m.stone,x,.18+i*.315,z,.42,.29,.728,[0xafa590,0xcebfa5,0xd8ccb4][(i+j)%3]);
 }
 for(const side of [-1,1])for(let j=0;j<19;j++)box(m.stone,cx+side*(7.58+side*.30),.98,-28.78-j*.76,.56,.126,.736,0xcbbba2);
 const shedX=cx+5.96,shedZ=-38.00;
 for(const x of [shedX-1.30,shedX+1.30])for(const z of [shedZ-1.58,shedZ+1.52]){
  box(m.stone,x,.20,z,.42,.40,.42,0xcbb999);box(m.wood,x,1.49,z,.17,2.59,.17);
 }
 for(const x of [shedX-1.30,shedX+1.30])rod(m.wood,[x,2.43,shedZ-1.81],[x,2.84,shedZ+1.81],.088);
 for(let j=0;j<20;j++){
  const x=shedX+(j-9.5)*.159;
  box(m.roof,x,2.69,shedZ,.161,.065,3.82,j%3?0xc28f70:0xd7a181,angle(.114));
 }
 for(let k=0;k<4;k++){
  const x=shedX+((k%2)-.5)*.9,z=shedZ+(Math.floor(k/2)-.5)*1.16;
  put(new T.LatheGeometry([[0,0],[.27,0],[.38,.12],[.39,.61],[.32,.82],[.27,.82],[.33,.63],[.32,.14],[0,.095]].map(([a,b])=>new T.Vector2(a,b)),16),m.wood,x,-.007,z,k%2?0xb4896e:0xc29c79);
  for(const y of [.14,.60])put(new T.CylinderGeometry(.395,.395,.048,16,1,true),m.iron,x,y,z);
 }
 const clothColors=[0xaf7768,0x95a795,0xc9a385,0xbe8a7d];
 for(let j=0;j<4;j++){
  const z=shedZ+1.57,x=shedX-1.10+j*.53,w=.423,h=.78+.18*rng(j);
  const geo=new T.PlaneGeometry(w,h,7,8),p=geo.attributes.position;
  for(let i=0;i<p.count;i++){
   const a=p.getX(i),b=p.getY(i),u=(h/2-b)/h;
   p.setXYZ(i,a,b+.035*Math.cos(13*a)*u,.066*Math.sin(a*31+.4*j)*u+.023*Math.cos(u*5));
  }
  geo.computeVertexNormals();m.cloth.side=T.DoubleSide;
  put(geo,m.cloth,x,2.37-h*.5,z,clothColors[j]);
 }
 rod(m.iron,[shedX-1.28,2.38,shedZ+1.57],[shedX+1.27,2.38,shedZ+1.57],.013);
 // Grounded greenery breaks the wall rhythm without obscuring the old tree.
 for(const side of [-1,1])for(let j=0;j<40;j++){
  const key=j+(side>0?97:0),z=-30.2-rng(key*19)*15.7,x=cx+side*(7.1+rng(key*91)*1.88);
  const sz=.23+rng(key*27)*.42;
  for(let k=0;k<3;k++){
   const r=sz*(1.-k*.17),g=new T.IcosahedronGeometry(r,1),p=g.attributes.position;
   for(let n=0;n<p.count;n++){
    const delta=.86+.27*rng(p.getX(n)*71+p.getY(n)*103+p.getZ(n)*67+key+k*23);
    p.setXYZ(n,p.getX(n)*delta,p.getY(n)*delta,p.getZ(n)*delta);
   }
   g.computeVertexNormals();g.scale(1.11,.78+.38*rng(key*51+k),.91);
   put(g,m.green,x+(k-1)*sz*.72,.05+sz*.65+k*.045,z+(k-1)*sz*.51,[0x91a182,0x737c58,0x87936d][(j+k)%3],angle(0,rng(key+k)*6.2));
  }
 }
 // Back wall is broken by a 7.2 m gap. The background mass is held well
 // behind it so the seated view still reads as a passage instead of a dead end.
 for(const side of [-1,1])for(let j=0;j<8;j++)for(let k=0;k<6;k++){
  const x=cx+side*(4.1+j*.68),z=-46.12;
  box(m.stone,x+(k%2?.12:0),.18+k*.32,z,.657,.302,.54,[0xb2a390,0xcab8a1,0xe1cbb2][(j+k)%3]);
 }
 for(const [x,y,z,sz] of [[cx-10,2.5,-55,7],[cx+11,2.7,-54,8],[cx-7,1.67,-62,7],[cx+10,2.15,-64,8]]){
  box(m.plaster,x,y,z,sz,y*2,6,0xa59b86);
  wedge(m.roof,[[-sz/2-.28,0],[0,2.21],[sz/2+.28,0]],6.35,x,y*2-.015,z-3.17,0xc08774,0,.025);
 }
 // Extend actual rooted terrain behind the viewport. All distant walls
 // sit on it; a low bank fills the sky at eye height without closing the route.
 const terrainPos=[],terrainIx=[],step=28;
 for(let j=0;j<=step;j++)for(let i=0;i<=step;i++){
  const x=cx-27+i*54/step,z=-45.4-j*1.65;
  const outer=Math.min(1,Math.max(0,(Math.abs(x-cx)-4)/9)), fade=Math.min(1,j/8);
  const y=-.028+fade*(outer*(.45+.28*Math.sin(x*.25+z*.26))+.028*Math.sin(z*.44));
  terrainPos.push(x,y,z);
  if(i&&j){const k=j*(step+1)+i;terrainIx.push(k-step-2,k-step-1,k-1,k-step-1,k,k-1);}
 }
 const turf=new T.BufferGeometry();turf.setAttribute('position',new T.Float32BufferAttribute(terrainPos,3));turf.setIndex(terrainIx);
 turf.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(2*terrainPos.length/3),2));turf.computeVertexNormals();
 put(turf,m.floor,0,0,0,0x858773);
 for(const [x,z,w,h] of [[cx-8.5,-62,13,3.4],[cx+9.6,-70,12,4.5],[cx-.9,-79,15,5.2]]){
  const q=new T.SphereGeometry(1,20,11);q.scale(w,h,8.8);
  put(q,m.floor,x,-.52,z,0x718075);
 }
 const hx2=cx-6.90;
 for(const x of [hx2-2.47,hx2+2.47]){
  box(m.wood,x,3.31,-40.015,.18,1.43,.20,0xa38163);
  rod(m.wood,[x,2.66,-40.015],[x+(x<hx2?.90:-.90),3.96,-40.015],.062);
 }
 box(m.wood,hx2,4.04,-39.98,5.5,.165,.18,0xbc9474);
 // Small factory windows along the hall's sheltered right side.
 for(const z of [-41.75,-43.61,-45.45]){
  const x=hx2+2.81;
  box(m.wood,x,2.71,z,.105,.84,.93,0x9d795c);
  box(m.iron,x+.059,2.72,z,.015,.68,.76,0x526268);
  for(const sz of [-.186,0,.186])box(m.wood,x+.076,2.72,z+sz,.026,.69,.032);
  box(m.wood,x+.078,2.73,z,.029,.037,.76);
  box(m.stone,x+.032,2.26,z,.30,.11,1.09,0xd9c7ad);
 }
 const group=new T.Group();group.name='Brasswick Dyers’ Court';
 for(const [mat,list] of parts){
  const mesh=new T.Mesh(mergeGeometries(list),mat);mesh.receiveShadow=true;
  // Paving and leaf clusters add no shadow pass; architectural shadows read in the main view.
  mesh.castShadow=![m.floor,m.green].includes(mat);
  group.add(mesh);list.forEach(o=>o.dispose());
 }
 return group;
}

export function finishCourt({r,scene,camera,sky,street,originalGround,originalPostern,originalTree}){
 if(!originalGround||!originalPostern||!originalTree)throw Error('Missing original yard fixtures');
 const alt=new URLSearchParams(location.search).get('mode')==='yard',phone=innerWidth<600;
 const court=kit(street.x);scene.add(court);scene.updateMatrixWorld(true);court.visible=alt;
 const walk=new T.CatmullRomCurve3([V(20.02,0,-8.23),V(20.06,0,-17.35),V(20.05,0,-25.11),V(20.55,0,-31.33),V(21.02,0,-38.81)]);
 const ray=new T.Raycaster(),down=V(0,-1,0),bar=new T.Box3().setFromObject(originalPostern),tree=new T.Box3().setFromObject(originalTree);
 let tested=0,miss=0,minGap=Infinity,maxStep=0,edgeVerts=0;
 for(const o of court.children){
  if(!o.castShadow&&o.material.color.getHexString()==='b0a58f')continue;
  const p=o.geometry.attributes.position;
  for(let i=0;i<p.count;i++){const x=Math.abs(p.getX(i)-street.x),z=p.getZ(i);if(z>=-47&&x<3.56)throw Error('New object inside protected lane '+[x,z]);edgeVerts++;}
 }
 for(let i=0;i<=120;i++){
  const p=walk.getPointAt(i/120);
  for(const dx of [-.32,0,.32])for(const dz of [-.32,0,.32]){
   const x=p.x+dx,z=p.z+dz;ray.set(V(x,2.45,z),down);ray.far=2.65;
   const old=ray.intersectObject(originalGround,true)[0]?.point.y, newY=ray.intersectObject(court,true)[0]?.point.y;
   const level=Math.max(old??-Infinity,newY??-Infinity);
   if(!Number.isFinite(old)||level<-.118||level>.068||Math.abs(x-street.x)>2.5)miss++;
   maxStep=Math.max(maxStep,level-old);minGap=Math.min(minGap,street.laneHalf-Math.abs(x-street.x));tested++;
  }
 }
 if(miss||maxStep>.025||minGap<1.18)throw Error('Archive route failed '+[miss,maxStep,minGap]);
 let gaze=0;
 for(const [z,targetZ] of [[-16,-41],[-20,-41],[-24,-41],[-26.8,-42]]){
  const a=V(20.20,1.69,z),b=V(20.3,2.13,targetZ),d=b.clone().sub(a);
  ray.set(a,d.clone().normalize());ray.far=d.length();
  if(ray.intersectObject(court,true).length)throw Error('New objects close original onward sightline');
  gaze++;
 }
 function shoot(from,to,field){
  camera.aspect=innerWidth/innerHeight;camera.fov=field;camera.updateProjectionMatrix();camera.position.copy(from);camera.lookAt(to);
  sky.position.set(from.x,0,from.z);r.render(scene,camera);
 }
 window.galleryProof=()=>({pathM:walk.getLength(),positions:Array.from({length:29},(_,i)=>walk.getPointAt(i/28).toArray()),
  exposure:r.toneMappingExposure,collision:{tested,miss,minGap,maxStep,edgeVerts,gaze},geometry:{postern:[bar.min.toArray(),bar.max.toArray()],tree:[tree.min.toArray(),tree.max.toArray()],street},
  note:'Onward eye-height camera into an archived dressing study. Retains the old tree, postern and lane; no native geometry or collision changed.'});
 window.setRouteTime=t=>{
  const p=walk.getPointAt(t),v=T.MathUtils.smoothstep(t,.60,.95);
  shoot(V(p.x,1.69,p.z),V(T.MathUtils.lerp(20.05,14.00,v),T.MathUtils.lerp(2.45,2.35,v),p.z-T.MathUtils.lerp(14.8,6.10,v)),phone?66:53);
 };
 window.setYardDetail=()=>shoot(V(22.38,1.76,-33.84),V(26.12,1.83,-37.35),phone?62:53);
 window.rendererStats=()=>({draws:r.info.render.calls,triangles:r.info.render.triangles});
 window.measureAtLowRasterScale=()=>{r.setPixelRatio(.40);r.setSize(innerWidth,innerHeight,false);};
 r.setSize(innerWidth,innerHeight);window.setRouteTime(.84);document.documentElement.dataset.ready='true';
}
