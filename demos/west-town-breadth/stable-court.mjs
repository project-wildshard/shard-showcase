import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const rng=k=>{const f=Math.sin(k*41.771+.81)*73404.431;return f-Math.floor(f);};
const shader=`
float courtHash(vec2 p){p=fract(p*vec2(.1031,.1117));p+=dot(p,p.yx+19.63);return fract((p.x+p.y)*p.x);}
float courtNoise(vec2 p){
 vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
 return mix(mix(courtHash(i),courtHash(i+vec2(1,0)),u.x),mix(courtHash(i+vec2(0,1)),courtHash(i+vec2(1,1)),u.x),u.y);
}
`;
function material(src,kind){
 const m=src.clone();
 if(kind==='roof')m.color.set('#5a716a');
 if(kind==='wood')m.color.lerp(new T.Color('#715846'),.45);
 if(kind==='stone')m.color.set('#9a8c77');
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 vStableCourt;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vStableCourt=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vStableCourt;\n'+shader+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  {
   vec3 p=vStableCourt;
   vec3 ux=dFdx(p),vx=dFdy(p),n=abs(normalize(cross(ux,vx)));
   float alias=max(length(ux),length(vx));
   vec2 f=vec2(n.x>n.z?p.z:p.x,p.y);
   float weather=.56*courtNoise(f*1.15)+.44*courtNoise(f*4.75);
   ${kind==='stone'?`
   vec2 grid=f/vec2(.69,.26);
   grid.x+=.49*mod(floor(grid.y),2.);
   vec2 seam=min(fract(grid),1.-fract(grid))*vec2(.69,.26);
   float mortar=smoothstep(.011,.036+min(.025,alias*.23),min(seam.x,seam.y));
   float v=courtHash(floor(grid));
   diffuseColor.rgb*=mix(.53,.82+.28*v+.17*weather,mortar);
   `:kind==='roof'?`
   float ridge=abs(fract((p.z+56.02)/1.05)-.5);
   float tone=.82+.17*courtNoise(p.xz*.46)+.13*courtHash(vec2(floor((p.z+56.)/1.05),0.));
   diffuseColor.rgb*=tone*(.91+.15*smoothstep(.40,.49,ridge));
   `:kind==='wood'?`
   float grain=courtNoise(vec2(f.x*48.,f.y*2.5));
   diffuseColor.rgb*=.82+.28*weather+.16*grain*(1.-smoothstep(.02,.061,alias));
   `:`
   float drip=courtNoise(vec2(f.x*4.2,f.y*.40));
   float damp=(1.-smoothstep(1.,3.12,p.y+.51*weather));
   diffuseColor.rgb*=.87+.19*weather-.12*damp+.05*drip;
   `}
   float glow=0.;
   for(int i=0;i<3;i++){
    vec3 c=vec3(-24.7+float(i)*5.7,3.68,-54.9);
    float dist=dot(c-p,c-p);
    glow+=.30*exp(-.26*dist);
   }
   float porch=smoothstep(-55.25,-54.4,p.z)*(1.-smoothstep(-50.43,-49.98,p.z));
   diffuseColor.rgb+=vec3(.31,.142,.044)*glow*porch;
  }`);
 };
 m.customProgramCacheKey=()=> 'w0b-stable-court-v1-'+kind;
 return m;
}
export function dressStableCourt({base,scene,lots,skipRear=false}){
 const lot=lots[6];if(lot?.kind!=='stable')throw Error('Stable source lot missing');
 const refs={stone:[],roof:[],wood:[],wall:[]},memo=new Map();
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material))return;
  const s=o.name.replaceAll('_',' ');
  const type=/^(Stable stone plinth|Stable rear plinth|Arcade stone footing)/i.test(s)?'stone'
    :/^(Solid teal roof slope|Roof standing seam|Roof ridge cap)/i.test(s)?'roof'
    :/^(Arcade oak post|West entry timber jamb|Side framing post|Gable king post|Stall door jamb|Stall lintel|Stall split lower door|Door vertical board|Split door diagonal)/i.test(s)?'wood'
    :/^(Stable lime plaster wall|Stable rear plaster|Arcade rear plaster)/i.test(s)?'wall':null;
  if(!type)return;
  const m=o.material,id=m.id+':'+type;
  if(!memo.has(id))memo.set(id,material(m,type));
  o.material=memo.get(id);refs[type].push(o.name);
 });
 if(refs.wall.length!==5||refs.roof.length!==39||refs.wood.length<20)throw Error('Stable donor meshes not fully matched: '+JSON.stringify(Object.fromEntries(Object.entries(refs).map(([k,v])=>[k,v.length]))));
 const bounds=new T.Box3(),data={wood:[],stone:[],iron:[],amber:[]};
 const ash=new T.Color('#847964'),oak=new T.Color('#665141'),baseShade=new T.Color('#3f382e');
 const add=(group,w,h,d,x,y,z,col,angle=0)=>{
  const q=new T.BoxGeometry(w,h,d);
  const g=q.toNonIndexed();q.dispose();
  g.rotateZ(angle).translate(x,y,z);g.computeBoundingBox();bounds.union(g.boundingBox);
  const a=new Float32Array(g.attributes.position.count*3);
  for(let i=0;i<a.length;i+=3)a.set(col.toArray(),i);
  g.setAttribute('color',new T.BufferAttribute(a,3));data[group].push(g);
 };
 // The long rear plaster face was a completely empty wall at eye
 // height. Use the rear face thickness and stop short of every corner.
 if(!skipRear)for(let j=0;j<3;j++){
  const x=-24.15+j*5.15,y=3.01,z=-38.027;
  add('wood',2.61,1.56,.075,x,y,z,baseShade);
  for(let k=0;k<8;k++)add('wood',2.40,.135,.094,x,y+(k-3.5)*.176,-38.02,oak.clone().multiplyScalar(.84+.28*rng(j*8+k)));
  for(const a of [-1,1])add('wood',.171,1.65,.117,x+a*1.28,y,-38.01,oak);
  add('stone',2.76,.17,.13,x,2.19,-38.01,ash);
 }
 // Separate floor and trim from the structural openings. Amber
 // lanterns hang high in the arcade, not in its ground footprint.
 for(let j=0;j<3;j++){
  const x=-24.7+j*5.7,z=-54.9;
  add('iron',.11,.35,.09,x,4.18,z,new T.Color('#41413a'));
  add('iron',.48,.09,.42,x,4.01,z,new T.Color('#393c36'));
  add('amber',.29,.36,.28,x,3.78,z,new T.Color('#b57634'));
  for(const dx of [-.16,.16])for(const dz of [-.15,.15])add('iron',.045,.42,.045,x+dx,3.80,z+dz,new T.Color('#4c4438'));
  add('iron',.40,.085,.375,x,3.58,z,new T.Color('#4c4438'));
 }
 if(bounds.min.x<lot.x0||bounds.max.x>lot.x1||bounds.min.z<lot.z0||bounds.max.z>lot.z1+.067)throw Error('Stable exterior dressing escaped rear trim allowance');
 const group=new T.Group();group.name='Stable timber vents and arcade lanterns';
 let triangles=0;
 for(const [kind,geos] of Object.entries(data)){
  if(!geos.length)continue;
  const g=mergeGeometries(geos);geos.forEach(v=>v.dispose());
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.83,emissive:kind==='amber'?'#a05920':'#000000',emissiveIntensity:kind==='amber'?1.02:0});
  const mesh=new T.Mesh(g,m);mesh.name='Stable '+kind+' batch';mesh.receiveShadow=true;
  mesh.castShadow=kind!=='amber';triangles+=g.attributes.position.count/3;group.add(mesh);
 }
 scene.add(group);
 return {materialMeshCounts:Object.fromEntries(Object.entries(refs).map(([k,v])=>[k,v.length])),gateGeometryUntouched:true,existingStallLocations:true,bounds:[bounds.min.toArray(),bounds.max.toArray()],visualOnly:true,newMeshes:group.children.length,triangles};
}
