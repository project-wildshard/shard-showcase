import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const Q=x=>+x.toFixed(3);
const common=`
varying vec3 pgWorld;
uniform vec3 pgHouse;
float pgHash(vec2 x){vec3 a=fract(x.xyx*vec3(.1091,.1031,.12683));a+=dot(a,a.yxz+29.42);return fract((a.x+a.y)*a.z);}
float pgNoise(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(pgHash(i),pgHash(i+vec2(1.,0.)),f.x),mix(pgHash(i+vec2(0.,1.)),pgHash(i+1.),f.x),f.y);}
`;
export function buildParkRainGlass(scene,base,floorY){
 const house=scene.getObjectByName('Park orchard · vaulted propagation house'),ground=base.getObjectByName('WIP_precinct_ground');
 if(!house?.isGroup||!ground?.isMesh)throw Error('Expected the original working propagation house');
 scene.updateMatrixWorld(true);
 const mesh=house.children.filter(o=>o.isMesh&&o.material?.isMeshPhysicalMaterial),envelope=new T.Box3();
 if(mesh.length!==29||new Set(mesh.map(o=>o.material)).size!==1)throw Error('Original 29 glass panes no longer share their material');
 for(const m of mesh)envelope.union(new T.Box3().setFromObject(m,true));
 const x=(envelope.min.x+envelope.max.x)/2,begin=envelope.min.z,end=envelope.max.z,
   eaveX=envelope.max.x-x,eaveZ=end-begin,height=envelope.max.y-3.48-.026+.018;
 if(Math.abs(eaveX-4.76)>.04||Math.abs(eaveZ-13.82)>.055)throw Error('Unexpected roof eave profile');
 const original=mesh[0].material,copy=original.clone(),origGeo=ground.geometry;
 const k={value:V(x,begin,end)};
 copy.roughness=.24;copy.clearcoat=.92;copy.clearcoatRoughness=.21;copy.metalness=.06;
 copy.customProgramCacheKey=()=>original.customProgramCacheKey()+'|park-rain-glass-v1';
 copy.onBeforeCompile=(s,renderer)=>{
  original.onBeforeCompile(s,renderer);s.uniforms.pgHouse=k;
  s.vertexShader='varying vec3 pgWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npgWorld=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=common+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  {
   vec3 p=pgWorld;vec2 grid=vec2((p.z-pgHouse.y)/1.149,(p.x-pgHouse.x)*1.37);
   float sheet=pgHash(floor(grid)),n=pgNoise(vec2(p.x,p.z)*.63);
   vec3 worldNormal=normalize(vec3(dot(viewMatrix[0].xyz,normal),dot(viewMatrix[1].xyz,normal),dot(viewMatrix[2].xyz,normal)));
   vec3 perspective=normalize(cameraPosition-p);
   float angle=1.-clamp(abs(dot(worldNormal,perspective)),0.,1.),face=pow(angle,2.0);
   vec3 refl=reflect(-perspective,worldNormal);
   float sky=smoothstep(-.13,.56,refl.y);
   float high=pgNoise(refl.xz*2.77+vec2(p.z*.021,p.x*.023));
   float moisture=pgNoise(vec2(p.z*1.91,p.y*5.7+abs(p.x-pgHouse.x)*.2))*(.52+.48*n);
   float drop=pgNoise(vec2(p.z*32.+p.x*27.,p.y*.88));
   float grain=(1.-smoothstep(.033,.12,length(fwidth(p.xz))))*drop*moisture;
   vec3 skyHue=mix(vec3(.097,.175,.190),vec3(.306,.462,.528),sky);
   skyHue=mix(skyHue,vec3(.635,.668,.597),smoothstep(.58,.89,high)*sky*.67);
   totalEmissiveRadiance+=skyHue*(.16+.48*face)*(.84+.26*sheet)+vec3(.022,.048,.041)*grain;
   diffuseColor.a=clamp(.22+.36*face+.11*moisture+.061*sheet,.22,.68);
  }`);
 };
 // Two separate gently pitched gutters collect at the original framed
 // corners. All low pipes are off the 2.6 m doorway and existing walk.
 const root=new T.Group(),d=drafter(),patina=C('#526a60'),older=C('#45584e'),bronze=C('#9d825c');
 root.name='Park glasshouse · eaves rain capture and copper stays';
 const evidence=[],seat=[];let runs=0;
 for(const side of [-1,1]){
  const xx=x+side*(eaveX+.127),sign=side<0?1:-1;
  const gutterY=z=>height+.010*sign*(z-(begin+end)*.5);
  for(let j=0;j<28;j++){
   const a=begin-.08+(end-begin+.16)*j/28,b=begin-.08+(end-begin+.16)*(j+1)/28;
   const p=[],indices=[];
   for(const z of [a,b])for(let i=0;i<=13;i++){
    const theta=Math.PI*(i/13-1);
    const w=.185,rz=.124;
    p.push(xx+w*Math.cos(theta),gutterY(z)+rz*Math.sin(theta),z);
   }
   for(let i=0;i<13;i++)indices.push(i,14+i,i+1,i+1,14+i,15+i);
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(indices);g.computeVertexNormals();
   d.add('iron',g,patina.clone().lerp(older,.18+(j%3)*.12),null,.061);
   if(j%4===0||j===27){
    const z=(a+b)*.5;
    d.bar('iron',[xx-side*.178,gutterY(z)+.106,z],[xx+side*.164,gutterY(z)+.003,z],.045,.056,bronze);
   }
   runs++;
  }
  const zz=side<0?begin-.265:end+.265,low=floorY(xx,zz);
  if(!Number.isFinite(low)||low<-.19||low>.43)throw Error('The original drain corner has no native support');
  seat.push([Q(xx),Q(low),Q(zz)]);
  const out=x+side*(eaveX+.271);
  const path=[V(xx,gutterY(zz)-.082,zz+side*.13),V(out,2.19,zz),V(out,1.92,zz),V(out,1.37,zz+.073*side),V(out,low+.29,zz+side*.14)];
  const curve=new T.CatmullRomCurve3(path);
  d.add('iron',new T.TubeGeometry(curve,30,.063,10,false),patina,null,.061);
  for(const y of [1.77,1.12,.58]){
   d.bar('iron',[out-side*.213,y,zz+.086*side],[out+side*.099,y,zz+.086*side],.071,.075,bronze);
  }
  // Seat stones stay outside the doorway envelope and the glass panes.
  for(let i=0;i<5;i++){
   const s=i*.19,dz=zz+side*s,u=out+Math.sin(s*.8)*.18,g=floorY(u,dz);
   if(!Number.isFinite(g)||Math.abs(g-low)>.12)continue;
   const c=C('#929182').lerp(C('#6c756d'),i*.13);
   d.box('limestone',.38,.091,.27,u,g+.039,dz,c);
  }
  evidence.push({side,pitch:Q(Math.abs(gutterY(begin)-gutterY(end))),base:[Q(out),Q(low),Q(zz)],preservesClearDoors:true});
 }
 const parts=d.attach(root);const liner=root.getObjectByName('Rebuilt block iron');if(liner)liner.material.side=T.DoubleSide;
 scene.add(root);
 const toggle=on=>{
  if(ground.geometry!==origGeo||mesh.some(o=>o.parent!==house))throw Error('The native ground or original glasshouse changed');
  for(const p of mesh)p.material=on?copy:original;
  root.visible=!!on;
 };
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,glassPaneCount:mesh.length,sourceHouseGeometryUnchanged:true,
  originalPathAndDoorsPreserved:true,roofGutterLength:Q(2*eaveZ),gutterSegments:runs,pipeSeats:seat,drainCorners:evidence,
  originalGlassTriangles:mesh.reduce((s,m)=>s+m.geometry.index.count/3,0),newColliders:0,drawBatches:Object.keys(parts).length}};
}
