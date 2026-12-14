import * as T from 'three';
const V=(...x)=>new T.Vector3(...x),C=h=>new T.Color(h),L=T.MathUtils.lerp;
const A=Math.PI*2;
function rand(i,j){const f=Math.sin((i+.271)*107.933+(j+.14)*39.31)*43758.5453;return f-Math.floor(f);}
const P=['#334b37','#425c3f','#526847','#677c54','#818c63','#938d58'].map(C);
function crown(seed){
 const xyz=[],rgb=[],tri=[];
 function feather(origin,dir,width,len,tint,id){
  const tangent=V(-dir.z,0,dir.x).normalize(),shape=[[-.04,0],[.12,-.34],[.31,-.79],[.48,-.64],[.66,-.49],[.89,-.27],[1,0],[.77,.27],[.53,.67],[.26,.75],[.21,.34],[.53,0]];
  const base=xyz.length/3;
  for(const [i,[x,y]] of shape.entries()){
   const h=origin.clone().addScaledVector(dir,x*len).addScaledVector(tangent,y*width*(.87+.21*rand(id,i)));
   h.y+=.019*Math.sin(Math.PI*x)*(i===shape.length-1?.56:.14)-.015*x*x;
   xyz.push(...h.toArray());
   rgb.push(...tint.clone().multiplyScalar(.74+.29*rand(id,i+17)+.09*x+(.11*(i===shape.length-1))).toArray());
   if(i<shape.length-1)tri.push(base+i,base+(i+1)%(shape.length-1),base+shape.length-1);
  }
 }
 // Crossed branch sprays create individual irregular edges instead of
 // sealing each tier into the original rounded polygon skirt.
 for(let j=0;j<8;j++){
  const y=.197+.090*j;
  const run=(.355-.023*j)*(1-.084*j/9);
  const arms=j<4?6:5;
  for(let i=0;i<arms;i++){
   const k=j*65+i+seed*841,a=i*A/arms+j*2.399963+(rand(k,33)-.5)*.52;
   const dx=Math.cos(a),dz=Math.sin(a),sag=(.046+.17*rand(k,4))*(1.-j*.022);
   const center=V(.027*Math.sin(seed+.57*j),y,.035*Math.cos(seed*1.5+j*.37));
   const dir=V(dx,-sag,dz).normalize();
   const l=run*(.8+.39*rand(k,40));
   const green=P[(j+seed)%5].clone().lerp(P[1+(i+seed)%3],.39).multiplyScalar(.79+.30*rand(k,7));
   feather(center,dir,.041+l*.15,l,green,k+33);
   for(let k2=0;k2<3;k2++){
    const q=.36+.156*k2,side=k2%2===0?1:-1;
    const off=a+side*(.54+.58*rand(k,k2+71)),tip=center.clone().addScaledVector(dir,l*q);
    const f=V(Math.cos(off),-.11+.24*rand(k2,k+341),Math.sin(off)).normalize();
    feather(tip,f,.019+l*.094,l*(.47-.047*k2),green.clone().lerp(P[4],.13+.29*rand(k,k2+41)),k+181+k2);
   }
   if(j>=6){
    const d=V(dx,.43+.17*rand(k,32),dz).normalize();
    feather(center.clone().add(V(0,.03,0)),d,.037,l*.75,green.clone().lerp(P[5],.08),k+812);
   }
  }
 }
 for(let i=0;i<6;i++){
  const k=i+seed*22,b=i*2.399963+rand(k,13)*.72;
  feather(V(.015*Math.cos(b),.86+rand(k,1)*.028,.024*Math.sin(b)),V(.32*Math.cos(b),1,.32*Math.sin(b)).normalize(),.018,.12,P[3].clone().lerp(P[4],.35),k+10);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(tri);
 g.computeVertexNormals();g.computeBoundingSphere();g.computeBoundingBox();return g;
}
export function buildNorthernRidgeFirSprays(scene){
 const root=scene.getObjectByName('North course sawtooth ridge and scree');
 const pine=root?.children.find(x=>x.isInstancedMesh&&x.geometry.hasAttribute('color'));
 const stem=root?.children.find(x=>x.isInstancedMesh&&!x.geometry.hasAttribute('color'));
 if(!pine||!stem||pine.count!==stem.count||pine.count<80)throw Error('Missing signed northern fir pairs');
 const cluster=new T.Group();cluster.name='Northern ridge layered fir sprays on the original rooted stems';
 const geo=pine.geometry,stemGeo=stem.geometry;
 const originVis=pine.visible,stemVis=stem.visible;
 const mat=new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.95});
 const g=[crown(1),crown(3),crown(5)],A0=new T.Matrix4();
 const groups=[[],[],[]];
 for(let i=0;i<pine.count;i++)groups[i%3].push(i);
 for(const [n,ids] of groups.entries()){
  const out=new T.InstancedMesh(g[n],mat,ids.length);
  for(const [i,id] of ids.entries()){pine.getMatrixAt(id,A0);out.setMatrixAt(i,A0);}
  out.name='Northern ridgeline fir spray variant '+n;out.computeBoundingSphere();out.computeBoundingBox();cluster.add(out);
 }
 scene.add(cluster);
 function toggle(on){
  if(pine.geometry!==geo||stem.geometry!==stemGeo||stem.visible!==stemVis)throw Error('Original fir stems or foliage source changed');
  pine.visible=on?false:originVis;cluster.visible=!!on;
 }
 toggle(true);
 return {root:cluster,toggle,receipt:{sceneryOnly:true,originalStemsUntouched:true,rootTransformsPreserved:true,scenicFirPairs:pine.count,drawBatches:3,trianglesByTemplate:g.map(x=>x.index.count/3),nativeGroveUntouched:true}};
}
