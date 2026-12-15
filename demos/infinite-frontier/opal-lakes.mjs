// The shelves are physical. These separately elevated mirror surfaces
// are inside the actual rim, and are never used as a global swim plane.
import * as T from 'three';
import {opalSeat,opalBasins,opalBasinOffset} from './opal-terraces.mjs';
const O=opalSeat(0,0),turn=Math.PI*2;
export const opalLakesNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<4400;
export function buildOpalLakes(){
 const root=new T.Group();root.name='Opal · seven travertine pools';root.position.set(O.x,0,O.z);
 const m=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.33,metalness:.19}),flow={value:0},wake={value:0},drift={value:new T.Vector4()};
 m.onBeforeCompile=s=>{
  s.uniforms.opalRipples=flow;s.uniforms.opalWake=wake;s.uniforms.opalSwimmer=drift;
  s.vertexShader='varying vec2 opalUV; varying vec2 opalXY; varying vec3 opalWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n opalUV=uv; opalXY=position.xz; opalWorld=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader='varying vec2 opalUV; varying vec2 opalXY; varying vec3 opalWorld; uniform float opalRipples,opalWake; uniform vec4 opalSwimmer;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 q=opalUV;
   float rim=smoothstep(.47,.995,length(q));
   float wave=sin(q.x*76.7+q.y*118.2+opalRipples*2.27+1.42*sin(q.y*21.9));
   float oscillate=.5+.5*sin(q.y*64.1-q.x*19.7+opalRipples*1.16);
   float glint=pow(max(0.,wave*oscillate),4.);
   vec3 rich=mix(vec3(.042,.209,.257),vec3(.157,.424,.386),oscillate*.39);
   vec3 shallow=mix(vec3(.202,.468,.440),vec3(.642,.695,.518),rim*.72);
   vec2 K=opalXY-opalSwimmer.xy;
   float T=dot(K,opalSwimmer.zw),X=dot(K,vec2(opalSwimmer.w,-opalSwimmer.z));float dist=length(K);
   float foam=opalWake*exp(-X*X*.089)*exp(-abs(T)*.094)*pow(.5+.5*sin(-dist*3.1+opalRipples*11.6+.88*T),4.);
   vec3 look=normalize(cameraPosition-opalWorld);
   float sky=pow(max(0.,1.-abs(look.y)),2.5)*.61;
   vec3 caustic=mix(rich,shallow,rim)+glint*.26;
   diffuseColor.rgb=mix(caustic,vec3(.235,.515,.560)+oscillate*.10,sky)+foam*vec3(.35,.51,.41);
  `);
 };
 const basins=[];let triangles=0;
 for(const b of opalBasins){
  const n=118,rings=7,P=[],U=[],I=[],origin=opalSeat(b.s,b.t);
  P.push(origin.x-O.x,b.y,origin.z-O.z);U.push(0,0);
  for(let r=1;r<=rings;r++)for(let j=0;j<n;j++){
   const theta=turn*j/n,f=.973*r/rings,[s,t]=opalBasinOffset(b,theta,f),a=opalSeat(s,t);
   P.push(a.x-O.x,b.y,a.z-O.z);U.push(Math.cos(theta)*f,Math.sin(theta)*f);
   const l=1+(r-1)*n+j,k=1+(r-1)*n+(j+1)%n;
   if(r===1)I.push(0,l,k);else I.push(l-n,l,k,l-n,k,k-n);
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('uv',new T.Float32BufferAttribute(U,2)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();triangles+=I.length/3;
  const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;root.add(mesh);basins.push({mesh,g,...origin});
 }
 let live=0;
 return {root,receipt:{opalPools:basins.length,opalWaterFaces:triangles,waterLevels:opalBasins.map(x=>x.y)},
  tick(t,x,z,swimmer=null){flow.value=t;wake.value=swimmer?.wake??0;if(swimmer)drift.value.set(x-O.x,z-O.z,Math.sin(swimmer.yaw),Math.cos(swimmer.yaw));live=0;for(const q of basins){q.mesh.visible=Math.hypot(q.x-x,q.z-z)<3000;if(q.mesh.visible)live++;}},state:()=>({opalPoolsLive:live,opalWaveClock:flow.value,opalWakeStrength:wake.value}),
  dispose(){for(const q of basins)q.g.dispose();m.dispose();}};
}
