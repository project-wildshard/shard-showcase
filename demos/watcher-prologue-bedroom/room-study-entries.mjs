// Different construction rather than four materials on the same rectangle.
// Footprint and hinges stay fixed so the doorway/reverse cameras still match.
export function buildStudyEntry(T,room,i,{mat,b,post,solid,wood,trim,wall,rail,white,hash}){
 const z=2.119, y=2.071;
 const metal=mat([0x323947,0xa88652,0xa39ba7,0x393443][i],.42,{metalness:i===3?0:.48});
 const accent=mat([0x708391,0xb78550,0xdcd2e0,0xcd935c][i],.73);
 const paint=mat([0x625a60,0xa67b56,0xc6b9cb,0xc09a78][i],.85);
 const door=new T.Group();
 door.position.set(-.51,0,2.14);door.rotation.y=1.76;room.add(door);
 door.name=['Indigo apartment fire leaf','Oak pegged frame-and-panel leaf','Lavender frosted panel leaf','Cel contrasting three-panel door'][i];
 const block=(name,w,h,d,x,y,z,m,r=0)=>b(name,w,h,d,x,y,z,m,door,r);
 const edge=[metal,trim,accent,trim][i];
 for(const x of [-.533,.533]){
  b('Full-depth entry lining',.046,2.074,.228,x,1.037,2.184,edge,room,.003);
  if(i!==2)b('Bedroom-side casing',i===1?.073:.056,2.13,.037,x,1.065,z,edge,room,i===1?.008:.003);
 }
 if(i!==2)b('Door head casing',1.15,.071,.039,0,y+.045,z,edge,room,i===1?.009:.002);
 b('Real threshold bridge',1.055,.017,.098,0,.003,2.198,i===0?metal:i===2?white:wood,room,.004);
 const leaf=i===0?paint:i===2?accent:wood;
 block('Full structural leaf',.956,2.032,.043,.479,1.025,0,leaf,.011);
 const fix=(name,r,x,y,s,m)=>{
  const o=solid(name,new T.CylinderGeometry(r,r,.005,12),m,x,y,s*.027,door);o.rotation.x=Math.PI*.5;
 };
 for(const side of [-1,1]){
  const face=side*.024;
  if(i===0){
   for(const x of [.035,.923])block('Folded metal door hem',.023,1.984,.014,x,1.026,face,metal,.003);
   for(const py of [.087,1.963])block('Reinforced steel door end',.91,.042,.015,.479,py,face,metal,.003);
   block('Inset narrow wired privacy lite frame',.147,.86,.020,.287,1.36,face,metal,.003);
   const frosted=mat(0x495965,.51,{emissive:0x496272,emissiveIntensity:.22});
   block('Blue privacy glass',.112,.816,.014,.287,1.36,side*.038,frosted,.004);
   for(let j=0;j<16;j++)block('Faint horizontal mesh in wired glass',.105,.0012,.002,.287,.976+j*.0493,side*.046,accent);
  }else if(i===1){
   for(const x of [.065,.891])block('Solid oak door stile',.112,1.988,.022,x,1.025,face,wood,.008);
   for(const py of [.102,.821,1.932])block('Pinned oak cross rail',.785,.094,.024,.479,py,face,wood,.007);
   for(const [py,h] of [[.455,.61],[1.376,.993]]){
    block('Recessed oak field',.713,h,.015,.479,py,face,trim,.012);
    block('Raised oak panel center',.639,h-.077,.013,.479,py,side*.038,wood,.015);
   }
   for(const x of [.122,.836])for(const py of [.104,.821,1.934])fix('Visible end-grain peg',.009,x,py,side,metal);
  }else if(i===2){
   const Frost=mat(0xa8a1bc,.69,{emissive:0xa7a9c0,emissiveIntensity:.13});
   block('Pale frosted upper glass surround',.683,.896,.025,.466,1.401,face,paint,.019);
   block('Pearl privacy glass',.624,.834,.021,.466,1.401,side*.040,Frost,.019);
   for(let k=0;k<15;k++)block('Pressed vertical glass ribs',.004,.794,.004,.175+k*.0413,1.400,side*.052,accent,.0015);
   block('Soft inset lower panel',.679,.602,.017,.462,.519,face,paint,.028);
   block('Raised lavender lower panel',.620,.553,.013,.462,.519,side*.038,accent,.029);
  }else{
   for(const [py,h,w] of [[.43,.49,.693],[1.10,.65,.693],[1.69,.284,.493]]){
    block('Cel maple deep panel line',w,h,.019,.479,py,face,trim);
    block('Cel flat chamfered pane',w-.035,h-.045,.021,.479,py,side*.035,accent,.008);
   }
   block('Single bold horizontal shadow line',.87,.025,.017,.479,1.480,side*.038,metal);
  }
  block('Handle escutcheon',i===0?.063:.049,.116,.021,.879,1.018,face,metal,.008);
  block('Door lever stem',.028,.032,.044,.878,1.038,side*.046,metal,.004);
  block('Easy-grip interior lever',i===3?.128:.110,.024,.030,.831,1.044,side*.065,metal,.006);
 }
 for(const py of [.242,1.011,1.781])post('Visible hinge barrel',[-.509,py-.033,2.126],[-.509,py+.033,2.126],.011,metal);
 if(i===2){
  const curve=(rx,ry,h)=>Array.from({length:23},(_,j)=>[rx*Math.cos(j*Math.PI/22),h+ry*Math.sin(j*Math.PI/22),z-.012]);
  for(const [rx,ry,h,r,m] of [[.555,.174,1.952,.022,accent],[.587,.198,1.952,.010,paint]]){
   const pts=curve(rx,ry,h).map(p=>new T.Vector3(...p));
   solid('Eased plaster arch trim',new T.TubeGeometry(new T.CatmullRomCurve3(pts),38,r,8,false),m,0,0,0);
   for(const x of [-rx,rx])b('Continuous arch casing leg',r*2,1.95,.041,x,.977,z-.012,m,room,r*.37);
  }
 }
 // Short visible landing only, not a separate explorable map. Every piece
 // stays behind the existing doorway and renders correctly at oblique angles.
 const floor=mat([0x535963,0xae825e,0xb9b2ba,0xb98764][i],.91);
 b('Landing return',1.66,2.59,.12,0,1.296,3.15,paint);
 b('Landing structure',1.56,.043,1.03,0,-.021,2.68,floor);
 for(const x of [-.77,.77])b('Landing side wall',.085,2.59,1.06,x,1.296,2.69,wall);
 b('Landing overhead',1.62,.08,1.02,0,2.568,2.69,paint);
 const tints=[0x5b626c,0xad825b,0xc3b9c3,0xb78c65];
 for(let j=0;j<[5,8,4,4][i];j++){
  const count=[5,8,4,4][i];
  const m=mat(new T.Color(tints[i]).multiplyScalar(.83+.25*hash(j,i+36)),.81);
  const long=i===1||i===3;
  b('Separate landing tiles or boards',long?1.54/count-.006:1.534,.012,long?1.01:1.01/count-.007,
    long?-.77+1.54*(j+.5)/count:0,.002,long?2.68:2.175+1.01*(j+.5)/count,m);
 }
 if(i===0){
  for(const x of [-.22,.235]){
   b('Flush utility cupboard door',.439,1.69,.028,x,1.006,3.061,accent,room,.004);
   for(let j=0;j<12;j++)b('Recessed vent slat',.327,.014,.012,x,1.405+j*.032,3.040,metal);
   b('Inset locker pull',.021,.090,.018,x+(x<0?.181:-.181),1.029,3.032,metal);
  }
  b('High opaque landing light cover',.69,.072,.048,0,2.227,3.061,mat(0x9daab8,.74,{emissive:0x7795b2,emissiveIntensity:.38}),room,.014);
 }else if(i===1){
  b('Timber half-height landing cabinet',1.24,.820,.192,0,.423,2.992,wood,room,.014);
  for(const x of [-.289,.289]){
   b('Inset cupboard front',.546,.606,.027,x,.418,2.881,trim,room,.010);
   b('Wide inset pull',.139,.022,.032,x,.629,2.858,metal,room,.005);
  }
  b('Landing cabinet crown',1.30,.037,.242,0,.838,2.981,wood,room,.009);
  b('Oak landing peg strip',1.12,.084,.025,0,1.436,3.070,trim,room,.006);
  for(let j=0;j<4;j++)post('Rounded wooden landing peg',[-.39+j*.26,1.44,3.055],[-.39+j*.26,1.475,2.986],.013,wood,room);
  b('Woven landing runner',.54,.010,.46,0,.011,2.64,mat(0x7d7158,.99),room,.008);
 }else if(i===2){
  b('Frosted landing transom liner',1.19,1.43,.056,.015,1.312,3.053,accent,room,.016);
  b('Diffused blank daylight in frosted landing panel',1.07,1.31,.023,.015,1.312,3.014,mat(0xc8cfe0,.8,{emissive:0x9cadd8,emissiveIntensity:.33}),room,.010);
  for(const x of [-.34,0,.35])b('Landing fluted window stile',.025,1.39,.026,x,1.31,2.992,paint,room,.004);
  b('Landing frosted panel crosspiece',1.15,.032,.036,.015,1.444,2.988,paint,room,.004);
  b('Curved landing quarter sill',1.25,.050,.147,.015,.597,2.971,accent,room,.016);
 }else{
  b('Cel deep landing alcove surround',1.196,1.91,.049,0,.981,3.056,metal);
  b('Cel flat honey rear panel',1.101,1.808,.047,0,.981,3.027,accent);
  for(const py of [.307,.685,1.56])b('Cel heavy shadow division',1.09,.039,.033,0,py,2.994,metal);
  b('Cel blue landing shelf',1.03,.069,.208,0,1.312,2.947,mat(0x425889,.86));
 }
}
