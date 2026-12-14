const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=(a,b,p)=>{const r=clamp((p-a)/(b-a));return r*r*(3-2*r);};
export function fogrootStrength(x,z) {
 if(x<470||x>1730||z<2900||z>4730)return 0;
 return (1-smooth(.66,1,Math.hypot((x-1100)/630,(z-3815)/915)));
}
// The trail cuts diagonally across the contours; two shelves overlap as
// near and far trails without a spline mesh floating above the ground.
export const forestTrailX=z=>1116+24*Math.sin((z-3570)*.0081)+15*Math.sin((z-3495)*.014);
export const forestPathAt=(x,z)=>Math.abs(x-forestTrailX(z));
export const forestEntry={
 'fogroot-trail':{x:forestTrailX(3744),z:3744,yaw:-.166,pitch:.060},
 'fogroot-shoulder':{x:forestTrailX(3896)-28,z:3896,yaw:.21,pitch:.085},
 'fogroot-high':{x:870,z:3910,yaw:1.42,pitch:-.067}
};
