import {buildLinenLaneLoft} from "./linen-lane-loft.mjs";
import * as T from 'three';
import {drafter,frontWall,prism,roof,surf,tag} from './rebuilt-block.mjs';

const C=v=>new T.Color(v);
const P=(x,y)=>new T.Vector2(x,y);
const rnd=i=>{const v=Math.sin(i*35.43+11.9)*31577.137;return v-Math.floor(v);};
const fit={id:40,wall:'#ac9b7f',oak:'#474031',base:'#827968',door:'#605842',
 trim:'#a49172',roof:'#5b6261',sets:[4.37],bay:3,hips:0,roofH:2.19,fitHipRidge:true};
const rect=([x,y,w,h])=>[[x-w/2,y],[x+w/2,y],[x+w/2,y+h],[x-w/2,y+h]];
function timberEnd(d,w,h,t,isEast){
 const lower=[[-w*.239,1.19,w*.295,1.55],[w*.228,1.23,w*.244,1.48]];
 const high=[[-w*.269,3.97,1.12,1.18],[.05,4.13,1.28,1.17],[w*.263,4.02,1.04,1.14]];
 const apertures=[...lower,...high],outline=rect([0,0,w,h]);
 const shape=new T.Shape(outline.map(p=>P(...p)));
 for(const a of apertures)shape.holes.push(new T.Path(rect(a).map(p=>P(...p))));
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.39,bevelEnabled:false}).translate(0,0,-.404),C(fit.wall),t,.016);
 const timber=C(fit.oak),stone=C(fit.base);
 const box=(m,x,y,z,w,h,k,c)=>d.box(m,w,h,k,x,y,z,c,t);
 let stoneCount=0;
 for(let r=0;r<5;r++){
  const y=r*.225+.015,z=y+.216;
  for(let x=-w/2+.009,j=0;x<w/2-.07;j++){
   const s=r*337+j*23+(isEast?73:11),x1=Math.min(w/2-.012,x+.263+.52*rnd(s));
   if(x1-x<.06)break;
   const c=.019+rnd(s+33)*.038;
   const poly=[[x+c,y+.016],[x1-c,y+.008],[x1,y+.068],[x1-.013,z-.031],[x+c,z-.012],[x,y+.077]];
   d.add('limestone',prism(poly,-.018,.037+rnd(s+5)*.065),stone.clone().multiplyScalar(.81+.32*rnd(s+19)),t);
   x=x1+.011;stoneCount++;
  }
 }
 for(const [i,a] of apertures.entries()){
  const [x,y,span,height]=a,l=i<2,s=i*137+(isEast?113:701),tone=C(l?(isEast?'#5f6a56':'#635849'):'#434741');
  d.add(l?'oak':'glass',prism(rect(a),-.431,-.37),tone,t);
  for(const k of [-1,1]){
   box('oak',x+k*(span*.5+.053),y+height*.5,.036,.136,height+.112,.17,timber);
   if(!l)box('oak',x+k*(span*.5-.142),y+height*.5,-.229,.052,height,.063,timber);
  }
  box('oak',x,y+height+.035,.033,span+.338,.146,.198,timber.clone().multiplyScalar(.95));
  box('limestone',x,y-.031,.03,span+.262,.084,.215,stone.clone().multiplyScalar(1.08));
  if(l){
   for(let j=0;j<19;j++)
    box('oak',x+(j-9)*span/19,y+height*.5,-.262,span/19-.006,height-.019,.054,tone.clone().multiplyScalar(.76+.33*rnd(s+j)));
   for(const z of [.24,.76])box('iron',x,y+z*height,-.219,span-.086,.035,.042,C('#4b5046'));
  }else{
   box('oak',x,y+height*.5,-.224,.055,height,.07,timber);
   box('oak',x,y+height*.54,-.222,span,.054,.067,timber);
  }
 }
 for(const y of [1.12,3.38,5.72])box('oak',0,y,.058,w+.02,.154,.197,timber);
 for(const x of [-w*.477,-w*.103,w*.103,w*.475])box('oak',x,4.555,.059,.153,2.35,.205,timber);
 for(const x of [-w*.458,w*.459])
  d.bar('oak',[x,3.43,.121],[x-Math.sign(x)*1.15,4.03,.121],.124,.084,timber,t);
 // Four staggered braces hold a weathered runoff hood close to the facade.
 if(isEast){
  const u=-.11,span=w*.88,y=3.23,lo=u-span/2,hi=u+span/2,z0=.067,z1=.291;
  d.add('tile',surf([lo,y,z0,hi,y,z0,lo,y-.087,z1,hi,y-.087,z1],[0,2,1,1,2,3]),C('#52605b'),t,.027);
  const n=Math.ceil(span/.24);
  for(let i=0;i<n;i++){
   const a=lo+i*span/n,b=lo+(i+.916)*span/n,off=.008*rnd(i*53);
   d.add('tile',surf([a,y+.023,z0,b,y+.019,z0,a,y-.070+off,z1,b,y-.074+off,z1],[0,2,1,1,2,3]),
    C('#53625d').multiplyScalar(.77+.30*rnd(i*69)),t,.023);
  }
  for(const f of [-.39,-.13,.15,.39]){
   const x=u+span*f;
   d.bar('oak',[x,y-.33,.067],[x,y-.097,.253],.103,.075,timber,t);
  }
 }
 return {deepOpenings:apertures.length,stoneCount};
}

export function rebuildSouthWardHouse({scene,base,lots,floorY,linenLoft=false}){
 const l=lots[39],old=[];
 base.traverse(o=>{if(o.isMesh&&tag(o,base)===40)old.push(o);});
 if(l.kind!=='house'||old.length<1)throw Error('South Ward house 40 donor missing');
 const inset=.45,w=l.x1-l.x0-2*inset,k=l.z1-l.z0-2*inset,cx=(l.x0+l.x1)/2,cz=(l.z0+l.z1)/2,d=drafter();
 const faces=[];
 for(const [side,angle,x,z,width] of [
  ['north',Math.PI,cx,l.z0+inset,w],['south',0,cx,l.z1-inset,w],
  ['east',Math.PI/2,l.x1-inset,cz,k],['west',-Math.PI/2,l.x0+inset,cz,k]
 ]){
  const t=new T.Matrix4().makeRotationY(angle).setPosition(x,0,z);
  if(side==='east'||side==='west')faces.push({side,...timberEnd(d,width,l.h,t,side==='east')});
  else if(side==="north"&&linenLoft)faces.push({side,door:[x,0,z],loft:d.preserveShading(count=>frontWall(count,width,l.h,t,fit,{back:false}),()=>buildLinenLaneLoft({d,t,w:width,h:l.h,s:fit,frontWall,prism,surf}))});
  else{frontWall(d,width,l.h,t,fit,{back:side==='south'});faces.push({side,door:[x,0,z]});}
 }
 const t=new T.Matrix4().makeTranslation(cx,0,cz);
 const chimney=roof(d,fit,l.h,w,k,t);
 // Eaves close into the wall instead of exposing a strip of daylight.
 d.box('oak',w+.36,.137,k+.27,0,l.h-.041,0,C(fit.oak),t);
 const root=new T.Group();
 root.name='South Ward linen store, lot 40';
 const batches=d.attach(root),b=new T.Box3().setFromObject(root,true);
 if(b.min.x<l.x0||b.max.x>l.x1||b.min.z<l.z0||b.max.z>l.z1)throw Error('South Ward visual extends beyond original lot');
 const originalGround=[];
 for(const [x,z,axis] of [[cx,l.z0-.36,'x'],[cx,l.z1+.36,'x'],[l.x1+.48,cz,'z'],[l.x0-.48,cz,'z']])
  for(const u of [-.69,0,.69]){
   const a=x+(axis==='x'?u:0),c=z+(axis==='z'?u:0),y=floorY(a,c);
   if(y===null)throw Error('No original South Ward access support');
   originalGround.push([a,y,c]);
  }
 old.forEach(o=>{o.visible=false;});scene.add(root);
 return {lot:40,faces,chimney,originalGround,masked:old.length,batches,visualOnly:true};
}
