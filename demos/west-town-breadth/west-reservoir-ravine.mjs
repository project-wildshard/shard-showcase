import * as T from 'three';

const V=(...p)=>new T.Vector3(...p),C=s=>new T.Color(s);
function rand(i,j=0){
 const q=Math.sin((i+.412)*74.2731+(j+.81)*131.711)*43758.5453;
 return q-Math.floor(q);
}
const L=T.MathUtils.lerp;
function makeCrown(seed){
 const pos=[],rgb=[],ids=[];
 const greens=['#3b5136','#4c6340','#586944','#687954','#829260'].map(C),golden=C('#929360');
 const leafV=[[-1,0],[-.58,-.55],[.05,-.86],[.60,-.54],[1,0],[.54,.61],[-.04,.83],[-.66,.53],[0,0]];
 // Overlapping leaf sprays wrap a continuous canopy envelope, leaving holes
 // and individual leaves around the edge instead of a polygonized solid.
 for(let i=0;i<164;i++){
  const d=i+seed*1973,y=1-2*(i+.5)/164,a=i*2.39996323+seed*.81+rand(d,14)*.23;
  const u=Math.sqrt(1-y*y),angle=a+(.5-rand(d,11))*.51;
  const dir=V(Math.cos(angle)*u,y,Math.sin(angle)*u);
  const roll=.46*Math.sin(angle*5.+y*2.1+seed);
  const core=.48+.33*Math.cbrt(rand(d,19))+.12*rand(d,3);
  const gain=core*(.92+.17*Math.sin(a*2.9+y*6.1));
  const at=dir.clone().multiplyScalar(gain);at.y+=.015*roll;
  const heading=a+rand(d,23)*5.70;
  const axis=V(Math.cos(heading),(.46-rand(d,42))*.87,Math.sin(heading)).normalize();
  const side=V(-Math.sin(heading),.82*(.5-rand(d,27)),Math.cos(heading)).normalize();
  const normal=V().crossVectors(axis,side).normalize(),size=.127+.112*rand(d,71),width=size*(.43+.19*rand(d,87));
  const tone=greens[(i+seed)%greens.length].clone().lerp(golden,.19+.19*rand(d,88)).multiplyScalar(.73+.24*rand(d,85)+.145*y);
  const off=pos.length/3;
  for(const [j,[x,z]] of leafV.entries()){
   const q=at.clone().addScaledVector(axis,x*size).addScaledVector(side,z*width).addScaledVector(normal,size*(j===8?.27:.065*x-.122*x*x));
   pos.push(...q.toArray());rgb.push(...tone.clone().multiplyScalar(.89+.20*rand(d,j+77)+(j===8?.078:0)).toArray());
   if(j<8)ids.push(off+j,off+(j+1)%8,off+8);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(ids);
 g.computeVertexNormals();g.computeBoundingBox();return g;
}
// New, layered woodland below the West ridge crest. It uses the actual
// existing scenic hill triangle heights as its seat and stays outside
// the original world bounds. No imported meshes and no native edits.
export function buildWestReservoirRavine(scene,base){
 base.updateMatrixWorld(true);scene.updateMatrixWorld(true);
 const ground=base.getObjectByName('WIP_precinct_ground');
 if(!ground?.isMesh)throw Error('Missing original West ground boundary');
 const bounds=new T.Box3().setFromObject(ground,true);
 if(Math.abs(bounds.min.x+247)>.015)throw Error('Wrong original West ground boundary');
 const ridge=scene.getObjectByName('Beyond the West Gate: two folded watershed ridges');
 const terrain=ridge?.children.find(x=>x.isMesh&&x.name==='Far fold terrain');
 if(!terrain)throw Error('Enable the verified West ridge before laying its ravine');
 const ray=new T.Raycaster(V(0,80,0),V(0,-1,0),0,95);
 const groundY=(x,z)=>{
  ray.ray.origin.set(x,80,z);return ray.intersectObject(terrain,false)[0]?.point.y??null;
 };
 const group=new T.Group();group.name='West reservoir wooded ravine';
 const stems=[],leafSets=[[],[],[]],roots=[];
 let biggest=0,maxX=-Infinity;
 function stem(a,b,r,map){
  stems.push([a,b,r,map]);maxX=Math.max(maxX,a.x+r,b.x+r);
 }
 for(let i=0;i<900&&roots.length<63;i++){
  const z=L(-164,-58,rand(i,1));
  const g=.55+.45*Math.sin((z+155)*.124);
  const center=-259.2-2.7*Math.sin(z*.09)-2.8*Math.sin(z*.178+1.);
  const x=center+(rand(i,5)-.58)*(8+g*10), y=groundY(x,z);
  if(y===null||y<1.1||y>21.8||rand(i,31)>g||x>-253.1)continue;
  const champ=rand(i,16)>.87,sp=champ?3.5:2.45;
  if(roots.some(p=>Math.hypot(p[0]-x,p[2]-z)<sp))continue;
  const h=champ?5.4+rand(i,7)*3.5:2.85+rand(i,7)*3.26;
  const r=.13+h*.021,lean=(rand(i,8)-.48)*h*.24,sw=.32*h+rand(i,9)*.55;
  const foot=V(x,y-.17,z),waist=V(x+lean*.4,y+h*.38,z+(rand(i,2)-.5)*.31),fork=V(x+lean*.86,y+h*.64,z+(rand(i,11)-.5)*.53);
  stem(foot,waist,r,.92+rand(i,19)*.22);stem(waist,fork,r*.68,.96);
  for(let k=0;k<7;k++){
   const s=k===0?0:(.58+rand(i,k+71)*.27),a=k*2.399963+rand(i,6)*6.283;
   const tip=V(x+lean+Math.cos(a)*s*sw,y+h*(.69+rand(i,k+42)*.22+(k===0?.075:0)),z+Math.sin(a)*s*sw);
   const lobe=(k===0?1.22:.66+rand(i,k+91)*.60)*(.39+sw*.47);
   const from=k%4===1?waist:fork;
   const branch=from.clone().lerp(tip,k===0?.79:.60);branch.y-=h*.069;stem(from,branch,r*(k===0?.42:.31),.84+(k%3)*.12);
   stem(branch,tip,r*.17,.88);
   leafSets[(i+k)%3].push([tip,lobe*(.94+.18*rand(i,k+28)),lobe*(.67+.22*rand(i,k+86)),lobe*(.79+.22*rand(i,k+20)),a]);
   maxX=Math.max(maxX,tip.x+lobe*1.32);
  }
  roots.push([x,y,z]);biggest=Math.max(biggest,h);
 }
 if(roots.length!==63||maxX>=-247.08)throw Error('Ravine canopy cross-check '+JSON.stringify([roots.length,maxX]));
 const stemGeo=new T.CylinderGeometry(.44,1,1,8,1);
 const stemMat=new T.MeshStandardMaterial({color:'#51483a',roughness:.96});
 const canopyMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide});
 const W=new T.InstancedMesh(stemGeo,stemMat,stems.length),o=new T.Object3D(),up=V(0,1,0);
 for(const [i,[a,b,r,c]] of stems.entries()){
  o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());o.scale.set(r,a.distanceTo(b),r);o.updateMatrix();
  W.setMatrixAt(i,o.matrix);W.setColorAt(i,new T.Color(c,c,c));
 }
 W.computeBoundingSphere();group.add(W);
 for(const [s,data] of leafSets.entries()){
  const M=new T.InstancedMesh(makeCrown(s),canopyMat,data.length);
  for(const [i,[p,x,y,z,a]] of data.entries()){
   o.position.copy(p);o.rotation.set(.09*Math.sin(a),a,.13*Math.cos(a));o.scale.set(x,y,z);o.updateMatrix();M.setMatrixAt(i,o.matrix);
  }
  M.computeBoundingSphere();group.add(M);
 }
 scene.add(group);
 return {root:group,toggle:on=>{group.visible=!!on;},receipt:{
  sceneryOnly:true,sourceWestEdge:bounds.min.x,originalGroundUnchanged:true,rootedTrees:roots.length,crownClusters:leafSets.flat().length,
  taperedBranches:stems.length,tallestTree:+biggest.toFixed(2),maxCanopyX:+maxX.toFixed(2),rootsOnExistingScenicRidge:roots.length
 }};
}
