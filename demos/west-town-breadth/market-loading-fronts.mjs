import * as T from 'three';
const V=([x,y])=>new T.Vector2(x,y);
const lerp=T.MathUtils.lerp;
const noise=n=>{const a=Math.sin(n*53.325+.147)*47143.112;return a-Math.floor(a);};
const tone=(c,n,a=.26)=>new T.Color(c).multiplyScalar(.96+a*(noise(n)-.5));
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const ash='#9c8e73',mortar='#756954',oak='#664e38',heart='#7f674d',roof='#655b50';
function writer(d,t,prism,surf){
 const p=(m,poly,a,b,c)=>d.add(m,prism(poly,a,b),c,t,.017);
 const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
 const beam=(m,a,b,w,k,c)=>d.bar(m,a,b,w,k,c,t);
 const skin=(m,a,b,c,e,col)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],
  [0,1,2,0,2,3,4,6,5,4,7,6]),col,t,.021);
 return {p,box,beam,skin};
}

function weatherRoof({d,t,prism,surf,a,b,y,width,angle,seed,lowBrace}){
 const {box,beam,skin}=writer(d,t,prism,surf);
 const edge=(x,u,h=0)=>{
  const p=(x-a)/(b-a),hip=(1-Math.abs(2*p-1))**.61;
  const crest=.38*hip+.081*Math.sin(p*3.1416);
  return [x,y+.053*hip+crest*(1-u)-u*angle+h,lerp(-.162,width*(.69+.31*hip),u)];
 };
 let shingle=0,braces=0;
 const n=Math.ceil((b-a)/.235);
 for(let j=0;j<n;j++){
  const u=lerp(a,b,j/n),v=lerp(a,b,(j+1)/n),x=(u+v)/2;
  skin('oak',edge(u,0,-.079),edge(v,0,-.079),edge(v,1,-.104),edge(u,1,-.104),tone(oak,j*71+seed,.37));
  const frontA=edge(u,1,-.044),frontB=edge(v,1,-.044);
  beam('oak',frontA,frontB,.087,.147,tone(oak,j*31+seed));
  for(let r=0;r<4;r++){
   const start=r/4,end=(r+.993)/4,high=.022+r*.010;
   skin('tile',edge(u+.011,start,high),edge(v-.007,start,high),edge(v-.006,end,high-.014),edge(u+.008,end,high-.010),
     tone(roof,seed+r*173+j*311,.39));shingle++;
  }
  if(j%4===2){
   beam('oak',edge(x,.017,-.141),edge(x,.94,-.143),.104,.137,tone(oak,seed+j*171));
   const q=edge(x,.78,-.19);
   beam('oak',[x,lowBrace,-.041],q,.136,.143,tone(heart,seed+j*119));
   box('limestone',x,lowBrace+.12,.072,.246,.394,.242,tone(ash,j*37+seed));
   braces++;
  }
 }
 return {span:b-a,projection:width,shingle,braces,lowBrace};
}

function ventShape({x,b,s,w,r}){
 const n=20,half=w*.5;
 return [[x-half,b],[x+half,b],...Array.from({length:n+1},(_,i)=>{
  const a=i/n*Math.PI;return [x+half*Math.cos(a),s+r*Math.sin(a)];
 })];
}

// The east elevation is a new workroom wall with real cutouts and returns.
// The central shutter keeps the axis and minimum height of its donor.
export function buildWeighEastWorkfront({d,t,w,h,prism,surf}){
 if(Math.abs(w-11.28)>.024||h!==7)throw Error('Weigh House east wall moved');
 const {p,box,beam,skin}=writer(d,t,prism,surf),bounds=[-w/2+.006,w/2-.006];
 const [l,r]=bounds,rail=3.37;
 const bays=[
  {x:-3.08,b:.965,s:2.18,w:3.46,r:.44,stock:true},
  {x:.94,b:.275,s:2.31,w:1.44,r:.20,door:true},
  {x:3.54,b:1.19,s:2.21,w:2.16,r:.36,stock:true},
  {x:-2.83,b:4.01,s:5.49,w:3.05,r:.36},
  {x:2.57,b:4.17,s:5.47,w:2.61,r:.30}
 ];
 const shape=new T.Shape(rect(l,0,r,h).map(V));
 for(const q of bays)shape.holes.push(new T.Path(ventShape(q).map(V)));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.47,bevelEnabled:false}).translate(0,0,-.475),tone('#a39073',617),t,.02);
 // Dark continuous lining stops stray light through oblique corner views.
 p('oak',rect(l,.015,r,h-.04),-.702,-.663,tone('#36332d',56));
 let blocks=0;
 for(let y=.021,i=0;y<rail-.13;i++){
  const endY=Math.min(rail-.078,y+.25+.095*noise(i*31)),holes=bays.filter(q=>q.b-.064<endY&&q.s+q.r+.162>y);
  for(let x=l+.012,j=0;x<r-.13;j++){
   const key=i*411+j*97+671,end=Math.min(r-.013,x+.37+.57*noise(key));
   let runs=[[x,end]];
   for(const q of holes){
    const L=q.x-q.w/2-.13,R=q.x+q.w/2+.13;
    runs=runs.flatMap(([a,b])=>b<=L||a>=R?[[a,b]]:[[a,Math.min(b,L)],[Math.max(a,R),b]]);
   }
   for(const [a,b] of runs)if(b-a>.096){
    const f=.020+.014*noise(key+81);
    p('limestone',[[a+f,y+.009],[b-f,y+.015],[b,y+.066],[b-.018,endY-.045],[b-f,endY-.009],[a+f,endY-.012],[a,endY-.055],[a+.004,y+.064]],
      -.036,.039+.049*noise(key+19),tone(i<3?'#8c836e':ash,key,.36));blocks++;
   }
   x=end+.013;
  }
  y=endY+.009;
 }
 let wedges=0,boards=0;
 for(const [i,q] of bays.entries()){
  const {x,b,s,w,r}=q,L=x-w/2,R=x+w/2;
  p(q.stock||q.door?'oak':'glass',ventShape(q),q.door?-.193:-.615,q.door?-.142:-.567,tone(q.stock?'#3c392e':q.door?'#655341':'#57645a',72+i*33));
  for(const side of [-1,1]){
   const U=x+side*w*.5;
   box('limestone',U,(s+b)*.5,-.176,.139,s-b,.488,tone(ash,side+i*9));
   skin('limestone',[U,b,.09],[U,s,.09],[U,s,-.515],[U,b,-.515],tone(mortar,i*22+side));
  }
  for(let j=0;j<14;j++){
   const a=Math.PI*(j+.034)/14,b=Math.PI*(j+.967)/14,offset=.162+(j===6?.046:0),f=(a,m)=>[x+(w/2+m)*Math.cos(a),s+(r+m)*Math.sin(a)];
   p('limestone',[f(a,0),f(a,offset),f(b,offset),f(b,0)],-.083,.115+.035*noise(j*32+i*147),tone(ash,i*721+j*97,.285));wedges++;
  }
  if(!q.door)box('limestone',x,b-.084,.033,w+.307,.151,.353,tone(ash,i*13));
  if(q.stock||q.door){
   const cols=q.door?8:Math.round(w/.20);
   for(let j=0;j<cols;j++){
    const U=L+(j+.5)*w/cols;
    if(q.door)box('oak',U,(b+s)*.5,-.101,w/cols-.009,s-b-.025,.077,tone(heart,501+i*74+j*81,.33));
    else box('oak',U,(b+s)*.5,-.323,.078,s-b-.114,.129,tone(j%3===0?heart:oak,197+i*92+j*97,.24));
   }
   if(q.stock)box('oak',x,b+.134,.042,w+.052,.119,.28,tone(heart,i));
   if(q.door)for(const y of [.86,1.51])box('iron',x,y,-.038,w-.11,.059,.057,tone('#55584c',i+y*11));
  }else{
   for(const j of [-1,0,1])box('oak',x+j*w*.236,(b+s)*.5,-.269,.079,s-b+.091,.13,tone(oak,i+j+55));
   box('oak',x,b+(s-b)*.55,-.181,w-.052,.113,.13,tone(heart,i*37));
  }
 }
 // Continuous upper load line, built as a framed apron instead of a
 // floating sash on the flat wall. Four recessed bay posts carry it.
 box('oak',0,3.43,.063,w-.044,.193,.226,tone(oak,693));
 box('oak',0,6.725,.042,w-.044,.183,.229,tone(oak,829));
 for(const x of [-5.26,-.88,.79,4.85]){
  box('oak',x,5.095,.025,.166,3.095,.191,tone(oak,x*119));
  beam('oak',[x,3.58,.096],[x+(x<0?.56:-.45),4.01,.095],.132,.129,tone(heart,x*61));
 }
 for(let x=l+.035,i=0;x<r-.065;i++){
  const next=Math.min(r-.021,x+.178+.106*noise(i*13));
  if(next-x>.08){
   p('oak',[[x,6.22],[next-.006,6.21],[next-.013,6.64],[x+.011,6.66]],-.021,.032+.031*noise(i*71),tone(heart,i*79,.35));boards++;
  }
  x=next+.007;
 }
 const cap=weatherRoof({d,t,prism,surf,a:-5.51,b:5.58,y:6.87,width:.67,angle:.349,seed:701,lowBrace:6.06});
 return {lot:5,face:'east',bays,stoneBlocks:blocks,wedges,soffitBoards:boards,doorAxis:.94,roof:cap,renderOnly:true};
}

export function buildLoadingHood({d,t,prism,surf,site}){
 const {p,box,beam}=writer(d,t,prism,surf);
 if(site==='armory'){
  const q=weatherRoof({d,t,prism,surf,a:-4.09,b:.30,y:6.77,width:1.06,angle:.452,seed:910,lowBrace:5.98});
  // The apron bridges the wooden hoist back into its stone backing, while
  // no part of the gallery extends down into the receiving shutter.
  const dx=-1.83;
  p('limestone',[[dx-1.84,3.28],[dx+1.84,3.28],[dx+1.92,3.53],[dx-1.92,3.53]],-.08,.412,tone(ash,617));
  box('oak',dx,3.57,.310,3.69,.159,.22,tone(oak,82));
  for(const j of [-1,1]){
   const x=dx+j*1.60;
   beam('oak',[x,3.02,.096],[x,3.47,.433],.179,.169,tone(heart,j*55));
  }
  return {site,lot:2,face:'south',roof:q,lowestAddedY:2.92,doorUntouched:true};
 }
 if(site==='weigh'){
  const q=weatherRoof({d,t,prism,surf,a:-7.31,b:-3.75,y:6.58,width:.66,angle:.375,seed:119,lowBrace:5.82});
  // Bond the two visible bases, using alternating masonry lengths across
  // the arris. This stops before the existing doors and window jambs.
  const corner=new T.Matrix4().makeTranslation(-7.64,0,0).premultiply(t);
  let cornerCourses=0;
  for(let y=.033,j=0;y<2.62;j++){
   const h=Math.min(2.68,y+.240+.063*noise(j*67)),a=(j%2?.80:.51),b=(j%2?.51:.83),e=.111+.06*noise(j*53);
   const vertices=[[-e,-b],[.105,-b],[.105,-.066],[a,-.066],[a,e],[-e+.065,e],[-e,e-.065]];
   const shape=new T.Shape(vertices.map(([x,z])=>new T.Vector2(x,-z)));
   const geom=new T.ExtrudeGeometry(shape,{depth:h-y-.019,steps:1,bevelEnabled:true,bevelSegments:1,bevelSize:.009,bevelThickness:.009});
   geom.rotateX(-Math.PI/2).translate(0,y+.010,0);
   d.add('limestone',geom,tone(j<2?'#8b7c64':ash,j*57,.31),corner,.019);
   cornerCourses++;y=h;
  }
  return {site,lot:5,face:'south-west',roof:q,lowestRoofBrace:5.60,cornerCourses,cornerProjectionMax:.188,doorUntouched:true};
 }
 throw Error('Unknown loading hood site');
}
