import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),lerp=T.MathUtils.lerp,sm=T.MathUtils.smoothstep;
const tau=Math.PI*2;
const hash=(a,b=0)=>{const p=Math.sin(a*71.921+b*36.482+.7133)*43835.139;return p-Math.floor(p);};
const X0=-246.15,X1=-235.14,Z0=115.2,Z1=235.24;
const pin=new T.Vector3(),up=V(0,1,0),axis=V(),mid=V(),rot=new T.Quaternion();
function profile(x,z){
 const u=(x-X0)/(X1-X0),v=(z-Z0)/(Z1-Z0);
 const tail=sm(v,0,.068)*(1-sm(v,.908,1));
 const shoulder=.40+.092*Math.sin((z-118)*.078)+.046*Math.cos(z*.312);
 const left=Math.max(.012,shoulder), right=Math.max(.012,1-shoulder);
 const radial=u<shoulder?u/left:(1-u)/right;
 const shelf=Math.pow(Math.max(0,radial),u<shoulder?.83:1.54);
 const broad=1.0+.243*Math.sin(z*.12)+.136*Math.cos(z*.247)+.079*Math.sin(z*.439);
 return tail*shelf*broad*3.55;
}
function timber(){
 const mat=new T.MeshStandardMaterial({vertexColors:false,color:'#d9c4a0',roughness:.92});
 mat.customProgramCacheKey=()=>'hover-west-coppice-tree-mottling-v1';
 mat.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float i=sin(dot(vViewPosition,vec3(31.0,4.11,28.9)))*sin(vViewPosition.y*12.4);
   diffuseColor.rgb*=.87+.11*i;`);
 };
 return mat;
}
function instance(root,g,m,rows,name){
 if(!rows.length)throw Error(name+' is empty');
 const batch=new T.InstancedMesh(g,m,rows.length);
 const p=new T.Matrix4();
 for(const [i,[xyz,q,s,k]] of rows.entries()){
  p.compose(xyz,q,s);batch.setMatrixAt(i,p);batch.setColorAt(i,k);
 }
 batch.name=name;batch.instanceMatrix.needsUpdate=true;batch.instanceColor.needsUpdate=true;
 batch.computeBoundingBox();batch.computeBoundingSphere();batch.castShadow=true;batch.receiveShadow=true;root.add(batch);
 return batch;
}
export function buildHoverWestCoppiceHorizon(scene,base){
 const paved=base.getObjectByName('zone_paving_precise_footprint_and_Park_Gate_route'),
 hover=base.getObjectByName('HOVER_|_ground_extension_y_-128_to_-248'),
 climb=base.getObjectByName('CLIMB_|_southern_ground_extension_y_-60_to_-128');
 if(!paved?.isMesh||!hover?.isMesh||!climb?.isMesh)throw Error('Expected the original west yard footprint and two ground donors');
 scene.updateMatrixWorld(true);
 const core=[paved.geometry,hover.geometry,climb.geometry];
 const bank=new T.Box3().setFromObject(paved,true);
 if(Math.abs(bank.min.x+234)>.034)throw Error('This horizon keeps clear of the native riding floor');
 const check=new T.Raycaster(V(),V(0,-1,0),0,2),foot=[hover,climb];
 function ground(x,z){
  check.ray.origin.set(x,1.24,z);
  return check.intersectObjects(foot,false)[0]?.point.y??null;
 }
 let surveyed=0;const P=[],Q=[],I=[],N=92,M=16;
 const low=C('#77764f'),midTone=C('#6c7250'),rim=C('#3d5440'),chalk=C('#998f75');
 for(let j=0;j<=N;j++)for(let i=0;i<=M;i++){
  const v=j/N,u=i/M;
  const x=lerp(X0,X1,u)+Math.sin(v*11.9+u*7.6)*.16*Math.sin(u*Math.PI),z=lerp(Z0,Z1,v);
  const y=ground(x,z);
  if(!Number.isFinite(y)||y<-.13||y>.09)throw Error('Coppice outside original native floor '+[x,z,y]);
  surveyed++;const h=profile(x,z);
  P.push(x,y+Math.max(0,h)-.015,z);
  const shade=.37+.42*hash(i,j),arid=.5+.5*Math.sin(z*.39+u*3.8);
  const color=low.clone().lerp(midTone,.3+shade*.35).lerp(rim,h*.095).lerp(chalk,(.06+.30*arid)*sm(h,.47,1.74));
  color.multiplyScalar(.84+.31*hash(i+17,j+5));Q.push(color.r,color.g,color.b);
  if(i<M&&j<N){const k=j*(M+1)+i;I.push(k,k+M+1,k+1,k+1,k+M+1,k+M+2);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3))
   .setAttribute('color',new T.Float32BufferAttribute(Q,3)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();
 const soil=new T.MeshStandardMaterial({vertexColors:true,color:'#e0dbc0',roughness:.98});
 soil.customProgramCacheKey=()=>'hover-west-coppice-limestone-belt-v1';
 soil.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 hovHorizon;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n hovHorizon=position;');
  s.fragmentShader='varying vec3 hovHorizon;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  vec3 p=hovHorizon;
  float bands=sin(p.y*13.6+sin(p.z*.33)*1.71+sin(p.z*.13+1.)*1.18+p.x*.31);
  float grain=sin(p.z*21.13+p.x*17.3)*sin(p.y*30.56-p.z*26.82);
  float detail=1.-smoothstep(.027,.29,max(length(dFdx(p)),length(dFdy(p))));
  diffuseColor.rgb*=.89+.061*bands+.047*grain*detail;
  `);
 };
 const bankMesh=new T.Mesh(g,soil),root=new T.Group();bankMesh.name='West exercise-yard rooted limestone and grass bank';
 root.name='South Range riding-yard horizon · planted western escarpment';bankMesh.castShadow=true;bankMesh.receiveShadow=true;root.add(bankMesh);
 const trunks=[],caps=[],bushes=[];
 const bark=[C('#645243'),C('#736550'),C('#4e4b3f')],leaves=['#425639','#526348','#67734b','#3b5145','#6c794c','#525e46'].map(C);
 const ident=new T.Quaternion();
 function stem(list,a,b,thickness,col){
  axis.copy(b).sub(a);rot.setFromUnitVectors(up,axis.clone().normalize());
  list.push([mid.copy(a).lerp(b,.5).clone(),rot.clone(),V(thickness,axis.length(),thickness),col]);
 }
 function tree(x,z,seed,h){
  const y=(ground(x,z)??0)+profile(x,z)-.05;
  const at=V(x,y,z),lean=(hash(seed,29)-.5)*.87,crown=V(x+lean,y+h*.69,z+(hash(seed,30)-.5)*.91),
   height=V(x+1.27*lean,y+h,z+(hash(seed,4)-.5)*.95);
  const tint=leaves[seed%leaves.length],wood=bark[seed%bark.length],r=.98+.74*hash(seed,27),stick=(.15+.08*hash(seed,4))*Math.min(1.16,h/5.3);
  stem(trunks,at,crown,stick,wood);stem(trunks,crown,height,stick*.49,wood);
  for(let i=0;i<8;i++){
   const a=i*2.39996+hash(seed,i)*.68,dx=Math.cos(a),dz=Math.sin(a),span=r*(.34+.62*hash(i,seed));
   const k=hash(i+3,seed),c=V(x+dx*span+lean*.65,y+h*(.66+.32*k),z+dz*span);
   const baseBranch=at.clone().lerp(crown,.67+k*.28);
   stem(trunks,baseBranch,c,stick*(.31+.18*k),wood.clone().multiplyScalar(.90+.20*k));
   for(let j=0;j<4;j++){
    const h0=i*7+j,scatter=.35+.59*hash(h0,seed+19),q=(h0*.877+i*1.11+seed)*2.39996;
    const centre=V(c.x+Math.cos(q)*scatter,c.y+.12+.40*hash(h0,seed+27),c.z+Math.sin(q)*scatter);
    const scale=(.60+.54*hash(h0,seed))*Math.min(.99,h*.22);
    caps.push([centre,ident,V(scale,scale*(.56+.39*k),scale*(.85+.25*scatter)),tint.clone().lerp(leaves[(seed+i)%leaves.length],.04+.33*k).multiplyScalar(.76+.32*hash(h0,seed+4))]);
   }
  }
 }
 let planted=0;
 for(let j=0;j<51;j++){
  const z=Z0+1.55+j*(Z1-Z0-3.2)/50+(hash(j,3)-.5)*.86;
  if(j%12===8||j%13===10)continue;
  for(let i=0;i<2;i++){
   if(i&&hash(j,19)<.32)continue;
   const x=(i?-240.5:-243.2)+(hash(j,i+3)-.5)*1.55;
   const h=3.98+2.77*hash(j,i+21)+.67*(Math.sin(j*.41)*.5+.5);
   if(!Number.isFinite(ground(x,z)))throw Error('Tree lacks original terrain');
   tree(x,z,62*j+17*i,h);planted++;
  }
 }
 for(let i=0;i<112;i++){
  const z=Z0+1+(Z1-Z0-2)*hash(i,7),x=-239.2+2.6*hash(i,21);
  if(ground(x,z)===null)continue;
  const y=profile(x,z),r=.35+.62*hash(i,16),a=hash(i,37)*tau;
  bushes.push([V(x+.13*Math.cos(a),y+.28+.19*hash(i,9),z+.31*Math.sin(a)),ident,V(r,r*.64,r*.85),leaves[i%leaves.length].clone().multiplyScalar(.8+.32*hash(i,22))]);
 }
 const barkGeo=new T.CylinderGeometry(.48,1,1,7);
 const crownGeo=new T.IcosahedronGeometry(1,2),p=crownGeo.attributes.position;
 for(let i=0;i<p.count;i++){
  const v=pin.fromBufferAttribute(p,i),w=1+.11*Math.sin(v.x*13.+v.y*21.3)*Math.cos(v.z*16.93+v.y*8.9);
  v.multiplyScalar(w);p.setXYZ(i,v.x,v.y,v.z);
 }
 crownGeo.computeVertexNormals();
 instance(root,barkGeo,timber(),trunks,'Layered tapered trunks within native west verge');
 instance(root,crownGeo,new T.MeshStandardMaterial({color:'#e1e7ba',roughness:.96}),caps,'Layered fine coppice crowns outside the course');
 instance(root,new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:'#a3a57c',roughness:.98}),bushes,'Terrace scrub along the existing west edge');
 scene.add(root);scene.updateMatrixWorld(true);
 const aabb=new T.Box3().setFromObject(root);
 if(paved.geometry!==core[0]||hover.geometry!==core[1]||climb.geometry!==core[2]||aabb.max.x>bank.min.x-.40)
  throw Error('Western greenery intrudes into the signed riding yard');
 return {root,toggle(on){root.visible=!!on;},receipt:{nativeFloorPreserved:true,nativeCoursePreserved:true,originalGroundSamples:surveyed,
  plantedTrees:planted,understory:bushes.length,groveCrownClusters:caps.length,terrainDrawBatches:4,closestCourseReserve:+(bank.min.x-aabb.max.x).toFixed(3),
  signedEnvelope:[X0,X1,Z0,Z1],addedColliders:0}};
}
