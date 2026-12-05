import * as T from 'three';

// In the work bay's local frame the broad street opening is at z=.05 m.
// Estimate indirect skylight from the apparent size of that actual opening,
// not a screen gradient or another orange point light.
export function openingExposure(x,y,z){
 const depth=Math.max(.25,.05-z);
 const l=Math.atan((1.03-x)/depth)-Math.atan((-1.03-x)/depth);
 const h=Math.atan((2.37-y)/depth)-Math.atan((.72-y)/depth);
 return (l*h)/(Math.PI*Math.PI);
}
const supply=`
 varying vec3 rookShopPosition;
 float approximateAperture(vec3 p){
   float depth=max(.25,.05-p.z);
   float solidX=atan((1.03-p.x)/depth)-atan((-1.03-p.x)/depth);
   float solidY=atan((2.37-p.y)/depth)-atan((.72-p.y)/depth);
   return solidX*solidY/9.8696044;
 }
`;
export function applyShopDaylight({scene,workshop}){
 if(!workshop?.userData.vault)return null;
 scene.updateMatrixWorld(true);
 const bodyWorld=workshop.getWorldPosition(new T.Vector3());
 const k=new T.Vector3(),slots=[];
 const ceilingColor='#e69947';
 const glassRGB=new T.Color(ceilingColor);
 const glassOff=new T.Color('#a18c69');
 const blueWhite=new T.Color('#dce8ed');
 const damp=(o,f,shift)=>{slots.push({position:k.toArray().map(n=>+n.toFixed(3)),before:o.intensity,after:o.intensity*f});o.intensity*=f;o.color.lerp(blueWhite,shift);};
 scene.traverse(o=>{
  if(!o.isPointLight)return;
  o.getWorldPosition(k);
  const d=k.clone().sub(bodyWorld);
  // Only the doorway pool and broad ambient practical beneath this roof.
  // The washstand lamp, street fixtures and the actual firebox are untouched.
  if(Math.abs(d.x)<.26&&d.y>2.28&&d.y<2.48&&d.z>-.02&&d.z<.20)damp(o,.055,.40);
  if(Math.abs(d.x-.10)<.03&&d.y>1.98&&d.y<2.15&&d.z<-.82&&d.z>-.93)damp(o,.12,.63);
 });
 // Authored cast parts only. Keep the refractory cavity and moving coals on
 // their own lighting; that warm highlight is what the comparison tests.
 let materialCount=0;
 for(const o of workshop.children){
  if(!o.isMesh||o.material.emissiveIntensity!==1||o.material.emissive?.getHex()!==0)continue;
  const source=o.material,m=source.clone();
  const wrap=source.onBeforeCompile, cache=source.customProgramCacheKey.bind(source);
  m.customProgramCacheKey=()=>cache()+'/rook-aperture-1';
  m.onBeforeCompile=(s,r)=>{
   wrap.call(source,s,r);
   s.vertexShader='varying vec3 rookShopPosition;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n rookShopPosition=position;');
   s.fragmentShader=supply+s.fragmentShader.replace('#include <aomap_fragment>',`#include <aomap_fragment>
    float aperture=approximateAperture(rookShopPosition);
    float skyWeight=smoothstep(.034,.40,aperture);
    reflectedLight.indirectDiffuse*=mix(.53,1.04,skyWeight);
    reflectedLight.indirectSpecular*=mix(.60,1.01,skyWeight);
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.80,.91,.95)*(.46*skyWeight);
   `);
  };
  o.material=m;materialCount++;
 }
 // Batch contains all warm practical glass on the Rook facade. In daylight
 // tint the same surfaces as inert aged glass, leaving all mesh IDs intact.
 let lenses=0;
 const front=workshop.parent;
 if(front)front.traverse(o=>{
  if(!o.isMesh)return;
  const materials=Array.isArray(o.material)?o.material:[o.material];
  const fields=materials.map(m=>{
    if(!m.emissive?.equals(glassRGB))return m;
    const copy=m.clone();copy.color.copy(glassOff);copy.emissiveIntensity=.014;lenses++;
    return copy;
  });
  if(fields.some((m,i)=>m!==materials[i]))o.material=Array.isArray(o.material)?fields:fields[0];
 });
 return {mode:'threshold-aperture',pointPractical:slots,materials:materialCount,unlitLensBatches:lenses,
   samples:[[-.4,1.25,-.38],[0,1.25,-1.5],[.36,1.25,-2.92]].map(p=>+openingExposure(...p).toFixed(4))};
}
