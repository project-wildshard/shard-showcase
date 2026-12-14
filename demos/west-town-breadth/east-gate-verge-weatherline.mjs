// Blend the bright donor grass edges into the city's earth and limestone
// immediately outside East Gate, without moving the source paths.
const common=`
varying vec3 edGateWorld;
float edGateHash(vec2 f) {
 vec3 p=fract(f.xyx*vec3(.1099,.13271,.16730));
 p+=dot(p,p.yzx+23.43);
 return fract((p.x+p.y)*p.z);
}
float edGateNoise(vec2 p){
 vec2 i=floor(p),t=fract(p);t=t*t*(3.-2.*t);
 return mix(mix(edGateHash(i),edGateHash(i+vec2(1.,0.)),t.x),
            mix(edGateHash(i+vec2(0.,1.)),edGateHash(i+1.),t.x),t.y);
}
`;
const treatment=`
 vec3 w=edGateWorld;
 vec2 uv=w.xz;
 vec3 n=normalize(cross(dFdx(w),dFdy(w)));
 float can=abs(w.z-.35);
 float farSweep=smoothstep(3.,8.,w.x)*(1.-smoothstep(17.,29.,w.x));
 float edge=smoothstep(3.32,4.85,can)*(1.-smoothstep(9.92,14.9,can));
 float yMask=(1.-smoothstep(.62,1.12,w.y))*smoothstep(.71,.92,abs(n.y));
 float fade=farSweep*edge*yMask;
 float wet=edGateNoise(uv*vec2(.42,1.2)+16.53);
 float rip=edGateNoise(uv*vec2(1.25,4.42)+vec2(1.09,.89));
 float clasts=edGateNoise(uv*8.9);
 float pix=max(length(dFdx(uv)),length(dFdy(uv)));
 float detail=1.-smoothstep(.015,.088,pix);
 float small=edGateNoise(uv*24.9)*detail;
 float flow=exp(-pow((can-(5.0+.27*sin(w.x*.65)))/.81,2.))*(.52+.48*wet);
 float clay=1.-smoothstep(.39,.79,wet*.60+rip*.40);
 vec3 baseHue=diffuseColor.rgb;
 vec3 gravel=mix(vec3(.118,.103,.072),vec3(.260,.209,.145),.13+.83*clasts);
 vec3 moss=mix(vec3(.084,.121,.073),vec3(.195,.212,.116),.23+.75*wet);
 vec3 silt=mix(moss,gravel,clay*.62+flow*.31);
 silt*=.79+.27*rip+.10*clasts+.12*small;
 silt*=mix(vec3(1.),vec3(.58,.69,.70),flow*.69);
 diffuseColor.rgb=mix(baseHue,silt,fade*.77);
 roughnessFactor=mix(roughnessFactor,mix(.95,.64,flow*.85),fade*.71);
 edGateHeight=fade*(.0089*rip+.005*clasts+.0031*small-.016*flow)*detail;
`;
const relief=`#include <normal_fragment_maps>
 vec3 edAx=dFdx(-vViewPosition),edAy=dFdy(-vViewPosition);
 vec3 edOne=cross(edAy,normal),edTwo=cross(normal,edAx);
 float edDet=dot(edAx,edOne);
 if(abs(edDet)>1e-7)normal=normalize(abs(edDet)*normal-sign(edDet)*(dFdx(edGateHeight)*edOne+dFdy(edGateHeight)*edTwo));`;
export function dressEastGateWeatherline(scene,approach){
 if(approach?.totalCameraMeters<120||!approach?.nativePrologueMeters)throw Error('Original East approach and gate required');
 const keys=['Clipped existing East road terrain','Clipped existing East verge'],rows=[];
 for(const name of keys){
  const o=scene.getObjectByName(name),material=o?.material;
  if(!o?.isMesh||!material?.isMeshStandardMaterial||material.transparent)throw Error('Signed East surface not found: '+name);
  const m=material.clone();
  m.customProgramCacheKey=()=>material.customProgramCacheKey()+'|east-gate-weatherline-v1';
  m.onBeforeCompile=(s,r)=>{
   material.onBeforeCompile(s,r);
   s.vertexShader='varying vec3 edGateWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nedGateWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader=common+s.fragmentShader.replace('#include <metalnessmap_fragment>','float edGateHeight=0.;\n{'+treatment+'}\n#include <metalnessmap_fragment>').replace('#include <normal_fragment_maps>',relief);
  };
  rows.push({o,m,material,geometry:o.geometry});
 }
 function toggle(on){
  for(const row of rows){
   if(row.o.geometry!==row.geometry)throw Error('No source ground changes are authorized by this finish');
   row.o.material=on?row.m:row.material;
  }
 }
 toggle(true);
 return {toggle,receipt:{nativeDonors:keys,areaX:[3,29],gradedMaterialNormals:true,keptPreviousShaderHook:true,untouchedNativeMeshes:true,extraDrawCalls:0,addedCollision:0}};
}
