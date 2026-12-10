// Local, static art-direction grade. The masks are in world metres, not
// camera coordinates, so walking does not make the courtyard breathe.
export const civicGradeBounds={x:[-62,-7.3],z:[-21,21],maxHeight:8.5};
const shader=`
varying vec3 civicGradeP;
float cgHash(vec2 p){
 p=fract(p*vec2(.1031,.1099));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);
}
float cgNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(cgHash(i),cgHash(i+vec2(1,0)),f.x),
 mix(cgHash(i+vec2(0,1)),cgHash(i+vec2(1,1)),f.x),f.y);
}
float cgMask(vec3 p){
 return smoothstep(-62.,-53.,p.x)*(1.-smoothstep(-9.5,-7.3,p.x))
  *(1.-smoothstep(15.,21.,abs(p.z)))*(1.-smoothstep(5.4,8.5,p.y));
}
`;
function finishMaterial(old){
 const m=old.clone(),oldKey=old.customProgramCacheKey();
 m.customProgramCacheKey=()=> 'civic-court-bounce-v1/'+oldKey;
 m.onBeforeCompile=(s,renderer)=>{
  old.onBeforeCompile(s,renderer);
  s.vertexShader='varying vec3 civicGradeP;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
    '#include <worldpos_vertex>\n civicGradeP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=shader+s.fragmentShader
   .replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    float cg= cgMask(civicGradeP);
    if(cg>0.){
     vec2 p = civicGradeP.xz;
     float floorGrade = 1.-smoothstep(.09,.165,civicGradeP.y);
     float dust = clamp(.10+.66*cgNoise(p*vec2(.28,.81))+.21*cgNoise(p*1.48),0.,1.);
     float tread=1.-smoothstep(.30,2.54,abs(p.y-.20-.36*sin(p.x*.26)));
     float verge=smoothstep(2.7,4.9,abs(p.y+.37*sin(p.x*.41)));
     float seamDep=clamp((.046-civicGradeP.y)*14.,0.,1.);
     // Low joints pick up compacted mineral fines only along the worn
     // run. Sun-facing tops are darker and cooler, not more saturated.
     vec3 grit = mix(vec3(.156,.140,.119),vec3(.287,.247,.189),dust);
     diffuseColor.rgb*=mix(vec3(1.),vec3(.90,.93,.98),cg*floorGrade);
     diffuseColor.rgb=mix(diffuseColor.rgb,grit,cg*floorGrade*(.07+.27*tread*seamDep+verge*.08));
     roughnessFactor=mix(roughnessFactor,max(.72,roughnessFactor-.13*tread),cg*floorGrade*(.45+dust*.42));
    }
   `).replace('#include <lights_fragment_end>',`
    #include <lights_fragment_end>
    if(cg>0.&&civicGradeP.y>.075){
     float upward = dot(geometryNormal,viewMatrix[1].xyz);
     float downFace = max(0.,-upward), side=1.-abs(upward);
     float basin = 1.-smoothstep(2.2,7.5,civicGradeP.y);
     float lane = smoothstep(-23.,-15.3,civicGradeP.x)*
      (1.-smoothstep(8.5,13.,abs(civicGradeP.z)));
     float directLum = dot(reflectedLight.directDiffuse,vec3(.2126,.7152,.0722));
     float litCut=1.-smoothstep(.025,.28,directLum);
     // Bounded static diffuse bounce tracks the paving and sky aperture.
     // Do not raise specular, add emissive windows or lift exposed stone.
     float fill = cg*smoothstep(.075,.48,civicGradeP.y)*litCut*(.11*basin+.19*lane)*(.68*side+downFace+.16);
     reflectedLight.indirectDiffuse+=material.diffuseColor*vec3(.92,.99,1.08)*fill;
    }
   `);
 };
 return m;
}
export function fitCivicCourtBounce({T,scene}){
 const staged=new Map(),surfaces={},bounds=new T.Box3();
 const [x0,x1]=civicGradeBounds.x,[z0,z1]=civicGradeBounds.z;
 const zone=new T.Box3(new T.Vector3(x0,-1,z0),new T.Vector3(x1,civicGradeBounds.maxHeight,z1));
 scene.updateMatrixWorld(true);
 let meshes=0;
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||!o.material||!o.geometry?.attributes.position)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  bounds.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  if(!bounds.intersectsBox(zone))return;
  const map=m=>{
   if(!m?.isMeshStandardMaterial||m.transparent||m.depthWrite===false)return m;
   if(/^(?:Rebuilt block (?:glass|water|bed gloss))\b/i.test(m.name??''))return m;
   if(!staged.has(m)){staged.set(m,finishMaterial(m));surfaces[m.name]=(surfaces[m.name]??0)+1;}
   return staged.get(m);
  };
  const a=o.material,b=Array.isArray(a)?a.map(map):map(a);
  if(Array.isArray(a)?a.some((q,i)=>q!==b[i]):a!==b){o.material=b;meshes++;}
 });
 if(!meshes)throw Error('No civic paving or opposing lane materials');
 return {bounds:civicGradeBounds,meshes,materials:staged.size,bySurface:surfaces,
  lightsAdded:0,geometryChanged:false,proceduralDustAndIndirectBounce:true,artReviewOnly:true};
}
