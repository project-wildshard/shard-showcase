import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),{lerp:L}=T.MathUtils,tau=Math.PI*2;
const R=(i,j,k=1)=>{const n=Math.sin(i*77.91+j*62.16+k*32.03+.33)*44813.41;return n-Math.floor(n);};
function layer(name,rough){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:rough,side:T.DoubleSide}),p=[];
 function add(g,col){const a=new Float32Array(g.attributes.position.count*3);for(let i=0;i<a.length;i+=3)a.set(col.toArray(),i);g.setAttribute('color',new T.Float32BufferAttribute(a,3));g.deleteAttribute('uv');p.push(g.index?g.toNonIndexed():g);}
 return {add,get:()=>{const m=new T.Mesh(mergeGeometries(p),mat);m.name=name;m.castShadow=true;m.receiveShadow=true;return m;}};
}
function twig(points,r0,r1,tint,layer){
 const P=[],C=[],F=[],n=points.length,radial=7;
 for(const [j,v] of points.entries()){
  const forward=points[Math.min(n-1,j+1)].clone().sub(points[Math.max(0,j-1)]).normalize();
  const lx=forward.clone().cross(V(0,0,1)).normalize(),lz=lx.clone().cross(forward).normalize(),r=L(r0,r1,(j/(n-1))**.69);
  for(let i=0;i<radial;i++){
   const a=i/radial*tau,rr=r*(.89+.23*R(i,j));
   const x=v.clone().addScaledVector(lx,Math.cos(a)*rr).addScaledVector(lz,Math.sin(a)*rr),t=tint.clone().multiplyScalar(.82+.24*R(i,j,9));
   P.push(...x.toArray());C.push(...t.toArray());
   if(j){const b=j*radial+i,c=j*radial+(i+1)%radial;F.push(b-radial,c-radial,b,b,c-radial,c);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setIndex(F);g.computeVertexNormals();
 layer.add(g,tint);
}
export function buildCivicCourtPlanes(scene,base,floorY,{mature=false}={}){
 const focus=base.getObjectByName('22m_obelisk_source_landmark');
 if(!focus?.isMesh||typeof floorY!=='function')throw Error('Expected Civic plaza and native plinth');
 scene.updateMatrixWorld(true);
 const blocker=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o===focus)return;
  const b=new T.Box3().setFromObject(o,true);
  if(b.max.x< -57||b.min.x> -17||b.max.z< -17||b.min.z>17||b.max.y<.23||b.min.y>5.4)return;
  if(/terrain|road|paving|ground plane|floor|stone paths/i.test(o.name))return;
  blocker.push([o,b]);
 });
 const ray=new T.Raycaster(V(0,6.8,0),V(0,-1,0),0,6.7);
 function free(x,z,y){
  ray.ray.origin.set(x,6.8,z);
  const q=blocker.filter(([,b])=>x>=b.min.x-.01&&x<=b.max.x+.01&&z>=b.min.z-.01&&z<=b.max.z+.01).map(([o])=>o);
  return !q.length||!ray.intersectObjects(q,false).some(r=>r.point.y>y+.235);
 }
 const centres=[];
 for(const pts of [
   [[-53.1,-9.83],[-51.3,-15.10],[-51.8,-11.96],[-47.38,-10.31],[-46.90,-15.8]],
   [[-50.9,10.74],[-49.75,14.69],[-46.91,15.02],[-44.95,10.10],[-43.74,9.46]],
 ]){
  let found=null;
  for(const [x,z] of pts){
   const g=floorY(x,z);
   if(g===null||!Number.isFinite(g)||g<.01||g>.22||Math.abs(z)<8.95)continue;
   let okay=true;
   for(let i=0;i<36&&okay;i++){
    const phi=i*tau/36,r=i%3===0?.15:i%3===1?.69:1.27;
    const u=x+r*Math.cos(phi),v=z+r*Math.sin(phi);
    if(Math.abs(v)<6.8||Math.abs((floorY(u,v)??3)-g)>.04||!free(u,v,g)){okay=false;break;}
   }
   if(okay){found=[x,g,z];break;}
  }
  if(found)centres.push(found);
 }
 if(centres.length<2)throw Error('Central avenue needs both safely surveyed tree courts, not one ungrounded prop');
 const stone=layer('Octagonal bonded limestone planter courses',.96);
 const trunks=layer('Split, low outer branches of the Civic plane trees',.94);
 const leafyP=[],leafyI=[],leafyC=[];
 function leaf(pos,a,size,tint,seed){
  const u=V(Math.cos(a),.13+.61*R(seed,3),Math.sin(a)).normalize(),right=V(-u.z,.07,u.x).normalize();
  const verts=[[0,0],[.15,-.45],[.30,-.70],[.48,-.90],[.66,-.66],[.84,-.39],[1,0],[.82,.36],[.66,.63],[.48,.83],[.30,.74],[.14,.41],[.53,0]];
  const off=leafyP.length/3;
  for(const [i,[t,w]] of verts.entries()){
   const q=pos.clone().addScaledVector(u,t*size).addScaledVector(right,w*size*.46);q.y+=i===12?.023*Math.min(1,size/.34):-.12*t*t*size;
   leafyP.push(...q.toArray());leafyC.push(...tint.clone().multiplyScalar(i===12?1.065:.79+.26*R(i,seed)).toArray());
   if(i<12)leafyI.push(off+i,off+(i+1)%12,off+12);
  }
 }
 let leaves=0;
 const types=[C('#485235'),C('#697750'),C('#748249'),C('#929169'),C('#677d51')];
 for(const [tree,[x,y,z]] of centres.entries()){
  const soil=V(x,y+.23,z),rock=C('#978975'),trunk=C('#776752');
  const rim=new T.LatheGeometry([[0,.055],[1.04,.055],[1.13,.087],[1.157,.155],[1.141,.222],[1.096,.277],[1.125,.301],[1.142,.322],[1.09,.349],[.94,.348],[.899,.296],[.898,.218],[.0,.220]].map(([r,a])=>new T.Vector2(r,a)),16).rotateY(Math.PI/16);
  stone.add(rim.translate(x,y,z),rock);
  for(let j=0;j<8;j++){
   const a=j*tau/8+.069;
   const u=V(x+1.092*Math.cos(a),y+.214,z+1.092*Math.sin(a));
   stone.add(new T.BoxGeometry(.27,.096,.127).rotateY(-a+Math.PI/2).translate(...u.toArray()),rock.clone().multiplyScalar(.83+.18*R(tree,j)));
  }
  stone.add(new T.CircleGeometry(.899,32).rotateX(-Math.PI/2).translate(x,y+.221,z),C('#71634b'));
  const ribbon=mature?(tree===0?1.17:-.94):0;
  const split=soil.clone().add(V(.09+ribbon*.43,mature?1.93:2.27,-.16+(mature?(tree===0?-.42:.32):0)));
  twig([soil,soil.clone().add(V(-.081,.56,.04)),soil.clone().add(V(.14+ribbon*.26,1.29,-.12)),split],mature?.294:.237,.15,trunk,trunks);
  if(mature)for(let i=0;i<5;i++){
   const a=i*tau/5+tree*.28,d=V(Math.cos(a),0,Math.sin(a));
   const s=soil.clone().addScaledVector(d,.68);s.y-=.053;
   const m=soil.clone().addScaledVector(d,.32);m.y+=.047;
   const b=soil.clone().addScaledVector(d,.14);b.y+=.36;
   twig([s,m,b],.094,.052,trunk.clone().multiplyScalar(.89+.07*i),trunks);
  }
  for(let i=0;i<(mature?12:9);i++){
   const a=i*2.39996+tree*.89+R(tree,i)*.48;
   const outer=mature&&i%4===2;
   const h=outer?1.21+.84*R(i,tree,7):2.2+R(i,tree,7)*(mature?2.03:1.62);
   const l=(mature?1.54:1.01)+(mature?1.34:.84)*R(i,tree,4),dx=Math.cos(a),dz=Math.sin(a);
   const from=split.clone().add(V(.06*dx,(i%3-1)*.19,.06*dz));
   const bend=from.clone().add(V(dx*l*(outer?.54:.43),h*.57,dz*l*(outer?.54:.43)));
   const end=from.clone().add(V(dx*l,h,dz*l));
   twig([from,bend,end],.121-.013*(i%3),.024,trunk.clone().multiplyScalar(.86+.22*R(tree,i)),trunks);
   for(let j=0;j<(mature?8:6);j++){
    const angle=a-L(-1.7,1.7,j/5)+.21*R(i,j),d=.68+(mature?.69:.41)*R(j,i,tree),origin=bend.clone().lerp(end,.32+.55*R(i,j,26));
    const stroke=origin.clone().add(V(d*Math.cos(angle),.29+.40*R(j,i+6),d*Math.sin(angle)));
    twig([origin,origin.clone().lerp(stroke,.48),stroke],.029,.005,trunk,trunks);
    for(let k=0;k<(mature?37:14);k++){
     const random=R(i*29+j,k,tree),phi=k*2.39996+R(k,j,tree)*.53,dep=.11+(mature?.69:.34)*Math.sqrt(R(k,j,i)),position=origin.clone().lerp(stroke,.38+.67*random)
      .add(V(dep*Math.cos(phi),(mature?.69:.22)*(R(i+tree,k,j)-.52),dep*Math.sin(phi)));
     const leafTone=types[Math.floor(R(k+j,i,tree)*types.length)].clone();
     if(mature){
      const gold=R(i,k,tree)*(.22+.31*Math.max(0,Math.min(1,(position.y-y-3.6)/3.)));
      leafTone.lerp(C(tree===0?'#90965b':'#80934b'),gold).multiplyScalar(.79+.37*R(i+j,k,tree));
     }
     leaf(position,phi,mature?.15+.25*R(k,i,j):.13+.25*R(k,i,j),leafTone,i*900+j*70+k);leaves++;
    }
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(leafyP,3)).setAttribute('color',new T.Float32BufferAttribute(leafyC,3)).setIndex(leafyI);g.computeVertexNormals();g.computeBoundingSphere();
 const foliage=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91}));foliage.name='Overlapping hand-shaped Civic plane tree leaves';foliage.castShadow=true;foliage.receiveShadow=true;
 const root=new T.Group();root.name='Civic threshold · planted stone forecourts framing the avenue';root.add(stone.get(),trunks.get(),foliage);scene.add(root);
 const original=focus.geometry;
 const toggle=on=>{if(focus.geometry!==original)throw Error('Protected Civic asset changed');root.visible=!!on;};
 return {root,toggle,receipt:{sceneryOnly:true,nativeCivicPathUnchanged:true,originalPlinthUnchanged:true,rootedPlaneCourts:centres.length,matureCanopy:mature,centres:centres.map(a=>a.map(x=>+x.toFixed(3))),modeledLeaves:leaves,minimumSetback:+Math.min(...centres.map(a=>Math.abs(a[2])-1.27)).toFixed(3),drawBatches:3,addedColliders:0}};
}
