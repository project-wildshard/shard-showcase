import * as T from 'three';
import {CLOUDFALL,cloudRootBed,cloudRootSeat} from './cloudroot-vale.mjs';
import {groundAtWalk,hash} from './world.mjs';
const S=CLOUDFALL.s,O=cloudRootSeat(S,cloudRootBed(S));
const rnd=(a,b)=>hash(a,b,884218);
const plate=['#343f3c','#46554f','#58635a','#37443f','#657164','#515d54'].map(x=>new T.Color(x));
const beds=new T.Color('#707b66'),wet=new T.Color('#293e39');
export const cloudFallstoneNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<1250;
function ground(s,d){
 const p=cloudRootSeat(s,cloudRootBed(s)+d);return {...p,y:groundAtWalk(p.x,p.z)};
}
// Each bank is joined to actual terrain along its toe and back. The break
// is continuous; shared vertices and an undulating strike avoid stack seams.
export function buildCloudFallstone(){
 const root=new T.Group();root.name='Stonebrook · riven fallstone and spray';root.position.set(O.x,0,O.z);
 const P=[],C=[],I=[];let ledges=0,facets=0;
 const scale=.013;
 for(const [layer,s] of [S-4,S+42].entries()){
  for(const side of [-1,1]){
   const n=40,m=12,k=P.length/3;
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const t=i/n,u=j/m,r=i+71*layer+(side>0?157:0);
    const d=(19.2+t*(side>0?105:88)+2.81*Math.sin(t*19.2)+1.41*Math.sin(t*41.7))*side;
    const curvature=d*.123+4.4*Math.sin(i*.31+layer*.7)+2.2*Math.sin(i*1.7);
    const shelf=Math.sin(Math.PI*t)**.54,cut=(1-u)*(rnd(r,57)-.5)*4.1;
    const forward=s+curvature-14.8+u*(34+5*Math.sin(t*9.7))+cut*Math.sin(Math.PI*u);
    const p=ground(forward,d),lip=2.7+.8*Math.sin(t*24.7)+.55*rnd(r,j);
    const broken=lip*shelf*Math.sin(Math.PI*u)**.73+.64*Math.sin(j*.89+i*.37)*shelf*Math.sin(Math.PI*u);
    const buried=j===0||j===m||i===n?-.21:0;
    P.push(p.x-O.x,p.y+broken+buried,p.z-O.z);
    const stratum=Math.sin(p.y*.23+d*scale+2.13*Math.sin(i*.16))*.5+.5;
    const ink=plate[(j+(i>>3)+layer)%plate.length].clone().lerp(beds,.3*stratum).lerp(wet,(1-t)*.53).multiplyScalar(.83+.30*rnd(r,j+27));
    C.push(...ink.toArray());
    if(i&&j){const v=k+j*(n+1)+i;I.push(v-n-2,v-1,v,v-n-2,v,v-n-1);facets+=2;}
   }
   ledges++;
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 foldedRock;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfoldedRock=position;');
  s.fragmentShader='varying vec3 foldedRock;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec3 p=foldedRock;
    float q=.5+.5*sin(p.y*3.48-p.x*.64+p.z*.38+1.48*sin(p.z*.92+p.x*.43));
    float f=.5+.5*sin(p.y*9.67+p.x*1.84-p.z*.51+1.65*sin(p.x*1.9+p.z*1.64));
    float alias=1.-smoothstep(.27,1.09,length(fwidth(p))*.98);
    diffuseColor.rgb *= .84+.24*q+(f-.5)*.16*alias;
  `);
 };
 const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;mesh.castShadow=true;root.add(mesh);
 const cloudGeometry=new T.PlaneGeometry(1,1),uniforms={clock:{value:0}};
 const aerosol=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`varying vec2 puffs; varying float di;void main(){puffs=uv;vec3 center=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;di=sin(center.x*.23+center.z*.6);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 puffs; varying float di;uniform float clock;void main(){
   vec2 p=(2.*puffs-1.);float g=dot(p,p);
   float curl=.81+.19*sin(p.x*9.+p.y*7.5+clock*.83+di);
   float alpha=.095*pow(max(0.,1.-g),2.44)*curl;
   gl_FragColor=vec4(.78,.87,.825,alpha);
  }`});
 const specks=24,cloud=new T.InstancedMesh(cloudGeometry,aerosol,specks);cloud.frustumCulled=false;cloud.visible=false;cloud.renderOrder=3;root.add(cloud);
 const d=new T.Object3D();let clock=0;
 function tick(t,camera,x=O.x,z=O.z){
  clock=t;uniforms.clock.value=t;cloud.visible=Math.hypot(x-O.x,z-O.z)<625;
  if(!cloud.visible)return;
  for(let i=0;i<specks;i++){
   const j=i%12,n=(j*.081+t*.159+rnd(i,12))%1,at=S+(i<12?-17:28)-9.7*n;
   const along=17*(rnd(i,28)-.5)+8*n,p=ground(at,along);
   d.position.set(p.x-O.x,p.y+.53+6.8*n,p.z-O.z);
   d.quaternion.copy(camera.quaternion);d.scale.set(3.2+7.4*n,2.1+5.9*n,1);d.updateMatrix();cloud.setMatrixAt(i,d.matrix);
  }
  cloud.instanceMatrix.needsUpdate=true;
 }
 return {root,receipt:{fallsRockLedges:ledges,fallsRockFacets:facets,fallsMistPuffs:specks},tick,state(){return {mistClock:clock}},dispose(){g.dispose();m.dispose();cloud.dispose();cloudGeometry.dispose();aerosol.dispose();}};
}
