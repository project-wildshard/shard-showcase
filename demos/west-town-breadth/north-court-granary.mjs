import * as T from 'three';
import {drafter,prism,surf,tag} from './rebuilt-block.mjs';

const C=s=>new T.Color(s),P=([x,y])=>new T.Vector2(x,y);
const r=n=>{const x=Math.sin(n*31.872+.83)*19719.22;return x-Math.floor(x);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const arch=({u,w,b,s,k})=>[[u-w,b],[u+w,b],[u+w,s],
 ...Array.from({length:24},(_,i)=>[u+w*Math.cos((i+1)*Math.PI/24),s+k*Math.sin((i+1)*Math.PI/24)])];
const granary={id:20,wall:'#b9ac86',base:'#888575',oak:'#504a38',door:'#616049',trim:'#aba388',sets:[4.42,7.25],bay:3};

function courtWall(d,t,w,h){
 const ash=C('#a39d88'),dry=C('#b1a486'),weather=C('#8a826b'),oak=C('#554934'),louver=C('#73614b'),dark=C('#39362c'),lime=C(granary.wall);
 const lower=[
  {u:-4.58,w:1.24,b:1.02,s:2.29,k:.50,service:true},
  {u:0,w:1.1,b:.041,s:2.0,k:1.10,door:true},
  {u:4.58,w:1.24,b:1.02,s:2.29,k:.50,service:true}];
 const span=3.42,sill=4.42,head=6.57;
 const high=[-4.53,4.51].map(u=>({u,w:.72,b:7.39,s:8.14,k:.30}));
 const box=(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,col,t);
 const cut=(m,q,z0,z1,c,i)=>d.add(m,prism(q,z0,z1),c,t,.015,i);
 const wall=(m,y0,y1,c,openings)=>{
  const model=new T.Shape(rect(-w/2,y0,w/2,y1).map(P));
  for(const k of openings)model.holes.push(new T.Path(k.map(P)));
  d.add(m,new T.ExtrudeGeometry(model,{depth:.46,bevelEnabled:false}).translate(0,0,-.46),c,t,.016);
 };
 wall('limestone',0,3.96,ash,lower.map(arch));
 wall('plaster',3.96,h,lime,[rect(-span,sill,span,head),...high.map(arch)]);
 let coursing=0;
 for(let row=0;row<12;row++){
  const y=.032+row*.32,T0=y+.292;
  for(let u=-w/2+.016,j=0;u<w/2-.14;j++){
   const k=row*611+j*61;
   const v=Math.min(w/2-.013,u+.39+.49*r(k)+(j===0&&row%2?.14:0));
   if(v-u<.12)break;
   if(!lower.some(q=>y<q.s+q.k+.19&&T0>q.b-.11&&v>q.u-q.w-.21&&u<q.u+q.w+.21)){
    const a=.023+.018*r(k+51);
    cut('limestone',[[u+a,y+.003],[v-a,y],[v,y+.09],[v-.015,T0-.015],[u+a,T0],[u,y+.091]],-.021,.023+.034*r(k+72),ash.clone().lerp(weather,.06+.61*r(k+49)).multiplyScalar(.89+.21*r(k+112)),k);
    coursing++;
   }
   u=v+.015;
  }
 }
 for(const [i,q] of [...lower,...high].entries()){
  cut(q.door||q.service?'oak':'glazedLoft',arch(q),-.440,-.390,q.door||q.service?dark:C('#69726a'),i);
  for(const side of [-1,1])for(let j=0;j<6;j++){
   const h0=(q.s-q.b)/6;
   box('limestone',q.u+side*(q.w+.09),q.b+(j+.5)*h0,.005,.189,h0-.014,.23,ash.clone().lerp(dry,.16+.38*r(i*71+j*13+side)));
  }
  for(let j=0;j<17;j++){
   const a=Math.PI*(j+.027)/17,b=Math.PI*(j+.973)/17,v=(t,z)=>[q.u+(q.w+z)*Math.cos(t),q.s+(q.k+.78*z)*Math.sin(t)];
   cut('limestone',[v(a,0),v(b,0),v(b,.19),v(a,.19)],-.117,.074+.025*r(j*61+i*7),ash.clone().lerp(dry,.27+.43*r(i*43+j*79)),j+313*i);
  }
  if(q.service||q.door){
   const n=14;
   for(let j=0;j<n;j++){
    const u=q.w*((j+.5)*2/n-1),H=q.s+q.k*Math.sqrt(1-(u/q.w)**2)-q.b-.045;
    box('oak',q.u+u,q.b+H*.5,-.326,2*q.w/n-.012,H,.056,oak.clone().lerp(louver,.12+.40*r(i*59+j*72)));
   }
   for(const y of [.33,.75])box('iron',q.u,q.b+y*(q.s-q.b),-.289,2*q.w-.112,.067,.045,C('#4b4a40'));
  }else box('oak',q.u,q.b+.53,-.277,.094,.985,.088,oak);
  box('limestone',q.u,q.b-.048,.040,2*q.w+.36,.106,.255,ash.clone().lerp(dry,.42));
 }
 // Broad loading loft uses a deep splayed reveal and a single weathering roof.
 // The three shutter bays have alternating closed and louvred centers.
 cut('oak',rect(-span,sill,span,head),-.461,-.411,dark,432);
 const E=span+.16;
 const deck=(a,c,col)=>d.add(a,surf(c.flat(),[0,2,1,1,2,3,0,1,2,1,3,2]),col,t,.011);
 for(const q of [-1,1]){
  deck('oak',[[q*span,sill,-.39],[q*span,head,-.39],[q*(span-.11),sill,.19],[q*(span-.11),head,.19]],oak);
 }
 box('limestone',0,sill-.136,.046,2*E,.23,.61,dry);
 box('oak',0,head-.041,.040,2*E,.188,.47,oak);
 for(let j=0;j<4;j++){
  const u=(j-1.5)*2*span/3;
  box('oak',u,(sill+head)*.5,.116,.176,head-sill,.28,oak);
  cut('oak',[[u-.12,sill-.73],[u+.14,sill-.60],[u+.17,sill-.20],[u-.18,sill-.20]],-.021,.21,oak,523+j);
 }
 for(const j of [-1,0,1]){
  const u=j*2*span/3,step=2*span/3;
  box('oak',u,sill+.41,-.105,step-.151,.733,.15,oak);
  for(let k=0;k<10;k++){
   const y=sill+.889+k*.107;
   d.add('oak',new T.BoxGeometry(step-.20,.078,.135).rotateX(-.60).translate(u,y,j===0?-.24:-.114),louver.clone().multiplyScalar(.80+.28*r(j*901+k*77)),t,.018,k+571+131*j);
  }
 }
 const wx=E+.12;
 deck('tile',[[-wx,head+.396,-.036],[wx,head+.396,-.036],[-wx,head+.03,.357],[wx,head+.03,.357]],C('#655a4c'));
 for(let j=0;j<29;j++){
  const u=-wx+j*2*wx/29,v=-wx+(j+.969)*2*wx/29;
  deck('tile',[[u,head+.424,-.037],[v,head+.423,-.037],[u,head+.052,.36],[v,head+.051,.36]],C('#69706b').multiplyScalar(.78+.31*r(j*87)));
 }
 box('oak',0,head+.023,.331,2*wx,.098,.09,oak);
 for(const x of [-1,1])for(let j=0;j<22;j++){
  const y=.18+.394*j,a=.23+.17*r(j*71);
  box('limestone',x*(w*.5-a*.52),y,.024,a,.321,.112,ash.clone().lerp(weather,.27+.48*r(j*171+x)));
 }
 box('oak',0,h-.077,-.005,w+.017,.153,.16,oak);
 return {coursing,openings:lower.length+high.length,loftWidth:2*span,closedAccess:true,porchOverhang:.36};
}

export function rebuildNorthCourtGranary({scene,base,lots,floorY,westAlreadyDressed=false}){
 const l=lots[19],cx=(l.x0+l.x1)*.5,w=l.x1-l.x0-.80;
 if(l.kind!=='house'||!l.roof||w!==14.2||l.h!==9)throw Error('North Court granary source footprint changed');
 const donors=[];base.traverse(o=>{if(o.isMesh&&tag(o,base)===20)donors.push(o);});
 const roof=donors.find(o=>/^W0b roof2$/i.test(o.material?.name??''));
 if(donors.length!==6||!roof)throw Error('North Court granary donor set changed '+donors.length);
 const d=drafter(),south=new T.Matrix4().makeTranslation(cx,0,l.z1-.4);
 const arcade=courtWall(d,south,w,l.h);
 const sample=[-5,-2,0,2,5].map(u=>[cx+u,floorY(cx+u,l.z1+.8),l.z1+.8]);
 if(sample.some(([,y])=>y===null||y<-.12||y>.24))throw Error('Granary lost original walking-height approach');
 const building=new T.Group();building.name='North Court: bonded stone granary and timber loading loft';
 const bins=d.attach(building),bound=new T.Box3().setFromObject(building,true);
 if(bound.min.x<l.x0||bound.max.x>l.x1||bound.min.z<l.z0||bound.max.z>l.z1||bound.max.y>l.h+.03)throw Error('Granary escaped reserved envelope: '+JSON.stringify([bound.min.toArray(),bound.max.toArray()]));
 let retainedRoofTriangles=0,retiredSouthernTriangles=0;
 const point=new T.Vector3();
 for(const donor of donors){
  if(!donor.visible)continue; // The west-lane pass already owns the lime shell clone.
  const geo=donor.geometry.clone(),p=geo.getAttribute('position'),idx=geo.getIndex(),faces=[];
  for(let j=0;j<(idx?.count??p.count);j+=3){
   const a=idx?[idx.getX(j),idx.getX(j+1),idx.getX(j+2)]:[j,j+1,j+2];
   const verts=a.map(i=>point.fromBufferAttribute(p,i).applyMatrix4(donor.matrixWorld).toArray());
   const roofPitch=donor===roof&&verts.every(v=>v[1]>=l.h-.12);
   if(roofPitch)retainedRoofTriangles++;
   if(!roofPitch&&verts.every(v=>v[2]>=l.z1-.72)){retiredSouthernTriangles++;continue;}
   faces.push(...a);
  }
  // Leave native data intact. The render copy suppresses only the south
  // curtain and its old window/door trim, not the other visible elevations.
  if(faces.length===(idx?.count??p.count)){geo.dispose();continue;}
  geo.setIndex(faces);const cap=donor.clone(false);cap.geometry=geo;cap.name='North granary retained shell and roof';
  donor.parent.add(cap);donor.visible=false;
 }
 if(retainedRoofTriangles<8||retiredSouthernTriangles<1)throw Error('North granary southern donor surface missing');
 scene.add(building);
 return {lot:20,arcade,groundSamples:sample,bounds:[bound.min.toArray(),bound.max.toArray()],bins,retainedRoofTriangles,retiredSouthernTriangles,westAlreadyDressed,retainedNativeFloor:true,originalColliderUnchanged:true};
}
