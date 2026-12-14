import * as T from 'three';
import {arrivalSurface} from './arrival-walk.mjs';
import {watercourtSurface} from './watercourt-walk.mjs';
const V=(...p)=>new T.Vector3(...p);
const start={x:-130.27,z:.21,yaw:Math.PI/2,pitch:.02};
const binsize=4,signature=(x,z)=>x+325*z;
const volumeOf=(x,z)=>{
 if(x<-131.1||x>93.25)return 0;
 if(x<-44.0)return 2.85;
 if(x<-39.0)return 2.85+4.60*T.MathUtils.smoothstep(x,-44,-39);
 if(x<-28.0)return 7.45;
 if(x<-22.0)return 7.45-3.50*T.MathUtils.smoothstep(x,-28,-22);
 if(x<3.10)return 3.95;
 return 3.78;
};
const looks=x=>x<-104?'West Gate · follow the old road east.':
 x<-44?'Guild Street · walk beneath the awnings.':
 x<-27?'Civic Square · walk around the Beacon Dial.':
 x<3.1?'East Gate · keep to the stone road.':
 x<52?'East Road · follow the workshops toward Braided Weir.':
 x<73?'Braided Weir · pass under the stone aqueduct.':'Shardbreak overlook · turn back to return through town.';

// Independent exploration in a signed native street corridor. No camera rail,
// generated colliders, teleport hotkeys, combat rules, or gameplay modifications.
export function throughTownExperience(scene,westFloor,eastFloor,signedTour,{watercourt=false,entry="west"}={}){
 if(typeof westFloor!=='function'||typeof eastFloor!=='function'||signedTour?.totalTourMeters<222)
  throw Error('Need the combined original West Town and East Road');
 const bins=new Map(),colliderRows=[],B=new T.Box3(),ray=new T.Raycaster(),safe=.24;
 scene.updateMatrixWorld(true);
 scene.traverseVisible(m=>{
  if(!m.isMesh||m.isInstancedMesh||!m.geometry||m.material?.transparent||
    /Clipped existing East (?:road terrain|verge)|Exact East donor floor|foliage|leaf|flower| grass|petal|deck paint|water|canopy cloth|foam|shadow card|ribbon/i.test(m.name))return;
  if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
  B.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld);
  if(B.max.x< -132||B.min.x>94||B.min.z>8||B.max.z<-8||B.min.y>2.26||B.max.y<.235)return;
  const row={m,box:B.clone()};
  const loX=Math.floor(Math.max(-132,B.min.x-safe)/binsize),hiX=Math.floor(Math.min(94,B.max.x+safe)/binsize);
  const loZ=Math.floor(Math.max(-8,B.min.z-safe)/binsize),hiZ=Math.floor(Math.min(8,B.max.z+safe)/binsize);
  colliderRows.push(row);
  for(let x=loX;x<=hiX;x++)for(let z=loZ;z<=hiZ;z++){
   const key=signature(x,z);
   if(!bins.has(key))bins.set(key,[]);
   bins.get(key).push(row);
  }
 });
 const inward=[V(1,0,0),V(-1,0,0),V(0,0,1),V(0,0,-1)];
 const pivot=V(),touches=new Map();
 function supports(x,z){
  const f=volumeOf(x,z);
  if(!f||Math.abs(z)>f)return null;
  const y=x>3.04?(eastFloor(x,z)??(x<3.4?westFloor(x,z):null)):
   (westFloor(x,z)??(x>2.85?eastFloor(x,z):null));
  return Number.isFinite(y)&&y>=-.10&&y<=.47?y:null;
 }
 function nativeWatercourse(x,z){
  if(!watercourt||z<2.41||x<-50.33||x>-33.15)return null;
  // The original published art walkthrough has already signed both bridges,
  // the canal banks, the entrance neck, and the equipment obstructions.
  return watercourtSurface(x,z,westFloor,true)??arrivalSurface(x,z,westFloor);
 }
 function surface(x,z){
  const oldRoute=nativeWatercourse(x,z);
  if(oldRoute!==null)return oldRoute;
  const key=`${Math.round(x*512)}:${Math.round(z*512)}`;
  if(touches.has(key))return touches.get(key);
  if(touches.size>1200)touches.clear();
  const h=supports(x,z);if(h===null)return null;
  const rows=bins.get(signature(Math.floor(x/binsize),Math.floor(z/binsize)))??[];
  for(const {m,box} of rows){
   if(x<box.min.x-safe||x>box.max.x+safe||z<box.min.z-safe||z>box.max.z+safe)continue;
   for(const band of [.31,.94,1.64]){
    const y=h+band;if(y<box.min.y||y>box.max.y)continue;
    pivot.set(x,y,z);ray.far=safe;
    if(inward.some(d=>{ray.set(pivot,d);return ray.intersectObject(m,false).some(hit=>hit.distance>.0002); })){
     touches.set(key,null);return null;
    }
   }
  }
  touches.set(key,h);return h;
 }
 const entryName=watercourt&&entry==="canal"?"canal":"west";
 const arrival=entryName==="canal"?{x:-37.47,z:34.02,yaw:-Math.PI/2,pitch:.029}:start;
 const y=surface(arrival.x,arrival.z);
 if(y===null)throw Error('Original Wildshard art preview entry is no longer walkable: '+entryName);
 return {origin:{...arrival,y},surface,controlsLabel:'Walk across Wildshard controls',label:'Walk across Wildshard',adaptiveTime:true,renderOnlyWhenMoved:true,
  progress:s=>watercourt&&s.z>7.35?
   (s.x<-41.8?'Pump House · original workroom and bronze handwheel.':
    s.z>21.8?'Watercourt · cross a timber bridge to the workroom.':'Civic fork · head south down the work lane.'):
   looks(s.x),proof:{originalMeshes:colliderRows.length,bodyClearanceRadius:safe,knownSceneLimits:[-131.1,93.25],
   originalWatercourtFork:watercourt,entryName,
   nativeSceneFloors:true,userControlled:true,hasCollisionSampler:true,liveGameplayChanged:false}};
}
