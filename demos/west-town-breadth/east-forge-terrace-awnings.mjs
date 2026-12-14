import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const palette=['#8c634b','#97573c','#9a654b','#af7855','#9b6b58','#856450'].map(C);
const wool=['#9c5a40','#b27056','#865345','#77544a','#b07f63'].map(C);
const ash=C('#72604b'),dark=C('#58493f'),stone=C('#818675'),iron=C('#5f695f');
const noise=(i,j)=>{const x=Math.sin(i*71.13+j*139.92+2.4)*43758.541;return x-Math.floor(x);};
const study=[
 {label:'Hammer-yard weather court',x:[26,29,22,34,39],side:-1,l:6.3,w:3.1,rise:.57},
 {label:'Ironwash material crossing',x:[44,49,41,55,58],side:1,l:6.65,w:3.04,rise:.72},
 {label:'Slag-cutter’s open store',x:[66,62,65,71,63,73,75,78,81,84,61,56,52],side:-1,l:5.20,w:2.69,rise:.51},
];
export function buildEastForgeTerraceAwnings(scene,eastSampler){
 const terrain=scene.getObjectByName('Clipped existing East road terrain');
 if(!terrain?.isMesh||typeof eastSampler!=='function')throw Error('Existing signed East soil required');
 const geometry=terrain.geometry,guard=[],ray=new T.Raycaster(V(),V(0,-1,0),0,8);
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===terrain||o.isInstancedMesh||o.material?.transparent)return;
  const q=new T.Box3().setFromObject(o,true),s=q.getSize(V());
  if(q.max.x>14&&q.min.x<87&&q.max.z> -20&&q.min.z<20&&s.x<19&&s.y<12&&s.z<16)guard.push([o,q]);
 });
 const root=new T.Group();root.name='East Ironwash · three fitted work-terrace roofs off the signed pass road';
 const meshes=drafter(),rows=[];
 let tested=0,canvases=0;
 for(const [idx,p] of study.entries()){
  let best=null;
  for(const [off,side] of [12.1,11.18,10.58,10.12,9.50,14.2,15.8,16.8,8.82,13.74].flatMap(o=>idx===2?[[o,p.side],[o,-p.side]]:[[o,p.side]])){for(const x of p.x){
   const z=side*off,heights=[];
   if(rows.some(q=>Math.abs(x-q.x)<8.6&&Math.abs(z-q.z)<5.7))continue;
   let clear=Infinity;
   local:for(let a=-3;a<=3;a++)for(let b=-2;b<=2;b++){
    const u=x+a*p.l/6,v=z+b*p.w/4,top=eastSampler(u,v);
    tested++;
    if(!Number.isFinite(top)||Math.abs(v)<7.25||top<-2.5||top>6.8){heights.length=0;break local;}
    ray.ray.origin.set(u,top+5.5,v);
    if(ray.intersectObjects(guard.filter(([,q])=>u>=q.min.x&&u<=q.max.x&&v>=q.min.z&&v<=q.max.z).map(([o])=>o),false).some(h=>h.point.y>top+.14)){
     heights.length=0;break local;
    }
    heights.push(top);clear=Math.min(clear,Math.abs(v));
   }
   if(heights.length!==35||Math.max(...heights)-Math.min(...heights)>.43)continue;
   best={x,z,y:Math.max(...heights),clear,span:Math.max(...heights)-Math.min(...heights)};break;
  }if(best)break;}
  if(!best)throw Error('No fully signed and clear East terrace for '+p.label);
  const {x,y,z,clear}=best,local=(a,b,c)=>V(x+a,y+b,z+c);
  const top=(u,v)=>3.16+p.rise*Math.pow(1-Math.abs(v),.81)+.17*Math.cos(2.64*u+idx)-.10*u*u
   +.028*Math.sin(11.7*u+2.19*v);
  const bp=(u,v,h=0)=>local(u*p.l*.555,top(u,v)+h,v*p.w*.551);
  // Held by independent piers. No visual canopy or pier reaches the track.
  for(const side of [-1,1])for(const j of [-1,0,1]){
   const a=j*p.l*.436,b=side*p.w*.429,h=eastSampler(x+a,z+b);
   if(!Number.isFinite(h)||Math.abs(h-y)>.43)throw Error('Lost verified iron terrace pad');
   meshes.box('limestone',.53,.25,.52,x+a,h+.108,z+b,stone.clone().lerp(dark,.19*noise(j,idx)));
   meshes.bar('oak',[x+a,h+.22,z+b],local(a,top(j,side*.85)-.055,b).toArray(),.232,.238,ash);
   meshes.bar('oak',local(a,top(j,side*.77)-.69,b).toArray(),local(a+.43,top(j,side*.72)-.15,b-side*.36).toArray(),.098,.119,dark);
  }
  for(const side of [-1,1])for(let i=0;i<17;i++){
   const u0=-1+2*i/17,u1=-1+2*(i+1)/17;
   meshes.bar('iron',bp(u0,side,.007).toArray(),bp(u1,side,.007).toArray(),.047,.052,iron);
   meshes.bar('oak',bp(u0,0,-.115).toArray(),bp(u1,0,-.115).toArray(),.133,.126,dark);
  }
  for(let i=0;i<15;i++)for(let k=0;k<12;k++){
   const a=-1+2*i/15,b=-1+2*(i+1)/15,c=-1+2*k/12,d=-1+2*(k+1)/12;
   const pts=[bp(a,c),bp(b,c),bp(b,d),bp(a,d)];
   const color=palette[(i+idx)%6].clone().lerp(wool[k%5],.34).multiplyScalar(.89+.22*noise(i,k));
   meshes.add('tile',surf(pts.flatMap(v=>v.toArray()),[0,2,1,0,3,2]),color,null,.007,idx);
   canvases++;
  }
  for(const u of [-.87,-.53,-.22,.13,.43,.82])for(let k=0;k<14;k++){
   const v=-1+2*k/14,q=-1+2*(k+1)/14;
   meshes.bar('iron',bp(u,v,.011).toArray(),bp(u,q,.011).toArray(),.015,.020,wool[Math.floor((u+1)*1.8)]);
  }
  rows.push({label:p.label,x,z,ground:y,nativeFoundations:35,nearestOriginalTrack:+clear.toFixed(2),slope:+best.span.toFixed(2)});
 }
 meshes.attach(root);
 const tile=root.getObjectByName('Rebuilt block tile');if(tile)tile.material.side=T.DoubleSide;
 scene.add(root);
 return {root,toggle(on){if(terrain.geometry!==geometry)throw Error('East route native mesh modified');root.visible=!!on;},
  receipt:{fittedWorkingCourts:rows,modelledClothSections:canvases,nativeTerrainQueries:tested,unchangedNativeRoad:true,addedColliders:0}};
}
