// The two original visual wall liners meet near x = 1.10. They must
// share a single clear opening so their trim cannot close the sightline.
export const shopLink=Object.freeze({near:-1.18,far:-2.88,head:2.055,sill:.132});
export function linkedWallBands(outerNear,outerFar,lo,hi){
 const {near,far,head,sill}=shopLink;
 return [[outerFar,far,lo,hi],[near,outerNear,lo,hi],
   [far,near,head,hi],[far,near,lo,sill]]
   .map(([a,b,c,d])=>[a,b,Math.max(lo,c),Math.min(hi,d)])
   .filter(([a,b,c,d])=>b>a&&d>c);
}
