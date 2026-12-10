import * as T from 'three';

const tone=(hex, seed, amount=.20)=>{
 const f=Math.sin(seed*72.511+.312)*37146.35;
 return new T.Color(hex).multiplyScalar(1+amount*(f-Math.floor(f)-.5));
};
const vertices=p=>p.map(x=>new T.Vector2(...x));
const lintel=(u,w,b,h)=>[[u-w/2,b],[u+w/2,b],[u+w/2,h-.21],[u+w*.42,h],[u-w*.42,h],[u-w/2,h-.21]];

// Rebuild both blind west panels from the foot of the existing upper wall.
export function buildStableWestVentilation({d,t,w,h,prism,surf}){
 if(w<4.95||w>8.23||Math.abs(h-5.25)>.02) throw Error('Stable west wall donor shifted');
 const broad=w>6, vents=(broad?[-w*.246,w*.246]:[0]).map((u,i)=>({u,w:broad?2.61:2.92,b:broad&&i===1?1.42:1.54,h:broad&&i===1?3.54:3.69}));
 const front=0, recess=-.458, seam=4.07;
 const ash='#9f9077', grout='#7b715f', board='#695846', grain='#765f4a', tile='#655f52';
 const block=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.016);
 const box=(m,w,h,z,x,y,v,c)=>d.box(m,w,h,z,x,y,v,c,t);
 const bar=(m,a,b,r,k,c)=>d.bar(m,a,b,r,k,c,t);
 const skin=new T.Shape(vertices([[-w/2,.95],[w/2,.95],[w/2,seam],[-w/2,seam]]));
 for (const v of vents) skin.holes.push(new T.Path(vertices(lintel(v.u,v.w,v.b,v.h))));
 d.add('limestone',new T.ExtrudeGeometry(skin,{bevelEnabled:false,depth:.49}).translate(0,0,-.49),tone(grout,w),t,.02);
 // Continuous bedded stone courses; each stops against an actual cut jamb.
 let courses=0;
 for(let j=0;j<8;j++){
  const y=.96+j*.386,top=Math.min(y+.367,seam-.027);
  const runs=[];let a=-w/2+.018;
  for(const v of vents){
   if(y>=v.h||top<=v.b)continue;
   runs.push([a,v.u-v.w/2-.098]);a=v.u+v.w/2+.098;
  }
  runs.push([a,w/2-.018]);
  for(const [l,r] of runs)for(let x=l,i=0;x<r-.105;i++){
   const seed=317*j+103*i+29*l,step=(.55+.29*Math.sin(seed*8.4)**2),b=Math.min(r,x+step);
   const z=.030+.013*Math.cos(seed*3.13);
   block('limestone',[[x,y+.012],[b-.014,y],[b-.012,top-.017],[x+.015,top]],-.018,z,tone(ash,seed,.26));courses++;x=b;
  }
 }
 // Timber infill is built as an overlaid rail system with alternating old boards.
 box('oak',w,h-seam,.44,0,(seam+h)/2,-.249,tone(board,1));
 const boards=Math.ceil(w/.27);
 for(let j=0;j<boards;j++){
  const step=w/boards,x=(j+.5)*step-w/2;
  box('oak',step-.011,h-seam,.075,x,(h+seam)/2,-.026,tone(grain,119*j,.34));
 }
 box('oak',w,.158,.19,0,h-.088,-.021,tone(board,41));
 box('oak',w,.155,.21,0,seam+.097,.036,tone(board,53));
 for(const u of broad?[-w*.467,0,w*.467]:[-w*.46,w*.46]){
  box('oak',.182,1.094,.177,u,seam+.546,.039,tone(board,u*272));
  const s=u<=0?1:-1;
  bar('oak',[u,seam+.218,.063],[u+s*.67,h-.195,.063],.101,.121,tone(board,u*33));
 }
 let slats=0;
 for(const [i,v] of vents.entries()){
  const {u,w:bw,b,h:y}=v,p=lintel(u,bw,b,y),sideL=u-bw*.5,sideR=u+bw*.5;
  block('oak',p,-.51,recess,tone('#464137',i));
  block('oak',[[sideL-.12,y-.10],[sideR+.12,y-.10],[sideR-.08,y+.13],[sideL+.08,y+.13]],-.26,.12,tone(board,i+2));
  for(const s of [-1,1]){
   const x=u+s*(bw/2-.01);
   box('oak',.148,y-b-.148,.35,x,(b+y-.11)/2,-.166,tone(board,i+s));
   box('limestone',.138,y-b-.174,.464,x+s*.118,(b+y-.21)/2,-.159,tone(ash,i+s*74));
  }
  block('limestone',[[sideL-.15,b-.119],[sideR+.15,b-.119],[sideR+.12,b+.065],[sideL-.12,b+.065]],-.352,.19,tone(ash,83+i));
  for(let q=b+.18,j=0;q<y-.213;j++,q+=.153){
   const z=-.314+.018*Math.sin(j+i);
   const a=[sideL+.083,q+.031,z-.041],b=[sideR-.083,q+.031,z-.041],c=[sideR-.083,q-.027,z+.049],e=[sideL+.083,q-.027,z+.049];
   d.add('oak',surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),tone(grain,i*300+j*51,.27),t,.021);slats++;
  }
  box('oak',.102,y-b-.25,.10,u,(y+b-.18)/2,-.211,tone(board,i+14));
 }
 // Drip ledge is borne by the pilasters, not another unsupported prop.
 const x=w*.5-.04,y=seam-.05;
 const a=[-x,y,.202],b=[x,y,.202],c=[x,y+.139,-.055],e=[-x,y+.139,-.055];
 d.add('tile',surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),tone(tile,71),t,.020);
 bar('oak',a,b,.105,.095,tone(board,9));
 return {panelWidth:w,vents:vents.map(v=>({center:v.u,width:v.w,bottom:v.b,top:v.h})),courses,slats,recessDepth:-recess,front,maximumProjection:.25,stoneFootRetained:true,nativeRoofRetained:true};
}
