import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=s=>new T.Color(s),L=T.MathUtils.lerp;
const tau=2*Math.PI;
const R=(i,j,k=0)=>{const v=Math.sin(i*133.459+j*37.719+k*41.117+.392)*43743.551;return v-Math.floor(v);};
const barks=['#655447','#766453','#56463a'].map(C);
const leafPalette=['#526345','#657d44','#3f573b','#839753','#5b753d','#9a9752'].map(C);
const placements=[
 // Two irregular belts, not a line of repeated trees. The broken interior
 // lets the greenhouse and the far Park climb silhouette stay visible.
 [-119.3,99.4,6.8],[-116.2,102.7,7.9],[-111.0,103.7,6.0],
 [-108.1,107.8,7.3],[-114.4,109.2,8.4],[-118.0,111.2,6.3],
 [-111.8,115.4,8.1],[-106.5,113.5,7.8],[-116.6,117.8,6.9],
 [-109.7,121.3,8.3],[-114.1,124.2,6.1],[-121.2,121.0,5.7]
];
function branch(a,r0,r1,seed){
 const I=[],P=[],N=8;
 for(const [k,p] of a.entries()){
  const direction=a[Math.min(k+1,a.length-1)].clone().sub(a[Math.max(k-1,0)]).normalize(),
   left=V(0,0,1).cross(direction).normalize(),up=direction.clone().cross(left).normalize();
  const rad=L(r0,r1,(k/(a.length-1))**.74);
  for(let j=0;j<N;j++){
   const t=tau*j/N,q=rad*(.84+.30*R(j,k,seed));
   P.push(...p.clone().addScaledVector(left,q*Math.cos(t)).addScaledVector(up,q*Math.sin(t)).toArray());
   if(k>0){const i=k*N+j,h=k*N+(j+1)%N;I.push(i-N,h-N,i,i,h-N,h);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setIndex(I);
 g.computeVertexNormals();return g;
}
function newLeaf(){
 const n=[[0,0,0],[.14,.012,-.37],[.31,.033,-.50],[.55,.052,-.45],[.76,.024,-.30],[1,-.065,-.015],
  [.80,.009,.26],[.57,.045,.45],[.37,.053,.49],[.17,.021,.35],[.50,.087,0]];
 const f=[];for(let i=0;i<10;i++)f.push(i,(i+1)%10,10);
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(n.flat(),3)).setIndex(f);
 const colors=n.flatMap((_,i)=>i===10?[1.07,1.07,1.01]:[.78+.10*R(i,3),.87+.08*R(i,5),.77+.14*R(i,13)]);
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
 return g;
}
export function plantParkOrchardWindbreak(scene,floorY,walk){
 if(typeof floorY!=='function'||typeof walk?.frame!=='function')throw Error('Expected native Park ground and connected walk');
 const path=Array.from({length:153},(_,i)=>V(...walk.frame(i/152).eye));
 const away=(x,z)=>Math.min(...path.map(p=>Math.hypot(x-p.x,z-p.z)));
 scene.updateMatrixWorld(true);
 const solids=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material?.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const q=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(q.max.x<-125||q.min.x>-100||q.max.z<93||q.min.z>131||q.max.y<.36||q.min.y>9.4)return;
  if(q.max.x-q.min.x>41&&q.max.z-q.min.z>41)return;
  if(/ground|paving|floor|road|soil/i.test(o.name)&&q.max.y<.62)return;
  solids.push([o,q]);
 });
 const ray=new T.Raycaster(V(),V(0,-1,0),0,9.5),bases=[];
 let probes=0;
 for(const [i,[x,z,h]] of placements.entries()){
  let chosen=null;
  for(const [dx,dz] of [[0,0],[.76,-.23],[-.76,.43],[1.11,.83],[-1.21,-.58],[.23,1.22]]){
   const px=x+dx,pz=z+dz,y=floorY(px,pz);
   if(!Number.isFinite(y)||y<-.30||y>.67||away(px,pz)<4.8||bases.some(t=>Math.hypot(t[0]-px,t[2]-pz)<3.2))continue;
   let safely=true;
   for(const [ox,oz] of [[0,0],[.51,.1],[-.48,.09],[-.12,-.48],[.08,.52]]){
    const u=px+ox,w=pz+oz,g=floorY(u,w);probes++;
    if(!Number.isFinite(g)||Math.abs(y-g)>.34){safely=false;break;}
    const list=solids.filter(([,b])=>u>=b.min.x&&u<=b.max.x&&w>=b.min.z&&w<=b.max.z).map(([o])=>o);
    if(list.length){
     ray.ray.origin.set(u,g+h+.5,w);
     if(ray.intersectObjects(list,false).some(q=>q.point.y>g+.31)){safely=false;break;}
    }
   }
   if(safely){chosen=[px,y,pz,h,i];break;}
  }
  if(chosen)bases.push(chosen);
 }
 if(bases.length<7)throw Error('The east orchard needs both grounded windbreak bands: '+bases.length);
 const root=new T.Group(),d=drafter(),flakes=[];
 root.name='Park orchard · layered east windbreak behind the glasshouse';
 const minY=2.36;let stems=0,groundCloseness=Infinity;
 for(const [x,y,z,h,k] of bases){
  groundCloseness=Math.min(groundCloseness,away(x,z));
  const p=V(x,y-.08,z),angle=R(k,8)*tau,lean=V(Math.cos(angle),0,Math.sin(angle)).multiplyScalar(.38+R(k,3)*.47);
  const limb=p.clone().addScaledVector(lean,.45).add(V(0,h*.39,0));
  const crown=p.clone().add(lean).add(V(0,h*.89,0));
  const dark=barks[k%3];
  d.add('oak',branch([p,p.clone().add(V(-.08,h*.16,.08)),limb,limb.clone().lerp(crown,.48),crown],h*.049,h*.007,k),dark,null,.036,k);
  stems++;
  for(let j=0;j<11;j++){
   const a=j*2.399963+angle,Rx=V(Math.cos(a),0,Math.sin(a));
   const low=h*(.33+.21*R(k,j)),top=h*(.60+.43*R(j,k,9)),reach=h*(.22+.19*R(k,j,5));
   const start=p.clone().lerp(limb,.68).add(V(0,low-h*.26,0));
   const mid=start.clone().addScaledVector(Rx,reach*.42).add(V(0,(top-low)*.53,0));
   const tip=start.clone().addScaledVector(Rx,reach*.91).add(V(0,top-low,0));
   d.add('oak',branch([start,mid,tip],h*.020,h*.003,j+k*17),dark.clone().multiplyScalar(.90+.20*R(k,j,6)),null,.037,k+j*17);stems++;
   for(let q=0;q<5;q++){
    const aa=a+.61*(q-2)+.29*R(j,k,q),by=V(Math.cos(aa),.36+.49*R(q,j,k),Math.sin(aa));
    const knee=mid.clone().lerp(tip,.28+.64*R(k,j,q));
    const l=.43+.72*R(j,q,k),shoot=knee.clone().addScaledVector(by,l);
    d.add('oak',branch([knee,knee.clone().lerp(shoot,.58),shoot],.023,.006,q+41*j+19*k),dark,null,.027,k+j+q);stems++;
    for(let i=0;i<9;i++){
     const a=i*2.399963+aa+.51*R(i,q,j),t=.35+.63*R(i,k,q),w=.17+.27*R(i,j,k);
     const pt=knee.clone().lerp(shoot,t).addScaledVector(V(Math.cos(a),.7*(R(i,j,q)-.50),Math.sin(a)),.25+.46*R(q,j,i));
     if(pt.y-y<minY)continue;
     const orient=V(Math.cos(a),.54*(R(i,j,k)-.32),Math.sin(a)).normalize();
     const tilt=new T.Quaternion().setFromUnitVectors(V(1,0,0),orient);
     flakes.push({pt,tilt,scale:V(w,.82*w,.68*w),shade:leafPalette[(j+i+k)%leafPalette.length].clone().multiplyScalar(.87+.27*R(i,k,j))});
    }
   }
  }
 }
 d.attach(root);
 const foliage=new T.InstancedMesh(newLeaf(),new T.MeshStandardMaterial({vertexColors:true,roughness:.87,side:T.DoubleSide}),flakes.length);
 foliage.name='Shaped composite leaves above the orchard walk';foliage.castShadow=true;foliage.receiveShadow=true;
 const m=new T.Matrix4();
 for(const [i,f] of flakes.entries()){
  m.compose(f.pt,f.tilt,f.scale);foliage.setMatrixAt(i,m);foliage.setColorAt(i,f.shade);
 }
 foliage.computeBoundingBox();foliage.computeBoundingSphere();root.add(foliage);scene.add(root);
 return {root,toggle:on=>{root.visible=!!on;},receipt:{trees:bases.length,stems,leaves:flakes.length,groundProbes:probes,
  sourcePositions:bases.map(a=>a.map(x=>+x.toFixed(3))),minTrunkSetback:+groundCloseness.toFixed(3),
  keptExistingWalk:true,addedColliders:0,originalWalkMeters:walk.receipt.meters}};
}
