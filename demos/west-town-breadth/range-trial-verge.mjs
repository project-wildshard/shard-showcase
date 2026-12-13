import * as T from 'three';
const R=(i,j=0)=>{const n=Math.sin(i*51.99+j*137.1+19.1)*43379.431;return n-Math.floor(n);};
const C=x=>new T.Color(x),V=(...x)=>new T.Vector3(...x);
const glsl=`
float tvH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float tvN(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(tvH(i),tvH(i+vec2(1.,0.)),a.x),mix(tvH(i+vec2(0.,1.)),tvH(i+1.),a.x),a.y);}
`;
const terrain=`
 vec3 e=-vViewPosition;
 vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
 vec2 p=w.xz;
 float mixArea=smoothstep(154.,181.,p.y)*smoothstep(-132.,-105.,p.x);
 float rough=tvN(p*.76),n=tvN(p*.055),bands=tvN(p*vec2(.38,.17));
 float sc=max(length(dFdx(p)),length(dFdy(p)));
 float grit=tvN(p*24.69)*(1.-smoothstep(.018,.085,sc));
 float ditch=(1.-smoothstep(.13,2.45,abs(p.x+10.0+sin(p.y*.069))))*smoothstep(179.,190.,p.y)*(1.-smoothstep(229.,241.,p.y));
 float back=(1.-smoothstep(.2,3.3,abs(p.y-238.25+.79*cos(p.x*.093))))*smoothstep(-107.,-97.,p.x)*(1.-smoothstep(-19.,-9.,p.x));
 float damp=max(.81*ditch,.48*back)*(.62+.37*rough);
 vec3 a=mix(vec3(.176,.218,.104),vec3(.356,.338,.182),.26+.63*n);
 vec3 b=mix(vec3(.211,.238,.118),vec3(.288,.276,.161),.25+.64*bands);
 vec3 soil=mix(a,b,.43+.31*rough)*(.82+.15*bands+.23*rough+.15*grit);
 soil=mix(soil,soil*vec3(.61,.73,.61),damp*.77);
 diffuseColor.rgb=mix(diffuseColor.rgb,soil,mixArea*.95);
 roughnessFactor=mix(roughnessFactor,.95-.17*damp,mixArea);
`;
const configs=[
 {a:[-10.1,187.5],b:[-8.9,230.6],n:82,kind:'east'},
 {a:[-95.8,239.2],b:[-18.4,239.7],n:122,kind:'south'},
];
export function buildRangeTrialVerge({scene,base,support}){
 const land=base.getObjectByName('HOVER_|_ground_extension_y_-128_to_-248');
 if(!land?.isMesh||!/^meadow( |$)/.test(land.material.name))throw Error('Signed outer-yard grass slab changed');
 const old=land.material,geo=land.geometry,mat=old.clone();
 mat.customProgramCacheKey=()=>old.customProgramCacheKey()+'/range-trial-verge';
 mat.onBeforeCompile=(s,r)=>{old.onBeforeCompile(s,r);s.fragmentShader=glsl+s.fragmentShader.replace('#include <metalnessmap_fragment>',`{ ${terrain} }\n#include <metalnessmap_fragment>`);};
 const d=new T.Group();d.name='Range trial yard dry-laid edge ditches and seeded alder sedge';
 const t0=new T.IcosahedronGeometry(1,1);
 const t1=new T.CylinderGeometry(.013,.035,1,4);
 const stones=[],blades=[];
 for(const [k,{a,b,n}] of configs.entries()){
  const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz);
  for(let j=0;j<n;j++){
   const u=(j+.2+.50*R(j,k))/n,sw=Math.sin(7.0*u+k)*.71;
   for(let lobe=0;lobe<2;lobe++){
    const off=sw+(lobe?1:-1)*(.26+.22*R(j,lobe+k)),x=a[0]+dx*u-dz/l*off,z=a[1]+dz*u+dx/l*off;
    if(!support(x,z))continue;
    const h=.061+.105*R(j,112+lobe+k);
    stones.push({x,z,h,f:R(j,131+lobe),wet:R(j,811+k)>0.58});
    if(R(j+7,47+k+lobe)>.59)for(let b=0;b<=3;b++){
     const h=.17+.33*R(j+b,168+k);
     blades.push({x:x+.22*(R(j,b+81)-.5),z:z+.26*(R(j,b+90)-.5),h,n:j+17*b});
    }
   }
  }
 }
 if(stones.length<360||blades.length<480)throw Error('Yard drainage support is not the signed meadow');
 const turf=new T.MeshStandardMaterial({roughness:.95,vertexColors:false}),rock=new T.MeshStandardMaterial({roughness:.91,vertexColors:false});
 const sedges=new T.InstancedMesh(t1,turf,blades.length),kerb=new T.InstancedMesh(t0,rock,stones.length),o=new T.Object3D();
 for(const [i,p] of stones.entries()){
  o.position.set(p.x,p.h*.24-.029,p.z);o.scale.set(.15+p.f*.23,p.h,.17+.14*R(i,57));o.rotation.set(.11*R(i,8),6.283*p.f,.13*R(i,2));o.updateMatrix();
  kerb.setMatrixAt(i,o.matrix);kerb.setColorAt(i,C(p.wet?'#6e7461':'#8e866e').lerp(C('#aa9b7b'),.30*p.f));
 }
 for(const [i,p] of blades.entries()){
  const a=6.283*R(p.n,41);o.position.set(p.x,p.h*.47-.017,p.z);o.scale.set(1,p.h,1);o.rotation.set(.49*Math.cos(a),0,.38*Math.sin(a));o.updateMatrix();
  sedges.setMatrixAt(i,o.matrix);sedges.setColorAt(i,C('#4d6245').lerp(C('#898656'),R(i,1)));
 }
 for(const mesh of [kerb,sedges]){mesh.computeBoundingSphere();mesh.receiveShadow=true;d.add(mesh);}
 scene.add(d);
 const toggle=on=>{if(land.geometry!==geo)throw Error('Native meadow shape changed');land.material=on?mat:old;d.visible=!!on;};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,underlyingMeshUnchanged:true,stoneCount:stones.length,reedCount:blades.length,nominalLength:+configs.reduce((p,{a,b})=>p+Math.hypot(a[0]-b[0],a[1]-b[1]),0).toFixed(1)}};
}
