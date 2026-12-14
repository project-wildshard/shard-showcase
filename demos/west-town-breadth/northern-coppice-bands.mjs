import * as T from 'three';
import {northCourseRidgeHeight} from './north-course-sawtooth.mjs';

const C=x=>new T.Color(x),V=(...p)=>new T.Vector3(...p),L=T.MathUtils.lerp,S=T.MathUtils.smoothstep;
function R(i,j){const v=Math.sin((i+.29)*73.91+(j+.63)*144.92)*43758.5453;return v-Math.floor(v);}
function B(x,z){const i=Math.floor(x),j=Math.floor(z),u=S(x-i,0,1),v=S(z-j,0,1);return L(L(R(i,j),R(i+1,j),u),L(R(i,j+1),R(i+1,j+1),u),v);}
const shade=`
float ncbH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float ncbN(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(ncbH(i),ncbH(i+vec2(1.,0.)),a.x),mix(ncbH(i+vec2(0.,1.)),ncbH(i+1.),a.x),a.y);}
`;
const pasture=`
 vec3 w=nSaw;
 float bank=normalize(coppiceN).y;
 float broad=ncbN(w.xz*vec2(.055,.079)),details=ncbN(w.xz*vec2(.29,.51)+2.8);
 float foot=1.-smoothstep(21.,35.,w.y);
 float terrain=smoothstep(.51,.86,bank)*foot;
 float mossPatches=smoothstep(.27,.69,.37*broad+.63*ncbN(w.xz*vec2(.13,.20)-2.1));
 float hatch=ncbN(w.xz*4.1);
 float d=max(length(dFdx(w.xz)),length(dFdy(w.xz)));
 float fibers=ncbN(w.xz*21.)*(1.-smoothstep(.04,.38,d));
 vec3 muted=mix(vec3(.129,.191,.115),vec3(.275,.300,.174),broad*.62+details*.21);
 vec3 clay=mix(vec3(.258,.241,.163),vec3(.345,.312,.201),details*.74+.16*hatch);
 vec3 growth=mix(muted,clay,(1.-mossPatches)*.57)*(.88+.18*hatch+.14*fibers);
 float north=1.-smoothstep(-254.,-245.1,w.z);
 diffuseColor.rgb=mix(diffuseColor.rgb,growth,north*terrain*(.57+.42*mossPatches));
 roughnessFactor=mix(roughnessFactor,.96,north*terrain*.72);
`;
const pal=['#384c38','#4f6547','#687753','#788558','#908954'];
function cover(seed){
 const xyz=[],rgb=[],tri=[];
 for(let i=0;i<28;i++){
  const k=i+seed*123,a=i*2.399963+.54*R(k,5),u=.18+.57*Math.sqrt(R(k,11));
  const tip=V(Math.cos(a)*u,.48+.28*R(k,15)-u*.30,Math.sin(a)*u);
  const start=V(.09*Math.cos(a),.015,.09*Math.sin(a));
  const c=C(pal[(i+seed)%pal.length]).multiplyScalar(.77+.29*R(k,16));
  for(let n=0;n<4;n++){
   const s=.28+n*.174,H=start.clone().lerp(tip,s),l=.155+.16*R(k,n+63);
   const q=a+(n%2===0?-1:1)*(.51+.63*R(k,n+31)),by=.16+.28*R(n,k);
   const dir=V(Math.cos(q),by,Math.sin(q)).normalize(),normal=V(Math.sin(q),0,-Math.cos(q));
   const off=xyz.length/3;
   for(const [j,[dx,dy]] of [[0,0],[.28,-.51],[.58,-.82],[1,0],[.57,.64],[.28,.45],[.50,0]].entries()){
    const p=H.clone().addScaledVector(dir,dx*l).addScaledVector(normal,dy*l*.41);p.y+=j===6?.034:.006*Math.sin(dx*3.14);
    xyz.push(...p.toArray());rgb.push(...c.clone().multiplyScalar(j===6?1.10:.85+.24*R(k,j+98)).toArray());
    if(j<6)tri.push(off+j,off+(j+1)%6,off+6);
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(tri);
 g.computeVertexNormals();g.computeBoundingSphere();return g;
}
export function buildNorthernCoppiceBands(scene,base){
 const root=scene.getObjectByName('North course sawtooth ridge and scree'),rock=root?.getObjectByName('Northern limestone fold extending only beyond native z=-245');
 const native=base.getObjectByName('WIP_precinct_ground');
 if(!rock?.isMesh||!native?.isMesh)throw Error('Expected signed northern ridge and original ground');
 base.updateMatrixWorld(true);scene.updateMatrixWorld(true);
 const bounds=new T.Box3().setFromObject(native,true);
 if(Math.abs(bounds.min.z+245)>.001)throw Error('North boundary changed');
 const old=rock.material,g=rock.geometry;
 const newM=old.clone();newM.name='Northern slope wet turf and copse earth';
 newM.customProgramCacheKey=()=>old.customProgramCacheKey()+'/northern-coppice-bands-r2';
 newM.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const a='#include <beginnormal_vertex>',b='#include <normal_fragment_begin>';
  if(!s.vertexShader.includes(a)||!s.fragmentShader.includes('nSaw')||!s.fragmentShader.includes(b))throw Error('Native procedural ridge shader not recognized');
  s.vertexShader='varying vec3 coppiceN;\n'+s.vertexShader.replace(a,a+'\n coppiceN=objectNormal;');
  s.fragmentShader='varying vec3 coppiceN;\n'+shade+s.fragmentShader.replace(b,'{'+pasture+'}\n'+b);
 };
 const ray=new T.Raycaster(V(0,72,0),V(0,-1,0),0,80),rooted=[],sets=[[],[],[]];
 for(let i=0;i<4600&&rooted.length<377;i++){
  const x=L(-236,-11,R(i,37)),z=L(-307,-249.4,R(i,75));
  const y0=northCourseRidgeHeight(x,z),slope=Math.hypot(northCourseRidgeHeight(x+.52,z)-y0,northCourseRidgeHeight(x,z-.52)-y0)/.52;
  if(y0<.44||y0>30.4||slope>1.16||B(x*.104,z*.121)<.34||R(i,91)>.68||rooted.some(a=>Math.hypot(a[0]-x,a[1]-z)<1.24))continue;
  ray.ray.origin.set(x,72,z);const hit=ray.intersectObject(rock,false)[0]?.point.y;
  if(hit===undefined||hit<.26||hit>30.5)continue;
  rooted.push([x,z]);sets[i%3].push([x,hit-.067,z,.55+1.35*R(i,9)**1.50,R(i,62)*2*Math.PI]);
 }
 if(rooted.length<260)throw Error('Too few stable northern coppice roots: '+rooted.length);
 const clump=new T.Group();clump.name='Coppice and heather in northern ridge catchment';
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
 const o=new T.Object3D();
 let minZ=Infinity,maxZ=-Infinity;
 for(const [k,set] of sets.entries()){
  const T0=cover(k),m=new T.InstancedMesh(T0,mat,set.length);
  for(const [i,[x,y,z,s,a]] of set.entries()){
   minZ=Math.min(minZ,z);maxZ=Math.max(maxZ,z);
   o.position.set(x,y,z);o.scale.set(s,s*.89,s*(.81+.21*R(k,i)));o.rotation.y=a;o.updateMatrix();m.setMatrixAt(i,o.matrix);
  }
  m.computeBoundingSphere();m.computeBoundingBox();clump.add(m);
 }
 scene.add(clump);
 const toggle=on=>{if(rock.geometry!==g)throw Error('Original ridgeline moved during coppice review');rock.material=on?newM:old;clump.visible=!!on;};
 toggle(true);
 return {root:clump,toggle,receipt:{sceneryOnly:true,scenicRidgeUnchanged:true,nativeBoundary:bounds.min.z,rootedClumps:rooted.length,coppiceZ:[+minZ.toFixed(2),+maxZ.toFixed(2)],drawBatches:3,originalTreeMeshesUnchanged:true}};
}
