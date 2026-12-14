import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const V=(...p)=>new T.Vector3(...p), C=x=>new T.Color(x),L=T.MathUtils.lerp,TAU=Math.PI*2;
const H=(i,k)=>{const x=Math.sin(i*74.298+k*31.718+1.8)*43718.52;return x-Math.floor(x);};
const tint=['#284438','#456148','#5b7450','#73875b','#526f60','#87956b'].map(C);
const bark=['#554d42','#675d4e','#766955'].map(C);
const soil=['#657056','#766e53','#677451','#7f8161'].map(C);
const bankSites=[
 {x:-148.7,z:124.2,rx:6.7,rz:2.65,h:.58},
 {x:-138.9,z:127.6,rx:6.4,rz:1.97,h:.91},
 {x:-121.3,z:124.6,rx:4.6,rz:2.3,h:.72},
 {x:-112.3,z:128.5,rx:5.7,rz:1.95,h:.81}
];
const trees=[
 [-151.2,124.2,7.5,2.5],[-147.6,125.1,8.8,3],[-145.0,123.5,5.65,2.35],
 [-141.8,126.3,8.15,3.1],[-138.4,128.0,6.2,2.45],[-135.5,127.5,8.6,2.72],
 [-124.0,124.9,6.6,2.36],[-121.1,125.2,8.55,2.93],[-117.0,124.6,6.7,2.55],
 [-114.2,127.9,8.7,3.08],[-111.4,128.5,6.95,2.44],[-108.1,129.1,7.8,2.69]
];
function pack(){
 const p=[],rgb=[],ids=[];
 return {
  put(v,c){const i=p.length/3;p.push(...v.toArray());rgb.push(...c.toArray());return i;},
  face(a,b,c){ids.push(a,b,c);},
  mesh(m){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
    .setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(ids);
   g.computeVertexNormals();g.computeBoundingSphere();
   const o=new T.Mesh(g,m);o.receiveShadow=true;o.castShadow=true;return o;
  }
 };
}
function hump(x,z,s){
 const u=(x-s.x)/s.rx,v=(z-s.z)/s.rz;
 const q=u*u+v*v+.15*Math.sin(z*.79+x*.46)*u;
 if(q>=1)return 0;
 return s.h*Math.max(0,1-q)**1.55*(.76+.19*Math.sin(x*.63)+.07*Math.cos(z*1.2));
}
export function buildParkNurseryBackGardenWoods(scene,base,floorY){
 const native=base.getObjectByName('WIP_precinct_ground'),house=scene.getObjectByName('Park orchard · vaulted propagation house');
 if(!native?.isMesh||!house?.isGroup||typeof floorY!=='function')throw Error('Expected the native Park and propagation house');
 const donor=native.geometry,parkCentre=-128.6;
 const root=new T.Group();root.name='Park nursery · rolling banks and broadleaf back garden';
 const grd=pack(),foliage=pack(),branch=drafter(),rows=[],supports=[];
 let seats=0,leaves=0;
 function sample(x,z){
  const y=floorY(x,z);seats++;
  if(!Number.isFinite(y)||y<-.17||y>.62)throw Error('Missing Park back-garden signed seat '+[x,z,y]);
  return y;
 }
 for(const [i,f] of bankSites.entries()){
  const nx=24,nz=11,q=[];
  for(let j=0;j<=nz;j++)for(let k=0;k<=nx;k++){
   const x=f.x+L(-f.rx,f.rx,k/nx),z=f.z+L(-f.rz,f.rz,j/nz);
   const h=hump(x,z,f),a=sample(x,z);
   const dy=h>.003?.016:-.027;
   q.push(grd.put(V(x,a+h+dy,z),soil[i].clone().lerp(soil[(i+1)%4],.46*H(i+j,k)).multiplyScalar(.80+.32*H(j,k+i))));
   if(j&&k){
    const n=q.length-1;grd.face(q[n-nx-2],q[n-1],q[n-nx-1]);grd.face(q[n-nx-1],q[n-1],q[n]);
   }
  }
  rows.push({center:[f.x,f.z],halfWidth:f.rx,halfDepth:f.rz,shapeHeight:f.h,nativeSupportProbes:(nx+1)*(nz+1)});
 }
 for(const [i,[x,z,height,radius]] of trees.entries()){
  const y=sample(x,z)+Math.max(0,...bankSites.map(b=>hump(x,z,b)));
  const clear=Math.abs(x-parkCentre)-radius;
  if(clear<1.92||z<121.8||z+radius>132.20)throw Error('New tree would narrow a signed Park center or service lane');
  supports.push({position:[x,+y.toFixed(3),z],treeHeight:height,crownReach:radius,routeOffset:+clear.toFixed(2)});
  const basePoint=V(x,y-.03,z),top=V(x+.34*(H(i,8)-.5),y+height*.86,z+.39*(H(i,3)-.5));
  const mid=basePoint.clone().lerp(top,.55).add(V(.17*(H(i,74)-.5),0,.19*(H(i,33)-.5)));
  const tube=new T.TubeGeometry(new T.CatmullRomCurve3([basePoint,mid,top]),10,.152+.087*H(i,10),8,false);
  branch.add('oak',tube,bark[i%3],null,.052,i+11);
  for(let j=0;j<11;j++){
   const a=j*2.399963+H(i,74)*TAU,h=(j+1)/11,rs=radius*(.75-.21*h)*(.62+.38*H(i,j+90));
   const center=V(x+rs*Math.cos(a),y+height*(.43+.47*h),z+rs*Math.sin(a));
   const join=basePoint.clone().lerp(top,.34+.46*h);
   const tip=join.clone().lerp(center,.58);
   branch.bar('oak',join.toArray(),tip.toArray(),.074,.103,bark[(i+j)%3]);
   branch.bar('oak',tip.toArray(),center.toArray(),.048,.061,bark[(i+j+1)%3]);
   for(let k=0;k<76;k++){
    const zetas=1-2*(k+.5)/76,dir=k*2.399963+.34*H(i+j,k),rr=Math.sqrt(1-zetas*zetas);
    const b=radius*(.31+.12*H(i,j+51));
    const core=center.clone().add(V(Math.cos(dir)*rr*b,zetas*b*.7,Math.sin(dir)*rr*b));
    const q=dir+.81*H(k,i+41),axis=V(Math.cos(q),.12+.31*H(j+9,k),Math.sin(q)).normalize();
    const across=V(-axis.z,.04,axis.x).normalize(),stem=.19+.28*H(k,i*9+j*3),width=stem*(.46+.25*H(j+11,k+i));
    const color=tint[(i+j+k)%tint.length].clone().multiplyScalar(.70+.41*H(i+k,j)+.17*(zetas+.6));
    const table=[[-1,0],[-.72,-.58],[-.29,-.85],[.29,-.79],[.77,-.49],[1.,.03],[.77,.46],[.17,.84],[-.3,.82],[-.79,.53]];
    const edge=table.map(([u,v])=>foliage.put(core.clone().addScaledVector(axis,u*stem).addScaledVector(across,v*width).add(V(0,-.026*u*u,0)),color));
    const m=foliage.put(core.clone().add(V(0,width*.35,0)),color.clone().multiplyScalar(1.14));
    for(let o=0;o<edge.length;o++)foliage.face(edge[o],edge[(o+1)%edge.length],m);
    leaves++;
   }
  }
 }
 // Low growing tips and oval leaves ground the tree silhouettes.
 for(const [i,f] of bankSites.entries())for(let j=0;j<13;j++){
  const s=i*301+j*7;
  const a=j*2.399963,x=f.x+f.rx*.68*Math.cos(a)*Math.sqrt(H(s,1)),z=f.z+f.rz*.78*Math.sin(a);
  const y=sample(x,z)+hump(x,z,f),root=V(x,y,z);
  for(let k=0;k<23;k++){
   const q=k*TAU/23+.41*H(s,k),axis=V(Math.cos(q),0,Math.sin(q)),side=V(-axis.z,0,axis.x);
   const len=.27+.45*H(s+k,73),height=.27+.77*H(s,k+121),w=.09+.16*H(s+7,k);
   const local=(x,z,Y)=>root.clone().addScaledVector(axis,x*len).addScaledVector(side,z*w).add(V(0,Y*height,0));
   const shade=tint[(i+k+j)%tint.length].clone().multiplyScalar(.74+.30*H(s+k,17));
   const leaf=[local(0,0,0),local(.23,-.72,.29),local(.60,-1,.59),local(.91,-.43,.95),
    local(1.25,0,.88),local(.96,.45,.91),local(.60,.84,.64),local(.26,.55,.35)].map(v=>foliage.put(v,shade));
   const center=foliage.put(local(.63,.02,.70),shade.clone().multiplyScalar(1.18));
   for(let e=0;e<8;e++)foliage.face(leaf[e],leaf[(e+1)%8],center);
   leaves++;
  }
 }
 const hill=grd.mesh(new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.94}));hill.castShadow=false;root.add(hill);
 root.add(foliage.mesh(new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.77})));
 const count=branch.attach(root);
 scene.add(root);
 if(native.geometry!==donor)throw Error('The Park’s physical terrain changed');
 return {root,toggle(on){root.visible=!!on;},receipt:{rows,supports,sculptedLeaves:leaves,nativeSupportProbes:seats,
  practicalWidthMeters:48,originalRouteAndTerrainUnchanged:true,addedDraws:2+Object.keys(count).length,addedColliders:0}};
}
