import * as T from 'three';
import {drafter,prism,tag} from './rebuilt-block.mjs';

import {marketArcadeHall} from './market-coach-interfaces.mjs';

const styles=[
 {id:1, label:'Tinker Rook north hoist floor', sign:-1, plane:-19.6, center:-64.5, width:14.2,axis:'z', plaster:'#ae9a7f', stone:'#a89c84', oak:'#625047',
  bays:[[-4.63,3.61,1.18,1.54,.23],[-4.31,6.45,1.07,1.19,.14],
   [.78,4.12,5.20,2.27,.31],[4.83,5.56,1.39,1.87,.24]], gallery:2},
 {id:24, label:'Lot 24 west stone arcade', sign:-1, plane:-64.6, center:-26.5, width:10.2,axis:'x',plaster:'#a29882', stone:'#979481', oak:'#50483d',
  bays:[[-3.17,2.54,1.56,2.64,.40],[-1.09,2.54,1.48,2.64,.40],
   [1.09,2.54,1.48,2.64,.40],[3.17,2.54,1.56,2.64,.40],[-2.57,6.43,.96,1.26,.17],[2.71,6.43,1.01,1.26,.17]], arcade:true},
];
const V=(...p)=>new T.Vector3(...p), C=p=>new T.Color(p), H=9;
const R=i=>{const k=Math.sin(i*61.4+.77)*43541.13;return k-Math.floor(k);};
const boxPoly=(x,y,w,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]];
const arch=(b,grow=0)=>{
 const [x,y,w,h,r]=b,s=y+h-r;
 return [[x-w/2-grow,y],[x+w/2+grow,y],...Array.from({length:13},(_,i)=>{
  const a=i*Math.PI/12;return [x+(w/2+grow)*Math.cos(a),s+(r+grow)*Math.sin(a)];
 })];
};
const p2=p=>p.map(q=>new T.Vector2(...q));
const arr=(g,k)=>{const p=g.attributes.position,i=g.index;return [0,1,2].map(j=>i?i.getX(k+j):k+j).map(j=>V().fromBufferAttribute(p,j));};

function survey({base,lot,floorY,spec}) {
 const {sign:side,plane,center,width,axis}=spec;
 const point=(u,y,d)=>axis==='z'?V(center+u,y,plane+side*d):V(plane+side*d,y,center+u);
 if(lot.kind!==(spec.id===1?'shop':'house')||Math.abs((axis==='z'?lot.z0:lot.x0)+.4-plane)>.001)throw Error('Lot bounds changed '+spec.id);
 const meshes=[];base.traverse(o=>{if(o.isMesh&&tag(o,base)===spec.id)meshes.push(o);});
 const shell=meshes.find(o=>/^W0b lime/i.test(o.material?.name)&&o.geometry.attributes.position.count===24);
 if(!shell)throw Error('Exact shell missing '+spec.id);
 const ray=new T.Raycaster();const supports=[],wallHit=[];
 for(const u of [-.402,-.332,-.231,-.102,0,.101,.203,.311,.402].map(q=>q*width)){
  for(const y of [1.13,2.78,7.94]){
   ray.set(point(u,y,1.61),axis==='z'?V(0,0,-side):V(-side,0,0));ray.far=1.93;
   const hit=ray.intersectObject(shell,false)[0];
   if(!hit||Math.abs(hit.point[axis]-plane)>.012)throw Error('Unmatched shop plane '+[spec.id,u,y]);
   wallHit.push(hit.point.toArray());
  }
  for(const o of [.53,.76,1.00,1.20]){
   const p=point(u,0,o),y=floorY(p.x,p.z);
   if(y===null||y<-.14||y>.20)throw Error('No original walking ground '+[spec.id,u,o,y]);
   supports.push([p.x,y,p.z]);
  }
 }
 return {meshes,shell,supports,wallHit};
}

function removeStockFace({meshes,shell},spec) {
 let face=0,fixtures=0;
 const retained=[];
 for(const o of meshes){
  const g=o.geometry,keep=[],p=g.attributes.position;
  if(o!==shell&&(!o.visible||!/[Ww]0b (stone|trim|glass|wood|roof2)\b/.test(o.material?.name)))continue;
  let cuts=0;
  for(let k=0;k<(g.index?.count??p.count);k+=3){
   const indices=[0,1,2].map(i=>g.index?g.index.getX(k+i):k+i);
   const vs=arr(g,k).map(v=>v.applyMatrix4(o.matrixWorld));
   const ys=vs.map(v=>v.y), vz=vs.map(v=>(v[spec.axis]-spec.plane)*spec.sign);
   const center=vs.reduce((z,v)=>z+v[spec.axis==='z'?'x':'z']/3,0);
   const wall=o===shell&&vz.every(z=>Math.abs(z)<.012);
   const trim=o!==shell&&Math.min(...vz)>-.195&&Math.max(...ys)<8.93&&Math.min(...ys)>2.54&&Math.abs(center-spec.center)<spec.width/2-.074;
   if(wall||trim){cuts++;if(wall)face++;else fixtures++;}
   else keep.push(...indices);
  }
  if(cuts){
   const next=g.clone();next.setIndex(keep);
   o.geometry=next;retained.push({mesh:o.name,removed:cuts,retained:keep.length/3});
  }
 }
 if(face!==2||fixtures<50)throw Error('Unexpected shop triangles '+[spec.id,face,fixtures]);
 return {face,fixtures,retained};
}

function buildElevation(d,spec) {
 const W=spec.width, half=W/2;
 const t=spec.axis==='z'?new T.Matrix4().makeRotationY(Math.PI).setPosition(spec.center,0,spec.plane):new T.Matrix4().makeRotationY(-Math.PI*.5).setPosition(spec.plane,0,spec.center);
 const stone=C(spec.stone), plaster=C(spec.plaster), oak=C(spec.oak), inner=C('#342e28'), glass=C('#3d4642');
 let outerProjection=0, baseStones=0, fittedArches=0;
 const add=(k,poly,z0,z1,tone,spread=.037)=>{
  outerProjection=Math.max(outerProjection,z0,z1);
  d.add(k,prism(poly,z0,z1),tone,t,spread);
 };
 const box=(k,w,h,dep,x,y,z,tone)=>{
  outerProjection=Math.max(outerProjection,z+dep/2);
  d.box(k,w,h,dep,x,y,z,tone,t);
 };
 // The established Rook receiving door projects past this wall plane.
 // Leave it in place and stop the new plinth at its existing jambs.
 // The narrower opposite façade is a window-only wall, not a new entrance.
 const outline=new T.Shape(p2(boxPoly(0,-.044,W,H+.044)));
 const doorRange=spec.id===1?[.21,2.79]:null;
 for(const b of spec.bays)outline.holes.push(new T.Path(p2(arch(b))));
 const wall=new T.ExtrudeGeometry(outline,{depth:.43,bevelEnabled:false}).translate(0,0,-.43);
 d.add('plaster',wall,plaster,t,.018);
 const bays=spec.bays;
 // One continuous stone foundation links the street to the new walls, with
 // shallow shoulders and staggered joints, not separate stacked wall tiles.
 for(let row=0;row<6;row++){
  const y=-.029+row*.333,h=.312;
  for(let x=-half+.013,i=0;x<half-.10;i++){
   const seed=spec.id*714+row*187+i*53,b=Math.min(half-.016,x+.41+.57*R(seed)+(i===0&&row%2?.18:0));
   for(const [lo,hi] of doorRange?[[x,Math.min(b,doorRange[0])],[Math.max(x,doorRange[1]),b]]:[[x,b]]){
    if(hi-lo<.095)continue;
    const c=.026+.016*R(seed+12);
    add('limestone',[[lo+c,y],[hi-c,y+.005],[hi,y+.045],[hi-c,y+h],[lo+c,y+h],[lo,y+h-.043]],
      -.012,.044+.024*R(seed+42),stone.clone().lerp(plaster,.17*R(seed+5)).multiplyScalar(.83+.23*R(seed+7)));
    baseStones++;
   }
   x=b+.019;
  }
 }
 const capSpans=doorRange?[[-half,doorRange[0]],[doorRange[1],half]]:[[-half,half]];
 for(const [a,b] of capSpans)box('limestone',b-a-.024,.14,.16,(a+b)*.5,2.025,.025,stone.clone().multiplyScalar(.86));
 for(const side of [-1,1]){
  for(let i=0;i<15;i++){
   const y=2.18+i*.385,w=i%2?.36:.54,x=side*(half-.010-w*.51);
   box('limestone',w,.372,.147,x,y,.025,stone.clone().multiplyScalar(.86+.15*R(i*31+side)));
  }
 }
 for(const [i,b] of bays.entries()){
  const [x,y,w,h,r]=b,waist=y+h-r;
  add('oak',arch(b),-.421,-.382,inner);
  for(const s of [-1,1]){
   box('limestone',.15,h-r,.323,x+s*(w*.5+.071),y+(h-r)*.5,-.07,stone);
  }
  const steps=spec.arcade&&i<4?13:9;
  for(let j=0;j<steps;j++){
   const a=j*Math.PI/steps+.014, b0=(j+1)*Math.PI/steps-.014,p=(a,r0)=>[x+(w*.5+r0)*Math.cos(a),waist+(r+r0)*Math.sin(a)];
   add('limestone',[p(a,0),p(b0,0),p(b0,.145),p(a,.145)],-.18,.078,
    stone.clone().multiplyScalar(.85+.24*R(spec.id*151+i*31+j*11)));
   fittedArches++;
  }
  box('limestone',w+.33,.112,.33,x,y-.049,-.027,stone);
  if(i===spec.gallery){
   // Timber screen subdivides the broad working floor into irregular bays.
   // No cosmetic glass pane at the wall plane: all sit within the reveal.
   for(const u of [-.40,-.15,.13,.37])box('oak',.074,h-r-.12,.104,x+w*u,y+(h-r)*.5,-.177,oak);
   for(const [v,width] of [[-.266,.249],[.001,.274],[.253,.228]]){
    box('glazedLoft',w*width,h*.53,.029,x+w*v,y+h*.40,-.298,glass);
    box('oak',w*width,.059,.065,x+w*v,y+h*.42,-.237,oak);
   }
   box('oak',w+.38,.139,.55,x,y-.09,.038,oak);
   for(const u of [-.43,-.21,.046,.27,.46]){
    const xx=x+w*u;
    add('oak',[[xx-.10,y-.69],[xx+.105,y-.58],[xx+.084,y-.115],[xx-.10,y-.115]],-.06,.27,oak);
    d.bar('oak',[xx-.076,y-.58,.035],[xx+.071,y-.17,.29],.14,.126,oak,t);
   }
   add('tile',boxPoly(x,y+h+.19,w+.61,.14),-.07,.29,C('#6f5145'));
  }else if(spec.arcade&&i<4){
   for(const s of [-1,1])box('glazedLoft',w*.447,(h-r)*.86,.037,x+s*w*.239,y+(h-r)*.51,-.319,glass.clone().multiplyScalar(.82+.09*i));
   box('oak',.087,h-r,.093,x,y+(h-r)*.51,-.247,oak);
   for(const f of [.37,.66])box('oak',w*.94,.069,.080,x,y+(h-r)*f,-.247,oak);
  }else{
   box('glazedLoft',w*.86,(h-r)*.83,.047,x,y+(h-r)*.53,-.315,glass);
   box('oak',.058,h-r-.12,.051,x,y+(h-r)*.51,-.24,oak);
   box('oak',w*.91,.052,.056,x,y+(h-r)*.49,-.239,oak);
  }
 }
 if(spec.arcade){
  // Tapered buttresses lean back to the shared arcade lintel and die into
  // the footing. They occupy the same offset as existing stone sills.
  for(const [i,x] of [-4.21,-2.13,0,2.13,4.22].entries()){
   const f=.26+(i%2)*.04;
   add('limestone',[[x-f,1.97],[x+f,1.97],[x+.222,5.85],[x-.213,5.85]],-.089,.231,stone.clone().multiplyScalar(.88+.15*R(i*71)));
   box('limestone',f*2+.15,.165,.40,x,2.035,.051,stone);
   box('limestone',.61,.135,.354,x,5.845,.018,stone.clone().multiplyScalar(.93));
  }
  box('limestone',W-.29,.15,.30,0,5.632,.029,stone.clone().multiplyScalar(.91));
 }
 if(outerProjection>.345||baseStones<60)throw Error('Shop elevation geometry exceeded fitted envelope '+[outerProjection,baseStones]);
 return {openings:bays.length,baseStones,fittedArches,outerProjection};
}

export function rebuildMarketServiceElevations({scene,base,lots,floorY,arcadeHall=false}) {
 const root=new T.Group(), d=drafter();root.name='Market outer service elevations, opposite distinct trades';
 const sections=[];
 for(const original of styles){
  const spec=arcadeHall&&original.id===24?{...original,...marketArcadeHall}:original;
  const surveyed=survey({base,lot:lots[spec.id-1],floorY,spec});
  sections.push({id:spec.id,name:spec.label,wall:spec.plane,axis:spec.axis,outward:spec.sign,cut:removeStockFace(surveyed,spec),
   ...buildElevation(d,spec),supports:surveyed.supports,wallHit:surveyed.wallHit});
 }
 const batches=d.attach(root);scene.add(root);
 return {sections,batches,visualOnly:true,nativeGeometryChanged:false,nativeCollisionChanged:false};
}
