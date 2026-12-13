import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const R=i=>{const t=Math.sin(i*81.217+.46)*48597.17;return t-Math.floor(t);};
const C=x=>new T.Color(x), V=(...x)=>new T.Vector3(...x);

export const yardEavePlans=[
 {lot:26,side:-1,label:'Cooper’s paired eaves',seed:61,shade:'#645b4c',roof:'#575d54',runs:[
  {a:-29.01,b:-20.44,wall:4.11,depth:1.19,drop:.62,rises:.13,seats:[-28.43,-26.09,-23.1,-21.02]},
  {a:-19.51,b:-12.43,wall:4.29,depth:1.11,drop:.69,rises:.10,seats:[-18.96,-16.63,-14.5,-13.03]}
 ]},
 {lot:42,side:1,label:'South weighhouse copper walk',seed:297,shade:'#615346',roof:'#577068',runs:[
  {a:-28.90,b:-12.55,wall:4.13,depth:1.24,drop:.64,rises:.09,seats:[-28.27,-26.1,-23.61,-21.19,-18.39,-16.16,-13.23]}
 ]},
];

function closedRoof(d,p,v){
 const {a,b,depth,wall,drop,rises}=v;
 const curtain=x=>Math.max(0,Math.sin(Math.PI*(x-a)/(b-a)))**1.4;
 const Y=(x,f)=>wall-drop*f**.76+rises*curtain(x)*(1-.63*f)-.045*Math.sin(Math.PI*f);
 const timber=C(p.shade),flue=C(p.roof),silver=C(p.lot===26?'#787c6b':'#8c9782');
 const along=(f,k)=>20.39-depth*f+k;
 const z=(f,k=0)=>p.side*along(f,k);
 const beam=(m,h,g,colour)=>d.bar(m,h,g,.116,.129,colour);
 const courseCount=p.lot===26?6:4, step=p.lot===26?.399:.745;
 let tiles=0,keep=[];
 for(let j=0,N=Math.ceil((b-a)/step);j<N;j++){
  const l=a+j*(b-a)/N,r=l+(b-a)/N;
  for(let k=0;k<courseCount;k++){
   const f=k/courseCount,g=(k+1)/courseCount;
   const code=p.seed+j*313+k*27;
   const lead=(p.lot===26?.026:.011)*R(code+1);
   const sweep=(p.lot===26?.012:.008)*(R(code+53)-.5);
   const u=l+.008+lead,v=r-.011;
   const pos=[u,Y(u,f)+.012,z(f),v,Y(v,f)+.016,z(f),u+sweep,Y(u,g)+.016,z(g),v+sweep,Y(v,g)+.015,z(g)];
   const ids=p.side<0?[0,2,1,1,2,3]:[0,1,2,1,3,2];
   const tint=flue.clone().lerp(silver,.08+.25*R(code+78)).multiplyScalar(.76+.36*R(code));
   d.add('tile',surf(pos,ids),tint,null,.019,code);
   tiles++;
   // Continuous backed strips; the underside must not turn into sky.
   const below=[l,Y(l,f)-.059,z(f),r,Y(r,f)-.059,z(f),l,Y(l,g)-.059,z(g),r,Y(r,g)-.059,z(g)];
   d.add('oak',surf(below,ids.slice().reverse()),timber.clone().multiplyScalar(.74+.17*R(code*21)),null,.014,code+14);
   if(p.lot===42&&j%2===0){
    const x=l+.020,y=Y(x,(f+g)*.5)+.017;
    d.bar('iron',[x,Y(x,f)+.018,z(f)],[x,Y(x,g)+.018,z(g)],.018,.029,C('#57695e').multiplyScalar(.83+.23*R(code+78)));
   }
  }
  keep.push(l);
  const lip=z(1);
  beam('oak',[l,Y(l,1)-.061,lip],[r,Y(r,1)-.061,lip],timber.clone().multiplyScalar(.85+.18*R(j*17+p.seed)));
  if(j%2===0){
   const x=(r+l)*.5;
   beam('oak',[x,Y(x,0)-.104,z(0,-.04)],[x,Y(x,1)-.079,z(1,.03)],timber.clone().multiplyScalar(.66+.22*R(j*53+p.seed)));
  }
 }
 for(const x of [a,b]){
  const sign=x===a?-1:1;
  for(let f=0;f<.99;f+=1/8){
   const g=Math.min(f+1/8,1);
   beam('oak',[x+sign*.011,Y(x,f)-.033,z(f)],[x+sign*.011,Y(x,g)-.033,z(g)],timber);
  }
 }
 // Copper gutter is outboard on the south run; paired dark drip
 // ledges cap the shorter shingled roofs on the north side.
 for(let j=0,n=Math.ceil(b-a);j<n;j++){
  const l=a+(j/n)*(b-a),r=a+((j+1)/n)*(b-a);
  d.bar(p.lot===42?'iron':'oak',[l,Y(l,1)-.123,z(1,-.042)],[r,Y(r,1)-.123,z(1,-.042)],.061,.092,
   C(p.lot===42?'#626f5f':'#51493d').multiplyScalar(.85+.19*R(j+p.seed)));
 }
 for(const x of v.seats){
  const lo=Y(x,0)-.96,hi=Y(x,.84)-.09;
  d.box('limestone',.219,.332,.197,x,lo+.041,z(0,.006),C('#8e8673'));
  d.box('oak',.157,.707,.186,x,lo+.364,z(0,-.052),timber);
  // One swept knee per seat, fitted to the same high wall sockets.
  const limb0=[],limb1=[],n=13;
  for(let j=0;j<=n;j++){
   const f=j/n,u=.04+.80*f,y=lo+(hi-lo)*(f**.62),w=.151-(.069*f);
   limb0.push([x-w*.5,y,z(u)]);limb1.push([x+w*.5,y,z(u)]);
  }
  for(let j=0;j<n;j++){
   const a=limb0[j],b=limb1[j],c=limb0[j+1],e=limb1[j+1];
   const q=[...a,...b,...c,...e,...a,...b,...c,...e];
   d.add('oak',surf(q,[0,1,2,1,3,2,4,6,5,5,6,7]),timber.clone().lerp(C('#a08865'),.17+.18*R(x*57+p.seed)),null,.025);
   for(const edge of [[a,c],[b,e]])d.bar('oak',edge[0],edge[1],.050,.058,timber);
  }
  const pin=x*14+p.seed;
  for(const y of [lo+.183,lo+.365]){
   const g=new T.CylinderGeometry(.024,.03,.059,7).rotateX(Math.PI/2).translate(x,y,z(0,-.173));
   d.add('iron',g,C('#56564d').multiplyScalar(.77+.24*R(pin+y)));
  }
 }
 return {tiles,ribs:keep.length,supports:v.seats.length};
}

export function fitEastYardEaves({scene,base,floorY}){
 const d=drafter(),records=[],ray=new T.Raycaster(),donors=new Map();
 base.traverse(o=>{
  if(!o.isMesh)return;
  const m=/^LOT_(26|42)_house$/.exec(o.name);
  if(m)donors.set(Number(m[1]),o);
 });
 for(const p of yardEavePlans){
  const donor=donors.get(p.lot);
  if(!donor)throw Error('East eaves detached from original lot '+p.lot);
  for(const v of p.runs){
   const sockets=[];
   for(const x of v.seats)for(const y of [v.wall-.91,v.wall-.35,v.wall-.105]){
    ray.set(V(x,y,p.side*18.61),V(0,0,p.side));ray.far=2.12;
    const h=ray.intersectObject(donor,false)[0];
    if(!h||Math.abs(h.point.z-p.side*20.40)>.008)throw Error('East eave socket moved '+[p.lot,x,y,h?.point.z]);
    sockets.push([x,y,h.point.z]);
   }
   const pave=[];
   for(let i=0;i<=17;i++)for(const z of [19.13,19.42,19.82]){
    const x=v.a+(v.b-v.a)*(i/17),y=floorY(x,z*p.side);
    if(y===null||y<-.08||y>.22)throw Error('East sidewalk support missing '+[p.lot,x,y,z]);
    pave.push([x,y,z*p.side]);
   }
   records.push({lot:p.lot,label:p.label,sourceMesh:donor.name,run:[v.a,v.b],sockets,pave,...closedRoof(d,p,v)});
  }
 }
 const root=new T.Group();root.name='East shoulder shaded yard eaves';
 const batches=d.attach(root);scene.add(root);
 let min=Infinity, edge=Infinity;
 for(const m of root.children){
  m.geometry.computeBoundingBox();
  const b=m.geometry.boundingBox;
  min=Math.min(min,b.min.y);
  for(let i=0,a=m.geometry.getAttribute('position');i<a.count;i++)edge=Math.min(edge,Math.abs(a.getZ(i)));
 }
 if(!Number.isFinite(min)||!Number.isFinite(edge)||min<2.94||edge<19.05)throw Error('East eave protection envelope crossed '+[min,edge]);
 return {records,batches,minimumNewY:min,minimumZOffset:edge,originalStreetUnchanged:true,nativeCollisionChanged:false};
}
