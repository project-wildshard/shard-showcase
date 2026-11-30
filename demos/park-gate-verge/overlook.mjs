import * as T from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {batch,box,mat,rod,seed} from './kit.mjs';

const seam=mat('#243d38',.49,.42), patina=mat('#577c69',.57,.35);
const copper=[mat('#915f43',.49,.49),mat('#735949',.57,.34),mat('#5d6958',.62,.30),mat('#886b50',.60,.32)];
const timber=[mat('#805f44',.8),mat('#957253',.76),mat('#6c4e39',.82)];
const stone=[mat('#9c8e76',.92),mat('#b6a48b',.91),mat('#8e8775',.94),mat('#a8a18b',.92)];
const cap=mat('#ae8853',.48,.63), enamel=mat('#345851',.42,.18), pale=mat('#dec394',.76);

function strip(g,material,points){
 const vs=[],uv=[],ix=[];
 for(let k=0;k<points.length;k++){const [a,b]=points[k];vs.push(...a,...b);uv.push(0,k/(points.length-1),1,k/(points.length-1));if(k)ix.push(2*k-2,2*k-1,2*k,2*k-1,2*k+1,2*k);}
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setIndex(ix);geo.computeVertexNormals();g.add(new T.Mesh(geo,material));
}
function compact(g){
 const out=batch(g);for(const m of out.children){const merged=mergeVertices(m.geometry,1e-5);m.geometry.dispose();m.geometry=merged;}
 return out;
}
const profile=(x,z)=>3.05+.86*(x/3.78)**2+.09*(z/2.85)**2+.13*x/3.78;
export function pavilion(){
 const g=new T.Group();g.name='WSC-MODULE-050 Copperwing overlook canopy';
 const U=3.78,V=2.85,N=20,R=10;
 for(const x of [-2.92,2.92])for(const z of [-2.03,2.03]){
  box(g,stone[1],x,.18,z,.76,.36,.69);
  box(g,seam,x,.40,z,.31,.12,.30);
  rod(g,timber[0],[x,.44,z],[x*.97,profile(x*.97,z)-.19,z],.146,.106,8);
  for(const zf of [-1,1])rod(g,timber[1],[x*.99,2.4,z],[x*.97,profile(x*.97,z+zf*.63)-.17,z+zf*.63],.076,.055,8);
  for(const k of [-1,1])rod(g,cap,[x+k*.20,.30,z+.22],[x+k*.20,.40,z+.22],.025,.019,8);
 }
 function rib(z,lift,r,mat){
  const points=Array.from({length:N+1},(_,i)=>{const x=-U+i*2*U/N;return new T.Vector3(x,profile(x,z)+lift,z)});
  g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),N,r,r>.045?8:5,false),mat));
 }
 for(let j=0;j<R;j++){
  const za=-V+j*2*V/R,zb=-V+(j+1)*2*V/R;
  const skin=[],liner=[];
  for(let i=0;i<=N;i++){
   const x=-U+i*2*U/N;
   skin.push([[x,profile(x,za),za],[x,profile(x,zb),zb]]);
   liner.push([[x,profile(x,zb)-.050,zb],[x,profile(x,za)-.050,za]]);
  }
  rib(za,.014,.022,j%3===0?patina:seam);
  strip(g,copper[j%4],skin);strip(g,timber[j%3],liner);
 }
 for(const z of [-V,-2.03,0,2.03,V]){
  rib(z,-.073,Math.abs(z)===V?.040:.092,Math.abs(z)===V?seam:timber[2]);
 }
 for(const x of [-U,U])rod(g,patina,[x,profile(x,-V)-.013,-V],[x,profile(x,V)-.013,V],.043,.043,8);
 rod(g,patina,[.14,2.98,-V],[.14,2.98,V],.038,.038,8);
 for(const z of [-2.13,2.13])rod(g,patina,[.14,2.98,z],[-2.9,3.0,z],.046,.046,8);
 for(const z of [-1.82,1.82]){
  rod(g,seam,[.14,2.98,z],[.14,2.73,z],.020,.020,8);
  rod(g,cap,[.14,2.73,z],[.14,2.61,z],.12,.18,10);
  rod(g,pale,[.14,2.61,z],[.14,2.60,z],.145,.145,10);
 }
 return compact(g);
}
export function bleacher(){
 const g=new T.Group();g.name='WSC-PROP-099 Dry-set overlook terrace seat';
 for(let row=0;row<3;row++){
  const y=.18+.34*row,x=-row*.9;
  const top=y*2-.34*row;
  box(g,stone[2],x,y-.028,0,.89,2*y-.056,5.73);
  for(let k=0;k<9;k++){
   const z=-2.56+.64*k,w=.615+seed(row*91+k)*.006;
   box(g,stone[(k+row)%4],x,top-.21+.34*row,z,.90,.315,w);
   box(g,stone[(k+row+1)%4],x,top+.34*row-.025,z,.952,.066,w+.010);
  }
  if(row>0)for(const z of [-1.68,0,1.68]){
   for(const xoff of [-.10,.02,.14])box(g,timber[(row+1)%3],x+xoff,top+.34*row+.061,z,.105,.082,1.49);
   for(const zoff of [-.48,.48])box(g,seam,x+.02,top+.34*row+.026,z+zoff,.37,.043,.072);
  }
 }
 // Enamel seat marks face the basin; small enough not to read as signage from the run-up.
 for(const z of [-1.7,0,1.7])box(g,enamel,-.417,.245,z,.015,.094,.19);
 return compact(g);
}

export function distantOak(){
 const g=new T.Group();g.name='Overlook distant oak (scene LOD)';
 const bark=mat('#553e29'),greens=['#424924','#62733b','#77864b','#575f32'].map(x=>mat(x,.96));
 rod(g,bark,[0,0,0],[.23,4.41,-.22],.31,.085,6);
 for(let q=0;q<8;q++){
  const a=q*2.3999632297,r=.72+seed(q+39)*1.73,y=3.45+seed(q+61)*2.42;
  const p=[Math.cos(a)*r,y,Math.sin(a)*r];
  rod(g,bark,[.08,2.49,0],[p[0]*.73,y*.91,p[2]*.73],.092,.028,5);
  const leaf=new T.Mesh(new T.IcosahedronGeometry(1,1),greens[q%4]);
  leaf.position.set(...p);leaf.rotation.set(.13,seed(q+412)*6.28,.14);
  leaf.scale.set(1.18+seed(q+615)*.58,1.09+seed(q+11)*.43,1.11+seed(q+418)*.41);g.add(leaf);
 }
 return compact(g);
}
export function buildOverlook({scene,paving,add}){
 const floor=new T.Group();floor.name='Hover Park west spectator pocket; editorial position';
 const step=mat('#9c9784',.93), route=mat('#c9b59a',.92),dark=mat('#6c6e5e',.92);
 const flora=['#706e45','#555d38','#7c7d50','#838261'].map(c=>mat(c,.98));
 const pavers=[];
 // Apron connects to the old concrete, but stays west of the 11 m outer lane.
 for(let j=0;j<35;j++)for(let k=0;k<(j>10?4:3);k++){
  const x=-15.8-.524*j,z=54.2+(k-1.3)*.728+(j<22?-.085*j: -1.87);
  const o=box(floor,j%8===0?step:route,x,.019,z,.513,.072,.709);
  pavers.push(o);
 }
 for(let i=0;i<18;i++){
  const z=51.0+i*.413,x=-24.41;
  box(floor,step,x,.087,z,.133,.135,.386);
 }
 const deck=box(floor,dark,-28.14,.032,54.59,7.85,.066,7.64);pavers.push(deck);
 for(let j=0;j<13;j++)for(let k=0;k<10;k++){
  const x=-31.8+j*.61,z=51.07+k*.775+(j%2)*.044;
  const o=box(floor,stone[(j+k*13)%4],x,.079,z,.601,.055,.754);
  if(j===12&&k%3===0)box(floor,patina,x-.045,.111,z,.027,.006,.30);
  pavers.push(o);
 }
 const berm=new T.PlaneGeometry(21,16,38,22);berm.rotateX(-Math.PI/2);
 const a=berm.attributes.position;const colors=[];
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),z=a.getZ(i),f=Math.max(0,1-(x/10.4)**2-(z/7.96)**2);
  a.setY(i,-.068+3.00*f**1.58*(.84+.11*Math.cos(x*.53)+.06*Math.cos(z*.83)));
  const c=new T.Color().lerpColors(new T.Color('#545e3b'),new T.Color('#828153'),.48+.27*Math.sin(z*.81+x*.67)+.10*Math.cos(z*.94));colors.push(c.r,c.g,c.b);
 }
 berm.setAttribute('color',new T.Float32BufferAttribute(colors,3));berm.computeVertexNormals();
 const land=new T.Mesh(berm,new T.MeshStandardMaterial({vertexColors:true,roughness:.99}));
 land.position.set(-42,0,53);land.receiveShadow=true;scene.add(land);
 for(let i=0;i<46;i++){
  const x=-32.44-seed(i+11)*2.4,z=46.1+seed(i+63)*14.3,h=.23+seed(i+74)*.68;
  const y=Math.max(0,(1-((x+42)/10.4)**2-((z-53)/7.96)**2))**1.58*2.83;
  for(let b=0;b<3;b++)rod(floor,flora[(i+b)%4],[x,y,z],[x+.18*seed(i*71+b),y+h*(.67+b*.14),z-.21+seed(i+b)*.38],.022,.002,4);
 }
 // Dress foreground grade with seeded tussocks following the existing two berm surfaces.
 const fern=['#35482e','#5f773d','#879153','#616f47'].map(c=>mat(c,.91));
 const stalk=mat('#b6a171',.88),blossom=mat('#c08a70',.84),bud=mat('#dec2a1',.87);
 for(let i=1;i<=215;i++){
  const x=-34+seed(i*61)*16.5,z=43+seed(i*113)*19;
  if(x< -24.2&&z>50.72&&z<58.55&&x> -32.6)continue;
  if(x< -30.3&&x> -34.15&&Math.abs(z-46.5)<3.03)continue;
  if(z>52.64&&z<55.96&&Math.abs(z-(54.2-.085*Math.min(22,(-15.8-x)/.524)))<1.38)continue;
  const f1=1-((x+21)/7)**2-((z-40)/11)**2,f2=1-((x+32)/11)**2-((z-74)/12)**2;
  // Those two hills use half-ellipsoid crowns in scene.mjs.
  const hill=(f,c)=>f>0?Math.sqrt(f)*(.74+.37*Math.sin(c))*2.65+.016:0;
  const y=Math.max(hill(f1,-21),hill(f2,-32),0);
  if(y<.10&&x> -25)continue;
  const H=.25+seed(i*37+9)*.51;
  for(let k=0;k<6;k++){
   const a=k*2.4+seed(i*97)*5.8,h=H*(.59+.39*seed(i*k+66)),w=.042+.020*seed(i+k*29);
   const dx=Math.cos(a),dz=Math.sin(a);
   const root=[x+dx*.1,y-.035,z+dz*.1],mid=[x+dx*h*.20,y+h*.65,z+dz*h*.20],tip=[x+dx*h*.49,y+h,z+dz*h*.49];
   const m=fern[(i+k)%4];m.side=T.DoubleSide;
   strip(floor,m,[[[root[0]+dz*w,root[1],root[2]-dx*w],[root[0]-dz*w,root[1],root[2]+dx*w]],[[mid[0]+dz*w*.6,mid[1],mid[2]-dx*w*.6],[mid[0]-dz*w*.6,mid[1],mid[2]+dx*w*.6]],[tip,tip]]);
  }
  if(i%7===0){
   const end=[x+.14,y+H*1.26,z-.08];
   rod(floor,stalk,[x,y-.02,z],end,.012,.006,4);
   for(let k=0;k<4;k++){
    const a=k*Math.PI*.5;const b=new T.Mesh(new T.IcosahedronGeometry(.048,0),k%3===0?bud:blossom);b.position.set(end[0]+Math.cos(a)*.039,end[1],end[2]+Math.sin(a)*.039);b.scale.set(1,.72,1);floor.add(b);
   }
  }
 }
 const parts=[add(pavilion(),-27.96,.107,54.68),add(bleacher(),-31.20,.01,46.50)];
 // Freeze structural and floor geometry but preserve transforms for offline checks.
 scene.add(batch(floor));scene.updateMatrixWorld(true);floor.updateMatrixWorld(true);
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),o=new T.Vector3();let samples=0,hits=0,clearSamples=0,obstructions=0;
 for(let i=0;i<37;i++)for(let j=-2;j<=2;j++){
  const f=i/36,x=-15.8-f*17.0,z=54.0-.085*Math.min(f*34,22)+j*.23;
  o.set(x,2.4,z);ray.set(o,down);samples++;
  if(ray.intersectObjects([...pavers,...paving],false).length)hits++;
 }
 for(const x of [-11,0,11])for(let j=0;j<31;j++)for(const y of [.35,1.65]){
  o.set(x-1.95,y,1+j*1.45);ray.set(o,new T.Vector3(1,0,0));ray.far=3.90;clearSamples++;
  if(ray.intersectObjects(parts,true).length)obstructions++;
 }
 const arena={samples,hits,clearSamples,obstructions,footprints:parts.map(p=>{const b=new T.Box3().setFromObject(p,true);return [b.min.toArray(),b.max.toArray()]})};
 return arena;
}
