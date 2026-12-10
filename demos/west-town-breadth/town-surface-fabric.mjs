// Source-only review over stock and rebuilt West Town materials. These
// coordinates are in metres; the same plaster and grit cross mesh boundaries.
const surfaceKind = new Map([
 ['W0b ivory','plaster'], ['W0b lime','plaster'],
 ['W0b clay','plaster'], ['W0b sand','plaster'], ['W0b sage','plaster'],
 ['W0b stone','stone'], ['W0b trim','stone'],
 ['W0b plaza','floor'], ['W0b path','floor'],
 ['Rebuilt block plaster','plaster'], ['Rebuilt block limestone','stone'],
 ['Rebuilt block bed','floor'], ['Rebuilt block road','floor'],
 ['ZIP town path','floor'], ['Civic square fitted sedimentary stone and packed joints','floor']
]);
const noise = `
float wtHash(vec3 p) {
 p=fract(p*.1043);p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);
}
float wtNoise(vec3 p) {
 vec3 i=floor(p), f=fract(p), t=f*f*(3.-2.*f);
 vec2 a=mix(vec2(wtHash(i),wtHash(i+vec3(0,1,0))),vec2(wtHash(i+vec3(1,0,0)),wtHash(i+vec3(1,1,0))),t.x);
 i.z+=1.;
 vec2 b=mix(vec2(wtHash(i),wtHash(i+vec3(0,1,0))),vec2(wtHash(i+vec3(1,0,0)),wtHash(i+vec3(1,1,0))),t.x);
 return mix(mix(a.x,a.y,t.y),mix(b.x,b.y,t.y),t.z);
}
`;
const rules = {
 plaster: {span:'0.93', color:'0.51', bump:'0.0038', rough:'0.91', runoff:'1.0'},
 stone: {span:'1.24', color:'0.55', bump:'0.0065', rough:'0.83', runoff:'0.46'},
 floor: {span:'1.03', color:'0.51', bump:'0.0062', rough:'0.88', runoff:'0.0'}
};
export function inheritedTownSurface(material, kind) {
 const f=rules[kind];
 const m=material.clone();
 m.roughness=Number(f.rough);
 const originalKey=material.customProgramCacheKey();
 m.customProgramCacheKey=()=> 'west-town-weathered-fabric-v3/'+kind+'/'+originalKey;
 m.onBeforeCompile=(s,renderer)=>{
  material.onBeforeCompile(s,renderer);
  s.vertexShader='varying vec3 vWTFabric;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n vWTFabric=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vWTFabric;\n'+noise+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   vec3 wtf=vWTFabric;
   float wtPx=max(length(dFdx(wtf)),length(dFdy(wtf)));
   float wtPatch=wtNoise(wtf*${f.span});
   float wtChip=wtNoise(wtf*vec3(6.9,9.2,6.9)+17.)-.5;
   float wtGrit=(wtNoise(wtf*42.+9.)-.5)*(1.-smoothstep(.008,.023,wtPx));
   float wtFoot=(1.-smoothstep(.18,1.44,wtf.y+.63*(wtPatch-.5)));
   float wtStreak=smoothstep(.32,.75,wtNoise(wtf*vec3(5.3,.38,5.3)+71.))*wtFoot*${f.runoff};
   float wtBump=${f.bump}*(.58*wtChip+.72*wtGrit)*(1.-smoothstep(.061,.145,wtPx));
   float wtTint=1.+${f.color}*(.9*(wtPatch-.5)+.63*wtChip+.41*wtGrit);
   diffuseColor.rgb*=wtTint*mix(vec3(1.),vec3(.61,.63,.57),wtStreak);
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+.20*wtChip+.13*wtGrit-.11*wtStreak,.56,.98);
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   vec3 wtX=dFdx(-vViewPosition),wtY=dFdy(-vViewPosition);
   vec3 wtA=cross(wtY,normal),wtB=cross(normal,wtX);
   float wtD=dot(wtX,wtA);
   vec3 wtG=sign(wtD)*(dFdx(wtBump)*wtA+dFdy(wtBump)*wtB);
   if(abs(wtD)>1e-7)normal=normalize(abs(wtD)*normal-wtG);
  `);
 };
 return m;
}
export function fitTownSurfaceFabric(scene) {
 const reused=new Map(), byMaterial={};
 let meshes=0;
 function treat(old, mesh) {
  // Other art passes append finish names to their inherited material.
  // Retain those passes and add controlled roughness/relief, rather than
  // assigning a fresh flat material to a multi-pass wall or street.
  if(!old?.isMeshStandardMaterial || old.map || old.normalMap || old.bumpMap)return old;
  const name=surfaceKind.has(mesh.name)?mesh.name:old.name.split(' · ')[0];
  const kind=name==='W0b sand'&&mesh.name.startsWith('source_ground_plane')?'floor':surfaceKind.get(name);
  if(!kind)return old;
  if(!reused.has(old))reused.set(old,new Map());
  const shaders=reused.get(old);
  if(!shaders.has(kind))shaders.set(kind,inheritedTownSurface(old,kind));
  byMaterial[name]=(byMaterial[name]??0)+1;
  return shaders.get(kind);
 }
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!o.material)return;
  const src=o.material;
  const next=Array.isArray(src)?src.map(m=>treat(m,o)):treat(src,o);
  if(Array.isArray(src)?next.some((m,i)=>m!==src[i]):next!==src){o.material=next;meshes++;}
 });
 return {materials:byMaterial,meshes,geometryChanged:false,artReviewOnly:true};
}
