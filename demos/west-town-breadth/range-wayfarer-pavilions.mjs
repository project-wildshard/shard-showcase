import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=h=>new T.Color(h),L=T.MathUtils.lerp,TAU=2*Math.PI;
const D=(i,j)=>{const a=Math.sin(i*81.548+j*161.723+11.82)*43758.545;return a-Math.floor(a);};
const groups=[
 {title:'Gate tea shelter',sites:[[-49,72],[-49.8,74.2],[-48,78],[-46.2,77],[-53.4,74.16],[-24.7,75.9]],angle:.16,width:5.8,deep:3.9},
 {title:'South commons resting hall',sites:[[-32.9,114],[-32.5,118],[-30.7,120.8],[-29.7,124.7],[-56.8,116],[-30,135.8]],angle:-.29,width:6.45,deep:4.1},
 {title:'Field marshals’ belvedere',sites:[[-62.2,140.1],[-58.4,138],[-57.7,141.7],[-56.1,142.7],[-63.3,136.7],[-27.1,146.3]],angle:.14,width:5.8,deep:4.05}
];
const timber=['#5a4a39','#6c5642','#83694d','#a07f54'].map(C),chalk=['#746f62','#8c8370','#a5997f','#968a73'].map(C);
const tile=[['#57695d','#65786b','#526653','#718378'],['#6a584b','#826956','#9a7960','#94745e'],['#4e6267','#657e79','#708982','#607671']].map(a=>a.map(C));
function bank(){
 const p=[],r=[],ix=[];
 const pt=(q,c)=>{const i=p.length/3;p.push(...q.toArray());r.push(...c.toArray());return i;};
 return {q(a,b,c,d,t){const i=[a,b,c,d].map(s=>pt(s,t));ix.push(i[0],i[1],i[2],i[0],i[2],i[3]);},
  make(g,c){const a=g.attributes.position,k=p.length/3;for(let j=0;j<a.count;j++)pt(V().fromBufferAttribute(a,j),c.clone().multiplyScalar(.89+.14*D(j,k)));
   for(const i of g.index?.array??Array.from({length:a.count},(_,i)=>i))ix.push(k+i);g.dispose();},
  mesh(name,roughness){const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
    .setAttribute('color',new T.Float32BufferAttribute(r,3)).setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
   const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness,side:T.DoubleSide}));m.name=name;m.castShadow=true;m.receiveShadow=true;return m;}};
}
function lengthened(geometry,a,b,w,d){
 const v=b.clone().sub(a);const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),v.clone().normalize());
 return geometry.applyMatrix4(new T.Matrix4().compose(a.clone().lerp(b,.5),q,V(w,v.length(),d)));
}
function bar(layer,a,b,w,d,t,taper=false){
 layer.make(lengthened(taper?new T.CylinderGeometry(.70,1,1,10):new T.BoxGeometry(1,1,1),a,b,w,d),t);
}
function cornerStone(layer,f,u,w,depth,h,c){
 const ring=[[-.5,-.25],[-.38,-.5],[.37,-.49],[.5,-.35],[.5,.27],[.32,.5],[-.35,.5],[-.5,.29]];
 const a=ring.map(([x,y])=>f(u+x*w,h+.02,y*depth)),b=ring.map(([x,y])=>f(u+x*w*.94,h+.272,y*depth*.94));
 for(let j=0;j<8;j++){const k=(j+1)%8;layer.q(a[j],a[k],b[k],b[j],c.clone().multiplyScalar(.82+.21*D(j,h)));}
 for(let j=1;j<7;j++)layer.q(b[0],b[j],b[j+1],b[j+1],c);
}
export function buildRangeWayfarerPavilions(scene,base,floorY,viewAt){
 const donor=base.getObjectByName('WIP_precinct_ground'),o=scene.getObjectByName('Range approach · graded sunlit commons and fern-covered banks');
 if(!donor?.isMesh||!o?.isGroup||typeof viewAt!=='function')throw Error('Native Range commons and its signed route are required');
 const old=donor.geometry;scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(V(0,6,0),V(0,-1,0),0,6.35),obstacles=[];
 const route=Array.from({length:196},(_,i)=>viewAt(i/195).eye);
 scene.traverseVisible(m=>{
  if(!m.isMesh||m===donor||/(sky|backdrop|clouds|haze)/i.test(m.name))return;
  const b=new T.Box3().setFromObject(m,true),s=b.getSize(V());
  if(b.min.x>-17||b.max.x< -78||b.min.z>153||b.max.z<70||b.max.y<.11||s.x>96||s.z>117)return;
  obstacles.push([m,b]);
 });
 let rays=0;const claims=[],report=[],sill=bank(),frame=bank(),roofs=bank();let roofTiles=0,cuts=0;
 function seat(q,x,z){
  const c=Math.cos(q.angle),s=Math.sin(q.angle),edge=[];
  for(let i=0;i<7;i++)for(let j=0;j<7;j++){
   const a=L(-q.width*.5-.46,q.width*.5+.46,i/6),b=L(-q.deep*.5-.51,q.deep*.5+.51,j/6);
   const u=x+a*c+b*s,v=z-a*s+b*c;
   const y=floorY(u,v);if(!Number.isFinite(y)||y<-.22||y>.58)return null;
   const dist=Math.min(...route.map(([i,,j])=>Math.hypot(u-i,v-j)));
   if(dist<3.90||claims.some(([a,b])=>Math.hypot(a-u,b-v)<4.95))return null;
   const meshes=obstacles.filter(([,b])=>u>=b.min.x&&u<=b.max.x&&v>=b.min.z&&v<=b.max.z&&b.min.y<5.9).map(([m])=>m);
   ray.ray.origin.set(u,6,v);rays++;
   if(ray.intersectObjects(meshes,false).some(h=>h.point.y>y+.14))return null;
   edge.push([y,dist]);
  }
  const ys=edge.map(([y])=>y),max=Math.max(...ys),min=Math.min(...ys);
  if(max-min>.19)return null;
  return {y:max,spread:max-min,clear:Math.min(...edge.map(([,d])=>d))};
 }
 for(const [i,q] of groups.entries()){
  let a=null;
  for(const [x,z] of q.sites){const s=seat(q,x,z);if(s){a={x,z,...s};break;}}
  if(!a)throw Error('No clear original shelter footing '+q.title);
  const {x,y,z,clear,spread}=a;claims.push([x,z]);
  const co=Math.cos(q.angle),si=Math.sin(q.angle),w=q.width,d=q.deep, f=(u,h,v)=>V(x+u*co+v*si,y+h,z-u*si+v*co);
  const cx=w*.437,cz=d*.43,level=2.92+i*.07;
  for(const j of [-1,1])for(const k of [-1,1]){
   const a=f(j*cx,-.042,k*cz),b=f(j*cx,.354,k*cz),top=f(j*cx,level,k*cz);
   sill.make(lengthened(new T.CylinderGeometry(.522,.633,1,8),a,b,1,1),chalk[(i+j+k+4)%4]);
   bar(frame,b,top,.155,.155,timber[(i+j+k+4)%4],true);
   for(const s of [-1,1]){
    const q=s===-1?f(j*(cx-.79),level-.056,k*cz):f(j*cx,level-.056,k*(cz-.60));
    bar(frame,f(j*cx,level-.73,k*cz),q,.10,.123,timber[(4+i+j)%4],true);
   }
  }
  for(const j of [-1,1]){
   bar(frame,f(-cx-.35,level,j*cz),f(cx+.35,level,j*cz),.18,.235,timber[0]);
   bar(frame,f(j*cx,level,-cz-.23),f(j*cx,level,cz+.23),.156,.195,timber[1]);
  }
  for(let ix=0;ix<13;ix++)for(let iz=0;iz<9;iz++){
   const u=L(-w/2,w/2,(ix+.5)/13),v=L(-d/2,d/2,(iz+.5)/9),du=w/13-.021,dv=d/9-.016;
   const center=(x,h,z)=>f(x,h,z+v);
   cornerStone(sill,center,u,du,dv,.005+(.019*D(ix,iz)),chalk[(i+ix+iz)%4]);cuts++;
  }
  for(const s of [-1,1]){
   const zz=s*d*.286;
   bar(frame,f(-w*.35,.61,zz),f(w*.35,.61,zz),.157,.42,timber[2]);
   for(const x of [-w*.278,w*.278])bar(frame,f(x,.264,zz),f(x,.55,zz),.133,.173,timber[1]);
   bar(frame,f(-w*.35,.89,zz+s*.20),f(w*.35,.89,zz+s*.20),.148,.063,timber[1]);
  }
  const canopy=(u,v)=>f(u*(w*.56+.21),level+.29+(.91+i*.11)*(1-Math.abs(v)**1.24)+.267*Math.abs(u)**3.4+(.095*Math.cos(u*5.16))*(1-Math.abs(v)),v*(d*.54+.24));
  for(let i=0;i<17;i++){
   const u=L(-.96,.96,i/16);
   for(const side of [-1,1])for(let j=0;j<6;j++){
    const a=canopy(u,side*j/6).add(V(0,-.096,0)),b=canopy(u,side*(j+1)/6).add(V(0,-.096,0));
    bar(frame,a,b,.081,.122,timber[(i+j)%4]);
   }
  }
  for(const side of [-1,1]){
   for(let u=0;u<26;u++)for(let v=0;v<7;v++){
    const x=2*u/26-1,xx=2*(u+1.022)/26-1,z=side*v/7,zz=side*(v+1.065)/7, tint=tile[i][(u+2*v)%4].clone().multiplyScalar(.78+.41*D(u+i,v));
    roofs.q(canopy(x,z),canopy(xx,z),canopy(xx,zz).add(V(0,.033,0)),canopy(x,zz).add(V(0,.033,0)),tint);roofTiles++;
   }
   bar(frame,canopy(-.99,side).add(V(0,-.04,0)),canopy(.99,side).add(V(0,-.04,0)),.099,.115,timber[0]);
  }
  for(let j=0;j<22;j++){
   const a=canopy(L(-1,1,j/22),0).add(V(0,.084,0)),b=canopy(L(-1,1,(j+1)/22),0).add(V(0,.084,0));
   bar(roofs,a,b,.125,.20,tile[i][0]);
  }
  report.push({name:q.title,placement:[x,+y.toFixed(3),z],minRouteClearance:+clear.toFixed(2),checkedFooting:49,terrainGauge:+spread.toFixed(3)});
 }
 const root=new T.Group();root.name='Range commons · three sheltered wayside halls on original ground';
 root.add(sill.mesh('Weathered chalk foundations and raised walking slabs',.96),frame.mesh('Tapered oak joints and curved roof battens',.86),roofs.mesh('Layered low-eave tile roofs',.83));scene.add(root);
 function toggle(on){if(donor.geometry!==old)throw Error('Original Range floor changed');root.visible=!!on;}
 toggle(true);
 return {root,toggle,receipt:{pavilions:report,footingRays:rays,laidFloorSlabs:cuts,sculptedRoofTiles:roofTiles,authoredColliders:0,addedDraws:root.children.length}};
}
