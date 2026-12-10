import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';

const C=v=>new T.Color(v);
const rand=k=>{const v=Math.sin(k*91.83+.56)*35477.419;return v-Math.floor(v);};
const tones={
 1:{body:'#867258',cut:'#b09976',mortar:'#77634e',cap:'#ad9473',oak:'#6b5038',step:.32,capY:2.94},
 3:{body:'#98836a',cut:'#b5a385',mortar:'#82715a',cap:'#b5a17f',oak:'#6a5640',step:.28,capY:3.29},
};

// Continuous L-shaped bond: a single dressed block turns the corner in
// each course. Only the outside arris is chamfered; its legs key into the
// original wall faces. The axis of every shop and service door stays put.
function bevelFoot(a,b,reach){
 // [outward X, outward Z]: negative leg coordinates run along the two faces.
 const k=.097;
 return [[-reach,-.071],[-.071,-.071],[-.071,-reach],[b,-reach],
  [b,a-k],[b-k,a],[-reach,a]];
}

export function buildMarketCornerBearings({scene,lots,floorY}){
 const d=drafter(),g=new T.Group(),results=[];
 for(const id of [1,3]){
  const l=lots[id-1],o=tones[id];
  if(l.id!==undefined&&l.id!==id)throw Error('Market lot order moved');
  if(l.z1!==-6||l.h!==(id===1?9:7)||l.x1!==(id===1?-57:-75))throw Error('Market corner envelope moved');
  for(const side of [-1,1]){
   const backset=id===1?.40:.36;
   const x=side===1?l.x1-backset:l.x0+backset,z=l.z1-backset;
   const xz=(u,v)=>[x+side*u,z+v];
   const samples=[[.145,.14],[.22,-.51],[-.48,.22],[.31,.27]].map(([u,v])=>{
    const [a,b]=xz(u,v),y=floorY(a,b);
    if(y===null||!Number.isFinite(y)||y<-.15||y>.26)throw Error('Missing market footing at '+[id,side,a,b,y]);
    return [a,y,b];
   });
   const bottom=Math.min(0,...samples.map(v=>v[1]))-.028;
   const solid=(mode,points,low,high,color,bevel=0)=>{
    let s=new T.Shape(points.map(([u,v])=>{const [a,b]=xz(u,v);return new T.Vector2(a,-b);}));
    const geom=new T.ExtrudeGeometry(s,{depth:high-low,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,steps:1,curveSegments:1});
    geom.rotateX(-Math.PI/2).translate(0,low,0);
    d.add(mode,geom,color,null,.028);
   };
   const stone=(reach,out,low,high,col,bevel=0)=>solid('limestone',bevelFoot(out,out,reach),low,high,col,bevel);
   const cuts=[];let j=0;
   stone(1.245,.183,bottom,.22,C(o.body),.012);
   stone(1.18,.164,.22,.347,C(o.cut).multiplyScalar(.89),.009);
   stone(.842,.076,.34,o.capY,C(o.mortar));
   for(let y=.347;y<o.capY-.099;j++){
    const b=Math.min(o.capY,y+o.step+(.10*rand(j*67+id))-.036);
    const long=(j%2?1.172:.914)+.083*rand(j*104+id);
    const out=.102+.038*rand(j*37+id+side);
    const p=bevelFoot(out,out,long);
    // Alternate the bed's deep leg between the wall faces.
    for(const v of p){
     if(v[0]===-long&&j%2===0)v[0]=-.847;
     if(v[1]===-long&&j%2===1)v[1]=-.844;
    }
    const tint=C(o.body).lerp(C(o.cut),.18+.30*rand(j*93+side*11)).multiplyScalar(.90+.16*rand(j*41+id));
    solid('limestone',p,y+.012,b-.013,tint,.010);
    cuts.push({bottom:y+.002,top:b-.003,reach:long,out:out+.010});
    y=b;
   }
   stone(.977,.157,o.capY-.03,o.capY+.101,C(o.cap),.011);
   if(id===1){
    // The square stock bay meets the upper gallery on a continuous timber
    // post, not two disconnected beams pasted on adjacent elevations.
    solid('oak',bevelFoot(.067,.067,.245),o.capY+.09,5.765,C(o.oak));
    for(const y of [3.11,5.665]){
     solid('oak',bevelFoot(.102,.102,.345),y-.061,y+.061,C(o.oak).multiplyScalar(.82));
    }
    const z0=z+.026,xx=x+side*.025;
    for(const [a,b] of [
     [[x-side*.128,4.57,z0],[x-side*.915,5.746,z0]],
     [[xx,4.57,z-.128],[xx,5.746,z-.915]]
    ])d.bar('oak',a,b,.139,.102,C(o.oak));
   }else{
    // The arcade's masonry belt carries into the return; this is a coping,
    // not an added porch/awning in the passage.
    for(const y of [4.162,6.711])stone(.693,.088,y-.061,y+.055,C(o.cap).multiplyScalar(.97),.008);
   }
   results.push({lot:id,side,corner:[x,z],originalSupport:samples,bottom,quoinCourses:cuts,capHeight:o.capY,
    maxProjection:.195,maxReach:1.257,doorsUnchanged:true,eavesUnchanged:true});
  }
 }
 g.name='Market Street: four bonded corner bearings';
 const triangles=d.attach(g);scene.add(g);
 return {results,triangles,visualOnly:true,originalGroundUnchanged:true};
}
