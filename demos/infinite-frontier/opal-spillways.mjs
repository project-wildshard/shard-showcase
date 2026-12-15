import * as T from 'three';
import {opalSeat,opalSpillways,opalSpillPoint} from './opal-terraces.mjs';
import {groundAtWalk} from './world.mjs';
const O=opalSeat(0,0);
export const opalSpillwaysNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<4420;
export function buildOpalSpillways(){
 const root=new T.Group();root.name='Opal · cascading dividers';root.position.set(O.x,0,O.z);
 const m=new T.MeshStandardMaterial({side:T.DoubleSide,metalness:.18,roughness:.48}),flow={value:0};
 m.onBeforeCompile=s=>{
  s.uniforms.opalSpillClock=flow;
  s.vertexShader='varying vec2 opalSpillUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nopalSpillUV=uv;');
  s.fragmentShader='varying vec2 opalSpillUV; uniform float opalSpillClock;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 q=opalSpillUV;
   float caustic=.5+.5*sin(q.y*2.77+sin(q.x*39.1+q.y*.43)+opalSpillClock*8.7);
   float fine=.5+.5*sin(q.x*47.7-q.y*.89+opalSpillClock*4.28)*sin(q.y*.93+q.x*12.2);
   float run=smoothstep(.49,.94,caustic*.77+fine*.29);
   float margin=smoothstep(.66,1.,abs(2.*q.x-1.));
   vec3 mint=mix(vec3(.112,.415,.437),vec3(.693,.833,.749),run*.74);
   diffuseColor.rgb=mix(mint,vec3(.567,.659,.584),margin*.65);
  `);
 };
 const beds=[];let faces=0;
 for(const c of opalSpillways){
  const P=[],U=[],I=[],rows=Math.ceil(c.span/2.05),cols=7,center=opalSpillPoint(c,.5);
  for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
   const q=i/rows,u=j/cols,w=(5.21+1.08*Math.sin(q*8.5+c.i)+.74*Math.sin(q*23.1));
   const a=opalSpillPoint(c,q,w*(u*2-1));
   const z=groundAtWalk(a.x,a.z);P.push(a.x-O.x,Math.max(z+.068,a.level+.037),a.z-O.z);U.push(u,q*c.span);
   if(i&&j){const n=(cols+1)*i+j;I.push(n-cols-2,n-1,n,n-cols-2,n,n-cols-1);faces+=2;}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('uv',new T.Float32BufferAttribute(U,2)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;root.add(mesh);
  beds.push({...center,g,mesh});
 }
 let live=0;
 return {root,receipt:{opalSpillways:beds.length,opalSpillFaces:faces,opalCascadeDrop:opalSpillways.at(-1).high-opalSpillways[0].low},
  tick(t,x,z){flow.value=t;live=0;for(const b of beds){b.mesh.visible=Math.hypot(b.x-x,b.z-z)<2200;if(b.mesh.visible)live++;}},
  state:()=>({opalSpillwaysLive:live}),dispose(){for(const b of beds)b.g.dispose();m.dispose();}};
}
