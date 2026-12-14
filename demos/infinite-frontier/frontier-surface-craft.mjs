// Reusable material layers for the Frontier's timber, rope and cloth.
// The frame's tangent orientation is derived from rendered geometry;
// there are no imported image assets or per-building hand-painted UVs.
function install(mat,body,mode){
 const key=mat.customProgramCacheKey.bind(mat),prior=mat.onBeforeCompile?.bind(mat);
 mat.onBeforeCompile=s=>{
  prior?.(s);
  s.vertexShader='varying vec3 grainSeat;\n'+s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\n grainSeat=position;');
  s.fragmentShader=`varying vec3 grainSeat;
   float srh(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
   float srn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(srh(i),srh(i+vec2(1.,0.)),f.x),mix(srh(i+vec2(0.,1.)),srh(i+1.),f.x),f.y);}
   vec2 seatUV(vec3 p){
    vec3 a=normalize(cross(dFdx(p),dFdy(p)));
    float head=abs(a.z)/(abs(a.z)+abs(a.x)+.001);
    vec2 vert=vec2(p.y,mix(p.z,p.x,head));
    float floor=smoothstep(.37,.77,abs(a.y));
    return mix(vert,p.xz,floor);
   }
   `+s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n{\n'+body+'\n}\n');
 };
 mat.customProgramCacheKey=()=>key()+':frontier-craft:'+mode;
 mat.needsUpdate=true;return mat;
}
const coarse=`
 vec3 p=grainSeat;vec2 uv=seatUV(p);
 float pixel=max(length(dFdx(uv)),length(dFdy(uv)));
 float mt=1.-smoothstep(.06,.23,pixel);
 float fine=1.-smoothstep(.013,.072,pixel);
 vec2 scale=uv*vec2(.49,2.91);
 vec2 cell=floor(scale),o=fract(scale)-vec2(.10+.80*srh(cell+12.),.13+.69*srh(cell-13.));
 float knot=(.2+.8*srh(cell*.68+13.))*exp(-dot(o*vec2(3.9,8.1),o*vec2(3.9,8.1)));
 float wave=.46*sin(uv.x*2.41+srn(uv*vec2(.84,4.1)+7.)*3.4)+knot*.93;
 float lateral=uv.y+wave*.089;
 float streak=srn(vec2(uv.x*.91,lateral*17.7));
 float open=srn(vec2(uv.x*.44,lateral*3.27-.38));
 float ring=.5+.5*sin(lateral*68.+open*8.0+knot*12.7);
 float edge=smoothstep(.72,.94,ring)*(.33+.62*streak);
 float tint=.84+open*.29+(streak-.50)*.30*mt-edge*.23*mt;
 float pores=(srn(vec2(uv.x*1.82,lateral*142.4))-.5)*fine;
 tint+=pores*.16+.081*knot;
 `;
export function tidalTimber(mat,{submergedY=-250,abrasion=.82}={}){
 const y=Number.isFinite(submergedY)?Math.min(120,Math.max(-250,submergedY)):-250;
 const a=Number.isFinite(abrasion)?Math.min(1.3,Math.max(.1,abrasion)):.82;
 return install(mat,coarse+`
  float stain=1.-smoothstep(${(y+.06).toFixed(3)},${(y+2.25).toFixed(3)},p.y);
  float drift=smoothstep(.62,.86,open)*(.18+.32*mt);
  vec3 woodwash=mix(vec3(1.02,1.03,1.06),vec3(.76,.85,.65),stain*.55);
  diffuseColor.rgb*=mix(vec3(1.),woodwash*tint,${a.toFixed(3)});
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.238,.226,.188),drift*.16);
  roughnessFactor=clamp(roughnessFactor-.13*stain+.08*streak,.55,.98);
 `, 'tidal-wood-'+y.toFixed(3)+'-'+a.toFixed(3));
}
export function sailWeave(mat){
 return install(mat,`
  vec2 uv=seatUV(grainSeat);
  float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
  float weave=sin(uv.x*197.4)*sin(uv.y*146.0)*(1.-smoothstep(.003,.012,footprint));
  float pale=srn(uv*vec2(.74,4.21))+srn(uv*vec2(12.4,16.7))*.20;
  diffuseColor.rgb*=.86+.21*pale+.09*weave;
  float fade=smoothstep(.56,.83,pale);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.522,.390,.23),fade*.087);
  roughnessFactor=clamp(roughnessFactor+.038*weave,.72,.98);
 `, 'sail-weave-1');
}
