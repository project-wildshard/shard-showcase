import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Known blank street-facing returns. Never invent a door or place
// anything outside the seed-31 lot boundary. Kept below the original
// upper window line and away from the legacy door axes.
const items=[
 [1,'E','oak'],[1,'N','oak'],[2,'E','oak'],[2,'S','oak'],
 [5,'W','store'],[5,'E','store'],[5,'S','store'],
 [8,'W','stone'],[9,'W','stone'],
 [10,'S','domestic'],[11,'S','domestic'],[12,'S','domestic'],
 [28,'N','domestic'],[30,'S','domestic'],[32,'N','domestic'],
];
const xy={N:[0,-1],S:[0,1],W:[-1,0],E:[1,0]};
const color={
 oak:['#715941','#9b8060','#696251','#48463e'],
 store:['#546157','#758373','#8d8a73','#474b41'],
 stone:['#857d6b','#aca18a','#6b675a','#565048'],
 domestic:['#6d6656','#938873','#787767','#4b5346'],
};
function shape(w,h,r){
 const s=new T.Shape();
 const a=w/2,b=h/2;
 [[-a+r,-b],[a-r,-b],[a,-b+r],[a,b-r],[a-r,b],[-a+r,b],[-a,b-r],[-a,-b+r]]
 .forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));
 s.closePath();
 return s;
}
export function dressStreetReturns({scene,base,lots}){
 const original=new Set(),batches={stone:[],timber:[]},stats=[];
 base.traverse(o=>{const m=o.name.match(/LOT[^0-9]*([0-9]+)/i);if(m)original.add(Number(m[1]));});
 for(const [id,side,style] of items){
  const lot=lots[id-1];if(!lot||!original.has(id))throw Error('Missing return lot '+id);
  const [dx,dz]=xy[side];
  const cx=(lot.x0+lot.x1)/2,cz=(lot.z0+lot.z1)/2;
  const width=dx?lot.z1-lot.z0:lot.x1-lot.x0;
  const x=dx?(dx<0?lot.x0+.40:lot.x1-.40):cx;
  const z=dz?(dz<0?lot.z0+.40:lot.z1-.40):cz;
  const mx=new T.Matrix4().makeRotationY(Math.atan2(dx,dz)).setPosition(x,0,z);
  const [wood,tan,limestone,dark]=color[style].map(v=>new T.Color(v));
  const boxAll=new T.Box3();let objects=0;
  const add=(type,w,h,d,u,y,n,c,chamfer=0)=>{
   let g=chamfer?new T.ExtrudeGeometry(shape(w,h,chamfer),{depth:d,bevelEnabled:false}).translate(0,0,-d/2):new T.BoxGeometry(w,h,d);
   if(g.index){const last=g;g=g.toNonIndexed();last.dispose();}
   g.translate(u,y,n).applyMatrix4(mx);
   g.computeBoundingBox();boxAll.union(g.boundingBox);
   const a=new Float32Array(g.attributes.position.count*3);
   for(let i=0;i<a.length;i+=3)a.set(c.toArray(),i);
   g.setAttribute('color',new T.BufferAttribute(a,3));
   batches[type].push(g);objects++;
  };
  if(style==='stone'){
   // Strong horizontal ashlar field, held short of the arch and
   // shutter jambs. Solid side wall, not a new optional route.
   const span=width-1.16,pitch=.84;
   for(let r=0;r<5;r++){
    const y=.49+r*.442;let u=-span/2,j=0;
    while(u<span/2-.02){
     const nxt=Math.min(span/2,u+(j++===0&&r%2?.47:1)*pitch);
     if(nxt-u>.085)add('stone',nxt-u-.031,.417,.085,(u+nxt)/2,y,.055,wood.clone().lerp(tan,.18+.26*(1+Math.sin(id*8.35+r*2.1+j*1.21))/2),.023);
     u=nxt;
    }
   }
   add('stone',span+.20,.22,.16,0,2.70,.077,tan,.026);
   for(const g of [-1,1])add('stone',.37,2.69,.13,g*(span+.07)/2,1.40,.11,limestone,.028);
  }else{
   const panelWidth=style==='domestic'?Math.min(1.74,width*.23):Math.min(3.8,width*.34);
   const h=style==='store'?1.75:1.49;
   const y=style==='domestic'?1.63:1.69;
   if(style!=='domestic'){
    // One shallow solid band behind the service windows reads as a
    // coherent working elevation, instead of window decals on plaster.
    add('stone',width-1.34,1.60,.063,0,.97,.041,limestone.clone().lerp(dark,.21),.045);
    for(const p of [-.429,0,.429])add('timber',.195,2.25,.084,width*p,1.54,.077,wood.clone().lerp(dark,.21),.031);
   }
   for(const side of [-1,1]){
    const u=side*width*.237;
    add('timber',panelWidth+.18,h+.22,.073,u,y,.054,dark,.065);
    if(style==='oak'){
     // Two wide sealed workroom windows under timber caps.
     for(let a=0;a<3;a++)add('timber',panelWidth/3-.038,h-.18,.065,u+(a-1)*panelWidth/3,y,.111,wood.clone().lerp(tan,a*.17),.025);
     add('timber',panelWidth+.37,.17,.12,u,y+h*.54,.140,tan,.039);
    }else{
     for(let a=0;a<5;a++)add('timber',panelWidth-.11,h/5-.028,.055,u,y+(a-2)*h/5,.108,wood.clone().lerp(tan,(a%3)*.16),.024);
     add('timber',panelWidth+.23,.135,.093,u,y+h*.53,.123,tan,.035);
    }
    add('stone',panelWidth+.34,.23,.18,u,y-h*.56,.089,limestone,.037);
    add('timber',.125,h+.08,.112,u-panelWidth*.51,y,.135,tan,.020);
    add('timber',.125,h+.08,.112,u+panelWidth*.51,y,.135,tan,.020);
   }
   if(style!=='domestic')add('timber',width-1.08,.21,.092,0,2.89,.09,wood,.026);
  }
  if(boxAll.min.x<lot.x0-.00001||boxAll.min.z<lot.z0-.00001||boxAll.max.x>lot.x1+.00001||boxAll.max.z>lot.z1+.00001)throw Error('Return package escaped lot '+id+side);
  stats.push({lot:id,side,style,pieces:objects,bounds:[boxAll.min.toArray(),boxAll.max.toArray()]});
 }
 const group=new T.Group();group.name='West Town low wall return structures';
 let triangles=0;
 for(const [kind,g] of Object.entries(batches)){
  const geo=mergeGeometries(g);g.forEach(q=>q.dispose());if(!geo)throw Error('Cannot batch street returns');
  const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:kind==='stone'?.95:.81});
  const mesh=new T.Mesh(geo,mat);mesh.name='Side wall '+kind;mesh.castShadow=true;mesh.receiveShadow=true;
  triangles+=geo.attributes.position.count/3;group.add(mesh);
 }
 scene.add(group);
 return {originalLots:stats,sharedMeshes:2,addedTriangles:triangles,visualOnly:true};
}
