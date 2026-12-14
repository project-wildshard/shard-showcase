import * as T from 'three';
const cx=-206,cz=-104;
const V=(...x)=>new T.Vector3(...x),rnd=(i,j)=>{const a=Math.sin(i*74.117+j*133.867+.2)*43189.23;return a-Math.floor(a);};
const noise=`
float jtH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float jtN(vec2 q){vec2 i=floor(q),a=fract(q);a=a*a*(3.-2.*a);return mix(mix(jtH(i),jtH(i+vec2(1.,0.)),a.x),mix(jtH(i+vec2(0.,1.)),jtH(i+1.),a.x),a.y);}
`;
const patch=`
 vec3 eye=-vViewPosition;
 vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,eye),dot(viewMatrix[1].xyz,eye),dot(viewMatrix[2].xyz,eye));
 float a=atan(w.z+104.,w.x+206.);
 vec2 p=vec2(a*15.96,w.y);
 float valley=jtN(vec2(p.x*1.62,p.y*.27)), oxidation=jtN(p*vec2(1.1,.42)),wash=jtN(p*vec2(.28,3.32));
 float rain=jtN(vec2(p.x*.97,p.y*.32))*jtN(vec2(p.x*7.67,p.y*.34));
 float sc=max(length(dFdx(p)),length(dFdy(p))),fine=1.-smoothstep(.014,.108,sc);
 float streak=(.70+.30*rain)*(1.-smoothstep(2.05,16.7,w.y));
 vec3 copper=mix(vec3(.084,.151,.141),vec3(.166,.271,.236),.32+.65*valley);
 vec3 bright=mix(vec3(.105,.179,.169),vec3(.283,.334,.211),.37+.57*oxidation);
 vec3 muddy=mix(vec3(.107,.099,.071),vec3(.188,.132,.074),oxidation);
 vec3 wall=mix(copper,bright,.44+.33*wash);
 wall=mix(wall,muddy,.52*streak*(.60+.40*wash));
 float plate=1.-smoothstep(.008,.031,abs(fract(p.x*.279+floor(p.y*1.03)*.49)-.5));
 float lap=1.-smoothstep(.010,.048,abs(fract(p.y*.733+.12)-.12));
 diffuseColor.rgb=wall*(.86+.14*jtN(p*15.7)*fine+.23*oxidation-.15*plate-.18*lap);
 roughnessFactor=mix(.72,.92,max(streak,.43*oxidation));
 metalnessFactor=mix(metalnessFactor,.31,.77);
`;
export function buildJunctionTankFabric(scene,base){
 base.updateMatrixWorld(true);
 const o=base.getObjectByName('JUNCTION_|_landmark_tank_shell');
 if(!o?.isMesh||!/^JUNCTION tank teal(?: |$)/.test(o.material.name))throw Error('Signed Junction tank shell not found');
 const b=new T.Box3().setFromObject(o,true),ctr=b.getCenter(V());
 if(Math.abs(ctr.x-cx)>.09||Math.abs(ctr.z-cz)>.09||Math.abs(b.max.y-17.7)>.04||Math.abs(b.max.x+190.04)>.08)throw Error('Original Junction tank envelope changed');
 const old=o.material,g=o.geometry,m=old.clone();
 m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/junction-tank-authored-v1';
 m.onBeforeCompile=(s,r)=>{old.onBeforeCompile(s,r);s.fragmentShader=noise+s.fragmentShader.replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>\n{${patch}}`);};
 const root=new T.Group();root.name='Junction reservoir weathered exterior and cut brass rib-work';
 const bar=new T.BoxGeometry(1,1,1),brass=new T.MeshStandardMaterial({color:'#8e7655',metalness:.49,roughness:.78}),
 band=new T.MeshStandardMaterial({color:'#465a50',metalness:.35,roughness:.77});
 const rings=new T.InstancedMesh(bar,band,144),plates=new T.InstancedMesh(bar,brass,48),bolts=new T.InstancedMesh(new T.SphereGeometry(1,7,5),brass,96);
 const mark=new T.Object3D();
 const set=(mesh,i,a,r,y,x,h,z)=>{
  mark.position.set(cx+Math.cos(a)*r,y,cz+Math.sin(a)*r);mark.rotation.set(0,-a,0);mark.scale.set(x,h,z);mark.updateMatrix();mesh.setMatrixAt(i,mark.matrix);
 };
 for(const [j,y] of [5.1,10.3,16.42].entries())for(let i=0;i<48;i++)set(rings,j*48+i,i*2*Math.PI/48,16.03,y,.187,j===2?.19:.111,2.101);
 for(let i=0;i<48;i++){
  const a=(i+.50)*2*Math.PI/48,y=16.42-.49*rnd(i,66);
  set(plates,i,a,16.145,y,.155,.39+.64*rnd(i,32),.23+.11*rnd(i,53));
  set(bolts,2*i,a,16.253,y+.105,.038,.040,.037);
  set(bolts,2*i+1,a,16.253,y-.135,.038,.040,.037);
 }
 for(const q of [rings,plates,bolts]){q.computeBoundingSphere();q.receiveShadow=true;q.castShadow=false;root.add(q);}
 scene.add(root);
 const toggle=on=>{if(o.geometry!==g)throw Error('Original tank wall changed');o.material=on?m:old;root.visible=!!on;};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,originalTankGeometry:true,cuesRetained:true,originalTop:17.7,hoopSegments:144,gussetPlates:48,brassPins:96}};
}
