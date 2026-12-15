// The braided floor is supplied with actual shallow, sloping water,
// continuously anchored to ground interpolation. The lower strip is
// ankle-shallow and does not invent a new swimming plane.
import * as T from 'three';
import {kestrelCenter,kestrelSeat} from './kestrel-gates.mjs';
import {groundAtWalk,hash} from './world.mjs';
const O=kestrelSeat(0,0),LOW=-3220,HIGH=3220,STEP=10.25;
function sample(s,offset=0){
 const t=kestrelCenter(s)+3.7*Math.sin(s*.052)+offset,p=kestrelSeat(s,t);
 return {...p,s,t,y:groundAtWalk(p.x,p.z)};
}
export const kestrelRunnelNear=(x,z)=>Math.hypot(x-O.x,z-O.z)<3950;
export function kestrelRunnelProfile(){
 const result=[];
 for(let n=0;n<=Math.ceil((HIGH-LOW)/STEP);n++){
  const s=Math.min(LOW+n*STEP,HIGH),a=sample(s);
  const surface=a.y+.29+.09*Math.sin(.019*s)+.16*hash(n,17,18137);
  const reach=side=>{
   let inside=0,outside=14.5;
   for(let k=0;k<8;k++){
    const mid=(inside+outside)*.5,h=sample(s,mid*side).y;
    if(h>surface)outside=mid;else inside=mid;
   }
   return Math.min(10.8,Math.max(1.41,.5*(inside+outside)));
  };
  result.push({...a,surface,left:reach(-1),right:reach(1)});
 }
 return result;
}
export function buildKestrelRunnel(){
 const root=new T.Group();root.name='Kestrel · silver water and pale gravel fans';root.position.set(O.x,0,O.z);
 const water=new T.MeshStandardMaterial({side:T.DoubleSide,metalness:.20,roughness:.40});
 const grit=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94,polygonOffset:true,polygonOffsetFactor:-1});
 const time={value:0};
 water.onBeforeCompile=sh=>{
  sh.uniforms.gateStreamClock=time;
  sh.vertexShader='varying vec2 gateStreamUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n gateStreamUV=uv;');
  sh.fragmentShader='varying vec2 gateStreamUV; uniform float gateStreamClock;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 u=gateStreamUV;
   float drift=gateStreamClock*.71;
   float thread=sin(u.y*.72+u.x*15.6+drift*2.31);
   float glint=pow(max(0.,thread*sin(u.y*.27-u.x*24.47+drift)),5.1);
   float gravel=clamp(.44+.31*sin(u.y*.87+u.x*39.17)*sin(u.y*1.18-u.x*57.37),0.,1.);
   float bank=1.-smoothstep(.003,.32,min(u.x,1.-u.x));
   float ripple=.5+.5*sin(u.y*.39+u.x*12.7+drift+.93*sin(u.x*24.55+u.y*.58));
   vec3 shallow=mix(vec3(.081,.187,.184),vec3(.23,.33,.272),ripple*.60);
   diffuseColor.rgb=mix(shallow,vec3(.42,.355,.24)*(.73+.36*gravel),bank*.71)+glint*.23;
  `);
 };
 const tones=['#77766a','#a2a18b','#91816a','#a7977b','#6b6e67'].map(c=>new T.Color(c));
 const rows=kestrelRunnelProfile(),bands=[];
 let patches=0,triangles=0;
 for(let k=0;k<rows.length-1;k+=54){
  const end=Math.min(rows.length-1,k+54),W=[],V=[],WI=[],B=[],BC=[],BI=[];
  for(let i=k;i<end;i++){
   const a=rows[i],b=rows[i+1],m=5;
   for(let j=0;j<m;j++){
    const v=j/m,w=(j+1)/m;
    function make(q,t){
     const off=t*(q.left+q.right)-q.left,k=sample(q.s,off),y=Math.max(q.surface,k.y+.065);
     W.push(k.x-O.x,y,k.z-O.z);V.push(t,q.s);
    }
    const h=W.length/3;make(a,v);make(a,w);make(b,w);make(b,v); WI.push(h,h+1,h+2,h,h+2,h+3);triangles+=2;
   }
   for(const side of [-1,1]){
    const bank=side<0?a.left:a.right,bank2=side<0?b.left:b.right;
    const width=3.4+10.4*hash(i,side,13791)*Math.sin(i*.13)**2;
    const v=bank+.93,w=bank2+1.02,s=3;
    for(let j=0;j<s;j++){
     const d0=(v+width*j/s)*side,d1=(v+width*(j+1)/s)*side,d2=(w+width*(j+1)/s)*side,d3=(w+width*j/s)*side;
     const h=B.length/3,k0=hash(i,j+side*4,64521),k1=hash(i,j*13+side,82711);
     for(const p of [sample(a.s,d0),sample(a.s,d1),sample(b.s,d2),sample(b.s,d3)]){
      B.push(p.x-O.x,p.y+.048,p.z-O.z);
      BC.push(...tones[(j+Math.floor(k0*4))%tones.length].clone().multiplyScalar(.85+.24*k1).toArray());
     }
     BI.push(h,h+1,h+2,h,h+2,h+3);patches++;
    }
   }
  }
  const M=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(W,3)).setAttribute('uv',new T.Float32BufferAttribute(V,2)).setIndex(WI);
  const G=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(B,3)).setAttribute('color',new T.Float32BufferAttribute(BC,3)).setIndex(BI);
  M.computeVertexNormals();M.computeBoundingSphere();G.computeVertexNormals();G.computeBoundingSphere();
  const m=new T.Mesh(M,water),g=new T.Mesh(G,grit);m.receiveShadow=g.receiveShadow=true;root.add(g,m);
  bands.push({...rows[(end+k)>>1],g,m,G,M});
 }
 let live=0;
 return {root,receipt:{runnelRows:rows.length,runnelMetres:HIGH-LOW,runnelTriangles:triangles,gravelPatches:patches,runnelBands:bands.length},
  tick(t,x,z){time.value=t;live=0;for(const r of bands){r.m.visible=r.g.visible=Math.hypot(r.x-x,r.z-z)<1560;if(r.m.visible)live++;}},
  state:()=>({streamBandsLive:live,streamTime:time.value}),dispose(){for(const r of bands){r.G.dispose();r.M.dispose();}grit.dispose();water.dispose();}};
}
