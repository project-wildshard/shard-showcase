import * as T from 'three';
const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x);
const r=(i,j)=>{const n=Math.sin(i*48.11+j*93.219+5.13)*43747.13;return n-Math.floor(n);};
const grain=`
float jbH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float jbN(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(jbH(i),jbH(i+vec2(1.,0.)),a.x),mix(jbH(i+vec2(0.,1.)),jbH(i+1.),a.x),a.y);}
`;
const finish=`
 vec3 e=-vViewPosition;
 vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
 vec2 p=w.xz;float d=max(length(dFdx(p)),length(dFdy(p))),fine=1.-smoothstep(.015,.11,d);
 float line=jbN(vec2(p.x*24.6,p.y*.86)),wide=jbN(vec2(p.x*2.51,p.y*.67));
 float healed=jbN(p*vec2(8.7,1.3));
 float charcoal=.74+.25*line+.16*healed*fine;
 float dryness=smoothstep(.48,.71,wide);
 vec3 aged=mix(vec3(.171,.107,.060),vec3(.346,.254,.155),.22+.59*line);
 vec3 polished=mix(vec3(.231,.151,.084),vec3(.391,.308,.198),.19+.61*wide);
 diffuseColor.rgb=mix(aged,polished,dryness*.64)*charcoal;
 roughnessFactor=.87-.16*dryness;
`;
export function buildJunctionBridgeTrusses(scene,base){
 base.updateMatrixWorld(true);
 const slots=[];let ropes=0;
 base.traverse(o=>{
  if(!o.isMesh||!o.name.startsWith('JUNCTION_|_'))return;
  const old=o.material,name=old.name.split(' · ')[0];
  if(name==='JUNCTION hemp'){ropes++;return;}
  if(!o.name.startsWith('JUNCTION_|_individual_cedar_plank'))return;
  if(name!=='JUNCTION cedar'&&name!=='JUNCTION cedar amber')throw Error('Original Junction bridge cedar slot changed');
  slots.push([o,o.geometry,old]);
 });
 if(slots.length!==54||ropes!==144)throw Error('Original Junction cedar/rope scope changed '+JSON.stringify([slots.length,ropes]));
 const materials=new Map();
 for(const row of slots){
  const old=row[2];
  if(!materials.has(old)){
   const m=old.clone();m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/bridge-cedar-grain/'+old.name;
   m.onBeforeCompile=(s,r)=>{old.onBeforeCompile(s,r);s.fragmentShader=grain+s.fragmentShader.replace('#include <metalnessmap_fragment>',`{${finish}}\n#include <metalnessmap_fragment>`);};
   materials.set(old,m);
  }
  row.push(materials.get(old));
 }
 const root=new T.Group();root.name='Junction bridge suspended timber trusses below original crossing';
 const dark=new T.MeshStandardMaterial({color:'#695640',roughness:.93}),iron=new T.MeshStandardMaterial({color:'#59584a',roughness:.81,metalness:.28});
 const light=new T.MeshStandardMaterial({color:'#c68b43',emissive:'#cf7023',emissiveIntensity:.43,roughness:.44});
 let members=0,lights=0;
 function beam(a,b,w,d,m){
  const o=new T.Mesh(new T.BoxGeometry(w,a.distanceTo(b),d),m);o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());
  o.receiveShadow=true;root.add(o);members++;
 }
 const left=-189.43,right=-169.02,run=right-left;
 for(const z of [-104.47,-102.49]){
  beam(V(left,17.36,z),V(right,17.36,z),.2,.22,dark);
  for(let i=0;i<10;i++){
   const xa=left+i*run/10,xb=left+(i+1)*run/10;
   const sag=(i=>17.02-2.44*Math.sin(Math.PI*i/10));
   const a=V(xa,sag(i),z),b=V(xb,sag(i+1),z);
   beam(a,b,.20,.22,dark);
   beam(V(xa,17.37,z),b,.126,.12,dark);
   if(i&&i<9)beam(a,V(xa,17.37,z),.111,.105,iron);
  }
 }
 for(let i=1;i<=8;i++){
  const x=left+i*run/10,y=17.02-2.44*Math.sin(Math.PI*i/10);
  beam(V(x,y,-104.48),V(x,y,-102.47),.119,.125,iron);
  if(i!==2&&i!==5&&i!==8)continue;
  for(const z of [-104.58,-102.37]){
   beam(V(x,17.37,z),V(x,16.91,z),.039,.043,iron);
   const lamp=new T.Mesh(new T.BoxGeometry(.23,.28,.26),light);lamp.position.set(x,16.71,z);root.add(lamp);lights++;
   for(const dx of [-.132,.132])for(const dz of [-.153,.153])beam(V(x+dx,16.52,z+dz),V(x+dx,16.93,z+dz),.025,.027,iron);
   beam(V(x-.14,16.5,z),V(x+.14,16.5,z),.036,.29,iron);
  }
 }
 scene.add(root);
 const toggle=on=>{root.visible=!!on;for(const [o,g,old,m] of slots){if(o.geometry!==g)throw Error('Native plank geometry changed');o.material=on?m:old;}};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,nativePlankGeometryUnchanged:true,nativeRopesRetained:ropes,shadePlanks:slots.length,addedMembers:members,lanterns:lights,span:+run.toFixed(2)}};
}
