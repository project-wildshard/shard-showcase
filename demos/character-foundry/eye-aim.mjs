const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=(a,b,value)=>{const t=clamp((value-a)/(b-a),0,1);return t*t*(3-2*t);};

// Use a separate aim ray for each eyeball, but fade camera attention
// near a profile view so the character never strains to look behind.
export function aimIris(x,y,z,centerX,centerY,naturalX,naturalY,out){
 const distance=Math.max(.075,z-.05845);
 const front=z/Math.max(.001,Math.hypot(x,y,z));
 const attention=.82*smooth(.46,.88,front);
 const tx=clamp((x-centerX)/distance*.47,-.169,.169);
 const ty=clamp((y-centerY)/distance*.54,-.137,.137);
 return out.set(naturalX+(tx-naturalX)*attention,naturalY+(ty-naturalY)*attention);
}
