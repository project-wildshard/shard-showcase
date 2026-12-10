import * as T from 'three';
const C=h=>new T.Color(h);
const rect=(x,y,u,v)=>[[x,y],[u,y],[u,v],[x,v]];
const V=p=>new T.Vector2(...p);
const rand=k=>{const v=Math.sin(k*61.716+.73)*38942.75;return v-Math.floor(v);};
function shell(d,t,outline,holes,m,shade,back,front){
 const s=new T.Shape(outline.map(V));
 for(const p of holes)s.holes.push(new T.Path(p.map(V)));
 d.add(m,new T.ExtrudeGeometry(s,{depth:front-back,bevelEnabled:false,steps:1}).translate(0,0,back),shade,t,.014,227);
}
const A=(q,a,e=0)=>[q.x+(q.rx+e)*Math.cos(a),q.head+(q.ry+e)*Math.sin(a)];
const openingOutline=q=>[[q.x-q.rx,q.sill],[q.x+q.rx,q.sill],...Array.from({length:33},(_,j)=>A(q,Math.PI*j/32))];

export function buildExchangeEastWorkwall({d,t,w,h,face,prism,split}){
 if(face!=='east'||Math.abs(w-10.2)>.001||h!==7.5||split!==3.39)throw Error('Exchange east donor moved');
 const q={x:.14,rx:2.19,ry:.75,sill:3.87,head:5.69},cut=openingOutline(q);
 const stone=C('#a7a38d'),lime=C('#a39e86'),frame=C('#4b514a'),glass=C('#60736d'),metal=C('#5d645b');
 const P=(m,path,b,f,c,k)=>d.add(m,prism(path,b,f),c,t,.024,k);
 const box=(m,w,h,p,x,y,z,c)=>d.box(m,w,h,p,x,y,z,c,t);
 shell(d,t,rect(-w/2,split,w/2,h),[cut],'plaster',lime,-.383,-.003);
 // Aperture is set behind an ashlar arch and splayed jambs, not laid on the wall.
 P('glazedLoft',cut,-.411,-.366,glass.clone().multiplyScalar(.86),101);
 const length=q.rx*2,top=x=>q.head+q.ry*Math.sqrt(Math.max(0,1-((x-q.x)/q.rx)**2));
 for(let j=0;j<7;j++){
  const lo=q.x-q.rx+j*length/7+.027,hi=lo+length/7-.054;
  P('glass',[[lo,q.sill+.035],[hi,q.sill+.035],[hi,top(hi)-.024],[lo,top(lo)-.024]],-.363,-.331,glass.clone().multiplyScalar(.69+.26*rand(j*13)),202+j);
  if(j>0)box('oak',.085,top(lo)-q.sill-.045,.195,lo-.028,(top(lo)+q.sill)/2,-.251,frame);
 }
 for(const [y,line] of [[4.06,.101],[4.88,.069],[5.63,.064]])box('oak',length-.059,line,.123,q.x,y,-.237,frame);
 for(const side of [-1,1]){
  const x=q.x+side*q.rx;
  for(let j=0;j<6;j++){
   const y=q.sill+(q.head-q.sill)*j/6,hi=y+(q.head-q.sill)/6;
   const v=x+.103*side;
   P('limestone',[[v-.112,y+.007],[v+.117,y+.018],[v+.118,hi-.014],[v-.116,hi-.009]],-.31,.078+.031*rand(j+side*33),stone.clone().multiplyScalar(.83+.22*rand(j*17+side)),431+side*12+j);
  }
 }
 for(let j=0;j<21;j++){
  const a=(j+.029)*Math.PI/21,b=(j+.971)*Math.PI/21,e=j===10?.242:.185+.028*rand(j*11);
  P('limestone',[A(q,a,-.007),A(q,a,e),A(q,b,e),A(q,b,-.007)],-.256,.097+.021*rand(j),stone.clone().multiplyScalar(.81+.32*rand(j*53)),492+j);
 }
 P('limestone',rect(q.x-q.rx-.22,q.sill-.102,q.x+q.rx+.22,q.sill+.037),-.382,.237,stone,771);
 // The bearing runs to the quoins, avoiding two unrelated material bands.
 for(const side of [-1,1]){
  for(let j=0;j<11;j++){
   const edge=side*(w/2-.008),v=edge-side*(.29+.18*(j%2)),y=split+j*.361;
   const [a,b]=[edge,v].sort((a,b)=>a-b);
   P('limestone',[[a+.013,y+.015],[b-.009,y+.025],[b,y+.294],[a,y+.31]],-.071,.027+.035*rand(j+side*19),stone.clone().multiplyScalar(.78+.21*rand(j*7+side)),810+j+side*19);
  }
 }
 box('oak',w+.007,.157,.186,0,h-.109,.028,frame);
 box('iron',length+.37,.049,.09,q.x,q.sill+.038,.221,metal);
 return {face,openings:1,glazedPanels:7,width:4.38,apertureHead:q.head+q.ry,setback:.331,projection:.266,originalLowerTradeBays:true};
}

export function buildExchangeEastRake({d,t,radius,lo,hi,ridgeY,ridgeZ,y,prism}){
 if(hi<=ridgeZ||lo>=ridgeZ||ridgeY-y<2.1)throw Error('Invalid east rake');
 const r=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(radius,0,0);
 const M=t.clone().multiply(r),cx=-ridgeZ;
 const q={x:cx,rx:.69,ry:.233,sill:y+.442,head:y+.957},cut=openingOutline(q);
 const col=C('#817b6c'),rim=C('#97937f'),oak=C('#484e43');
 shell(d,M,[[-hi,y],[-lo,y],[cx,ridgeY]],[cut],'limestone',col,-.206,.078);
 const P=(m,path,b,f,c,k)=>d.add(m,prism(path,b,f),c,M,.023,k);
 P('oak',cut,-.292,-.241,oak,880);
 for(let j=0;j<6;j++){
  const x=cx+(j-2.5)*.22;
  P('oak',rect(x-.078,q.sill+.09,x+.079,q.head+.026),-.217,-.088,oak.clone().multiplyScalar(.76+.23*rand(j)),890+j);
 }
 for(let j=0;j<11;j++){
  const a=(j+.043)*Math.PI/11,b=(j+.962)*Math.PI/11;
  P('limestone',[A(q,a,-.003),A(q,a,.126),A(q,b,.126),A(q,b,-.003)],-.067,.124,rim.clone().multiplyScalar(.82+.25*rand(j+790)),900+j);
 }
 P('limestone',rect(cx-.82,q.sill-.085,cx+.82,q.sill+.014),-.071,.148,rim,977);
 return {ridgeY,ridgeZ,unchangedRoofSlopes:true,newVentWidth:1.38,faceProjection:.148};
}
