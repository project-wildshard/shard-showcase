import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Convert two blank returns into sheltered gate-edge service fronts. No
// spans across the gate, usable doors, collision edits or unsupported stairs.
export function fitMoversPorches({scene,base,floorY}){
 const cast=new T.Raycaster(),solids=[],receipts=[],batches={stone:[],oak:[],canvas:[],iron:[]};
 base.traverse(o=>{if(o.isMesh)solids.push(o);});
 const N=k=>{const a=Math.sin(k*115.71+.417)*18561.51;return a-Math.floor(a);};

 const names=['ash','copper'];
 for(const [i,side] of [-1,1].entries()){
  const dir=new T.Vector3(side,0,0),walls=[];
  for(let j=0;j<4;j++)for(const y of [.60,2.90]){
   const z=-54.10-j*1.24,from=new T.Vector3(-95,y,z);
   cast.set(from,dir);cast.far=8.2;const hit=cast.intersectObjects(solids,false)[0];
   if(!hit||hit.distance<4.25)throw Error('Missing continuous gate return at '+i+' '+z+' '+JSON.stringify(hit?.point));
   walls.push({x:hit.point.x,z,y,node:hit.object.name});
  }
  if(Math.max(...walls.map(p=>p.x))-Math.min(...walls.map(p=>p.x))>.10)throw Error('Movers return is not flat');
  const x=walls[1].x;
  const state={wing:names[i],wallProbes:walls,floorProbes:[],minimumLaneOffset:100};
  const centreZ=-56.00,w=4.55,depth=Math.min(.26,Math.abs(x+95)-4.13),overhang=.64;
  if(depth<.24)throw Error('No safe gate side depth');
  const rot=new T.Matrix4().makeRotationY(side>0?-Math.PI/2:Math.PI/2).setPosition(x,0,centreZ);
  const P=(a,b,z)=>new T.Vector3(a,b,z).applyMatrix4(rot);
  for(const a of [-2.13,-1.43,0,1.43,2.13])for(const d of [.13,depth-.025]){
   const p=P(a,0,d),y=floorY(p.x,p.z);if(y===null||y<-.18||y>.25)throw Error('No original ground for Movers return');
   state.floorProbes.push([p.x,y,p.z]);
  }
  const floor=Math.max(...state.floorProbes.map(x=>x[1]));
  const oak=i===0?'#645344':'#66604b',linen=i===0?'#856350':'#657263',metal='#52463e',stone='#a5987c';
  const bound=new T.Box3();let q=0;
  const put=(k,g,u,y,d,c)=>{
   g.translate(u,floor+y,d).applyMatrix4(rot);g.computeBoundingBox();bound.union(g.boundingBox);
   const edge=Math.min(Math.abs(g.boundingBox.min.x+95),Math.abs(g.boundingBox.max.x+95));
   const ceiling=g.boundingBox.min.y; if(edge<4.10&&(ceiling<2.79||edge<3.70))throw Error('Movers return outside protected lower pass-through '+edge+' '+ceiling);
   if(ceiling<2.79)state.minimumLaneOffset=Math.min(state.minimumLaneOffset,edge);
   const h=g.index?g.toNonIndexed():g;if(h!==g)g.dispose();
   if(!h.getAttribute('uv'))h.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(h.getAttribute('position').count*2),2));
   const tone=new T.Color(c).multiplyScalar(.84+.24*N(i*314+q++*7.1)),data=new Float32Array(h.attributes.position.count*3);
   for(let j=0;j<data.length;j+=3){data[j]=tone.r;data[j+1]=tone.g;data[j+2]=tone.b;}
   h.setAttribute('color',new T.Float32BufferAttribute(data,3));batches[k].push(h);
  };
  const box=(k,w,h,d,u,y,v,c)=>put(k,new T.BoxGeometry(w,h,d),u,y,v,c);
  for(let j=0;j<11;j++){
   const a=(j-5)*.405;
   box('stone',.397,.20,depth*.82,a,.088,depth*.39,stone);
   box('stone',.397,.181,depth*.84,a,.283,depth*.40,stone);
  }
  for(const a of [-2.09,-.68,.70,2.09]){
   box('stone',.225,.235,depth*.76,a,.491,depth*.44,stone);
   box('oak',.127,2.32,.128,a,1.70,depth-.094,oak);
   box('oak',.205,.121,.161,a,2.81,depth-.094,oak);
  }
  for(let j=0;j<27;j++){
   const a=(j-13)*.155;
   box('oak',.149,.757,.092,a,1.07,.04,oak);
  }
  box('oak',w-.19,.11,.17,0,1.479,.077,oak);
  box('oak',w+.11,.133,.126,0,2.945,overhang-.085,oak);
  const segments=44,ps=[],tri=[];
  for(let j=0;j<=segments;j++){
   const x=(j/segments-.5)*w,sag=.039*Math.pow(Math.sin(j*Math.PI/14.667),2);
   ps.push(x,3.38,0,x,3.02-sag,overhang-.018,x,2.868-sag,overhang-.008);
   if(j<segments){const b=j*3;tri.push(b,b+1,b+3,b+1,b+4,b+3,b+1,b+2,b+4,b+2,b+5,b+4);}
  }
  const cloth=new T.BufferGeometry();
  cloth.setAttribute('position',new T.Float32BufferAttribute(ps,3));cloth.setIndex(tri);cloth.computeVertexNormals();
  put('canvas',cloth,0,0,0,linen);
  for(const a of [-1.48,1.48]){
   box('iron',.063,.47,.073,a,1.843,.10,metal);
   box('iron',.338,.095,.068,a,1.92,.106,metal);
  }
  state.openAirBelow=2.79;
  state.bounds=[bound.min.toArray(),bound.max.toArray()];receipts.push(state);
 }
 const group=new T.Group();group.name='Movers Gate sheltered service edges';
 for(const [k,b] of Object.entries(batches)){
  const g=mergeGeometries(b);b.forEach(o=>o.dispose());const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.89,metalness:k==='iron'?.15:0,side:k==='canvas'?T.DoubleSide:T.FrontSide}));
  m.castShadow=true;m.receiveShadow=true;m.name='Movers Gate '+k;group.add(m);
 }
 scene.add(group);
 return {wings:receipts,geometryAuthored:true,collidersChanged:false,addedDraws:group.children.length,addedTriangles:group.children.reduce((a,b)=>a+b.geometry.attributes.position.count/3,0)};
}
