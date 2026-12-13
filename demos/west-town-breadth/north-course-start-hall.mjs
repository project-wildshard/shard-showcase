import * as T from 'three';
const V=(...a)=>new T.Vector3(...a),C=s=>new T.Color(s);
const rng=(a,b)=>{const t=Math.sin(a*71.71+b*43.39+17)*41219.71;return t-Math.floor(t);};
const options={
 'Cast steel':['#414a46',.78,.20],
 'Blued steel':['#444745',.58,.39],
 'Amber enamel':['#70513a',.83,.06],
 'Golden edge':['#9a8053',.63,.27],
 'Ink':['#323938',.66,.23],
 'Pin heads':['#92896b',.62,.38],
 'Oxide shadow':['#4f4137',.89,.11],
};
const shade=`
 vec3 view0=-vViewPosition;
 vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,view0),dot(viewMatrix[1].xyz,view0),dot(viewMatrix[2].xyz,view0));
 vec2 p=vec2(w.z+w.x*.73,w.y);
 float h=fract(sin(dot(floor(p*vec2(7.4,.87)),vec2(72.736,17.17)))*47363.83);
 float rust=smoothstep(.49,.85,h)*(1.-smoothstep(.4,2.7,w.y));
 float dark=.81+.15*h+.05*sin(w.y*27.0+sin(w.z*31.09)*3.7);
 diffuseColor.rgb*=dark;
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,.78,.58),.39*rust);
 roughnessFactor+=.10*rust;
`;
export function buildNorthCourseStartHall({scene,base}){
 const native=base.getObjectByName('Source_riding_gantry_|_wsc-module-010-riding-start-gantry');
 if(!native)throw Error('Missing signed course gantry');
 base.updateMatrixWorld(true);
 const outer=new T.Box3().setFromObject(native,true);
 if(Math.abs(outer.min.z+155.6)>.012||Math.abs(outer.max.z+140.4)>.012||outer.max.y<6.94||outer.max.y>6.98)
  throw Error('Original north course gantry envelope moved');
 const slots=[];
 native.traverse(o=>{
  if(!o.isMesh)return;
  const old=o.material,style=options[old.name];
  if(!style)return;
  const ma=old.clone();ma.color.lerp(C(style[0]),.88);ma.roughness=style[1];ma.metalness=style[2];
  ma.customProgramCacheKey=()=>old.customProgramCacheKey()+'/course-start-wrought-r4/'+old.name;
  const header=old.name==='Amber enamel'?`float strip=smoothstep(6.21,6.27,w.y)*(1.-smoothstep(6.76,6.81,w.y))*smoothstep(-151.03,-150.90,w.z)*(1.-smoothstep(-145.10,-144.97,w.z));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.690,.618,.449),strip*.985);
   totalEmissiveRadiance+=vec3(.074,.065,.043)*strip;`:old.name==='Ink'?
   'float label=smoothstep(6.15,6.27,w.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.024,.018,.013),label);':'';
  ma.onBeforeCompile=(s,r)=>{old.onBeforeCompile(s,r);s.fragmentShader=s.fragmentShader.replace('#include <metalnessmap_fragment>',`{${shade}${header}}\n#include <metalnessmap_fragment>`);};
  slots.push([o,o.geometry,old,ma]);
 });
 if(slots.length!==7)throw Error('Expected seven original gantry material slots');
 const root=new T.Group();root.name='North course roof, ironwork and timber cabinet of the start hall';
 const generic=new T.BoxGeometry(1,1,1),roofMat=new T.MeshStandardMaterial({color:'#645d50',roughness:.91}),
 edgeMat=new T.MeshStandardMaterial({color:'#74644e',roughness:.88}),
 patina=new T.MeshStandardMaterial({color:'#53635e',roughness:.83,metalness:.21}),
 metal=new T.MeshStandardMaterial({color:'#524e43',roughness:.72,metalness:.33});
 const slats=new T.InstancedMesh(generic,roofMat,96),edge=new T.InstancedMesh(generic,edgeMat,10),
 caps=new T.InstancedMesh(generic,patina,32),rivets=new T.InstancedMesh(new T.CylinderGeometry(.026,.026,.032,8),metal,64);
 const o=new T.Object3D();
 const set=(m,i,x,y,z,a,b,c,rx=0,ry=0,rz=0)=>{
  o.position.set(x,y,z);o.scale.set(a,b,c);o.rotation.set(rx,ry,rz);o.updateMatrix();m.setMatrixAt(i,o.matrix);
 };
 let k=0;
 for(const s of [-1,1])for(let i=0;i<48;i++){
  const z=-156.38+(i+.5)*(16.76/48),dy=.012*(rng(i,s)-.5),tilt=s*.257;
  set(slats,k++,-80.02+.69*s,7.337+dy,z,1.433,.055,.365,0,.012*(rng(i,s+7)-.5),-tilt);
 }
 for(const [j,s] of [-1,1].entries()){
  set(edge,j*4,-80.02+s*1.407,7.147,-148,.084,.108,16.92);
  set(edge,j*4+1,-80.02+s*1.325,7.084,-148,.148,.155,16.88);
  set(edge,j*4+2,-80.02,7.264,-148+s*8.445,2.92,.09,.14);
  set(edge,j*4+3,-80.02,7.405,-148+s*8.439,.38,.09,.19);
 }
 set(edge,8,-80.39,6.978,-148,.238,.056,15.25);
 set(edge,9,-79.65,6.978,-148,.238,.056,15.25);
 for(let i=0;i<32;i++){
  const z=-156.37+(i+.5)*(16.74/32);
  set(caps,i,-80.02,7.527,z,.241,.079,.539,0,0,.021*(rng(i,33)-.5));
  for(const [j,s] of [-1,1].entries())set(rivets,i*2+j,-80.02+s*1.451,7.151,z,1,1,1,0,0,Math.PI/2);
 }
 for(const m of [slats,edge,caps,rivets]){m.computeBoundingSphere();m.castShadow=true;m.receiveShadow=true;root.add(m);}
 scene.add(root);
 const toggle=on=>{root.visible=!!on;for(const [o,g,old,ma] of slots){if(o.geometry!==g)throw Error('Native start hall envelope changed');o.material=on?ma:old;}};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,originalGeometry:true,oldUpperBound:+outer.max.y.toFixed(3),recladSlots:slots.length,roofSlats:k,copperCapPieces:32,timerRetained:true,playOpeningChanged:false}};
}
