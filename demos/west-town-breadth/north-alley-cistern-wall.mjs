import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';
import {fitThresholdSeams} from './threshold-seams.mjs';
const C=x=>new T.Color(x),V=(...p)=>new T.Vector3(...p);
const p2=p=>p.map(v=>new T.Vector2(...v));
const box=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const rng=k=>{const x=Math.sin(k*53.451+.761)*41951.74;return x-Math.floor(x);};
const plane=-127.3499984741211,center=-34.08,wallLow=-36.3,wallHigh=-31.86;
const W=[-2.22,2.22],H=3.57,front=.121;
const blocks=['#968b72','#a59a82','#8e846d','#a5a088','#958872'].map(C);
const tone=(k,w=1)=>blocks[Math.floor(rng(k+51)*blocks.length)].clone().multiplyScalar((.78+.30*rng(k+263))*w);
const local=()=>new T.Matrix4().makeRotationY(Math.PI/2).setPosition(plane,0,center);

export function buildCisternWall(d,t=local()){
 const stone=C('#978b73'),metal=C('#535a50'),shadow=C('#535c4d'),mortar=C('#746b56');
 const P=(m,p,a,b,c,k)=>d.add(m,prism(p,a,b),c,t,.021,k);
 const B=(m,x,y,z,w,h,l,c)=>d.box(m,w,h,l,x,y,z,c,t);
 const slots=[box(-.655,1.395,.655,2.115),box(-.535,2.906,.535,3.218)];
 const footing=box(-.83,.25,.83,.548);
 const shape=new T.Shape(p2([[-2.22,.038],[2.22,.038],[2.176,H],[-2.176,H]]));
 for(const hole of [...slots,footing])shape.holes.push(new T.Path(p2(hole)));
 d.add('limestone',new T.ExtrudeGeometry(shape,{depth:front-.009,bevelEnabled:false}).translate(0,0,.009),mortar,t,.021,230);
 let courses=0,pierStones=0;
 // Real courses follow the low trapezoidal panels and leave the two inspection slots cut into the face.
 for(let i=0;i<12;i++){
  const y=.051+i*.291,hi=y+.269,extent=2.176+.039*(1-i/12);
  const active=[...slots,footing].filter(p=>y<p[2][1]+.058&&hi>p[0][1]-.04).map(p=>[p[0][0]-.054,p[1][0]+.054]).sort((a,b)=>a[0]-b[0]);
  const merged=[];
  for(const n of active){
   if(merged.length&&n[0]<merged.at(-1)[1])merged.at(-1)[1]=Math.max(n[1],merged.at(-1)[1]);else merged.push(n);
  }
  let k=-extent;const spans=[];
  for(const [a,b] of merged){spans.push([k,a]);k=b;}spans.push([k,extent]);
  for(const [j,[a,b]] of spans.entries()){
   for(let x=a+.015+(i%2===1?.021:0),m=0;x+.077<b;m++){
    const k=i*187+j*19+m*51,u=Math.min(b-.012,x+.230+.50*rng(k+36)),q=Math.min(.023,.20*(u-x));
    if(u-x>.055){
     const c=tone(k,y<1.11?.84:y>2.65?1.02:.94);
     P('limestone',[[x+q,y+.014],[u-q,y],[u,y+.062],[u-.012,hi-.031],[u-.025,hi],[x+q,hi-.004],[x,hi-.071]],.115,.13+.018*rng(k+21),c,k);courses++;
    }
    x=u+.011;
   }
  }
 }
 for(const side of [-1,1]){
  const x=side*1.535;
  // The battered outer piers are continuous behind their offset joints.
  P('limestone',[[x-.32,.07],[x+.32,.07],[x+.215,3.57],[x-.215,3.57]],.11,.157,stone,130+side);
  for(let i=0;i<11;i++){
   const y=.088+i*.317,b=.307-.092*i/10,u=x-b,v=x+b;
   P('limestone',[[u+.016,y+.010],[v-.021,y],[v,y+.039],[v-.017,y+.296],[u+.020,y+.300],[u,y+.238]],.149,.177+.025*(1-i/10),tone(i*315+side*17,.97),390+i+side*16);pierStones++;
  }
 }
 P('limestone',[[-2.25,H-.016],[2.25,H-.016],[2.19,H+.177],[-2.19,H+.177]],.01,.177,stone.clone().multiplyScalar(1.04),102);
 P('limestone',[[-1.88,.053],[1.88,.053],[1.85,.211],[-1.85,.227]],.116,.202,stone.clone().multiplyScalar(.85),153);
 for(const [i,p] of slots.entries()){
  const [a,y]=p[0],[b,h]=p[2];
  P('iron',p,.012,.030,shadow.clone().multiplyScalar(.62),632+i);
  P('limestone',[[a-.17,y-.07],[b+.17,y-.07],[b+.122,y+.033],[a-.122,y+.033]],.042,.172,stone,673+i);
  for(let k=0;k<(i===0?6:4);k++){
   const y0=y+.095+(h-y-.147)*k/(i===0?6:4);
   P('iron',box(a+.033,y0,b-.033,y0+.044),.045,.099,metal.clone().multiplyScalar(.86+.21*rng(i*23+k)),680+k+i*16);
  }
  for(const x of [a-.057,b+.057])B('limestone',x,(y+h)/2,.101,.143,h-y+.088,.143,stone);
 }
 // Low weathered intake is fixed against the wall, not a threshold or a new route.
 P('iron',footing,.011,.034,shadow.clone().multiplyScalar(.72),701);
 for(let i=0;i<7;i++)B('iron',(i-3)*.224,.403,.077,.057,.26,.054,metal);
 P('limestone',[[-.972,.218],[.97,.218],[.872,.30],[-.88,.301]],.109,.192,stone,788);
 return {width:4.44,height:3.747,basePlane:plane,maxProjection:.202,courses,pierStones,slots:3,
  noNewRoute:true,originalWallRetained:true};
}
export function finishNorthAlleyCistern({scene,base,floorY}){
 const walls=[];base.traverse(o=>{if(o.isMesh&&o.name==='ZIP_|_West_curtain_wall001')walls.push(o);});
 if(walls.length!==1)throw Error('Unique original west curtain required');
 const wall=walls[0],checked=[];
 if(!wall.geometry.boundingBox)wall.geometry.computeBoundingBox();
 const b=wall.geometry.boundingBox.clone().applyMatrix4(wall.matrixWorld);
 if(Math.abs(b.max.x-plane)>.001||b.min.z>wallLow||b.max.z<wallHigh||b.max.y<4.99)throw Error('West curtain location changed');
 for(const z of [-35.52,-34.72,-34.08,-33.51,-32.66]){
  const ray=new T.Raycaster(V(-125.9,2.44,z),V(-1,0,0),0,2.6);
  const hit=ray.intersectObject(wall,false)[0],y=floorY(-126.58,z);
  if(!hit||Math.abs(hit.point.x-plane)>.002||y===null||y<-.12||y>.25)throw Error('No original terminal support '+JSON.stringify({z,y,hit:hit?.point.toArray()}));
  checked.push([-126.58,y,z]);
 }
 const d=drafter(),g=new T.Group();g.name='West curtain north alley cistern end panel';
 const proof=buildCisternWall(d),batches=d.attach(g),bounds=new T.Box3().setFromObject(g,true);
 if(bounds.max.x>plane+.205||bounds.min.y<0||bounds.max.y>=4||bounds.min.z<wallLow-.042||bounds.max.z>wallHigh+.042)throw Error('Cistern relief exceeded terminal envelope '+JSON.stringify([bounds.min.toArray(),bounds.max.toArray()]));
 scene.add(g);
 const apron=fitThresholdSeams({scene,floorY},[{id:'North alley curtain approach',axis:'x',length:[-126.82,-123.42],
  first:[-35.73,-32.14],last:[-35.56,-32.42],seed:733,step:.377,line:null,
  base:'#8b8e7d',grout:'#777964',edge:'#8b806a',low:.021,high:.032,min:40,proofStride:2,permittedLift:.038,edgeWiggle:.28}]);
 return {...proof,checked,batches,apron,bounds:[bounds.min.toArray(),bounds.max.toArray()],nativeCollisionChanged:false};
}
