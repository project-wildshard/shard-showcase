// Rook's bench belongs behind the original shop rail. Bench figures below
// are in workshop-local metres; there is no new collision or shop access.
import * as T from 'three';
export const benchShift=Object.freeze({dx:.08,dz:1.32});
export const benchTop=1.184;
export const benchTool=Object.freeze([-.48+benchShift.dx,1.53-.16,-1.56-.65+benchShift.dz+.05]);
export const quenchRest=Object.freeze([-.55,-2.57]);
export const benchLegs=Object.freeze([-.813,.008].flatMap(x=>[-1.003,-.743].map(z=>Object.freeze([x,z]))));

export function addBenchUse({add,b,cyl,tube,m}){
 const {wood,iron,bronze,ash}=m;
 // Worn ends and dark ties support the near bench down to the stone floor.
 for(const [i,[x,z]] of benchLegs.entries()){
  b(wood,x,.638,z,.091,.95,.096,77+i,.009);
  b(iron,x,.151,z,.096,.068,.102,80+i,.004);
 }
 for(const z of [-1.003,-.743])b(wood,-.41,.46,z,.83,.076,.067,6+z,.008);
 b(wood,-.41,.985,-.863,.85,.054,.31,7,.011);
 // Visual story at the work surface: three stages of a water fitting,
 // a dark gasket, bent sheet, and a finished collar with hammer wear.
 const lathe=(spec,x,y,z,rot=0)=>new T.LatheGeometry(spec.map(([a,b])=>new T.Vector2(a,b)),22)
  .rotateZ(rot).translate(x,y,z);
 const collar=[[.050,0],[.070,0],[.075,.011],[.074,.024],[.068,.035],[.060,.033],[.054,.023],[.051,0]];
 add(lathe(collar,-.763,benchTop-.002,-.795),bronze,109);
 add(lathe(collar,-.67,benchTop+.065,-.749,-Math.PI*.37),bronze,110);
 add(new T.TorusGeometry(.052,.008,6,22).rotateX(Math.PI*.5).translate(-.763,benchTop+.004,-.795),ash,112);
 const curved=[
  [-.198,benchTop+.020,-.818],[-.159,benchTop+.049,-.805],[-.108,benchTop+.063,-.790],[-.058,benchTop+.078,-.777]
 ];
 tube(bronze,curved,.024,113);
 cyl(iron,-.075,benchTop+.058,-.881,.023,.026,.084,Math.PI*.487,.18,114);
 const handle=[[-.075,benchTop+.051,-.89],[-.112,benchTop+.041,-.978],[-.139,benchTop+.028,-1.01]];
 tube(wood,handle,.013,115);
 return {forwardM:benchShift.dz,topY:benchTop,anvilPoint:benchTool,
  floorContacts:benchLegs.map(([x,z])=>[x,.151,z]),quenchRest:[...quenchRest],workPieces:3,visualOnly:true};
}
