import * as T from 'three';
import {drafter,prism,tag} from './rebuilt-block.mjs';
const C=x=>new T.Color(x), V=p=>new T.Vector2(...p), P=(x,y,z)=>new T.Vector3(x,y,z);
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const R=k=>{const y=Math.sin(77.813*k+.31)*42731.25;return y-Math.floor(y);};
const plane=-31.6,cx=-60.5,W=8.2,h=9;
 const donorMaterial=o=>o.material.name.split(' · ',1)[0];
const xform=()=>new T.Matrix4().makeRotationY(Math.PI).setPosition(cx,0,plane);
function cutFace(meshes){
 const clipped={};let main=0,doors=0;
 for(const o of meshes){
  const m=donorMaterial(o),g=o.geometry,p=g.attributes.position;
  const shell=m==='W0b lime'&&p.count===24;
  if(!o.visible||(!shell&&!/^W0b (wood|trim|stone|glass|roof2)$/.test(m)))continue;
  const keep=[];let removed=0;
  for(let k=0;k<(g.index?.count??p.count);k+=3){
   const ids=[0,1,2].map(j=>g.index?g.index.getX(k+j):k+j);
   const v=ids.map(j=>new T.Vector3().fromBufferAttribute(p,j).applyMatrix4(o.matrixWorld));
   const ys=v.map(t=>t.y),xs=v.map(t=>t.x-cx);
   const n=v.every(t=>t.z<plane+.198);
   const roof=Math.max(...ys)>=8.62;
   const door=n&&Math.max(...xs.map(Math.abs))<=.94&&Math.max(...ys)<2.56;
   if(door&&m==='W0b wood')doors++;
   if(shell?v.every(t=>Math.abs(t.z-plane)<.006):n&&!roof&&!door){removed++;if(shell)main++;}
   else keep.push(...ids);
  }
  if(removed){const g2=g.clone();g2.setIndex(keep);o.geometry=g2;clipped[m]=removed;}
 }
 if(main!==2||doors<6||Object.values(clipped).reduce((a,b)=>a+b)<75)throw Error('North Joiners stock wall layout changed: '+[main,doors,JSON.stringify(clipped)]);
 return {clipped,retainedDoorTriangles:doors,clippedMainTriangles:main};
}
export function buildJoinersNorth(d,t=xform()){
 const clay=C('#a5967c'),stone=C('#8f8b79'),oak=C('#4d473a'),cedar=C('#79614b'),glint=C('#6c776d'),lead=C('#666960');
 const cuts=[rect(-.826,.018,.826,2.225),rect(-2.99,1.31,-1.89,2.385),rect(1.89,1.31,2.99,2.385),rect(-2.66,3.73,2.66,5.79),rect(-2.29,6.73,-.93,7.84),rect(.92,6.73,2.30,7.84)];
 const wall=new T.Shape(rect(-W/2,0,W/2,h).map(V));
 for(const c of cuts)wall.holes.push(new T.Path(c.map(V)));
 d.add('plaster',new T.ExtrudeGeometry(wall,{depth:.37,bevelEnabled:false}).translate(0,0,-.385),clay,t,.018,229);
 const add=(m,p,b,f,c,k)=>d.add(m,prism(p,b,f),c,t,.026,k);
 const box=(m,x,y,z,w,h,p,c)=>d.box(m,w,h,p,x,y,z,c,t);
 const quad=(m,c,col,j)=>{
  for(const order of [[0,1,2,0,2,3],[0,2,1,0,3,2]]){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(c.flat(),3)).setIndex(order);
   g.computeVertexNormals();d.add(m,g,col,t,.012,j);
  }
 };
 // A low stone wall wraps the entire joinery frontage, stopping at the retained door.
 let stones=0;
 for(const side of [-1,1])for(let row=0;row<5;row++){
  const y=row*.212+.018,h=.191;
  for(let x=.951+((row%2)*.046),i=0;x<4.045;i++){
   const k=row*193+side*318+i*31,q=Math.min(4.094,x+.25+.47*R(k));
   if(q-x>.061){
    const [l,r]=[side*x,side*q].sort((a,b)=>a-b);
    add('limestone',[[l+.015,y+.011],[r-.022,y],[r,y+.052],[r-.008,y+h-.018],[l+.016,y+h-.01],[l,y+.055]],-.043,.073+.027*R(k+41),stone.clone().multiplyScalar(.82+.24*R(k+13)),k);stones++;
   }
   x=q+.013;
  }
 }
 for(const x of [-2.44,2.44,-1.61,1.61]){
  const y=Math.abs(x)>2?1.31:6.73,head=Math.abs(x)>2?2.385:7.84,w=Math.abs(x)>2?1.10:1.37;
  add('oak',rect(x-w/2,y,x+w/2,head),-.407,-.345,oak,421+x);
  if(y<2){
   for(let j=0;j<7;j++)box('oak',x+(j-3)*.145,(y+head)/2,-.133,.067,head-y-.057,.078,cedar.clone().multiplyScalar(.78+.21*R(j+x)));
  }else{
   add('glass',rect(x-w/2+.046,y+.033,x+w/2-.046,head-.043),-.32,-.265,glint,431+x);
   box('oak',x,(y+head)/2,-.187,.058,head-y,.092,oak);
  }
  box('limestone',x,y-.042,.042,w+.266,.116,.246,stone);
  box('oak',x,head+.059,.031,w+.245,.134,.183,oak);
 }
 // Inset leaded glass behind canted cheeks, with overlapping lower and upper timber bearings.
 add('oak',cuts[3],-.466,-.425,oak,100);
 const path=[[-2.77,-.011],[-2.12,.173],[2.10,.173],[2.77,-.011]];
 const y0=3.73,y1=5.79;
 for(let j=0;j<3;j++){
  const [x,z]=path[j],[u,v]=path[j+1],k=(a,y,e=0)=>[x+(u-x)*a,y,z+(v-z)*a+e];
  const n=j===1?8:1;
  for(const [a,b] of [[y0-.113,y0+.118],[y1-.163,y1+.121]])quad('oak',[k(0,a),k(1,a),k(1,b),k(0,b)],oak,278+j);
  for(let i=0;i<n;i++){
   const a=(i+.045)/n,b=(i+.951)/n;
   quad('glazedLoft',[k(a,y0+.12,-.135),k(b,y0+.12,-.135),k(b,y1-.16,-.135),k(a,y1-.16,-.135)],glint.clone().multiplyScalar(.68+.24*R(i+11*j)),191+j*25+i);
   d.bar('oak',k(a,y0+.07,-.062),k(a,y1-.114,-.062),.066,.077,oak,t);
  }
  d.bar('oak',k(0,4.73,-.037),k(1,4.73,-.037),.087,.094,oak,t);
  quad('tile',[k(0,y1+.072,.077),k(1,y1+.072,.077),[u,y1+.29,-.186],[x,y1+.29,-.186]],lead,607+j);
 }
 for(const x of [-2.1,-.72,.73,2.10]){
  d.bar('oak',[x,3.35,-.022],[x,3.70,.161],.149,.131,oak,t);
  add('limestone',rect(x-.104,3.25,x+.10,3.41),-.071,.078,stone,675+x);
 }
 // The original plain wood leaf remains; a thin boarded finish follows its exact opening.
 for(let i=0;i<10;i++){
  const x=(i-4.5)*.134,y=.302,cap=2.183-.031*R(i+711);
  add('oak',[[x-.063,y+.005],[x+.063,y],[x+.065,cap-.009],[x-.061,cap]],.222,.252+.005*R(i+715),cedar.clone().lerp(oak,.49).multiplyScalar(.82+.19*R(i+134)),773+i);
 }
 for(const y of [.63,1.79])box('iron',0,y,.267,1.205,.048,.024,lead.clone().multiplyScalar(.76));
 box('iron',-.406,1.177,.268,.061,.113,.026,lead.clone().multiplyScalar(.80));
 for(const x of [-.899,.899])box('oak',x,1.312,.087,.178,2.582,.198,oak);
 box('oak',0,2.32,.069,2.17,.164,.247,oak);
 return {northFacadeWidth:W,apertures:6,glazedJoineryLoftWidth:5.54,foundationStones:stones,
  maxProjection:.281,originalDoorClearance:1.652,originalRoofRetained:true};
}
export function rebuildNorthAlleyJoiners({scene,base,lots,floorY}){
 const owner=lots[23],meshes=[];
 if(owner.x0!==-65||owner.x1!==-56||owner.z0!==-32||owner.h!==h)throw Error('Lot 24 envelope did not match');
 base.traverse(o=>{if(o.isMesh&&tag(o,base)===24)meshes.push(o);});
 const lime=meshes.find(o=>donorMaterial(o)==='W0b lime'&&o.geometry.attributes.position.count===24);
 const checked=[];
 for(const streetX of [-63.5,-61.55,-60.5,-59.43,-57.5]){
  const ray=new T.Raycaster(P(streetX,2.93,-32.35),P(0,0,1),0,1.51);
  const hit=lime&&ray.intersectObject(lime,false)[0],y=floorY(streetX,-32.54);
  if(!hit||Math.abs(hit.point.z-plane)>.001||y===null||y<-.12||y>.22)throw Error('Unsurveyed North Joiners frontage '+JSON.stringify({streetX,y,foundDonor:!!lime,hit:hit?.point.toArray(),donors:meshes.map(o=>[o.name,o.material.name])}));
  checked.push([streetX,y,-32.54]);
 }
 const cut=cutFace(meshes),d=drafter(),authored=buildJoinersNorth(d),g=new T.Group();
 g.name='North Back Alley joinery front with canted working loft';
 const batches=d.attach(g),b=new T.Box3().setFromObject(g,true);
 if(b.min.x<owner.x0||b.max.x>owner.x1||b.min.z<owner.z0||b.max.y>h+.01)throw Error('North Joiners shell leaves parcel');
 scene.add(g);
 return {lot:24,face:'north',checked,cut,authored,batches,nativeCollisionChanged:false,originalDoorAndRoofPreserved:true};
}
