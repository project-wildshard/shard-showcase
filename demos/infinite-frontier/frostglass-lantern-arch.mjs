import * as T from 'three';
import {FROSTGLASS,frostglassSeat,frostglassLocal} from './frostglass-inlet-field.mjs';
import {LANTERN_ARCH} from './frostglass-lantern-arch-field.mjs';
const {s:X,v:Z,half,rise}=LANTERN_ARCH,PI=Math.PI,K=64,L=23;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const band=(k,c)=>{const a=Math.sin(k*58.31+c*29.167)*48107.116;return a-Math.floor(a);};
const smooth=(a,b,s)=>{const z=Math.min(1,Math.max(0,(s-a)/(b-a)));return z*z*(3-2*z);};
export function lanternArchNear(x,z){
 const a=frostglassLocal(x,z);return Math.hypot(a.s-X,a.v-Z)<4450;
}
const centre=t=>V(-114+231*t+10*Math.sin(PI*t)*Math.cos(PI*t),
 6+rise*(Math.sin(PI*t)**.70)*(.93+.101*Math.sin(PI*t+.72))
    +5.4*Math.sin(PI*t)**2*Math.sin(t*8.2-.43),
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
   const a=i/L*2*PI,co=Math.cos(a),si=Math.sin(a);
   const exposed=smooth(.0,.86,co),skirt=smooth(.34,.88,spring);
   const slip=2.3*t+1.58*Math.sin(5.1*t)+.43*Math.sin(19.5*t);
   const bedding=Math.sin(4*a+slip)*.107+Math.cos(6*a-1.8*slip)*.053;
   const rumple=(.91+.14*Math.sin(3*a+t*7.6)+bedding+.045*(band(j*.82,i)-.5));
   // Side faces enter the crown as a tapering stack of oblique sediment
   // wedges, not an inflated tube. The underside preserves the wide opening.
   const split=Math.max(0,Math.sin(27.*t+2.2*Math.sin(a*2)))*Math.sin(PI*t)**.65;
   const lip=exposed*(3.15+4.17*split+2.92*Math.sin(5.1*t+.3))*(1-.85*skirt);
   const r=thick*rumple+lip,w=wide*(rumple+.072*Math.cos(2*a+slip));
   const p1=p.clone().addScaledVector(plane,r*co).addScaledVector(depth,w*si);
   p1.y-=18*spring**9;
   p1.x+=(band(i+7,j+3)-.5)*.63;
   p1.y+=(band(i+17,j+3)-.5)*.68+(1-skirt)*1.42*Math.sin(si*4.21+t*22.4);
   P.push(...p1.toArray());
   const banding=p1.y*.114+p1.x*.063+p1.z*.026+.65*Math.sin(p1.x*.037+p1.z*.045);
   const f=.5+.5*Math.cos(banding);
   const col=new T.Color('#4f514b').lerp(new T.Color('#a29b87'),.27+.45*f+.13*band(j,i+37));
   col.lerp(new T.Color('#bd9f77'),.23*smooth(.69,.91,f));
   col.lerp(new T.Color('#303e42'),.51*(1-smooth(7.5,18.1,p1.y)));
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
   'float fold=p.y*.182+p.z*.062+p.x*.092+.37*sin(p.x*.093+p.y*.13);',
   'float w=.5+.5*cos(fold*1.48);float sh=smoothstep(.71,.94,.5+.5*cos(fold*2.87));',
   'float dx=max(length(dFdx(p)),length(dFdy(p)));',
   'float splint=.5+.5*sin(3.44*p.x-2.85*p.y)*sin(p.z*3.93+p.x*1.14);',
   'splint=mix(splint,.52,smoothstep(.096,.69,dx));',
   'float damp=1.-smoothstep(7.4,15.4,p.y);',
   'diffuseColor.rgb*=mix(.87+.17*w+.085*splint-.17*sh,.77,damp*.53);}'
  ].join('\n'));
 };
 m.customProgramCacheKey=()=> 'frostglass-lantern-arch-oblique-fold-v2';
 const mesh=new T.Mesh(meshGeo,m);mesh.name='Lantern Arch, Frostglass';mesh.castShadow=true;mesh.receiveShadow=false;root.add(mesh);
 return {root,receipt:{spanMetres:2*half,riseMetres:rise,triangles:IDX.length/3,opening:true,obliqueStoneBeds:true},dispose(){meshGeo.dispose();m.dispose();}};
}
