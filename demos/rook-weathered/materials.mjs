import * as T from 'three';

// Tileable, deterministic microstructure. R = color breakup, G = microsurface
// roughness, B = relief; all data are linear and are not color corrected.
const n=512,cache=new Map();
function noise(x,y,gx,gy,s){
 const wx=x*gx,wy=y*gy,i=Math.floor(wx),j=Math.floor(wy);
 const a=wx-i,b=wy-j, mix=(lo,hi,t)=>lo+(hi-lo)*t;
 function h(dx,dy){
   let v=Math.imul(((i+dx)%gx+gx)%gx+gx*s+1,374761393)^Math.imul(((j+dy)%gy+gy)%gy+gy*s+1,668265263);
   v=Math.imul(v^(v>>>13),1274126177);return ((v^(v>>>16))>>>0)/4294967295;
 }
 return mix(mix(h(0,0),h(1,0),a*a*(3-2*a)),mix(h(0,1),h(1,1),a*a*(3-2*a)),b*b*(3-2*b));
}
const sat=x=>Math.min(1,Math.max(0,x));
function texture(kind){
 if(cache.has(kind))return cache.get(kind);
 const data=new Uint8Array(n*n*4);
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const x=i/n,y=j/n;let albedo,rough,relief;
  if(kind==='wood'){
   const drift=noise(x,y,6,5,18),curve=x+(drift-.5)*.048;
   const coarse=noise(curve,y,22,5,14),ray=noise(curve,y,86,6,9),fine=noise(curve,y,177,14,3);
   const rings=.5+.5*Math.sin(2*Math.PI*(curve*32+coarse*.17));
   const hair=Math.pow(1-rings,8);
   albedo=.50+.41*(coarse-.5)+.23*(ray-.5)-.16*hair+.16*(fine-.5);
   rough=.54+.22*(1-ray)+.12*hair;
   relief=.44+.13*coarse+.19*fine-.18*hair;
  }else if(kind==='stone'){
   const coarse=noise(x,y,5,6,21),mid=noise(x,y,22,17,41),fine=noise(x,y,97,109,71);
   const seams=Math.pow(1-Math.abs(2*noise(x+coarse*.06,y,8,18,51)-1),15);
   const pores=Math.pow(fine,6);
   albedo=.44+.35*(coarse-.5)+.28*(mid-.5)+.21*(fine-.5)-.08*seams-.21*pores;
   rough=.71+.21*mid-.14*pores;
   relief=.56+.14*mid+.2*fine-.29*pores-.09*seams;
  }else{
   const broad=noise(x,y,5,4,79),washed=noise(x+(broad-.5)*.12,y,12,12,30);
   const run=noise(x,y,28,5,19),grit=noise(x,y,105,103,24);
   albedo=.53+.29*(broad-.5)+.28*(washed-.5)+.11*(run-.5)+.13*(grit-.5);
   rough=.79+.16*washed+.048*grit;
   relief=.40+.21*washed+.18*grit;
  }
  const u=4*(j*n+i); data[u]=255*sat(albedo);data[u+1]=255*sat(rough);data[u+2]=255*sat(relief);data[u+3]=255;
 }
 const t=new T.DataTexture(data,n,n,T.RGBAFormat);
 t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;
 t.generateMipmaps=true;t.anisotropy=4;t.colorSpace=T.NoColorSpace;t.needsUpdate=true;cache.set(kind,t);return t;
}
const vert=`
  vec4 rookPos=vec4(transformed,1.0);
  #ifdef USE_BATCHING
   rookPos=batchingMatrix*rookPos;
  #endif
  #ifdef USE_INSTANCING
   rookPos=instanceMatrix*rookPos;
  #endif
  vRookWorld=(modelMatrix*rookPos).xyz;
`;
function weather(m,kind,baseline,damp,relief,scale){
 if(m.userData.rookFinish)return;
 m.userData.rookFinish=kind;
 m.roughness=baseline;
 const old=m.onBeforeCompile.bind(m);
 const key=m.customProgramCacheKey.bind(m);
 const t=texture(kind);
 m.customProgramCacheKey=()=>key()+'|rook-weather-v1|'+kind;
 m.onBeforeCompile=(s,r)=>{
  old(s,r);
  s.uniforms.rookPack={value:t};s.uniforms.rookDamp={value:damp};s.uniforms.rookDepth={value:relief};s.uniforms.rookScale={value:scale};
  s.vertexShader='varying vec3 vRookWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n'+vert);
  s.fragmentShader=`varying vec3 vRookWorld;
uniform sampler2D rookPack;
uniform float rookDamp,rookDepth,rookScale;
`+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  vec3 rookDx=dFdx(vRookWorld),rookDy=dFdy(vRookWorld);
  vec3 rookN=abs(normalize(cross(rookDx,rookDy)));
  vec2 rookUV=(rookN.y>0.71?vRookWorld.xz: rookN.x>rookN.z?vRookWorld.zy:vRookWorld.xy)*rookScale;
  vec3 rookTex=texture2D(rookPack,rookUV).rgb;
  float rookFade=(1.0-smoothstep(0.045,0.68,vRookWorld.y+0.26*(rookTex.r-0.5)))*rookDamp*(1.0-rookN.y);
  float rookTone=clamp(0.76+0.47*rookTex.r,0.56,1.16);
  diffuseColor.rgb *= rookTone * mix(vec3(1.0),vec3(0.57,0.55,0.43),rookFade);
`).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
  roughnessFactor=clamp(mix(roughnessFactor,rookTex.g,0.57)-rookFade*0.10,0.55,1.0);
`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  float rookH=rookTex.b*rookDepth;
  vec3 rookVX=dFdx(-vViewPosition),rookVY=dFdy(-vViewPosition);
  vec3 rookR1=cross(rookVY,normal),rookR2=cross(normal,rookVX);
  float rookDen=dot(rookVX,rookR1)*faceDirection;
  vec3 rookGrad=sign(rookDen)*(dFdx(rookH)*rookR1+dFdy(rookH)*rookR2);
  normal=normalize(max(abs(rookDen),0.00000001)*normal-rookGrad);
`);
 };
 m.needsUpdate=true;
}
export function applyShopFinish({ochre,verm,teal,dark,patina,antique,cream,stone,walnut}){
 for(const m of [ochre,verm,teal,dark,patina]){m.bumpScale=.016;weather(m,'plaster',.89,.57,.019,.33);}
 for(const m of [antique,cream,stone]){m.bumpScale=.014;weather(m,'stone',.88,.77,.023,.58);}
 walnut.color.multiplyScalar(.82);walnut.bumpScale=.014;weather(walnut,'wood',.78,.44,.018,.70);
}
export function applyDonorFinish(house){
 const seen=new Set();
 house.traverse(o=>{
  if(!o.isMesh)return;
  for(const m of Array.isArray(o.material)?o.material:[o.material]){
   if(seen.has(m))continue;seen.add(m);
   switch(m.name){
    case 'plaster':weather(m,'plaster',.92,.53,.019,.31);break;
    case 'limestone':weather(m,'stone',.87,.78,.025,.59);break;
    case 'mortar':weather(m,'stone',.90,.62,.015,.55);break;
    case 'wood':case 'oak':m.color.multiplyScalar(.86);weather(m,'wood',.82,.39,.016,.72);break;
   }
  }
 });
}
export function applyCourtFinish(scene){
 const root=scene.getObjectByName('Rook Sluice Court gatehouse');
 if(!root)throw Error('Sluice Court donor missing');
 for (const o of root.children[0].children) {
   const m=o.material;
   if(m.vertexColors)weather(m,'stone',.88,.76,.022,.59);
 }
}
