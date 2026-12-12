import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Protected walking bands: centre avenue |z| < 5.3, the landmark
// apron and perpendicular board access |x+34| < 3.1, and original stalls.
const areas=[
 {id:'north civic shelter',x:-42.5,z:-12.87,w:5.9,d:3.36,form:'hip',shade:'#ada58c',wood:'#78664f',angle:0},
 {id:'south civic shelter',x:-39.1,z:12.28,w:6.65,d:3.48,form:'ridge',shade:'#8e9c89',wood:'#786653',angle:0},
 {id:'east waiting shelter',x:-20.03,z:12.67,w:4.91,d:3.09,form:'hip',shade:'#b29477',wood:'#76604e',angle:Math.PI/2},
];
const keep=[
 {x:-34,z:0,rx:6.0,rz:5.45},
 {x:-24,z:-7,rx:1.94,rz:1.37},{x:-24,z:7,rx:1.94,rz:1.37},
 {x:-48,z:7,rx:1.94,rz:1.42},{x:-48,z:-7,rx:1.94,rz:1.42},
 {x:-36,z:-17,rx:3.1,rz:1.04},{x:-26,z:17,rx:3.1,rz:1.04},{x:-42,z:18,rx:5.1,rz:1.04},{x:-54,z:12,rx:2.1,rz:1.04}
];
const tint=(hex)=>new T.Color(hex);
function rough(k){const p=Math.sin(k*73.122+19.93)*18884.622;return p-Math.floor(p);}
export function dressPlazaEdges({scene,floorY,formedEast=false}){
 const products={stone:[],wood:[],canvas:[]}, receipt=[];
 const mat=(kind)=>new T.MeshStandardMaterial({name:'Plaza shelters '+kind,roughness:kind==='stone'?.94:.87,vertexColors:true,side:kind==='canvas'?T.DoubleSide:T.FrontSide});
 function add(type,g,c,m,s){
  g.applyMatrix4(m);
  const a=g.index?g.toNonIndexed():g;if(a!==g)g.dispose();
  const b=new Float32Array(a.attributes.position.count*3);
  for(let i=0;i<b.length;i+=3){
   const q=.88+.16*rough(s+Math.floor(i/9)*.67);
   b[i]=c.r*q;b[i+1]=c.g*q;b[i+2]=c.b*q;
  }
  a.setAttribute('color',new T.BufferAttribute(b,3));products[type].push(a);
 }
 for(const [i,a] of areas.entries()){
  const wx=Math.abs(Math.cos(a.angle))*a.w*.5+Math.abs(Math.sin(a.angle))*a.d*.5;
  const wz=Math.abs(Math.sin(a.angle))*a.w*.5+Math.abs(Math.cos(a.angle))*a.d*.5;
  if(Math.abs(a.z)-wz<5.3||Math.abs(a.x+34)-wx<1.7||
   keep.some(k=>Math.abs(a.x-k.x)<wx+k.rx&&Math.abs(a.z-k.z)<wz+k.rz)||
   a.x-wx< -55.8||a.x+wx> -16.15||Math.abs(a.z)+wz>19.72)throw Error('Shelter conflicts with reserved civic feature '+a.id);
  const revised=formedEast&&a.id==='east waiting shelter';
  const y=floorY(a.x,a.z);if(y===null||y<.03||y>.2)throw Error('Original plaza support missing');
  const frame=new T.Matrix4().makeRotationY(a.angle).setPosition(a.x,y,a.z);
  const local=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(frame);
  let placed=0;
  const box=(kind,c,w,h,d,x,y,z)=>add(kind,new T.BoxGeometry(w,h,d).translate(x,y,z),c,frame,i*171+placed++);
  const beam=(a,b,w,c)=>{
   const d=new T.Vector3().subVectors(b,a),m=a.clone().lerp(b,.5);
   const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());
   const g=new T.BoxGeometry(w,d.length(),w).applyQuaternion(q).translate(...m.toArray());
   add('wood',g,c,frame,i*337+placed++);
  };
  const wood=tint(a.wood),dry=wood.clone().multiplyScalar(.72),stone=tint('#a29a83');
  const halfW=a.w*.5-.44, halfD=a.d*.5-.39;
  const contacts=[];
  for(const x of [-halfW,halfW])for(const z of [-halfD,halfD]){
   const p=local(x,0,z);const ground=floorY(p.x,p.z);if(ground===null||Math.abs(ground-y)>.04)throw Error('Disconnected shelter support '+a.id);
   contacts.push([p.x,ground,p.z]);
   if(revised){
    const stem=new T.CylinderGeometry(.112,.137,2.50,8).rotateY(Math.PI/8).translate(x,1.5,z);
    add('wood',stem,wood.clone().lerp(tint('#4e544b'),.29),frame,i*431+placed++);
    const foundation=new T.CylinderGeometry(.185,.222,.304,8).rotateY(Math.PI/8).translate(x,.149,z);
    add('stone',foundation,stone,frame,i*55+placed++);
    for(const [y,r,t] of [[.284,.191,.052],[.375,.151,.093],[2.702,.148,.057]]){
     const collar=new T.CylinderGeometry(r,r+.014,t,8).rotateY(Math.PI/8).translate(x,y,z);
     add('wood',collar,dry,frame,i*731+placed++);
    }
   }else{
    box('stone',stone,.39,.25,.38,x,.125,z);
    box('wood',wood,.19,2.49,.20,x,1.50,z);
   }
   const dx=x>0?-1:1,dz=z>0?-1:1;
   beam(new T.Vector3(x,2.10,z),new T.Vector3(x+dx*.53,2.76,z),.123,dry);
   beam(new T.Vector3(x,2.10,z),new T.Vector3(x,2.76,z+dz*.50),.123,dry);
  }
  for(const z of [-halfD,halfD])box('wood',wood,a.w-.49,.169,.164,0,2.77,z);
  for(const x of [-halfW,halfW])box('wood',wood,.165,.164,a.d-.45,x,2.77,0);
  const roofHeight=(x,z)=>{
   if(revised){
    const u=Math.abs(x)/(a.w*.5),v=Math.abs(z)/(a.d*.5);
    const hip=Math.max(u,v),curved=1-hip;
    return 2.867+.95*(.75*curved+.25*curved*curved)+.104*u*u+.046*v*v
     +.049*Math.sin((1-u)*Math.PI)*(1-v);
   }
   const rise=.72*(1-Math.pow(Math.abs(z)/(a.d*.5),1.10));
   const tip=a.form==='hip'?T.MathUtils.smoothstep(a.w*.5-Math.abs(x),0,.77):1;
   return 2.89+rise*tip+.028*Math.sin(Math.PI*x/Math.max(.8,a.w*.2))*Math.sin(Math.PI*z/(a.d*.5))-.035*Math.cos(3.4*z);
  };
  // Curved canvas strips draped over a common roof form, not straight cubes.
  const canvas=tint(a.shade);
  if(revised){
   const felt=tint('#577467'),border=tint('#9b8256'),liner=tint('#56534a');
   const y=roofHeight,hx=a.w*.5,hz=a.d*.5;
   // True compound hips, with a separate darker lining and a narrow stitched selvedge.
   for(let i=0;i<13;i++){
    const lo=-hx+i*a.w/13+.003,hi=-hx+(i+1)*a.w/13-.003;
    const P=[],bins=[[],[],[]],cols=6,rows=32;
    for(let j=0;j<=rows;j++)for(let n=0;n<=cols;n++){
     const x=T.MathUtils.lerp(lo,hi,n/cols),z=-hz+j*a.d/rows;
     const e=.009*Math.sin(Math.PI*n/cols)*Math.cos(z*1.48);
     P.push(x,y(x,z)-e,z);
     if(j&&n){
      const k=j*(cols+1)+n,q=k-cols-1;
      bins[j===1||j===rows||i===0&&n<2||i===12&&n>5?1:0].push(q-1,k-1,q,q,k-1,k);
     }
    }
    const N=P.length/3;
    for(const q of [...bins[0],...bins[1]])bins[2].push(q+N);
    for(let j=0;j<bins[2].length;j+=3){const o=bins[2][j];bins[2][j]=bins[2][j+1];bins[2][j+1]=o;}
    const inner=P.map((v,j)=>j%3===1?v-.052:v);
    for(const [j,indices] of bins.entries()){
     const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([...P,...inner],3)).setIndex(indices);
     g.computeVertexNormals();
     add('canvas',g,(j===0?felt:j===1?border:liner).clone().multiplyScalar(.87+.25*rough(i*31+j)),frame,i*91+j);
    }
   }
   for(const side of [-1,1])for(let j=0;j<16;j++){
    const x=-hx+.023+j*(a.w-.046)/16,next=x+(a.w-.046)/16,z=side*(hz-.022);
    beam(new T.Vector3(x,y(x,z)-.036,z),new T.Vector3(next,y(next,z)-.036,z),.059,dry);
   }
   for(const side of [-1,1])for(const x of [-1.65,-.86,0,.86,1.65]){
    const z=side*1.44;
    beam(new T.Vector3(x,y(x,0)-.087,0),new T.Vector3(x,y(x,z)-.098,z),.073,wood);
   }
   beam(new T.Vector3(-2.21,y(-2.21,0)-.118,0),new T.Vector3(2.21,y(2.21,0)-.118,0),.087,dry);
  }
  for(let strip=0;!revised&&strip<7;strip++){
   const vertices=[],tri=[],nx=6,nz=12;
   for(let u=0;u<=nz;u++){
    const z=a.d*(u/nz-.5);
    for(let v=0;v<=nx;v++){
     const x=a.w*((strip+v/nx)/7-.5);
     vertices.push(x,roofHeight(x,z)-.012*Math.sin(Math.PI*v/nx),z);
     if(u&&v){
      const p=u*(nx+1)+v;tri.push(p,p-nx-1,p-1,p-nx-1,p-nx-2,p-1);
     }
    }
   }
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(tri);g.computeVertexNormals();
   add('canvas',g,canvas.clone().multiplyScalar(.89+.15*rough(i+strip)),frame,strip*331);
  }
  for(const sk of [-1,1]){
   const z=sk*(halfD-.07);
   if(revised){
    for(let j=0;j<3;j++) box('wood',wood.clone().multiplyScalar(.85+j*.08),a.w-.92,.073,.107,0,.546,z+(j-1)*.119);
    for(const x of [-halfW+.31,halfW-.31]){
     const support=new T.CylinderGeometry(.141,.187,.48,8).rotateY(Math.PI/8).translate(x,.253,z);
     add('stone',support,stone,frame,i*111+placed++);
    }
   }else{
    box('wood',wood,a.w-.92,.103,.36,0,.55,z);
    for(const x of [-halfW+.35,halfW-.35]){
     box('stone',stone,.22,.49,.24,x,.255,z);
    }
   }
  }
  const route=[];
  for(let k=0;k<21;k++)for(const z of [-.42,0,.42]){
   const p=local(T.MathUtils.lerp(-halfW-.14,halfW+.14,k/20),0,z);
   const ground=floorY(p.x,p.z);if(ground===null||Math.abs(ground-y)>.04)throw Error('Missing plaza floor along shelter center '+a.id);
   route.push(ground);
  }
  receipt.push({id:a.id,...(revised?{form:'hipped sailcloth and cut-stone feet'}:{}),centre:[a.x,a.z],footprint:[a.x-wx,a.x+wx,a.z-wz,a.z+wz],originalPostGround:contacts,centreGroundProbes:route.length,originalGroundY:[Math.min(...route),Math.max(...route)]});
 }
 const root=new T.Group();root.name='Civic edge shelters outside the central plaza routes';
 for(const [kind,all] of Object.entries(products)){
  const g=mergeGeometries(all);all.forEach(x=>x.dispose());
  const m=new T.Mesh(g,mat(kind));m.name='Civic '+kind+' shelter batch';m.receiveShadow=true;m.castShadow=true;root.add(m);
 }
 scene.add(root);
 return {shelters:receipt,originalGroundChecks:receipt.reduce((n,o)=>n+o.centreGroundProbes+o.originalPostGround.length,0),addedMeshes:root.children.length,addedTriangles:root.children.reduce((n,o)=>n+o.geometry.attributes.position.count/3,0),centralPathsUnchanged:true,collidersChanged:false};
}
