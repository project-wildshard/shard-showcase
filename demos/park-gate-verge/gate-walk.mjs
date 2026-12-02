import * as T from 'three';
import {batch,box,mat,rod,seed} from './kit.mjs';

// From the town-plan Park Gate to the retained Juniper Verge pavement.
// Map [X,Z] becomes [Z−143,−X−112] locally.
export const basis=Object.freeze({mapGate:[-95,60],localGate:[-83,-17],mapOutsideGoal:[-95,63],gateJambSpan:12});
const knots=[[-89,-17],[-83,-17],[-73,-17],[-63,-20],[-52,-25],[-38,-30],[-24,-38],[-10,-42],[2,-41],[10.3,-38],[8.5,-29.35],[6.8,-21.17]];
const curve=new T.CatmullRomCurve3(knots.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');
curve.arcLengthDivisions=1200;
export const length=curve.getLength();
export const at=t=>curve.getPointAt(T.MathUtils.clamp(t,0,1));
export const tangent=t=>curve.getTangentAt(T.MathUtils.clamp(t,0,1));
const roadH=.035,light=mat('#a18e70'),lime=mat('#c2a986'),olive=mat('#595c42'),moss=mat('#6c794e');
const brass=mat('#9d704a',.58,.47),iron=mat('#343c37',.80,.35),oak=mat('#805331'),end=mat('#552f24');
export function juniperBench(){
 const g=new T.Group();g.name='WSC-PROP-098 Juniper rest bench';
 for(const x of [-.83,.83]){
  box(g,light,x,.133,0,.235,.266,.52);
  box(g,iron,x,.311,.015,.106,.29,.512);
  rod(g,iron,[x,.167,.20],[x,.469,-.14],.031,.029,8);
  rod(g,iron,[x,.34,-.208],[x,1.038,-.34],.037,.029,8);
  box(g,brass,x,.931,-.313,.095,.046,.074);
 }
 for(let j=0;j<4;j++)box(g,j===3?end:oak,0,.476,-.204+j*.133,2.21,.081,.114);
 for(let j=0;j<3;j++){
  const slat=box(g,j===0?end:oak,0,.70+j*.145,-.283-j*.031,2.21,.116,.058);
  slat.rotation.x=-.21;
  for(const x of [-.84,.84])rod(g,brass,[x,.70+j*.145,-.252-j*.031],[x,.70+j*.145,-.234-j*.031],.016,.015,8);
 }
 return batch(g);
}
function ribbon(tex){
 const pos=[],uv=[],idx=[],N=290;
 for(let i=0;i<=N;i++){
  const f=i/N,p=at(f),d=tangent(f),wide=3.31+.035*Math.sin(i*.10);
  for(const u of [-1,1]){
   pos.push(p.x-u*d.z*wide,roadH,p.z+u*d.x*wide);
   uv.push(u*.91,i/N*length/3.7);
  }
  if(i){const j=2*i;idx.push(j-2,j,j-1,j-1,j,j+1);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(idx);g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({map:tex,roughness:.96,side:T.DoubleSide}));m.receiveShadow=true;m.name='Continuous access trail';return m;
}
function nameplate(){
 const c=document.createElement('canvas');c.width=640;c.height=180;
 const p=c.getContext('2d');
 p.fillStyle='#29433c';p.fillRect(0,0,640,180);
 p.strokeStyle='#c59a62';p.lineWidth=6;p.strokeRect(13,12,614,156);
 p.fillStyle='#fae0ad';p.textAlign='center';p.font='bold 86px Georgia';p.fillText('PARK GATE',320,109,570);
 p.font='700 23px sans-serif';p.fillText('JUNIPER VERGE',320,142,490);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
 const o=new T.Mesh(new T.PlaneGeometry(4.73,1.33),new T.MeshStandardMaterial({map:t,roughness:.82}));
 o.rotation.y=-Math.PI/2;return o;
}
const shaping=[[-62,2,12,8,2.6],[-56,-45,14,8,3.60],[-36,-55,13,10,2.9],[-29,-10,15,8,3.4],[-11,-61,13,9,3.1]];
function rise(u,v,h,i){
 return h*Math.max(0,1-u*u-v*v)**1.35*(.91+.12*Math.sin(u*9+i)*Math.cos(v*7));
}
export function vergeGround(px,pz){
 return Math.max(-.067,...shaping.map(([x,z,rx,rz,h],i)=>-.066+rise((px-x)/rx,(pz-z)/rz,h,i)));
}
function hill(x,z,rx,rz,height,i){
 const p=[],col=[],ix=[],n=38;c.set('#899755');
 for(let a=0;a<=n;a++)for(let b=0;b<=n;b++){
  const u=2*a/n-1,v=2*b/n-1;
  const y=-.066+rise(u,v,height,i);
  p.push(x+u*rx,y,z+v*rz);
  const shade=.86+seed(i*975+a*16+b)*.135+.09*Math.sin(u*7+v*11+i);
  col.push(c.r*shade,c.g*shade,c.b*shade);
  if(a&&b){const j=a*(n+1)+b;ix.push(j-n-2,j-n-1,j,j-n-2,j,j-1);}
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(ix);geo.computeVertexNormals();
 const o=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.93}));o.receiveShadow=true;return o;
}
const c=new T.Color();
export function buildGateWalk({scene,pathT,green,forest,add,omitScenery=()=>false}){
 const walk=ribbon(pathT);scene.add(walk);
 const details=new T.Group();
 const galleryStone=[light,lime].map(material=>{
  const m=material.clone();m.map=pathT;return m;
 });
 // Historical 12 m mouth with piers offset 6.9 m from its anchor.
 for(const s of [-1,1]){
  const z=-17+s*6.9;
  box(details,light,-83,.194,z,2.4,.38,2.42);
  for(let i=0;i<14;i++){
   const y=.37+i*.468;
   const stone=galleryStone[i%5===0?1:0];
   box(details,stone,-83,y+.222,z,1.79,.456,1.78);
   for(const facing of [-1,1]){
    const seam=z+(i%2?.24:-.19);
    box(details,light,-83+facing*.894,y+.222,seam,.015,.421,.021);
   }
   if(i%3===0)box(details,lime,-83,y+.46,z,1.877,.065,1.87);
  }
  box(details,light,-83,7.02,z,2.05,.34,2.05);
  for(let i=0;i<9;i++){
   const zz=z+s*(2.34+i*2.85);
   box(details,light,-83,2.33,zz,1.20,4.66,2.84);
   box(details,lime,-83,4.62,zz,1.51,.208,2.84);
   if(i%2===0)box(details,lime,-83,5.03,zz,1.50,.62,1.02);
  }
  const x=-78.35,zz=-17+s*3.54;
  box(details,light,x,.06,zz,.44,.12,.45);
  rod(details,iron,[x,.10,zz],[x,2.85,zz],.078,.056,10);
  box(details,iron,x,2.86,zz,.29,.09,.29);
  box(details,new T.MeshStandardMaterial({color:'#ffe0aa',emissive:'#e4a654',emissiveIntensity:.47}),x,3.04,zz,.21,.28,.21);
  box(details,iron,x,3.19,zz,.29,.09,.29);
 }
 box(details,end,-83,6.62,-17,1.75,.75,12.2);
 for(const x of [-83.90,-82.11]){
  box(details,iron,x,6.62,-17,.062,.82,12.24);
  for(const z of [-21.98,-12.02])rod(details,brass,[x-.05,6.63,z],[x+.054,6.63,z],.078,.078,10);
 }
 const sign=nameplate();sign.position.set(-83.964,6.65,-17);scene.add(sign);
 const rear=sign.clone();rear.rotation.y=Math.PI/2;rear.position.x=-82.05;scene.add(rear);
 // Even curb cadence, with fewer stones where the trail merges into the older walk.
 for(let i=0;i<79;i++){
  const t=.005+i*.0101,p=at(t),d=tangent(t);
  for(const s of [-1,1]){
   const o=box(details,i%4===0?olive:lime,p.x-d.z*s*3.29,.036,p.z+d.x*s*3.29,.275,.086,1.25);
   o.rotation.y=Math.atan2(d.x,d.z);
  }
 }
 const groundFixtures=[];
 const rests=[[-46.6,-20.35,2.68],[-17.5,-46.80,.30]];
 for(const [x,z,yaw] of rests){
  const o=juniperBench();o.position.set(x,.007,z);o.rotation.y=yaw;scene.add(o);groundFixtures.push(o);
  const pad=box(details,light,x,-.012,z,3.18,.05,1.94);pad.rotation.y=yaw;
 }
 const pieces=batch(details);scene.add(pieces);groundFixtures.push(pieces);
 const treeRows=[[],[]],flowerRows=[],rockRows=[];
 // Keep all scatters outside the six-metre paved corridor; exact seed in source.
 for(let i=0,accepted=0;accepted<70;i++){
  const t=.072+seed(i*31+771)*.71,p=at(t),d=tangent(t),s=i%2?1:-1;
  const off=s*(5.85+seed(i*98+9)*12.4),x=p.x-d.z*off,z=p.z+d.x*off;
  if(rests.some(([a,b])=>Math.hypot(x-a,z-b)<3.40))continue;
  accepted++;
  treeRows[i%5?1:0].push([x,vergeGround(x,z)+.01,z,seed(i*48)*6.28,.66+seed(i*37+1)*.63]);
 }
 for(let i=0;i<19;i++){
  const t=.18+i*.034,p=at(t),d=tangent(t),s=i%2?1:-1,k=s*(4.33+seed(i*99+76)*1.66);
  const x=p.x-d.z*k,z=p.z+d.x*k;
  if(rests.some(([a,b])=>Math.hypot(x-a,z-b)<1.85))continue;
  flowerRows.push([x,vergeGround(x,z)+.01,z,seed(i*79+2)*6.28,.68+seed(i*41+9)*.62]);
  if(i%3===0)rockRows.push([x+.89,vergeGround(x+.89,z-.44)-.016,z-.44,seed(i*54)*6.28,.53+seed(i*17)*.64]);
 }
 const visible=rows=>rows.filter(([x,y,z])=>!omitScenery(x,z));
 for(const [model,rows] of [[green.broad,treeRows[0]],[green.pine,treeRows[1]],[green.flower,flowerRows],[green.rock,rockRows]]){
  const kept=visible(rows); if(kept.length)forest(model,kept);
 }
 for(const [i,q] of shaping.entries())scene.add(hill(...q,i));
 return {walk,groundFixtures,benchCount:rests.length,treeCount:visible(treeRows[0]).length+visible(treeRows[1]).length,treeRows};
}
