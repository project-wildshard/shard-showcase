import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';

const C=x=>new T.Color(x);
const R=k=>{const u=Math.sin(k*91.91+.22)*41743.711;return u-Math.floor(u);};
const shops=[
 {id:1,name:'Tinker Rook',form:'twin asymmetric clay gables',s:-1,length:14.30,depth:13.73,
  wall:'#ac9474',stout:'#6a5140',roof:'#895c43',ridge:3.02,hip:0},
 {id:2,name:'Weapons shop',form:'low hipped charcoal slate',s:1,length:14.61,depth:13.73,
  wall:'#8c8775',stout:'#4c4c3f',roof:'#57615d',ridge:2.12,hip:2.75},
];

export function rebuildMarketRoofs({scene,base,lots,floorY}){
 const root=new T.Group();root.name='West market signature roofs';
 const stats=[],guards=[];
 for(const spec of shops){
  const l=lots[spec.id-1],cx=(l.x0+l.x1)*.5,cz=(l.z0+l.z1)*.5;
  if(l.kind!=='shop'||Math.abs(cx+64.5)>.01||Math.abs(cz-13*spec.s)>.01)throw Error('Original shop lot shifted');
  const meshList=[];
  base.traverse(o=>{
   if(!o.isMesh)return;
   for(let p=o;p&&p!==base;p=p.parent){
    const m=p.name.match(/LOT\D+(\d+)/i);
    if(m&&Number(m[1])===spec.id){meshList.push(o);break;}
   }
  });
  const byMat=k=>meshList.filter(o=>new RegExp('W0b '+k+'$', 'i').test(o.material?.name??''));
  const roofDonor=byMat('roof');
  const glassDonor=byMat('glass'),awningDonor=byMat('teal');
  if(glassDonor.length!==1||awningDonor.length!==1)throw Error('Original display primitives shifted');
  const oldGlass=glassDonor[0].material;
  const glassTone=spec.id===1?'#394b48':'#424a46';
  glassDonor[0].material=new T.MeshStandardMaterial({name:oldGlass.name,color:glassTone,roughness:.49,metalness:.13});
  awningDonor[0].visible=false;
  if(roofDonor.length!==1)throw Error('Exact market roof primitive missing');
  const t=new T.Matrix4().makeTranslation(cx,0,cz);
  const d=drafter(),roof=C(spec.roof),plaster=C(spec.wall),oak=C(spec.stout);
  const half=spec.length*.5,w=spec.depth*.5,baseY=9.74,ridgeY=baseY+spec.ridge;
  const split=-1.42;
  const B=(k,x,y,z,sx,sy,sz,c)=>d.box(k,sx,sy,sz,x,y,z,c,t);
  const bar=(a,b,wd,h,c)=>d.bar('oak',a,b,wd,h,c,t);
  const add=(type,p,ix,c,spread=.05)=>d.add(type,surf(p.flat(),ix),c,t,spread);
   const tiles=(a,b,c,d0,seed,wid=.38,depth=.37)=>{
   const lerp=(l,r,k)=>l.map((v,i)=>v+(r[i]-v)*k);
   const uLen=Math.hypot(...a.map((v,i)=>v-b[i]));
   const vLen=Math.hypot(...a.map((v,i)=>v-d0[i]));
   const cols=Math.ceil(uLen/wid),rows=Math.ceil(vLen/depth);
   const get=(u,v,dy=0)=>{const p=lerp(lerp(a,b,u),lerp(d0,c,u),v);p[1]+=dy;return p;};
   const orient=(points,ix)=>{
    const [a,b,c]=points.map(p=>new T.Vector3(...p));
    return b.sub(a).cross(c.sub(a)).y>=0?ix:ix.reduce((p,n,i)=>(i%3===0&&p.push(n,ix[i+2],ix[i+1]),p),[]);
   };
   const surface=[a,b,c,d0],plane=[0,1,2,0,2,3];
   add('tile',surface,orient(surface,plane),roof.clone().multiplyScalar(.67));
   let count=0;
   for(let row=0;row<rows;row++){
    const v0=row/rows,v1=(row+.94)/rows;
    for(let col=-1;col<cols;col++){
     const k=seed+col*41+row*977,u0=Math.max(.001,(col+(row%2)*.48)/cols),u1=Math.min(.999,(col+(row%2)*.48+.95)/cols);
     if(u1-u0<.004)continue;
     const h=.027+.015*R(k),m=(u0+u1)*.5;
     const verts=[get(u0,v0,h),get(m,v0,h+.025),get(u1,v0,h),get(u1,v1,.014),get(m,v1,.026),get(u0,v1,.014)];
     const ind=[0,1,5,1,4,5,1,2,4,2,3,4];
     add('tile',verts,orient(verts,ind),roof.clone().multiplyScalar(.75+.46*R(k+3)),.034);
     count++;
    }
   }
   return count;
  };
  let n=0;
  if(spec.id===1){
   // A taller main gable and a shorter service gable cross the original roof slab.
   const gables=[{x0:-half,x1:split,peak:ridgeY,zc:-.37},{x0:split,x1:half,peak:ridgeY-.65,zc:.64}];
   for(const [i,q] of gables.entries()){
    for(const side of [-1,1]){
     const z=side*w;
     n+=tiles([q.x0,baseY,z],[q.x1,baseY,z],[q.x1,q.peak,q.zc],[q.x0,q.peak,q.zc],91*i+side*201);
     bar([q.x0,baseY-.045,z],[q.x1,baseY-.045,z],.17,.16,oak);
     for(const x of [q.x0,q.x1]){
      bar([x,baseY,z],[x,q.peak,q.zc],.15,.12,oak);
     }
     for(let j=0;j<15;j++){
      const x=q.x0+(j+.5)*(q.x1-q.x0)/15;
      B('oak',x,baseY-.17,z-side*.045,.10,.28,.25,oak);
     }
    }
    B('tile',(q.x0+q.x1)*.5,q.peak+.018,q.zc,q.x1-q.x0,.12,.23,roof);
    for(const x of [q.x0,q.x1]){
     const xz=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(x,0,0).premultiply(t);
     d.add('plaster',prism([[-w,baseY],[w,baseY],[-q.zc,q.peak]],-.055,.055),plaster,xz,.044);
     const face=x===q.x0?-1:1;
     if(Math.abs(x-split)<.001)continue;
     B('oak',x+face*.065,baseY+spec.ridge*.33,q.zc,.13,.69,.71,oak);
     for(let slat=0;slat<4;slat++)B('limestone',x+face*.14,baseY+spec.ridge*.33-.20+slat*.13,q.zc,.075,.042,.58,plaster.clone().multiplyScalar(.82));
     bar([x+face*.06,baseY,q.zc],[x+face*.06,q.peak-.26,q.zc],.16,.15,oak);
    }
   }
  }else{
   const hip=spec.hip;
   for(const side of [-1,1]){
    n+=tiles([-half,baseY,side*w],[half,baseY,side*w],[half-hip,ridgeY,0],[-half+hip,ridgeY,0],51+side*91,.43,.41);
    const x=side*half;
    n+=tiles([x,baseY,-w],[x,baseY,w],[side*(half-hip)-.015,ridgeY,0],[side*(half-hip)+.015,ridgeY,0],109+side*131,.43,.41);
    bar([-half,baseY-.06,side*w],[half,baseY-.06,side*w],.18,.16,oak);
    bar([x,baseY-.06,-w],[x,baseY-.06,w],.18,.16,oak);
    for(const zz of [-w,w])bar([x,baseY+.027,zz],[side*(half-hip),ridgeY+.027,0],.11,.13,roof);
   }
   B('tile',0,ridgeY+.023,0,2*(half-hip),.115,.22,roof);
  }
  {
   // Carry beams to both alleys without hiding the already established shop signs or doors.
   // Close the roof-to-wall joint rather than letting the roof silhouette
   // float above the original parapet. Keep a continuous shadow fascia.
   for(const zz of [-w+.10,w-.10]){
    B('plaster',0,9.365,zz,spec.length-.09,.775,.115,plaster);
    B('oak',0,9.714,zz,spec.length-.03,.119,.188,oak);
   }
   for(const side of [-1,1]){
    B('plaster',side*(half-.07),9.365,0,.131,.775,spec.depth-.10,plaster);
    B('oak',side*(half-.043),9.714,0,.135,.117,spec.depth-.03,oak);
   }
   for(const zz of [-w+.15,w-.15]){
    for(const u of [-half+.36,half-.36]){
     B('oak',u,8.66,zz,.24,1.43,.20,oak);
    }
    B('oak',0,9.12,zz,spec.length-.28,.19,.19,oak);
   }
   for(const side of [-1,1])for(const z of [-(w-.37),w-.37])
    B('limestone',side*(half-.14),8.21,z,.39,.32,.38,plaster.clone().multiplyScalar(.87));
  }
  // Replace blank turquoise surfaces with a fitted frontage. This is
  // exterior shop art, not an interaction or door implementation.
  const street=-spec.s;
  const stainedOak=C(spec.id===1?'#624c34':'#413b32');
  const wallBase=C(spec.id===1?'#91806a':'#777365'),brass=C('#998357'),recess=C('#2d302a');
  const whiteWash=C(spec.id===1?'#c1a57f':'#a3a092');
  const outer=new T.Matrix4().makeRotationY(street>0?0:Math.PI).setPosition(cx,0,cz);
  const FB=(m,w,h,dd,x,y,z,c)=>d.box(m,w,h,dd,x,y,z,c,outer);
  for(const side of [-1,1]){
   const rot=new T.Matrix4().makeRotationY(side*Math.PI/2).setPosition(cx,0,cz);
   for(let j=0;j<3;j++)for(let x=-6.48,k=0;x<6.41;k++){
    const end=Math.min(6.48,x+.48+.37*R(spec.id*172+j*71+k*9));
    if(end-x>.082)d.add('limestone',prism([[x+.02,.11+j*.185],[end-.021,.11+j*.185],[end,.153+j*.185],[end-.021,.275+j*.185],[x+.02,.276+j*.185],[x,.24+j*.185]],7.176,7.351),wallBase.clone().multiplyScalar(.81+.33*R(side*43+j*83+k*13)),rot);
    x=end+.013;
   }
  }
  // Set the display back behind raised wooden mullions, iron rails and a shallow shelf.
  FB('limestone',9.62,.26,.16,0,.375,6.84,wallBase);
  FB('oak',9.43,2.36,.10,0,1.63,6.80,stainedOak);
  for(let i=0;i<4;i++){
   const x=(i-1.5)*2.12,k=spec.id*311+i*49;
   FB('glass',1.98,1.52,.026,x,1.63,6.882,recess);
   for(const side of [-1,1])FB('oak',.081,1.61,.095,x+side*.937,1.63,6.925,stainedOak);
   for(const y of [.832,1.33,2.39])FB('oak',1.97,.061,.11,x,y,6.924,stainedOak);
   FB('oak',.062,1.03,.11,x+.21,1.865,6.924,stainedOak);
   // Warm silhouettes behind each front rail, explicitly not gameplay loot.
   const colors=['#ab9067','#756d4b','#92794f','#726e54'].map(C);
   for(let j=0;j<4;j++){
    const q=x-.67+j*.34,h=.11+.31*R(k+j*69),w=.11+.14*R(k+j*83);
    FB(j%2?'oak':'limestone',w,h,.038,q,.9+h*.5,6.907,colors[(i+j)%4]);
   }
  }
  FB('oak',9.71,.106,.135,0,2.507,6.932,stainedOak);
  FB('iron',9.48,.055,.063,0,2.56,6.941,brass);
  // Painted posts and upper rails break up the bare shop wall. The sign
  // lettering and interactive vendor identity stay on their original objects.
  for(const sign of [-1,1]){
   FB('oak',.235,4.06,.12,sign*5.87,2.68,6.815,stainedOak);
   FB('limestone',.37,.43,.183,sign*5.87,.43,6.81,wallBase);
   FB('oak',.32,.19,.15,sign*5.87,4.74,6.83,stainedOak);
  }
  FB('oak',12.24,.145,.15,0,5.52,6.744,stainedOak);
  FB('plaster',12.24,.12,.11,0,5.66,6.725,whiteWash);
  // Keep the slim replacement canopy above the former clearance and inside the lot.
  const canvasTint=spec.id===1?C('#766956'):C('#696d59');
  const awW=5.58;
  for(let j=0;j<13;j++){
   const a=-awW+j*(2*awW/13),b=a+2*awW/13-.012;
   const g=surf([a,3.46,6.63,b,3.46,6.63,b,3.14,6.965,a,3.14,6.965],[0,2,1,0,3,2]);
   d.add('tile',g,canvasTint.clone().multiplyScalar(.82+.27*R(j*113+spec.id)),outer);
  }
  FB('oak',2*awW,.117,.07,0,3.08,6.965,stainedOak);
  // Narrow rear lanes get a deliberate receiving door and a continuous
  // stone skirt, not painted-over display glass or protruding street props.
  const rear=new T.Matrix4().makeRotationY(street>0?Math.PI:0).setPosition(cx,0,cz);
  const RB=(m,w,h,dd,x,y,z,c)=>d.box(m,w,h,dd,x,y,z,c,rear);
  const shift=spec.id===1?1.50:-1.83,doorW=spec.id===1?2.25:2.90;
  for(let row=0;row<3;row++)for(let a=-6.85,j=0;a<6.81;j++){
   const k=spec.id*739+row*83+j*11,end=Math.min(6.85,a+.54+.42*R(k));
   if(end-a>.09&&(end<shift-doorW*.5-.08||a>shift+doorW*.5+.08)){
    const by=.125+row*.174,y1=by+.156;
    d.add('limestone',prism([[a+.022,by],[end-.019,by],[end,by+.052],[end-.018,y1],[a+.019,y1],[a,by+.073]],6.62,6.79),wallBase.clone().multiplyScalar(.78+.37*R(k+8)),rear);
   }
   a=end+.011;
  }
  RB('oak',doorW+.12,2.48,.12,shift,1.31,6.757,stainedOak);
  for(let j=0;j<13;j++){
   const cell=doorW/13,x=shift+(j-6)*cell;
   RB('oak',cell-.012,2.32,.058,x,1.31,6.838,stainedOak.clone().multiplyScalar(.74+.27*R(j*19+spec.id)));
  }
  for(const q of [-1,1]){
   RB('limestone',.21,2.45,.19,shift+q*(doorW*.5+.08),1.36,6.784,wallBase);
   RB('iron',.46,.074,.027,shift+q*(doorW*.5-.225),.83,6.885,C('#5c5846'));
   RB('iron',.46,.074,.027,shift+q*(doorW*.5-.225),1.83,6.885,C('#5c5846'));
  }
  RB('limestone',doorW+.58,.217,.21,shift,2.65,6.783,wallBase);
  RB('limestone',doorW+.19,.14,.187,shift,.09,6.831,wallBase);
  RB('iron',.067,.57,.051,shift,1.12,6.882,C('#5c5846'));
  const kiln=spec.id===1?[-3.6,cz<0?-2.2:2.1]:[4.2,2.1];
  for(let j=0;j<9;j++){
    const cy=ridgeY-1.04+j*.23;
    B('limestone',kiln[0],cy,kiln[1],.72,.219,.76,plaster.clone().multiplyScalar(.74+.25*R(j+spec.id*31)));
  }
  B('limestone',kiln[0],ridgeY+.95,kiln[1],.84,.16,.86,oak);
  const one=new T.Group();one.name=spec.name+' revised shop shell';
  const tri=d.attach(one);
  const a=new T.Box3().setFromObject(one,true);
  if(a.min.x<l.x0-.02||a.max.x>l.x1+.02||a.min.z<l.z0-.02||a.max.z>l.z1+.02)
   throw Error('Shop roof escaped planned lot '+spec.id+': '+JSON.stringify([a.min.toArray(),a.max.toArray()]));
  root.add(one);roofDonor[0].visible=false;
  for(const side of [-1,1])for(const x of [-71,-64.5,-58]){
   const z=cz+side*8.4,y=floorY(x,z);
   if(y==null)throw Error('Original path support missing around '+spec.name);
   guards.push([x,z,y]);
  }
  stats.push({id:spec.id,label:spec.name,form:spec.form,laidTiles:n,tri,bounds:[a.min.toArray(),a.max.toArray()]});
 }
 scene.add(root);
 return {visualOnly:true,shopIdentityAndInteractionsKept:true,shops:stats,support:guards};
}
