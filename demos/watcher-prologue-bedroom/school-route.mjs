import {commuteLayout,addCommuteNeighborhood} from './school-route-neighborhood.mjs';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Separate ordinary-world map. Geometry in meters; -Z follows the walk to school.
// The camera can cross the entire lane while all houses are real lit facades.
export function buildSchoolRoute(T,extended=false) {
 const root=new T.Group();root.name='Watcher / ordinary world / school route';
 const obstacles=[];
 const palette=new Map(),geo=new Map();
 const mat=(n,c,extra={})=>{if(!palette.has(n))palette.set(n,new T.MeshStandardMaterial({name:n,color:c,roughness:.91,...extra}));return palette.get(n);};
 const seed=(i,j=1)=>{const t=Math.sin((i+.43)*127.1+(j+.19)*311.7)*43758.5453;return t-Math.floor(t);};
 function box(n,x,y,z,w,h,d,m,cast=true,parent=root) {
  const key=[w,h,d].join(',');if(!geo.has(key))geo.set(key,new T.BoxGeometry(w,h,d));
  const o=new T.Mesh(geo.get(key),m);o.name=n;o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o;
 }
 function tube(n,points,color,r=.011,segments=17){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  const o=new T.Mesh(new T.TubeGeometry(path,segments,r,5,false),color);o.name=n;root.add(o);return o;
 }
 function cylinder(n,x,y,z,rt,rb,h,color,parent=root) {
  const o=new T.Mesh(new T.CylinderGeometry(rt,rb,h,10),color);o.name=n;
  o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
 }
 function tiled(name,base,detail,variation=1){
  if(typeof document==='undefined')return mat(name,base);
  const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');
  ctx.fillStyle=base;ctx.fillRect(0,0,128,128);
  for(let i=0;i<850;i++){const x=128*seed(i,2),y=128*seed(i,3);ctx.globalAlpha=(.04+.17*seed(i,12))*variation;ctx.fillStyle=detail;ctx.fillRect(x,y,.6+2.9*seed(i,4),.6+1.2*seed(i,5));}
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(3,13);tex.anisotropy=8;
  return mat(name,'#ffffff',{map:tex});
 }
 const asphalt=tiled('Fine blue-grey asphalt','#6a707a','#282f3b');
 const pavement=tiled('Warm brushed concrete','#bcb2a2','#72665a',.7);
 const garage=mat('Warm stone threshold',0xbba798);
 const paint=mat('Worn pale road paint',0xf2dfb7), curb=mat('Pale granite curb',0xaaa49c);
 const castConcrete=mat('Cast concrete privacy wall',0xb0a89e), inlay=mat('Cool mortar and drains',0x66717d);
 const soil=mat('Flower bed soil',0x73684f), hedge=mat('Shade green foliage',0x46694d);
 const bronze=mat('Smoked bronze doorframe',0x514344), steel=mat('Blue painted steel',0x406070);
 const slate=mat('Dark metal roof trim',0x384455), warm=mat('Amber window blind',0xb99c72), blueGlass=mat('Dusty blue window glass',0x819aad,{roughness:.42,metalness:.15});
 const eave=mat('Eave soffit',0xb0a599), white=mat('Aged ivory siding',0xe5d9be);
 const hardware=mat('Dull aluminum metal',0x777d84,{roughness:.64,metalness:.15});
 // Rise at the edges is visual only; lane and all start markers share y=0.
 box('Street substrate',0,-.105,-12.3,22,.19,52,asphalt,false);
 box('Neighborhood street',0,-.024,-12.1,4.82,.048,36.9,asphalt,false);
 for(const side of [-1,1]){
  box('Concrete footway',side*3.28,-.002,-12.1,1.72,.046,37.1,pavement,false);
  box('Granite curb edge',side*2.43,.023,-12.1,.10,.064,37.1,curb,false);
  for(let k=0;k<16;k++){
   const z=3.7-k*2.32;box('Footway expansion joint',side*3.27,.024,z,1.62,.002,.009,inlay,false);
   if(k%2===0){box('Street gulley',side*2.34,.002,z,.16,.005,.34,inlay,false);
    for(let q=0;q<5;q++)box('Drain slot',side*2.34,.005,z-.13+q*.058,.124,.002,.009,bronze,false);}
  }
  for(const [start,stop] of [[2,-8.6],[-10.8,-19.7],[-21.7,-28.4]])
   box('Broken road edge marking',side*2.16,.001,(start+stop)*.5,.085,.002,start-stop,paint,false);
 }
 // Visual corner, with a legal walkable T-mouth and dotted edge.
 box('Cross-lane throat',-2.8,-.018,-13,8,.035,3.7,asphalt,false);
 for(let i=0;i<5;i++)box('Crossing point short marks',-2.23-i*.27,.006,-12.08,.14,.003,.065,paint,false);
 for(let i=0;i<6;i++)box('School crossing white bars',-1.69+i*.67,.004,-24.65,.37,.004,1.42,paint,false);
 box('School crossing halt line',0,.004,-22.7,3.69,.004,.17,paint,false);
 // The home frontage sits just behind the camera start, with an entry niche.
 box('Home front plaster',.55,1.57,3.82,5.34,3.09,.27,white);
 box('Home front shallow foundation',.55,.165,3.65,5.51,.33,.21,castConcrete);
 box('Home recessed oak door slab',.04,1.07,3.648,1.01,2.04,.055,mat('Smoked walnut door',0x81645a));
 for(const x of [-.506,.587])box('Recessed entry jamb',x,1.03,3.605,.074,2.1,.093,bronze);
 box('Entry head flashing',.041,2.086,3.605,1.18,.08,.092,bronze);
 for(let i=0;i<4;i++)box('Tall narrow frosted door lights',-.275+i*.153,1.29,3.612,.083,.98,.023,blueGlass,false);
 box('Stainless lever backplate',.44,1.05,3.595,.062,.141,.028,hardware,false);
 box('Stainless door lever',.385,1.065,3.563,.13,.026,.032,hardware,false);
 box('Compact copper-colored entry awning',.03,2.47,3.47,1.77,.094,.95,slate);
 for(const x of [-.72,.78])box('Awning cantilever side',x,2.36,3.61,.054,.211,.61,hardware);
 box('Genkan entry outdoor step',.04,.044,3.37,1.51,.088,.61,garage);
 box('Outside doorstep paving pad',.04,.013,2.64,1.49,.026,.85,pavement,false);
 box('Doorbell and nameplate',.757,1.39,3.605,.074,.151,.034,hardware);
 box('Intercom glass',.757,1.424,3.584,.038,.051,.006,bronze,false);
 box('Bike-side low plaster wall',2.02,.47,1.56,.28,.94,3.07,castConcrete);
 box('Coping cap on bike wall',2.02,.954,1.56,.35,.06,3.07,curb);
 box('Narrow parking cobbles',1.2,.012,1.55,1.4,.024,3.28,pavement,false);
 obstacles.push({x0:1.87,x1:2.18,z0:.045,z1:3.1},{x0:-2.08,x1:3.2,z0:3.62,z1:4});
 // Genuine facades with closed shutters, balcony railings, eaves and tiled roofs.
 const walls=[0xe7d9be,0xc9c8ba,0xdcd0c2,0xafb5b8,0xdac1a5];
 const roofs=[0x465468,0x384252,0x59616c,0x675659];
 function house(side,z,w,d,i){
  const x=side*(3.93+d/2);const H=4.10+seed(i)*1.65;
  const skin=mat('House plaster '+i,walls[i%walls.length]),roofMat=mat('Kiln grey roof '+i,roofs[i%roofs.length]);
  box('Two-story plaster house',x,H/2,z,d,H,w,skin);
  box('Lower plinth',x,.19,z,d+.12,.38,w+.1,castConcrete);
  if(i%3===1) {
   const cedar=mat('Deep cedar paneling',0x765e55), reeded=mat('Cedar dark gaps',0x514451);
   box('Cedar porch accent niche',side*3.912,1.77,z+w*.445,.076,2.77,.38,cedar);
   for(let k=0;k<9;k++)box('Narrow cedar-reed gap',side*3.87,1.77,z+w*.404+k*.042,.006,2.72,.008,reeded,false);
  } else if(i%3===2) {
   for(const s of [-1,1])box('Pale stucco vertical band',side*3.887,H*.51,z+s*w*.471,.042,H*.94,.079,white,false);
  }
  box('Horizontal upper floor cornice',side*3.914,H*.51,z,.092,.087,w+.09,eave);
  box('Dry eave beam',x,H-.055,z,d+.56,.113,w+.45,eave);
  const rr=.72;
  for(const s of [-1,1]){
   const plane=box('Pitched glazed roof',x+s*d*.249,H+rr*.50,z,Math.hypot(d/2+.295,rr),.11,w+.57,roofMat);
   plane.rotation.z=-s*Math.atan2(rr,d/2+.295);
   const strip=new T.CylinderGeometry(.046,.046,w+.61,8);
   for(let row=0;row<7;row++){
    const t=row/6,tx=x+s*(.095+(d/2+.19)*t),ty=H+rr*(1-t)+.07;
    const r=new T.Mesh(strip,roofMat);r.name='Rounded roof tile runs';r.rotation.x=Math.PI/2;r.position.set(tx,ty,z);r.castShadow=true;r.receiveShadow=true;root.add(r);
   }
  }
  tube('Glazed ridge cap',[[x,H+rr+.09,z-w*.57],[x,H+rr+.09,z],[x,H+rr+.09,z+w*.57]],slate,.105,6);
  const near=side*3.895;
  for(const gy of [1.51,H*.72])for(const dz of [-w*.25,w*.24]){
   const cz=z+dz,W=.86+seed(i,gy)*.35;
   box('Inset dark window casing',near,gy,cz,.089,1.01,W,bronze,false);
   box('Window glass and curtain palette',near-side*.049,gy,cz,.020,.88,W-.105,seed(i,dz)>.54?blueGlass:warm,false);
   box('Sliding window sash cross-piece',near-side*.065,gy,cz,.023,.023,W-.083,curb,false);
   box('Sliding window upright',near-side*.065,gy,cz,.023,.92,.034,curb,false);
   box('Painted window sill',near-side*.08,gy-.512,cz,.178,.059,W+.088,white);
   if((i+Math.round(gy*2)+Math.round(dz))%3===0)for(let k=0;k<10;k++)
    box('Narrow exterior shutter slat',near-side*.059,gy-.39+.084*k,cz+W*.24,.034,.024,W*.45,slate,false);
  }
  if(i%2===0){
   const a=H*.515, P=side*3.61;
   box('Projected residential balcony slab',P,a,z,.64,.101,w*.79,castConcrete);
   for(let k=0;k<9;k++)box('Balcony railing upright',side*3.33,a+.42,z-w*.38+k*w*.095,.031,.80,.03,steel);
   for(const h of [.08,.78])box('Balcony railing cap',side*3.33,a+h,z,.046,.038,w*.79,steel);
  }
  const ax=(i%2?.27:-.23)*w+z;
  box('Outdoor split AC',near-side*.19,.46,ax,.32,.43,.66,white);
  for(let i=0;i<7;i++)box('AC intake dark slot',near-side*.361,.315+i*.047,ax,.012,.022,.53,inlay,false);
  box('Painted vertical rainwater drain',near-side*.012,H*.5,z+w*.43,.06,H,.065,slate);
  tube('Outside condenser copper line under sleeve',[[near-side*.064,.6,ax],[near-side*.068,.83,ax+.14],[near-side*.064,1.10,ax+.19]],eave,.014,6);
  if(i%2===1){
   box('Baked clay planter foot',side*3.69,.10,z-w*.42,.29,.196,.63,mat('Terra-cotta planters',0xae7962));
   box('Planter soil',side*3.69,.199,z-w*.42,.237,.016,.559,soil,false);
   for(let k=0;k<11;k++){
    const a=k*2.4,r=.07+.08*seed(k,i),p=side*3.69+Math.cos(a)*r,q=z-w*.42+Math.sin(a)*r*2;
    const m=new T.Mesh(new T.IcosahedronGeometry(.095+seed(k,i)*.068,1),hedge);m.position.set(p,.235+seed(k,11)*.13,q);m.scale.set(.70,.9,1);m.castShadow=true;m.receiveShadow=true;root.add(m);
   }
  }
  obstacles.push({x0:side<0?-5.35:3.88,x1:side<0?-3.88:5.35,z0:z-w*.5-.21,z1:z+w*.5+.21});
 }
 for(let i=0;i<8;i++){
  const s=i%2?-1:1,k=Math.floor(i/2),zs=s==1?[.5,-7.05,-15.03,-21.21]:[-2.08,-7.96,-16.62,-22.36];
  house(s,zs[k]+(i===0?-3:0),i===0?3.35:4.45+seed(i)*.5,4.1+seed(i)*.72,i);
 }
 // Weathered fences, street lamps and actual sagging cables.
 const wire=mat('Thin black utility line',0x302c30);
 for(let k=0;k<4;k++){
  const z=2.8-k*8.1;
  cylinder('Tapered utility pole',-2.96,3.01,z,.075,.113,6.02,hardware);
  cylinder('Black protective pole base',-2.96,.31,z,.124,.12,.63,slate);
  box('Pole crossbar',-2.96,5.55,z,1.51,.074,.066,hardware);
  box('Porcelain insulator box',-3.30,5.68,z,.14,.173,.14,white);
  box('Streetlight arm',-2.59,4.27,z,.78,.072,.061,steel);
  box('Streetlight lens',-2.23,4.217,z,.23,.053,.19,white,false);
  if(k<3)for(let line=0;line<3;line++){
   const x=-3.38+.42*line,y=5.72+.11*line;
   tube('Suspended wires between two posts',[[x,y,z],[x+.045,y-.27,z-3.9],[x,y,z-8.1]],wire,.013,20);
  }
 }
 // Organic greens punctuate façades; batching leaf geometry keeps travel smooth.
 const leaves=[mat('Sunny leaf tips',0x87a450),mat('Spring green leaves',0x638544),mat('Deep green leaves',0x486947),mat('Blue forest leaves',0x3f6c61)];
 const bark=mat('Street tree bark',0x786b56);
 const foliageGeo=new T.IcosahedronGeometry(1,1), each=[];
 for(const [i,x,z,high] of [[0,2.93,-2.83,2.45],[1,-3.25,-5.66,2.87],[2,3.1,-11.2,2.78],[3,-3.11,-18.5,2.4],[4,3.33,-22.65,2.99],[5,-5.61,-29.2,4.31],[6,4.28,-28.6,4.34]]){
  cylinder('Tapered street tree trunk',x,high*.36,z,.053,.11,high*.72,bark);
  for(let k=0;k<4;k++){
   const a=k*2.4+.3*i,ex=x+Math.cos(a)*.68,ez=z+Math.sin(a)*.62,ey=high*.76+(k%2)*.24;
   tube('Angled woody branch',[[x,high*.48,z],[x+(ex-x)*.45,ey*.87,z+(ez-z)*.45],[ex,ey,ez]],bark,.045,6);
   for(let n=0;n<35;n++){
    const ga=n*2.399,sz=.135+.166*seed(n+i*18,k);const r=.59*Math.sqrt(seed(n+i*18,k+9));
    each.push([ex+r*Math.cos(ga),ey+(.25+.27*seed(n,k+17))*(n%3)-.18,ez+r*Math.sin(ga),sz*(.79+.65*seed(n,k)),sz*.79,n+i+k]);
   }
  }
  box('Square well under street tree',x,.029,z,1.18,.056,1.22,soil,false);
 }
 const dummy=new T.Object3D();
 leaves.forEach((m,j)=>{
  const vox=each.filter(v=>v[5]%4===j), mesh=new T.InstancedMesh(foliageGeo,m,vox.length);mesh.name='Sculpted roadside leaf clumps';
  for(const [i,v] of vox.entries()){const [x,y,z,w,h,k]=v;dummy.position.set(x,y,z);dummy.scale.set(w,h,w*.88);dummy.rotation.set(k*.72,k*.29,k*.93);dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix);}
  mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
 });
 const campusFrom=root.children.length, campusBoxes=obstacles.length;
 // A real school entrance, with gate posts, parked-side sliding fence and landscaping.
 const hillTexture=mat('Distant verdant hillside',0x94aa76);
 for(let i=0;i<20;i++){
  const h=3.9+3.1*seed(i,5);const m=new T.Mesh(new T.IcosahedronGeometry(1,2),hillTexture);
  m.name='Hillside behind the school roof';m.position.set(-19+i*2,1.85+2.2*seed(i,8),-41.3-4.6*seed(i,7));
  m.scale.set(3.3+1.3*seed(i,4),h,5.1);m.castShadow=false;root.add(m);
 }
 const brick=mat('School grey brick',0x8b887d);
 const sign=mat('School name enamel',0x233f50);
 box('School entry apron',0,.023,-27.87,5.2,.047,4.91,pavement,false);
 for(const s of [-1,1]){
  box('Solid school gate post',s*1.83,1.0,-27.34,.43,2,.53,brick);
  box('Chamfered-looking school gate coping',s*1.83,2.036,-27.34,.49,.107,.60,white);
  box('School wall plinth',s*3.83,.465,-27.43,3.42,.93,.39,brick);
  box('Wall cap',s*3.83,.941,-27.43,3.51,.10,.43,curb);
  for(let i=0;i<21;i++)box('Green painted school fence picket',s*(2.12+i*.151),1.39,-27.43,.032,.90,.039,steel,false);
  for(const y of [1.18,1.73])box('Fence rail',s*3.76,y,-27.43,3.35,.047,.073,steel,false);
  obstacles.push({x0:s<0?-5.2:1.60,x1:s<0?-1.60:5.2,z0:-27.65,z1:-27.09});
 }
 box('School building across the yard',.67,2.34,-36.62,13.05,4.68,4.73,white);
 box('School upper cornice',.67,4.71,-36.62,13.4,.28,5.04,steel);
 for(const y of [1.19,3.48])for(let k=0;k<9;k++){
  const x=-4.94+1.29*k;
  box('School classroom sash',x,y,-34.24,1.08,1.00,.06,blueGlass,false);
  box('School classroom mullion',x,y,-34.2,.05,1.03,.028,white,false);
 }
 box('School entry sign',-1.83,1.468,-27.044,.287,.807,.018,sign,false);
 if(typeof document!=='undefined'){
  const c=document.createElement('canvas');c.width=128;c.height=352;const cx=c.getContext('2d');
  cx.fillStyle='#334c56';cx.fillRect(0,0,128,352);cx.strokeStyle='#c4d6c8';cx.lineWidth=4;cx.strokeRect(7,7,114,338);
  cx.textAlign='center';cx.fillStyle='#e3ebd4';cx.font='bold 40px sans-serif';
  for(const [i,k] of [...'青葉高校'].entries())cx.fillText(k,64,81+i*66);
  const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const label=new T.Mesh(new T.PlaneGeometry(.267,.784),new T.MeshBasicMaterial({map:tx}));
  label.name='Aoba High School enamel typography';label.position.set(-1.83,1.468,-27.03);root.add(label);
 }
 if(extended){
  for(const o of root.children.slice(campusFrom)){o.position.x-=30;o.position.z-=9;}
  for(const b of obstacles.slice(campusBoxes)){b.x0-=30;b.x1-=30;b.z0-=9;b.z1-=9;}
  addCommuteNeighborhood(T,root,{mat,box,tube,cylinder,seed,asphalt,pavement,paint,curb,bronze,steel,white,slate,soil});
  // The local lane ends after the turn; railroad-height retaining is decorative.
  box('Old lane end retaining wall',0,1.12,-17.70,8.42,2.24,.32,castConcrete);
  for(let k=0;k<17;k++)box('Retaining seam',-4.1+k*.51,1.10,-17.527,.017,2.10,.006,inlay,false);
  box('Coping above old lane',0,2.26,-17.72,8.50,.08,.44,curb);
 }
 // Static pieces batch by material without losing the separate instanced greens.
 // Obstacle shapes and interaction anchors above remain independent of draw meshes.
 const groups=new Map();
 root.updateMatrixWorld(true);
 for(const o of root.children) {
  if(!o.isMesh||o.isInstancedMesh)continue;
  const k=o.material.uuid+':'+Number(o.castShadow)+Number(o.receiveShadow);
  if(!groups.has(k))groups.set(k,[]);groups.get(k).push(o);
 }
 for(const list of groups.values()){
  if(list.length<3)continue;
  const packed=list.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);return g;});
  const combined=mergeGeometries(packed);
  if(combined){
   const m=new T.Mesh(combined,list[0].material);m.name='Static street / '+list[0].material.name;
   m.castShadow=list[0].castShadow;m.receiveShadow=list[0].receiveShadow;
   m.userData.parts=list.map(o=>o.name);root.add(m);list.forEach(o=>o.removeFromParent());
  }
  packed.forEach(g=>g.dispose());
 }
 return {root,entrance:{x:0,z:2,y:0},bike:{x:1.2,z:1.2,y:0},school:{x:0,z:-27,y:0},bounds:{minX:-5,maxX:5,minZ:-30,maxZ:4},obstacles,...(extended?commuteLayout:{})};
}
