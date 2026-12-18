// Separate base-body shape from the skirt's render ownership. Values are
// metres in spine space, after the shared rig's bind scaling.
const gate=(x,a,b)=>{const q=Math.max(0,Math.min(1,(x-a)/(b-a)));return q*q*(3-2*q);};
const hill=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
export function nariPelvisDelta(x,y,z,L){
 const h=y/L,a=Math.abs(x),s=Math.sign(x);
 const posterior=1-gate(z,-.073,-.024);
 const fade=gate(h,-.139,-.101)*(1-gate(h,.085,.141));
 const crest=hill(a,.127,.033)*hill(h,.030,.039);
 const muscle=hill(a,.073,.043)*hill(h,-.047,.046);
 const sacrum=hill(a,.010,.031)*hill(h,.016,.057);
 const gluteTie=hill(a,.107,.039)*hill(h,-.084,.022);
 const w=posterior*fade*L;
 return [
  s*w*(-.0040*crest+.00185*gluteTie),
  w*(.0056*muscle-.0016*crest-.0018*gluteTie),
  w*(-.0078*muscle+.0031*sacrum+.0036*crest+.0014*gluteTie),
 ];
}
// Fabric is opaque in this region and takes over from hidden torso
// triangles. The yoke top sits above 61 mm, so keep at least 12 mm
// of overlap and never make the skirt larger to hide the skin.
// Positive is render-owned by cloth; leave fingertips and front intact.
export function inkpetalWaistOwner(x,y,z,torsoWeight,L){
 const h=y/L;
 const upper=.047+.005*Math.min(1,Math.abs(x)/.15);
 const lower=-.104;
 return Math.min(upper-h,h-lower,.044-z,(torsoWeight-.77)*.10);
}
