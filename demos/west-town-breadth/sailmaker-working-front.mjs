import * as T from 'three';

const C=s=>new T.Color(s);
const R=k=>{const a=Math.sin(k*79.011+.71)*43758.545;return a-Math.floor(a);};

export function rebuildSailmakerFront({d,t,w,bays,prism,surf}){
 if(Math.abs(w-8.70)>.018||bays.length!==2||bays[0].span!==2.46)throw Error('Sailmaker surveyed front changed');
 const stone=C('#a99b84'),lime=C('#c2b396'),oak=C('#67543d'),edge=C('#866b49'),iron=C('#5b6155');
 const P=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.022);
 const B=(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,col,t);
 const l=-w*.5+.016,r=w*.5-.016;
 const clearance=bays.map(({u,span,y0,y1})=>({left:u-span*.5,right:u+span*.5,bottom:y0,top:y1}));
 const spans=(a,b,y,h)=>{
  let s=[[a,b]];
  for(const q of clearance)if(h>q.bottom-.12&&y<q.top+.09){
   const x=q.left-.164,z=q.right+.164;
   s=s.flatMap(([l,r])=>l>=z||r<=x?[[l,r]]:[[l,Math.min(x,r)],[Math.max(z,l),r]].filter(([p,q])=>q-p>.103));
  }
  return s;
 };
 let courses=0,pierStones=0,boltCount=0,clothStrips=0;
 const levels=[.026,.280,.528,.836,1.123,1.403,1.697,1.978,2.265,2.555,2.827,3.087,3.295];
 for(let j=0;j<levels.length-1;j++)for(let x=l,i=0;x<r-.092;i++){
  const n=j*769+i*271;
  const end=Math.min(r,x+.43+.62*R(n+87)+(j%2&&i===0?.16:0));
  const y=levels[j],h=levels[j+1];
  for(const [a,b] of spans(x,end,y,h)){
   P('limestone',[[a+.031,y+.016],[b-.028,y+.011],[b,y+.061],[b-.010,h-.051],[b-.030,h-.016],[a+.026,h-.019],[a,h-.073]],-.029,.065+.043*R(n+489),
     stone.clone().lerp(lime,.17+.43*R(n+13)).multiplyScalar(.86+.23*R(n+73)));courses++;
  }
  x=end+.014;
 }
 for(const x of [-3.50,.20,3.72]){
  const w=x===.20?.348:.447;
  // The splayed stone jambs remain ahead of the wall but clear of the bay cut.
  for(let j=0;j<10;j++){
   const y=.031+j*.316,top=y+.289,a=w*.50-.004*j;
   const [p]=spans(x-a,x+a,y,top).filter(([l,r])=>r-l>.138);
   if(!p)continue;
   const [l,r]=p;
   P('limestone',[[l+.034,y+.022],[r-.028,y+.013],[r,y+.062],[r-.015,top-.047],[r-.025,top-.014],[l+.025,top-.020],[l,top-.055]],.014,.181+.026*R(x*31+j*83),
     stone.clone().lerp(lime,.38+.29*R(x*23+j*171)).multiplyScalar(.91+.18*R(x*19+j*87)));pierStones++;
  }
 }
 B('oak',0,3.281,.113,w-.044,.186,.257,oak);
 for(const [i,q] of bays.entries()){
  const {u,span,y0,y1}=q,back=q.load?-.99:-.747;
  const colors=(i===0?['#bfb28a','#afa383','#9a9c81','#c9b798','#8f9d91']:['#af846c','#b19d75','#8f9c83','#baad89','#a4aea0']).map(C);
  // Bench ends and raked uprights are recessed, not in the public apron.
  for(const dx of [-.33,.33]){
   const x=u+dx*span;
   B('oak',x,y0+.34,-.38,.108,.631,.138,edge);
   d.bar('oak',[x,y0+.10,-.28],[x,y0+.56,-.62],.082,.094,oak,t);
  }
  B('oak',u,y0+.649,-.53,span*.835,.109,.534,edge);
  B('oak',u,y0+.570,-.284,span*.845,.135,.104,oak);
  for(let j=0;j<3;j++){
   const x=u+(j-1)*span*.246,z=-.50-.09*(j%2),y=y0+.77+.065*j,rr=.135+.02*R(j+11);
   const g=new T.CylinderGeometry(rr,rr*.90,span*.241,12,1).rotateZ(Math.PI/2-.27+j*.15).translate(x,y,z);
   d.add('linen',g,colors[j],t,.024);boltCount++;
   B('oak',x,y,z+.004,.03,.044,.045,oak);
  }
  const zz=back+.17;
  for(const x of [u-span*.404,u+span*.404])B('oak',x,(y0+y1)*.5,zz,.09,y1-y0-.15,.118,oak);
  const y=y1-.265;
  B('oak',u,y,zz,span*.84,.079,.098,edge);
  // The hanging sail samples sag and fold independently. Renderer sees the
  // actual curved cloth surfaces, not opaque boxes or painted strips.
  for(let j=0;j<(i===0?3:2);j++){
   const a=u-span*.345+span*.245*j,ww=span*(j===1?.209:.168),hh=.74+R(j*91+i*7)*.31;
   const pos=[],idx=[],nx=8,ny=11;
   for(let v=0;v<=ny;v++)for(let k=0;k<=nx;k++){
    const u=k/nx,b=v/ny;
    pos.push(a+ww*u+.019*b*Math.sin(j+u*4),y-.015-hh*b-.025*Math.sin(u*Math.PI)*b,zz+.056+Math.sin(u*3*Math.PI+j*.2)*(.013+.024*b));
   }
   for(let k=0;k<ny;k++)for(let n=0;n<nx;n++){
    const u=k*(nx+1)+n,v=u+nx+1;idx.push(u,v,u+1,u+1,v,v+1);
   }
   d.add('linen',surf(pos,idx),colors[j+2],t,.023);
   d.add('linen',surf(pos,idx.slice().reverse()),colors[j+2],t,.023);
   for(const xx of [a+.029,a+ww-.027])B('iron',xx,y+.004,zz+.065,.024,.057,.029,iron);
   clothStrips++;
  }
 }
 return {lot:19,side:'west',courses,pierStones,boltCount,clothStrips,clearance,maximumRelief:.242,propsRemainRecessed:true};
}
