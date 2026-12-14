// Two roof silhouettes identify the ends of the original north/south route.
// No boundaries, donor walk surface or game volumes are replaced.
import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
import {checkTownWalk} from './town-walk.mjs';
const C=s=>new T.Color(s),V=(x,y,z)=>new T.Vector3(x,y,z),M=T.MathUtils.lerp;
const darker=C('#4b3c31'), oak=C('#836044'), pale=C('#a69b84'), lime=C('#857867'), copper=C('#887454');
const arc=(x,r,h)=> h*Math.sqrt(Math.max(0,1-(x/r)**2));
const q=(p,i)=>.5+.5*Math.sin(p*23.62+i*103.93);
const sections=[
 {name:'Movers rope dispatch',kind:'oak',z:-44.05,half:1.09,deck:5.19,crown:8.81,shoulder:7.42,sill:6.83,pitch:1.38,tile:'#607672',fade:'#a8987c'},
 {name:'Dyers covered gallery',kind:'stone',z:39.18,half:1.21,deck:5.53,crown:8.79,shoulder:7.63,sill:7.01,pitch:1.16,tile:'#794b43',fade:'#b38760'}
];
export function buildCrossTownGalleryRoofs(scene,lots,floorY){
 const rail=checkTownWalk(floorY),route=rail.routes.find(c=>c.key==='moversPark');
 if(route.length!==142||route.samples!==693)throw Error('Unexpected joined route');
 const source=[-99,-91];
 scene.updateMatrixWorld(true);
 const solids=[];scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.material?.transparent)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.max.x<-101||b.min.x>-89||b.max.y<3.9||b.min.y>9.1||b.max.z< -49||b.min.z>44)return;
  if(b.max.x-b.min.x>46&&b.max.z-b.min.z>30)return;
  solids.push([o,b]);
 });
 const root=new T.Group(),d=drafter(),r=new T.Raycaster(),roofs=[];
 root.name='Movers and Dyers sky galleries';
 function rayAt(x,y,z,sign,far){
  r.set(V(x,y,z),V(sign,0,0));r.far=far;
  return r.intersectObjects(solids.filter(([,b])=>b.min.y<=y&&b.max.y>=y&&b.min.z<=z&&b.max.z>=z&&
   b.max.x>=Math.min(x,x+sign*far)&&b.min.x<=Math.max(x,x+sign*far)).map(([o])=>o),false)[0]?.point??null;
 }
 let founded=0,panels=0,minFootway=Infinity,clearance=Infinity;
 for(const [ix,p] of sections.entries()){
  let seat=null;
  for(const dz of [0,.46,-.46,.95,-.95,1.23,-1.23]){
   const z=p.z+dz;
   const covers=(a)=>a.z0<=z-p.half&&a.z1>=z+p.half&&a.h>p.deck+1.54;
   const hosts=[lots.find(a=>a.x1===source[0]&&covers(a)),lots.find(a=>a.x0===source[1]&&covers(a))];
   if(hosts.some(a=>!a))continue;
   const shoulder=[],ys=[];
   let valid=true;
   for(const [k,s] of [-1,1].entries()){
    const wall=source[k],x=wall-s*.48,foot=floorY(x,z);
    if(!Number.isFinite(foot)||foot<-.08||foot>.29){valid=false;break;}
    const hits=[z-.56,z+.37].flatMap(t=>[p.deck-.11,p.deck+1.38].map(y=>rayAt(-95,y,t,s,4.49))).filter(h=>h&&Math.abs(h.x-wall)<.64);
    if(hits.length<2){valid=false;break;}
    shoulder.push({wall,x,foot,rays:hits.length});ys.push(foot);
   }
   if(!valid)continue;
   const band=[z-p.half*.68,z,z+p.half*.68];
   if(band.some(t=>[-1,1].some(s=>[p.deck-.22,p.deck+.42,p.sill].some(y=>rayAt(-95,y,t,s,2.92)))))continue;
   seat={z,shoulder,ys};break;
  }
  if(!seat)continue;
  const {z,shoulder,ys}=seat,low=Math.max(...ys),a=-99.15,b=-90.85,halfSpan=(b-a)*.5;
  for(const [k,anchor] of shoulder.entries()){
   minFootway=Math.min(minFootway,Math.abs(anchor.x+95)-.36);founded++;
   for(const s of [-1,1]){
    const u=z+s*.74;
    d.add('limestone',new T.CylinderGeometry(.26,.33,.34,9).translate(anchor.x,anchor.foot+.17,u),lime,null,.045,ix);
    d.bar(p.kind==='oak'?'oak':'limestone',[anchor.x,anchor.foot+.28,u],[anchor.x,p.deck-.17,u],p.kind==='oak'?.23:.35,.26,p.kind==='oak'?oak:pale);
    d.bar('oak',[anchor.x,p.deck-1.41,u],[M(anchor.x,-95,.36),p.deck-.26,z+s*.65],.176,.18,darker);
   }
  }
  for(const s of [-1,1]){
   const e=z+s*p.half;
   // The deck casing is slender; the arch and ribs carry its silhouette rather than a solid bridge box.
   d.bar('oak',[a,p.deck,e],[b,p.deck,e],.21,.18,darker);
   d.bar('oak',[a,p.deck+.91,e],[b,p.deck+.91,e],.098,.11,oak);
   for(let i=0;i<25;i++){
    const u=M(a,b,i/24),h=ix? p.deck-.77+arc(u+95,4.15,.89):p.deck-.21;
    d.bar(ix?'limestone':'oak',[u,h,e],[u,p.deck+.86,e],ix?.142:.085,.11,ix?pale:oak);
   }
   if(ix)for(let i=0;i<30;i++){
    const x=M(a,b,i/30),y=M(a,b,(i+1)/30);
    const P=t=>[t,p.deck-1.01+arc(t+95,4.16,1.06),e];
    d.bar('limestone',P(x),P(y),.252,.25,lime.clone().lerp(pale,q(i,ix)*.72));
   }
  }
  for(let i=0;i<19;i++){
   const u=M(a,b,i/18);
   d.bar('oak',[u,p.deck-.11,z-p.half],[u,p.deck-.11,z+p.half],.083,.12,darker);
  }
  const at=(x,y)=>{
   const dist=Math.abs(y-z)/p.half,span=Math.abs(x+95)/halfSpan;
   // Two point families: low-slung tiled northern cap and higher curved south gable.
   const tip=Math.max(0,1-dist**1.83);
   const eave=p.shoulder+.10*span**3;
   return [x,eave+p.pitch*tip-.22*span**1.3+ix*.18*Math.sin((x+95)*.92)*tip,y];
  };
  for(const s of [-1,1])for(let col=0;col<29;col++)for(let l=0;l<6;l++){
   const x=M(a,b,(col+(l%2)*.13)/29),xx=Math.min(b,M(a,b,(col+1.03+(l%2)*.13)/29));
   const cy=z+s*p.half*l/6,ny=z+s*p.half*(l+1.11)/6;
   const P=[at(x,cy),at(xx,cy),at(xx,ny),at(x,ny)].map(x=>[x[0],x[1]+.029*(5-l),x[2]]);
   const v=C(p.tile).lerp(C(p.fade),.27*q(col,l)).multiplyScalar(.80+.37*q(l,col+3));
   d.add('tile',surf([...P.flat(),...P.flat()],[0,1,2,0,2,3,4,6,5,4,7,6]),v,null,.036,12*col+l);panels++;
  }
  for(let i=0;i<15;i++){
   const u=M(a,b,i/15),k=M(a,b,(i+1)/15);
   d.bar('iron',at(u,z),at(k,z),.101,.117,copper);
   for(const side of [-1,1])d.bar('oak',at(u,z+side*p.half),at(k,z+side*p.half),.143,.151,darker);
  }
  const soffit=p.kind==='stone'?p.deck-.80:p.deck-.225;
  clearance=Math.min(clearance,soffit-low);
  roofs.push({name:p.name,z:+z.toFixed(3),bend:ix?'shallow stone gallery':'timber rope bridge',hostContacts:shoulder.map(v=>v.rays),crown:p.crown,clearance:+(soffit-low).toFixed(2)});
 }
 if(!roofs.length||minFootway<2.99||clearance<4.6)throw Error('No safely seated Cross-town gallery span '+JSON.stringify(roofs));
 d.attach(root);scene.add(root);
 return {root,toggle(x){root.visible=!!x;},receipt:{roofs,founded,roofPanels:panels,minimumOriginalPathSetback:+minFootway.toFixed(3),minimumOverhead:+clearance.toFixed(2),route,addedCollision:0}};
}
