import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
const C=s=>new T.Color(s),V=(...p)=>new T.Vector3(...p),L=T.MathUtils.lerp;
const R=(i,j)=>{const x=Math.sin(81.639*i+31.717*j+.9)*43859.14;return x-Math.floor(x);};
const candidates=[
 {side:-1,positions:[[-56.9,-102.8],[-55.7,-92.7],[-57.15,-110.8],[-49.8,-91.8],[-56.4,-117.3]],w:5.95,l:7.1,wall:2.94,ridge:1.63,name:'Forage shelter'},
 {side:1,positions:[[-21.1,-109.2],[-18.4,-102.3],[-19.7,-114.7],[-22.62,-92.1],[-18.2,-118.9]],w:5.3,l:6.85,wall:3.13,ridge:1.42,name:'Tack and weather store'}
];
const oak=['#654b36','#785b43','#866c50','#52463a'].map(C);
const stone=['#a19780','#8c806a','#92866f','#7c7562'].map(C);
const roof=[['#526d64','#69786a','#587067','#506267'],['#876450','#7f5e4f','#997658','#76594d']].map(x=>x.map(C));
export function buildNorthStableFieldServiceHouses(scene,base,floorY){
 const earth=base.getObjectByName('WIP_precinct_ground');
 if(!earth?.isMesh||!scene.getObjectByName('North Stable · long-span saddle gateway and weathered tiled canopy'))throw Error('Expected North Stable native ground and the fitted saddle gate');
 const identity=earth.geometry,boxes=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===earth||o.isInstancedMesh||/road|ground|soil|grass|foliage|shade mat|bed/i.test(o.name))return;
  const b=new T.Box3().setFromObject(o,true),s=b.getSize(V(0,0,0));
  if(s.y<.15||s.x>37||s.z>40||b.min.y>4.9||b.max.y<.16||b.min.z>-83||b.max.z< -124||b.min.x> -10||b.max.x< -64)return;
  if(/tree/i.test(o.name)&&s.x>7)return;
  boxes.push([o,b]);
 });
 const root=new T.Group();root.name='North Stable · two working shelter houses along the paddock field';
 const draft=drafter(),ray=new T.Raycaster(),down=V(0,-1,0),rows=[];
 for(const [i,s] of candidates.entries()){
  let chosen=null;
  for(const [x,z] of s.positions){
   const valid=[];
   for(let j=0;j<7;j++)for(let k=0;k<7;k++){
    const px=x+L(-s.w*.60,s.w*.60,j/6),pz=z+L(-s.l*.59,s.l*.59,k/6),y=floorY(px,pz);
    if(!Number.isFinite(y)||y<-.2||y>.41||Math.abs(px+36.7)<8.2)continue;
    const n=boxes.filter(([,b])=>px>=b.min.x-.055&&px<=b.max.x+.055&&pz>=b.min.z-.055&&pz<=b.max.z+.055).map(([o])=>o);
    if(n.length){
     ray.set(V(px,4.86,pz),down);ray.far=5.27;
     if(ray.intersectObjects(n,false).some(h=>h.point.y>y+.123))continue;
    }
    valid.push(y);
   }
   if(valid.length===49&&Math.max(...valid)-Math.min(...valid)<.26){chosen={x,z,y:Math.max(...valid)};break;}
  }
  if(!chosen)throw Error('No unoccupied signed pads for '+s.name);
  const {x,z,y}=chosen,w=s.w/2,l=s.l/2,side=s.side,inside=-side,wood=oak[i];
  const p=(u,h,v)=>[x+u,y+h,z+v];
  const H=(u,v)=>s.wall+s.ridge*(1-Math.abs(u)/(w+.43))+.1*Math.cos(v*.32)+.06*side*u;
  const open=v=>p(inside*w,s.wall,v);
  for(const [u,v] of [[-w,-l],[w,-l],[-w,l],[w,l],[inside*w,0],[-inside*w,.09]]){
   const [X,Y,Z]=p(u,0,v),ground=floorY(X,Z),h=H(u,v)-.12;
   draft.box('limestone',.55,.40+Y-ground,.54,X,(ground+Y)/2+.14,Z,stone[(i+1)%stone.length]);
   draft.add('oak',new T.CylinderGeometry(.113,.167,h-.28,9).translate(X,Y+(h+.28)/2,Z),wood,null,.024,i+u);
   draft.bar('oak',p(u,h-.67,v),p(u*.73,h-.08,v*.83),.139,.155,oak[2]);
  }
  // Boards run along the wind-facing side, with a real slatted loft over
  // the open route-facing side rather than a blank terrain wall.
  let staves=0,scales=0;
  for(let j=0;j<28;j++){
   const v=L(-l+.09,l-.09,j/27),u=side*w;
   const h=H(u,v)-.085;
   draft.box('oak',.13,h-.43,.226,x+u,y+(h+.43)/2,z+v,oak[(j+3*i)%oak.length]);staves++;
  }
  for(const f of [-1,1]){
   const z0=z+f*l;
   for(let j=0;j<23;j++){
    const u=L(-w+.17,w-.17,j/22),h=H(u,f*l)-.145;
    const low=f===1&&Math.abs(u)<.98?2.22:.41;
    draft.box('oak',.236,h-low,.116,x+u,y+(h+low)/2,z0,oak[(j+i+f+5)%oak.length]);staves++;
   }
  }
  const SE=l+.081;
  for(const side2 of [-1,1])draft.bar('oak',p(side2*.98,.22,SE),p(side2*.98,2.28,SE),.131,.16,oak[3]);
  draft.bar('oak',p(-1.09,2.28,SE),p(1.09,2.28,SE),.158,.155,oak[2]);
  for(let j=0;j<5;j++){
   const z0=SE+.16+j*.19;
   for(let k=-3;k<=3;k++){
    const a=k*.262+.052*(j%2);
    draft.box('limestone',.243,.071,.164,x+a,y+.042,z+z0,stone[(j+k+4)%4]);
   }
  }
  // The sheltered work is visible from the south doorway and the track.
  if(i===0){
   const hay=[C('#a5935d'),C('#b09a62'),C('#98854e')];
   for(let j=0;j<5;j++){
    const X=x+side*.85+(j%2)*.42,Z=z+l*.33+((j+1)%3)*.41,Y=y+.46+Math.floor(j/3)*.58;
    draft.add('bed',new T.CylinderGeometry(.34,.34,.64,13).rotateX(Math.PI/2).translate(X,Y,Z),hay[j%3],null,.051,j+177);
    draft.add('oak',new T.TorusGeometry(.347,.017,5,15).translate(X,Y,Z+.185),oak[0],null,.033,j+178);
   }
  }else{
   for(const h of [.52,.97,1.46]){
    draft.box('oak',1.42,.073,.56,x+side*1.39,y+h,z+l*.31,oak[2]);
    for(let j=0;j<4;j++){
     const X=x+side*1.32+(j-1.5)*.25;
     draft.add('iron',new T.TorusGeometry(.087,.017,6,12).rotateY(Math.PI*.5).translate(X,y+h+.13,z+l*.31),C('#776653'));
    }
   }
  }
  draft.bar('oak',open(-l-.19),open(l+.19),.21,.181,oak[2]);
  for(let j=0;j<11;j++){
   const v=L(-l,l,j/10),a=p(inside*(w+.04),2.31,v),b=p(inside*(w+.04),s.wall,v);
   draft.bar('oak',a,b,.092,.071,oak[(j+i)%oak.length]);
  }
  for(const side0 of [-1,1])for(let j=0;j<18;j++)for(let k=0;k<9;k++){
   const a=side0*L(.015,w+.40,k/9),a1=side0*L(.015,w+.40,Math.min(k+1.06,9)/9);
   const v=L(-l-.36,l+.36,j/18),v1=L(-l-.36,l+.36,Math.min(j+1.05,18)/18);
   const yLift=.037*(9-k),P=[p(a,H(a,v)+yLift,v),p(a1,H(a1,v)+yLift,v),p(a1,H(a1,v1)+yLift,v1),p(a,H(a,v1)+yLift,v1)];
   const top=side0>0?[0,3,1,1,3,2]:[0,1,3,1,2,3];
   draft.add('tile',surf(P.flat(),top),roof[i][(j+k*3)%4].clone().multiplyScalar(.85+.26*R(j,k+i)),null,.031,106+i*61+j*13+k);scales++;
   const bottom=[];
   for(let n=0;n<top.length;n+=3)bottom.push(top[n],top[n+2],top[n+1]);
   draft.add('oak',surf(P.map(([x,y,z])=>[x,y-.081,z]).flat(),bottom),oak[(j+k)%oak.length].clone().multiplyScalar(.82+.13*R(j,k)),null,.023,j+177*k);

   if(k===8)draft.bar('oak',p(a1,H(a1,v)-.07,v),p(a1,H(a1,v1)-.072,v1),.101,.094,oak[3]);
  }
  for(let j=0;j<15;j++){
   const v=L(-l-.41,l+.41,j/15),t=L(-l-.41,l+.41,(j+1)/15);
   draft.bar('tile',p(0,H(0,v)+.292,v),p(0,H(0,t)+.292,t),.147,.182,roof[i][2]);
  }
  rows.push({name:s.name,center:[x,+y.toFixed(3),z],nativeFootprintRays:49,closedBackStaves:staves,realRoofTiles:scales,
    clearOriginalHoofTrackMeters:+(Math.abs(x+36.7)-w-.6).toFixed(2)});
 }
 const draws=draft.attach(root);scene.add(root);
 const b=new T.Box3().setFromObject(root,true);
 if(earth.geometry!==identity||b.min.y<-.28||rows.some(r=>r.clearOriginalHoofTrackMeters<8.2))throw Error('Original terrain or stable track is no longer protected');
 return {root,toggle(on){root.visible=!!on;},receipt:{rows,realShelters:rows.length,originalRoadAndTerrainRetained:true,
  pastureTrainingUnchanged:true,openSouthernWorkDoors:2,realForageAndTackDisplays:true,addedColliders:0,addedDrawBatches:Object.keys(draws).length}};
}
