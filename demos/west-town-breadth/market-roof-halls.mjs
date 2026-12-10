import * as T from 'three';
import {drafter,prism,surf,tag} from './rebuilt-block.mjs';

const styles={
 24:{tile:'#69766d',oak:'#555447',stone:'#9e9983',lead:'#525d53',rise:3.18,hip:.64,label:'Guild slate hall'},
 25:{tile:'#926b52',oak:'#665346',stone:'#ae9e82',lead:'#635f52',rise:2.76,hip:1.52,label:'Clay-roofed service house'},
};
const C=(s,i=0)=>new T.Color(s).multiplyScalar(.93+.14*(.5+.5*Math.sin(i*14.17+.3)));
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);

// Work in the length of the ridge. All four roof faces have a real hip,
// solid underlay and individual side-lapped courses. Both timber soles
// bear behind the eave rather than floating above the former flat cap.
export function buildMarketRoofHall(d,t,id,w,k,y=9){
 const p=styles[id];
 if(!p||w<8||k<8)throw Error('Bad market roof inputs');
 const X=(w+.36)*.5,Z=(k+.43)*.5,Y=y+p.rise;
 const ends=[[-X,y,-Z],[X,y,-Z],[X,y,Z],[-X,y,Z]],ridge=[[-X+p.hip,Y,-.091],[X-p.hip,Y,-.091]];
 const solid=(m,q,z0,z1,c)=>d.add(m,prism(q,z0,z1),c,t,.019);
 const box=(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,col,t);
 const beam=(m,A,B,W,H,col)=>d.bar(m,A,B,W,H,col,t);
 const sheet=(m,A,B,D,E,col)=>{
  const up=(B[2]-A[2])*(D[0]-A[0])-(B[0]-A[0])*(D[2]-A[2]);
  d.add(m,surf([...A,...B,...D,...E],up>0?[0,1,2,1,3,2]:[0,2,1,1,2,3]),col,t,.016);
 };
 let tiles=0;
 for(const [f,[A,B,H,J]] of [[ends[0],ends[1],ridge[0],ridge[1]],
  [ends[1],ends[2],ridge[1],ridge[1]],[ends[2],ends[3],ridge[1],ridge[0]],[ends[3],ends[0],ridge[0],ridge[0]]].entries()){
  sheet('tile',A,B,H,J,C(p.tile,f).multiplyScalar(.72));
  const n=Math.ceil(Math.hypot(...A.map((v,i)=>v-H[i]))/.27);
  const place=(s,u,up)=>mix(mix(A,H,s),mix(B,J,s),u).map((v,i)=>v+(i===1?up:0));
  for(let row=0;row<n;row++){
   const s=row/n,b=Math.min(1,(row+1.19)/n);
   const width=Math.hypot(...mix(A,H,s).map((v,i)=>v-mix(B,J,s)[i]));
   const m=Math.max(1,Math.round(width/.39));
   for(let j=-1;j<m;j++){
    const start=Math.max(.006,(j+(row%2)*.51)/m+.012/m);
    const end=Math.min(.994,(j+1+(row%2)*.51)/m-.012/m);
    if(end-start<.037/m)continue;
    const [a,c,e,g]=[place(s+.003,start,.052),place(s+.003,end,.047),place(b,start,.020),place(b,end,.025)];
    sheet('tile',a,c,e,g,C(p.tile,f*319+row*47+j*71));
    tiles++;
   }
  }
  const bearing=([x,,z])=>[x,y-.113,z];
  beam('oak',bearing(A),bearing(B),.167,.215,C(p.oak,f));
  const sill=([x,,z])=>[x*.975,y-.256,z*.975];
  beam('limestone',sill(A),sill(B),.107,.135,C(p.stone,f));
  const [ax,,az]=A,[bx,,bz]=B;
  box('oak',(ax+bx)*.5,y-.041,(az+bz)*.5,Math.abs(ax-bx)+.03,.112,Math.abs(az-bz)+.03,C(p.oak,f));
  beam('tile',A.map((v,i)=>v+(i===1?.047:0)),H.map((v,i)=>v+(i===1?.047:0)),.173,.109,C(p.tile,f+9));
 }
 beam('tile',ridge[0].map((v,i)=>v+(i===1?.048:0)),ridge[1].map((v,i)=>v+(i===1?.048:0)),.237,.131,C(p.tile,41));
 // Seated chimney. The saddle follows the fitted roof plane under its cap.
 const cx=id===24?-X*.36:X*.44,cz=-Z*.48;
 const roofAt=(x,z)=>y+p.rise*Math.min((X-Math.abs(x))/p.hip,(z+Z)/(Z-.091),(Z-z)/(Z+.091));
 const cc=[[-.43,-.34],[.43,-.34],[-.43,.34],[.43,.34]].map(([a,b])=>[cx+a,roofAt(cx+a,cz+b)+.051,cz+b]);
 sheet('iron',...cc,C(p.lead,id));
 const ch=Math.min(...cc.map(v=>v[1]))-.092;
 solid('limestone',[[cx-.32,ch],[cx+.35,ch],[cx+.33,ch+1.47],[cx-.30,ch+1.47]],cz-.27,cz+.28,C(p.stone,19));
 box('limestone',cx,ch+1.45,cz,.81,.15,.69,C(p.stone,33));
 box('iron',cx,ch+1.59,cz,.52,.17,.41,C(p.lead,73));
 return {id,use:p.label,tiles,ridge:Y,roofChimneySeat:ch,span:[2*X,2*Z],nativeCollisionChanged:false};
}

export function fitGuildRoofHall({scene,base,lot}){
 if(lot.x0!==-65||lot.x1!==-56||lot.z0!==-32||lot.z1!==-21||lot.h!==9)throw Error('Guild roof lot changed');
 const edits=[];
 base.traverse(o=>{
  if(!o.isMesh||tag(o,base)!==24)return;
  if(o.name==='LOT_24_house_3'){
   edits.push({name:o.name,masked:true});o.visible=false;
  }else if(o.name==='LOT_24_house_2'){
   const g=o.geometry,p=g.attributes.position,src=g.index,keep=[];let cuts=0;
   for(let i=0;i<(src?.count??p.count);i+=3){
    const ids=[0,1,2].map(j=>src?src.getX(i+j):i+j);
    if(ids.every(k=>p.getY(k)>=8.70)){cuts++;continue;}
    keep.push(...ids);
   }
   if(cuts<4||keep.length<3)throw Error('Guild roof stock crown not located');
   const q=g.clone();q.setIndex(keep);o.geometry=q;edits.push({name:o.name,cuts,retained:keep.length/3});
  }
 });
 if(edits.length!==2)throw Error('Guild roof unexpected source mesh set');
 const d=drafter(),g=new T.Group();
 const t=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(-60.5,0,-26.5);
 const proof=buildMarketRoofHall(d,t,24,10.2,8.2);
 g.name=styles[24].label;d.attach(g);scene.add(g);return {...proof,edits};
}
