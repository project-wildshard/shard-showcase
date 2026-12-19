import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {texture, illustration, hash, noise} from './materials.mjs';
import {buildBed} from './bed.mjs';
import {buildStudy} from './study.mjs';
import {buildDressing} from './dressing.mjs';
import {createThresholdBook} from './book.mjs';

export function buildStudyLayout(T, room, p, i){
 const mat=(color,roughness=.8,extras={})=>new T.MeshStandardMaterial({color,roughness,...extras});
 const solid=(name,geometry,material,x,y,z,parent=room)=>{
  const m=new T.Mesh(geometry,material);m.name=name;m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
 };
 const b=(name,w,h,d,x,y,z,m,parent=room,r=0)=>solid(name,r?new RoundedBoxGeometry(w,h,d,2,Math.min(r,w*.45,h*.45,d*.45)):new T.BoxGeometry(w,h,d),m,x,y,z,parent);
 const vec=(x,y,z)=>new T.Vector3(x,y,z);
 const post=(name,a,c,r,m,parent=room)=>{
  const q=vec(...a),v=vec(...c),d=v.clone().sub(q),h=d.length(),center=q.clone().addScaledVector(d,.5);
  const o=solid(name,new T.CylinderGeometry(r,r,h,9),m,...center.toArray(),parent);o.quaternion.setFromUnitVectors(vec(0,1,0),d.normalize());return o;
 };
 const canvas=(n,fn)=>{
  const c=document.createElement('canvas');c.width=c.height=n;
  const ctx=c.getContext('2d'),pixels=ctx.createImageData(n,n);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const g=fn(x/n,y/n);const k=4*(x+y*n);
   pixels.data[k]=pixels.data[k+1]=pixels.data[k+2]=g;pixels.data[k+3]=255;
  }
  ctx.putImageData(pixels,0,0);
  const t=new T.CanvasTexture(c);t.anisotropy=8;return t;
 };
 const relative=(hex,amount)=>new T.Color(hex).multiplyScalar(amount);
 const oakColor=()=>canvas(256,(u,v)=>{
  const knot=Math.exp(-((u-.63)**2*106+(v-.48)**2*38));
  const warped=v+.016*Math.sin(u*11)+.046*knot;
  const stripe=noise(u*3.2,warped*54);
  const pores=Math.pow(noise(u*23,warped*156),6);
  return 205+28*stripe-37*pores+9*Math.sin(warped*188+noise(u*3,warped*24)*2);
 });
 const woodTex=i===1?oakColor():texture('oak',256),woodFloor=woodTex.clone();woodFloor.needsUpdate=true;
 if(i===1)woodFloor.colorSpace=woodTex.colorSpace=T.SRGBColorSpace;
 const woodBump=i===1?canvas(128,(u,v)=>136+48*noise(u*6,v*72)+23*noise(u*45,v*117)):null;
 const honey=new T.Color(p.wood).lerp(new T.Color(0xe8c49a),i===1?.21:.30);
 const wood=mat(honey,i===1?.63:.74,{map:i===3?null:woodTex,bumpMap:woodBump,bumpScale:.009});
 const trim=mat(relative(p.wood,.72),.72,{map:i===3?null:woodTex});
 const wall=mat(p.wall,.94,{map:i===0||i===3?null:texture('wall',256)});
 const floorTone=[0x9c735d,0xc69a68,0xd6c1a5,0xbb8153][i];
 const floorMat=Array.from({length:11},(_,j)=>mat(relative(floorTone,[.83,.76,.88,.78][i]+j*[.032,.040,.020,.040][i]),
  [.61,.68,.86,.92][i],{map:i===3?null:woodFloor,bumpMap:woodBump,bumpScale:.006}));
 const rail=mat(p.metal,.54,{metalness:.31}),white=mat(0xd9d4bf,.72);
 const glass=new T.MeshBasicMaterial({color:0xbfd8e9,opacity:.027,transparent:true,depthWrite:false,side:T.DoubleSide});
 b('Floor structure',4.43,.13,4.50,0,-.087,0,trim);
 const count=[34,19,26,13][i],step=4.38/count;
 for(let a=0;a<count;a++){
  let z=-2.20,j=0;
  while(z<2.20-.003){
   const len=Math.min(2.20-z,[.66,1.15,.46,1.62][i]+[.94,1.15,.82,1.24][i]*hash(a,j));
   const g=hash(a+60,j),o=b('Floorboard',step-.0015,.019,Math.max(.001,len-.002),-2.19+step*(a+.5),-.010,z+len*.5,floorMat[Math.floor(g*11)]);
   o.castShadow=false;z+=len;j++;
  }
 }
 for(const x of [-2.20,2.20]){
  b('Full-depth interior side wall',.116,2.60,4.55,x,1.30,-.015,wall);
  b('Ash skirting',.021,.090,4.36,x*.972,.047,-.015,trim);
  if(i===2){
   const face=mat(0xd6cddb,.97),railMat=mat(0xe6dfe5,.83);
   b('Lavender lower plaster panel',.009,.67,4.34,x*.972,.391,-.015,face);
   b('Rounded birch dado cap',.028,.046,4.34,x*.969,.739,-.015,railMat,room,.009);
  }
 }
 b('Rear sill wall',4.42,.87,.13,0,.435,-2.22,wall);
 b('Rear window header',4.42,.19,.13,0,2.505,-2.22,wall);
 for(const x of [-1.94,1.93])b('Rear wall jamb',.52,1.54,.13,x,1.64,-2.22,wall);
 b('Ceiling',4.43,.13,4.52,0,2.66,-.01,mat(0xece2ce));
 b('Front left wall',1.66,2.60,.13,-1.365,1.30,2.20,wall);
 b('Front right wall',1.66,2.60,.13,1.365,1.30,2.20,wall);
 b('Front doorway header',1.08,.53,.13,0,2.335,2.20,wall);
 for(const x of [-.53,.53])b('Veneered doorway jamb',.043,2.083,.23,x,1.045,2.19,trim);
 const door=new T.Group();door.position.set(-.51,0,2.14);door.rotation.y=1.76;room.add(door);
 b('Slab door',.96,2.04,.045,.482,1.03,0,wood,door,.010);
 b('Recessed grain panel',.79,1.75,.015,.483,1.05,.025,trim,door,.006);
 b('Hall return wall',1.66,2.59,.12,-.01,1.296,2.96,mat(i===2?0xbeb2bc:0xa89584));
 b('Hall closet recessed panel',.53,1.99,.024,.16,1.00,2.89,wood,room,.010);
 b('Hall wood floor',1.62,.040,.78,0,-.020,2.57,trim);
 for(const x of [-.75,.75])b('Hall side reveal',.081,2.60,.82,x,1.304,2.58,wall);
 b('Hall threshold',1.06,.012,.052,0,.006,2.198,white);
 b('Steel lever plate',.044,.139,.016,.885,.98,.034,rail,door,.003);
 b('L-shaped door handle',.124,.022,.043,.841,.993,.073,rail,door,.007);
 // Each room looks onto its own neighborhood through a different assembly.
 // The surrounding wall aperture is a common dimension for matched cameras.
 const skins=[
  {name:'Deep graphite sliding sash',split:[-1.648,.047,1.648],z:-2.234,edge:.033,bottom:.915,top:2.397,sill:.268},
  {name:'Timber twin casement',split:[-1.641,0,1.641],z:-2.216,edge:.058,bottom:.930,top:2.378,sill:.314},
  {name:'Pale slender French casements',split:[-1.648,-.107,.097,1.648],z:-2.259,edge:.023,bottom:.910,top:2.410,sill:.228},
  {name:'Cobalt asymmetric slide',split:[-1.646,-.204,1.646],z:-2.266,edge:.052,bottom:.919,top:2.388,sill:.203}
 ];
 const w=skins[i],span=w.top-w.bottom, midY=(w.top+w.bottom)*.5;
 const sash=i===1?wood:i===2?mat(0xa6a4b4,.60,{metalness:.18}):rail;
 const highlight=i===1?trim:i===2?mat(0xd2c7ce,.54):mat(i===0?0x5a6470:0x7b8ba0,.52,{metalness:.22});
 b(w.name+' · eased room-side sill',3.49,.045,w.sill,0,.878,-2.176,wood,room,!i?.004:.009);
 for(const y of [w.bottom,w.top]){
  b(w.name+' · horizontal rail',3.34,i===1?.060:.039,.083,0,y,w.z,sash,room,.004);
  b(w.name+' · glazing bead',3.31,.009,.015,0,y+(y===w.top?-.028:.027),w.z+.051,highlight,room,.002);
 }
 for(let k=0;k<w.split.length;k++){
  const x=w.split[k];
  b(w.name+' · jamb or meeting stile',w.edge,span,.086,x,midY,w.z,sash,room,i===1?.006:.002);
  if(k>0&&k<w.split.length-1)b(w.name+' · inner sightline',.009,span-.060,.012,x+w.edge*.52,midY,w.z+.040,highlight);
 }
 for(let k=1;k<w.split.length;k++){
  const l=w.split[k-1],r=w.split[k],innerZ=w.z+(i===0&&k===2?.025:0);
  const g=solid(w.name+' · near-clear glazing',new T.PlaneGeometry(r-l-w.edge,span-.056),glass,(l+r)*.5,midY,innerZ);
  g.castShadow=false;
  if(i===1){
   // Brass coupled pivots; real leaves are separately framed and hinged.
   const hingeX=(k===1?l:r)+(k===1?.041:-.041);
   for(const y of [1.116,2.164])post('Crafted visible brass hinge pivot',[hingeX,y-.027,w.z+.052],[hingeX,y+.027,w.z+.052],.010,mat(0xa67d45,.46,{metalness:.55}));
   b('Timber casement lower joinery rail',r-l-w.edge,.046,.053,(l+r)/2,1.137,w.z+.005,sash,room,.004);
  }
 }
 const X=w.split[1];
 for(const x of i===1?[X-.109,X+.109]:i===2?[-.175,.165]:[X+.063]){
  const handle=mat(i===1?0xa98451:i===2?0xdad3c8:0xabb4c0,.41,{metalness:.4});
  b(w.name+' · lock escutcheon',.022,.082,.014,x,1.403,w.z+.053,sash,room,.004);
  post(w.name+' · latch lever',[x,1.428,w.z+.06],[x+(i===1?.047:.036),1.432,w.z+.09],.007,handle);
 }
 // Balcony guard casts its own grid into the room and provides near parallax.
 b('Balcony apron',3.75,.10,.83,0,.09,-2.74,mat(p.haze??0x8d8170));
 for(const y of [.73,.98])b('Balcony powder-coated horizontal rail',3.69,.036,.043,0,y,-3.03,rail);
 for(let z=0;z<19;z++)b('Balcony rail vertical',.024,.49,.024,-1.80+.20*z,.70,-3.03,rail);
 // Cut four different curtain patterns and shape their gathered fullness.
 // Linings, tapes and hems are kept in world space, not drawn onto glass.
 const fabric=texture('cloth',128);
 const curtainMat=mat(p.curtain,[.94,.97,.91,.95][i],{map:fabric,bumpMap:fabric,bumpScale:[.001,.0018,.0007,.0009][i],vertexColors:true,side:T.DoubleSide});
 const sheerMat=mat(p.sheer,.94,{map:fabric,side:T.DoubleSide,transparent:true,opacity:[.59,.66,.47,.58][i],depthWrite:false,emissive:p.sheer,emissiveIntensity:.17,vertexColors:true});
 const rodMat=i===1?mat(0x655042,.61,{metalness:.32}):i===2?mat(0x99827b,.54,{metalness:.34}):rail;
 post('Curtain rod',[-1.98,2.462,-2.054],[1.98,2.462,-2.054],i===1?.018:.014,rodMat);
 for(const side of [-1,1]){
  const cap=solid('Curtain rod shaped finial',new T.SphereGeometry(i===1?.028:.022,16,10),rodMat,side*1.989,2.462,-2.054);cap.scale.x=i===2?1.46:1.12;
 }
 function coverPoint(side,sheer,u,v){
  const z0=sheer?-2.113:-2.055;
  const cycles=sheer?[4.3,4,3.5,4.4][i]:[5.4,4.1,4.7,5.2][i];
  const phase=2*Math.PI*u*cycles+.32*Math.sin(v*3.45)+.21*Math.sin(u*17+side)+side*.12;
  let fold=Math.sin(phase);
  if(i===3&&!sheer)fold=Math.asin(.96*fold)*.73;
  const swing=Math.sin(Math.PI*v),weight=v*v;
  const pinch=i===2&&!sheer?Math.exp(-((v-.70)**2)/.039):0;
  const start=sheer?[1.34,1.35,1.35,1.36][i]:[1.85,1.86,1.85,1.86][i];
  const width=sheer?[.34,.31,.30,.32][i]:[.54,.53,.55,.49][i];
  const spread=sheer?[-.005,.022,.013,-.006][i]:[.012,.037,.022,.008][i];
  const x0=start-u*width+spread*weight+.019*Math.sin(u*10+side)*swing;
  const x=(x0*(1-.30*pinch)+1.585*.30*pinch)+.013*fold*swing;
  const hem=[.014,.024,.020,.012][i]*weight*weight*Math.sin(9*u+side)+.008*fold*weight;
  const y=2.430-v*(1.48+(sheer?.005:.002))+hem;
  const depth=sheer?[.024,.026,.021,.023][i]:[.038,.050,.047,.046][i];
  const z=z0+depth*fold*(1+.21*weight-.28*pinch)+[.008,.023,.029,.009][i]*swing;
  return [side*x,y,z];
 }
 const dye=new T.Color();
 const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b);
 for(const side of [-1,1])for(const sheer of [false,true]){
  const mat0=sheer?sheerMat:curtainMat,N=70,M=60,ps=[],us=[],ix=[],rgb=[];
  for(let a=0;a<=N;a++)for(let q=0;q<=M;q++){
   const u=a/N,v=q/M;
   ps.push(...coverPoint(side,sheer,u,v));us.push(u,v);
   const stroke=(x,c,w)=>1-smooth(w,w*1.65,Math.abs(x-c));
   const hem=stroke(v,.975,.008), fleck=.055*(hash(a,Math.floor(q/4))-0.5);
   dye.setScalar(.963+fleck);
   if(sheer){const yarn=stroke((u*9)%1,.58,.085);dye.multiplyScalar(.96-.14*yarn-.08*hem);}
   else if(i===0){const band=stroke(v,.884,.017)+stroke(v,.932,.010);dye.lerp(new T.Color(1,.71,.50),Math.min(1,band)*.71).multiplyScalar(1+band*.89);}
   else if(i===1){const thread=stroke((u*16)%1,.50,.10);dye.multiplyScalar(.91+.19*thread+.06*hem);}
   else if(i===2){const stems=stroke((u*3.2+Math.sin(v*6+side)*.21)%1,.48,.030)*(1-smooth(.74,.97,v));dye.lerp(new T.Color(.78,.87,1),.53*stems).multiplyScalar(1+.16*stems);}
   else{const band=stroke(v,.950,.021);dye.multiplyScalar(1+.27*band);}
   rgb.push(...dye.toArray());
   if(a<N&&q<M){const f=a*(M+1)+q;ix.push(f,f+1,f+M+1,f+1,f+M+2,f+M+1);}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(ps,3)).setAttribute('uv',new T.Float32BufferAttribute(us,2)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(ix);g.computeVertexNormals();
  const c=solid(sheer?'Translucent folded lining':['Graphic indigo drape','Deep folded teal linen','Gathered lavender cotton','Straight cobalt box pleats'][i],g,mat0,0,0,0);c.castShadow=!sheer;
  if(!sheer){
   const tone=new T.Color(p.curtain).multiplyScalar(i===1?.76:1.10),edgeMat=mat(tone,.95);
   const hem=(f,name,r)=>{const ps=Array.from({length:55},(_,j)=>vec(...f(j/54)));return solid(name,new T.TubeGeometry(new T.CatmullRomCurve3(ps),54,r,5),edgeMat,0,0,0);};
   hem(u=>coverPoint(side,false,u,1),'Weighted folded lower hem',i===1?.006:.004);
   hem(v=>coverPoint(side,false,1,v),'Turned inner curtain edge',.004);
   for(let j=0;j<(i===1?6:5);j++){
    const u=j/(i===1?5:4),[x,y,z]=coverPoint(side,false,u,0);
    if(i===3)b('Curtain carrier beneath slim rail',.020,.036,.013,x,2.452,z,rodMat,room,.003);
    else{
     const ring=solid('Decorative curtain ring',new T.TorusGeometry(i===1?.021:.018,.003,6,16),rodMat,x,2.451,-2.054);ring.rotation.y=Math.PI/2;
     b('Folded curtain hanging tab',.018,.032,.010,x,y+.007,z,edgeMat,room,.003);
    }
   }
  }
 }
 const bed=buildBed(T,room,{rug:false,style:i,colors:p.bedColors??[p.duvet,p.wood]});
 bed.position.set(-.18,0,.05);bed.scale.set(1.11,1.12,1.19);
 // Right wall worktop and fitted full-height bookshelf, all hand-sized furniture.
 if(i===0){
  for(const z of [-2.096,.658])for(const x of [-2.052,-.969])b('Urban dark square bed foot',.048,.184,.051,x,.095,z,rail);
 }else if(i===1){
  for(const x of [-2.037,-.999])b('Crafted honey oak bedpost',.088,.806,.084,x,.405,-2.094,wood,room,.018);
  b('Crafted lower foot rail',1.17,.105,.095,-1.55,.226,.588,wood,room,.023);
 }else if(i===2){
  const points=[];
  for(let j=0;j<8;j++){const x=-2.09+j*.161;points.push([x,.776+.102*Math.sin(Math.PI*j/7),-2.090]);}
  const curve=new T.CatmullRomCurve3(points.map(a=>vec(...a)));
  solid('Lavender curved bentwood bed crown',new T.TubeGeometry(curve,36,.027,8,false),wood,0,0,0);
  for(let j=1;j<7;j++)post('Lavender headboard slim spindle',[points[j][0],.574,-2.09],points[j],.011,trim);
 }else{
  b('Cel angular full-width headrail',1.18,.094,.062,-1.546,.753,-2.087,wood,room,.003);
  for(const x of [-2.093,-1.000])b('Cel lacquered angular headpost',.048,.811,.049,x,.408,-2.082,trim);
 }
 const n=i===1?.025:i===2?.015:.007;
 if(i===3){
  // Bold cel: a single ash slab and visible bent-steel trestle frame leave
  // an open silhouette on the window end, unlike the twin-pedestal desk.
  const iron=mat(0x4a5360,.51,{metalness:.35});
  const edge=mat(new T.Color(0xd7a66e),.78,{map:woodTex});
  b('Cel ash desktop | broad plank',.83,.059,2.57,1.681,.746,-.446,wood,room,.005);
  b('Exposed squared maple lipping',.018,.046,2.53,1.260,.749,-.446,edge,room,.004);
  b('Near single pedestal in solid tanoak',.737,.68,.64,1.716,.349,.543,trim,room,.008);
  for(let q=0;q<4;q++){
   const y=.122+q*.150;
   b('Cel pedestal flat ash drawer',.023,.136,.60,1.336,y,.543,wood,room,.005);
   b('Cel recessed black pull',.013,.018,.132,1.321,y+.024,.543,iron,room,.0025);
  }
  b('Open table end near the window | steel rail',.728,.065,.038,1.681,.674,-1.484,iron,room,.003);
  for(const x of [1.345,2.008]){
   const x0=x+(x-1.677)*.107;
   post('Cel angled open trestle leg',[x0,.022,-1.520],[x,.692,-1.484],.018,iron);
   b('Rubber desk foot',.052,.014,.055,x0,.010,-1.521,iron,room,.003);
  }
  b('Cel trestle knee brace',.702,.028,.026,1.676,.205,-1.514,iron);
  b('One shallow stationery drawer, not a second pedestal',.57,.104,.48,1.564,.662,-.102,trim,room,.004);
  b('Stationery drawer flush face',.019,.092,.46,1.269,.664,-.102,wood,room,.004);
  b('Floating desk back stretcher',.045,.059,2.48,2.067,.57,-.451,iron,room,.003);
 }else if(i===0){
  const graphite=mat(0x384352,.48,{metalness:.32}),feet=mat(0x222a33,.92);
  b('Urban graphite desk | thin painted-plywood slab',.826,.034,2.56,1.681,.761,-.446,graphite,room,.005);
  b('Exposed amber laminate surface',.82,.013,2.553,1.679,.776,-.445,trim,room,.002);
  for(const z of [-1.59,.70]){
   // Long punched corner posts and open floor, rather than a wooden cabinet at each end.
   for(const x of [1.314,2.026]){
    b('Urban square-section folded steel leg',.034,.697,.040,x,.382,z,graphite,room,.004);
    b('Rubber vibration isolator',.048,.021,.049,x,.023,z,feet,room,.005);
   }
   for(const y of [.693,.19])b('Urban end frame welded cross tube',.73,.031,.035,1.668,y,z,graphite,room,.004);
  }
  b('Urban floating steel drawer casing',.62,.275,.531,1.713,.562,.365,graphite,room,.008);
  for(let j=0;j<2;j++){
   const y=.500+j*.123;
   b('Industrial shadow-gap drawer front',.024,.108,.492,1.387,y,.365,graphite,room,.006);
   b('Bright pressed drawer inlay',.012,.031,.18,1.371,y+.013,.365,feet,room,.004);
  }
  b('Under-desk rear cable chase',.077,.088,2.19,2.018,.633,-.48,graphite,room,.007);
 }else if(i===2){
  const ash=mat(0xd3ae8d,.74,{map:woodTex}),panel=mat(0xbeadbc,.83);
  const top=new T.Shape();
  top.moveTo(1.36,-1.727);top.lineTo(2.099,-1.727);top.lineTo(2.099,.838);top.lineTo(1.504,.838);
  top.quadraticCurveTo(1.26,.838,1.26,.632);top.lineTo(1.26,-1.499);top.quadraticCurveTo(1.26,-1.711,1.36,-1.727);
  const g=new T.ExtrudeGeometry(top,{depth:.04,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.006,bevelThickness:.006,curveSegments:20});
  g.rotateX(Math.PI/2);
  solid('Lavender rounded-end writing desk',g,ash,0,.766,0);
  for(const z of [-1.39,.575])for(const x of [1.384,1.972]){
   const v=x-1.68,w=z+.43;post('Lavender tapered splayed dowel',[x+v*.16,.016,z+w*.065],[x,.744,z],.018,ash);
  }
  b('Pale floating stationery drawer',.57,.143,.503,1.72,.670,.420,panel,room,.020);
  b('Rounded lip grip on stationery drawer',.022,.025,.242,1.427,.669,.42,ash,room,.009);
  b('Lavender thin rear apron',.035,.122,1.99,2.018,.699,-.452,ash,room,.015);
 }else{
  b('Crafted solid assembled oak top',.83,.055,2.57,1.681,.746,-.446,wood,room,n);
  for(const z of [-1.34,.552]){
   b('Crafted cabinet frame',.738,.68,.66,1.719,.351,z,trim,room,n);
   for(let q=0;q<4;q++){
    const y=.127+q*.150;
    b('Dovetail drawer face',.024,.136,.609,1.337,y,z,wood,room,n*.7);
    b('Flush routed drawer pull',.020,.019,.135,1.313,y+.023,z,rail,room,.003);
   }
  }
  b('Desk back apron',.059,.16,2.49,2.072,.625,-.447,trim);
 }
 // The four rooms store the same school things differently. Each case has
 // its own supports, shelf spans and sections of deliberately empty wall.
 const shelf=(name,z,span,y,depth=.39,m=wood)=>b(name,depth,.042,span,2.128-depth*.5,y,z,m,room,n);
 const end=(name,z,low,high,depth=.365,m=wood)=>b(name,depth,high-low,.038,2.119-depth*.5,(low+high)*.5,z,m,room,n);
 const back=(name,z,span,low,high,m=trim)=>b(name,.024,high-low,span,2.108,(low+high)*.5,z,m);
 let bays;
 if(i===0){
  const enamel=mat(0x3a414a,.57,{metalness:.29});
  for(const z of [-.81,.72]){
   b('Folded steel adjustable shelf rail',.037,1.265,.039,2.091,1.75,z,enamel,room,.003);
   for(let j=0;j<19;j++)b('Recess in punched rack upright',.001,.014,.011,2.071,1.14+.064*j,z,rail);
  }
  for(const [z,w,y] of [[-.076,1.60,1.126],[.21,1.01,1.506],[-.076,1.60,1.842],[.08,1.35,2.136]]){
   shelf('Open graphite-backed ash plank',z,w,y,.332);
   for(const tip of [z-w*.43,z+w*.43])post('Cantilevered steel diagonal brace',[2.095,y-.118,tip],[1.83,y-.025,tip],.009,enamel);
  }
  bays=[[-.64,5,1.147],[.28,6,1.147],[-.22,8,1.527],[-.72,7,1.863],[.26,5,1.863]];
 }else if(i===1){
  end('Carpentered deep oak case at window',-.88,.805,2.467,.387);
  end('Carpentered deep oak case at entry',.893,.805,2.467,.387);
  back('Inset grain back panel',.006,1.75,.902,2.467);
  for(const y of [.982,1.388,1.765,2.136,2.467]){
   shelf('Rounded bullnose oak shelf',.006,1.80,y,.393);
   b('Raised oak nose profile',.029,.034,1.77,1.73,y,.006,wood,room,.014);
  }
  end('Short cubby partition',.18,1.405,1.746,.34);
  bays=[[-.77,8,1.003],[.21,6,1.003],[-.75,6,1.409],[.31,5,1.409],[-.18,9,1.786],[-.74,7,2.157]];
 }else if(i===2){
  const lilac=mat(0xbdb5c5,.75);
  for(const [z,w,y] of [[-.13,1.33,1.02],[.29,1.11,1.405],[-.25,1.11,1.775],[.15,1.37,2.136]])shelf('Staggered curved-edge birch ledge',z,w,y,.342);
  end('Pale inset box vertical',-.80,1.00,1.80,.344,lilac);
  end('Pale inset box vertical',.15,1.02,1.77,.344,lilac);
  back('Lavender mat inside offset shelf box',-.32,.97,1.04,1.775,lilac);
  bays=[[-.69,8,1.041],[.34,6,1.426],[-.73,6,1.796]];
 }else{
  end('Squared bookcase upright',.886,.802,2.504,.39);
  end('Upper shelf floating end plate',-.84,1.65,2.504,.39);
  back('Upper stepped-case inlay',.006,1.71,1.65,2.49);
  for(const y of [1.654,2.136,2.484])shelf('Cel cut maple plank',.006,1.77,y,.39);
  shelf('Slim raised file ledge',.47,.78,1.186,.32);
  bays=[[.20,7,1.207],[-.72,9,1.675],[.22,7,1.675],[-.74,6,2.157]];
 }
 const books=[0xded5b0,0x356d7b,0x96735e,0x405d86,0x995341,0x5a6358,0xc9b684,0x746e88].map(c=>mat(c,.88));
 for(const [t,[start,count,y]] of bays.entries()){
  let z=start;
  for(let k=0;k<count;k++){
   const w=.019+.028*hash(k+1,t+i),h=.115+.106*hash(k+14,t+i),d=.101+.043*hash(k+8,t);
   z+=w*.5;
   const g=new T.Group();g.position.set(i===2?1.883:1.855,y,z);room.add(g);
   b('Individually bound notebook',d,h,w,0,h*.5,0,books[(k+t*3+i)%books.length],g,.002);
   b('Recessed pages',d-.012,h-.009,w*.72,.006,h*.5,0,white,g,.001);
   for(const labelY of [.026,h-.035]){
    b('Spine foil decoration',.0015,.005,w*.66,-d*.5-.0008,labelY,0,white,g);
   }
   if(k===count-1&&count>5)g.rotation.x=.08*(t%2?1:-1);
   z+=w*.5+.006;
  }
 }
 const paperBox=mat(i===0?0x8f969d:i===1?0xc69967:i===2?0xa49ab6:0xaab09b,.78);
 for(const [z,y] of (i===0?[[.33,1.527]]:i===1?[[.47,1.786]]:i===2?[[.41,2.157]]:[[-.135,1.675]])){
  if(i===3){
   for(let j=0;j<4;j++)b('Horizontal manga volume',.162,.019,.245,1.912,y+.011+j*.022,z+.01*j,books[(j*2+1)%8],room,.002);
  }else{
   b('Paper stationery box',.204,.114,.259,1.914,y+.057,z,paperBox,room,.006);
   b('Lift-off stationery box lid',.220,.026,.276,1.914,y+.113,z,paperBox,room,.004);
   b('Small metal label holder',.006,.033,.086,1.811,y+.061,z,rail,room,.002);
   b('Paper label insert',.001,.021,.073,1.807,y+.061,z,white);
  }
 }
 const study=buildStudy(T);
 const reloc=(name,x,z,y=null,rot=-Math.PI/2)=>{
   const o=study.getObjectByName(name);if(!o)return;
   room.add(o);o.position.x=x;o.position.z=z;if(y!==null)o.position.y=y;o.rotation.y+=rot;
 };
 reloc('Open exercise notebook with pencil marks',1.56,-.18,.778);
 reloc('Fold-flat wired headphones',1.601,-.743,.781);
 reloc('Compact independent alarm clock',1.94,-1.43,.79);
 reloc('School daypack | twill & webbing',-.754,-1.83,.018,.23);
 // Four functional desk lamps, each designed with its own structure,
 // sculpted shade cavity, wire and warm spot aimed at the work surface.
 const lamp=new T.Group();lamp.name=['Graphite and cream architect lamp','Teal banker lamp','Porcelain lilac cone table lamp','Cobalt folded task lamp'][i];
 lamp.position.set(1.908,.774,-1.286);room.add(lamp);
 const shell=mat([0xe0d1b3,0x317b78,0xbab0d9,0x344e91][i],i===1?.32:.50,{metalness:i===1?.21:.09});
 const hardware=mat([0x3f454e,0xb18a58,0xb2a6b8,0x3d4559][i],.38,{metalness:.48});
 const diffuser=mat(0xffdfad,.38,{emissive:0xffc47d,emissiveIntensity:.92});
 const cyl=(name,r1,r2,h,x,y,z,m,segments=30)=>solid(name,new T.CylinderGeometry(r1,r2,h,segments),m,x,y,z,lamp);
 const curveLamp=(name,ps,r,m)=>solid(name,new T.TubeGeometry(new T.CatmullRomCurve3(ps.map(v=>vec(...v))),24,r,8),m,0,0,0,lamp);
 const shade=(profile,head,throwDir,details)=>{
  const pod=new T.Group();pod.position.set(...head);
  pod.quaternion.setFromUnitVectors(vec(0,-1,0),vec(...throwDir).normalize());lamp.add(pod);
  const points=profile.map(v=>new T.Vector2(...v));
  solid('Continuous shade wall and folded lip',new T.LatheGeometry(points,details),shell,0,0,0,pod);
  solid('Recessed warm glass lens',new T.CylinderGeometry(profile[0][0]*.89,profile[0][0]*.89,.007,details),diffuser,0,.018,0,pod);
  const beam=new T.SpotLight([0xffca88,0xffd39b,0xffd9ad,0xffc787][i],[1.55,1.22,1.15,1.56][i],.79,.71,.6,2);
  beam.name='Study lamp warm cone';beam.position.set(0,.021,0);beam.target.position.set(0,-1,0);pod.add(beam,beam.target);
  return pod;
 };
 if(i===0){
  b('Weighted architect foot',.154,.023,.128,0,.013,0,hardware,lamp,.013);
  const A=[0,.027,0],B=[.006,.245,-.030],C=[-.215,.366,.036],D=[-.290,.341,.059];
  for(const z of [-.017,.017]){
   for(const [j,[from,to]] of [[A,B],[B,C]].entries()){
    post(j?'Paired upper arm':'Paired lower arm',from.map((v,k)=>k===2?v+z:v),to.map((v,k)=>k===2?v+z:v),.008,shell,lamp);
   }
  }
  for(const [x,y,z] of [A,B,C])post('Exposed barrel pivot',[x,y,z-.031],[x,y,z+.031],.019,hardware,lamp);
  post('Short swivel joint',C,D,.010,hardware,lamp);
  const pod=shade([[.072,0],[.075,.005],[.069,.025],[.042,.068],[.021,.085],[.018,.078],[.037,.058],[.066,.008]],[-.320,.274,.073],[-.49,-1,.17],42);
  const orange=mat(0xb8582b,.54);
  for(const x of [-.012,0,.012])b('Orange enamel accent',.006,.021,.0015,x,.048,.049,orange,pod,.001);
 }else if(i===1){
  cyl('Weighted bronze plinth',.072,.081,.020,0,.013,0,hardware);
  cyl('Turned bronze collar',.028,.037,.022,0,.035,0,hardware);
  curveLamp('Swept brass banker neck',[[0,.039,0],[0,.188,-.008],[-.035,.263,.002],[-.108,.263,.012]],.012,hardware);
  const pod=shade([[.068,0],[.073,.007],[.068,.036],[.052,.056],[.021,.063],[.018,.058],[.044,.047],[.062,.006]],[-.117,.216,.023],[-.26,-1,.11],42);
  pod.scale.set(1,1,1.63);
  for(const z of [-.090,.090])solid('Brass end cap',new T.SphereGeometry(.019,18,12),hardware,0,.035,z,pod);
 }else if(i===2){
  const body=mat(0xc3aece,.35);
  solid('Thrown porcelain foot',new T.LatheGeometry([[.001,0],[.06,0],[.068,.020],[.064,.041],[.047,.065],[.025,.078],[.016,.095],[.001,.095]].map(v=>new T.Vector2(...v)),36),body,0,0,0,lamp);
  cyl('Pale metallic stem',.008,.008,.163,0,.160,0,hardware);
  shade([[.103,0],[.104,.005],[.076,.028],[.032,.117],[.025,.118],[.030,.109],[.094,.006]],[-.016,.205,.009],[-.04,-1,.05],36);
 }else{
  b('Chamfered cobalt rectangular base',.161,.023,.101,0,.013,0,hardware,lamp,.008);
  b('Visible flat-metal base riser',.058,.204,.017,.013,.124,-.009,shell,lamp,.005).rotation.z=-.11;
  const neck=b('Folded steel cantilever',.210,.027,.024,-.079,.222,-.010,shell,lamp,.004);neck.rotation.z=.06;
  const pod=shade([[.074,0],[.077,.006],[.041,.043],[.025,.049],[.021,.042],[.067,.005]],[-.194,.160,-.011],[-.22,-1,.08],6);
  pod.scale.set(1,1,1.21);
 }
 curveLamp('Insulated lamp cord',[[.039,.015,-.025],[.081,.004,-.054],[.133,.003,-.127],[.189,.008,-.171],[.202,-.106,-.189],[.205,-.288,-.196]],.0029,rail);
 // School work clutter sits clear of the spellbook and foreground camera.
 const cup=mat([0x666c73,0xc18c53,0xaeb3d5,0x536e83][i],.65);
 const holderX=1.955,holderZ=[-.47,-.24,.12,-.54][i];
 const holder=new T.LatheGeometry([[.001,0],[.032,0],[.036,.065],[.034,.066],[.029,.008],[.001,.008]].map(v=>new T.Vector2(...v)),i===3?8:22);
 solid('Hand-size pencil holder',holder,cup,holderX,.775,holderZ);
 for(let j=0;j<5;j++){
  const x=holderX+.019*Math.cos(j*2.4),z=holderZ+.019*Math.sin(j*2.4),top=[x+.011*Math.cos(j*2.4),.875+.036*hash(j,i),z+.011*Math.sin(j*2.4)];
  post('Single sharpened pencil',[x,.801,z],top,.0034,books[(j*2+i)%8]);
  post('Exposed graphite at pencil tip',top,[top[0],top[1]+.007,top[2]],.0016,rail);
 }
 const ledger=createThresholdBook({pages:mat(0xdfcfb0),cloth:mat(i===2?0x154156:0x0d535e),spine:mat(0x183438),brass:mat(0xd4ad58,.7),ribbon:mat(0xac4939)});
 ledger.position.set(1.63,.778,.542);ledger.rotation.y=-.62;ledger.scale.setScalar(1.23);room.add(ledger);
 for(let j=0;j<4;j++){
  const z=-.97+j*.012,x=1.63+j*.025;
  const o=b('Desk stack school book',.207,.016,.259,x,.778+j*.020,z,books[(j*3+i)%books.length],room,.002);o.rotation.y=.13*j;
 }
 // Four chair silhouettes drawn as separate furniture, in a matched footprint.
 const chair=new T.Group();chair.name=['Swivel task chair','Spindle side chair','Shell writing chair','Pressed school chair'][i];
 chair.position.set(.92,0,-.02);chair.rotation.y=-Math.PI/2-[.29,.11,.23,.17][i];room.add(chair);
 const woven=mat(p.chair,.88,{map:i===1||i===2?fabric:null});
 const alloy=mat(0x374454,.49,{metalness:.27}),black=mat(0x272432,.90),ash=mat(0xd0ab87,.77,{map:woodTex});
 const prof=(name,path,depth,x,y,z,m,edge=.011)=>{
  const shape=new T.Shape();path(shape);
  const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:edge,bevelSize:edge,bevelSegments:3,curveSegments:16});
  return solid(name,g,m,x,y,z,chair);
 };
 const round=(name,w,d,x,y,z,m,r)=>solid(name,new T.CylinderGeometry(w,w,d,r),m,x,y,z,chair);
 if(i===0){
  round('Swivel lift cylinder',.028,.287,0,.267,0,alloy,14);
  round('Task chair wheel hub',.057,.048,0,.098,0,black,12);
  for(let j=0;j<5;j++){
   const a=j*2*Math.PI/5+.23,x=Math.sin(a)*.212,z=Math.cos(a)*.212;
   post('Five-arm caster spar',[0,.103,0],[x,.063,z],.016,alloy,chair);
   const wheel=round('Inset rubber caster',.034,.021,x,.037,z,black,12);wheel.rotation.z=Math.PI/2;wheel.rotation.y=a;
  }
  b('Molded seat frame on lift',.427,.047,.391,0,.426,-.027,black,chair,.029);
  b('Olive molded seat fabric',.403,.058,.364,0,.464,-.031,woven,chair,.028);
  for(const x of [-.169,.169])post('Exposed task-chair rear steel strut',[x,.415,.12],[x,.630,.191],.014,alloy,chair);
  const back=prof('Squared upholstered task back',s=>{s.moveTo(-.19,0);s.lineTo(.19,0);s.lineTo(.204,.234);s.quadraticCurveTo(.205,.267,.160,.275);s.lineTo(-.16,.275);s.quadraticCurveTo(-.205,.263,-.204,.232);s.closePath();},.018,0,.595,.166,woven,.018);
  back.rotation.x=.16;
  for(const x of [-.209,.209]){
   post('Padded armrest post',[x,.443,.073],[x,.605,.024],.013,alloy,chair);
   b('Flat polymer armrest pad',.053,.023,.184,x,.607,.004,black,chair,.011);
  }
 }else if(i===1){
  const sculpt=mat(0xb78459,.72,{map:woodTex});
  for(const x of [-.183,.183])for(const z of [-.17,.15]){
   post('Rounded oak side-chair leg',[x,.016,z],[x*.88,.443,z*.82],.022,sculpt,chair);
  }
  for(const x of [-.168,.168]){
   post('Traditional fitted lower stretcher',[x,.230,-.145],[x,.230,.16],.014,wood,chair);
   post('Tall curved back upright',[x,.415,.145],[x*.93,.885,.24],.025,sculpt,chair);
  }
  b('Wood chair shaped seat rail',.439,.055,.425,0,.414,-.002,wood,chair,.027);
  b('Thick piped chair cushion',.408,.073,.371,0,.473,-.017,woven,chair,.034);
  for(let j=-2;j<=2;j++)post('Turned oak inset spindle',[j*.066,.474,.157],[j*.063,.814,.221],.011,sculpt,chair);
  prof('Curved silhouette of shaped oak crown',s=>{s.moveTo(-.192,0);s.quadraticCurveTo(0,.024,.192,0);s.lineTo(.197,.038);s.quadraticCurveTo(0,.097,-.197,.038);s.closePath();},.028,0,.829,.215,wood,.013);
 }else if(i===2){
  const shell=mat(0xd6bfdc,.74),stave=mat(0xe6c6a1,.68);
  for(const x of [-.184,.184])for(const z of [-.164,.158])post('Splayed birch shell chair leg',[x*1.20,.012,z*1.23],[x*.78,.417,z*.77],.015,stave,chair);
  const seatRound=round('Pale bent shell seat',.211,.044,0,.432,-.018,shell,42);seatRound.scale.z=.93;
  const seatPad=round('Lavender wool pad following shell seat',.196,.025,0,.461,-.025,woven,42);seatPad.scale.z=.90;
  post('Single shell seat back flexure',[0,.421,.131],[0,.600,.193],.023,ash,chair);
  const back=prof('Oval molded chair shell back',s=>{s.moveTo(0,0);s.bezierCurveTo(-.225,-.019,-.243,.273,0,.291);s.bezierCurveTo(.243,.273,.225,-.019,0,0);s.closePath();},.028,0,.559,.157,shell,.017);
  back.rotation.x=.19;
 }else{
  for(const x of [-.17,.17]){
   post('School chair forward bent angle leg',[x,.019,-.177],[x,.418,-.13],.013,alloy,chair);
   post('School chair integral rear leg',[x,.020,.181],[x,.419,.133],.013,alloy,chair);
   post('School chair separated flat back support',[x,.413,.133],[x,.808,.206],.012,alloy,chair);
   post('School chair tube foot stretcher',[x,.203,-.155],[x,.203,.158],.010,alloy,chair);
  }
  b('School chair flat seat block',.420,.052,.396,0,.425,0,ash,chair,.009);
  b('Pressed cobalt vinyl seat',.394,.036,.358,0,.462,-.012,woven,chair,.013);
  const back=prof('Angular pressed ash back with clipped corners',s=>{s.moveTo(-.185,0);s.lineTo(.175,0);s.lineTo(.194,.045);s.lineTo(.167,.197);s.lineTo(-.155,.197);s.lineTo(-.195,.135);s.closePath();},.023,0,.642,.166,ash,.009);
  back.rotation.x=.12;
  for(const x of [-.148,.148])solid('Flush black school-chair rivet',new T.SphereGeometry(.009,10,8),black,x,.735,.147,chair).scale.z=.52;
 }
 // A woven pattern with uneven dyed yarn rather than stripes floating
 // over the rug. The four treatments differ at player scale.
 const rugMapCanvas=document.createElement('canvas');rugMapCanvas.width=192;rugMapCanvas.height=384;
 const rctx=rugMapCanvas.getContext('2d'),pix=rctx.createImageData(192,384);
 const coatRGB=new T.Color(p.rug).convertLinearToSRGB();
 for(let y=0;y<384;y++)for(let x=0;x<192;x++){
  const u=x/192,v0=y/384,edge=Math.min(u,1-u,v0*.68,(1-v0)*.68);
  const fleck=(hash(x,y)-.5)*.15+(hash(x/2|0,y/3|0)-.5)*.10;
  const row=(Math.floor(y/8)+(Math.floor(x/17)%2))%5;
  const wave=.009*Math.sin(u*18+v0*41)+.004*Math.sin(u*53);
  let tint=i===0?((row===1?.10:-.012) + (hash(Math.floor(x/13),Math.floor(y/12))-.50)*.32)
   :i===1?.13*Math.sin(v0*36+wave*21)+.07*Math.cos(v0*81)
   :i===2?.075*Math.sin(v0*43)+.065*Math.cos(u*9.4)
   :.10*Math.sin(v0*156)+.048*Math.cos(v0*81);
  tint+=edge<.018?-0.12:edge<.024?.11:0;
  const warp=((x%2)-(y%2))*.021,lum=.98+fleck+warp+tint;
  const k=(y*192+x)*4;
  pix.data[k]=255*coatRGB.r*lum;pix.data[k+1]=255*coatRGB.g*lum;pix.data[k+2]=255*coatRGB.b*lum;pix.data[k+3]=255;
 }
 rctx.putImageData(pix,0,0);
 const rugTex=new T.CanvasTexture(rugMapCanvas);rugTex.colorSpace=T.SRGBColorSpace;rugTex.anisotropy=8;
 const rw=i===2?1.28:1.05,rd=i===2?2.46:2.28;
 const rug=new T.Mesh(new RoundedBoxGeometry(rw,.017,rd,2,.007),mat(0xffffff,.99,{map:rugTex,bumpMap:fabric,bumpScale:.001}));
 rug.name='Handwoven floor runner';rug.position.set(-.25,.010,.20);rug.receiveShadow=true;room.add(rug);
 const hem=mat(relative(p.rug,.80),.94),fringe=mat(relative(p.rug,1.27),.94);
 for(const z of [.20-rd*.5,.20+rd*.5]){
  b('Bound end of rug',rw-.006,.012,.026,-.25,.010,z,hem,room,.002);
  if(i!==0)for(let j=0;j<23;j++){
   const o=b('Short tassel yarn',.003,.003,(i===2?.029:.015)+hash(j,2)*.014,-.25+rw*((j+.5)/23-.5),.006,z+Math.sign(z-.20)*.024,fringe,room,.001);
   o.castShadow=false;o.rotation.y=.11*(hash(j,1)-.5);
  }
 }
 // Door side: complete the view from the window, not just the composed
 // entrance shot. Storage is shallow enough not to eat circulation space.
 const entryZ=2.132,edgeWood=mat(i===0?0x473834:i===1?0xb48258:i===2?0x8a7a83:0x775238,.78,{map:woodTex});
 const paper=mat(i===3?0xf3e2af:0xdfd4b7,.98),pin=mat(i===0?0xc86453:i===1?0x396555:0x675889,.68);
 for(const x of [-1.365,1.365])b('Room-facing baseboard behind entry',1.59,.083,.019,x,.045,entryZ-.017,trim);
 for(const x of [-.547,.547])b('Trim return around doorway reveal',.046,2.118,.040,x,1.055,entryZ-.006,edgeWood,room,.004);
 b('Horizontal door casing',1.15,.067,.046,0,2.127,entryZ-.006,edgeWood,room,.005);
 b('Switchplate beside entrance',.075,.116,.018,.68,1.144,entryZ-.011,white,room,.003);
 b('Single narrow light switch rocker',.026,.043,.009,.68,1.144,entryZ-.025,rail,room,.002);
 const wardrobe=(label,w,h,y,type)=>{
  const x=1.40,z=1.966;
  b(label+' | shallow carcass',w,h,.307,x,y,z,trim,room,.013);
  for(const side of [-1,1])b(label+' | solid end board',.041,h+.018,.321,x+side*w*.50,y,z,edgeWood,room,.009);
  const railMaterial=type===0?rail:edgeWood;
  for(const q of [-1,1]){
   const panelX=x+q*w*.25,nz=1.803+q*.012;
   b(label+' | individual door',w*.493,h-.096,.038,panelX,y,nz,wood,room,.008);
   if(type===1||type===3){
    b('Framed inset panel',w*.424,h-.27,.013,panelX,y,nz-.029,edgeWood,room,.005);
    b('Fine woodgrain insert',w*.384,h-.31,.011,panelX,y,nz-.036,wood,room,.004);
   }
   if(type===0){
    b('Powder coated recessed steel pull',.027,.21,.018,panelX-q*w*.178,y,nz-.023,rail,room,.004);
    for(let j=0;j<6;j++)b('Recessed closet ventilation slot',w*.306,.012,.009,panelX,y+h*.34+j*.024,nz-.025,rail);
   }else{
    solid('Turned walnut closet knob',new T.SphereGeometry(.013,12,8),railMaterial,panelX-q*w*.168,y+.02,nz-.049);
   }
  }
  b(label+' | shaped bottom rail',w+.060,.068,.341,x,y-h*.50+.019,z,edgeWood,room,.009);
 };
 const notice=(label,x,y,w,h,rot,frame)=>{
  const g=new T.Group();g.name=label;g.position.set(x,y,entryZ-.037);g.rotation.z=rot;room.add(g);
  b(label+' panel',w,h,.022,0,0,0,frame,g,.006);
  return g;
 };
 const card=(g,x,y,w,h,r,c)=>{
  const q=new T.Group();q.position.set(x,y,-.028);q.rotation.z=r;g.add(q);
  b('Individual pinned paper',w,h,.003,0,0,0,c,q,.001);
  b('Header printed on paper',w*.67,.009,.001,0,h*.275,-.002,pin,q);
  for(let k=0;k<4;k++)b('Handwritten line on study card',w*(.38+hash(k,x*7)*.34),.0024,.001,-w*.055,h*.132-k*h*.14,-.002,edgeWood,q);
  solid('Tiny colored pushpin',new T.SphereGeometry(.006,9,6),pin,0,h*.443,-.007,q);
 };
 if(i===0){
  wardrobe('Indigo sliding school wardrobe',1.02,1.94,1.055,0);
  const g=notice('Graphite school schedule rail',-1.39,1.54,.66,.43,-.03,rail);
  card(g,-.13,-.012,.218,.30,.053,paper);card(g,.115,.041,.19,.236,-.068,white);
  b('Low angled entry sneaker bench',.76,.072,.35,-1.49,.25,1.79,wood,room,.014);
  for(const x of [-1.79,-1.22])b('Square sneaker bench support',.062,.24,.31,x,.12,1.79,edgeWood);
 }else if(i===1){
  wardrobe('Warm oak inset-door wardrobe',1.06,2.07,1.10,1);
  const g=notice('Cork pinboard in a rounded oak frame',-1.44,1.57,.79,.57,.012,wood);
  b('Pressed cork center',.738,.518,.011,0,0,-.012,mat(0xbf946b,.99),g,.006);
  card(g,-.201,.060,.212,.288,-.10,paper);card(g,.072,-.006,.229,.344,.042,white);card(g,.258,.121,.105,.156,-.084,paper);
  b('Peg rail under noticeboard',.79,.094,.049,-1.44,1.134,entryZ-.036,wood,room,.016);
  for(const x of [-1.69,-1.50,-1.31,-1.12])post('Turned oak clothes peg',[x,1.126,2.058],[x,1.142,1.992],.014,edgeWood);
 }else if(i===2){
  const slat=mat(0xcdc3d4,.80);
  b('Low lavender birch entry dresser',1.11,.70,.319,1.376,.39,1.93,wood,room,.013);
  for(let j=0;j<3;j++){
   const y=.213+j*.187;
   b('Pale dresser drawer with a frame',1.055,.163,.036,1.376,y,1.762,slat,room,.009);
   b('Slim brass bow drawer pull',.113,.016,.018,1.376,y+.021,1.737,edgeWood,room,.004);
  }
  const mirror=new T.MeshPhysicalMaterial({color:0x8896ac,metalness:1,roughness:.29,envMapIntensity:.85,clearcoat:.5});
  const g=new T.Group();g.name='Oval silver-and-birch mirror';g.position.set(1.38,1.57,entryZ-.037);room.add(g);
  solid('Oval birch mirror frame',new T.SphereGeometry(1,32,16),edgeWood,0,0,-.019,g).scale.set(.289,.437,.031);
  solid('Brushed silver oval mirror glass',new T.SphereGeometry(1,32,16),mirror,0,0,-.046,g).scale.set(.269,.414,.006);
  const bb=notice('Lavender postcards on pale ash clip rail',-1.48,1.57,.73,.31,.012,slat);
  card(bb,-.193,.013,.151,.223,.10,paper);card(bb,.006,-.019,.168,.226,-.040,white);card(bb,.196,.024,.146,.221,.076,paper);
 }else{
  wardrobe('Cobalt and ash half-height school cabinet',1.06,1.31,.78,3);
  const paint=mat(0x42547d,.88);
  b('High cobalt storage shelf',.99,.045,.24,1.41,1.815,1.978,paint,room,.006);
  for(const x of [1.09,1.73])post('Triangular above-cabinet bracket',[x,1.65,2.095],[x,1.805,1.869],.010,rail);
  b('Compact paper lidded box',.392,.164,.207,1.35,1.928,1.996,wood,room,.007);
  b('Contrasting box lid',.416,.046,.223,1.35,2.02,1.993,edgeWood,room,.006);
  const g=notice('Large cream route print',-1.48,1.52,.62,.81,.025,edgeWood);
  b('Ivory route paper',.564,.749,.005,0,0,-.015,paper,g,.002);
  const route=[[ -.20,-.24],[-.09,-.20],[-.11,.04],[.03,.13],[.16,.13],[.22,.261]];
  for(let j=1;j<route.length;j++){
   const [a,b]=route[j-1],[x,y]=route[j];post('Drawing of a hillside route on paper',[a,b,-.02],[x,y,-.02],.008,paint,g);
  }
  for(const [x,y] of route)solid('Colored hillside route stop',new T.SphereGeometry(.016,9,6),pin,x,y,-.026,g).scale.z=.25;
 }
 const print=new T.MeshBasicMaterial({map:illustration('poster'),side:T.FrontSide});
 if(i!==3){const poster=solid('Print: Hills beyond town',new T.PlaneGeometry(.416,.577),print,-2.132,1.77,-1.05);poster.rotation.y=Math.PI/2;poster.castShadow=false;}
 const smaller=solid('Pinned photograph',new T.PlaneGeometry(.246,.169),new T.MeshBasicMaterial({map:illustration('neighborhood')}),-2.129,1.306,-1.067);smaller.rotation.set(.07,Math.PI/2,0);smaller.castShadow=false;
 const rust=mat(0xb55f46);
 for(const [y,z] of i===3?[[1.39,-.96]]:[[2.054,-.855],[1.501,-1.25],[1.39,-.96]])b('Washi tape corner',.002,.034,.045,-2.128,y,z,rust).rotation.x=.21;
 // Small light houseplants frame the right edge without replacing the geometry outside.
 const dressing=buildDressing(T),coat=dressing.getObjectByName('Wall peg and hung navy school jacket');
 if(coat){room.add(coat);coat.position.set(2.057,1.67,1.15);coat.scale.setScalar(1.13);}
 const pot=mat(0xc2a78a,.89),soil=mat(0x443128),leaves=[0x315535,0x557641,0x788e44].map(x=>mat(x,.97,{side:T.DoubleSide}));
 solid('Unglazed houseplant pot',new T.CylinderGeometry(.087,.064,.12,18),pot,1.89,2.218,.53);
 solid('Potting soil',new T.CylinderGeometry(.079,.079,.006,16),soil,1.89,2.277,.53);
 for(let j=0;j<5;j++){
  const a=.95*j,dx=Math.cos(a),dz=Math.sin(a);
  const path=new T.CatmullRomCurve3([vec(1.89,2.269,.53),vec(1.815+dx*.10,2.38,.50+dz*.10),vec(1.74+dx*.14,2.29,.46+dz*.15),vec(1.58+dx*.12,2.02-j*.04,.45+dz*.21)]);
  solid('Pothos curving stem',new T.TubeGeometry(path,14,.0028,5,false),leaves[0],0,0,0);
  for(let k=0;k<6;k++){
   const q=path.getPointAt(.19+k*.141),g=new T.SphereGeometry(1,9,6),m=solid('Pothos pointed elliptical leaf',g,leaves[(j+k)%3],q.x,q.y,q.z);
   m.scale.set(.033+hash(j,k)*.016,.0051,.064);m.rotation.set(k*.51+.32,a+k*1.03,k*.35);m.position.x-=.028;
  }
 }
 return {curtainMat,sheerMat};
}
