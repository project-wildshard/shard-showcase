import * as T from 'three';
const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x),tau=Math.PI*2;
const origin=V(-34,22.47,0),gold=C('#b39a70'),bronze=C('#785e48'),olive=C('#67857b'),dark=C('#454b44');
const R=(i,j)=>{const v=Math.sin(i*84.443+j*62.174+6.41)*38504.39;return v-Math.floor(v);};
function batch(){
 const p=[],color=[],indices=[];
 function add(v,c,ix){const o=p.length/3;for(const q of v)p.push(...q.toArray());for(const l of c)color.push(...l.toArray());indices.push(...ix.map(i=>i+o));}
 function bake(name,roughness,metalness){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(color,3)).setIndex(indices);
  g.computeVertexNormals();g.computeBoundingSphere();
  const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,metalness,roughness}));
  m.name=name;m.receiveShadow=true;return m;
 }
 return {add,bake};
}
function arc(dst,q,r,w,t,palette,shape=0){
 const P=[],Cs=[],F=[],N=144,M=12;
 for(let j=0;j<=N;j++){
  const a=j/N*tau,s=Math.sin(a),c=Math.cos(a),node=s**8+c**8;
  for(let i=0;i<M;i++){
   const y=i/M*tau,u=Math.cos(y),v=Math.sin(y),beaded=Math.max(0,Math.cos(a*24))**5;
   const rr=r+w*u*(.88+shape*.17*node)+.015*beaded;
   const q0=V(t*v*(.96+.11*node),rr*s,rr*c).applyQuaternion(q).add(origin);
   P.push(q0);
   const k=.25+.53*Math.max(0,u)+.03*beaded;
   Cs.push(palette[0].clone().lerp(palette[1],k).lerp(palette[2],Math.max(0,v)*.36).multiplyScalar(.91+.13*R(j%N,i)));
   if(j){const a0=(j-1)*M+i,a1=(j-1)*M+(i+1)%M,b0=j*M+i,b1=j*M+(i+1)%M;F.push(a0,a1,b0,a1,b1,b0);}
  }
 }
 dst.add(P,Cs,F);
}
function bent(dst,knots,r0,r1,c){
 const path=new T.CatmullRomCurve3(knots),P=[],Cs=[],I=[],N=24,K=10;
 for(let j=0;j<=N;j++){
  const t=j/N,p=path.getPoint(t),forward=path.getTangent(t).normalize();
  const a=forward.clone().cross(V(1,0,0)).normalize(),b=forward.clone().cross(a);
  for(let i=0;i<K;i++){
   const u=i/K*tau,k=(r0+(r1-r0)*t)*(.91+.12*Math.cos(u*2));
   P.push(p.clone().addScaledVector(a,Math.sin(u)*k).addScaledVector(b,Math.cos(u)*k));
   Cs.push(c.clone().lerp(gold,Math.max(0,Math.cos(u))*.26).multiplyScalar(.89+.16*R(j,i)));
   if(j){const x=(j-1)*K+i,y=(j-1)*K+(i+1)%K,z=j*K+i,l=j*K+(i+1)%K;I.push(x,z,y,y,z,l);}
  }
 }
 dst.add(P,Cs,I);
}
function tooth(dst,a,l,w,h,c){
 const g=new T.BoxGeometry(l,w,h).rotateX(-a).translate(origin.x-.22,origin.y+3.04*Math.sin(a),3.04*Math.cos(a));
 const P=[],Cs=[];
 for(let j=0;j<g.attributes.position.count;j++){P.push(V().fromBufferAttribute(g.attributes.position,j));Cs.push(c.clone().multiplyScalar(.88+.19*R(j,7)));}
 dst.add(P,Cs,Array.from(g.index.array));
}
export function buildCivicArmillaryBeacon(scene,base){
 const previous=scene.getObjectByName('Market basin: bronze Beacon Dial');
 const lens=base.getObjectByName('22m_obelisk_source_landmark_3');
 if(!previous?.isGroup||!lens?.isMesh||!lens.visible)throw Error('Expected both the original crown and the visible landmark lens');
 const earlier=previous.visible,source=lens.geometry;
 const b=new T.Box3().setFromObject(lens,true);
 if(Math.abs(b.max.y-22)>.007||Math.abs(b.min.x+34.45)>.009||Math.abs(b.max.z-.45)>.009)
  throw Error('Signed native shard bounds changed');
 const root=new T.Group();root.name='Civic Beacon · nested navigator’s armillary';
 const main=batch(),bands=batch(),pins=batch();
 const upright=new T.Quaternion(),bearing=new T.Quaternion().setFromAxisAngle(V(0,1,0),.734);
 const dial=new T.Quaternion().setFromEuler(new T.Euler(.19,-.28,.57,'XYZ'));
 arc(main,upright,3.155,.112,.145,[bronze,gold,olive],.93);
 arc(bands,upright,3.365,.045,.062,[dark,olive,gold]);
 arc(bands,bearing,2.424,.084,.070,[olive,gold,bronze],.55);
 arc(main,dial,1.776,.074,.061,[bronze,gold,olive],.51);
 for(let i=0;i<48;i++){
  const a=i*tau/48;
  tooth(pins,a,.077,i%6===0?.233:.105,i%6===0?.126:.067,i%6===0?gold:olive);
 }
 for(const x of [-1,1])for(const z of [-1,1]){
  const points=[V(-34+.30*x,19.50,.400*z),V(-34+.70*x,19.61,.80*z),V(-34+.45*x,19.99,1.77*z),V(-34+.24*x,20.76,2.58*z)];
  bent(main,points,.146,.071,bronze.clone());
 }
 for(const side of [-1,1]){
  const y=origin.y+2.825*side;
  bent(bands,[V(origin.x,y-.14*side,0),V(origin.x+.035,y,0),V(origin.x,y+.25*side,0)],.128,.143,olive);
 }
 const m0=main.bake('Brazed bronze double collars and curved main feet',.63,.33);
 const m1=bands.bake('Blue oxidation on the tilted armillary rings',.55,.36);
 const m2=pins.bake('Hand-set golden directional markings',.56,.31);
 root.add(m0,m1,m2);scene.add(root);
 const meshBounds=new T.Box3().setFromObject(root,true);
 if(meshBounds.min.y<19.02||meshBounds.max.y>26.05||meshBounds.min.x< -36.05||meshBounds.max.x> -31.95||
    meshBounds.min.z< -3.47||meshBounds.max.z>3.47)throw Error('Armillary left its approved visual crown envelope');
 const toggle=on=>{
  if(lens.geometry!==source||!lens.visible)throw Error('The native shard lens became hidden or changed');
  root.visible=!!on;previous.visible=on?false:earlier;
 };
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,nativeLensVisible:true,originalLandmarkUnchanged:true,reversibleOriginalCrown:true,
  independentMetalRings:4,directionalInlays:48,drawBatches:3,addedColliders:0,widestDiameterMeters:+(meshBounds.max.z-meshBounds.min.z).toFixed(3)}};
}
