import * as T from 'three';

const names=['Stable_to_paddock_approach','Paddock_central_route','CLIMB_|_southern_ground_extension_y_-60_to_-128'];
const str=`
varying vec3 spaWorld;
float spaHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float spaNoise(vec2 p){
 vec2 b=floor(p),s=fract(p);s=s*s*(3.-2.*s);
 return mix(mix(spaHash(b),spaHash(b+vec2(1.,0.)),s.x),
 mix(spaHash(b+vec2(0.,1.)),spaHash(b+vec2(1.,1.)),s.x),s.y);
}
`;
const blend=`
 vec2 p=spaWorld.xz;
 float slow=spaNoise(p*vec2(.43,.22)), variation=spaNoise(p*vec2(.22,.15)+3.3);
 float grit=spaNoise(p*vec2(16.,22.)), grains=spaNoise(p*41.);
 // Gate metres taper into the later, offset central route; no new geometry
 // sits on the track. Tone continues across all three source surfaces.
 float c=mix(-36.,-38.,smoothstep(71.,82.,-p.y));
 float crossTrack=p.x-c+.25*sin(p.y*.42)+.72*(slow-.5);
 float edge=abs(crossTrack);
 float scope=smoothstep(61.5,67.,-p.y)*(1.-smoothstep(108.,124.,-p.y))*(1.-smoothstep(13.5,22.,edge));
 float track=1.-smoothstep(3.40,4.73,edge);
 float ruts=1.-smoothstep(.14,.63,abs(edge-1.45-.27*(variation-.5)));
 float verge=1.-smoothstep(.46,1.15,abs(edge-5.4-.89*(variation-.5)));
 float damp=spaNoise(p*vec2(.74,.32)+4.7)*.60+slow*.40;
 float substrate=.48*slow+.39*grit+.13*grains;
 vec3 turf=mix(vec3(.069,.101,.045),vec3(.206,.230,.107),.61*damp+.39*grit);
 vec3 soaked=mix(vec3(.088,.063,.043),vec3(.194,.150,.105),substrate);
 vec3 dry=mix(vec3(.231,.167,.102),vec3(.342,.265,.159),substrate);
 vec3 hoof=mix(dry,soaked,clamp(.06+.61*ruts+.45*smoothstep(.51,.74,damp),0.,.95));
 vec3 edgeMud=mix(turf,soaked,verge*.82);
 float windrow=1.-smoothstep(.29,.61,abs(edge-6.7-.83*(variation-.5)));
 edgeMud=mix(edgeMud,turf*1.26,windrow*.46);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(edgeMud,hoof,track),scope*.98);
`;
const rand=(a,b)=>{const v=Math.sin(a*113.713+b*43.718)*33157.191;return v-Math.floor(v);};
const col=['#465340','#606346','#766846','#53664c','#819063'].map(x=>new T.Color(x));
function meadow(scene,floorY){
 const coords=[],colors=[],root=new T.Group();root.name='Stable approach · spring pasture shoulders';
 let patches=0,blades=0,margin=Infinity;
 for(const side of [-1,1])for(let i=0;i<38;i++){
  const z=-65.2-i*.98+rand(i,side)*.68;
  const ctr=T.MathUtils.lerp(-36,-38,T.MathUtils.smoothstep(-z,71,82));
  const baseX=ctr+side*(7.4+6.1*rand(i+21,side));
  const y=floorY(baseX,z);if(y===null||y>.13||y<-.23)continue;
  patches++;
  const wet=rand(i+53,side),size=.26+.25*wet;
  for(let j=0;j<29;j++){
   const key=side*3001+i*211+j,k=rand(key,19),a=6.283185*rand(key,3),r=Math.sqrt(rand(key,13))*(.72+wet*.67);
   const x=baseX+Math.cos(a)*r,z1=z+Math.sin(a)*r,gy=floorY(x,z1);
   if(gy===null||Math.abs(gy-y)>.10||Math.abs(x-ctr)<6.9||Math.abs(z1+72)<.4)continue;
   const h=size*(.32+.79*k)*(1.-r*.28),bendX=h*(.29-.46*rand(key,76)),bendZ=h*(.29+.32*rand(key,31));
   const phi=6.283185*rand(key,99),w=(.018+rand(key,67)*.018)*(1.+.65*wet),ix=w*Math.cos(phi),iz=w*Math.sin(phi);
   const stem=[x,gy-.018,z1],l=[x+ix+bendX*.48,gy+h*.57,z1+iz+bendZ*.48];
   const r1=[x-ix+bendX*.48,gy+h*.57,z1-iz+bendZ*.48],tip=[x+bendX,gy+h,z1+bendZ];
   const c=col[Math.floor(5*rand(key,93))].clone().multiplyScalar(.75+.29*k);
   for(const [p,s] of [[stem,.73],[l,.91],[r1,.95],[l,.91],[tip,1.2],[r1,.95]]){
    coords.push(...p);colors.push(c.r*s,c.g*s,c.b*s);
   }
   blades++;margin=Math.min(margin,Math.min(...[stem,l,r1,tip].map(p=>Math.abs(p[0]-ctr))));
  }
 }
 if(patches<30||margin<6.65)throw Error('Paddock shoulders lack supported roadside clearance');
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(coords,3))
  .setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.computeVertexNormals();g.computeBoundingBox();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.98}));
 m.name='Ground-seated bent sedges in irregular wet patches';m.receiveShadow=true;root.add(m);scene.add(root);
 return {patches,blades,margin,triangles:g.attributes.position.count/3};
}
export function renewStablePaddock({scene,base,floorY}){
 const donor=new Map();
 base.traverse(o=>{
  if(!o.isMesh||!names.includes(o.name))return;
  if(donor.has(o.name))throw Error('Duplicate Stable paddock surface '+o.name);
  donor.set(o.name,o);
 });
 if(donor.size!==3)throw Error('Stable paddock surface signature changed');
 const report=[];
 for(const name of names){
  const o=donor.get(name),prev=o.material,m=prev.clone();
  m.name=prev.name+' · Stable paddock turf and hoof track';
  m.customProgramCacheKey=()=>prev.customProgramCacheKey()+'|stable-paddock-ground-v1';
  m.onBeforeCompile=(shader,renderer)=>{
   prev.onBeforeCompile.call(prev,shader,renderer);
   shader.vertexShader='varying vec3 spaWorld;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',
    '#include <worldpos_vertex>\n spaWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
   shader.fragmentShader=str+shader.fragmentShader.replace('#include <alphamap_fragment>',
    '{'+blend+'}\n#include <alphamap_fragment>');
  };
  o.material=m;report.push({name,positions:o.geometry.attributes.position.count});
 }
 const shoulder=meadow(scene,floorY);
 return {sourceSurfaces:report,shoulder,originalFloorAndCollisionUnchanged:true,sourceFencesAndGateUnchanged:true};
}
