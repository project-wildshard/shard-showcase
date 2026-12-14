import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(...args)=>new T.Vector3(...args),C=x=>new T.Color(x);
const {lerp:L}=T.MathUtils;
const H=(a,b)=>{const k=Math.sin(a*42.17+b*98.71+.13)*34923.45;return k-Math.floor(k);};
function batch(){
 const list=[];
 function add(g,col,k=0){
  const geo=g.index?g.toNonIndexed():g;
  if(geo!==g)g.dispose();
  const n=geo.attributes.position.count,c=new Float32Array(n*3),p=C(col);
  for(const a of Object.keys(geo.attributes))if(a!=='position'&&a!=='normal')geo.deleteAttribute(a);
  for(let i=0;i<n;i+=3){
   const tone=p.clone().multiplyScalar(.88+.25*H(i+k,k+15));
   for(let j=i;j<i+3&&j<n;j++)tone.toArray(c,j*3);
  }
  geo.setAttribute('color',new T.BufferAttribute(c,3));list.push(geo);
 }
 function bar(a,b,w,d,col,shape=0){
  const A=V(...a),B=V(...b),v=B.clone().sub(A),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),v.clone().normalize());
  const g=shape?new T.CylinderGeometry(.62,.92,1,8):new T.BoxGeometry(1,1,1);
  add(g.applyMatrix4(new T.Matrix4().compose(A.lerp(B,.5),q,V(w,v.length(),d))),col,list.length);
 }
 function mesh(n,roughness,metalness=0){
  const g=mergeGeometries(list);
  for(const p of list)p.dispose();
  const o=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness,metalness,side:T.DoubleSide}));
  o.name=n;o.castShadow=o.receiveShadow=true;return o;
 }
 return {add,bar,mesh};
}
function fit(scene){
 const wall=scene.getObjectByName('Main Street lease lots: dressed approaches, different roof frames');
 if(!wall?.isGroup)throw Error('The original Guild and Civic lots are required');
 scene.updateMatrixWorld(true);
 const refs=wall.children.filter(o=>o.isMesh&&/limestone|plaster|oak|plinth/i.test(o.name+' '+o.material?.name)),
  ray=new T.Raycaster(),m=new T.Matrix3(),at=[];
 function probe(x,y,side){
  ray.set(V(x,y,side*4.50),V(0,0,side));ray.far=2.65;
  return ray.intersectObjects(refs,false).find(q=>{
   const n=q.face.normal.clone().applyNormalMatrix(m.getNormalMatrix(q.object.matrixWorld));
   return n.z*side<-.72&&Math.abs(q.point.z)>5.68&&Math.abs(q.point.z)<6.91;
  });
 }
 for(const x of [-82.42,-80.71,-83.18,-84.38,-81.27,-78.83])for(const y of [6.12,6.27,5.99,6.42]){
  let native=true;
  const bearings=[];
  for(const s of [-1,1]){
   const pair=[-.89,.89].map(dx=>[probe(x+dx,y+.26,s),probe(x+dx,y+.79,s)]);
   if(pair.some(a=>a.some(v=>!v))||Math.abs(pair[0][0].point.z-pair[1][0].point.z)>.13){native=false;break;}
   bearings.push({s,z:pair.map(t=>t[0].point.z).reduce((a,b)=>a+b,0)/2,points:pair.flat().map(h=>h.point.toArray())});
  }
  if(native){at.push(...bearings);return {x,y,bearings:at,refs:refs.map(o=>[o,o.geometry])};}
 }
 throw Error('No paired original façade bearings for the survey bridge');
}
export function buildCivicSurveyBridge(scene){
 const support=fit(scene),{x:cx,y:dy,bearings}=support,
  z0=bearings[0].z,z1=bearings[1].z,span=z1-z0,wood=batch(),roof=batch(),bronze=batch(),stone=batch();
 const p=(x,y,t)=>[cx+x,dy+y,L(z0,z1,t)],width=2.68;
 const rise=t=>.36*Math.sin(Math.PI*t);
 const rib=(x,t)=>p(x,rise(t)-(.30+.52*(1.-Math.sin(Math.PI*t))),t);
 for(const s of [-1,1]){
  const x=s*(width*.49);
  for(let i=1;i<=48;i++){
   const a=(i-1)/48,b=i/48;
   wood.bar(rib(x,a),rib(x,b),.234,.218,'#584938');
   wood.bar(p(x,rise(a)+1.13,a),p(x,rise(b)+1.13,b),.073,.110,'#6a5944');
  }
  const divisions=13;
  for(let i=0;i<=divisions;i++){
   const t=i/divisions, y=rise(t);
   wood.bar(p(x,y-.12,t),p(x,y+2.05,t),i%3===0?.140:.082,.102,'#5a4b3e');
   if(i<divisions){
    const v=(i+1)/divisions;
    wood.bar(p(x,y+.20,t),p(x,rise(v)+.85,v),.061,.067,'#756449');
    wood.bar(p(x,y+.85,t),p(x,rise(v)+.20,v),.056,.061,'#77674f');
    for(const z of [t+.018,v-.017])bronze.add(new T.SphereGeometry(.035,11,7).translate(...p(x+s*.082,y+.59,z)),'#966f45',i);
   }
  }
 }
 for(let i=0;i<53;i++){
  const t=(i+.5)/53;
  wood.bar(p(-width*.5,rise(t)+.03,t),p(width*.5,rise(t)+.03,t),span/54,.17,i%7===0?'#897050':'#766249');
 }
 const top=(u,t)=>p(u*(width*.59),rise(t)+2.34+.61*(1-Math.abs(u)**1.33)+.16*Math.abs(u)**3*(.24+.76*Math.abs(2*t-1)**2),t);
 for(let j=0;j<44;j++)for(let i=0;i<12;i++){
  const a=L(-1,1,i/12),b=L(-1,1,(i+1)/12),t=j/44,s=(j+.975)/44;
  const qs=[top(a,t),top(b,t),top(b,s),top(a,s)];
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(qs.flat(),3)).setIndex([0,1,2,0,2,3]);g.computeVertexNormals();
  roof.add(g,['#4e726a','#597d6e','#6e7e69','#54695f'][Math.floor(H(j+16,i)*4)],i+j*17);
 }
 for(let j=1;j<=58;j++)bronze.bar(top(.01,(j-1)/58),top(.01,j/58),.081,.103,'#60796f',1);
 for(const [row,{z,points}] of bearings.entries()){
  for(const f of [0,2]){
   const [xx,y,zz]=points[f];
   const s=row===0?1:-1;
   stone.add(new T.BoxGeometry(.43,.46,.43).translate(xx,y+.02,zz+s*.055),'#a59a7b',row+f);
   wood.bar([xx,y+.09,zz],[xx,dy-.35,z+s*.98],.14,.16,'#675241');
  }
 }
 const root=new T.Group();root.name='Main Street · copper survey bridge between the original guild roofs';
 root.add(wood.mesh('Carpentered timber ribs deck and braces',.86),roof.mesh('Oxidised standing-seam copper canopy',.53,.27),
  bronze.mesh('Edge welding and bronze peg heads',.52,.36),stone.mesh('Limestone bearer sockets',.92));scene.add(root);
 const clearance=dy-.91;
 if(clearance<5.1||span<11.45||span>13.9)throw Error('The new silhouette enters the original usable street');
 return {root,toggle(on){if(support.refs.some(([o,g])=>o.geometry!==g))throw Error('Original Guild walls were moved');root.visible=on;},
  receipt:{span:+span.toFixed(2),leastStreetClearance:+clearance.toFixed(2),bearings:bearings.flatMap(x=>x.points),coherentRoofPanels:528,
   originalWallGeometryChanged:false,addedColliders:0}};
}
