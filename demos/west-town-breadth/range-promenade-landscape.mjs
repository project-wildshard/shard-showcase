import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),Q=n=>+n.toFixed(3),TAU=2*Math.PI;
const rng=(i,j)=>{const x=Math.sin(i*133.142+j*114.221+16.27)*43588.03;return x-Math.floor(x);};
const signed=[[-67,112,8.1],[-62,115,8.7],[-40,129.5,7.7],[-36,131,6.4],[-42.8,102,7.2]];
const notes=['#2e4e39','#446746','#5e7949','#849455','#9ca865','#34564e'].map(C);
const pathNames=['yard_78x54m_-_open_8m_alley_-_Range_Gate_approach_1',
 'green_footprint_with_pedestrian_square_and_curbs_1','green_footprint_with_pedestrian_square_and_curbs_2','inferred_garden_loop_and_three_planted_meadow_islands_2'];
const lawnNames=['WIP_precinct_ground','green_footprint_with_pedestrian_square_and_curbs','inferred_garden_loop_and_three_planted_meadow_islands','inferred_garden_loop_and_three_planted_meadow_islands_1'];
const src='five_sculpted_shade_trees_and_seat_blocks';
const shared=`
varying vec3 rangeWalkWorld;
float rpwH(vec2 p){vec3 q=fract(p.xyx*vec3(.1041,.0973,.1297));q+=dot(q,q.yzx+27.2);return fract((q.x+q.y)*q.z);}
float rpwN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rpwH(i),rpwH(i+vec2(1,0)),f.x),mix(rpwH(i+vec2(0,1)),rpwH(i+1.),f.x),f.y);}
`;
const mapPath=`
vec2 xy=rangeWalkWorld.xz;
float dune=rpwN(xy*vec2(1.21,.61)),silt=rpwN(xy*.37);
float closeK=1.-smoothstep(.017,.135,max(length(dFdx(xy)),length(dFdy(xy))));
vec2 tile=(xy+vec2(.046*dune,.044*rpwN(xy*.89)))/vec2(.80,.53);
tile.x+=.5*mod(floor(tile.y),2.);
vec2 crack=abs(fract(tile)-.5);
float joint=smoothstep(.45,.501,max(crack.x,crack.y));
float tileHue=rpwH(floor(tile)),micro=rpwN(xy*19.86);
vec3 stone=mix(vec3(.156,.155,.129),vec3(.332,.297,.223),.19+.61*tileHue);
stone*=.74+.24*dune+.14*silt+.16*micro*closeK;
stone=mix(stone,vec3(.084,.081,.065),joint*(.76+.14*silt));
diffuseColor.rgb=mix(diffuseColor.rgb,stone,mix(.93,.88,1.-closeK));
roughnessFactor=mix(.89,.98,silt);
`;
const mapLawn=`
vec2 xy=rangeWalkWorld.xz;
float scope=smoothstep(62.,83.,xy.y)*(1.-smoothstep(151.,174.,xy.y))*smoothstep(-89.,-73.,xy.x)*(1.-smoothstep(-27.,-14.,xy.x));
float bed=rpwN(xy*vec2(.16,.23)),light=rpwN(xy*.36+13.4),edge=rpwN(xy*3.37);
float closeK=1.-smoothstep(.047,.19,max(length(dFdx(xy)),length(dFdy(xy))));
float worn=smoothstep(.47,.71,bed*.53+light*.26+edge*.21);
vec3 hay=mix(vec3(.167,.170,.091),vec3(.256,.231,.133),light);
vec3 leaf=mix(vec3(.061,.097,.041),vec3(.159,.197,.086),bed);
vec3 cover=mix(leaf,hay,worn*.69);
cover*=.83+.16*edge+.15*light+.10*rpwN(xy*20.2)*closeK;
diffuseColor.rgb=mix(diffuseColor.rgb,cover,.90*scope);
roughnessFactor=mix(roughnessFactor,.885+.084*edge,scope);
`;
function finish(old,mode){
 const m=old.clone();m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|range-promenade-ground-2|'+mode;
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  s.vertexShader='varying vec3 rangeWalkWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrangeWalkWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=shared+s.fragmentShader.replace('#include <metalnessmap_fragment>','{'+(mode==='path'?mapPath:mapLawn)+'}\n#include <metalnessmap_fragment>');
 };
 return m;
}
function leafTemplate(){
 const out=[],col=[],ix=[],n=147;
 function pt(v,c){const i=out.length/3;out.push(...v.toArray());col.push(...c.toArray());return i;}
 for(let i=0;i<n;i++){
  const y=1-2*(i+.49)/n,angle=2.399963*i+.29*rng(i,53),r=Math.sqrt(1-y*y)*(.60+.39*rng(i,23))*(.81+.17*Math.sin(angle*6+y*6));
  const p=V(Math.cos(angle)*r,y*.69,Math.sin(angle)*r),heading=angle+.75*rng(i,11),t=V(Math.sin(heading),.5*(rng(i,48)-.46),Math.cos(heading)).normalize(),
   side=V(-t.z,.28,t.x).normalize(),len=.13+.18*rng(i,65),wid=len*(.37+.25*rng(i,80)),c=notes[i%6].clone().multiplyScalar(.81+.31*rng(i,49)+.13*y);
  const ids=[[-1,0],[-.45,-.67],[.29,-.86],[1,0],[.51,.62],[-.21,.71],[-.73,.48]].map(([i,j])=>
   pt(p.clone().addScaledVector(t,i*len).addScaledVector(side,j*wid),c));
  const k=pt(p.clone().add(V(0,wid*.24,0)),c.clone().multiplyScalar(1.11));
  for(let j=0;j<ids.length;j++)ix.push(ids[j],ids[(j+1)%ids.length],k);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(out,3)).setAttribute('color',new T.Float32BufferAttribute(col,3)).setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();return g;
}
export function renovateRangePromenadeLandscape(scene,base,floorY){
 const donors=[...pathNames.map(name=>[name,'path']),...lawnNames.map(name=>[name,'grass'])].map(([name,mode])=>{
  const mesh=base.getObjectByName(name);
  if(!mesh?.isMesh||!mesh.material?.isMeshStandardMaterial)throw Error('Signed Range promenade material slot missing '+name);
  return [mesh,mesh.geometry,mesh.material,finish(mesh.material,mode)];
 });
 const replicas=[src,src+'_1',src+'_2',src+'_3'].map(n=>base.getObjectByName(n));
 if(replicas.some(m=>!m?.isMesh)||replicas[0].geometry.attributes.position.count!==210)throw Error('Original stylized elm proxy changed');
 const vis=replicas.map(o=>[o,o.geometry,o.visible]);
 base.updateMatrixWorld(true);
 const original=replicas[0],pos=original.geometry.attributes.position,sign=[];for(let j=0;j<pos.count;j++){
  const p=V().fromBufferAttribute(pos,j).applyMatrix4(original.matrixWorld);if(p.y<.34)sign.push(p);
 }
 let anchoredFromOriginalStems=0;
 const centers=signed.map(([x,z,h])=>{
  const pins=sign.filter(p=>Math.hypot(p.x-x,p.z-z)<.235);
  if(pins.length<7)throw Error('Native source elm footing is not at the signed position');
  const originalY=pins.reduce((sum,p)=>sum+p.y,0)/pins.length,measured=floorY(x,z);
  if(Number.isFinite(measured)&&Math.abs(measured-originalY)<.34)return [x,measured,z,h];
  anchoredFromOriginalStems++;
  return [x,originalY,z,h];
 });

 const g=new T.Group(),sticks=[],sprays=[];g.name='Range promenade · five dressed shade canopies above intact seat blocks';
 for(const [i,[x,y,z,h]] of centers.entries()){
  const r=V(x,y-.021,z),p=r.clone().add(V(.15,h*.35,-.12)),j=r.clone().add(V(.26*(i%2?1:-1),h*.67,.16));
  const tip=r.clone().add(V(.42*(i%2?1:-1),h*.94,.44));
  sticks.push([r,p,.22,i],[p,j,.159,i+1],[j,tip,.106,i+2]);
  for(let k=0;k<12;k++){
   const t=i*81+k,angle=k*2.399963+i*.753,w=(k===0?.33:1.40+1.35*rng(t,57))*(h/7.8),
    q=r.clone().add(V(w*Math.cos(angle),h*(k===0?1.02:.49+.34*rng(t,43)),w*Math.sin(angle)));
   const bend=j.clone().lerp(p,.29+.34*rng(t,71)).lerp(q,.58).add(V(.045,.19,.034));
   sticks.push([p.clone().lerp(j,.62),bend,.086+.033*rng(t,12),t],[bend,q,.052+.03*rng(t,2),t+1]);
   const s=.62+.61*rng(t,44);sprays.push([q,s*1.17,s*.63,s,angle,t]);
   for(let a=0;a<3;a++){
    const b=angle+a*TAU*.33;const leaf=q.clone().add(V(.58*Math.cos(b),.24+.21*rng(t,a),.52*Math.sin(b)));
    sprays.push([leaf,s*.70,s*.53,s*.78,b,t+a]);
   }
  }
 }
 const o=new T.Object3D(),up=V(0,1,0),trunks=new T.InstancedMesh(new T.CylinderGeometry(.52,1,1,10),
  new T.MeshStandardMaterial({color:'#928576',roughness:.97}),sticks.length);
 const canopy=new T.InstancedMesh(leafTemplate(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.85}),sprays.length);
 for(const [i,[a,b,w,j]] of sticks.entries()){
  const axis=b.clone().sub(a);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(up,axis.clone().normalize());o.scale.set(w,axis.length(),w);o.updateMatrix();
  trunks.setMatrixAt(i,o.matrix);trunks.setColorAt(i,C('#554c40').lerp(C('#796950'),rng(j,82)));
 }
 for(const [i,[p,x,y,z,b,j]] of sprays.entries()){
  o.position.copy(p);o.rotation.set(.18*(rng(j,81)-.5),b,.28*(rng(j,22)-.5));o.scale.set(x,y,z);o.updateMatrix();canopy.setMatrixAt(i,o.matrix);
  canopy.setColorAt(i,C('#ffffff').multiplyScalar(.81+.29*rng(j,67)));
 }
 for(const o of [trunks,canopy]){o.castShadow=true;o.receiveShadow=true;o.computeBoundingSphere();g.add(o);}
 scene.add(g);
 function toggle(on){
  for(const [o,geo,old,m] of donors){if(o.geometry!==geo)throw Error('The original promenade floor changed');o.material=on?m:old;}
  for(const [o,geo,was] of vis){if(o.geometry!==geo)throw Error('Native elm shell changed');o.visible=on?false:was;}
  g.visible=!!on;
 }
 toggle(true);
 return {toggle,root:g,receipt:{replacedPolygonProxyTrees:centers.length,sourceFootings:centers.map(([x,y,z])=>[x,Q(y),z]),
  anchoredFromOriginalStems,visibleCanopyClusters:sprays.length,shapedBranchSections:sticks.length,newGroundMaterials:donors.length,primaryPromenadeGrassMaterialIncluded:true,untouchedSignedPavingGeometry:true,
  keptOriginalSeatMeshes:true,sceneryOnly:true,addedColliders:0}};
}
