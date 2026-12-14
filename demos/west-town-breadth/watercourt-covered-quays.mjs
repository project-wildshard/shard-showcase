import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const plans=[
 {name:'North gauging gallery', candidates:[38.45,37.91,38.05], width:4.18, pitch:.27, metal:'#5d7770'},
 {name:'South sluice records', candidates:[45.60,45.63,45.52], width:3.86, pitch:.24, metal:'#5b6f67'},
];
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),L=T.MathUtils.lerp;
function group(){
 const geometries=[];
 function add(g,color){
  const a=g.index?g.toNonIndexed():g;if(a!==g)g.dispose();
  for(const k of Object.keys(a.attributes))if(k!=='position'&&k!=='normal')a.deleteAttribute(k);
  const c=C(color),out=new Float32Array(a.attributes.position.count*3);
  for(let j=0;j<out.length;j+=3)c.toArray(out,j);
  a.setAttribute('color',new T.BufferAttribute(out,3));geometries.push(a);
 }
 function bar(a,b,w,h,col){
  const A=V(...a),B=V(...b),axis=B.clone().sub(A);
  const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),axis.clone().normalize());
  add(new T.BoxGeometry(w,axis.length(),h).applyQuaternion(q).translate(...A.lerp(B,.5).toArray()),col);
 }
 function mesh(name,rough,metal){
  const geom=mergeGeometries(geometries);for(const g of geometries)g.dispose();
  const mesh=new T.Mesh(geom,new T.MeshStandardMaterial({vertexColors:true,roughness:rough,metalness:metal,side:T.DoubleSide}));
  mesh.name=name;mesh.receiveShadow=mesh.castShadow=true;return mesh;
 }
 return {add,bar,mesh};
}
function profile(t,pitch){return 3.52-pitch*t+.12*Math.sin(Math.PI*t);}
export function buildWatercourtCoveredQuays(scene){
 const block=scene.getObjectByName('Range watercourt, five lots and fitted stone gutters');
 if(!block?.isGroup)throw Error('Original Range watercourt buildings missing');
 scene.updateMatrixWorld(true);
 const walls=block.children.filter(o=>o.isMesh&&/plaster|limestone|stone|oak/i.test(o.material?.name+' '+o.name));
 const refs=walls.map(o=>[o,o.geometry]),ray=new T.Raycaster(),mt=new T.Matrix3();
 const metal=group(),oak=group(),limestone=group(),root=new T.Group();
 root.name='Watercourt · copper roofs above the gauge and sluice records';
 const seats=[];let rays=0,panels=0;
 function face(y,z){
  ray.set(V(-41.32,y,z),V(-1,0,0));ray.far=1.6;rays++;
  return ray.intersectObjects(walls,false).find(h=>Math.abs(h.point.x+42.4)<.13&&
   h.face.normal.clone().applyNormalMatrix(mt.getNormalMatrix(h.object.matrixWorld)).x>.8)?.point.x??null;
 }
 for(const spec of plans){
  let fit;
  for(const z of spec.candidates)for(const width of [spec.width,3.54,3.06,2.62]){
   if(fit)continue;
   const candidates=[-.45,-.39,-.30,-.23,.23,.30,.39,.45].map(u=>({u,s:z+u*width}));
   const allowed=candidates.map(q=>({...q,x:face(3.25,q.s)})).filter(q=>q.x!==null);
   const a=allowed.filter(q=>q.u<0).at(0),b=allowed.filter(q=>q.u>0).at(-1);
   if(a&&b&&Math.abs(a.x-b.x)<.10){
    const upper=face(3.29,z);
    const anchors=[a.s,...(upper===null||Math.abs(upper-a.x)>.075?[]:[z]),b.s];
    fit={z,width,anchors,x:Math.max(a.x,b.x,upper??a.x)+.023};
   }
  }
  if(!fit)throw Error('No surviving wall bearing for '+spec.name+' '+JSON.stringify([2.83,3.06,3.19,3.25,3.35,3.52,3.65].map(y=>[y,...[-1.5,-.9,0,.9,1.5].map(u=>face(y,spec.candidates[1]+u))])));
  const {x,z,width,anchors}=fit,depth=1.08,z0=z-width/2,n=Math.ceil(width/.33);
  const bottom=3.23; // Upper wall attachment, clear of the existing pedestrian eye line and lower ceramic panels.
  for(const s of anchors){
   const foot=face(bottom,s),top=face(3.25,s)??face(3.29,s);
   if(top===null)throw Error('Unseated top brace');
   const lower=foot===null?3.27:bottom;
   oak.bar([x+.039,lower,s],[x+.039,3.53,s],.109,.104,'#5a4634');
   const r=foot===null?.56:.91;
   oak.bar([x+.075,lower+.042,s],[x+r,profile(r/depth,spec.pitch)-.038,s],.094,.093,'#654c37');
   oak.bar([x-.032,3.49,s],[x+depth,profile(1,spec.pitch)-.048,s],.088,.096,'#77604b');
   if(foot!==null)limestone.add(new T.BoxGeometry(.115,.152,.232).translate(x+.031,bottom+.01,s),'#a09882');
  }
  for(let i=0;i<n;i++){
   const a=z0+width*i/n,b=z0+width*(i+1)/n,pts=[],ix=[];
   const tone=C(spec.metal).lerp(C('#a58969'),.035+(i*7%9)*.012);
   for(let j=0;j<=16;j++){
    const t=j/16,h=profile(t,spec.pitch),xx=x+t*depth;
    pts.push(xx,h,a+.005,xx,h-.009*Math.sin(Math.PI*t),b-.005);
    if(j){const k=j*2;ix.push(k-2,k-1,k,k-1,k+1,k);}
    if(j)metal.bar([x+(j-1)*depth/16,profile((j-1)/16,spec.pitch)+.009,a],
     [xx,h+.009,a],.018,.017,'#5a6258');
   }
   const tray=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)).setIndex(ix);tray.computeVertexNormals();
   metal.add(tray,tone);panels++;
  }
  const e=profile(1,spec.pitch);
  const lip=new T.CylinderGeometry(.038,.038,width+.05,12,1).rotateX(Math.PI/2).translate(x+depth,e-.022,z);
  metal.add(lip,'#67746a');
  oak.bar([x+depth-.095,e-.080,z0-.023],[x+depth-.095,e-.080,z0+width+.023],.076,.144,'#5b4839');
  seats.push({...fit,x:+x.toFixed(3),clearance:+(e-.152).toFixed(3),projection:depth});
 }
 root.add(metal.mesh('Standing-seam patinated copper',.49,.36),oak.mesh('Wall-mounted oak kickers and fascia',.86,0),limestone.mesh('Limestone footing shoes',.91,0));
 scene.add(root);
 const toggle=enabled=>{if(refs.some(([o,g])=>o.geometry!==g))throw Error('Original quay fabric changed');root.visible=!!enabled;};
 return {root,toggle,receipt:{seats,wallRays:rays,panels,drawBatches:3,nativeFloorsAndWallsUnchanged:true,addedColliders:0}};
}
