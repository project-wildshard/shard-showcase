import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Positions and centres are the exact six authored mouths. Jamb
// alterations live outside the 12 m clear opening; caps, where used,
// live above the corresponding existing timber crossing.
const works=[
 {id:'East',x:-8,z:0,rot:Math.PI/2,style:'cut stone',band:'#a69f86',dark:'#827a63',cap:6.994,cover:'#62675c',rise:.94,face:3},
 {id:'West',x:-128,z:0,rot:-Math.PI/2,style:'split ashlar',band:'#93846f',dark:'#716656',cap:6.155,cover:'#6e5848',rise:1.04,face:2},
 {id:'Stable',x:-36,z:-60,rot:Math.PI,style:'cut stone',band:'#a79b81',dark:'#6c7163',cap:0,face:2},
 {id:'Movers',x:-95,z:-60,rot:Math.PI,style:'shallow ashlar',band:'#9c987d',dark:'#786e54',cap:0,face:1},
 {id:'Park',x:-95,z:60,rot:0,style:'split ashlar',band:'#a39a80',dark:'#74806d',cap:6.994,cover:'#546d59',rise:1.06,face:3},
 {id:'Range',x:-36,z:60,rot:0,style:'cut stone',band:'#a48d75',dark:'#797366',cap:6.994,cover:'#856754',rise:.88,face:2}
];
const c=x=>new T.Color(x);
const rnd=a=>{const x=Math.sin(a*39.99+7.14)*49721.31;return x-Math.floor(x);};
function profile(w,h,depth,corner){
 const q=new T.Shape(),x=w*.5,y=h*.5;
 [[-x+corner,-y],[x-corner,-y],[x,-y+corner],[x,y-corner],[x-corner,y],[-x+corner,y],[-x,y-corner],[-x,-y+corner]].forEach(([a,b],i)=>i?q.lineTo(a,b):q.moveTo(a,b));
 q.closePath();return new T.ExtrudeGeometry(q,{depth,bevelEnabled:false,steps:1});
}
export function dressGateJambs({scene,base,floorY,excludeGates=new Set()}){
 const solids=[];base.traverse(o=>{if(o.isMesh)solids.push(o);});
 const bins={stone:[],timber:[]}, gateEvidence=[];
 const ray=new T.Raycaster();
 for(const [id,e] of works.entries()){
  if(excludeGates.has(e.id))continue;
  const M=new T.Matrix4().makeRotationY(e.rot).setPosition(e.x,0,e.z);
  const Inv=M.clone().invert(),P=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(M);
  const records=[];
  let count=0;
  function add(kind,g,x,y,z,col,over=false){
   g.translate(x,y,z);g.computeBoundingBox();
   let B=g.boundingBox;
   if(!over&&B.min.x<6.105&&B.max.x> -6.105)throw Error('Gate dressing entered protected mouth '+e.id);
   if(over&&B.min.y<e.cap-.002)throw Error('Gate cap too low '+e.id);
   g.applyMatrix4(M);
   const h=g.index?g.toNonIndexed():g;if(h!==g)g.dispose();
   const v=new Float32Array(h.attributes.position.count*3),k=id*439+count++;
   for(let j=0;j<v.length;j+=3){
    const v0=.92+.14*rnd(k+Math.floor(j/18)*.71);
    v[j]=col.r*v0;v[j+1]=col.g*v0;v[j+2]=col.b*v0;
   }
   h.setAttribute('color',new T.BufferAttribute(v,3));bins[kind].push(h);
  }
  const baseTint=c(e.band),darker=c(e.dark);
  for(const s of [-1,1])for(const end of [-1,1]){
   const u=s*6.80;let min=Infinity,max=0;const backing=[];
   for(const Y of [1.05,2.45,3.8]){
    const p=P(u,Y,end*2.4),q=P(u,Y,0).sub(p).normalize();
    ray.set(p,q);ray.far=2.38;
    const H=ray.intersectObjects(solids,false).find(h=>{const v=h.point.clone().applyMatrix4(Inv);return Math.abs(v.z)<1.36&&v.z*end>.22;});
    if(!H)throw Error('No measured jamb support at '+e.id+' '+s+' '+end+' '+Y);
    const local=H.point.clone().applyMatrix4(Inv),distance=Math.abs(local.z);
    backing.push({y:Y,originalMesh:H.object.name,depth:distance});min=Math.min(min,distance);max=Math.max(max,distance);
   }
   if(max-min>.55)throw Error('Original gate pier changes face too sharply '+e.id);
   const g=P(s*.42,0,end*2.7),f=floorY(g.x,g.z);if(f===null||f<-.08||f>.24)throw Error('No original approach floor at '+e.id);
   const depth=.24,at=end>0?max-.016:-max-depth+.016;
   const w=e.style==='shallow ashlar'?.88:1.18,spacing=e.style==='split ashlar'?.47:.58;
   const start=.18;
   for(let j=0;j<7;j++){
    const y=start+spacing*(j+.5),width=j===0?w+.11:w-.044*(j%2);
    let tint=baseTint.clone().lerp(darker,.08+.23*rnd(j*3+id));
    add('stone',profile(width,spacing-.016,.195,j===6?.044:.031),u,y,at,tint);
   }
   const up=start+spacing*7;
   add('stone',profile(w+.115,.205,depth,.037),u,up+.08,at,darker.clone().lerp(baseTint,.43));
   add('stone',profile(w+.156,.106,depth,.035),u,up+.226,at,baseTint);
   records.push({u,end,originalFaces:backing,originalApproachGround:f});
  }
  if(e.cap){
   // Flat raised weathering cap on the existing header. The original
   // sign and all overhead clearance remain below this independent piece.
   const upperMatch=[];
   for(const uu of [-4.8,0,4.8]){
    const p=P(uu,e.cap+.95,0),v=new T.Vector3(0,-1,0);ray.set(p,v);ray.far=1.35;
    const hit=ray.intersectObjects(solids,false)[0];
    if(!hit||Math.abs(hit.point.y-e.cap)>.21)throw Error('No measured existing header below cap '+e.id);
    upperMatch.push({u:uu,originalMesh:hit.object.name,originalTop:hit.point.y});
   }
   const count=16,roofWidth=12,edge=1.04;
   // Raised weather roofs over the original headers. Across the mouth,
   // the lowest edge of every part is at or above the source beam top.
   for(let i=0;i<count;i++){
    const x=(i+.5)*roofWidth/count-6;
    add('stone',profile(.735,.18,1.93,.055),x,e.cap+.09,-.965,baseTint.clone().lerp(darker,.19*rnd(i+id)),true);
    for(const sign of [-1,1])for(let j=0;j<4;j++){
     const d0=j*edge/4,d1=(j+1)*edge/4,y0=e.cap+.24+e.rise*(1-d0/edge)**.88,y1=e.cap+.24+e.rise*(1-d1/edge)**.88;
     const form=new T.BufferGeometry();
     const a=x-.370,b=x+.370;
     form.setAttribute('position',new T.Float32BufferAttribute([a,y0,sign*d0,b,y0,sign*d0,a,y1,sign*d1,b,y0,sign*d0,b,y1,sign*d1,a,y1,sign*d1],3));
     if(sign<0)form.setIndex([0,2,1,3,5,4]);
     form.computeVertexNormals();
     form.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(12),2));
     add('stone',form,0,0,0,c(e.cover).multiplyScalar(.84+.30*rnd(j*157+i*13+id)),true);
    }
   }
   for(const sign of [-1,1])add('timber',new T.BoxGeometry(11.98,.122,.135),0,e.cap+.196,sign*.99,darker,true);
   records.push({originalHeader:upperMatch,minimumCapY:e.cap});
  }
  if(e.id==='Movers'){
   for(const side of [-1,1]){
    const u=side*6.77;
    const origin=P(u,6.54,0),d=new T.Vector3(0,-1,0);
    ray.set(origin,d);ray.far=1.62;
    const peer=ray.intersectObjects(solids,false)[0];
    if(!peer||peer.point.y<5.01||peer.point.y>6.51)throw Error('Movers post has no original cap support');
    const y=peer.point.y;
    add('stone',profile(.94,.15,1.01,.065),u,y+.069,-.505,baseTint);
    for(const side2 of [-1,1])for(const z of [-.33,.33]){
     add('timber',new T.BoxGeometry(.09,1.03,.09),u+side2*.33,y+.635,z,darker);
    }
    add('timber',profile(.53,.66,.54,.045),u,y+.572,-.27,c('#88714e'));
    for(const z of [-.40,.40])add('timber',new T.BoxGeometry(.95,.124,.132),u,y+1.22,z,c('#504b41'));
    add('stone',profile(1.10,.17,1.13,.06),u,y+1.365,-.565,c('#625f52'));
    records.push({originalMoversTop:peer.point.y,originalMoversMesh:peer.object.name,capU:u});
   }
  }
  gateEvidence.push({gate:e.id,finish:e.style,preservedClearWidth:12,originalFaces:records});
 }
 const group=new T.Group();group.name='Six gate jamb renovations outboard of the protected openings';
 for(const [type,arr] of Object.entries(bins)){
  if(!arr.length)continue;
  const g=mergeGeometries(arr);arr.forEach(x=>x.dispose());
  const item=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide}));
  item.name=type+' gate works';item.receiveShadow=true;item.castShadow=true;group.add(item);
 }
 scene.add(group);
 return {gates:gateEvidence,addedMeshes:group.children.length,addedTriangles:group.children.reduce((n,o)=>n+o.geometry.attributes.position.count/3,0),preservesOriginalColliders:true};
}
