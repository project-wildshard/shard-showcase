import * as T from 'three';

const position=[
 [7.78,1.35],[16.94,1.13],[27.37,.76],[40.85,.23],[52.30,0.86],
 [61.28,1.22],[72.41,.83],[84.09,.39],[94.94,.67]
];
const chapters=[
 {t:0,aim:[32.15,9.12,3.07],fov:67,mark:'East Gate'},
 {t:.145,aim:[63.65,10.63,8.71],fov:64,mark:'Road past the forge terraces'},
 {t:.319,aim:[95.36,19.84,11.43],fov:61,mark:'Sightline into the aqueduct'},
 {t:.473,aim:[104.01,21.82,10.33],fov:62,mark:'East Ironwash and the valley'},
 {t:.61,aim:[111.55,31.60,6.5],fov:67,mark:'Under Braided Weir'},
 {t:.737,aim:[130.01,36.83,-3.26],fov:68,mark:'Waterkeepers’ steps above the road'},
 {t:.863,aim:[117.45,17.02,-2.50],fov:62,mark:'Below the cliff galleries'},
 {t:1,aim:[111.73,6.89,.48],fov:64,mark:'Shardbreak Pass threshold'},
];
const path=new T.CatmullRomCurve3(position.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');path.arcLengthDivisions=390;
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp,smooth=t=>t*t*(3-2*t);
const local=t=>path.getPointAt(clamp(t,0,1));
export function shardbreakRoadStation(t,offset=0){
 const q=local(t),d=path.getTangentAt(clamp(t,0,1));
 return [q.x-d.z*offset,q.z+d.x*offset];
}
export function planShardbreakEastRoadReveal(scene,nativeFloor){
 if(typeof nativeFloor!=='function')throw Error('A registered East donor is required for the reveal');
 scene.updateMatrixWorld(true);
 const hw=1.21,checks=Math.ceil(path.getLength()/.33),grades=[],groups=[],protectedHeight=[.38,1.10,1.71],extents=[];
 const ray=new T.Raycaster(),from=V(),to=V();
 let floorProbes=0,spanRays=0,leafTouches=0,maxRise=0;
 for(const [name,which] of [
  ['East verge · Braided Weir aqueduct','aqueduct'],
  ['W0a East outdoor art continuation east of x=3','native roads'],
  ['Linked service courts at both existing East furnaces','forges'],
  ['Shardbreak Cistern · galleries and waterkeepers’ ledges','upper galleries'],
  ['East ironwash · a still-water court and its settling meadow','lower settling pools']
 ]){
  const parent=scene.getObjectByName(name);
  if(which==='aqueduct'&&!parent?.isGroup)throw Error('The native Braided Weir needs to precede the road view');
  if(!parent)continue;
  groups.push(which);
  parent.traverseVisible(m=>{
   if(!m.isMesh||m.name==='Clipped existing East road terrain'||m.name==='Clipped existing East verge')return;
   const b=new T.Box3().setFromObject(m);
   if(b.min.x>97||b.max.x<6||b.min.z>3.5||b.max.z< -2.6||b.max.y<.25||b.min.y>2.52)return;
   extents.push([m,b,which]);
  });
 }
 for(const side of [-hw,-.60,0,.60,hw]){
  let before=null;
  for(let i=0;i<=checks;i++){
   const t=i/checks,[x,z]=shardbreakRoadStation(t,side),y=nativeFloor(x,z);floorProbes++;
   if(!Number.isFinite(y)||y<-.08||y>.47)throw Error('The original East road is missing at '+[x,z]);
   if(side===0){grades.push(y);if(i)maxRise=Math.max(maxRise,Math.abs(y-grades[i-1]));}
   if(before){
    for(const h of protectedHeight){
     from.set(before[0],before[1]+h,before[2]);to.set(x,y+h,z);
     const b0=from.clone().min(to),b1=from.clone().max(to);
     const m=extents.filter(([,b])=>b.min.x<=b1.x&&b.max.x>=b0.x&&b.min.y<=b1.y&&b.max.y>=b0.y&&b.min.z<=b1.z&&b.max.z>=b0.z);
     ray.far=from.distanceTo(to);
     for(const [a,b] of [[from,to],[to,from]]){
      ray.set(a,b.clone().sub(a).normalize());spanRays++;
      const hit=ray.intersectObjects(m.map(([o])=>o),false)[0];
      if(hit){if(h===.38&&/leaf|fern|grass/i.test(hit.object.name)){leafTouches++;continue;}
       throw Error('An eye-height approach would touch existing East scenery '+[hit.object.name,x,z,h]);}
     }
    }
   }
   before=[x,y,z];
  }
 }
 const curveExtent=path.getLength(),elev=i=>(grades[clamp(i-1,0,checks)]+2*grades[clamp(i,0,checks)]+grades[clamp(i+1,0,checks)])/4;
 function shot(t){
  t=clamp(t,0,1);
  const x0=t*checks,i=Math.floor(x0),g=lerp(elev(i),elev(i+1),x0-i),[x,z]=shardbreakRoadStation(t);
  const n=Math.max(0,chapters.findIndex(c=>c.t>=t)-1),a=chapters[n],b=chapters[n+1],
    w=smooth(clamp((t-a.t)/(b.t-a.t),0,1));
  return {eye:[x,g+1.73+.009*Math.sin(curveExtent*t*6.15),z],aim:a.aim.map((p,i)=>lerp(p,b.aim[i],w)),
    fov:lerp(a.fov,b.fov,w),chapter:t===1?b.mark:a.mark};
 }
 return {shot,receipt:{sceneryCameraOnly:true,routeMeters:+curveExtent.toFixed(2),sampledNativeFloorPositions:floorProbes,
  checkedGeometryRays:spanRays,spanWidth:hw*2,originalGradeMaxStep:+maxRise.toFixed(4),leafTouches,
  testedStaticGroups:groups,originalRouteUnchanged:true,starts:position[0],endAtPassOnly:position.at(-1),chapters:chapters.map(c=>c.mark)}};
}
