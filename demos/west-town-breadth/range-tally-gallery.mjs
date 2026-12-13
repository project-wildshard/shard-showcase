import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const C=s=>new T.Color(s),M=new T.Matrix4().makeTranslation(-36,0,60);
const R=i=>{const k=Math.sin(i*97.31+.14)*41393.51;return k-Math.floor(k);};
const oak=C('#514437'),aged=C('#927554'),limestone=C('#96866b'),plaster=C('#ada18b'),
 dark=C('#282b26'),glass=C('#3d4e43'),slate=C('#4a5251');
const deck=7.003, eaves=9.31, half=7.23;
const pts=a=>a.map(([x,y])=>new T.Vector2(x,y));

export function buildRangeTallyGallery({scene,header}){
 if(header.length!==3||header.some(r=>Math.abs(r.originalBeamTop-6.995)>.015))
  throw Error('Range Tally Gallery needs the native timber header');
 const draft=drafter(),root=new T.Group();root.name='Range Gate tally gallery';
 let min=Infinity,top=-Infinity,windows=0,roof=0;
 const add=(type,g,col,noise=.035)=>{
  g.computeBoundingBox();const b=g.boundingBox;min=Math.min(min,b.min.y);top=Math.max(top,b.max.y);
  if(b.min.y<deck-.001)throw Error('Tally gallery enters original gate header');
  draft.add(type,g,col,M,noise);
 };
 const box=(type,w,h,d,x,y,z,col)=>add(type,new T.BoxGeometry(w,h,d).translate(x,y,z),col);
 const polygon=(type,path,d0,d1,col)=>add(type,prism(path,d0,d1),col);
 box('limestone',14.46,.228,2.41,0,deck+.114,0,limestone);
 box('oak',14.56,.181,2.53,0,7.30,0,oak);
 const frames=[[-5.50,.62],[-3.67,.61],[-1.85,.63],[0,.70],[1.85,.63],[3.67,.61],[5.50,.62]];
 function glassTop(u,c,y){return 8.92-.15*Math.abs(u-c)/y;}
 for(const face of [-1,1]){
  const shape=new T.Shape(pts([[-half,7.381],[half,7.381],[half,9.244],[-half,9.244]]));
  for(const [u,r] of frames)
   shape.holes.push(new T.Path(pts([[u-r,7.72],[u-r,8.77],[u,8.92],[u+r,8.77],[u+r,7.72]])));
  const front=new T.ExtrudeGeometry(shape,{depth:.23,bevelEnabled:false,steps:1});
  add('plaster',front.translate(0,0,face===1?.94:-1.17),plaster);
  for(const [i,[u,r]] of frames.entries()){
   const light=aged.clone().multiplyScalar(.87+.23*R(i*87+face));
   const back=face*.867, f=face*1.178;
   const fill=[[u-r+.011,7.73],[u+r-.011,7.73],[u+r-.011,8.77],[u,8.91],[u-r+.011,8.77]];
   polygon('oak',fill,back-.02,back+.02,dark);
   for(const col of [-1,1]){
    const x=u+col*r*.46,w=r*.79;
    polygon('glass',[[x-w*.5,7.78],[x+w*.5,7.78],[x+w*.5,glassTop(x+w*.5,u,r)-.075],
     [x-w*.5,glassTop(x-w*.5,u,r)-.075]],back+face*.035-.014,back+face*.035+.014,
     glass.clone().lerp(C('#65706a'),.17+.19*R(i*63+col)));
    box('oak',.079,1.139,.120,u+col*(r+.011),8.267,f,light);
    const p=T.MathUtils.degToRad(col*-Math.atan2(.15,r)*180/Math.PI);
    add('oak',new T.BoxGeometry(Math.hypot(r,.15)+.073,.103,.132).rotateZ(p).translate(u+col*r*.5,8.86,f),oak);
   }
   box('oak',2*r+.14,.106,.30,u,7.689,f,light);
   box('oak',.093,1.127,.091,u,8.271,face*1.023,light);
   for(const y of [8.065,8.441])
    box('oak',2*r+.02,.049,.139,u,y,face*1.025,light.clone().multiplyScalar(.68));
   windows++;
  }
  // The oak posts are carried by the continuous floor beam, and the
  // diagonal knees join the posts to the upper plate beyond the openings.
  for(const [i,x] of [-7.16,-6.43,-4.60,-2.77,-.93,.93,2.77,4.60,6.43,7.16].entries()){
   box('oak',i===0||i===9?.197:.132,1.910,.244,x,8.319,face*1.224,oak.clone().lerp(aged,.14+.19*R(i*27+face)));
   for(const s of (i===0?[1]:i===9?[-1]:[-1,1])){
    add('oak',new T.BoxGeometry(Math.hypot(.23,.27),.076,.114).rotateZ(s*.865)
     .translate(x+s*.119,9.077,face*1.217),oak);
   }
  }
  box('oak',14.62,.155,.225,0,9.233,face*1.252,oak.clone().multiplyScalar(.82));
 }
 for(const s of [-1,1]){
  box('plaster',.23,1.75,2.00,s*(half-.115),8.36,0,plaster.clone().multiplyScalar(.86));
  box('oak',.16,.20,2.22,s*half,8.81,0,oak);
 }
 // A lean slate hip with a closed deck, so the profile holds at ground
 // level and from the raised view. Joint noise is deterministic.
 const at=(r,s,x)=>{
  const f=r/6,len=7.63-.67*(1-f),u=x*len;
  return [u,eaves+1.03*(1-f)**1.04,s*(r*.267)];
 };
 for(const side of [-1,1])for(let row=0;row<6;row++)for(let i=0;i<42;i++){
  const a=-1+i*2/42,b=a+2/42-.0011;
  const quad=[at(row,side,a),at(row,side,b),at(row+1,side,a),at(row+1,side,b)];
  const ids=side===1?[0,2,1,1,2,3]:[0,1,2,1,3,2];
  add('tile',surf(quad.flat(),ids),slate.clone().multiplyScalar(.76+.41*R(i*56+row*17+side)));
  add('oak',surf(quad.map(([x,y,z])=>[x,y-.065,z]).flat(),ids.slice().reverse()),oak.clone().multiplyScalar(.68));
  roof++;
 }
 for(const s of [-1,1]){
  const side=[at(0,1,s),at(6,1,s),at(6,-1,s)].flat();
  add('tile',surf(side,s===1?[0,2,1]:[0,1,2]),slate.clone().multiplyScalar(.79));
  add('oak',surf(side.map((k,i)=>i%3===1?k-.063:k),s===1?[0,1,2]:[0,2,1]),oak);
 }
 for(let i=0;i<39;i++){
  const width=13.92/39;
  box('tile',width-.007,.105,.178,-6.96+(i+.5)*width,eaves+1.042,0,
   slate.clone().multiplyScalar(.80+.27*R(i*71)));
 }
 box('oak',15.22,.13,3.19,0,eaves-.04,0,oak.clone().multiplyScalar(.77));
 const batches=draft.attach(root);scene.add(root);
 return {sourceHeader:header.map(r=>r.source),windows,roofLaps:roof,minimumY:min,maximumY:top,batches,
  originalBeamAndLabelsRetained:true,nativeCollisionChanged:false};
}
