import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const cards=[
 {name:'QUEST BOARD',source:/quest.?board/i,x:-36,z:-17,front:1,w:6,notes:7,color:'#6b5a44',paper:'#c2a576'},
 {name:'CONTRACTS',source:/contracts/i,x:-26,z:17,front:-1,w:6,notes:5,color:'#655644',paper:'#bba782'},
 {name:'TROPHIES',source:/trophies/i,x:-42,z:18,front:-1,w:10,notes:10,color:'#504837',paper:'#c4a77c'},
 {name:'FEATS',source:/feats/i,x:-54,z:12,front:-1,w:4,notes:3,color:'#685746',paper:'#c0a981'},
];
const C=c=>new T.Color(c),V=(...p)=>new T.Vector3(...p);
const P=k=>{const q=Math.sin(k*93.251+.46)*60773.729;return q-Math.floor(q);};
export function dressServiceBoardFaces({scene,base,floorY}){
 const bodies=[],labels=[];
 base.traverse(o=>{
  if(!o.isMesh)return;
  if(/plaza.?four.?stands.?three.?stalls/i.test(o.name))bodies.push(o);
  if(cards.some(c=>c.source.test(o.name)))labels.push(o);
 });
 if(bodies.length<5)throw Error('Civic stand donor surfaces missing');
 const d=drafter(),root=new T.Group(),receipt=[];
 root.name='Original notice boards: fitted oak, waxed linen and pinned parchment';
 const ray=new T.Raycaster();let outboard=.144;
 for(const [i,c] of cards.entries()){
  const marks=[],feet=[],sourceLabels=[];
  for(const y of [1.34,1.63,2.24,2.69,3.09])for(const k of [-.42,-.24,0,.24,.42]){
   ray.set(V(c.x+c.w*k,y,c.z+c.front*.65),V(0,0,-c.front));ray.far=.76;
   const h=ray.intersectObjects(bodies,false)[0];
   if(h)marks.push([h.point.x,h.point.y,h.point.z]);
  }
  if(marks.length<23)throw Error('No fitted original face '+c.name);
  const close=marks.map(q=>c.front*(q[2]-c.z)),peak=Math.max(...close);
  if(peak>.36||Math.min(...close)<.21)throw Error('Unexpected source board face projection '+[c.name,peak,Math.min(...close)]);
  const plane=c.z+c.front*(peak+.016),t=new T.Matrix4().makeRotationY(c.front>0?0:Math.PI).setPosition(c.x,0,plane);
  for(const o of labels)if(c.source.test(o.name)){
   const p=o.getWorldPosition(V(0,0,0));
   if(Math.abs(p.x-c.x)<.09&&Math.abs(p.z-c.z)<.38&&Math.abs(p.y-2.86)<.05){o.visible=false;sourceLabels.push(o.name);}
  }
  if(sourceLabels.length!==1)throw Error('Expected exactly one original title '+c.name);
  for(const x of [-.36,-.15,0,.15,.36]){
   const tx=c.x+x*c.w,z=c.z+c.front*.76, y=floorY(tx,z);
   if(y===null)throw Error('No original notice-board standing ground '+c.name);
   feet.push([tx,y,z]);
  }
  const ash=C(c.color),moss=C('#565748'),trim=C('#80684b'),joint=C('#514435'),wax=C('#817254');
  const face=(m,shape,back,front,tone)=>d.add(m,prism(shape,back,front),tone,t,.032);
  const box=(m,w,h,k,x,y,z,tone)=>d.box(m,w,h,k,x,y,z,tone,t);
  // Cover the painted face only; original posts, back and frame remain.
  const width=c.w-.23,span=width*.5;
  box('oak',width,1.974,.050,0,2.187,.011,joint);
  const plankCount=Math.round(width/.33);
  for(let j=0;j<plankCount;j++){
   const w=width/plankCount,x=-span+(j+.5)*w,k=i*517+j*197;
   const y=1.238+.025*P(k),end=3.146-.021*P(k+8);
   face('oak',[[x-w*.5+.012,y],[x+w*.5-.011,y+.007],[x+w*.5-.014,end],[x-w*.5+.018,end-.017]],-.009,.040+.009*P(k+42),ash.clone().lerp(moss,.11+.24*P(k+16)).multiplyScalar(.78+.36*P(k+30)));
  }
  for(const side of [-1,1]){
   box('oak',.105,1.992,.093,side*(span-.034),2.18,.035,trim);
   for(const y of [1.28,1.72,2.55,3.05]){
    const x=side*(span-.049);
    d.add('iron',new T.CylinderGeometry(.024,.026,.042,7).rotateX(Math.PI*.5).translate(x,y,.091),C('#56524a'),t);
   }
  }
  for(const y of [1.201,3.169])box('oak',width+.016,.103,.117,0,y,.035,trim.clone().multiplyScalar(.88));
  const plaqueWidth=Math.min(width-.249,Math.max(1.95,c.name.length*.247));
  box('oak',plaqueWidth+.10,.394,.090,0,2.907,.075,wax.clone().lerp(joint,.39));
  const cv=document.createElement('canvas');cv.width=640;cv.height=120;
  const cx=cv.getContext('2d');cx.fillStyle='#4c4434';cx.fillRect(0,0,640,120);
  cx.strokeStyle='#af9570';cx.lineWidth=3;cx.strokeRect(9,10,622,100);
  cx.fillStyle='#e0cbaa';cx.font='bold 63px Georgia';cx.textAlign='center';cx.textBaseline='middle';cx.fillText(c.name,320,61,540);
  const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
  const sign=new T.Mesh(new T.PlaneGeometry(plaqueWidth,.335),new T.MeshStandardMaterial({map:tx,roughness:.82}));
  sign.matrix.copy(t).multiply(new T.Matrix4().makeTranslation(0,2.907,.122));sign.matrixAutoUpdate=false;root.add(sign);
  let sheets=0;
  for(let j=0;j<c.notes;j++){
   const key=i*731+j*419;
   const w=Math.min(.68,width/c.notes*.67)*(.79+.28*P(key)),h=.47+.30*P(key+4),
    x=(j+.5)*width/c.notes-span+(P(key+15)-.5)*.12,y=1.62+P(key+67)*.39;
   const f=.058+P(key+81)*.023,curl=.03+.042*P(key+37);
    outboard=Math.max(outboard,.016+f+curl);
   const drop=.047+.055*P(key+110),tilt=(P(key+22)-.5)*.19;
   const lt=[x-w*.5,y+h+tilt,f],rt=[x+w*.5,y+h-tilt,f+.007],lb=[x-w*.5+.025,y+.016,f+.028],rb=[x+w*.5-.035,y+.033,f+curl];
   const tone=C(c.paper).lerp(C('#857054'),.06+.26*P(key+51)).multiplyScalar(.87+.27*P(key+84));
   const mid=V(...lt).lerp(V(...rb),.5).toArray();mid[2]=f+.009;
   d.add('linen',surf([...lb,...rb,...rt,...lt,...mid],[0,1,4,1,2,4,2,3,4,3,0,4]),tone,t,.026);
   // A crease, hand-set rules and a seal read at walking distance without
   // inventing playable content on the board.
   for(let n=0;n<5;n++){
    const width=w*(.56+.32*P(key+n*9)),ey=y+h*(.23+n*.13)+tilt*.14;
    box('linen',width,.009,.007,x+(P(key+n*29)-.5)*w*.12,ey,f+.024,C('#786b53').lerp(tone,.27));
   }
   for(const s of [-1,1])box('iron',.032,.027,.025,x+s*w*.27,y+h*.99+s*-tilt*.55,f+.024,C('#554b3d'));
   if(j%3!==1)d.add('oak',new T.CylinderGeometry(.052,.041,.014,9).rotateX(Math.PI*.5).translate(x+w*.21,y+drop,f+.05),C(['#965348','#846954','#9e7651'][i%3]),t);
   sheets++;
  }
  receipt.push({name:c.name,sourceLabels,originalAnchor:[c.x,c.z],plane,marks,feet,plankCount,sheets,backAndPostsKept:true});
 }
 const batches=d.attach(root);scene.add(root);
 return {receipt,batches,visualOnly:true,nativeCollisionChanged:false,labelsKept:true,maxFrameProjection:outboard};
}
