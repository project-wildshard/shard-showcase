import * as T from 'three';
export const ARCHIVE={
  mainStreet:[-128,-56,-6,6],plaza:[-56,-16,-20,20],
  lane:[-42,-30,-60,-20],gate:[-36,-60],stableLot:[-28,-10,-56,-38],
  approach:[-42,-30,-72,-60],paddock:[-62,-14,-132,-72],
  chute:[-46,-34,-148,-132],tack:[-56,0,-108],tackCentre:[-56,-108],
  trough:[-52,0,-100],feed:[-57,0,-100],block:[-36,0,-96]
};
const knots=[[-86,0],[-68,0],[-56,-.05],[-49,-.70],[-40,-6.1],[-36.8,-13.3],[-36,-23],
  [-36,-42],[-36,-57],[-36,-72],[-36.75,-84],[-40.3,-98],[-45.2,-105.3],[-48,-106.7]];
const curve=new T.CatmullRomCurve3(knots.map(([x,z])=>new T.Vector3(x,0,z)),false,'centripetal');
curve.arcLengthDivisions=1600;
export const length=curve.getLength();
export function at(m){return curve.getPointAt(Math.max(0,Math.min(1,m/length)))}
export function tangent(m){return at(m+.43).sub(at(m-.43)).normalize()}
export function inside(x,z,r=0){
 return [ARCHIVE.mainStreet,ARCHIVE.plaza,ARCHIVE.lane,ARCHIVE.approach,ARCHIVE.paddock]
  .some(([a,b,c,d])=>x>=a+r-1e-6&&x<=b-r+1e-6&&z>=c-1e-6&&z<=d+1e-6);
}
export const poses={
 main:{m:4,yaw:.01,pitch:.095},
 lane:{m:66,yaw:.045,pitch:.14},
 threshold:{m:91,yaw:.14,pitch:.105},
 paddock:{m:138,yaw:-.43,pitch:.061}
};
export function checkRoute(){
 let minStable=Infinity,minObelisk=Infinity,boundarySamples=0,centerSamples=0;
 for(let m=0;m<=length;m+=.25){
  const p=at(m),d=tangent(m);
  for(const s of [-.45,0,.45]){
   const x=p.x-d.z*s,z=p.z+d.x*s;
   if(!inside(x,z))throw Error('Route leaves an archived envelope at '+[m,x,z]);
   if(Math.abs(z+60)<1.2)minStable=Math.min(minStable,x+42,-30-x);
   minObelisk=Math.min(minObelisk,Math.hypot(Math.max(0,Math.abs(x+34)-2.5),Math.max(0,Math.abs(z)-2.5)));
   if(s)boundarySamples++;else centerSamples++;
  }
 }
 return {length:+length.toFixed(3),minStable:+minStable.toFixed(3),minObelisk:+minObelisk.toFixed(3),boundarySamples,centerSamples};
}
