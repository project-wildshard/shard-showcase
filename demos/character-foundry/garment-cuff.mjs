import * as T from 'three';
// Cuff helpers operate in the local forearm frame. Rings use the same
// [y, width, depth, depthOffset, widthOffset] layout as the avatar rig.
export function ringAt(rings,y){
 const idx=rings.findIndex(r=>r[0]>=y);
 const i=idx<0?rings.length-2:Math.max(0,idx-1);
 const a=rings[i],b=rings[i+1],t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])));
 return a.slice(1).map((v,j)=>v+(b[j+1]-v)*t);
}
export function wristPattern(rings,L,side,{longSleeve=false,desert=false}={}){
 return (u,v)=>{
  const t=(u-.5)*2*Math.PI,c=Math.cos(t),s=Math.sin(t);
  // The desert gauntlet leaves more bare arm. The forge glove's
  // leather overlaps a little more sleeve without covering the elbow.
  const y=(-.222+v*(desert?.078:.105)+.006*v**3*c*side)*L;
  const [rx,rz,z,x]=ringAt(rings,y);
  const radial=longSleeve?.0120:.0072;
  const edge=.0016*Math.exp(-((v-.95)**2)/.005);
  const folds=.0025*Math.sin(8*t-12*v)*(1-v)**2*Math.max(0,c);
  return [x+(rx+radial+edge+folds)*s,y,z+(rz+radial+edge+folds)*c];
 };
}

// Leather bridge between a rotating shoe and its shin-mounted collar.
// Both sewn endpoints remain pinned, while the middle folds softly.
export function fitAnkleGusset(leg,material,fromRing,toRing){
 const columns=46,bands=7,points=new Float32Array((columns+1)*(bands+1)*3),indices=[];
 const from=[],to=[];
 for(let q=0;q<=columns;q++){
  const u=q/columns;
  from[q]=new T.Vector3(...fromRing(u));
  to[q]=new T.Vector3(...toRing(u));
 }
 for(let j=0;j<bands;j++)for(let q=0;q<columns;q++){
  const a=j*(columns+1)+q,b=a+columns+1;
  indices.push(a,a+1,b,b,a+1,b+1);
 }
 const g=new T.BufferGeometry().setIndex(indices)
  .setAttribute('position',new T.BufferAttribute(points,3));
 const shell=new T.Mesh(g,material);
 shell.name='flexing ankle gusset';shell.frustumCulled=false;shell.castShadow=true;shell.receiveShadow=true;
 leg.lower.add(shell);
 const buf=new T.Vector3();
 const update=()=>{
  leg.foot.updateMatrix();
  for(let q=0;q<=columns;q++){
   buf.copy(from[q]).applyMatrix4(leg.foot.matrix);
   const t=(q/columns-.5)*2*Math.PI;
   for(let j=0;j<=bands;j++){
    const v=j/bands,w=.0027*Math.sin(Math.PI*v),n=(j*(columns+1)+q)*3;
    points[n]=buf.x+(to[q].x-buf.x)*v+w*Math.sin(t);
    points[n+1]=buf.y+(to[q].y-buf.y)*v;
    points[n+2]=buf.z+(to[q].z-buf.z)*v+w*Math.cos(t);
   }
  }
  g.attributes.position.needsUpdate=true;g.computeVertexNormals();
 };
 update();return update;
}
