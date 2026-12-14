import * as T from 'three';
const b=new T.Box3(new T.Vector3(-39.38,-.08,21.40),new T.Vector3(-30.45,.25,60.21));
const key='wildshard/quay-stone-1';
const glsl=`
varying vec3 wildQuay;
float wqH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.11369,.13787));a+=dot(a,a.yzx+19.19);return fract((a.x+a.y)*a.z);}
float wqN(vec2 p){vec2 k=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wqH(k),wqH(k+vec2(1.,0.)),f.x),mix(wqH(k+vec2(0.,1.)),wqH(k+1.),f.x),f.y);}
vec3 wqFace(vec2 p,vec2 span,float aa,float seed){
 vec2 q=p/span;
 q.x+=(wqN(p*2.3+seed)-.5)*.20;
 float r=floor(q.x),sw=mod(r,2.)*.47+.63*(wqH(vec2(r,seed))-.5);
 q.y+=sw+(wqN(vec2(r*.41,p.y*.67)+seed)-.5)*.50;
 vec2 tile=floor(q),o=fract(q),edge=min(o,1.-o)*span;
 float j=min(min(edge.x,edge.y),.68*(edge.x+edge.y)+.014*(wqH(tile+seed)-.61));
 float wear=(wqN(p*11.0+seed)-.5)*.019;
 float mask=smoothstep(.009-aa*.34,.022+aa*.32,j+wear);
 float roll=smoothstep(.006,.044+aa*.30,j+wear);
 return vec3(mask,roll,wqH(tile+seed));
}
`;
export function quayStoneMaterial(old){
 const m=old.clone(),native=old.onBeforeCompile,cache=old.customProgramCacheKey();
 m.customProgramCacheKey=()=>key+'/'+cache;
 m.onBeforeCompile=(s,renderer)=>{
  native.call(old,s,renderer);
  s.vertexShader='varying vec3 wildQuay;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n wildQuay=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=glsl+s.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   {
    vec3 q=wildQuay;
    vec2 p=q.xz;
    vec3 side=cross(dFdx(q),dFdy(q));
    float plane=smoothstep(.75,.92,abs(side.y)/max(length(side),1.e-7));
    float canal=-40.04+.17*sin((q.z-24.)*.27)+.10*sin(q.z*.71);
    float x=q.x-canal;
    float w=.6*sin((q.z-23.)*.11)+.15*sin(q.z*.43);
    float low=1.-smoothstep(.12,.23,q.y);
    float lane=plane*low*smoothstep(-.08,-.035,q.y)*
      smoothstep(1.11,1.36,x)*(1.-smoothstep(8.50,9.48,x))*
      smoothstep(21.9,25.2,q.z)*(1.-smoothstep(56.1,59.6,q.z));
    if(lane>0.){
     float size=clamp(max(length(dFdx(p)),length(dFdy(p))),.001,.096);
     float flags=(1.-smoothstep(2.07,2.43,x))+.95*smoothstep(6.00+w,6.42+w,x);
     float trim=smoothstep(2.13,2.27,x)*(1.-smoothstep(2.47,2.68,x));
     vec3 edge=wqFace(vec2(x,q.z),vec2(.59,.88),size,17.);
     vec3 stones=wqFace(vec2(x+w*.09,q.z),vec2(.45,.32),size,44.);
     vec3 course=wqFace(vec2(x,q.z),vec2(.22,.54),size,83.);
     vec3 block=mix(mix(stones,edge,clamp(flags,0.,1.)),course,trim);
     float sheet=wqN(p*.24),wet=(1.-smoothstep(1.24,2.99,x))*(.33+.56*wqN(p*vec2(1.18,.46)));
     float ruts=max(1.-smoothstep(.31,.81,abs(x-(3.40+w*.18))),1.-smoothstep(.25,.73,abs(x-(5.18+w*.12))));
     float grit=(wqN(p*18.)-.5)*(1.-smoothstep(.018,.075,size));
     float fines=(wqN(p*vec2(2.0,.50))*.31+.31)*ruts;
     vec3 stone=mix(vec3(.266,.217,.152),vec3(.379,.326,.246),clamp(flags,0.,1.));
     stone=mix(stone,vec3(.135,.163,.142),wet*.58+trim*.47);
     stone*=.79+.31*sheet+.39*(block.z-.50)+.23*grit;
     vec3 grout=mix(vec3(.131,.110,.082),vec3(.271,.209,.125),fines);
     grout=mix(grout,vec3(.080,.107,.093),wet*.55);
     vec3 colour=mix(grout,stone,block.x)*mix(.89,1.,block.y);
     diffuseColor.rgb=mix(diffuseColor.rgb,colour,lane*.89);
     roughnessFactor=mix(roughnessFactor,clamp(.91-.23*wet-.12*fines+.09*grit,.59,.97),lane*.85);
    }
   }
  `);
 };
 return m;
}
export function paintWatercourtQuayStone(scene,floorY){
 const original=[],materials=new Map(),r=new T.Box3(),samples=[];
 for(let z=23;z<=57;z+=1.25)for(const x of [-38.60,-37.10,-35.60,-33.40,-31.70]){
  const y=floorY(x,z);if(Number.isFinite(y)&&y>=-.08&&y<=.25)samples.push([x,y,z]);
 }
 if(samples.length<123)throw Error('Insufficient signed canal paving');
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||!o.geometry.attributes.position||
   /tree|foliage|rail|glaz|clay pot|reflection|water surface|plant|timber/i.test(o.name)|| /bridge rails|sluice and loading gallery/.test(o.parent?.name??''))return;
  o.geometry.computeBoundingBox();
  if(!r.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).intersectsBox(b))return;
  // Admit the original low walkable terrain and ground dressings, but not
  // shop elevation groups. The shader masks all non-horizontal fragments.
  const label=o.name+' '+o.parent?.name+' '+o.material?.name;
  const eligible=/road|ground|course|court|pav(e|ing)|floor|setts|footw|stonework|limestone|canal|carriage|saddle|worn|apron/i.test(label);
  if(!eligible||r.max.y<-.08||r.max.y>.75)return;
  const adapt=m=>{
   if(!m?.isMeshStandardMaterial||m.transparent||!m.depthWrite||/water|metal|cloth|glass|oak|leaf|vine|iron|glaz/i.test(m.name))return m;
   if(!materials.has(m))materials.set(m,quayStoneMaterial(m));
   return materials.get(m);
  };
  const current=o.material,next=Array.isArray(current)?current.map(adapt):adapt(current);
  if(next===current||Array.isArray(next)&&next.every((v,i)=>v===current[i]))return;
  original.push({o,current,next,g:o.geometry});
 });
 if(original.length<3)throw Error('Expected at least three original quay paving meshes');
 const toggle=on=>{for(const q of original){if(q.o.geometry!==q.g)throw Error('Quay terrain geometry changed');q.o.material=on?q.next:q.current;}};
 toggle(true);
 return {toggle,receipt:{paintedMeshes:original.length,originalFloorProbes:samples.length,materialVariants:materials.size,pavingNames:original.slice(0,16).map(({o})=>o.name),
   groundGeometryChanged:false,addedColliders:0,extent:[21.9,59.6],walkwayPreserved:true}};
}
