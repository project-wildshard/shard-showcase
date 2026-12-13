import * as T from 'three';
const C=x=>new T.Color(x), V=(...p)=>new T.Vector3(...p);
const {lerp}=T.MathUtils;
const r=(i,j=0)=>{const t=Math.sin(i*91.711+j*67.59+2.9)*43721.97;return t-Math.floor(t);};
const gold=['#536145','#64754c','#7e8251','#9d8753'].map(C);
const bark=C('#696553'), shade=C('#555548');
function canopyGeometry(k){
 const p=[],c=[];
 for(let branch=0;branch<33;branch++){
  const t=(branch+.41)/33,a=branch*2.39996+k*.32,h=.30+t*.70;
  const width=.25*Math.sin(Math.PI*(.13+.77*t));
  const radial=width*(.39+.72*r(branch,k));
  const ctr=V(radial*Math.cos(a)+.046*t,h+.052*(r(branch,31)-.5),radial*Math.sin(a));
  for(let leaf=0;leaf<55;leaf++){
   const az=leaf*2.39996+r(branch,90)*Math.PI*2,u=(leaf+.5)/55;
   const v=Math.sqrt(Math.max(0,1-(u*2-1)**2));
   const scale=.09+.055*r(branch+37,k);
   const x=ctr.x+Math.cos(az)*v*scale,z=ctr.z+Math.sin(az)*v*scale,y=ctr.y+(u*2-1)*scale*.91;
   const yaw=az+.37*r(leaf,branch);
   const axis=V(Math.cos(yaw),.14+.45*r(leaf+13,branch),Math.sin(yaw)).normalize(),side=V(-axis.z,.15,axis.x).normalize();
   const length=.034+.031*r(leaf+43,branch+k),w=length*(.27+.16*r(leaf,branch+k));
   const stem=V(x,y,z).addScaledVector(axis,-length*.32),tip=stem.clone().addScaledVector(axis,length);
   const m=stem.clone().addScaledVector(axis,length*.56);
   const left=m.clone().addScaledVector(side,-w),right=m.clone().addScaledVector(side,w);
   const center=m.clone().add(V(0,.012,0));
   const tone=gold[Math.floor(4*r(branch*31+leaf,k))].clone().multiplyScalar(.75+.37*u+.13*r(leaf,30));
   for(const [i,q] of [stem,left,center,left,tip,center,center,tip,right,stem,center,right].entries()){
    p.push(...q.toArray());c.push(...tone.clone().multiplyScalar(i<6?.82:1.12).toArray());
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;
}
function stemGeometry(k){
 const p=[],c=[];
 function sweep(nodes,radii,phase){
  const points=nodes.map(v=>V(...v)),curve=new T.CatmullRomCurve3(points),segments=12,sides=8,rings=[];
  for(let i=0;i<=segments;i++){
   const t=i/segments,a=curve.getPoint(t),n=curve.getTangent(t).normalize();
   const basis=V(0,0,1).cross(n).normalize(),second=n.clone().cross(basis);
   const w=lerp(radii[0],radii[1],t)*(1+.09*Math.sin(t*33+phase));
   rings.push(Array.from({length:sides},(_,j)=>{const f=j/sides*Math.PI*2;return a.clone().addScaledVector(basis,w*Math.cos(f)).addScaledVector(second,w*Math.sin(f));}));
  }
  for(let i=1;i<=segments;i++)for(let j=0;j<sides;j++){
   const a=rings[i-1][j],b=rings[i][j],d=rings[i-1][(j+1)%sides],e=rings[i][(j+1)%sides];
   const tint=shade.clone().lerp(bark,.22+.55*r(i*23+j,phase));
   for(const v of [a,d,b,b,d,e]){p.push(...v.toArray());c.push(...tint.toArray());}
  }
 }
 sweep([[0,-.025,0],[-.015,.29,.018],[.034,.63,-.018],[.062,.91,-.016]],[.037,.011],k);
 for(let i=0;i<9;i++){
  const t=i/9,a=i*2.39996+k*.21,rad=.13+.09*r(i,k);
  sweep([[.035*t,.28+t*.42,0],[rad*.41*Math.cos(a),.40+t*.43,rad*.41*Math.sin(a)],[rad*Math.cos(a),.53+t*.40,rad*Math.sin(a)]],[.019,.004],i+k);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;
}
export function buildParkOrchardWindbreak({scene,site,nativeFloor,visibleFloor,blocked}){
 const [cx,z0,z1]=site,root=new T.Group();
 root.name='Park orchard windbreak · ten coppiced amber pears';
 const trees=[[-18,-4],[-13,-5],[-9,-5],[-15,1],[-19,3],[-13,7],[-18,11],[-15,15],[-8,16],[-18,19],[-22,13],[-21,7]];
 const groups=[[],[],[]];
 for(const [i,[dx,dz]] of trees.entries()){
  const x=cx+dx,z=z0+dz,f=nativeFloor(x,z),y=visibleFloor(x,z);
  if(!Number.isFinite(f)||!Number.isFinite(y)||Math.abs(f-y)>.3||blocked?.(x,z)||Math.abs(x-cx)<8.2&&z>z0-4&&z<z1+4)continue;
  const s=4.4+2.88*r(i,10),yaw=r(i,16)*Math.PI*2;
  groups[i%3].push([x,y-.018,z,s,yaw]);
 }
 const count=groups.reduce((n,g)=>n+g.length,0);
 if(count<6)throw Error('The windbreak would have too few verified roots');
 const leaves=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.92});
 const wood=new T.MeshStandardMaterial({vertexColors:true,roughness:.97});
 const mat=new T.Matrix4(),rot=new T.Quaternion(),up=V(0,1,0);
 for(const [i,points] of groups.entries()){
  if(!points.length)continue;
  const foliage=new T.InstancedMesh(canopyGeometry(i),leaves,points.length),stem=new T.InstancedMesh(stemGeometry(i),wood,points.length);
  foliage.name='Individual curved pear leaves';stem.name='Pruned scaffold trunks';
  foliage.castShadow=false;foliage.receiveShadow=true;stem.receiveShadow=true;stem.castShadow=true;
  for(const [j,[x,y,z,s,a]] of points.entries()){
   rot.setFromAxisAngle(up,a);mat.compose(V(x,y,z),rot,V(s,s,s));
   foliage.setMatrixAt(j,mat);stem.setMatrixAt(j,mat);
  }
  foliage.computeBoundingSphere();stem.computeBoundingSphere();root.add(foliage,stem);
 }
 scene.add(root);
 return {count,fitRoots:groups.flat(),batchedPairs:groups.filter(p=>p.length).length,sceneryOnly:true};
}
