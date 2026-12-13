import {zipSouthEastCuts,fitZipCornerRooms} from './zip-smith-corners.mjs';
import {zipWestHoistOpening,buildZipWestHoist} from './mercer-zip-workwalls.mjs';
import {buildWestGateArcade} from "./west-gate-arcade.mjs";
import {zipStairStack,buildZipStairStack} from './service-frontage-joins.mjs';
import {buildZipRoofWorks,zipWestVent} from './zip-roof-works.mjs';
import {workingBayProfile,fitWorkingBay} from './working-corner-bays.mjs';
import {buildZipServiceReturn} from './zip-service-returns.mjs';
import {refitZipDoorMaterial,addZipEntryJambs} from './farrier-and-zip.mjs';
import {rebuildWestGateGallery} from './west-gate-gallery.mjs';
import {zipStreetCuts,buildZipLoadingFront} from './arrival-workshop-masses.mjs';
import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';
const C=x=>new T.Color(x);
const R=n=>{const x=Math.sin(n*73.389+1.022)*43858.5453;return x-Math.floor(x);};
const V=(x,y)=>new T.Vector2(x,y);
const H=11.70;
const styles={
 south:{tint:'#af9d82',lower:'#827b65',trim:'#a69d83',face:'Main Street loading entrance',floor:[4.21,7.82]},
 north:{tint:'#9f9680',lower:'#847968',trim:'#a6987b',face:'rear barred lofts and receiving bay',floor:[4.31,7.93]},
 east:{tint:'#aca086',lower:'#8f8170',trim:'#b1a18a',face:'east stair lights and alley intake',floor:[4.03,7.66]},
 west:{tint:'#9e9d85',lower:'#818574',trim:'#a59f85',face:'west return and loading shutters',floor:[4.27,7.91]},
};
const rect=(x,y,w,h)=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]];
function loft(d,w,t,edge,structured=false,countOnly=false,service=false,cornerBay=false,roofWorks=false,serviceFrontageJoins=false,mercerZipWorkwalls=false,zipSmithCorners=false){
 const e=styles[edge],street=edge==='south',receiving=edge==='north',stairs=edge==='east',s=street?31:receiving?61:stairs?93:17;
 const plaster=C(e.tint),stone=C(e.lower),trim=C(e.trim),old=C('#554737'),shadow=C('#3f3d32');
 const win=(x,foot,width,height,door=false)=>({x,foot,width,height,door});
 const low=street?[win(0,.075,2.68,2.93,true),win(-6.04,1.68,1.95,1.43),win(-3.25,1.74,1.58,1.42),win(3.11,1.73,1.61,1.42),win(6.04,1.69,1.91,1.43)]
 :receiving?[win(-2.7,.25,3.78,3.06,true),win(4.78,1.3,1.78,1.34)]:stairs?[win(3.1,.22,1.44,2.43,true),win(-4.46,2.28,1.10,1.27)]:[win(1.9,.21,2.1,2.65,true),win(-3.88,1.65,1.36,1.41)];
 const high=e.floor.flatMap((y,j)=>{
  const xs=street?[-6.02,-2.21,2.18,6.01]:stairs?[-5.55,-2.08,3.94]:receiving?[-5.23,-1.17,4.74]:[-4.21,.81,4.66];
  return xs.map((x,i)=>mercerZipWorkwalls&&edge==='west'&&j===0&&i===1?zipWestHoistOpening(win(x,y,1.22,1.58)):win(x+(j%2===1?.11:0),y+(stairs&&i===1?.43:0),(stairs&&i===1)?.87:i%2===0?1.52:1.22,stairs&&i===1?1.87:1.58));
 });
 const tower=stairs&&serviceFrontageJoins?zipStairStack(w,H,high):null;
 const trimCore=structured&&street;
 const holes=low.concat(trimCore?high.filter(q=>Math.abs(q.x)>4.5):tower?high.filter(q=>!tower.openings.includes(q)):high),shape=new T.Shape(rect(0,0,w,H).map(([x,y])=>V(x,y)));
 for(const q of holes)shape.holes.push(new T.Path((q.outline||rect(q.x,q.foot,q.width,q.height)).map(([x,y])=>V(x,y))));
 const profile=cornerBay?workingBayProfile('zip-'+edge):null;
 if(tower)shape.holes.push(new T.Path(tower.cut.map(([a,b])=>V(a,b))));
 if(zipSmithCorners&&stairs)for(const cut of zipSouthEastCuts)shape.holes.push(new T.Path(cut.map(([a,b])=>V(a,b))));
 if(profile)shape.holes.push(new T.Path(profile.p.map(([a,b])=>V(a,b))));
 if(trimCore)shape.holes.push(new T.Path(zipStreetCuts(H).map(([x,y])=>V(x,y))));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.36,bevelEnabled:false}).translate(0,0,-.37),plaster,t,.016);
 const box=(m,w,h,k,x,y,z,c)=>d.box(m,w,h,k,x,y,z,c,t);
 const p=(m,q,a,b,c)=>d.add(m,prism(q,a,b),c,t,.023);
 let blocks=0;
 for(let row=0;row<(service?0:10);row++){
  const y=.047+.305*row;
  for(let x=-w/2+.012+(row%2)*.18,k=0;x<w/2-.075;k++){
   const end=Math.min(w/2-.01,x+.41+.57*R(s*11+row*61+k*5));
   if(end-x>.10&&!low.some(q=>y+.28>=q.foot-.016&&y<=q.foot+q.height+.02&&x<=q.x+q.width*.5+.022&&end>=q.x-q.width*.5-.022)){
    const v=.016+.020*R(s*73+k*12+row);
    p('limestone',[[x+v,y+.020],[end-v,y+.016],[end,y+.074],[end-v,y+.278],[x+v,y+.275],[x,y+.075]],-.022,.039+.043*R(k*82+row*19+s),stone.clone().multiplyScalar(.81+.32*R(row*29+k*83+s)));blocks++;
   }
   x=end+.014;
  }
 }
 let westVent=null,westHoist=null;
 for(const [i,q] of holes.entries()){
  if(q.hoist){westHoist=buildZipWestHoist({d,t,prism,o:q});continue;}
  if(roofWorks&&edge==='west'&&q.x===-3.88){westVent=zipWestVent({d,t,opening:q,prism});continue;}
  const {x,foot,width,height,door}=q;
  if(!(street&&door)){
   box(door?'oak':'glass',width+.008,height+.003,.051,x,foot+height*.5,-.499,door?old:shadow.clone().lerp(C('#536061'),.21));
   for(const side of [-1,1]){
    box('limestone',.081,height,.119,x+side*(width*.5-.04),foot+height*.5,-.446,stone);
    box('oak',.096,height+.050,.148,x+side*(width*.5+.022),foot+height*.5,-.045,old);
   }
   if(door){
    for(let k=0;k<13;k++)box('oak',width/13-.014,height-.024,.041,x+(k-6)*width/13,foot+height*.5,-.452,old.clone().multiplyScalar(.73+.32*R(k*29+s)));
    box('iron',width-.056,.079,.066,x,foot+.71,-.416,C('#666253'));
   }else{
    box('oak',.074,height,.071,x,foot+height*.5,-.266,old);
    box('iron',width,.054,.081,x,foot+height*.48,-.277,old);
    box('limestone',width+.174,.102,.291,x,foot-.043,.032,trim);
   }
  }
  box('oak',width+.33,.137,.254,x,foot+height+.042,.016,old);
 }
 const xPosts=street?[-w/2+.175,-4.3,0,4.25,w/2-.175]:stairs?[-w/2+.175,-3.34,1.0,5.72,w/2-.175]:[-w/2+.175,-3.85,2.58,w/2-.175];
 for(const y of (service?[7.57,11.31]:[3.32,7.57,11.31])){
  if(trimCore&&y===7.57){
   const lo=w/2+.019,edge=4.35;
   for(const sign of [-1,1])box('oak',lo-edge,.171,.229,sign*(lo+edge)/2,y,.023,old);
  }else box('oak',w+.039,y===11.31?.203:.171,.229,0,y,.023,old);
  if(y!==7.57)box('limestone',w+.018,.103,.197,0,y-.155,.044,trim);
 }
 for(const x of xPosts){
  if(trimCore&&Math.abs(x)<4.5)continue;
  box('oak',.221,service?7.81:7.99,.153,x,service?7.41:7.32,.016,old);
  if(Math.abs(x)>w*.40){
   const sign=Math.sign(x);
   if(!profile||Math.sign(profile.u)!==sign)d.bar('oak',[x,service?3.68:3.40,.069],[x-sign*1.41,4.68,.066],.126,.08,old,t);
   d.bar('oak',[x,7.64,.069],[x-sign*1.21,8.78,.065],.124,.078,old,t);
  }
 }
 if(street&&!countOnly){
  // Small lettering sits above the original street door rather than
  // floating over the windows. This does not move the original doorway.
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=112;
  const q=canvas.getContext('2d');q.fillStyle='#554b39';q.fillRect(0,0,512,112);
  q.strokeStyle='#aa9972';q.lineWidth=5;q.strokeRect(15,15,482,82);
  q.fillStyle='#d3c49e';q.textAlign='center';q.textBaseline='middle';q.font='bold 54px Georgia';q.fillText('ZIP HOUSE',256,60);
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  const sign=new T.Mesh(new T.PlaneGeometry(2.74,.55),new T.MeshStandardMaterial({map,roughness:.84}));
  sign.position.set(0,3.58,.165);sign.applyMatrix4(t);sign.receiveShadow=true;d.signs.push(sign);
 }
 const stairStack=tower?buildZipStairStack({d,t,w,h:H,high,prism,surf}):null;
 const loadingFront=trimCore?buildZipLoadingFront({d,t,w,h:H,prism,surf}):null;
 const baseReturn=q=>buildZipServiceReturn({d:q,w,t,edge,low,prism});
 const serviceReturn=service?(zipSmithCorners&&stairs?d.preserveShading(baseReturn,()=>buildZipServiceReturn({d,w,t,edge,low,prism,cornerNiche:{a:-8.56,b:-6.94,y:1.18,h:2.92}})):baseReturn(d)):null;
 const bay=profile?fitWorkingBay(d,t,'zip-'+edge):null;
 const eastCorner=zipSmithCorners&&stairs?d.preserveShading(()=>{},()=>fitZipCornerRooms({d,t,prism,surf,w})):null;
 return {edge,...(eastCorner?{eastCorner}:{}),...(westHoist?{westHoist}:{}),...(stairStack?{stairStack}:{}),...(westVent?{westVent}:{}),...(bay?{bay}:{}),...(serviceReturn?{serviceReturn}:{}),kind:e.face,realOpenings:holes.length+(trimCore?1:0),blocks,...(loadingFront?{loadingFront}:{} )};
}
function gateCheeks(d,oldHood=true){
 const ash=C('#978872'),shadow=C('#796c5a'),cap=C('#a79981');
 let stones=0;
 // Original portal starts at |z|=6 and header underside is 5.505m.
 // Stone profile never sticks into the road or beyond the original beam.
 for(const s of [-1,1]){
  const xc=-128,zc=s*6.91,M=new T.Matrix4().makeTranslation(xc,0,zc);
  for(const side of [-1,1]){
   const z=s*6.94,m=new T.Matrix4().makeRotationY(side*Math.PI/2).setPosition(xc+side*1.177,0,z);
   for(let row=0;row<14;row++){
    const y=.065+row*.394;
    for(let i=0;i<2+(row%2);i++){
     const count=2+row%2,w=1.43/count,gap=.016,x=(i+.5)*w-.715,drop=.030+.027*R(s*31+side*73+row*11+i);
     const a=x-w/2+gap,b=x+w/2-gap;
     const p=[[a+drop,y+.018],[b-drop,y+.009],[b,y+.076],[b-drop,y+.370],[a+drop,y+.365],[a,y+.096]];
     d.add('limestone',prism(p,-.05,.094+.030*R(s*23+i+row)),ash.clone().lerp(shadow,.16+.27*R(side*111+row*61+i)),m,.028);stones++;
    }
   }
   // The two facade bands turn at the corners rather than as a sticker.
   d.box('limestone',1.44,.153,.115,0,.197,.112,cap,m);
   d.box('limestone',1.47,.167,.142,0,5.74,.099,cap,m);
  }
  const safe=s*6.76;
  d.box('limestone',2.53,.161,1.49,0,6.26,safe-zc,cap.clone().multiplyScalar(.93),M);
  for(const x of [-.97,.97])d.box('oak',.16,.145,1.43,x,6.42,safe-zc,shadow,M);
 }
 // Weather roof slopes over, not below, the original functional header.
 if(oldHood){
 const lintel=C('#564539'), oak=C('#6d5842');
 // Seat the actual weather hood back onto the original bearing at
 // y=6.155. These fascia plates do not lower the original soffit.
 d.box('oak',1.61,.211,11.98,-128,6.258,0,lintel,null);
 for(const side of [-1,1]){
  d.box('oak',.300,.225,11.98,-128+side*.887,6.251,0,oak,null);
  for(let i=0;i<28;i++){
    const z=(i+.5)*12/28-6;
    d.box('oak',.052,.492,12/28-.009,-128+side*.809,5.858,z,lintel.clone().lerp(oak,.33+.30*R(i+side*11)),null);
  }
 }
 for(const z of [-5.972,5.972]){
   const vertices=[-128,7.13,z,-128+1.04,6.326,z,-128-1.04,6.326,z];
   d.add('oak',surf(vertices,z>0?[0,2,1]:[0,1,2]),oak,null,.024);
 }
 const roofTone=C('#625c52');
 for(let i=0;i<34;i++)for(const s of [-1,1]){
   const a=-5.97+i*.351,b=a+.340;
   const points=[-128,7.13,a,-128,7.13,b,-128+s*1.05,6.33,a,-128+s*1.05,6.33,b];
   const ix=s>0?[0,1,2,1,3,2]:[0,2,1,1,2,3];
   d.add('tile',surf(points,ix),roofTone.clone().multiplyScalar(.77+.38*R(i*17+s)),null,.021);
 }
 for(let i=0;i<27;i++)d.box('tile',.29,.139,.463,-128,7.159,-5.87+i*.45,roofTone.clone().multiplyScalar(.91+.13*R(i+49)),null);
 }
 return {pierFacingBlocks:stones,minimumNewOverheadHeight:oldHood?5.612:null,sourceOpeningWidth:12,originalHeaderUnderside:5.505};
}
function floorEdges(d,floorY){
 const areas=[[-127.4,-105.75,-6.94,-6.29],[-105.83,-104.96,-25.85,-7.40],[-123.1,-106.9,-27.01,-26.18]];
 let placed=0;
 for(const [x0,x1,z0,z1] of areas){
  const w=x1-x0,k=z1-z0,axis=w>k,span=(axis?w:k),cross=(axis?k:w);
  for(let j=0;j<2;j++)for(let along=.035+.05*j,i=0;along<span-.09;i++){
   const e=Math.min(span,along+.23+.37*R(i*43+j*29+x0)),m=(along+e)/2,side=cross*(j+.5)/2;
   const x=axis?x0+m:x0+side,z=axis?z0+side:z0+m;
   const a=axis?e-along-.022:cross*.46,b=axis?cross*.46:e-along-.022;
   const pts=[[x-a*.5,z-b*.43],[x-a*.40,z-b*.5],[x+a*.41,z-b*.5],[x+a*.5,z-b*.37],[x+a*.47,z+b*.42],[x+a*.37,z+b*.5],[x-a*.43,z+b*.46]];
   const y=pts.map(([x,z])=>floorY(x,z));
   if(y.every(v=>v!==null&&v>=-.06&&v<.17)&&Math.max(...y)-Math.min(...y)<.026){
    const nv=pts.length,ps=[],ix=[];
    for(let t=0;t<2;t++)for(const [n,[px,pz]] of pts.entries())ps.push(t?x+(px-x)*.922:px,y[n]+(t?.025:.007),t?z+(pz-z)*.914:pz);
    for(let n=1;n<nv-1;n++)ix.push(nv,nv+n+1,nv+n);
    for(let n=0;n<nv;n++){const q=(n+1)%nv;ix.push(n,n+nv,q,q,n+nv,q+nv);}
    d.add('road',surf(ps,ix),C('#978b75').multiplyScalar(.78+.32*R(i*32+j+x1)),null,.031);placed++;
   }
   along=e+.017;
  }
 }
 return {placed,areas};
}
export function renovateWestArrival({scene,base,floorY,gallery=false,westGateArcade=false,arrivalWorkshopMasses=false,farrierAndZip=false,zipServiceReturns=false,workingCornerBays=false,zipRoofWorks=false,serviceFrontageJoins=false,mercerZipWorkwalls=false,zipSmithCorners=false}){
 const d=drafter();d.signs=[];
 const stamped=[],retained=[];let doorMesh,deck;
 base.traverse(o=>{
  if(!o.isMesh)return;
  const n=o.name.toLowerCase().replace(/[^a-z0-9]/g,'');
  if(/^zipziphouse(fullmeasuredmass|streetcornice\d*|framedwindow\d*|recessedglass\d*|sill\d*|lintel)/.test(n))stamped.push(o);
  if(n==='zipziphousestreetdoorway')doorMesh=o;
  if(n==='zipziphouserooftopplane')deck=o;
  if(n==='zipziphouserooftopplane'||n==='zipziphousestreetdoorway'||n.startsWith('zipwestgatebeam'))retained.push(o.name);
 });
 if(stamped.length<30||retained.length<3)throw Error('Expected original Zip House faces, deck, door and gate');
 const faces=[];
 for(const [side,w,r,x,z] of [['south',17.99,0,-115,-7.032],['north',17.99,Math.PI,-115,-25.968],['east',18.94,Math.PI/2,-106.025,-16.5],['west',18.94,-Math.PI/2,-123.975,-16.5]]){
  const m=new T.Matrix4().makeRotationY(r).setPosition(x,0,z);faces.push(workingCornerBays&&(side==='north'||side==='west')?d.preserveShading(count=>loft(count,w,m,side,false,true,zipServiceReturns&&side==='north'),()=>loft(d,w,m,side,false,false,zipServiceReturns&&side==='north',true,zipRoofWorks,false,mercerZipWorkwalls)):zipServiceReturns&&(side==='north'||side==='east')?d.preserveShading(count=>loft(count,w,m,side,false,true),()=>loft(d,w,m,side,false,false,true,false,false,serviceFrontageJoins,false,zipSmithCorners)):arrivalWorkshopMasses&&side==='south'?d.preserveShading(count=>loft(count,w,m,side,false,true),()=>loft(d,w,m,side,true)):zipRoofWorks&&side==='west'?d.preserveShading(count=>loft(count,w,m,side,false,true),()=>loft(d,w,m,side,false,false,false,false,true,false,mercerZipWorkwalls)):loft(d,w,m,side));
 }
 const entry=farrierAndZip?{...refitZipDoorMaterial(doorMesh),...addZipEntryJambs({d,t:new T.Matrix4().makeTranslation(-115,0,-7.032)})}:null;
 const protectedGround=[];
 for(let x=-146;x<-104;x+=.27)for(const z of [-3.8,0,3.8]){
  const y=floorY(x,z);if(y===null||y<-.075||y>.24)throw Error('West ground inherited gap '+[x,y,z]);
  protectedGround.push(y);
 }
 const roof=zipRoofWorks?d.preserveShading(()=>{},()=>buildZipRoofWorks({d,deck,surf})):null;
 const gate=gateCheeks(d,!gallery&&!westGateArcade),walk=floorEdges(d,floorY);
 const root=new T.Group();root.name='West Gate and four Zip House warehouse faces';
 const triangles=d.attach(root);root.add(...d.signs);scene.add(root);
 stamped.forEach(o=>o.visible=false);
 const newGallery=westGateArcade?buildWestGateArcade({scene,base}):gallery?rebuildWestGateGallery({scene,base}):null;
 if(newGallery)gate.minimumNewOverheadHeight=newGallery.minimumSpanY;
 return {gate,walk,faces,triangles,retained,...(roof?{roof}:{}),...(entry?{entry}:{}),...(newGallery?{gallery:newGallery}:{}),countReplaced:stamped.length,sourceGroundChecks:protectedGround.length,nativeTraversalTested:false};
}
