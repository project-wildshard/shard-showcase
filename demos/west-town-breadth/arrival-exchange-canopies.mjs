import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const V=(...p)=>new T.Vector3(...p),C=s=>new T.Color(s),lerp=T.MathUtils.lerp;
const noise=i=>{const k=Math.sin(i*77.39+1.72)*49286.726;return k-Math.floor(k);};
const mix=(a,b,k)=>C(a).lerp(C(b),noise(k));
const f=q=>+q.toFixed(4);
const rect=(x,y,u,v)=>[[x,y],[u,y],[u,v],[x,v]];
const shade=['#4e635b','#779486','#5c8275','#9e9272'];
const bright=C('#968769'),dark=C('#4c4236');
const shell=(d,a,b,c,k=0,flip=false)=>d.add('tile',surf(a.flat(),flip?[0,1,2,0,2,3]:[0,2,1,0,3,2]),b,c,.018,k);

function risingRoof({d,t,x0,x1,z0,z1,ridge,eave,colors,seed,rows,bays,westRidge=.54}){
 const y=(x,z)=>{
  const u=(z-z0)/(z1-z0),v=(x-x0)/(x1-x0);
  const q=u<westRidge?u/westRidge:(1-u)/(1-westRidge);
  // Barrel shoulder, lifted outer corners, and a lean ridge, not a flat slab.
  return eave+(ridge-eave)*Math.sin(q*Math.PI*.5)**1.14+.085*(2*v-1)**2-.065*Math.sin(v*Math.PI)*q;
 };
 const at=(x,z,off=0)=>[x,y(x,z)+off,z];
 for(let j=0;j<rows;j++)for(let i=0;i<bays;i++){
  const x=lerp(x0,x1,i/bays),X=lerp(x0,x1,(i+.979)/bays);
  const z=lerp(z0,z1,j/rows),Z=lerp(z0,z1,(j+1)/rows);
  const k=seed+i*29+j*101;
  shell(d,[at(x,z),at(X,z),at(X,Z),at(x,Z)],mix(colors[j%colors.length],colors[(j+1)%colors.length],k),t,k);
  shell(d,[at(x,z,-.115),at(X,z,-.115),at(X,Z,-.115),at(x,Z,-.115)],mix('#4a433a','#6c5a47',k+62),t,k,true);
 }
 for(let i=0;i<=bays;i++){
  const x=lerp(x0,x1,i/bays);
  for(let j=0;j<rows;j++){
   const z=lerp(z0,z1,j/rows),Z=lerp(z0,z1,(j+1)/rows);
   d.bar('iron',at(x,z,.008),at(x,Z,.008),.038,.057,C('#6e7564'),t);
  }
 }
 for(const z of [z0,z1]){
  for(let i=0;i<19;i++){
   const x=lerp(x0,x1,i/19),X=lerp(x0,x1,(i+1)/19);
   d.bar('oak',at(x,z,-.087),at(X,z,-.087),.148,.137,dark,t);
   d.bar('iron',at(x,z,.019),at(X,z,.019),.083,.071,mix('#596b5c','#908770',seed+i),t);
  }
 }
 for(const x of [x0+.037,x1-.037])for(let j=0;j<rows;j++){
  const z=lerp(z0,z1,j/rows),Z=lerp(z0,z1,(j+1)/rows);
  d.bar('oak',at(x,z,-.097),at(x,Z,-.097),.118,.155,dark,t);
 }
 return {at,roofPanels:rows*bays};
}

const update=m=>m.updateWorldMatrix(true,true);
function measure(object){update(object);const b=new T.Box3().setFromObject(object,true);return [b.min,b.max].map(v=>v.toArray().map(f));}
function seatZip(scene,base){
 let deck;
 base.traverse(o=>{if(o.isMesh&&o.name==='ZIP_|_Zip_House_rooftop_plane')deck=o;});
 if(!deck)throw Error('Original Zip deck missing');
 const [lo,hi]=measure(deck);
 if(lo[0]!==-124||lo[2]!==-26||hi[1]!==12||hi[0]!==-106)throw Error('Zip deck envelope shifted');
 const d=drafter(),g=new T.Group();g.name='Zip House copper weather wing';
 const x0=-121.75,x1=-111.2,z0=-26.38,z1=-21.30;
 const {at,roofPanels}=risingRoof({d,x0,x1,z0,z1,ridge:16.24,eave:14.86,colors:shade,seed:173,rows:12,bays:27});
 const ties=[];
 // Bent iron and timber bear on the existing north wall and the outer deck
 // edge. The rail, terminal and original through lane are left open.
 for(const x of [-121.18,-118.53,-115.18,-111.81]){
  d.box('limestone',.59,1.32,.29,x,11.36,-26.028,C('#9b9a82'));
  const rib=[[x,11.64,-26.19],[x,12.59,-26.40],[x,14.62,-26.29],[x,15.07,-25.28]];
  const beam=[[x,14.66,-26.14],[x,14.84,-24.47],[x,14.84,-22.89],at(x,-21.48,-.18)];
  for(const path of [rib,beam])for(let j=1;j<path.length;j++)d.bar('oak',path[j-1],path[j],.207,.226,dark);
  for(let j=0;j<9;j++){
   const z=lerp(z0+.19,z1-.13,j/9),Z=lerp(z0+.19,z1-.13,(j+1)/9);
   d.bar('oak',at(x,z,-.15),at(x,Z,-.15),.159,.154,bright);
  }
  ties.push(x);
 }
 // Sample the actual lower landing trim instead of boxing its tapered
 // outline. The new metal tabs remain on the visible face of the shell.
 const trim=[];
 base.traverse(o=>{if(o.isMesh&&/flat_cyan_shell/.test(o.name))trim.push(o);});
 const probe=new T.Raycaster(),towardPad=V(1,0,0);
 const face=(y,z,bias)=>{
  probe.set(V(-119.10,y,z),towardPad);probe.far=1.03;
  const hit=probe.intersectObjects(trim,false)[0];
  return hit&&[hit.point.x-bias,y,z];
 };
 let padRibs=0;
 for(let i=0;i<10;i++){
  const z=-17.33+i*.180,y=12.210;
  const p=[face(y,z,.010),face(y+.081,z+.009,.010),face(y+.083,z+.067,.010),face(y-.021,z+.060,.010)];
  if(!p.every(Boolean))continue;
  d.add('iron',surf(p.flat(),[0,2,1,0,3,2]),mix('#4d655a','#aa925e',908+i),null,.024,933+i);
  padRibs++;
 }
 if(padRibs<9)throw Error('Missing tapered pad anchors: '+padRibs);
 // The landing strip remains flat. Recess-like render relief below the
 // existing maximum lip picks up the line from the roof to the pad.
 const bleed=C('#6c7667');let drains=0;
 for(const z of [-19.16,-13.88])for(const [a,b] of [[-123.81,-118.62],[-111.38,-107.45]]){
  for(let j=0,n=Math.round((b-a)/.42);j<n;j++){
   const x=lerp(a,b,j/n),X=lerp(a,b,(j+.958)/n),y=12.012;
   const slab=[[x,y,z-.063],[X,y,z-.066],[X,y,z+.061],[x,y,z+.063]];
   shell(d,slab,mix('#54675b','#837d63',211+j+Math.floor(z)),null,315+j);
   if(j%3===0)d.box('iron',.048,.004,.133,(x+X)*.5,12.013,z,bleed);
   drains++;
  }
 }
 d.attach(g);scene.add(g);
 return {deck:deck.name,bounds:measure(g),roofPanels,ties,padRibs,drains,clearStrip:[-19.34,-13.68],sourceDeckY:hi[1]};
}
function seatExchange(scene,lots){
 const L=lots[32];
 if(!L||L.x0!==-91||L.z0!==21||L.x1< -86)throw Error('Exchange lot shifted');
 const d=drafter(),g=new T.Group();g.name='Exchange northwest ledger gallery';
 const origin=new T.Matrix4().makeTranslation(-90.88,0,21.10);
 const baseZ=21.10,x0=.03,x1=4.32,z0=-1.34,z1=.07;
 const foot=4.58;
 const {at,roofPanels}=risingRoof({d,t:origin,x0,x1,z0,z1,ridge:6.78,eave:6.29,colors:['#865c46','#606359','#977458'],seed:419,rows:7,bays:15,westRidge:.63});
 // Keep the hoist immediately below the deck. Sculpt a curved, braced
 // gallery front in silhouette, rather than place flat windows on plaster.
 const front=[
  [.06,5.27],[.39,5.14],[1.15,5.04],[2.16,4.98],[3.17,5.04],[3.94,5.14],[4.29,5.27],
  [4.29,5.70],[3.89,5.74],[3.04,5.79],[2.16,5.80],[1.17,5.79],[.41,5.74],[.06,5.70]
 ];
 d.add('oak',prism(front,-1.275,-1.124),C('#5e4838'),origin,.035,101);
 d.add('oak',prism(front,-.054,.043),dark,origin,.022,102);
 for(const u of [.20,1.15,2.16,3.17,4.12]){
  d.bar('oak',[u,5.61,-1.21],at(u,-1.25,-.102),.153,.182,bright,origin);
  d.bar('oak',[u,5.60,.034],at(u,.027,-.094),.176,.173,dark,origin);
  d.bar('oak',[u,5.05,-1.204],[u,4.78,-.73],.131,.164,dark,origin);
  d.bar('oak',[u,4.78,-.73],[u,foot,.10],.172,.160,dark,origin);
  d.bar('limestone',[u,4.15,.064],[u,4.82,.087],.218,.207,C('#a09980'),origin);
 }
 for(const [a,b,k] of [[.30,1.05,1],[1.25,2.05,2],[2.27,3.06,3],[3.27,4.03,4]]){
  const y=5.72,x=(a+b)*.5;
  const ring=[[a,y],[b,y],[b,6.11],[x,6.19],[a,6.11]];
  d.add('glass',prism(ring,-1.108,-1.07),mix('#506859','#768270',32+k),origin,.009,117+k);
  d.add('oak',prism(rect(x-.025,y,x+.025,6.13),-1.156,-1.088),dark,origin,.024,133+k);
  d.bar('oak',[a,6.105,-1.164],[b,6.105,-1.164],.052,.069,dark,origin);
 }
 // A supported floor and generous clear underside leave the route native.
 d.box('oak',4.24,.145,1.30,2.175,5.285,-.56,dark,origin);
 for(const x of [.034,4.32]){
  const points=[[x,5.290,.08],[x,5.29,-1.24],[x,6.34,-1.24],[x,6.68,-.49],[x,6.34,.05]];
  d.add('oak',surf(points.flat(),x<1?[0,1,2,0,2,3,0,3,4]:[0,2,1,0,3,2,0,4,3]),C('#67503e'),origin,.028,990);
 }
 d.attach(g);scene.add(g);
 return {lot:33,face:'north',pin:[L.x0,baseZ],roofPanels,bounds:measure(g),galleryDepth:1.32,lowestBracketY:4.15};
}

export function buildArrivalExchangeCanopies({scene,base,lots}){
 return {zip:seatZip(scene,base),exchange:seatExchange(scene,lots),visibleOnly:true,originalRoutesChanged:false};
}
