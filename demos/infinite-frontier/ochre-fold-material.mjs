// Oblique bands across the dip face read as real sediment rather than bands
// on mesh segments. Weathered silt stays matte and more even in the bed.
export function coatOchreFold(mat){
 const base=mat.onBeforeCompile.bind(mat),key=mat.customProgramCacheKey.bind(mat);
 mat.onBeforeCompile=s=>{
  base(s);
  const at='roughnessFactor=mix(roughnessFactor,clamp(.94-.18*damp*slope+.12*pitting,.68,.99),.85);';
  if(!s.fragmentShader.includes(at))throw Error('Ochre requires Frontier terrain coordinates.');
  s.fragmentShader=s.fragmentShader.replace(at,at+`
   {
    vec2 q=(xz-vec2(-1080.,19480.))/vec2(754.,1008.);
    float a=atan(q.y,q.x);
    float R=length(q)/(1.+.092*sin(3.*a+.41)+.056*cos(5.*a-.36)+.029*sin(9.*a+1.4));
    float cover=1.-smoothstep(.91,1.31,R);
    if(cover>.001){
     float stone=.67*fBm(vec2(p.x*.032+p.z*.013,p.y*.052))+.33*lsN(xz*.103);
     float dip=p.y+p.x*.279-p.z*.109+13.5*fBm(xz*.0094);
     float raw=sin(dip*.26)+.24*sin(dip*.81+stone*1.8);
     float ash=smoothstep(.56,.83,raw)*(.53+.47*stone);
     float manganese=smoothstep(.39,.82,stone)*smoothstep(.61,.95,sin(dip*.54+1.7));
     float veins=smoothstep(.55,.83,fBm(vec2(dip*.68,p.z*.038)));
     vec3 rust=mix(vec3(.236,.077,.036),vec3(.586,.283,.113),.29+.56*stone);
     vec3 chalk=mix(vec3(.487,.242,.117),vec3(.682,.466,.278),ash);
     vec3 ribs=mix(rust,chalk,ash*.89);
     ribs=mix(ribs,vec3(.223,.094,.074),manganese*.58);
     ribs+=vec3(.030,.015,.006)*veins;
     float salt=1.-smoothstep(7.35,12.8,p.y);
     vec3 loam=mix(vec3(.514,.331,.148),vec3(.560,.474,.314),salt*.78);
     float cut=smoothstep(.19,.91,slope+.22*smoothstep(38.,80.,p.y));
     diffuseColor.rgb=mix(diffuseColor.rgb,mix(loam*(.88+.21*stone),ribs, .18+cut*.81),cover*.93);
     roughnessFactor=mix(roughnessFactor,.89+.086*stone,cover*.71);
    }
   }`);
 };
 mat.customProgramCacheKey=()=>key()+':ochre-dip-fold-1';
}
