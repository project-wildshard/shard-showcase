/* First Freight's reference art yard supplies the archive placements, materials,
 * lighting and weighbridge. This optional layer never changes original cover. */
const root=new URL('./',import.meta.url)
export const anchor=Object.freeze([20.55,0,-23.70])
export function cameraPose(camera,view,phone){
 const [x,y,z]=anchor
 const shots={
  transfer:{desktop:[[-7.35,2.76,9.4],[-.18,2.09,.10]],portrait:[[-5.90,2.40,12.3],[-2.52,2.01,.9]]},
  trolley:{desktop:[[.55,1.84,2.81],[-1.80,.78,.03]],portrait:[[-.67,1.98,4.20],[-1.82,.78,.04]]},
  tracking:{desktop:[[9.12,2.25,5.12],[.19,1.62,.86]],portrait:[[7.5,2.02,8.55],[1.2,1.91,.3]]},
 }
 const [pos,look]=shots[view]?.[phone?'portrait':'desktop']??shots.transfer[phone?'portrait':'desktop']
 camera.position.set(x+pos[0],y+pos[1],z+pos[2]);camera.lookAt(x+look[0],y+look[1],z+look[2])
 camera.fov=phone?56:52
}
export async function mountTransfer({T,scene,loader,plan,coverBounds,ground,before}){
 const get=async(p)=>(await loader.loadAsync(new URL(p,root).href)).scene
 const [module,trolley]=await Promise.all([get('slag-transfer-module.glb'),get('clinker-pan-trolley.glb')])
 const objects=[module,trolley]
 module.position.set(...anchor)
 trolley.position.set(anchor[0]-1.84,anchor[1]+.0025,anchor[2])
 for(const o of objects){
  o.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true;grain(m.material)}})
  scene.add(o)
 }
 // Light reflected off the ochre oxide and undercut brick, only in this study.
 const taskLight=new T.PointLight('#ffc379',17,6,2)
 taskLight.position.set(anchor[0]-2.56,anchor[1]+2.88,anchor[2]+.82)
 scene.add(taskLight)
 scene.updateMatrixWorld(true)
 const [modBox,propBox]=objects.map(o=>new T.Box3().setFromObject(o,true))
 const d=new T.Vector3(),ray=new T.Raycaster()
 const row=(n)=>Number(n.toFixed(6))
 let samples=0,maxDiff=0,clear=0,bearing=0
 for(let n=0;n<=144;n++) for(const z of [-6.8,-3.4,0,3.4,6.8]){
  const x=8+n*.4
  d.set(0,-1,0);ray.set(new T.Vector3(x,1.5,z),d)
  const a=ray.intersectObjects(ground,true)[0],b=ray.intersectObjects([...ground,...objects],true)[0]
  if(!a||!b)throw Error('Original road support missing')
  maxDiff=Math.max(maxDiff,Math.abs(a.point.y-b.point.y));samples++
 }
 for(let n=0;n<=48;n++)for(const z of [-19.6,-15,-10]){
  const x=13+n*.39
  for(const y of [.12,.86,1.84]){
   ray.set(new T.Vector3(x,y,z),d.set(1,0,0));ray.far=.38
   if(ray.intersectObjects(objects,true).length)throw Error('Transfer intersected existing apron approach')
   clear++
  }
 }
 ray.far=Infinity
 for(const x of [anchor[0]-1.22,anchor[0]-2.46])for(const z of [anchor[2]-.52,anchor[2]+.52]){
  ray.set(new T.Vector3(x,.18,z),d.set(0,-1,0))
  const h=ray.intersectObject(module,true)[0]
  if(!h||Math.abs(h.point.y-.0955)>.002)throw Error('Trolley bearing missed rail head')
  bearing++
 }
 const mins=coverBounds.map(b=>Math.hypot(Math.max(modBox.min.x-b.max.x,b.min.x-modBox.max.x,0),Math.max(modBox.min.z-b.max.z,b.min.z-modBox.max.z,0)))
 if(maxDiff>0||Math.min(...mins)<.8)throw Error('Original geometry clearance or height regressed')
 const meshes=(o)=>{let triangles=0,draws=0;o.traverse(m=>{if(m.isMesh){triangles+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3;draws++}});return{triangles,draws}}
 if(before){for(const o of objects)o.visible=false;taskLight.visible=false}
 return{before:!!before,anchor,roadWidth:plan.ROAD.half*2,
  coverCenters:plan.rows.map(({x,z,ry})=>[x,z,ry]),nearestOriginalCoverM:row(Math.min(...mins)),
  preservedRoadSamples:samples,roadDeltaM:maxDiff,apronClearanceRays:clear,railBearingRays:bearing,
  newModels:[modBox,propBox].map((b,i)=>({min:b.min.toArray().map(row),max:b.max.toArray().map(row),...meshes(objects[i])})),
  caveat:'Art-only placement. Geometry samples are not traversal or performance tests.'}
}

function grain(m){
 if(m.userData.slagGrain)return
 m.userData.slagGrain=true
 m.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 textPos;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\ntextPos=(modelMatrix*vec4(position,1.)).xyz;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 textPos;
 float mineral(vec3 p){return fract(sin(dot(p,vec3(123.43,318.16,97.27)))*37821.318);}
 float grainNoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(mineral(i),mineral(i+vec3(1,0,0)),f.x),mix(mineral(i+vec3(0,1,0)),mineral(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(mineral(i+vec3(0,0,1)),mineral(i+vec3(1,0,1)),f.x),mix(mineral(i+vec3(0,1,1)),mineral(i+vec3(1,1,1)),f.x),f.y),f.z);}
 `).replace('#include <color_fragment>',`#include <color_fragment>
 float grainValue=.60*grainNoise(textPos*41.)+.40*grainNoise(textPos*114.);
 float stain=grainNoise(textPos*vec3(5.,1.9,5.));
 diffuseColor.rgb*=.69+.45*grainValue+.18*stain;
 `)
 }
}
