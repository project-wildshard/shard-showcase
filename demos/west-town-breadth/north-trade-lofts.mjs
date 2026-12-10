import * as T from 'three';

const C=s=>new T.Color(s);
const R=s=>{const t=Math.sin(s*83.75+.27)*15931.41;return t-Math.floor(t);};
const m=(u,y,span,h)=>[u,y,span,h];
const fields={
 12:{name:'Rope loft',w:9.7,h:10.5,edges:[4.36,7.19,10.50],planes:[.022,.214],
  cells:[[m(-2.45,5.36,1.17,1.13),m(2.35,5.42,1.38,1.29)],
    [m(-2.59,8.49,1.12,1.50),m(0,8.52,1.38,1.62),m(2.53,8.52,1.11,1.48)]]},
 14:{name:'Wheelwright',w:8.7,h:12,edges:[4.36,6.87,9.32,12],planes:[.014,.202,.082],
  cells:[[m(-2.29,5.44,1.52,1.43),m(2.12,5.44,1.55,1.43)],
    [m(-2.44,8.09,1.36,1.47),m(0,8.15,1.28,1.53),m(2.43,8.13,1.34,1.53)],
    [m(-2.23,10.61,1.12,1.49),m(0,10.68,1.39,1.49),m(2.22,10.60,1.12,1.49)]]},
};
const rect=(u,y,w,h)=>[[u-w*.5,y-h*.5],[u+w*.5,y-h*.5],[u+w*.5,y+h*.5],[u-w*.5,y+h*.5]];

export function buildNorthTradeLoft(d,t,prism,s,width,height){
 const spec=fields[s.id];
 if(!spec||Math.abs(width-spec.w)>.002||height!==spec.h)throw Error('North trade envelope mismatch '+s.id);
 const oak=C('#554736'),dry=C('#746150'),plaster=C(s.wall),stone=C('#b2a28a'),dark=C('#262b27'),louvre=C('#5b5946');
 const box=(key,w,h,th,u,y,z,c)=>d.box(key,w,h,th,u,y,z,c,t);
 const bar=(a,b,w,h,key)=>d.bar('oak',a,b,w,h,oak.clone().lerp(dry,.30*R(key)),t);
 const p=(key,shape,a,b,c)=>d.add(key,prism(shape,a,b),c,t,.022);
 const half=width*.5;
 let windows=0,posts=0,braces=0,courses=0;
 for(const [floor,cs] of spec.cells.entries()){
  const bottom=spec.edges[floor],top=spec.edges[floor+1],z=spec.planes[floor],eave=floor===spec.cells.length-1;
  const ink=floor===2?plaster.clone().multiplyScalar(.91):plaster;
  const outline=new T.Shape([[-half,bottom],[half,bottom],[half,top],[-half,top]].map(p=>new T.Vector2(...p)));
  for(const [u,y,w,h] of cs)outline.holes.push(new T.Path(rect(u,y,w,h).map(p=>new T.Vector2(...p))));
  d.add('plaster',new T.ExtrudeGeometry(outline,{depth:.36+z,steps:1,bevelEnabled:false}).translate(0,0,-.36),ink,t,.017);
  // Floor tie and the canted change in wall depth are one piece. The
  // deepest jetty is on the middle wheelwright storey, not the doorway.
  box('oak',width+.018,.163,.265,0,bottom+.039,z+.011,oak);
  if(!eave)box('oak',width+.016,.139,.219,0,top-.081,z+.014,dry);
  if(eave)box('oak',width+.018,.138,.131,0,top-.075,z-.02,oak);
  const cutSpans=cs.map(([u,y,w,h])=>[u-w*.5-.17,u+w*.5+.17]);
  const rails=[-half+.10,...cutSpans.flat(),half-.10];
  for(const [i,u] of rails.entries()){
   const wide=i===0||i===rails.length-1?.166:.112;
   box('oak',wide,top-bottom-.093,.155,u,(bottom+top)*.5,z+.035,oak.clone().lerp(dry,.25*R(i+floor*67+s.id)));posts++;
  }
  for(let j=0;j<rails.length-1;j+=2){
   const lo=rails[j]+.055,hi=rails[j+1]-.055,w=hi-lo;
   // Leave the existing projecting box window clear in the rope-maker's lower loft.
   if(w<.43||(s.id===12&&floor===0&&lo<.04&&hi>-2.74))continue;
   bar([lo,bottom+.14,z+.046],[hi,top-.168,z+.046],.093,.111,j*8+floor*16+s.id);braces++;
  }
  for(const [i,[u,y,w,h]] of cs.entries()){
   const floorY=y-h*.5,cap=y+h*.5,cx=z-.274;
   box('glass',w+.032,h+.036,.041,u,y,cx,dark);
   const taper=.04+(i%2)*.015;
   box('limestone',w+.24,.135,.342,u,floorY-.043,z-.01,stone.clone().multiplyScalar(.86+.18*R(i+floor*49)));courses++;
   for(const edge of [-1,1]){
    p('oak',[[u+edge*(w*.5+.026),floorY+.026],[u+edge*(w*.5+.103),floorY+.024],
      [u+edge*(w*.5+.061),cap+taper],[u+edge*(w*.5-.012),cap+taper]],z-.133,z+.073,oak);
   }
   box('oak',w+.255,.098,.246,u,cap+.028,z+.012,oak);
   if((s.id===14&&floor===2)||(s.id===12&&floor===1&&i===1)){
    for(let k=0;k<11;k++){
     const g=new T.BoxGeometry(w-.066,.053,.165).rotateX(-.33).translate(u,floorY+.09+k*(h-.167)/10,z-.149);
     d.add('oak',g,louvre.clone().lerp(dry,.42*R(k+i*91+s.id)),t,.016);
    }
   }else{
    for(const f of [-.25,0,.25])box('oak',.044,h-.024,.087,u+w*f,y,z-.20,oak);
    for(const yRow of [-.24,.24])box('oak',w-.034,.039,.078,u,y+yRow*h,z-.20,oak);
   }
   windows++;
  }
 }
 return {lot:s.id,side:'east',height,width,workingFrontage:spec.name,windows,posts,braces,slopedSills:courses,
  maxEnvelopeExtension:Math.max(...spec.planes)+.143,lowerBaysKept:true,existingRoofKept:true,visualOnly:true};
}
