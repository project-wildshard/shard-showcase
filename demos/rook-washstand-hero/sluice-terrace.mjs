import * as T from 'three';
import {plantingDirt,seatOakRootGeometry} from './oak-footing.mjs';
import {fitTerraceWall} from './terrace-coursing.mjs';
import {terraceLeaf} from './oak-leaf.mjs';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const seed=i=>{const x=Math.sin(i*84.215+.37)*43758.5453;return x-Math.floor(x)};
const V=(x,y,z)=>new T.Vector3(x,y,z);
const palette={
 stone:['#837963','#958971','#9a8f77','#776f62','#8a876f'],
 mortar:['#59574b'],wood:['#67513b','#846649','#644b35','#9a7651'],
 leaf:['#626f43','#778753','#7e8d58','#4b5b36','#768651'],
 bark:['#65503b','#665240','#7c6448','#594631'],earth:['#635d44','#675d49','#58574a'], linen:['#7d8a69','#718263','#8b8e6e']
};
palette.crown=palette.leaf;
const mats=Object.fromEntries(Object.keys(palette).map(k=>{
 const m=new T.MeshStandardMaterial({color:'#ffffff',vertexColors:true,roughness:k==='linen'?.88:.95});
 if(k==='leaf'||k==='crown'||k==='linen')m.side=T.DoubleSide;
 if(k==='stone'||k==='wood'||k==='bark')m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 terraceP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n terraceP=position;');
  s.fragmentShader='varying vec3 terraceP;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=terraceP;
   float f=1.-smoothstep(.002,.022,max(length(dFdx(p)),length(dFdy(p))));
   float n=sin(p.x*80.+p.y*43.+sin(p.z*118.))*sin(p.z*58.+p.y*78.);
   diffuseColor.rgb*=.94+(.032+.027*f)*n;
   ${k==='bark'?'float fissures=sin(p.x*245.+p.z*120.+5.*sin(p.y*2.1)+2.*sin(p.z*89.)); diffuseColor.rgb*=mix(.84,1.08,smoothstep(-.83,.22,fissures))*(.91+.1*sin(p.y*3.+p.x*13.));':''}
  `);
 };
 return [k,m];
}));
function prism(w,h,d,key){
 const s=new T.Shape(),verts=[[-.43,-.5],[.43,-.50],[.5,-.35],[.497,.32],[.41,.49],[-.43,.49],[-.5,.31],[-.496,-.34]];
 verts.forEach(([x,y],i)=>s[i?'lineTo':'moveTo']((x+(seed(i+key*13)-.5)*.04)*w,(y+(seed(i+key*19)-.5)*.037)*h));
 s.closePath();
 const edge=Math.min(.028,h*.14);
 const g=new T.ExtrudeGeometry(s,{depth:d-2*edge,bevelEnabled:true,bevelThickness:edge,bevelSize:edge,bevelSegments:1});
 return g.translate(0,0,-d/2+edge);
}
function cloth(x,y,z,w,d,nonce){
 const p=[],idx=[],nx=15,nz=14;
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/nz;
  p.push(x+w*(u-.5),y-.28*Math.sin(v*Math.PI)-.05*Math.sin(u*17.+v*7+nonce)*Math.sin(v*Math.PI),z+d*(v-.5)+.045*Math.cos(22*u)*v);
  if(i&&j){const k=j*(nx+1)+i;idx.push(k,k-nx-1,k-1,k-nx-1,k-nx-2,k-1);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setIndex(idx);g.computeVertexNormals();return g;
}
export function buildSluiceTerrace(refined=false,rooted=false,coursed=false){
 let leaves=0;
 const g=new T.Group();g.name='Sluice raised garden return';
 const bins=new Map();
 const add=(geo,type,k,tint)=>{
  if(geo.index){const n=geo.toNonIndexed();geo.dispose();geo=n;}
  const p=geo.attributes.position;
  if(!geo.getAttribute('uv'))geo.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.count*2),2));
  const c=new T.Color(tint??palette[type][Math.floor(seed(k)*palette[type].length)]);
  const rgb=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){
   const slope=.93+.065*Math.sin(p.getX(i)*5.3+p.getY(i)*7.9+.23*k);
   const dirt=type==='stone'?.75+.25*T.MathUtils.smoothstep(p.getY(i),.06,.75):1;
   rgb.set([c.r*slope*dirt,c.g*slope*dirt,c.b*slope*dirt],i*3);
  }
  geo.setAttribute('color',new T.BufferAttribute(rgb,3));
  if(!bins.has(type))bins.set(type,[]);
  bins.get(type).push(geo);
 };
 const block=(type,x,y,z,w,h,d,k,angle=0)=>add(prism(w,h,d,k).rotateY(angle).translate(x,y,z),type,k);
 function wall(a,b,high,key){
  const L=Math.hypot(b[0]-a[0],b[1]-a[1]),angle=-Math.atan2(b[1]-a[1],b[0]-a[0]);
  const center=(u,y,d)=>[T.MathUtils.lerp(a[0],b[0],u)-Math.sin(angle)*d,y,T.MathUtils.lerp(a[1],b[1],u)-Math.cos(angle)*d];
  block('mortar',...center(.5,high*.5,0),L,high,.35,key,angle);
  const rows=Math.ceil(high/.24),pitch=high/rows;
  for(let j=0;j<rows;j++){
   let x=0;
   for(let i=0;x<L-.04;i++){
    const k=key+j*63+i,w=Math.min(L-x,.36+.30*seed(k));
    block('stone',...center((x+w/2)/L,.08+pitch*(j+.46),.005),Math.max(.043,w-.022),pitch-.025,.48,k,angle);
    x+=w;
   }
  }
  const slabs=Math.ceil(L/.77);
  for(let i=0;i<slabs;i++){
   const k=key+200+i;
   block('stone',...center((i+.5)/slabs,high+.086,0),L/slabs-.025,.131,.597,k,angle);
  }
 }
 // A low facing wall swings away from the road. It doesn't fill the road
 // axis or imply that collision/terrain in the original demo moved.
 const returns=[[23.89,-4.08],[26.53,-3.66],[30.12,-4.30],[34.13,-6.01],[35.18,-9.78]];
 const heights=[.42,.67,.93,1.04];
 const wallProof=coursed?fitTerraceWall(returns,heights,add):null;
 if(!coursed) heights.forEach((h,i)=>wall(returns[i],returns[i+1],h,[31,71,121,171][i]));
 const bed=[
  [23.9,.47,-4.22],[26.53,.48,-3.82],[30.12,.73,-4.48],[34.15,.99,-6.19],[35.06,1.1,-9.78],
  [34.05,.88,-12.1],[25.06,.37,-9.18]
 ];
 const ground=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(bed.flat(),3)).setIndex([0,1,6,1,2,6,2,3,6,3,5,6,3,4,5]);
 ground.computeVertexNormals();
 const top=new T.Mesh(ground,new T.MeshBasicMaterial());
 const down=new T.Raycaster();
 const rootHeight=(x,z)=>{
   down.set(V(x,2.5,z),V(0,-1,0));
   return down.intersectObject(top)[0]?.point.y;
 };
 const earthGround=ground.clone();
 add(earthGround,'earth',18);
 const roots=rooted?seatOakRootGeometry(rootHeight):[];
 for(const [i,r] of roots.entries())add(r.g,'bark',914+i*63);

 // Layer behind the retaining wall: a slender drying arcade, two washed
 // fabric spans and empty thirds of sky. Set back from the gate silhouette.
 for(const x of [27.54,29.33,31.12,32.91])for(const z of [-6.40,-8.42]){
  const k=Math.round(73*x+9*z),h=2.05+.03*seed(k);
  block('stone',x,.753,z,.34,.31,.34,k);
  block('wood',x,.865+h/2,z,.164,h,.174,k+7);
  for(const w of [-.36,.36]){
   const start=V(x,2.55,z),end=V(x+w,2.874,z);
   const m=start.clone().lerp(end,.5);
   const geo=new T.BoxGeometry(start.distanceTo(end),.092,.102).rotateZ(Math.atan2(end.y-start.y,end.x-start.x)).translate(...m.toArray());
   add(geo,'wood',k+19+w);
  }
 }
 for(const z of [-6.4,-8.42])block('wood',30.225,2.958,z,5.85,.224,.199,71+z);
 for(let i=0;i<12;i++)block('wood',27.39+i*.515,3.11,-7.42,.081,.102,2.52,9+i);
 add(cloth(28.438,3.13,-7.406,1.61,2.14,1),'linen',44);
 add(cloth(31.441,3.14,-7.417,1.90,2.02,9),'linen',72);
 // Sparse olive-like ground cover and climbing leaves, made from tapered
 // curved surfaces rather than solid geometric clumps.
 function spray(x,y,z,rise,key,count,type='leaf'){
  for(let i=0;i<count;i++){
   const k=key+i*19,a=seed(k)*Math.PI*2,r=rise*(.19+seed(k+1));
   const w=.048+.060*seed(k+2),h=.12+.13*seed(k+3);
   if(refined&&type==='crown'){
    if(i%3===2)continue;
    const angle=a+(seed(k+4)-.5)*.46;
    const px=x+Math.cos(a)*r*.58,pz=z+Math.sin(a)*r*.58;
    const blade=(.162+.129*seed(k+5)),wy=.034+.033*seed(k+2);
    const geo=terraceLeaf([px,y+h*.38,pz],angle,blade,wy,k);
    add(geo,type,k);leaves++;
    continue;
   }
   const ux=Math.cos(a),uz=Math.sin(a);
   const p=[x,y,z,x+ux*r*.38+uz*w,y+h*.43,z+uz*r*.38-ux*w,
    x+ux*r*.87,y+h*.72,z+uz*r*.87,x+ux*r*.43-uz*w,y+h*.43,z+uz*r*.43+ux*w,
    x+ux*r*.46,y+h*.54,z+uz*r*.46];
   const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex([0,1,4,1,2,4,2,3,4,3,0,4]);geo.computeVertexNormals();add(geo,type,k);
  }
 }
 for(let i=0;i<116;i++){
  const x=24.9+seed(i*31)*8.9,base=x<27?.49:x<30?.65:.82;
  const z=(x<27?-4.25:x<30?-4.80:-5.15-(x-30)*.44)-seed(i*97)*2.83;
  const y=rootHeight(x,z);if(y!==undefined)spray(x,y,z,.19+seed(i*53)*.30,900+i*29,8);
 }
 for(const [x,z,base] of [[27.54,-6.40,.83],[32.91,-8.42,.9],[31.12,-6.40,.91]]){
  const pts=[];
  for(let j=0;j<24;j++){
   const v=j/23,a=v*12,px=x+.112*Math.sin(a),y=base+v*1.98,pz=z+.13*Math.cos(a);
   pts.push(V(px,y,pz));spray(px,y,pz,.21,Math.floor(x*51+j*73),8);
  }
  const vine=new T.TubeGeometry(new T.CatmullRomCurve3(pts),31,.018,6);
  add(vine,'wood',Math.floor(x*27));
 }
 top.geometry.dispose();top.material.dispose();
 function bough(points,radii,key){
  for(let i=0;i<points.length-1;i++){
   const a=V(...points[i]),b=V(...points[i+1]),v=b.clone().sub(a);
   const m=a.clone().lerp(b,.5);
   const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),v.clone().normalize());
   const geo=new T.CylinderGeometry(radii[i+1],radii[i],v.length()+.035,9);
   geo.applyQuaternion(q).translate(...m.toArray());add(geo,'bark',key+i);
  }
 }
 // A mature espalier makes an architectural frame for the lane return.
 // Roots disappear into the bed; its crown starts above the street view.
 const trunk=[[26.95,.50,-5.37],[26.92,1.22,-5.32],[27.04,2.13,-5.17],[27.19,3.04,-4.93],[27.37,3.78,-4.87],[27.76,4.50,-4.61],[27.82,4.93,-4.56]];
 bough(trunk,[.248,.212,.188,.161,.119,.077,.026],273);
 for(let j=0;j<11;j++){
   const i=802+j*67,a=j*2.399963,lo=3+(j%3===0?0:1);
   const p=trunk[lo],size=1.04+seed(i)*1.28,x=Math.cos(a)*size,z=Math.sin(a)*size;
   const end=[p[0]+x,p[1]+.32+seed(i+3)*.81,p[2]+z*.92-.26];
   bough([p,[p[0]+x*.40,p[1]+.29,p[2]+z*.42],end],[.086,.067,.018],i);
   for(let k=0;k<7;k++){
    const b=k*2.39996,y=.12+.39*seed(i+k*33),s=.35+.75*seed(i+k*29),
       bx=end[0]+Math.sin(b)*s,bz=end[2]+Math.cos(b)*s;
    bough([end,[(end[0]+bx)/2,end[1]+y*.53,(end[2]+bz)/2],[bx,end[1]+y,bz]],[.021,.013,.005],i+k*31);
    for(let n=0;n<6;n++){
     const t=n*2.39996,d=.19+.33*seed(i+k*7+n*13);
     spray(bx+Math.cos(t)*d,end[1]+y+.01+.26*seed(i+n*31),bz+Math.sin(t)*d,.31,i+k*433+n*47,6,'crown');
    }
   }
 }
 for(const [type,batch] of bins){
  const m=mergeGeometries(batch);if(!m)throw Error('Sluice terrace attribute mismatch');
  batch.forEach(geo=>geo.dispose());
  const mesh=new T.Mesh(m,rooted&&type==='earth'?plantingDirt(mats[type]):mats[type]);
  mesh.receiveShadow=true;
  // Only the crown casts here; skip a second draw of ground-cover and bark.
  mesh.castShadow=type==='crown';
  mesh.name='Sluice terrace '+type;
  g.add(mesh);
 }
 // Compress the x run into the vacant strip in front of the gate, not
 // directly behind it. Keep a readable gap before the landmark.
 g.scale.x=.64;g.position.set(-7.24,0,.34);
 g.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(g,true);
 if(bounds.min.x<7.55 || bounds.max.z> -1.30)throw Error('Terrace overlaps original clearance envelope');
 if(wallProof)g.userData.terraceWall=wallProof;
 if(refined)g.userData.oakLeaves=leaves;
 if(rooted)g.userData.oakFooting={exposedRoots:roots.length,stations:roots.reduce((n,r)=>n+r.stations.length,0),visualOnly:true};
 g.userData.terrace={bounds:[bounds.min.toArray(),bounds.max.toArray()],streetOnly:true,wallLegs:4,arcadeBays:3,espalier:true};
 return g;
}
