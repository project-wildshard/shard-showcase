import * as T from 'three';
import {batch,box,mat,mesh,rod,seed,extrude} from '../bracken-deck/kit.mjs';
const ash=['#958c73','#aaa085','#897c61','#9b927e','#817766'].map(c=>mat(c,.94));
const wet=mat('#53584c',.52), iron=mat('#383e3c',.72,.53), green=mat('#456358',.56,.47);
const brass=mat('#ad8d53',.52,.61), dark=mat('#252d2a',.55,.28);
const cream=mat('#ddc69b',.72,.22), glass=mat('#be6427',.22,.27);
glass.emissive.set('#d65513');glass.emissiveIntensity=.32;
export function runnel(){
 const g=new T.Group();g.name='WSC-MODULE-060 Commons ashlar runnel';
 box(g,ash[2],0,.077,0,4,.154,1.06);
 box(g,wet,0,.168,0,3.99,.033,.49);
 for(const z of [-.365,.365])for(let i=0;i<7;i++){
  const x=(i-3)*.57,h=.12+seed(i*11+z)*.025;
  const m=extrude(g,ash[(i+(z>0?2:0))%5],[[-.277,0],[.277,0],[.272,h*.76],[.214,h],[-.219,h],[-.278,h*.67]],.24,.013);
  m.position.set(x,.16,z-.12);
 }
 for(const x of [-1.13,1.12]){
  box(g,dark,x,.185,0,.61,.058,.56);
  for(let i=0;i<8;i++)box(g,iron,x+(i-3.5)*.072,.233,0,.049,.037,.53);
  for(const z of [-.271,.271])box(g,brass,x,.224,z,.61,.054,.032);
 }
 return batch(g);
}
export function relay(){
 const g=new T.Group();g.name='WSC-PROP-109 Three-weight brass relay';
 const profile=(pts,start,depth,m,b=.02)=>{
  const o=extrude(g,m,pts,depth,b);o.position.z=start;return o;
 };
 profile([[-.90,.03],[.90,.03],[.75,.28],[-.75,.28]],-.38,.76,ash[2]);
 profile([[-.69,.28],[.69,.28],[.65,1.39],[.50,1.62],[-.50,1.62],[-.65,1.39]],-.28,.56,green);
 profile([[-.62,1.43],[-.465,1.65],[.465,1.65],[.62,1.43],[.58,1.39],[-.58,1.39]],-.345,.69,brass);
 box(g,iron,0,.64,.283,1.10,.43,.103);box(g,green,0,.64,.347,1.005,.32,.042);
 box(g,cream,0,.965,.315,.91,.099,.055);
 for(let k=0;k<11;k++)box(g,dark,(k-5)*.067,.965,.345,.016,k%3===0?.050:.033,.006);
 for(let i=0;i<3;i++){
  const x=(i-1)*.358,y=1.21;
  rod(g,dark,[x,y,.278],[x,y,.341],.145,.138,32);
  const ring=mesh(g,new T.TorusGeometry(.113,.023,10,32),brass,x,y,.349);
  const dome=mesh(g,new T.SphereGeometry(.094,24,12),i<2?glass:dark,x,y,.353);dome.scale.z=.35;
  for(const dx of [-.131,.131])rod(g,brass,[x+dx,y-.04,.327],[x+dx,y-.04,.355],.013,.014,8);
  for(let j=0;j<=i;j++)box(g,cream,x+(j-i/2)*.035,1.055,.314,.015,.038,.028);
 }
 for(const x of [-.45,.45])for(const y of [.518,.769])
  rod(g,brass,[x,y,.361],[x,y,.387],.024,.023,8);
 for(const x of [-.52,.52])for(const z of [-.31,.31])
  rod(g,iron,[x,.271,z],[x,.31,z],.058,.047,8);
 for(const z of [-.218,.218])for(const s of [-1,1]){
  const x=.64*s;rod(g,iron,[x,.35,z],[x,1.43,z],.025,.025,9);
 }
 return batch(g);
}
