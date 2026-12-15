import * as T from 'three';
import {MORROW_HEADWATER as O,MORROW_TARN_Y,tarnPoint} from './morrowpine-headwater-field.mjs';
const twoPi=2*Math.PI;
export const morrowTarnNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<1600;
export function buildMorrowTarn(){
 const root=new T.Group();root.name='Morrowpine · Greyglass Tarn';root.position.set(O.x,0,O.z);
 const pos=[0,MORROW_TARN_Y,0],attrs=[0,0],idx=[],clock={value:0},N=160,R=13;
 for(let j=1;j<=R;j++)for(let i=0;i<N;i++){
  const a=i/N*twoPi,l=j/R*1.085,p=tarnPoint(a,l);
  pos.push(p.x-O.x,MORROW_TARN_Y,p.z-O.z);attrs.push(l,a);
  const here=1+(j-1)*N+i,next=1+(j-1)*N+(i+1)%N;
  if(j===1)idx.push(0,next,here);
  else idx.push(here-N,next,here,here-N,next-N,next);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('lakeUV',new T.Float32BufferAttribute(attrs,2)).setIndex(idx);
 g.computeVertexNormals();g.computeBoundingSphere();
 const mat=new T.MeshStandardMaterial({color:0x537e78,roughness:.61,side:T.DoubleSide,transparent:true,opacity:.97,depthWrite:true});
 mat.onBeforeCompile=s=>{
  s.uniforms.tarnClock=clock;
  s.vertexShader='attribute vec2 lakeUV; varying vec3 lakePoint; varying float lakeRho;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n lakePoint=position; lakeRho=lakeUV.x;');
  s.fragmentShader='uniform float tarnClock; varying vec3 lakePoint; varying float lakeRho;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 p=lakePoint.xz;
   float lakePhase=dot(p,vec2(.84,.39))+tarnClock*1.12+.67*sin(p.y*.065+tarnClock*.31);
   float lakeSub=dot(p,vec2(.13,-1.51))+tarnClock*1.55;
   float filtering=1.-smoothstep(.16,1.22,fwidth(lakePhase));
   float filtering2=1.-smoothstep(.12,1.18,fwidth(lakeSub));
   float rip=sin(lakePhase)*filtering*.63+sin(lakeSub)*filtering2*.27;
   float flash=smoothstep(.40,.88,rip);
   float shore=smoothstep(.86,1.01,lakeRho);
   vec2 wind=vec2(.037*p.x+.062*p.y,-p.x*.024+p.y*.016);
   float cloud=.5+.5*sin(wind.x+.26*tarnClock+sin(wind.y))*cos(wind.y+.31*sin(wind.x*.76));
   vec3 basin=mix(vec3(.079,.161,.158),vec3(.197,.323,.308),cloud*.69+.15);
   diffuseColor.rgb=mix(basin,vec3(.279,.421,.362),shore*.74);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.518,.655,.608),flash*(.23+.32*shore));
   diffuseColor.a*=1.-smoothstep(1.06,1.085,lakeRho);
  `);
 };
 const mesh=new T.Mesh(g,mat);mesh.renderOrder=1;mesh.receiveShadow=true;root.add(mesh);
 return {root,tick(t){clock.value=t;},state(){return {triangles:idx.length/3,clock:clock.value,y:MORROW_TARN_Y};},dispose(){g.dispose();mat.dispose();}};
}
