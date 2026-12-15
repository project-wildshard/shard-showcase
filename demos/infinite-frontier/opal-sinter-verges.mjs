import * as T from 'three';
import {opalSeat,opalBasins,opalBasinOffset} from './opal-terraces.mjs';
import {groundAtWalk,hash} from './world.mjs';
const O=opalSeat(0,0),TAU=Math.PI*2,H=(a,b)=>hash(a,b,148337);
const tones=['#c6c3a3','#e0d9b9','#bfc4a9','#b7b7a0','#a2a58a','#d8c9a2'].map(c=>new T.Color(c));
const damp=new T.Color('#77958a');
export const opalSinterNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<4650;
export function buildOpalSinterVerges(){
 const root=new T.Group();root.name='Opal · pale sinter and scalloped pool lips';root.position.set(O.x,0,O.z);
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.89,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 opalCrust;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nopalCrust=position;');
  s.fragmentShader='varying vec3 opalCrust;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=opalCrust;
   float c=.5+.5*sin(p.y*9.7+p.x*.51+p.z*.22+1.13*sin(p.z*.62+p.x*.39));
   float exfol=.49+.51*sin(p.x*.92+p.z*2.19)*sin(p.z*.81-p.x*2.37);
   float blend=1.-smoothstep(.20,1.23,length(fwidth(p)));
   diffuseColor.rgb *= .93+.12*c+(.14*exfol-.064)*blend;
  `);
 };
 const sheets=[];let faces=0,covered=0;
 for(const b of opalBasins){
  const o=opalSeat(b.s,b.t),P=[],C=[],I=[],w=212,m=7;
  for(let i=0;i<=w;i++){
   const d=i/w,theta=d*TAU;
   const h=.023*Math.sin(theta*13+b.d)+.017*Math.sin(theta*39+b.d);
   for(let j=0;j<=m;j++){
    const v=j/m,r=.960+v*.158+h*Math.sin(v*Math.PI);
    const p=opalSeat(...opalBasinOffset(b,theta,r)),base=groundAtWalk(p.x,p.z);
    const dry=Math.max(0,Math.min(1,(base-b.y+.25)/5.8));
    const lay=.15+.12*(Math.sin(theta*31+b.d)+1)+.12*H(b.i*277+i,j),rim=Math.sin(Math.PI*v)*lay;
    const y=base+rim-.04;
    P.push(p.x-O.x,y,p.z-O.z);
    const swatch=tones[(Math.floor(H(i+b.i*22,j)*10)+j)%tones.length].clone();
    swatch.lerp(damp,(1-dry)*.78).multiplyScalar(.94+.12*H(i,j+b.i));C.push(...swatch.toArray());
    if(i&&j){const p=(m+1)*i+j;I.push(p-m-2,p-1,p,p-m-2,p,p-m-1);faces+=2;}
   }
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;root.add(mesh);
  sheets.push({...o,mesh,g});covered++;
 }
 let showing=0;
 return {root,receipt:{opalSinterPools:covered,opalSinterTriangles:faces},
  tick(x,z){showing=0;for(const a of sheets){a.mesh.visible=Math.hypot(a.x-x,a.z-z)<2500;if(a.mesh.visible)showing++;}},
  state:()=>({opalSinterVisible:showing}),dispose(){for(const s of sheets)s.g.dispose();m.dispose();}};
}
