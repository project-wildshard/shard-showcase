import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),L=T.MathUtils.lerp;
const R=(a,b=0)=>{const x=Math.sin(a*119.127+b*185.42+31.205)*38257.619;return x-Math.floor(x);};
const hall="Shardbreak Cistern · galleries and waterkeepers’ ledges";
const pale=['#8c8b76','#a49e84','#817d68','#ad9f80'].map(C);
const timber=['#6c5441','#82634a','#756148','#543b31'].map(C);
const copper=['#55635f','#61726b','#778477','#4e5854'].map(C);
const parts=[
 {id:'West gallery',z0:-47.45,z1:-31.67,y0:23,y1:31.5,run:-38.1,correct:[-51,-26]},
 {id:'East gallery',z0:11.9,z1:27.53,y0:28.2,y1:35.5,run:20.9,correct:[9,32]}
];
function batch(){
 const p=[],c=[];
 function stamp(g,col){
  for(const i of g.index?.array??Array.from({length:g.attributes.position.count},(_,i)=>i)){
   const a=g.attributes.position;p.push(a.getX(i),a.getY(i),a.getZ(i));c.push(col.r,col.g,col.b);
  }
 }
 return {stamp,finish(name,mat){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3));
  g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,mat);
  m.name=name;m.receiveShadow=true;m.castShadow=true;return m;
 }};
}
const cube=new T.BoxGeometry(1,1,1),up=V(0,1,0);
function bar(a,b,w,d,color,out){
 const v=b.clone().sub(a),n=v.length();
 if(n<.025)return;
 const align=new T.Quaternion().setFromUnitVectors(up,v.divideScalar(n));
 out.stamp(cube.clone().applyMatrix4(new T.Matrix4().compose(a.clone().lerp(b,.5),align,V(w,n,d))),color);
}
function box(x,y,z,w,h,d,color,out){
 out.stamp(cube.clone().scale(w,h,d).translate(x,y,z),color);
}
function slab(out,near,far,y,a,b,col){
 const edge=.044,depth=.145,vertices=[V(near[0]+edge,y,a+edge),V(far[0]-edge,y,a+edge),V(far[1]-edge,y,b-edge),V(near[1]+edge,y,b-edge)];
 const layer=[...vertices,...vertices.map(v=>V(v.x,y-depth,v.z))];
 const ix=[0,2,1,0,3,2, 4,5,6,4,6,7, 0,1,5,0,5,4, 1,2,6,1,6,5, 2,3,7,2,7,6, 3,0,4,3,4,7];
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(layer.flatMap(v=>v.toArray()),3));g.setIndex(ix);
 out.stamp(g,col);
}
export function buildShardbreakKeepersStairs(scene){
 const native=scene.getObjectByName('Stratified rock and vegetated cap'),old=scene.getObjectByName(hall);
 if(!native?.isMesh||!old?.isGroup||native.geometry.attributes.position.count!==26264)throw Error('Expected Shardbreak gallery and rock carriers');
 native.updateWorldMatrix(true,false);
 const ray=new T.Raycaster(V(50,0,0),V(1,0,0),0,175);
 const root=new T.Group(),rock=batch(),oak=batch(),metal=batch(),reports=[];
 root.name='Waterkeepers’ cliff connecting stairs';
 const samples=new Map();
 function hit(y,z){
  const k=y.toFixed(4)+':'+z.toFixed(4);if(samples.has(k))return samples.get(k);
  ray.ray.origin.set(50,y,z);const x=ray.intersectObject(native,false)[0]?.point.x;
  if(!Number.isFinite(x)||x<54||x>155)throw Error('Lost a real rock bearing at '+k);
  samples.set(k,x);return x;
 }
 for(const [i,o] of parts.entries()){
  const slices=46,y=k=>L(o.y0,o.y1,k/slices),z=k=>L(o.z0,o.z1,k/slices),xs=[];
  // Pull the outer rail clear of both the deepest bulge and the runnel.
  for(let k=0;k<=slices;k++){
   const a=y(k),b=z(k),n=Math.min(hit(a,b),hit(a+.42,b),hit(a,b-.12),hit(a,b+.12));
   xs.push(n-2.08-.38*Math.exp(-((b-o.run)**2)/3.8));
  }
  for(let pass=0;pass<7;pass++){
   for(let k=1;k<=slices;k++)xs[k]=Math.min(xs[k],xs[k-1]+.30);
   for(let k=slices-1;k>=0;k--)xs[k]=Math.min(xs[k],xs[k+1]+.30);
  }
  let supports=0,unmatched=0,clear=Infinity;
  for(let k=0;k<slices;k++){
   const yy=y(k+1)+.02,a=z(k)-.049,b=z(k+1)+.044,x=[xs[k],xs[k+1]];
   const sideTape=[hit(yy,a)-.11,hit(yy,b)-.11];
   for(let j=0;j<2;j++)clear=Math.min(clear,sideTape[j]-x[j]);
   if(sideTape.some((q,j)=>q-x[j]>7.4||q-x[j]<1.68))unmatched++;
   slab(Math.abs((a+b)*.5-o.run)<2.0?oak:rock,x,sideTape,yy,a,b,pale[(k+3*i)%4].clone().multiplyScalar(.84+.22*R(k,i)));
   if(k%4===0||k===slices-1){
    const zz=z(k)+.065,last=V(x[0]+.17,yy,zz),top=last.clone().add(V(.02,1.02,0));
    bar(last,top,.127,.125,copper[(k+i)%4],metal);
    if(k>0)box(last.x,last.y-.039,last.z,.26,.125,.22,timber[(k+i)%4],oak);
    box(top.x,top.y+.034,top.z,.189,.069,.181,copper[(k+i)%4],metal);
   }
   for(const h of [.52,1.015]){
    bar(V(x[0]+.173,yy+h,z(k)),V(x[1]+.173,y(k+2)+.02+h,z(k+1)),h>.7?.106:.063,h>.7?.112:.076,timber[(k+i)%4],oak);
   }
   if(k%6===2&&k>=2&&k<=43){
    const zz=(a+b)*.5;
    if(Math.abs(zz-o.run)<1.55)continue;
    const seat=hit(yy-2.08,zz)+.18,cap=hit(yy-.24,zz)+.12;
    const heel=V(x[0]+.42,yy-.19,zz),toe=V(seat,yy-2.08,zz),inner=V(cap,yy-.21,zz);
    bar(heel,toe,.211,.276,timber[(k+i)%4],oak);bar(heel,inner,.213,.277,timber[(k+i+1)%4],oak);
    const q=heel.clone().lerp(toe,.48);bar(q,V(cap-.10,yy-.28,zz),.147,.188,timber[(k+i+3)%4],oak);
    box(seat-.04,yy-2.10,zz,.41,.34,.44,pale[(k+i)%4],rock);supports++;
   }
  }
  if(unmatched||supports<5||clear<1.67)throw Error('Keepers stairs do not seat fully or leave the spill shaft '+[o.id,supports,unmatched,clear]);
  reports.push({run:o.id,originalGalleryLevels:[o.y0,o.y1],steps:slices,originalRockBearings:supports,minimumSeatWidth:+clear.toFixed(3),originalSpillwayClear:true});
 }
 for(const [source,tag,c] of [[rock,'Continuous treads and fitted stone shoes','#ffffff'],[oak,'Handrails and wedge-fitted cut timber','#ffffff'],[metal,'Patinated keeper rail standards','#ffffff']]){
  const geometry=source.finish(tag,new T.MeshStandardMaterial({color:c,vertexColors:true,roughness:.89}));
  root.add(geometry);
 }
 scene.add(root);
 const toggle=on=>{root.visible=!!on;};toggle(true);
 return {toggle,receipt:{sceneryOnly:true,noAddedColliders:true,sampleCount:samples.size,preservedGateAndGalleries:true,addedDrawBatches:3,stairs:reports}};
}
