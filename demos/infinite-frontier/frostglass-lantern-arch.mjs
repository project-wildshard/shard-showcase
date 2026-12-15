import * as T from 'three';
import {FROSTGLASS,frostglassSeat,frostglassLocal} from './frostglass-inlet-field.mjs';
import {LANTERN_ARCH} from './frostglass-lantern-arch-field.mjs';
const {s:X,v:Z,half,rise}=LANTERN_ARCH,PI=Math.PI,K=56,L=23;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const band=(k,c)=>{const a=Math.sin(k*58.31+c*29.167)*48107.116;return a-Math.floor(a);};
const smooth=(a,b,s)=>{const z=Math.min(1,Math.max(0,(s-a)/(b-a)));return z*z*(3-2*z);};
export function lanternArchNear(x,z){
 const a=frostglassLocal(x,z);return Math.hypot(a.s-X,a.v-Z)<4450;
}
const centre=t=>V(-114+231*t+10*Math.sin(PI*t)*Math.cos(PI*t),
 6+rise*(Math.sin(PI*t)**.91)*(.93+.108*Math.sin(PI*t+.7)),
 -23+38*t+8*Math.sin(PI*2*t-.27)+5*Math.sin(PI*t));
export function buildFrostglassLanternArch(){
 const src=frostglassSeat(X,Z),root=new T.Group();root.position.set(src.x,0,src.z);root.rotation.y=FROSTGLASS.yaw;
 const P=[],C=[],IDX=[];
 for(let j=0;j<=K;j++){
  const t=j/K,p=centre(t),dir=centre(Math.min(1,t+.008)).sub(centre(Math.max(0,t-.008))).normalize();
  const plane=V(-dir.y,dir.x,0).normalize(),depth=dir.clone().cross(plane).normalize();
  const spring=Math.abs(2*t-1),thick=13.2+15.4*spring**1.97+5.2*Math.sin(4.29*t+.81);
  const wide=14.7+13.1*spring**1.51+3.2*Math.cos(6.23*t);
  for(let i=0;i<L;i++){
   const a=i/L*2*PI,d=.96+.15*Math.sin(3*a+t*7.6)+.062*Math.sin(7*a-j*.52)+.069*(band(j*.82,i)-.5);
   const r=thick*d,w=wide*d,p1=p.clone().addScaledVector(plane,r*Math.cos(a)).addScaledVector(depth,w*Math.sin(a));
   // Rooted ends flatten beneath the water rather than floating on it.
   p1.y-=18*spring**9;
   p1.x+=(band(i+7,j+3)-.5)*1.40;p1.y+=(band(i+17,j+3)-.5)*1.46;
   P.push(...p1.toArray());
   const f=.5+.5*Math.sin(p1.y*.127+p1.x*.049+2.15*Math.sin(p1.x*.047+p1.z*.104));
   const col=new T.Color('#454c49').lerp(new T.Color('#969180'),.35+.46*f+.15*band(j,i+37));
   col.lerp(new T.Color('#b5a184'),.29*smooth(.80,.99,f));
   col.lerp(new T.Color('#354849'),.44*(1-smooth(7.4,16.3,p1.y)));
   C.push(...col.toArray());
  }
 }
 for(let j=0;j<K;j++)for(let i=0;i<L;i++){
  const a=j*L+i,b=j*L+(i+1)%L,c=b+L,d=a+L;
  IDX.push(a,b,c,a,c,d);
 }
 const meshGeo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(IDX);
 meshGeo.computeVertexNormals();meshGeo.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
 m.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 lanternStone;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n lanternStone=position;');
  shader.fragmentShader='varying vec3 lanternStone;\n'+shader.fragmentShader.replace('#include <color_fragment>',[
   '#include <color_fragment>','{vec3 p=lanternStone;',
   'float w=.5+.5*sin(p.y*.43+p.z*.39+p.x*.22+1.8*sin(p.x*.087+p.y*.139));',
   'float dx=max(length(dFdx(p)),length(dFdy(p)));',
   'float splint=.5+.5*sin(3.44*p.x-2.85*p.y)*sin(p.z*3.93+p.x*1.14);',
   'splint=mix(splint,.52,smoothstep(.096,.69,dx));',
   'float damp=1.-smoothstep(7.4,15.4,p.y);',
   'diffuseColor.rgb*=mix(.83+.16*w+.11*splint,.78,damp*.57);}'
  ].join('\n'));
 };
 m.customProgramCacheKey=()=> 'frostglass-lantern-arch-layered-limestone';
 const mesh=new T.Mesh(meshGeo,m);mesh.name='Lantern Arch, Frostglass';mesh.castShadow=true;mesh.receiveShadow=false;root.add(mesh);
 return {root,receipt:{spanMetres:2*half,riseMetres:rise,triangles:IDX.length/3,opening:true},dispose(){meshGeo.dispose();m.dispose();}};
}
