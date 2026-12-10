import {seatWestStockLoft,stockLoftOpenings,stockLoftOutline} from './north-service-bearings.mjs';
import * as T from 'three';
import {drafter,prism,tag} from './rebuilt-block.mjs';

const c=t=>new T.Color(t);
const rand=n=>{const r=Math.sin(n*64.661+11)*19836.47;return r-Math.floor(r);};
const P=([x,y])=>new T.Vector2(x,y);
const arch=(x,y,r,cap)=>[[x-r,y],[x+r,y],[x+r,cap],...Array.from({length:18},(_,i)=>{
 const a=(i+1)*Math.PI/18;
 return [x+r*Math.cos(a),cap+r*.83*Math.sin(a)];
})];

export function rebuildNorthLaneCorner({scene,base,lots,floorY,workshopJambs=false,replaceSouth=false}){
 const lot=lots[19],x=lot.x0+.4,cz=(lot.z0+lot.z1)/2,span=lot.z1-lot.z0-.8,limit=span*.5,h=lot.h;
 const donors=[];
 base.traverse(o=>{if(o.isMesh&&tag(o,base)===20&&o.name==='LOT_20_house')donors.push(o);});
 if(donors.length!==1)throw Error('North lane corner requires lot 20 original lime body');
 const donor=donors[0],g=donor.geometry,positions=g.getAttribute('position'),index=g.getIndex(),keep=[];
 const pos=new T.Vector3();let removed=0,southRemoved=0;
 for(let i=0;i<(index?.count??positions.count);i+=3){
  const ids=[i,i+1,i+2].map(j=>index?index.getX(j):j);
  if(ids.every(k=>Math.abs(pos.fromBufferAttribute(positions,k).applyMatrix4(donor.matrixWorld).x-x)<.002))removed++;
  else if(replaceSouth&&ids.every(k=>Math.abs(pos.fromBufferAttribute(positions,k).applyMatrix4(donor.matrixWorld).z-(lot.z1-.4))<.002))southRemoved++;
  else keep.push(...ids);
 }
 if(removed!==2||(replaceSouth&&southRemoved!==2))throw Error('Unexpected North lane donor west panel');
 const shell=g.clone();shell.setIndex(keep);shell.computeBoundingBox();shell.computeBoundingSphere();
 const hiddenTwin=new T.Mesh(shell,donor.material);hiddenTwin.name='Lot 20 render: untouched remainder';
 hiddenTwin.receiveShadow=donor.receiveShadow;hiddenTwin.castShadow=donor.castShadow;
 donor.updateMatrixWorld(true);
 hiddenTwin.matrix.copy(donor.matrixWorld);hiddenTwin.matrixAutoUpdate=false;
 const frame=new T.Matrix4().makeRotationY(-Math.PI*.5).setPosition(x,0,cz),d=drafter();
 const wall=c('#a69c81'),cream=c('#c0ab86'),rock=c('#92907a'),oak=c('#544a38'),green=c('#5c6b59');
 const box=(m,u,y,z,a,b,q,t)=>d.box(m,a,b,q,u,y,z,t,frame);
 // Preserve the original west windows farther down the lane. Only the
 // blind northern pier is opened into two deep sash and louvre recesses.
 const apertures=[[-4.38,1.54,.48,2.73],[-3.74,5.59,.42,6.78]];
 const outline=new T.Shape([[-limit,0],[limit,0],[limit,h],[-limit,h]].map(P));
 for(const cut of workshopJambs?stockLoftOpenings.map(stockLoftOutline):apertures.map(a=>arch(...a)))outline.holes.push(new T.Path(cut.map(P)));
 d.add('plaster',new T.ExtrudeGeometry(outline,{depth:.32,bevelEnabled:false}).translate(0,0,-.316),wall,frame,.018);
 const stock=workshopJambs?seatWestStockLoft({d,t:frame,prism,limit}):null;
 if(!workshopJambs)for(const [j,[u,sill,r,cap]] of apertures.entries()){
  d.add(j?'oak':'glass',prism(arch(u,sill,r,cap),-.371,-.292),j?oak.clone().multiplyScalar(.78):green.clone(),frame,.016);
  for(const sign of [-1,1]){
   for(let k=0;k<4;k++){
    const dz=(cap-sill)/4,py=sill+(k+.5)*dz;
    box('limestone',u+sign*(r+.079),py,.018,.163,dz-.018,.179,cream.clone().lerp(rock,.22+rand(j*74+k+sign)*.32));
   }
  }
  for(let k=0;k<13;k++){
   const a=k*Math.PI/13+.014,b=(k+1)*Math.PI/13-.014,R=r+.164;
   d.add('limestone',prism([[u+r*Math.cos(a),cap+r*.83*Math.sin(a)],[u+R*Math.cos(a),cap+R*.83*Math.sin(a)],
    [u+R*Math.cos(b),cap+R*.83*Math.sin(b)],[u+r*Math.cos(b),cap+r*.83*Math.sin(b)]],-.041,.093+
     (k===6?.028:.013*rand(k*54+j))),cream.clone().lerp(rock,.19+.41*rand(j*87+k)),frame);
  }
  box('limestone',u,sill-.052,.042,r*2+.332,.122,.27,cream.clone().lerp(rock,.23));
  if(j){
   for(let k=0;k<8;k++)d.add('oak',new T.BoxGeometry(2*r-.04,.065,.12).rotateX(-.45).translate(u,sill+.09+(cap-sill-.14)*k/8,-.183),oak.clone().multiplyScalar(.72+.26*rand(k)),frame);
  }else{
   box('oak',u,(cap+sill)/2,-.141,.057,cap-sill,.078,oak);
   box('oak',u,sill+.67,-.14,2*r-.038,.061,.068,oak);
  }
 }
 // Shape the previously bare corner from eye height up. The existing
 // low skirt/stone sequence is kept behind the new blended return.
 let cutBlocks=0;
 if(!workshopJambs)for(let row=0;row<8;row++){
  const y=.034+row*.238;
  let u=-limit+.019,k=0;
  while(u<-2.97){
   const n=row*379+k++*37,z=Math.min(-2.93,u+.34+.35*rand(n));
   if(z-u>.08&&!(y+.225>apertures[0][1]-.123&&u < apertures[0][0]+apertures[0][2]+.16&&z>apertures[0][0]-apertures[0][2]-.16)){
    const a=.028+.021*rand(n+18);
    d.add('limestone',prism([[u+a,y+.014],[z-a,y+.009],[z,y+.067],[z-.017,y+.215],[u+a,y+.225],[u,y+.087]],.011,.113+.022*rand(n+69)),
      rock.clone().lerp(cream,.11+.52*rand(n+48)),frame,.019);cutBlocks++;
   }
   u=z+.013;
  }
 }
 if(!workshopJambs)for(let row=0;row<16;row++){
  const py=2.11+row*.423,len=.200+(row%2)*.16;
  const u=-limit+len/2+.011;
  box('limestone',u,py,.028,len,.335,.161,rock.clone().lerp(cream,.26+.33*rand(row*52)));
 }
 const pts=[[-80.15,-48.03],[-80.9,-47.23],[-84.2,-46.86],[-90,-46.86]];
 const support=pts.map(([u,v])=>{const y=floorY(u,v);if(y===null)throw Error('Missing source lane support at '+u+','+v);return [u,y,v];});
 // Keep source mesh and index untouched for floor, lot and collision checks.
 const visual=new T.Group();visual.name='North Lane, shaped lime corner';
 const dressed=new T.Group();dressed.name='Lot 20 west rebuilt visual only';
 hiddenTwin.matrixAutoUpdate=false;
 // Geometry in drafter is already in scene coordinates. The clone
 // carries its source world transform separately from the new wall.
 const masonry=d.attach(dressed);
 visual.add(hiddenTwin,dressed);donor.visible=false;scene.add(visual);
 return {lot:20,face:'west',removedWallTriangles:removed,sourceTrianglesRemaining:keep.length/3,apertures:apertures.length,...(replaceSouth?{southRemoved}:{}),cutBlocks,...(stock?{stock}:{}),maxProjection:stock?.maxStreetProjection??.18,masonry,support,oldWestWindowsRetained:true,roofRetained:true,nativeCollisionChanged:false,nativeGroundChanged:false};
}
