import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {northCourseRidgeHeight as h} from './north-course-sawtooth.mjs';

const V=(...p)=>new T.Vector3(...p),up=V(0,1,0),L=T.MathUtils.lerp;
const locations=[[-135,-252,12.4,'West stand'],[-72,-252,12.0,'East stand']];
const m=(color,roughness,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
function roofTile(a,b,c,d){
 const p=[...a,...b,...c,...d,...a.map((x,i)=>i===1?x-.086:x),...b.map((x,i)=>i===1?x-.086:x),...c.map((x,i)=>i===1?x-.086:x),...d.map((x,i)=>i===1?x-.086:x)];
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex([0,1,2,0,2,3,4,6,5,4,7,6,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,3,7,4,3,4,0]);
 g.computeVertexNormals();
 return g;
}
export function buildNorthernOvalOverlooks(scene,base){
 const ground=base.getObjectByName('WIP_precinct_ground'),ridge=scene.getObjectByName('North course sawtooth ridge and scree');
 if(!ground?.isMesh||!ridge?.isGroup)throw Error('Native North supports are missing');
 base.updateMatrixWorld(true);scene.updateMatrixWorld(true);
 const bound=new T.Box3().setFromObject(ground,true).min.z;
 if(Math.abs(bound+245)>.0002)throw Error('Native north boundary no longer matched');
 const pine=ridge.children.find(o=>o.isInstancedMesh&&o.geometry.hasAttribute('color')),trees=[],tmp=new T.Matrix4();
 if(!pine)throw Error('North pine spacing must be preserved');
 for(let i=0;i<pine.count;i++){pine.getMatrixAt(i,tmp);trees.push([tmp.elements[12],tmp.elements[14]]);}
 const materials=[m('#756955',.92),m('#8b754e',.82),m('#504937',.94),m('#556353',.78,.14),m('#586352',.86),m('#6d715a',.85)];
 const sharedBox=new T.BoxGeometry(1,1,1),out=new T.Group();out.name='Northern oval spectators’ timber overlooks beyond the original course';
 let units=0,courses=0,roofPanels=0;
 for(const [k,[x,z,w,label]] of locations.entries()){
  const front=z+2.8,back=z-2.7;
  if(front+.42>=bound||trees.some(([a,b])=>Math.abs(a-x)<w*.5+1.64&&Math.abs(b-z)<3.81))throw Error('Spectator footprint would affect the native course or scenic rooted trees');
  const g=[];
  const P=[-w*.5+.44,-w*.166,w*.166,w*.5-.44].map(a=>x+a);
  const footing=P.flatMap(a=>[front-.50,z,back+.44].map(b=>h(a,b)));
  const deck=Math.max(...footing)+.57;
  const yy=(x,z)=>h(x,z);
  function add(a,o){const q=o.index?o.toNonIndexed():o;g[a]??=[];g[a].push(q);if(q!==o)o.dispose();}
  function box(a,p,s){add(a,sharedBox.clone().scale(...s).translate(...p));}
  function beam(a,p,r,wide,deep){
   const u=V(...p),v=V(...r),d=v.clone().sub(u);
   const q=new T.Quaternion().setFromUnitVectors(up,d.clone().normalize()),mid=u.clone().lerp(v,.5);
   const t=new T.Matrix4().compose(mid,q,V(wide,d.length(),deep));add(a,sharedBox.clone().applyMatrix4(t));units++;
  }
  for(const i of P)for(const b of [front-.50,z,back+.44]){
   const foot=yy(i,b)-.24,dh=deck-.34-foot;
   const count=Math.ceil(dh/.29);
   for(let j=0;j<count;j++){
    const t=(j+.5)/count;
    box(0,[i,foot+dh*t,b],[L(.54,.37,t),dh/count-.008,L(.57,.42,t)]);courses++;
   }
   box(0,[i,deck-.31,b],[.58,.28,.62]);
  }
  // Two low timber tiers sit behind a front balcony. No public traversal
  // collision is added because the complete stand is behind the native edge.
  box(2,[x,deck-.10,z],[w,.22,5.22]);
  for(let j=0;j<14;j++)box(j%4===0?2:1,[x,deck+.035,front-.20-(j+.5)*.36],[w-.13,.091,.347]);
  for(const y of [0.,.48,.92]){
   const dz=(y+.21)*.99;
   box(1,[x,deck+.28+y,z-.09-dz],[w-.93,.13,.36]);
   for(const a of P)box(2,[a,deck+.23+y*.5,z-.09-dz],[.14,.43+y,.16]);
  }
  const yF=deck+3.30,yBack=deck+2.90,yPeak=deck+4.06,mid=z+.22;
  for(const a of P){
   box(2,[a,(deck+yF)/2,front-.36],[.23,yF-deck,.23]);
   box(2,[a,(deck+yBack)/2,back+.31],[.26,yBack-deck,.24]);
   beam(1,[a,deck+2.51,front-.36],[a,yF-.12,front-1.31],.15,.13);
   beam(1,[a,deck+2.10,back+.31],[a,yBack-.13,back+1.23],.16,.15);
   beam(2,[a,yF-.08,front],[a,yPeak-.10,mid],.15,.17);beam(2,[a,yPeak-.10,mid],[a,yBack-.08,back],.15,.17);
   box(3,[a,deck+1.0,front+.16],[.09,.65,.094]);
  }
  for(const [b,y] of [[front+.16,deck+1.23],[front+.16,deck+.75],[back+.12,deck+1.34]])beam(3,[x-w*.51,y,b],[x+w*.51,y,b],.070,.090);
  for(const [j,[z0,z1,a,b]] of [[front+.52,mid,yF,yPeak],[mid,back-.41,yPeak,yBack]].entries()){
   for(let i=0;i<22;i++){
    const l=x-w*.537+i*(w*1.074/22),r=l+w*1.074/22+.012;
    const wave=.015*Math.sin(i*1.73+k*2);
    add(4+((i+j+k)%5===0?1:0),roofTile([l,a+wave,z0],[r,a+wave,z0],[r,b+wave,z1],[l,b+wave,z1]));
    beam(3,[l+.014,a+.041,z0],[l+.014,b+.041,z1],.021,.037);roofPanels++;
   }
  }
  beam(3,[x-w*.556,yPeak+.076,mid],[x+w*.556,yPeak+.076,mid],.118,.179);
  // Backed ash infill and a recognizable stair silhouette support the seating.
  for(let i=0;i<23;i++){
   const a=x-w*.465+(i+.5)*w*.93/23;
   box(i%5===0?2:1,[a,deck+1.27,back+.38],[w*.926/23-.027,2.30,.094]);
  }
  for(let i=0;i<5;i++)box(0,[x-w*.435,deck-.12-i*.13,front+.025+i*.062],[1.32,.17,.23+i*.042]);
  const stand=new T.Group();stand.name=label;
  g.forEach((many,i)=>{
   const geo=mergeGeometries(many,false);for(const t of many)t.dispose();
   if(!geo)throw Error('Unbatched roof stand');
   geo.computeBoundingSphere();const mesh=new T.Mesh(geo,materials[i]);mesh.castShadow=true;mesh.receiveShadow=true;stand.add(mesh);
  });
  out.add(stand);
 }
 scene.add(out);
 return {root:out,toggle:on=>{out.visible=!!on;},receipt:{sceneryOnly:true,nativeNorthBoundary:bound,overviewStructures:2,roofPanels,rockFittedFoundations:courses,supportMembers:units,originalPineStemsUnchanged:true,addedColliders:0,meshBatches:out.children.reduce((n,v)=>n+v.children.length,0)}};
}
