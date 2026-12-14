import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {junctionPosition} from './west-junction-approach-walk.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),TAU=Math.PI*2;
const wcol=['#6c4e3c','#78614c','#8e6d4c','#92816a','#55493b'].map(C);
const metals=['#52635b','#75857a','#948d71','#4e5a55'].map(C);
const support=['#817562','#a09177','#726857','#a1a08d'].map(C);
const box=new T.BoxGeometry(1,1,1),up=V(0,1,0);
const zaxis=V(0,0,1),h=(a,b)=>{const r=Math.sin(a*73.22+b*97.37+8.97)*47813.573;return r-Math.floor(r);};
const candidate=[
 [-168.6,-107.4,.12],[-164.5,-103.5,.08],[-183.9,-104.1,-.22],[-167.0,-114.5,.15],[-176.9,-101.0,.19],
 ...[-103.1,-108.5,-115.4,-120.7,-83.3].flatMap(z=>[-164,-172,-179,-186,-155,-158,-190].map(x=>[x,z,.10]))
];
function add(out,p,g,c){
 const colored=g.index?g.toNonIndexed():g;colored.deleteAttribute('uv');
 const a=colored.attributes.position,n=new Float32Array(a.count*3);
 for(let i=0;i<a.count;i++){
  const q=c.clone().multiplyScalar(.96+.08*h(i,7));n.set(q.toArray(),i*3);
 }
 colored.setAttribute('color',new T.Float32BufferAttribute(n,3));colored.translate(...p.toArray());out.push(colored);
}
function beam(out,a,b,w,d,paint){
 const dir=b.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(up,dir.clone().normalize());
 const g=box.clone().applyMatrix4(new T.Matrix4().compose(V(),q,V(w,dir.length(),d)));
 add(out,a.clone().lerp(b,.5),g,paint);
}
function pad(out,x,y,z,l,w,d,color){
 add(out,V(x,y,z),box.clone().scale(l,w,d),color);
}
function mesh(out,n,metal=0,rough=.88){
 const g=mergeGeometries(out);if(!g)throw Error('Unable to assemble the baked waterworks meshes');
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:rough,metalness:metal}));
 m.name=n;m.castShadow=true;m.receiveShadow=true;return m;
}
function ringPlate(start,end,inside,outside,depth){
 const p=[],ix=[];
 for(let i=0;i<=9;i++){
  const t=T.MathUtils.lerp(start,end,i/9),r=outside+.022*Math.sin(i*.41);
  for(const [s,z] of [[inside,-depth],[r,-depth],[inside,depth],[r,depth]])p.push(s*Math.cos(t),s*Math.sin(t),z);
  if(i){
   const a=i*4,b=a-4;ix.push(b,a,b+1,b+1,a,a+1,b+2,b+3,a+2,b+3,a+3,a+2,b,b+2,a,b+2,a+2,a,b+1,a+1,b+3,b+3,a+1,a+3);
  }
 }
 ix.push(0,1,2,1,3,2,36,38,37,37,38,39);
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(ix);g.computeVertexNormals();return g;
}
export function buildWestJunctionFlumeWheel(scene,base,floor){
 const native=base.getObjectByName('WIP_precinct_ground'),original=native?.geometry;
 if(!original||typeof floor!=='function')throw Error('Original Junction floor required');
 const route=Array.from({length:116},(_,i)=>junctionPosition(i/115)),donors=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o===native||o.material?.transparent)return;
  const b=new T.Box3().setFromObject(o,true),s=b.getSize(V());
  if(b.min.x< -147&&b.max.x> -200&&b.min.z< -79&&b.max.z>-124&&b.max.y>.12&&b.min.y<9.2&&s.x<70&&s.z<64)
   donors.push([o,b]);
 });
 const ray=new T.Raycaster(V(),V(0,-1,0),0,9.1);
 let chosen=null,queried=0;
 for(const [cx,cz,th] of candidate){
  const f=(x,z)=>[cx+x*Math.cos(th)+z*Math.sin(th),cz-x*Math.sin(th)+z*Math.cos(th)];
  let rows=[],nearest=Infinity;
  outer:for(const db of [-1.8,-.60,.60,1.8])for(let u=-3.5;u<=3.5;u+=.5){
   const [x,z]=f(u,db),clear=Math.min(...route.map(([a,b])=>Math.hypot(a-x,b-z)));
   const v=floor(x,z);queried++;
   if(clear<4.5||!Number.isFinite(v)||v<-.08||v>.20){rows=[];break outer;}
   ray.ray.origin.set(x,8.8,z);
   if(ray.intersectObjects(donors.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o),false).some(q=>q.point.y>v+.16)){
    rows=[];break outer;
   }
   rows.push(v);nearest=Math.min(nearest,clear);
  }
  if(rows.length!==60||Math.max(...rows)-Math.min(...rows)>.13)continue;
  let visible=0;
  for(const t of [.28,.49,.72,.93]){
   const p=junctionPosition(t),from=V(p[0],1.79,p[1]),to=V(cx,4.6,cz),r=new T.Raycaster(from,to.clone().sub(from).normalize(),0,to.distanceTo(from)-1);
   const bounds=new T.Box3().setFromPoints([from,to]);
   if(!r.intersectObjects(donors.filter(([,g])=>bounds.intersectsBox(g)).map(([o])=>o),false).length)visible++;
  }
  if(visible>=2){chosen={cx,cz,th,y:Math.min(...rows),nearest,visible};break;}
 }
 if(!chosen)throw Error('No clear native waterworks site found on the original approach');
 const {cx,cz,th,y,nearest,visible}=chosen,root=new T.Group(),frame=[],metal=[],plinth=[],vanes=[],rings=[];
 root.name='West Junction · flume-fed timber wheel in its native yard';
 root.position.set(cx,y,cz);root.rotation.y=th;
 const center=3.15,R=2.72;
 for(const z of [-1.51,1.51]){
  for(const x of [-2.71,0,2.71]){
   pad(plinth,x,.12,z,1.12,.26,.91,support[1]);
   pad(plinth,x,.33,z,.89,.21,.72,support[x===0?2:0]);
  }
  for(const s of [-1,1]){
   beam(frame,V(s*2.71,.44,z),V(s*.34,center+.12,z),.35,.36,wcol[0]);
   beam(frame,V(s*1.71,1.55,z),V(s*.37,2.17,z),.215,.22,wcol[1]);
  }
  beam(frame,V(-2.70,.64,z),V(2.70,.64,z),.28,.42,wcol[1]);
  pad(metal,0,center,z,.68,.70,.64,metals[3]);
  for(const i of [-1,1])pad(metal,.29*i,center+.32,z,.11,.10,.77,metals[2]);
 }
 const spin=new T.Group();spin.position.y=center;spin.name='Balanced historic paddle wheel';
 for(const z of [-.91,.91]){
  for(let k=0;k<24;k++){
   const a=TAU*k/24,b=TAU*(k+.992)/24;
   add(rings,V(0,0,z),ringPlate(a,b,R-.17,R,.09),metals[k%metals.length].clone().multiplyScalar(.90+.23*h(k,z)));
   add(rings,V(0,0,z),ringPlate(a,b,R-.37,R-.19,.056),wcol[(k+2)%wcol.length]);
   if(k%2===0){
    const s=TAU*(k-.12)/24;
    beam(vanes,V(.29*Math.cos(s),.29*Math.sin(s),z),V((R-.09)*Math.cos(a),(R-.09)*Math.sin(a),z),.16,.25,wcol[k%wcol.length]);
   }
  }
 }
 for(let k=0;k<25;k++){
  const a=TAU*k/25,at=V(R*.89*Math.cos(a),R*.89*Math.sin(a),0);
  add(vanes,at,box.clone().scale(.52,.155,1.89).rotateZ(a+.27),wcol[(k+1)%wcol.length]);
  for(const z of [-.92,.92]){
   const p=V((R-.21)*Math.cos(a),(R-.21)*Math.sin(a),z);
   add(rings,p,new T.CylinderGeometry(.065,.068,.102,8).rotateX(Math.PI/2),metals[2]);
  }
 }
 add(rings,V(),new T.CylinderGeometry(.229,.229,3.41,19).rotateX(Math.PI/2),metals[0]);
 add(rings,V(),new T.CylinderGeometry(.462,.462,1.99,23).rotateX(Math.PI/2),metals[1]);
 spin.add(mesh(rings,'Rotating cast bands and hub',.24,.76),mesh(vanes,'Radial wooden blades, braces and paddles'));
 const floorBoard=.24;
 for(const s of [-1,1])for(let j=0;j<19;j++){
  const x=s*(.42+j*.166);
  pad(plinth,x,floorBoard,.0,.157,.19,1.52,support[j%support.length]);
 }
 for(const z of [-1.02,1.02])for(let j=0;j<17;j++){
  const x=(j-8)*.375;
  pad(plinth,x,.28,z,.369,.42,.38,support[(j+1)%support.length]);
 }
 // The chute encloses no path collision; seat exactly within the checked
 // industrial lot. Motion belongs to the named scene preview.
 beam(frame,V(2.32,2.89,-.92),V(3.28,4.05,-.92),.19,.25,wcol[4]);
 beam(frame,V(2.32,2.89,.92),V(3.28,4.05,.92),.19,.25,wcol[4]);
 pad(metal,2.91,3.63,0,1.31,.21,1.59,metals[0]);
 const phase={value:0};
 const moving=new T.MeshStandardMaterial({color:'#41675e',side:T.DoubleSide,metalness:.0,roughness:.52});
 moving.customProgramCacheKey=()=> 'west-junction-wheel-water-av';
 moving.onBeforeCompile=s=>{
  s.uniforms.westWheelClock=phase;
  const v='varying vec3 flumeLoc;\n';
  s.vertexShader=v+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nflumeLoc=position;');
  s.fragmentShader=v+'uniform float westWheelClock;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   {
    vec3 t=flumeLoc;float y=westWheelClock;
    float a=sin(t.x*18.7-y*4.2+2.61*sin(t.z*9.2)+1.1*cos(t.z*7.4+t.x*2.5));
    float b=sin(t.z*36.8+t.x*7.6+y*3.0);
    float s=smoothstep(.66,.97,a)*smoothstep(.13,.92,b);
    diffuseColor.rgb*=.84+.18*a+.32*s;
   }`);
 };
 const where=[-3.24,.436,-.795,3.24,.436,-.795,3.24,.436,.795,-3.24,.436,.795,
   3.22,3.77,-.69,3.22,3.77,.69,2.52,3.07,-.64,2.52,3.07,.64,
   2.45,2.99,-.64,2.45,2.99,.64,2.40,2.41,-.56,2.40,2.41,.56];
 const flow=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(where,3))
  .setIndex([0,2,1,0,3,2,4,5,6,5,7,6,6,7,8,7,9,8,8,9,10,9,11,10]);
 flow.computeVertexNormals();
 const water=new T.Mesh(flow,moving);water.name='Moving water down the wheel flume';water.receiveShadow=true;
 root.add(water);
 root.add(mesh(frame,'Fixed timber struts'),mesh(metal,'Stationary bearing clamps',.36),mesh(plinth,'Exact stone flume footings'),spin);
 scene.add(root);
 const at=t=>{
  if(!Number.isFinite(t))throw Error('Finite visual wheel time required');
  phase.value=t;spin.rotation.setFromVector3(zaxis.clone().multiplyScalar(t*.49));return spin.rotation.z;
 };
 return {root,at,toggle(on){if(native.geometry!==original)throw Error('Original West Junction route geometry changed');root.visible=!!on;},
  receipt:{realPaddles:25,wheelDiameter:5.44,originalFloorPatchSamples:60,probedGroundPoints:queried,
   clearRouteMetres:+nearest.toFixed(2),visibleFromOriginalWalkAngles:visible,nativeGroundUnchanged:true,addedColliders:0,drawBatches:6,animatedWater:true,location:[cx,cz],animated:true}};
}
