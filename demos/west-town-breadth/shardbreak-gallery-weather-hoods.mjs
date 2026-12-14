import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';

const V=(...p)=>new T.Vector3(...p),C=s=>new T.Color(s),L=T.MathUtils.lerp;
const lanes=[-38.1,20.9];
const hues=['#577171','#66746a','#677d73','#726d59','#58686b'].map(C);
const trim=C('#77654d'),soffit=C('#755b43'),copper=C('#5f7065');
const r=(i,j)=>{const n=Math.sin(i*71.626+j*47.381+.17)*43758.54;return n-Math.floor(n);};

export function addShardbreakGalleryWeatherHoods(scene,cisternProof) {
 const rock=scene.getObjectByName('Stratified rock and vegetated cap');
 const gallery=scene.getObjectByName('Shardbreak Cistern · galleries and waterkeepers’ ledges');
 const apertures=cisternProof?.apertures;
 if(!rock?.isMesh||!gallery?.isGroup||apertures?.length!==4)throw Error('Four signed original gallery apertures are required');
 const native=rock.geometry;
 rock.updateMatrixWorld(true);
 const ray=new T.Raycaster(V(50,0,0),V(1,0,0),0,135),dir=V(1,0,0);
 const group=new T.Group();group.name='Shardbreak · four swept weather hoods on the waterkeepers’ galleries';
 const work=drafter(),rows=[];
 for(const [k,[center,y,half,spring,rise]] of apertures.entries()){
  const limit=Math.min(...lanes.map(z=>Math.abs(center-z)-(half+.93)));
  if(limit<=2.2||y<19||spring<y+1.5)throw Error('A proposed canopy would approach the original water or ground');
  const faceSamples=[];
  const nearest=(Y,Z)=>{
   ray.set(V(50,Y,Z),dir);
   const hit=ray.intersectObject(rock,false)[0];
   if(!hit||!Number.isFinite(hit.point.x))throw Error('An original rock bearing is absent at '+[Y,Z]);
   return hit.point.x;
  };
  for(let j=0;j<=8;j++)faceSamples.push(nearest(y,L(center-half-1,center+half+1,j/8)));
  const ledge=Math.min(...faceSamples)-2.80,segments=Math.round(14+half),depthBands=4;
  const min=.105,max=Math.PI-.105;
  const rings=Array.from({length:segments+1},(_,i)=>min+(max-min)*i/segments);
  const bearing=rings.map(a=>{
   const Z=center+(half+.66)*Math.cos(a),Y=spring+(rise+.72)*Math.sin(a);
   return nearest(Y,Z);
  });
  const xAt=(a,id,d)=>{
   const lip=.56+.65*Math.sin(a)**.74+.08*k;
   const near=ledge-.17-lip;
   // The flashing follows the rock, but never creates a long unsupported
   // sheet around a deep gully. This retains the exposed end of each ledge.
   const rear=Math.max(near+.96,Math.min(bearing[id]+.12,near+4.42));
   return L(near,rear,d);
  };
  const point=(id,d,lift=0)=>{
   const a=rings[id],flare=(1-d)*(.11+.08*Math.cos(a*2.));
   const x=xAt(a,id,d),z=center+(half+.66+flare)*Math.cos(a);
   const y0=spring+(rise+.72+flare)*Math.sin(a)+.14*d+lift;
   return [x,y0,z];
  };
  let panels=0,ribs=0;
  for(let i=0;i<segments;i++){
   for(let j=0;j<depthBands;j++){
    const d0=j/depthBands,d1=(j+1.036)/depthBands,h=.028*(depthBands-j);
    const p=[point(i,d0,h),point(i+1,d0,h),point(i+1,Math.min(d1,1),h),point(i,Math.min(d1,1),h)];
    const dye=hues[(i+2*k+Math.floor(r(i,j+k)*4))%hues.length].clone().multiplyScalar(.74+.31*r(i+19,j+k+72));
    work.add('tile',surf(p.flat(),[0,3,1,1,3,2]),dye,null,.035,88+i*15+j);
    const beneath=p.map(([x,y,z])=>[x,y-.083,z]);
    work.add('oak',surf(beneath.flat(),[0,1,3,1,2,3]),soffit.clone().multiplyScalar(.70+.23*r(i,k+1)),null,.020,129+i*3+j);
    panels++;
   }
   const s=point(i,0,-.008),t=point(i+1,0,-.008);
   const u=point(i,.07,-.109),v=point(i+1,.07,-.109);
   work.add('iron',surf([...s,...t,...u,...v],[0,2,1,1,2,3,0,1,2,1,3,2]),copper,null,.031,i+13*k);
   if(i%2===0){
    const a=point(i,.06,-.135),b=point(i,.91,-.128);
    work.bar('oak',a,b,.13+.028*r(k,i),.18,trim);ribs++;
   }
   const i0=point(i,0,.116),i1=point(i,1,.053);
   work.bar('iron',i0,i1,.039,.042,copper.clone().multiplyScalar(.89+.20*r(i,k+19)));
  }
  for(const i of [0,segments]){
   const a=point(i,0,-.11),b=point(i,1,-.08);
   work.bar('oak',a,b,.15,.21,trim);
  }
  const nose=point(Math.floor(segments/2),0);
  rows.push({openingCenter:Math.round(center*100)/100,roofNose:nose.map(v=>Math.round(v*100)/100),
   nativeRockProbes:faceSamples.length+bearing.length,panels,ribs,firstWaterSeparation:Math.round(limit*100)/100});
 }
 const batches=work.attach(group);scene.add(group);
 if(rock.geometry!==native)throw Error('Native terrain was changed while fitting weather hoods');
 return {toggle(on){group.visible=!!on;},group,receipt:{rows,originalCliffAndGalleriesRetained:true,addsColliders:0,
  realRoofPanels:rows.reduce((n,r)=>n+r.panels,0),addedDrawCalls:Object.keys(batches).length,
  outOfNativeRoadEnvelope:true,materialPalette:['patinated blue-green copper','cold chestnut underside']}};
}
