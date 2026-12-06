import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Exact lot IDs from the canonical W0b seed-31 plan. Treat an entire
// connected set, not a hero front. Only exterior additions within the
// recorded lot lines: no shell surgery, entrances or physics changes.
export const lotsByFace={
  '13:S':'north alley','14:S':'north alley','19:S':'north alley','20:S':'north alley',
  '21:S':'north alley','22:S':'north alley','23:N':'north alley','24:N':'north alley','25:N':'north alley',
  '27:S':'south alley','28:S':'south alley','33:S':'south alley','34:S':'south alley',
  '29:N':'south alley','30:N':'south alley','35:N':'south alley','36:N':'south alley','37:N':'south alley','38:N':'south alley',
  '12:E':'Movers approach','14:E':'Movers approach','15:W':'Movers approach','19:W':'Movers approach',
  '38:E':'Range approach','41:E':'Range approach','43:W':'Range approach','44:W':'Range approach',
  '05:N':'West approach','03:S':'Main Street','04:N':'Main Street'
};
const directions={N:[0,-1],E:[1,0],S:[0,1],W:[-1,0]};
const rng=k=>{const x=Math.sin(k*71.1973+.91)*19382.91;return x-Math.floor(x);};
const palette=['#777965','#6b786d','#887b5f','#767866','#8d7d67','#65776f','#766f5f','#877760'].map(x=>new T.Color(x));
const oak=['#514538','#66513c','#796346','#594b3b','#5f5c46'].map(x=>new T.Color(x));
const metals=['#414749','#60605a','#74624b'].map(x=>new T.Color(x));
const tan=['#82705b','#756550','#72613f','#746847'].map(x=>new T.Color(x));
const ink=['#303832','#35433e','#344441','#3c4a42'].map(x=>new T.Color(x));
const roofing=['#8e856d','#847864','#988b71'].map(x=>new T.Color(x));
function matrix(x,y,z,rotation){
 return new T.Matrix4().makeRotationY(rotation).setPosition(x,y,z);
}
function authoredMaterial(name,kind){
 const m=new T.MeshStandardMaterial({name,color:'#ffffff',vertexColors:true,roughness:kind==='iron'?.67:.89,metalness:kind==='iron'?.32:.015});
 m.customProgramCacheKey=()=> 'breadth-front-v1-'+kind;
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 vLotMasonry;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vLotMasonry=position;');
  s.fragmentShader='varying vec3 vLotMasonry;\n'+s.fragmentShader.replace('#include <color_fragment>',[
  '#include <color_fragment>',
  'vec3 lot=vLotMasonry;',
  'float spacing=max(length(dFdx(lot)),length(dFdy(lot)));',
  'float thin=1.-smoothstep(.009,.045,spacing);',
  kind==='wood'?'float n=sin(lot.y*32.+6.*sin(lot.x*51.+lot.z*67.0)+2.*sin(lot.y*7.0)); diffuseColor.rgb*=.91+(.045+.05*thin)*n;':
  'float n=sin(lot.x*55.0+lot.z*28.7+sin(lot.y*32.0))*sin(lot.y*84.0+lot.z*62.0); diffuseColor.rgb*=.96+(.040+.048*thin)*n;',
  ].join('\n'));
 };
 return m;
}
function tissue(geo,tint,key){
 const g=geo.index?geo.toNonIndexed():geo;
 if(g!==geo)geo.dispose();
 const p=g.attributes.position;
 const a=new Float32Array(p.count*3);
 for(let i=0;i<p.count;i++){
  const t=.87+.086*rng(key+i*.219)+.06*Math.sin(p.getY(i)*3.9+p.getZ(i)*7.3);
  a.set([tint.r*t,tint.g*t,tint.b*t],i*3);
 }
 g.setAttribute('color',new T.BufferAttribute(a,3));return g;
}
function skewedBoard(w,h,d,k,e=.012){
 const c=new T.Shape();
 [[-w*.5+e,-h*.5],[w*.5-e,-h*.5],[w*.5,-h*.5+e],[w*.5,h*.5-e],[w*.5-e,h*.5],[-w*.5+e,h*.5],[-w*.5,h*.5-e],[-w*.5,-h*.5+e]].forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x+(rng(k*13+i)-.5)*e*.18,y));
 c.closePath();
 return new T.ExtrudeGeometry(c,{depth:d,steps:1,bevelEnabled:false}).translate(0,0,-d/2);
}
export function dressFrontages({scene,lots,base,excludeLots=new Set()}){
 if(lots.length!==44)throw Error('Exact seed-31 lot count mismatch');
 const root=new T.Group();root.name='W0b connected facade renovation';
 const batches=new Map();
 const add=(kind,g,tint,k)=>{
  if(!batches.has(kind))batches.set(kind,[]);
  batches.get(kind).push(tissue(g,tint,k));
 };
 const placements=[], namedLots=new Set();
 base.traverse(o=>{const v=o.name.match(/LOT[^\d]*(\d+)/i);if(v)namedLots.add(Number(v[1]));});
 const done=new Set();
 for(const [key,section] of Object.entries(lotsByFace)){
  const [id,face]=key.split(':'),i=Number(id),l=lots[i-1];
  if(excludeLots.has(i))continue;
  if(!l||!['house','tolet'].includes(l.kind)||!namedLots.has(i))throw Error('Missing exact donor lot '+key);
  const w=l.x1-l.x0,d=l.z1-l.z0,cx=(l.x1+l.x0)/2,cz=(l.z1+l.z0)/2;
  const [dx,dz]=directions[face];
  const faceWidth=dx?d:w,faceReach=dx?w/2:d/2;
  const ax=cx+dx*(faceReach-.40),az=cz+dz*(faceReach-.40);
  const m=matrix(ax,0,az,Math.atan2(dx,dz));
  const bounds=new T.Box3();
  const addFace=(kind,g,tint,nonce)=>{g.computeBoundingBox();bounds.union(g.boundingBox);add(kind,g,tint,nonce);};
  const stone=palette[(i*5)%palette.length],wood=oak[(i*7)%oak.length],metal=metals[i%3];
  const inset=ink[i%4],shade=tan[i%4],slate=roofing[i%3];
  const box=(typ,x,y,z,bx,by,bz,tint,nonce=1)=>{
   const g=new T.BoxGeometry(bx,by,bz).translate(x,y,z).applyMatrix4(m);
   addFace(typ,g,tint,nonce+i*121);
  };
  const chip=(typ,x,y,z,bx,by,bz,tint,nonce=1)=>{
   const g=skewedBoard(bx,by,bz,i*121+nonce).translate(x,y,z).applyMatrix4(m);
   addFace(typ,g,tint,nonce+i*121);
  };
  // Restore shadow at the foot of the wall without adding a projecting curb
  // or step. One clearly authored masonry base, terminating at the corners.
  const use=faceWidth-.91, count=Math.max(8,Math.round(use/.59));let laid=0;
  for(let row=0;row<2;row++){
   let u=-use/2; const step=use/count;
   for(let j=0;u<use*.5-.008;j++){
    const k=17+i*99+row*31+j, n=j===0&&row===1?step*.52:step*(.83+.31*rng(k));
    const v=Math.min(use*.5,u+n),wide=v-u;
    if(wide>.06){
     (row===0?box:chip)('stone',(u+v)*.5,.28+row*.231,.113,wide-.012,.216,.086,stone.clone().multiplyScalar(.82+.30*rng(k+1)),k);
     laid++;
    }
    u=v;
   }
  }
  box('stone',0,.688,.14,use,.103,.18,slate,i*19);
  let door=false,windows=0;
  if(l.kind==='house'&&dx===0){
    // Same old door location and opening, with fitted visible timber face.
    box('wood',0,1.178,.19,1.54,2.22,.055,inset,2);
    for(let a=0;a<7;a++){
     const x=(a-3)*.190;
     chip('wood',x,1.19,.224,.183,2.14,.043,wood.clone().multiplyScalar(.84+.26*rng(i*71+a)),14+a);
    }
    for(const x of [-.81,.81])chip('stone',x,1.263,.24,.185,2.36,.19,stone,36+x);
    chip('wood',0,2.44,.246,1.86,.185,.22,shade,38);
    for(const h of [.48,1.92])box('iron',-.067,h,.268,1.047,.027,.03,metal,56+h);
    box('iron',.46,1.16,.271,.096,.18,.035,metal,60);
    door=true;
  }
  // Windows sit inside the lot line and behind a splayed lintel. On
  // facade sides without a door, use storage/workbench windows, no fake
  // entryway. Keep existing upper window positions.
  if(l.kind==='house'){
   for(const f of (dx?[.31,.69]:[.16,.84])){
    const x=(f-.5)*faceWidth;
    if(Math.abs(x)+.90>use/2)continue;
    const wid=dx?1.27:1.08,y=1.58+.13*rng(i*97+f);
    box('wood',x,y,.057,wid,1.09,.058,inset,17+x);
    for(const s of [-1,1]){
     chip('stone',x+s*(wid*.5+.052),y,.112,.098,1.10,.166,stone,21+s);
     const fw=.255,sh=x+s*(wid*.5+.245);
     chip('wood',sh,y,.113,fw,1.008,.13,wood,43+s);
     for(const sy of [-1,1])box('iron',sh,y+sy*.26,.185,.234,.029,.032,metal,56+sy);
    }
    for(const sy of [-1,1])chip('stone',x,y+sy*.602,.146,wid+.36,sy<0?.123:.154,.22,stone,32+sy);
    for(const y0 of [-.247,.247])box('wood',x,y+y0,.109,wid-.09,.048,.062,shade,86+y0);
    box('wood',x,y,.127,.056,1.024,.08,shade,16);windows++;
   }
  }else{
   // Tracked vacant shop remains closed. Smooth reflective blue infill
   // receives a shallow run of fitted shutters inside its original line.
   for(let part=0;part<14;part++){
    const x=(part-6.5)*faceWidth*.034;
    chip('wood',x,1.68,.251,faceWidth*.032,1.60,.068,wood.clone().multiplyScalar(.8+.34*rng(i*55+part)),57+part);
   }
   for(const h of [1.08,2.29])box('iron',0,h,.301,faceWidth*.46,.029,.042,metal,h*137);
  }
  // The existing upper openings stay put. Break their flat blue fills
  // with tinted small panes, dark timber meeting rails, and real sills.
  let upper=0;
  if(l.kind==='house'){
   const members=dx?[.30,.70]:Array.from({length:Math.max(2,Math.round(faceWidth/3.5))},(_,j)=>j);
   const windowXs=dx?members.map(t=>(t-.5)*faceWidth):
    members.map(j=>-faceWidth/2+1.40+(faceWidth-2.8)*j/Math.max(1,members.length-1));
   const floors=dx?[4.05,6.75,9.45]:Array.from({length:Math.max(2,Math.round(l.h/3.1))-1},(_,j)=>1.37+(j+1)*2.69);
   const pastWindow=dx?.239:.242;
   for(const wx of windowXs)for(const y0 of floors){
    if(y0>l.h-1.0) continue;
    const windowShade=inset.clone().lerp(stone,.115+.11*rng(i*33+wx+y0));
    box('wood',wx,y0,pastWindow,.833,1.116,.026,windowShade,120+wx+y0);
    for(const x0 of [-.217,.217])for(const y1 of [-.252,.257]){
     const panel=windowShade.clone().multiplyScalar(.85+.27*rng(i*165+x0*65+y1*78+y0));
     box('wood',wx+x0,y0+y1,pastWindow+.016,.378,.450,.022,panel,180+y0+x0);
    }
    for(const d0 of [-1,1]){
     box('wood',wx+d0*.435,y0,pastWindow+.028,.062,1.216,.034,wood,188+d0);
     box('wood',wx,y0+d0*.573,pastWindow+.028,.91,.062,.038,wood,196+d0);
    }
    box('wood',wx,y0,pastWindow+.034,.875,.053,.037,wood,204);
    box('wood',wx,y0,pastWindow+.036,.056,1.138,.043,wood,206);
    chip('stone',wx,y0-.628,pastWindow+.025,1.034,.092,.129,stone,220);
    upper++;
   }
  }
  const {min,max}=bounds;
  if(min.x<l.x0-.00001||max.x>l.x1+.00001||min.z<l.z0-.00001||max.z>l.z1+.00001)throw Error('Frontage left its lot '+key);
  placements.push({lot:i,face,section,kind:l.kind,laid,door,windows,upper,edge:{x:ax,z:az},
   boundsXZ:[l.x0,l.x1,l.z0,l.z1],assetBounds:[min.toArray(),max.toArray()]});
  done.add(i);
 }
 for(const [kind, list] of batches){
  const g=mergeGeometries(list);if(!g)throw Error('Frontage attributes not mergeable '+kind);
  list.forEach(x=>x.dispose());
  const msh=new T.Mesh(g,authoredMaterial('W0b batch '+kind,kind));
  msh.name='Batch '+kind+' finish';msh.receiveShadow=true;msh.castShadow=kind==='wood';root.add(msh);
 }
 // Within untouched planned building envelopes. Pick a local verified
 // count rather than pretending this catches unknown physics state.
 const shellNames=base.children.length>0;
 const expected=new Set(Object.keys(lotsByFace).map(key=>Number(key.split(':')[0])).filter(id=>!excludeLots.has(id)));
 if(!shellNames||done.size!==expected.size)throw Error('Insufficient actual shell lots');
 scene.add(root);
 const bits=root.children.reduce((n,o)=>n+(o.geometry.index?.count??o.geometry.attributes.position.count)/3,0);
 return {visualOnly:true,updatedLots:[...done],frontages:placements.length,faces:placements,newDraws:root.children.length,triangles:bits};
}
