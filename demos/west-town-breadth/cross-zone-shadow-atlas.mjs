import * as T from 'three';
// Keep the existing copper sunlight. Re-center its actual shadow camera on
// West Town instead of applying the East-only single map to the whole city.
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const limits={left:-66,right:66,top:67,bottom:-67,near:.92,far:209};
const quant=(x,step)=>Math.floor(x/step+.5)*step;
const anchorX=(x)=>clamp(quant(x+8,12),-120,0);
export function useCrossZoneShadowAtlas(sun,renderer,eastRig){
 const shadow=sun?.shadow,camera=shadow?.camera;
 if(!camera?.isOrthographicCamera||!renderer?.shadowMap||!eastRig?.place)throw Error('Original Shardbreak and court shadow rigs required');
 const cached={bounds:Object.fromEntries(Object.keys(limits).map(k=>[k,camera[k]])),
  normal:shadow.normalBias,bias:shadow.bias,auto:renderer.shadowMap.autoUpdate};
 let local=false,key='',warped=false,active=true,grids=0;
 const set=(local)=>{
  Object.assign(camera,local?limits:cached.bounds);
  shadow.normalBias=local ? .036 : cached.normal;shadow.bias=local ? -.00017 : cached.bias;
  camera.updateProjectionMatrix();
  renderer.shadowMap.autoUpdate=local?false:cached.auto;
  renderer.shadowMap.needsUpdate=true;shadow.needsUpdate=true;key='';
 };
 function place(eye,fallback){
  if(!active)return false;
  const inside=eye[0]<-5.5;
  if(inside!==local){local=inside;set(local);warped=true;}
  if(!inside){
   if(warped){eastRig.invalidate();warped=false;}
   return false;
  }
  const x=anchorX(eye[0]),z=clamp(quant(eye[2],9),-18,18),k=x+':'+z;
  const [a,b,c]=eastRig.receipt.forcedSunOffset??fallback;
  sun.target.position.set(x,3.8,z);sun.position.set(x+a,3.8+b,z+c);
  if(k!==key){renderer.shadowMap.needsUpdate=true;shadow.needsUpdate=true;key=k;grids++;}
  return true;
 }
 function toggle(on){on=!!on;if(on===active)return;active=on;
  if(!active&&local){local=false;set(false);eastRig.invalidate();warped=false;}
 }
 return {place,toggle,invalidate(){if(local){renderer.shadowMap.needsUpdate=true;shadow.needsUpdate=true;}else eastRig.invalidate();},
  receipt:{westEffect:'Native directional shadow placement',stepsMeters:[12,9],westLocalBounds:limits,endsAtX:-5.5,
    mapReallocations:0,newLights:0,changesToGameplay:0,get activeWestCells(){return grids;}}};
}
