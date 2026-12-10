import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const C=c=>new T.Color(c),V=(...x)=>new T.Vector3(...x);
const R=k=>{const y=Math.sin(k*63.951+.79)*47231.73;return y-Math.floor(y);};
const shade=(tone,k,v=.27)=>tone.clone().multiplyScalar(1+v*(R(k)-.5));
const plans=[
 // Existing west orchard pockets, outside the measured Park travel line.
 {district:'Park',name:'orchard return',axis:-95,keep:5.90,x:-104.85,z:79.18,rx:3.16,rz:4.12,angle:.13,seed:187,style:'stone',peak:.35},
 {district:'Park',name:'windbreak edge',axis:-95,keep:5.90,x:-105.29,z:85.86,rx:3.46,rz:2.92,angle:-.16,seed:553,style:'stone',peak:.43},
 // Range's transverse stone crossing is z=77.4–82.55. Both pieces
 // stop short of it. The inner edge never narrows the surveyed approach.
 {district:'Range',name:'east approach scrub bank',axis:-36,keep:6.20,x:-26.01,z:73.24,rx:2.29,rz:3.72,angle:.09,seed:604,style:'bank',peak:.44},
 {district:'Range',name:'first court scrub bank',axis:-36,keep:6.20,x:-26.26,z:85.95,rx:2.36,rz:2.68,angle:-.19,seed:803,style:'bank',peak:.39},
];

const lean=[C('#59663e'),C('#687747'),C('#848754'),C('#918756'),C('#6c7755')];
const settle=(p,x,z)=>p.district==='Park' || z<=77.40||z>=82.55;
function sideSafe(p,x,z){return Math.abs(x-p.axis)>=p.keep && settle(p,x,z);}
function locus(p,a,r){
 const u=p.rx*Math.cos(a)*r,v=p.rz*Math.sin(a)*r,c=Math.cos(p.angle),s=Math.sin(p.angle);
 return [p.x+u*c-v*s,p.z+u*s+v*c];
}
function profile(p,r,a){
 return p.peak*Math.pow(Math.max(0,1-Math.pow(r,.88)),p.style==='stone'?.55:.74)*
  (.86+Math.min(1,r*2.54)*(.13*Math.sin(a*2+p.seed)+.078*Math.sin(a*5-p.seed)));
}
function outerRadius(p,a){return .965+.036*Math.sin(a*3+p.seed)+.030*Math.cos(5*a+p.seed*.72);}

function grow(d,root,p,floorY){
 const n=54,rings=9,pts=[],colors=[],idx=[],samples=new Map(),startProbes=[];
 let unsupported=0,minClear=100,maxLift=0;
 const native=(x,z)=>{
  const k=x.toFixed(4)+','+z.toFixed(4);
  if(!samples.has(k)){
   const g=sideSafe(p,x,z)?floorY(x,z):null;
   samples.set(k,g!==null&&g>-.095&&g<.132?g:null);
  }
  return samples.get(k);
 };
 const at=(a,r,offset=0)=>{
  const [x,z]=locus(p,a,r*outerRadius(p,a)),y=native(x,z);
  if(y===null)return null;
  minClear=Math.min(minClear,Math.abs(x-p.axis));
  const rise=profile(p,r,a)+offset;
  maxLift=Math.max(maxLift,rise);
  return V(x,y+rise,z);
 };
 const soil=C(p.style==='stone'?'#74684c':'#75694d'),shadeSoil=C(p.style==='stone'?'#54503b':'#62593f');
 for(let j=0;j<=rings;j++){
  for(let i=0;i<n;i++){
   const a=i*2*Math.PI/n,r=.001+(j/rings)*.999;
   const v=at(a,r,.011);
   if(!v){pts.push(null);colors.push(null);unsupported++;continue;}
   const seed=p.seed+i*53+j*881;
   const tint=soil.clone().lerp(shadeSoil,.12+.59*R(seed)).multiplyScalar(.88+.24*R(seed+9));
   if(j===rings)tint.lerp(C('#6e7150'),.45);
   pts.push(v);colors.push(tint);
   if(j===rings&&i%6===0)startProbes.push([v.x,native(v.x,v.z),v.z]);
   if(j===0)continue;
  }
 }
 for(let j=1;j<=rings;j++)for(let i=0;i<n;i++){
  const a=(j-1)*n+i,b=(j-1)*n+(i+1)%n,c=j*n+i,e=j*n+(i+1)%n;
  for(const q of [[a,b,e],[a,e,c]])if(q.every(k=>pts[k]))idx.push(...q);
 }
 const pos=[],clr=[];
 for(const k of idx){pos.push(...pts[k].toArray());clr.push(...colors[k].toArray());}
 const earthGeo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3))
  .setAttribute('color',new T.Float32BufferAttribute(clr,3));
 earthGeo.computeVertexNormals();
 const earth=new T.Mesh(earthGeo,new T.MeshStandardMaterial({vertexColors:true,roughness:.98,side:T.DoubleSide}));
 earth.receiveShadow=true;earth.name=p.name+' shaped earthen bank';root.add(earth);
 let stones=0;const stone=C(p.district==='Park'?'#96917b':'#8b866e');
 const rubble=(x,y,z,rx,rz,h,a,k)=>{
  const g=new T.IcosahedronGeometry(1,1);
  const v=g.attributes.position;
  for(let i=0;i<v.count;i++){
   const px=v.getX(i),py=v.getY(i),pz=v.getZ(i),q=px*119+py*797+pz*487+k;
   v.setXYZ(i,px*rx*(.81+.27*R(q)),Math.max(py,-.39)*h*(.78+.25*R(q+17)),pz*rz*(.81+.27*R(q+33)));
  }
  g.rotateY(a).translate(x,y,z);g.computeVertexNormals();
  d.add('limestone',g,shade(stone,k,.34),null,.013);
 };
 const edgeCount=p.style==='stone'?50:30;
 for(let i=0;i<edgeCount;i++){
  const a=i*2*Math.PI/edgeCount,k=p.seed+i*97;
  if(p.style==='bank'&&Math.sin(a+.8)<-.11)continue;
  const f=.88+.051*R(k),v=at(a,f,.007);
  if(!v)continue;
  const base=native(v.x,v.z);
  if(base===null||!sideSafe(p,v.x-.28,v.z)||!sideSafe(p,v.x+.28,v.z))continue;
  if(p.style==='stone'){
   const after=at(a+.095,f);
   if(!after)continue;
   const w=.19+.10*R(k+33),kz=.14+.10*R(k+33),h=.085+.058*R(k+17);
   rubble(v.x,base+.042,v.z,w,kz,h,-a,k);
   if(i%7!==0)rubble(v.x,base+.115,v.z,w*.89,kz*.94,h*.79,-a+.21,k+104);
  }else{
   const w=.27+.28*R(k+66),q=.21+.23*R(k+23),h=.11+.19*R(k+39);
   rubble(v.x,v.y-.036,v.z,w,q,h,a+.46,k);
  }
  stones++;
 }
 const bladePos=[],bladeClr=[];
 const emit=(t,...p)=>{for(const q of p){bladePos.push(...q.toArray());bladeClr.push(...t.toArray());}};
 let stands=0,maximumPlant=.0;
 for(let i=0;i<(p.style==='stone'?280:291);i++){
  const k=p.seed*119+i*711,a=i*2.399963+.19*R(k),r=.92*Math.sqrt(R(k+8));
  // Group the spears to make intentional drifts instead of a scattered halftone.
  if(Math.sin(a*3+p.seed)*.27+R(k+17)<.36)continue;
  const v=at(a,r,.008);
  if(!v||!sideSafe(p,v.x-.46,v.z-.37)||!sideSafe(p,v.x+.46,v.z+.37))continue;
  const height=(p.style==='stone'?.18:.37)+(p.style==='stone'?.27:.63)*R(k+1);
  maximumPlant=Math.max(maximumPlant,height);
  for(let j=0;j<(p.style==='stone'?7:9);j++){
   const q=k+j*193,tilt=j*2.3999+.83*R(q),spread=.09+.15*R(q+1);
   const sh=height*(.52+.47*R(q+17)),f=V(Math.cos(tilt),0,Math.sin(tilt)),w=V(-f.z,0,f.x);
   const p0=v.clone().addScaledVector(f,.075*R(q+3));
   const p1=p0.clone().addScaledVector(f,spread*.63).add(V(0,sh*.55,0));
   const p2=p0.clone().addScaledVector(f,spread*1.47).add(V(0,sh,0));
   const width=(p.style==='stone'?.021:.026)+.014*R(q+33);
   const tint=shade(lean[Math.floor(lean.length*R(q+57))],q);
   const a0=p0.clone().addScaledVector(w,-width),b0=p0.clone().addScaledVector(w,width);
   const a1=p1.clone().addScaledVector(w,-width*.61),b1=p1.clone().addScaledVector(w,width*.61);
   emit(tint,a0,b0,a1,a1,b0,b1);emit(tint.clone().multiplyScalar(1.11),a1,b1,p2);
  }
  stands++;
 }
 if(stones<13||stands<98||unsupported>56||startProbes.length<7||minClear<p.keep||maxLift>.51)
  throw Error('Weak approach bed support: '+[p.name,stones,stands,unsupported,startProbes.length,minClear,maxLift]);
 const planted=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(bladePos,3))
  .setAttribute('color',new T.Float32BufferAttribute(bladeClr,3));
 planted.computeVertexNormals();
 const mesh=new T.Mesh(planted,new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide}));
 mesh.receiveShadow=true;mesh.name=p.name+' grouped foliage';root.add(mesh);
 return {district:p.district,name:p.name,extent:[2*p.rx,2*p.rz],stones,stands,soilTriangles:idx.length/3,maximumPlant,
  minimumRootToRoad:minClear,maxSoilLift:maxLift,protectedHalfWidth:p.keep,sourceEdgeChecks:startProbes,unsupportedSamplesExcluded:unsupported};
}

export function shapePlantedApproaches({scene,floorY}){
 const d=drafter(),root=new T.Group();
 root.name='Park orchard terraces and Range low scrub banks';
 const beds=plans.map(p=>grow(d,root,p,floorY)),stoneTriangles=d.attach(root);
 scene.add(root);
 return {beds,stoneTriangles,sameRoute:true,noSourceFloorChange:true,noSourceCollisionChange:true,staged:true};
}
