import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Outside the six authored mouths and separate from the outdoor East road.
// Every placed support must first find its named original curtain and ground.
const runs=[
 {id:'north',axis:'x',normal:-1,fixed:-60,stations:[-121.2,-113.3,-105.5,-83.2,-73.1,-62.4,-47.3,-26.1,-14.6],shade:['#91846f','#a59a84','#6f715e']},
 {id:'south',axis:'x',normal:1,fixed:60,stations:[-123.2,-113.5,-105.5,-82.4,-69.7,-54.8,-47.0,-24.1,-13.1],shade:['#a2937e','#afa48c','#817768']},
 {id:'west',axis:'z',normal:-1,fixed:-128,stations:[-52.4,-40.0,-28.2,-16.3,13.1,26.0,40.3,52.3],shade:['#938778','#a29a88','#72695a']},
 {id:'east',axis:'z',normal:1,fixed:-8,stations:[-49.7,-38.2,-27.2,-16.2,15.9,25.3,37.1,50.3],shade:['#988d7b','#aca092','#7b7766']},
];
const N=k=>{const x=Math.sin(k*79.83+.49)*25783.123;return x-Math.floor(x);};
const C=x=>new T.Color(x);
const named=/curtain|north.wall|walls.and.three.gates/i;
const gates={north:[-95,-36],south:[-95,-36],west:[0],east:[0]};
function wedgedRing(w,y0,y1,b0,b1,face){
 const a=w/2,d=w*.482,f=face-.055;
 const verts=[-a,y0,f,a,y0,f,-a,y0,face+b0,a,y0,face+b0,-d,y1,f,d,y1,f,-d,y1,face+b1,d,y1,face+b1];
 const ind=[0,2,1,1,2,3,4,5,6,5,7,6,0,1,4,1,5,4,2,6,3,3,6,7,0,4,2,2,4,6,1,3,5,3,7,5];
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(ind);
 g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(16),2));g.computeVertexNormals();return g;
}
export function carveWallSupports({scene,base,floorY}){
 const tagged=[];base.traverse(o=>{if(o.isMesh){let match=false;for(let p=o;p&&p!==base;p=p.parent)if(named.test(p.name)){match=true;break;}if(match)tagged.push(o);}});
 const stages=[],pieces={ashlar:[],capstone:[]},cast=new T.Raycaster(),all=new T.Group();all.name='Grounded exterior curtain supports';
 for(const [i,r] of runs.entries()){
  const rot=r.axis==='x'?(r.normal===1?0:Math.PI):(r.normal===1?Math.PI/2:-Math.PI/2);
  const [body,cap,weather]=r.shade.map(C),kept=[],withheld=[];
  for(const [j,u] of r.stations.entries()){
   const k=i*613+j*53,x=r.axis==='x'?u:r.fixed,z=r.axis==='x'?r.fixed:u;
   if(gates[r.id].some(c=>Math.abs(u-c)<8.05))throw Error('Buttress inside gate mouth margin');
   const mat=new T.Matrix4().makeRotationY(rot).setPosition(x,0,z),inv=mat.clone().invert();
   const P=(a,b,d)=>new T.Vector3(a,b,d).applyMatrix4(mat);
   const hits=[];
   for(const h of [1.2,3.55]){
    const origin=P(0,h,2.4),dir=P(0,h,0).sub(origin).normalize();cast.set(origin,dir);cast.far=2.29;
    const hit=cast.intersectObjects(tagged,false)[0];
    if(hit)hits.push({y:h,node:hit.object.name,outboard:hit.point.clone().applyMatrix4(inv).z});
   }
   if(hits.length!==2||Math.abs(hits[0].outboard-hits[1].outboard)>.14){withheld.push({u,why:'no continuous original curtain substrate'});continue;}
   const wall=Math.max(...hits.map(q=>q.outboard)),w=1.52+.29*N(k+4),depth=.81+.29*N(k+7),tall=3.9+.39*N(k+11);
   const support=[];
   for(const side of [-.39,0,.39])for(const d of [wall+.16,wall+depth*.95]){
    const p=P(side*w,0,d),g=floorY(p.x,p.z);
    if(g!==null&&g>=-.14&&g<=.22)support.push([p.x,g,p.z]);
   }
   if(support.length!==6){withheld.push({u,why:'no measured floor for entire outboard foot'});continue;}
   const ground=Math.max(...support.map(s=>s[1]))-.012;
   const add=(type,g,col,seed)=>{
    g.applyMatrix4(mat);
    const a=g.index?g.toNonIndexed():g;if(a!==g)g.dispose();
    const cols=new Float32Array(a.attributes.position.count*3);
    for(let n=0;n<cols.length;n+=3){
     const f=.90+.16*N(seed+Math.floor(n/18)*2.33);
     cols[n]=col.r*f;cols[n+1]=col.g*f;cols[n+2]=col.b*f;
    }
    a.setAttribute('color',new T.BufferAttribute(cols,3));pieces[type].push(a);
   };
   add('ashlar',wedgedRing(w+.28,ground,ground+.27,depth+.11,depth+.07,wall),weather,k);
   const courses=8;
   for(let c=0;c<courses;c++){
    const a=c/courses,b=(c+1)/courses,l=depth*(1.-a*.68),h=depth*(1.-b*.68);
    const tone=body.clone().lerp(weather,.07+.29*N(k+c*18));const a0=ground+.28+a*(tall-.28),b0=ground+.27+b*(tall-.28);
    add('ashlar',wedgedRing(w*(1.-a*.32),a0,b0,l,h+.013,wall),tone,k+c*217);
   }
   add('capstone',wedgedRing(w*.78,ground+tall-.02,ground+tall+.16,depth*.35+.06,depth*.31,wall),cap,k+99);
   kept.push({station:u,foot:[x,z],centredOutboardDepth:depth,originalCurtainFace:hits,measuredGround:support,height:tall});
  }
  if(kept.length<3)throw Error('Too few actual supported wall supports '+r.id+' '+JSON.stringify(withheld));
  stages.push({run:r.id,kept,withheld,minGateMargin:8.05});
 }
 for(const [k,j] of Object.entries(pieces)){
  const geom=mergeGeometries(j);j.forEach(x=>x.dispose());
  const p=new T.Mesh(geom,new T.MeshStandardMaterial({vertexColors:true,roughness:.94}));
  p.name=k+' exterior supports';p.castShadow=true;p.receiveShadow=true;all.add(p);
 }
 scene.add(all);
 return {walls:stages,addedMeshes:all.children.length,triangles:all.children.reduce((i,o)=>i+o.geometry.attributes.position.count/3,0),colliderChange:false};
}
