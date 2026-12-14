import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x), L=T.MathUtils.lerp;
const palette={
 wood:['#3f3e34','#525043','#74604c','#826c53'].map(C),
 patina:['#375e5a','#446c63','#548273','#5d8874'].map(C),
 slate:['#3b4e4e','#4f645f','#60776f','#526a66'].map(C),
 tile:['#6b493b','#8f6650','#9c7354','#805b45'].map(C),
 lime:['#82775e','#9a8a6f','#baaa8a','#8e826c'].map(C),
 honey:['#d5a36a','#c2a36b','#bb8954','#e0ae72'].map(C)
};
const H=(i,j)=>{const q=Math.sin(i*103.173+j*76.221+31.73)*43211.653;return q-Math.floor(q);};
const designs=[
 {n:'Joiners’ copper air lantern',lot:4,centers:[[-82,12],[-80.2,12],[-84.1,11.9],[-81.6,13.9]],width:4.14,depth:3.35,collar:1.37,crown:.99,tone:'patina',lift:.29},
 {n:'Rook’s pale slate roof monitor',lot:1,centers:[[-64.5,-13],[-62.5,-13],[-66.5,-12.7],[-64.5,-14.5]],width:4.68,depth:3.18,collar:1.57,crown:1.06,tone:'slate',lift:.22},
 {n:'Civic-facing clay smoke vent',lot:2,centers:[[-63.4,12.1],[-62.3,13],[-65.8,12.6],[-63.7,14.1]],width:4.61,depth:3.62,collar:1.48,crown:1.12,tone:'tile',lift:.32},
];
function bank(){
 const p=[],c=[],ii=[];
 function v(a,k){const i=p.length/3;p.push(...a.toArray());c.push(...k.toArray());return i;}
 return {q(a,b,c,d,k){const i=[a,b,c,d].map(a=>v(a,k));ii.push(i[0],i[1],i[2],i[0],i[2],i[3]);},
  add(g,k){const a=g.attributes.position,t=p.length/3;for(let i=0;i<a.count;i++)v(V().fromBufferAttribute(a,i),k.clone().multiplyScalar(.88+.23*H(t+i,t)));
   for(const i of g.index?.array??Array.from({length:a.count},(_,j)=>j))ii.push(t+i);g.dispose();},
  mesh(name,roughness,metalness=0){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ii);
   g.computeVertexNormals();g.computeBoundingSphere();
   const o=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness,metalness}));
   o.castShadow=true;o.receiveShadow=true;o.name=name;return o;
  }};
}
function solid(layer,a,b,width,depth,tint,taper=false){
 const d=b.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize());
 const g=taper?new T.CylinderGeometry(.64,1,1,8):new T.BoxGeometry(1,1,1);
 layer.add(g.applyMatrix4(new T.Matrix4().compose(a.clone().lerp(b,.5),q,V(width,d.length(),depth))),tint);
}
export function crownMainStreetWithRoofLanterns(scene,base,lots){
 const shell=scene.getObjectByName('Main Street lease lots: dressed approaches, different roof frames');
 const floor=base.getObjectByName('WIP_precinct_ground');
 if(!shell?.isGroup||!floor?.isMesh||!Array.isArray(lots))throw Error('Original Main Street, lot bounds and precinct ground are required');
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(V(0,36,0),V(0,-1,0),0,30);
 const pieces=[],src=floor.geometry;let measured=0;
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o===floor||!/(roof|tile|slate|lime|plaster|eave|shingle|PHYS.*lot)/i.test(o.name+' '+o.material?.name+' '+o.parent?.name))return;
  const b=new T.Box3().setFromObject(o,true),s=b.getSize(V());
  if(b.max.x<-90||b.min.x>-56||b.max.z<-21||b.min.z>22||b.max.y<6.54||b.min.y>23||s.x>68||s.z>75)return;
  pieces.push([o,b]);
 });
 const wood=bank(),basework=bank(),roofs=bank(),vents=bank(),reports=[];
 function sample(x,z,lot){
  const list=pieces.filter(([,b])=>x>=b.min.x&&x<=b.max.x&&z>=b.min.z&&z<=b.max.z).map(([o])=>o);
  ray.ray.origin.set(x,36,z);measured++;
  return ray.intersectObjects(list,false).find(a=>a.point.y>=lot.h-.18&&a.point.y<lot.h+4.1);
 }
 let roofPieces=0,slats=0;
 for(const [k,Q] of designs.entries()){
  const O=lots[Q.lot-1];if(!O)throw Error('Missing purchased roof profile');let anchor=null;
  for(const [x,z] of Q.centers){
   const h=[];
   for(let i=0;i<5;i++)for(let j=0;j<5;j++){
    const a=x+L(-Q.width*.38,Q.width*.38,i/4),b=z+L(-Q.depth*.37,Q.depth*.37,j/4);
    if(a<O.x0+.44||a>O.x1-.44||b<O.z0+.44||b>O.z1-.44)continue;
    const hit=sample(a,b,O);if(hit)h.push({x:a,z:b,y:hit.point.y});
   }
   if(h.length===25&&Math.max(...h.map(p=>p.y))-Math.min(...h.map(p=>p.y))<2.25){
    anchor={x,z,h,high:Math.max(...h.map(p=>p.y)),low:Math.min(...h.map(p=>p.y))};break;
   }
  }
  if(!anchor)throw Error('No continuous original roof bearer for '+Q.n);
  const {x,z,high}=anchor,y=high+.17,w=Q.width,d=Q.depth,edge=Q.collar+.21;
  const f=(a,b,c)=>V(x+a,y+b,z+c);
  for(const [i,j] of [[0,0],[0,4],[4,0],[4,4]]){
   const p=anchor.h[5*i+j],u=p.x-x,v=p.z-z;
   solid(basework,V(p.x,p.y-.078,p.z),f(u,.13,v),.284,.32,palette.lime[(i+j+k)%4],true);
   solid(wood,f(u,.09,v),f(u,edge+.135,v),.145,.153,palette.wood[(i+j+k)%4]);
   solid(wood,f(u,edge-.60,v),f(u*.66,edge+.035,v),.091,.097,palette.wood[2],true);
  }
  for(const sign of [-1,1]){
   const z0=sign*d*.365,x0=sign*w*.37;
   solid(wood,f(-w*.42,edge,z0),f(w*.42,edge,z0),.135,.15,palette.wood[0]);
   solid(wood,f(x0,edge,-d*.42),f(x0,edge,d*.42),.135,.15,palette.wood[0]);
   solid(basework,f(-w*.42,.168,z0),f(w*.42,.168,z0),.118,.171,palette.lime[1]);
   solid(basework,f(x0,.168,-d*.41),f(x0,.168,d*.41),.118,.171,palette.lime[1]);
   for(let j=0;j<16;j++){
    const a=L(-w*.34,w*.34,j/15),u=L(-d*.34,d*.34,j/15),shade=palette.wood[(j+k)%4];
    const tilt=.104+.07*H(j,k);
    solid(vents,f(a,.31,z0),f(a+(j%2?.031:-.023),edge-.09,z0+tilt*sign),.083,.086,shade,true);
    solid(vents,f(x0,.31,u),f(x0+tilt*sign,edge-.09,u+.021),.084,.086,shade,true);slats+=2;
   }
  }
  const canopy=(u,v)=>{
   const roof=Q.crown*(1-Math.abs(v)**1.38)*(.868+.133*Math.cos(u*1.72))+.17*Math.abs(u)**2.72+(Q.lift*Math.pow(Math.abs(u*v),3.1));
   return f(u*(w*.58+.17),edge+.204+roof,v*(d*.61+.16));
  };
  for(const s of [-1,1]){
   for(let i=0;i<26;i++)for(let j=0;j<8;j++){
    const u=2*i/26-1,v=2*(i+1.045)/26-1,a=s*j/8,b=s*(j+1.048)/8;
    const shade=palette[Q.tone][(i+j+k)%4].clone().multiplyScalar(.79+.33*H(i,j+k));
    roofs.q(canopy(u,a),canopy(v,a),canopy(v,b).add(V(0,.039,0)),canopy(u,b).add(V(0,.039,0)),shade);roofPieces++;
   }
   for(let j=0;j<24;j++){
    const a=canopy(L(-1,1,j/24),s).add(V(0,-.065,0)),b=canopy(L(-1,1,(j+1)/24),s).add(V(0,-.065,0));
    solid(wood,a,b,.087,.139,palette.wood[0]);
   }
  }
  for(let j=0;j<19;j++){
   const a=canopy(L(-1,1,j/19),0).add(V(0,.116,0)),b=canopy(L(-1,1,(j+1)/19),0).add(V(0,.116,0));
   solid(roofs,a,b,.178,.235,palette[Q.tone][0],true);
  }
  reports.push({name:Q.n,originalLot:Q.lot,verifiedRoofSeats:25,footprint:[x,z],highest:+canopy(0,0).y.toFixed(2),roofSpan:+(anchor.high-anchor.low).toFixed(2)});
 }
 const root=new T.Group();root.name='Main Street skyline · three signed ridge lanterns';root.add(wood.mesh('Vent frame timber and eave rails',.89),basework.mesh('Recovered masonry and lead roof bases',.92),vents.mesh('Weathered ventilated screen slats',.86),roofs.mesh('Patina slate and clay monitor shingles',.76,.04));
 scene.add(root);
 function toggle(on){if(floor.geometry!==src)throw Error('Original Main Street native floor mismatch');root.visible=!!on;}
 toggle(true);
 return {root,toggle,receipt:{sourceNativeRouteAndPavingUnchanged:true,lanterns:reports,roofRayQueries:measured,
  slateCopperAndClayPieces:roofPieces,ventSlats:slats,renderBatches:root.children.length,addedColliders:0}};
}
