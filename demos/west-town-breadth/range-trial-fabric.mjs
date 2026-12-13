import * as T from 'three';
const q=n=>+n.toFixed(3);
const nativeFamily=/^(?:yard_78x54m_-_open_8m_alley_-_Range_Gate_approach|ball_ramp_core_exactly_24m_by_4m_by_6m|static_plate_court_and_open-frame_gate|release_lever_and_pin_approach_static_arts|see-saw_instance_1_original_scene-only_study|ball_1_shared_scene-only_study|pin_01_shared_scene-only_study)(?:_[0-9]+)?$/;
const shade=`
float rtH(vec2 p){vec3 x=fract(p.xyx*vec3(.1031,.1173,.13787));x+=dot(x,x.yxz+19.19);return fract((x.x+x.y)*x.z);}
float rtN(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(rtH(i),rtH(i+vec2(1.,0.)),a.x),mix(rtH(i+vec2(0.,1.)),rtH(i+1.),a.x),a.y);}
`;
const fields=`
 vec3 e=-vViewPosition;
 vec3 r=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
 vec3 pn=abs(normalize(cross(dFdx(r),dFdy(r))));
 vec2 v=pn.y>.53?r.xz:(pn.z>pn.x?r.xy:r.zy);
 float px=max(length(dFdx(v)),length(dFdy(v)));
 float sharp=1.-smoothstep(.017,.105,px);
 float n=rtN(v*.54),m=rtN(v*4.7),f=rtN(v*31.4)*sharp;
`;
const styles={
 floor:`float d=rtN(v*.151),st=rtN(v*vec2(.61,1.84));vec2 k=(v+vec2(.055*rtN(v*.83),.062*rtN(v*.49)))/vec2(1.34,.84);
 k.x+=.5*mod(floor(k.y),2.);vec2 l=fract(k);float line=1.-smoothstep(.015,.050,min(min(l.x,1.-l.x),min(l.y,1.-l.y)));
 vec3 slate=mix(vec3(.178,.159,.121),vec3(.382,.330,.224),.23+.64*rtH(floor(k)));
 diffuseColor.rgb=mix(slate*vec3(.66,.74,.70),slate,.34+.61*d)*(.81+.19*n+.21*st+.15*f);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.137,.130,.107),line*.67);
 roughnessFactor=.88-.18*(1.-d);`,
 sand:`diffuseColor.rgb=mix(vec3(.244,.202,.131),vec3(.413,.357,.237),.28+.56*n)*(.84+.23*m+.11*f);roughnessFactor=.92;`,
 line:`diffuseColor.rgb=mix(vec3(.328,.309,.246),vec3(.595,.541,.401),.22+.59*m)*(.85+.19*n+.20*f);roughnessFactor=.89;`,
 steel:`float wear=smoothstep(.49,.72,rtN(v*vec2(2.2,12.)));diffuseColor.rgb=mix(vec3(.102,.123,.124),vec3(.305,.302,.253),.26+.58*wear)*(.76+.29*n+.12*f);roughnessFactor=.67+.12*m;`,
 wood:'',
 track:`float rails=rtN(v*vec2(.38,8.4));diffuseColor.rgb=mix(vec3(.105,.160,.146),vec3(.288,.346,.267),.27+.37*n+.26*rails)*(.86+.21*f);roughnessFactor=.61+.21*m;`,
 brass:`float pat=rtN(v*2.8);diffuseColor.rgb=mix(vec3(.315,.203,.088),vec3(.576,.417,.166),.15+.65*pat)*(.86+.24*f);roughnessFactor=.65+.18*n;`
};
styles.wood=`float a=rtN(v*vec2(2.,.39)),g=rtN(v*vec2(32.,.67)),k=rtN(v*vec2(.91,.21));float groove=1.-smoothstep(.019,.054,abs(fract(v.x/.295+.062*k)-.5))*(.26+.66*sharp);diffuseColor.rgb=mix(vec3(.156,.093,.051),vec3(.351,.236,.120),.22+.61*a)*(.82+.18*g+.22*k+.12*f)*(.72+.28*groove);roughnessFactor=.89-.09*m;`;
const roles={floor:'floor',sand:'sand',line:'line',teal:'track',cyan:'track',steel:'steel',orange:'wood',darkorange:'wood',cedar:'wood',amber:'brass',lightorange:'brass'};
export function buildRangeTrialFabric({scene,base}){
 const swaps=[],unique=new Map(),b=new T.Box3();base.updateMatrixWorld(true);
 base.traverse(o=>{
  if(!o.isMesh||!nativeFamily.test(o.name))return;
  const old=o.material,slot=old.name.match(/^PHYS ([a-z]+)( |$)/)?.[1],style=roles[slot];
  b.setFromObject(o,true);if(!style||b.min.z<55||b.max.z>234.1||b.max.z<181)return;
  const key=old.uuid+'/'+style;
  if(!unique.has(key)){
   const ma=old.clone();ma.customProgramCacheKey=()=>old.customProgramCacheKey()+'/range-trial-fabric-v1/'+style;
   ma.onBeforeCompile=(s,ren)=>{old.onBeforeCompile(s,ren);s.fragmentShader=shade+s.fragmentShader.replace('#include <metalnessmap_fragment>',`{${fields}vec3 savedRGB=diffuseColor.rgb;float savedRough=roughnessFactor;${styles[style]} float blend=smoothstep(174.,181.,r.z);diffuseColor.rgb=mix(savedRGB,diffuseColor.rgb,blend);roughnessFactor=mix(savedRough,roughnessFactor,blend);}\n#include <metalnessmap_fragment>`);};
   unique.set(key,ma);
  }
  swaps.push({o,g:o.geometry,old,ma:unique.get(key),style});
 });
 if(swaps.length<60||!swaps.some(x=>x.style==='floor'))throw Error('Original physics yard structure changed');
 const root=new T.Group();root.name='Range trial-yard ramp timber and iron strapping';
 const girder=new T.BoxGeometry(1,1,1),beam=new T.MeshStandardMaterial({color:'#655444',roughness:.88});
 const iron=new T.MeshStandardMaterial({color:'#414843',roughness:.72,metalness:.21});
 const head=new T.CylinderGeometry(.055,.051,.048,7,1);
 const stave=new T.InstancedMesh(girder,beam,48),strap=new T.InstancedMesh(girder,iron,48),pins=new T.InstancedMesh(head,iron,96);
 const p=new T.Object3D();
 let i=0;
 for(const z of [193.962,198.038])for(let j=0;j<24;j++){
  const x=-40.6+j*.935,y=(x+42)*.25,len=y-.18;
  p.position.set(x,len*.50+.066,z);p.rotation.set(0,0,0);p.scale.set(.085,len,.073);p.updateMatrix();stave.setMatrixAt(i,p.matrix);
  p.position.y=.43+y*.58;p.scale.set(.177,.125,.079);p.updateMatrix();strap.setMatrixAt(i,p.matrix);
  for(let k=0;k<2;k++){p.position.set(x,k?y-.16:.182,z+(z>196?.045:-.045));p.rotation.set(Math.PI/2,0,0);p.scale.set(1,1,1);p.updateMatrix();pins.setMatrixAt(i*2+k,p.matrix);}
  i++;
 }
 for(const m of [stave,strap,pins]){m.computeBoundingSphere();m.castShadow=true;m.receiveShadow=true;root.add(m);}
 scene.add(root);
 const toggle=on=>{root.visible=!!on;for(const s of swaps){if(s.o.geometry!==s.g)throw Error('Yard geometry is not native');s.o.material=on?s.ma:s.old;}};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,originalGeometry:true,nativeMeshCount:swaps.length,materialKinds:[...new Set(swaps.map(s=>s.style))].sort(),rampReinforcements:i,physicalRamp:[24,4,6].map(q)}};
}
