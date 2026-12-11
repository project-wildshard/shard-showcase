import * as T from 'three';
import {drafter,surf,prism} from './rebuilt-block.mjs';
const C=x=>new T.Color(x),V=(...a)=>new T.Vector3(...a);
const R=k=>{const n=Math.sin(k*66.82+13.7)*41636.53;return n-Math.floor(n);};
const tint=(c,k,v=.26)=>c.clone().multiplyScalar(1-v*.52+v*R(k));
const pt=a=>a.map(p=>new T.Vector2(...p));
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];

function hoistDormer(d){
 const t=new T.Matrix4().makeRotationY(Math.PI).setPosition(-115.86,0,7.22);
 const oak=C('#574638'),oldOak=C('#82705a'),infill=C('#a39376'),tile=C('#60564a'),lead=C('#555d56'),dim=C('#35382e');
 const z=(-4.2),lo=7.014,eaves=8.27,peak=9.72,w=1.56;
 const add=(m,g,c,k)=>d.add(m,g,tint(c,k),t,.027,k);
 const B=(m,a,b,c,x,y,z,tone,k)=>add(m,new T.BoxGeometry(a,b,c).translate(x,y,z),tone,k);
 const beam=(a,b,w,h,c)=>d.bar('oak',a,b,w,h,c,t);
 // This front wall terminates behind its gable. A real opening accepts the
 // raised hoist shutter; the old main roof remains below it.
 const shape=new T.Shape(pt([[-w,lo],[w,lo],[w,eaves],[.08,peak-.22],[-w,eaves]]));
 const door=[[-.69,7.48],[.69,7.48],[.69,8.57],[.10,9.001],[-.69,8.51]];
 shape.holes.push(new T.Path(pt(door)));
 add('plaster',new T.ExtrudeGeometry(shape,{depth:.24,bevelEnabled:false}).translate(0,0,-.195),infill,233);
 add('oak',prism(door,-.537,-.485),dim,274);
 for(const s of [-1,1]){
  const x=s*(w-.107);
  beam([x,lo,.066],[x,eaves+.025,.066],.159,.169,oak);
  beam([s*.762,7.39,.116],[s*.762,8.56,.116],.111,.126,oldOak);
  beam([s*.764,8.56,.116],[.088,9.08,.116],.111,.122,oldOak);
  beam([s*1.45,7.49,.122],[s*.77,8.11,.122],.116,.102,oak);
  const flank=[s*w,lo,.036,s*w,eaves,.036,s*w,8.725,z,s*w,7.92,z];
  add('plaster',surf(flank,s>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]),infill,259+s);
  for(let j=1;j<=4;j++){
   const k=j/5,Z=z*k;
   beam([s*w,Math.max(lo,7.00+(7.92-7)*k),Z],[s*w,eaves+.455*k,Z],.097,.123,oak);
  }
 }
 beam([-w,7.34,.084],[w,7.34,.084],.157,.143,oak);
 beam([-.93,7.435,.224],[.91,7.435,.224],.105,.116,oldOak);
 for(let j=0;j<9;j++){
  const x=(j-4)*.143,edge=8.53+.43*(1-Math.abs(x-.10)/.80);
  B('oak',.132,edge-7.51,.067,x,(edge+7.51)*.5,-.400,oldOak,j*67+923);
 }
 B('iron',1.36,.085,.072,0,8.12,-.334,lead,332);
 // Cantilevered lifting cheek under the tiny gable, above standing height.
 beam([.08,8.76,-.59],[.08,8.76,.78],.151,.185,oak);
 beam([.08,8.18,-.02],[.08,8.677,.626],.099,.093,oak);
 add('iron',new T.TorusGeometry(.085,.020,9,16).rotateY(Math.PI/2).translate(.08,8.61,.678),lead,441);
 const Y=(x,z)=>peak-(peak-eaves)*(x/(w+.16))**.92+z*.023;
 for(const s of [-1,1])for(let col=0;col<16;col++){
  const a=.23-col*.303,b=a-.308;
  for(let row=0;row<9;row++){
   const u=row*(w+.185)/9,v=u+.224,k=col*253+row*83+s;
   const n=.021+.017*R(k*131),q=[s*u,Y(u,a)+n,a,s*v,Y(v,a),a,s*u,Y(u,b)+n,b,s*v,Y(v,b),b];
   add('tile',surf(q,s>0?[0,1,2,2,1,3]:[0,2,1,2,3,1]),tile,k);
  }
 }
 for(const s of [-1,1])beam([.05,peak-.09,.235],[s*(w+.16),eaves-.024,.24],.178,.133,oak);
 for(let i=0;i<14;i++){
  const A=.252-i*.314,B=A-.337;
  add('tile',new T.CylinderGeometry(.080,.084,.337,10).rotateX(Math.PI/2).translate(0,Y(0,(A+B)/2)-.019,(A+B)/2),tile,i*73);
 }
 return {lot:5,width:2*w,depth:4.43,ridge:peak,hoistProjection:.83,nativeRoofRetained:true};
}

// A linked lime-and-flint toe seats the pottery/drain side of the dye
// workshop into the public street instead of leaving a sheared corner.
function dyeStoneReturns(d,floorY){
 const stone=C('#8d816c'),trim=C('#a99679'),flint=C('#73766a');
 const profiles=[
  {t:new T.Matrix4().makeTranslation(-105.5,0,31.6),u:[2.22,6.11],h:.780,seed:463},
  {t:new T.Matrix4().makeRotationY(Math.PI/2).setPosition(-99.4,0,25.5),u:[-6.09,-2.88],h:.777,seed:479},
 ];
 const parts=[],samples=[];
 for(const [i,p] of profiles.entries()){
  const [a,b]=p.u;
  const section=(u,v,H)=>{
   const q=V(u,.58,v).applyMatrix4(p.t),y=floorY(q.x,q.z);
   if(y===null||y>.19||y<-.07)throw Error('Dye shop corner does not meet native floor');
   if(H===0)samples.push([q.x,y,q.z]);
   return y;
  };
  for(let j=0;j<3;j++){
   const lo=j*.222,hi=lo+.206;
   for(let x=a+.009,k=0;x<b-.085;k++){
    const k0=p.seed+j*331+k*73,e=Math.min(b-.013,x+.41+.42*R(k0)),q=Math.min(.091,(e-x)*.22);
    const a1=.01+.06*R(k0+7),B=.240-.033*j+.035*R(k0+3),g=section((x+e)*.5,B*.63,lo);
    if(e-x>.075)d.add('limestone',prism([[x+q,g+lo],[e-.053,g+lo+.012],[e,g+lo+.063],[e-.029,g+hi-.011],[x+q,g+hi],[x,g+hi-.063]],-.071,B),tint((i+j+k)%3?stone:flint,k0),p.t,.022,k0);
    x=e+a1;
   }
  }
  const chunk=.435;
  for(let j=0,n=Math.ceil((b-a)/chunk);j<n;j++){
   const x=a+(b-a)*j/n,e=a+(b-a)*(j+1)/n-.014,g=section((x+e)*.5,.18,.62);
   d.add('limestone',prism([[x+.020,g+.648],[e-.02,g+.650],[e,g+p.h-.026],[e-.048,g+p.h],[x+.042,g+p.h],[x,g+p.h-.057]],-.068,.287),tint(trim,p.seed+j*53),p.t,.018,p.seed+j*17);
  }
  parts.push({side:i?'east':'south',width:b-a,height:p.h,maximumProjection:.29});
 }
 // Broad folded fitted limestone corners; thin pavement line only.
 const top=V(-99.205,0,31.801),g=floorY(top.x,top.z);
 if(g===null||g<-.07||g>.16)throw Error('Missing dye join support');
 const pts=[[-99.41,31.43],[-99.103,31.58],[-99.065,31.72],[-99.21,31.87],[-99.41,31.869],[-99.545,31.696]];
 const P=[],I=[];
 for(const y of [g+.007,g+.67,g+.781])for(const [x,z] of pts)P.push(y>g+.70?.77*x+.23*top.x:x,y,y>g+.70?.77*z+.23*top.z:z);
 const n=pts.length;
 for(let j=0;j<n;j++){const k=(j+1)%n;for(const o of [0,n])I.push(o+j,o+k,o+n+j,o+k,o+n+k,o+n+j);}
 for(let j=1;j<n-1;j++)I.push(2*n,2*n+j+1,2*n+j);
 d.add('limestone',surf(P,I),trim,null,.03,713);
 let slabs=0;
 for(const p of profiles)for(let n=0,m=Math.ceil((p.u[1]-p.u[0])/.46);n<m;n++){
  const u=T.MathUtils.lerp(...p.u,n/m),a=u+.024,e=T.MathUtils.lerp(...p.u,(n+1)/m)-.016;
  for(let j=0;j<2;j++){
   const lo=.18+.30*j,hi=lo+.288+.026*Math.sin(n);
   const poly=[[a,lo],[e,lo+.023],[e-.013,hi],[a+.036,hi]].map(([x,z])=>V(x,0,z).applyMatrix4(p.t));
   const heights=poly.map(q=>floorY(q.x,q.z));
   if(heights.some(y=>y===null||y>.14||y<-.07)||Math.max(...heights)-Math.min(...heights)>.067)continue;
   d.add('road',surf(poly.flatMap((q,j)=>[q.x,heights[j]+.035,q.z]),[0,2,1,0,3,2]),tint(flint,n*151+j*337+p.seed),null,.018,p.seed+n*217+j);
   slabs++;
  }
 }
 if(slabs<12)throw Error('Dye corner has insufficient matching ground');
 return {lot:28,parts,slabs,supportedWallSamples:samples,apronLift:.035,nativeCollisionChanged:false};
}

export function rebuildWeighDyeReturns({scene,lots,floorY}){
 const a=lots[4],b=lots[27];
 if(a.x0!==-120||a.z0!==6||a.h!==7||b.x1!==-99||b.z1!==32)throw Error('Historical corner source moved');
 const d=drafter(),g=new T.Group();g.name='Weigh House hoist gable and Cloth Court stone foot';
 const loft=hoistDormer(d),dye=dyeStoneReturns(d,floorY),meshes=d.attach(g);scene.add(g);
 return {loft,dye,triangles:Object.values(meshes).reduce((a,b)=>a+b,0),nativeCollisionChanged:false};
}

const weatherNoise=`
float returnHash(vec2 p) {
  p=fract(p*vec2(.1031,.11369));
  p+=dot(p,p.yx+31.31);
  return fract((p.x+p.y)*p.x);
}
float returnNoise(vec2 p) {
  vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(returnHash(i),returnHash(i+vec2(1.,0.)),u.x),
             mix(returnHash(i+vec2(0.,1.)),returnHash(i+1.),u.x),u.y);
}`;

// Blend the occupied building shoulders into the track rather than
// drawing another grid over the real cobbles. No height changes.
export function seatWeighDyeAprons(scene){
 const m=new Map();let slots=0;
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.material?.isMeshStandardMaterial||o.material.transparent)return;
  const id=[o.name,o.parent?.name??'',o.material.name].join(' ');
  if(!/road|setts|flags|paving|street|cartway|circulation|threshold|cobbles|apron/i.test(id))return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  // Wide scene group names are not enough: remove walls, thresholds with
  // structure above them, and lanes outside the two sections entirely.
  if(b.max.y>.210||b.min.y<-.19)return;
  const intersects=(x0,x1,z0,z1)=>b.min.x<x1&&b.max.x>x0&&b.min.z<z1&&b.max.z>z0;
  if(!intersects(-123.7,-109.6,1.15,8.82)&&!intersects(-104.4,-92.0,28,37.9))return;
  const old=o.material;
  if(!m.has(old)){
   const n=old.clone(),key=old.customProgramCacheKey();
   n.customProgramCacheKey=()=> 'weigh-dye-apron-v1/'+key;
   n.onBeforeCompile=(s,renderer)=>{
    old.onBeforeCompile(s,renderer);
    s.vertexShader='varying vec3 returnPoint;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n returnPoint=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='varying vec3 returnPoint;\n'+weatherNoise+'\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    {
      vec2 p=returnPoint.xz;
      float side=1.-smoothstep(.138,.207,returnPoint.y);
      float weave=returnNoise(p*vec2(.43,.58)),mist=returnNoise(p*1.77);
      float raw=0.44*weave+.41*mist+.15*returnNoise(p*6.4);
      float westWing=smoothstep(-123.7,-120.9,p.x)*(1.-smoothstep(-113.7,-109.6,p.x))*
                     smoothstep(1.15,3.63,p.y)*(1.-smoothstep(6.78,8.82,p.y));
      float clothWing=smoothstep(-104.4,-101.5,p.x)*(1.-smoothstep(-95.4,-92.0,p.x))*
                      smoothstep(28.,30.55,p.y)*(1.-smoothstep(34.4,37.9,p.y));
      float clothLine=(1.-smoothstep(.14,.54,abs(p.y-(33.15+.23*sin(p.x*.48)-.16*weave))))*clothWing;
      float weighLine=(1.-smoothstep(.17,.55,abs(p.y-(5.13+.16*sin(p.x*.61)+.35*weave))))*westWing;
      float silt=smoothstep(.32,.75,raw)*(.36+.46*weave);
      vec3 a=diffuseColor.rgb;
      a=mix(a,a*mix(vec3(.80,.76,.66),vec3(1.04,.975,.82),raw),westWing*(.26+.53*silt)*side);
      a=mix(a,a*mix(vec3(.72,.79,.77),vec3(.99,.975,.89),raw),clothWing*(.34+.53*silt)*side);
      diffuseColor.rgb=mix(a,a*vec3(.69,.74,.66),side*(weighLine*.71+clothLine*.75));
      roughnessFactor-=side*(.136*clothLine+.067*weighLine);
    }`);
   };
   m.set(old,n);
  }
  o.material=m.get(old);slots++;
 });
 if(slots<3)throw Error('Cannot find worn stone apron surfaces');
 return {slots,locationCount:2,nativeGeometryChanged:false};
}
