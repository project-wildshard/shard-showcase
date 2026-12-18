import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {hash,texture,illustration,noise} from './materials.mjs';
import {createThresholdBook} from './book.mjs';

export const dimensions={width:4.2,depth:4.38,height:2.52};
export function buildRoom(){
 const room=new T.Group();room.name='Watcher | Ordinary world | Japanese bedroom';
 const s=(name,color,roughness=.7,extras={})=>new T.MeshStandardMaterial({name,color,roughness,...extras});
 const floorMap=texture('floor',320),oakMap=texture('oak',320),wallMap=texture('wall',256),linenMap=texture('cloth',256);
 const gCache=new Map();
 const plank=Array.from({length:14},(_,i)=>{
  const variation=new T.Color().setHSL(.101+.010*(hash(i)-.5),.19+.15*hash(i,1),.817+.14*hash(i,3));
  return s('Satin oak floor '+i,variation,.63,{map:floorMap,bumpMap:floorMap,bumpScale:.009});
 });
 const wall=s('Warm Japanese wallpaper with fine paper texture',0xf5eee1,.91,{map:wallMap,bumpMap:wallMap,bumpScale:.018});
 const ceiling=s('White acoustic ceiling paper',0xefe9dd,.97,{map:wallMap});
 const oak=s('Casement ash veneer',0xf6e1c2,.69,{map:oakMap,bumpMap:oakMap,bumpScale:.008});
 const trim=s('Deep honey wood edge',0x9a6a43,.52,{map:oakMap});
 const white=s('Ivory powder-coated sash',0xe8e9e1,.58,{metalness:.18});
 const rail=s('Anodized sash tracks',0x8e9591,.42,{metalness:.42});
 const soft=s('Bedroom linen',0xf0e3cb,.78,{map:linenMap});
 const dark=s('Soft black rubber',0x272c34,.84);
 const silver=s('Brushed fixture',0x9da3a9,.39,{metalness:.69});
 const outlet=s('Ivory electrical plate',0xe9e5d5,.67);
 const paper=s('Paper edge',0xe3d5b5,.89,{map:texture('paper')});
 const brass=s('Fine gilt stamp',0xbc8f52,.39,{metalness:.59});
 const box=(n,w,h,d,x,y,z,m,r=0,parent=room)=>{
  const k=[w,h,d,r].join(':');let geo=gCache.get(k);
  if(!geo){geo=r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w*.24,h*.24,d*.24)):new T.BoxGeometry(w,h,d);gCache.set(k,geo);}
  const o=new T.Mesh(geo,m);o.name=n;o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
 };
 const cylinder=(n,r,h,x,y,z,m,parent=room)=>{
  const g=new T.CylinderGeometry(r,r,h,40);const o=new T.Mesh(g,m);o.name=n;o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
 };
 box('Subfloor under solid oak planks',4.34,.15,4.51,0,-.084,-.04,dark);
 // Individual boards with stagger joints, matching grain direction and eased lips.
 for(let row=0;row<24;row++){
  const z=-2.24+(row+.5)*.185;let start=-2.102;let l=.28+.98*hash(row,2),i=0;
  while(start<2.099){
   const len=Math.min(l,2.102-start);
   const m=plank[Math.floor(hash(row,i+80)*plank.length)];
   box('Tongue and groove board',len-.002,.017,.183,start+len/2,-.0085,z,m,.0025);
   start+=len;l=.57+.72*hash(row,i++); 
  }
 }
 // Window aperture is genuine geometry, not a wall texture.
 box('Left plaster wall',.15,2.52,4.47,-2.166,1.26,-.062,wall);
 box('Right plaster wall',.15,2.52,4.47,2.166,1.26,-.062,wall);
 box('Back left paper wall return',.98,2.52,.16,-1.63,1.26,-2.26,wall);
 box('Back right paper wall return',.69,2.52,.16,1.785,1.26,-2.26,wall);
 box('Wall apron below the opening',2.58,.86,.16,.15,.43,-2.26,wall);
 box('Wall above the lintel',2.58,.25,.16,.15,2.395,-2.26,wall);
 box('Ceiling with cream paper',4.32,.15,4.48,0,2.594,-.06,ceiling);
 box('Hall side wall left',1.48,2.52,.14,-1.36,1.26,2.18,wall);
 box('Hall side wall right',1.62,2.52,.14,1.28,1.26,2.18,wall);
 box('Header above the doorway',1.16,.48,.14,-.07,2.28,2.18,wall);
 for(const x of [-2.087,2.087])box('Side skirting',.033,.079,4.39,x,.039,-.045,oak,.004);
 box('Rear skirting',4.21,.082,.035,0,.041,-2.17,oak,.003);
 for(const x of [-.628,.492])box('Oak entrance casing',.046,2.08,.216,x,1.04,2.153,oak,.004);
 box('Door lintel trim',1.16,.048,.216,-.07,2.073,2.153,oak,.006);
 box('Brass transition at the doorstep',1.09,.007,.052,-.07,.004,2.16,brass,.002);
 const door=new T.Group();room.add(door);door.position.set(-.60,0,2.18);door.rotation.y=-1.25;
 box('Open veneered interior door',1.02,2.035,.038,.502,1.026,0,oak,.010,door);
 box('Interior door satin panel',.76,1.58,.009,.502,1.092,.023,trim,.010,door);
 box('Interior door satin panel inset',.743,1.562,.010,.502,1.092,.027,oak,.010,door);
 box('Lever backplate',.043,.11,.012,.930,1.01,.024,silver,.004,door);
 box('Satin latch lever',.109,.016,.041,.885,1.029,.060,silver,.007,door);
 for(const y of [.31,1.73])box('Visible hinge pin',.038,.084,.021,.015,y,.024,silver,.004,door);
 box('Small hallway landing',1.55,.05,1.05,-.06,-.022,2.60,trim,.001);
 // Japanese two-track sliding sash and overlapping center stiles.
 box('Deep ash window sill with eased edge',2.70,.053,.315,.15,.866,-2.223,oak,.011);
 box('Ash header casing',2.68,.044,.197,.15,2.263,-2.275,oak,.006);
 for(const x of [-1.139,1.438])box('Ash jamb',.048,1.40,.190,x,1.565,-2.277,oak,.006);
 for(const z of [-2.286,-2.324]){
  for(const y of [.911,2.231])box('Anodized double running track',2.51,.018,.021,.15,y,z,rail,.002);
 }
 for(const [x,z] of [[-.481,-2.297],[.781,-2.342]]){
  for(const yy of [.947,2.204])box('Sliding sash cross rail',1.264,.038,.050,x,yy,z,white,.003);
  for(const xx of [x-.625,x+.625])box('Sliding sash upright',.035,1.28,.049,xx,1.573,z,white,.004);
  // Near-clear emissivity-free glazing, so scenery and lighting remain visible.
  const glass=new T.Mesh(new T.PlaneGeometry(1.21,1.219),new T.MeshPhysicalMaterial({name:'Almost clear laminated window glass',color:0xe5f0f6,roughness:.22,metalness:.12,transparent:true,opacity:.062,depthWrite:false,side:T.DoubleSide}));
  glass.position.set(x,1.575,z-.009);glass.renderOrder=6;room.add(glass);
 }
 box('Crescent window latch mounting',.025,.103,.017,.166,1.555,-2.258,rail,.004);
 box('Crescent window latch lever',.031,.055,.026,.173,1.556,-2.242,white,.005).rotation.z=-.46;
 // Tiny, asymmetric evidence of an ordinary life.
 const posterM=new T.MeshBasicMaterial({map:illustration('poster'),side:T.DoubleSide});
 const poster=new T.Mesh(new T.PlaneGeometry(.57,.428),posterM);
 poster.rotation.y=Math.PI/2;poster.rotation.z=.03;poster.position.set(-2.085,1.76,-1.10);room.add(poster);
 for(const z of [-1.36,-.84])box('Small torn masking tape tab',.002,.049,.048,-2.078,1.958,z,soft,.001).rotation.x=-.11;
 const photo=new T.Mesh(new T.PlaneGeometry(.164,.123),new T.MeshBasicMaterial({map:illustration('photo'),side:T.DoubleSide}));photo.rotation.y=Math.PI/2;
 photo.position.set(-2.084,1.503,-.83);room.add(photo);
 for(const [x,y,z,axis] of [[2.083,.27,-1.35,'x'],[-2.084,.279,.41,'x'],[.95,.27,-2.167,'z']]){
  const g=new T.Group();g.position.set(x,y,z);g.rotation.y=axis==='x'?(x>0?-Math.PI/2:Math.PI/2):0;room.add(g);
  box('Two-pin outlet cover',.070,.105,.011,0,0,0,outlet,.005,g);
  for(const dx of [-.010,.010])for(const dy of [-.029,.021])box('Outlet aperture',.004,.014,.0016,dx,dy,.006,dark,.0005,g);
 }
 const ceilingShell=s('White rice diffuser plastic',0xf7f0de,.65,{emissive:0xc9a279,emissiveIntensity:0});
 cylinder('Recessed ceiling light trim',.23,.027,.16,2.501,.14,white);
 cylinder('Flush ceiling light diffuser',.207,.033,.16,2.481,.14,ceilingShell);
 const chainG=new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(.155,2.46,.14),new T.Vector3(.159,2.32,.143),new T.Vector3(.162,2.288,.149)]),8,.0018,5);
 room.add(new T.Mesh(chainG,oak));
 const book=createThresholdBook({cloth:s('Blue-green woven book cloth',0x335c59,.91,{map:linenMap}),spine:s('Darker blue-green book spine',0x253e40,.93,{map:linenMap}),pages:paper,brass,ribbon:s('Worn red bookmark silk',0x773d38,.89,{map:linenMap})});
 book.position.set(1.68,.757,-.59);book.rotation.y=-1.43;room.add(book);
 return {room,book,ceilingShell};
}
