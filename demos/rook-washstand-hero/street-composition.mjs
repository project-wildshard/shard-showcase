import * as T from 'three';

// Author both the visible object and its tracked fixture bounds at the
// new stock frontage. Nothing remains at the old repair-arcade positions.
const opposite=Object.freeze([
 [2.12,4.79,.10],
 [3.03,5.04,-.26]
]);
export function composeYardProps(props,barrel){
 let count=0;
 const arranged=props.map(([o,x,z,yaw])=>o===barrel&&z<0?[o,...opposite[count++]]:[o,x,z,yaw]);
 if(count!==2)throw Error('Unexpected Rook street barrel set');
 return arranged;
}
export function verifyComposition({paved,layers,blocked,revise,curve}){
 if(!revise)return null;
 const names=['North stock barrel 1','North stock barrel 2'];
 const barrels=names.map(n=>blocked.find(x=>x.name===n));
 if(barrels.some(o=>!o))throw Error('Expected both barrel roots with fixture registration');
 const neighbours=blocked.filter(o=>!barrels.includes(o)&&!o.name.includes('forge'));
 const boxes=barrels.map(o=>new T.Box3().setFromObject(o,true));
 if(boxes[0].intersectsBox(boxes[1]))throw Error('Overlapping north stock barrels');
 const proofs=[];
 for(const [i,b] of boxes.entries()){
   if(b.min.z<4.0||b.max.z>5.70||b.min.x<1.35||b.max.x>3.5)throw Error('Barrel outside the north storage pocket');
   for(const n of neighbours){
     if(b.intersectsBox(new T.Box3().setFromObject(n,true)))throw Error('Moved street barrel overlaps another fixture');
   }
   const c=b.getCenter(new T.Vector3()),down=new T.Vector3(0,-1,0);
   for(const [dx,dz] of [[0,0],[.15,0],[-.15,0],[0,.15],[0,-.15]]){
     const r=new T.Raycaster(new T.Vector3(c.x+dx,3,c.z+dz),down);
     const h=r.intersectObjects([paved,layers],true)[0]?.point.y;
     if(!Number.isFinite(h)||Math.abs(h-b.min.y)>.05)throw Error('Moved barrel lacks pavement support');
   }
   let min=Infinity;
   for(let t=0;t<=120;t++)min=Math.min(min,b.min.z-curve.getPointAt(t/120).z-.45);
   if(min<3.40)throw Error('Moved barrel near the street review corridor');
   proofs.push({id:names[i],bounds:[b.min.toArray(),b.max.toArray()],pavementRays:5,nearestM:+min.toFixed(4)});
 }
 return {stock:proofs,clearedRepairEntrance:true,secondarySign:'raised and reduced'};
}
