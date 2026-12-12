import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const V=(...a)=>new T.Vector3(...a),C=h=>new T.Color(h);
const {lerp:L,smoothstep:S}=T.MathUtils;
const R=k=>{const r=Math.sin(k*82.321+.678)*43617.35;return r-Math.floor(r);};
export const surveyed=[
 {id:'Park west rain garden',side:-1,z:[64.5,82.4],x:[6.88,9.23],rise:.97,seed:93},
 {id:'Park east orchard edge',side:1,z:[66.0,78.5],x:[6.93,8.15],rise:.88,seed:143},
 {id:'Park west outer meadow',side:-1,z:[85.0,105.6],x:[9.95,13.38],rise:1.37,seed:275},
];
const routeName=/road|route|observation_path|station|threshold|footpath|pad/i;
export function plantParkGateBanks({scene,base,floorY}){
 const group=new T.Group();group.name='Park Gate dry-stone rain gardens and outer meadow banks';
 const d=drafter(),guards=[];
 base.updateMatrixWorld(true);
 base.traverse(o=>{if(o.isMesh&&routeName.test(o.name)){
  const b=new T.Box3().setFromObject(o,true);
  if(b.min.y<.45&&b.max.y>=-.07&&b.min.z<=108&&b.max.z>=63)guards.push([o,b]);
 }});
 if(guards.length<4)throw Error('Park road and observation path guards missing');
 const p=V(0,0,0),down=V(0,-1,0),ray=new T.Raycaster();
 let minClear=Infinity,checked=0;
 const source=(x,z)=>{
  if(Math.abs(x+95)<6.50)return null;
  const y=floorY(x,z);
  if(y===null||y<-.062||y>.165)return null;
  for(const [dx,dz] of [[0,0],[-.16,0],[.16,0],[0,-.16],[0,.16]]){
   const a=x+dx,b=z+dz;
   const names=guards.filter(([,box])=>a>=box.min.x&&a<=box.max.x&&b>=box.min.z&&b<=box.max.z).map(([o])=>o);
   if(!names.length)continue;
   ray.set(p.set(a,.64,b),down);ray.far=.70;
   if(ray.intersectObjects(names,false).length)return null;
  }
  checked++;minClear=Math.min(minClear,Math.abs(x+95));
  return y;
 };
 const turf=C('#666947'),grain=C('#817854'),reed=C('#a99b60'),stone=C('#9f937b');
 const finish=(P,Q,name,shadow)=>{
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(Q,3));
  geo.computeVertexNormals();
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide}));
  m.name=name;m.receiveShadow=true;m.castShadow=shadow;group.add(m);
 };
 const result=[];
 for(const q of surveyed){
  const [lo,hi]=q.z,span=hi-lo;
  const section=(z,u)=>{
   const t=(z-lo)/span,fade=S(t,0,.19)*(1-S(t,.75,1));
   const bend=.29*Math.sin(t*6.7+q.seed)+.13*Math.cos(t*16.3);
   const x=-95+q.side*(L(...q.x,t)+bend+u);
   const y=source(x,z);
   return {x,y,z,t,fade};
  };
  const P=[],Q=[],gP=[],gQ=[],supports=[];
  const emit=(buf,colors,verts,col)=>{for(const vert of verts){buf.push(...vert);colors.push(...col.toArray());}};
  let blocks=0,beds=0,tufts=0,skipped=0;
  const height=(s)=>.075+q.rise*s.fade*(.77+.24*Math.sin(s.t*11.3+q.seed)**2);
  // Several staggered rows of irregular shaped stones. The end walls
  // dissolve toward ground rather than capping as a vertical block.
  for(let row=0;row<4;row++){
   for(let z=lo+(row%2)*.31,j=0;z<hi-.13;j++){
    const seed=q.seed+row*919+j*37,end=Math.min(hi,z+.45+.43*R(seed));
    const corners=[section(z+.018,row*.072),section(end-.014,row*.072),section(end-.020,.49-row*.026),section(z+.024,.51-row*.026)];
    const mid=(end+z)*.5,s=section(mid,.3),height0=height(s);
    if(s.y===null||corners.some(c=>c.y===null)||height0<row*.206+.13){z=end;skipped++;continue;}
    const y=(c,i)=>c.y+row*.206-.033+(R(seed+i*71)-.5)*.048;
    const r=Math.min((height0-row*.206),.23+.038*R(seed+917));
    const pos=corners.flatMap((c,i)=>[c.x,y(c,i),c.z]);
    for(const [i,c] of corners.entries()){
     pos.push(c.x+q.side*(i<2?.038:-.052),y(c,i)+r,c.z+(i===0||i===3?.035:-.032));
    }
    const idx=q.side<0?[0,4,1,4,5,1,1,5,2,5,6,2,2,6,3,6,7,3,3,7,0,7,4,0,4,7,5,5,7,6]:[0,1,4,4,1,5,1,2,5,5,2,6,2,3,6,6,3,7,3,0,7,7,0,4,4,5,7,5,6,7];
    d.add('limestone',surf(pos,idx),stone.clone().lerp(grain,.15+.26*R(seed+29)).multiplyScalar(.83+.26*R(seed+19)),null,.025,seed);
    if(j%4===0&&row===0)supports.push([s.x,s.y,s.z]);
    blocks++;z=end;
   }
  }
  // Sloped soil is anchored to the upper face then falls gently through
  // varied sedge patches toward the original meadow. No slab intersects
  // the walking corridor or the protected native paths.
  function bed(z,v){
   const u=.39+v*(q.seed===275?2.39:1.76),s=section(z,u),tail=(1-v)**1.11;
   const rise=Math.max(0,height(s)-.135)*tail*(.92+.15*Math.sin(s.t*20+v*5+q.seed)*S(v,0,.6));
   return {...s,rise};
  }
  const pos=s=>[s.x,s.y+s.rise+.006,s.z];
  const n=45,m=8;
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
   const z0=L(lo,hi,i/n),z1=L(lo,hi,(i+1)/n),a=bed(z0,j/m),b=bed(z1,j/m),c=bed(z1,(j+1)/m),e=bed(z0,(j+1)/m);
   if([a,b,c,e].some(s=>s.y===null))continue;
   const tone=grain.clone().lerp(turf,.31+.44*S(j/m,0,.8)+.14*R(i*333+j*19+q.seed)).multiplyScalar(.88+.24*R(i*31+j*72));
   emit(P,Q,[pos(a),pos(b),pos(c),pos(a),pos(c),pos(e)],tone);beds++;
  }
  for(let j=0;j<210;j++){
   const seed=q.seed+j*195,z=L(lo,hi,.05+.90*R(seed+2)),v=.12+.77*R(seed+8),s=bed(z,v);
   if(s.y===null||R(seed+3)>.66+.23*Math.sin(s.t*28))continue;
   const [x,y]=pos(s);
   // Mixed grass tufts lean in groups. The taller (seed head) stems have
   // narrow tops and do not read as uniformly solid blocks or plates.
   for(let k=0;k<8;k++){
    const kk=seed+k*73,angle=k*2.39996+.35*R(seed),dx=Math.cos(angle),dz=Math.sin(angle);
    const h=.14+.44*R(kk+1),w=.012+.021*R(kk+9),reach=.12+.15*R(kk+31);
    const tip=[x+dx*reach,y+h,z+dz*reach],mid=[x+dx*reach*.56,y+h*.57,z+dz*reach*.56];
    const A=[x-dz*w,y,z+dx*w],B=[x+dz*w,y,z-dx*w];
    const E=[mid[0]-dz*w*.54,mid[1],mid[2]+dx*w*.54],F=[mid[0]+dz*w*.54,mid[1],mid[2]-dx*w*.54];
    const tone=turf.clone().lerp(reed,.43+.44*R(kk+11)).multiplyScalar(.89+.22*R(kk+3));
    emit(gP,gQ,[A,B,E,B,F,E,E,F,tip],tone);
   }
   tufts++;
  }
  if(blocks<35||beds<120||tufts<40)throw Error('Insufficient surveyed ground for '+q.id+' '+[blocks,beds,tufts]);
  finish(P,Q,q.id+' sloping earth',false);
  finish(gP,gQ,q.id+' tussocks',false);
  result.push({id:q.id,blocks,beds,tufts,skipped,supports});
 }
 const batches=d.attach(group);scene.add(group);
 return {minClear,checked,batches,result,guardCount:guards.length,renderOnly:true,collidersChanged:false};
}
