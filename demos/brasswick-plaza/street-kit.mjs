import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';

export const street = Object.freeze({ x:20, groundWidth:15, zNear:10, zFar:-40, pavingFar:-26,
  laneHalf:2.55, fixtureHalf:2.81, buildingCenters:[-6.75,6.75],
  gableWidth:7.74, gableDepth:6.44, minimumHeadroom:2.44 });
const edge = { warm:'#927552', cream:'#d9b991', honey:'#b89565', old:'#8c715d',
  wood:'#493028', iron:'#304644', bronze:'#8d5432', brass:'#d39b55',
  glass:'#27655d', tile:'#765445' };
function make(color,roughness=.86,metalness=0){return new T.MeshStandardMaterial({color,roughness,metalness})}
const mat=Object.fromEntries(Object.entries(edge).map(([n,c])=>[n,make(c,.78,/iron|bronze|brass/.test(n)?.58:0)]));
const pedra=['#877b70','#8e8072','#a08a75','#9d8975','#ad9683','#ad9c85',
 '#b29e84','#b6a087','#a59582','#8d8b81'].map(c=>make(c));
const s=new T.Vector3(1,1,1), q=new T.Quaternion();
function part(g,geo,m,x,y,z,yr=0,rx=0) {
  if(geo.index){const indexed=geo;geo=indexed.toNonIndexed();indexed.dispose()}
  q.setFromEuler(new T.Euler(rx,yr,0,'YXZ'));
  geo.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),q,s));
  let bucket=g.get(m);if(!bucket)g.set(m,bucket=[]);bucket.push(geo);
}
function block(g,m,x,y,z,w,h,d,yr=0){part(g,new T.BoxGeometry(w,h,d),m,x,y,z,yr)}
function add(g,parent){
  for(const [material,geos] of g){
    const merged=mergeGeometries(geos);
    const indexed=mergeVertices(merged,.00005);merged.dispose();
    const mesh=new T.Mesh(indexed,material);
    mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh);
    geos.forEach(geo=>geo.dispose());
  }
}
function rnd(a){const f=Math.sin(a*91.917+43.24)*5693.955;return f-Math.floor(f)}
// Bevel an irregular quadrilateral instead of a rectangular floor grid.
function stone(w,d,i){
  const corners=[[-.49,-.37],[-.35,-.49],[.37,-.49],[.49,-.35],
    [.49,.32],[.37,.49],[-.33,.49],[-.49,.34]].map(([x,y],j)=>
      [x*w+(rnd(i*13+j)-.5)*.041,y*d+(rnd(i*9+j)-.5)*.029]);
  const sh=new T.Shape();corners.forEach(([x,y],j)=>j?sh.lineTo(x,y):sh.moveTo(x,y));sh.closePath();
  return new T.ExtrudeGeometry(sh,{depth:.045,bevelEnabled:true,bevelThickness:.015,bevelSize:.019,
    bevelSegments:1,steps:1,curveSegments:1}).rotateX(-Math.PI/2);
}
export function makeStreetGround(){
  const group=new T.Group(), g=new Map(), width=street.zNear-street.pavingFar;
  group.name='Workshop Lane · split ashlar roadway and drainage';
  block(g,mat.old,0,-.145,(street.zNear+street.pavingFar)/2,street.groundWidth,.18,width);
  // Local common access is deliberately empty of raised furniture.
  const courses=Math.ceil(width/.51);
  for(let row=0;row<courses;row++){
    const z=street.zNear-(row+.5)*width/courses;
    let start=-4;
    for(let col=0;start<3.99;col++){
      const i=row*47+col, w=Math.min(4-start,col===0&&row%2?.38:.55+rnd(i)*.51);
      if(w>.12)part(g,stone(w-.045,.421,i),pedra[(row+Math.floor(rnd(i+41)*10))%10],
        start+w*.5,-.051-rnd(i+3)*.008,z,(rnd(i+7)-.5)*.022);
      start+=w;
    }
  }
  for(const side of [-1,1]){
    for(let row=0;row<36;row++){
      const z=street.zNear-.5-row;
      block(g,pedra[5+row%5],side*2.73,.033,z,.24,.106,.968);
      block(g,pedra[3+row%4],side*3.23,.034,z,.66,.10,.965);
    }
    for(const z of [1,-5,-11,-17]){
      block(g,mat.iron,side*2.99,.09,z,.235,.02,.41);
      for(let k=0;k<5;k++)block(g,mat.wood,side*2.99,.101,z+(k-2)*.069,.195,.011,.026);
    }
  }
  block(g,pedra[2],0,-.12,-33,street.groundWidth,.21,14);
  add(g,group);
  return group;
}

// Reusable hand-worked storefront bay: tapered timber legs, inset glass,
// sail-like iron valance and tied copper downspout. Origin faces +Z.
export function makeWorkshopBay(){
  const group=new T.Group(),g=new Map();
  group.name='Workshop window · curved copper canopy and leaded glazing';
  block(g,mat.warm,0,.53,-.045,2.67,.55,.19);
  block(g,mat.cream,0,.87,.048,2.69,.16,.31);
  block(g,mat.wood,0,1.64,-.115,2.61,1.44,.24);
  block(g,mat.glass,0,1.63,.015,2.33,1.10,.058);
  for(let k=0;k<11;k++)block(g,mat.iron,(k-5)*.228,1.63,.059,.024,1.11,.029);
  for(let k=0;k<5;k++)block(g,mat.iron,0,1.18+k*.226,.064,2.31,.025,.028);
  for(const x of [-1.29,1.29]){
    block(g,mat.wood,x,1.66,.01,.16,1.38,.28);
    block(g,mat.honey,x,.93,.036,.24,.14,.35);
    block(g,mat.honey,x,2.35,.05,.23,.12,.32);
    const brace=new T.CatmullRomCurve3([new T.Vector3(x,2.16,.07),new T.Vector3(x,2.39,.29),
      new T.Vector3(x,2.43,.55),new T.Vector3(x,2.50,.73)]);
    part(g,new T.TubeGeometry(brace,12,.042,8,false),mat.iron,0,0,0);
  }
  for(let i=0;i<12;i++){
    const x=-1.50+i*.25, tint=(i%3===0)?mat.bronze:mat.iron;
    const vertices=[], ix=[];
    for(let j=0;j<=9;j++){
      const u=j/9,z=.02+.8*u,y=2.98-.37*u-.08*u*u;
      vertices.push(x,y,z,x+.235,y,z);
      const k=j*2;if(j)ix.push(k-2,k,k-1,k-1,k,k+1);
    }
    const shape=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    shape.setIndex(ix);shape.computeVertexNormals();
    // Geometry merger expects the same attributes as other pieces.
    shape.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(40),2));
    part(g,shape,tint,0,0,0);
    const rim=new T.CatmullRomCurve3(Array.from({length:9},(_,j)=>{
      const u=j/8;return new T.Vector3(x,2.985-.37*u-.08*u*u,.02+.8*u);
    }));
    part(g,new T.TubeGeometry(rim,10,.015,6,false),mat.bronze,0,0,0);
  }
  const pipe=new T.CatmullRomCurve3([new T.Vector3(1.54,2.52,.69),new T.Vector3(1.59,2.34,.37),
    new T.Vector3(1.58,2.16,.21),new T.Vector3(1.58,.52,.21),new T.Vector3(1.64,.15,.44)]);
  part(g,new T.TubeGeometry(pipe,24,.047,10,false),mat.bronze,0,0,0);
  for(const y of [.8,1.48,2.02])part(g,new T.TorusGeometry(.057,.012,5,12),mat.brass,1.58,y,.21,0,Math.PI/2);
  add(g,group);return group;
}

// Outer postern study, not a named gate in the native six-gate layout.
export function makePostern(){
  const group=new T.Group(), g=new Map();
  group.name='Workshop Lane · masonry rear postern';
  const opening=3.0, thickness=.55, rise=2.15, spring=2.85;
  for(const side of [-1,1]){
    for(let k=0;k<10;k++){
      const zOffset=(rnd(k+side*7)-.5)*.1;
      block(g,pedra[(k+12+side)%10],side*3.66,.24+k*.446,zOffset,
        1.19+(k%2)*.07,.423,1.54+(k%3)*.064);
      block(g,pedra[(k+15+side)%10],side*5.75,.24+k*.446,-.21,
        3.1,.432,1.18);
    }
    block(g,mat.honey,side*3.64,2.80,0,1.31,.16,1.71);
    block(g,mat.warm,side*3.66,4.7,0,1.39,.22,1.77);
    block(g,mat.tile,side*3.66,4.88,0,1.46,.13,1.88);
    block(g,mat.warm,side*5.76,4.59,-.21,3.2,.24,1.42);
  }
  for(let j=0;j<15;j++){
    const shape=new T.Shape(), a=j*Math.PI/15+.011, b=(j+1)*Math.PI/15-.011;
    const pt=(u,d)=>[Math.cos(u)*(opening+d),spring+Math.sin(u)*(rise+d)];
    const points=[pt(a,0),pt(a,thickness),pt((a+b)/2,thickness),pt(b,thickness),pt(b,0),pt((a+b)/2,0)];
    points.forEach(([x,y],k)=>k?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
    const mesh=new T.ExtrudeGeometry(shape,{depth:1.4,bevelEnabled:true,bevelSize:.020,
      bevelThickness:.020,bevelSegments:1,steps:1});
    part(g,mesh,pedra[(j*3+5)%10],0,0,-.7);
  }
  add(g,group);return group;
}
