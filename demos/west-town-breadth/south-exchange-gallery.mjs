import * as T from 'three';

const c=x=>new T.Color(x);
const vec=([x,y])=>new T.Vector2(x,y);
const rnd=n=>{const a=Math.sin(n*27.715+7.1)*43385.47;return a-Math.floor(a);};

export function southExchangeGallery({d,t,s,w,h,prism,arc,surround,frontWall,shadedInterior=false}){
 const split=3.44,plaster=c('#a9a594'),limestone=c('#a09a83'),timber=c('#514e3c'),metal=c('#5c6054');
 frontWall(d,w,split,t,{...s,sets:[]},{doors:true,back:true});
 // Triple vaulted side gallery: a recessed function between the tall
 // market front and the cart lane, rather than three pasted windows.
 const cells=[{u:-w*.303,r:.84},{u:0,r:.91},{u:w*.303,r:.84}];
 const sill=3.81,head=5.52,ped=3.60;
 const outline=new T.Shape([[-w/2,split],[w/2,split],[w/2,h],[-w/2,h]].map(vec));
 for(const {u,r} of cells)outline.holes.push(new T.Path(arc(u,sill,head,r).map(vec)));
 d.add('plaster',new T.ExtrudeGeometry(outline,{depth:.37,bevelEnabled:false}).translate(0,0,-.39),plaster,t,.016);
 const box=(m,x,y,z,a,b,q,j)=>d.box(m,a,b,q,x,y,z,j,t);
 const wallTone=i=>plaster.clone().lerp(timber,.39+i*.035);
 for(const [i,{u,r}] of cells.entries()){
  surround(d,u,sill,head,r,t,limestone.clone().lerp(plaster,.37),i*123+33);
  d.add('oak',prism(arc(u,sill,head,r),-.98,-.95),timber.clone().multiplyScalar(.67+i*.03),t,.022);
  if(shadedInterior){
   // A blind gallery is a finished volume. The old arched back alone
   // let bright sky appear between the lateral return and impost blocks.
   const cap=head+r+.18, shade=wallTone(i);
   box('plaster',u,(sill+cap)/2,-1.028,2*r+.37,cap-sill+.26,.103,shade);
   for(const sign of [-1,1])box('plaster',u+sign*(r+.064),(sill+cap)/2,-.703,.14,cap-sill+.19,.68,shade);
   box('plaster',u,cap,-.704,2*r+.27,.13,.695,shade);
  }
  for(const a of [-1,1])box('limestone',u+a*(r+.042),(sill+head)/2,-.639,.143,head-sill,.565,limestone);
  // Rounded vault around the recess, each stone spans front to back.
  for(let j=0;j<12;j++){
   const a=j*Math.PI/12+.014,b=(j+1)*Math.PI/12-.014,R=r+.106;
   d.add('limestone',prism([[u+r*Math.cos(a),head+r*Math.sin(a)],[u+R*Math.cos(a),head+R*Math.sin(a)],
    [u+R*Math.cos(b),head+R*Math.sin(b)],[u+r*Math.cos(b),head+r*Math.sin(b)]],-.89,-.098),
    limestone.clone().multiplyScalar(.72+.22*rnd(i*45+j)),t,.017);
  }
  // Recess floor and restrained oak rail, below the vault spring.
  box('limestone',u,sill-.058,-.378,2*r+.298,.129,1.09,limestone.clone().multiplyScalar(.88));
  box('oak',u,sill+.41,-.136,2*r-.031,.067,.12,timber);
  for(let z=0;z<8;z++)box('iron',u+(z/7-.5)*r*1.72,sill+.202,-.141,.044,.43,.055,metal);
  if(i===1){
   box('oak',u,head-.04,-.831,.126,head-sill+r*.537,.09,timber);
   box('oak',u,head-.098,-.83,r*1.87,.073,.089,timber);
  }else{
   for(let k=0;k<8;k++)box('oak',u,head-.09-k*.17,-.812,r*1.85,.05,.13,timber.clone().multiplyScalar(.79+.23*rnd(i+k*131)));
  }
 }
 for(const [i,x] of [-w*.462,-w*.151,w*.151,w*.462].entries()){
  box('limestone',x,(ped+6.75)*.5,-.005,.274,6.75-ped,.168,limestone.clone().multiplyScalar(.83+.06*i));
  for(const [y,w,h] of [[ped,.48,.23],[5.49,.36,.135],[6.70,.42,.16]])box('limestone',x,y,.037,w,h,.284,limestone.clone().lerp(plaster,.23));
 }
 // The continuous sill meets recessed masonry, with only 0.32 m of
 // frontage projection and no annex, floor, collision or path changes.
 for(const [y,w0] of [[3.49,.241],[6.83,.196],[7.33,.226]])
  box('limestone',0,y,.057,w-.014,.104,w0,limestone.clone().lerp(plaster,.33));
 return {lot:33,face:'north',vaultedBays:3,doorKept:true,doorAxis:[0,0],maxProjection:.17,roadUnchanged:true,...(shadedInterior?{blindRecessEndCaps:3}:{})};
}
