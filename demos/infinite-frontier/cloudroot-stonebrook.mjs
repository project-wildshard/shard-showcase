import * as T from 'three';
import {CLOUDFALL,cloudRootSeat,cloudRootBed} from './cloudroot-vale.mjs';
import {groundAtWalk,hash} from './world.mjs';
const base=cloudRootSeat(0,0),span=6330,start=-3570,stride=8.1;
const H=(s,t)=>{const p=cloudRootSeat(s,t);return groundAtWalk(p.x,p.z);};
export const cloudBrookNear=(x,z)=>Math.hypot(x-base.x,z-base.z)<4700;
export function cloudBrookProfile(){
 const rows=[],sites=new Set(Array.from({length:Math.ceil(span/stride)+1},(_,i)=>Math.min(start+span,start+stride*i)));
 for(let j=-67;j<80;j++)sites.add(CLOUDFALL.s+j*1.6);
 for(const s of [...sites].sort((a,b)=>a-b)){
  const t=cloudRootBed(s),y=H(s,t)+.69+.11*Math.sin(s*.041),sides=[];
  for(const side of [-1,1]){
   let lo=0,hi=24;
   for(let n=0;n<9;n++){const m=(lo+hi)*.5;if(H(s,t+side*m)>y)hi=m;else lo=m;}
   sides.push(Math.min(18,(lo+hi)*.5));
  }
  rows.push({s,t,y,left:sides[0],right:sides[1]});
 }
 return rows;
}
export function buildCloudStonebrook(){
 const root=new T.Group();root.name='Cloudroot · sloping stream surface';root.position.set(base.x,0,base.z);
 const rows=cloudBrookProfile(),uniforms={brookClock:{value:0}},m=new T.MeshStandardMaterial({color:'#497574',side:T.DoubleSide,roughness:.39,metalness:.15});
 m.onBeforeCompile=shader=>{
  shader.uniforms.brookClock=uniforms.brookClock;
  shader.vertexShader='attribute float brookCascade; varying float cloudWhitewater; varying vec2 brookUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n brookUV=uv; cloudWhitewater=brookCascade;');
  shader.fragmentShader='varying float cloudWhitewater; varying vec2 brookUV; uniform float brookClock;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float bank=1.-smoothstep(.03,.29,min(brookUV.x,1.-brookUV.x));
   float current=.5+.5*sin(brookUV.y*.23+brookUV.x*9.+brookClock*3.2+1.23*sin(brookUV.y*.15));
   float ripple=.5+.5*sin(brookUV.y*.65-brookUV.x*34.+brookClock*3.9);
   float flash=pow(current*ripple,5.)*(.24+.33*sin(brookUV.x*3.14159));
   vec3 deep=mix(vec3(.057,.154,.138),vec3(.155,.291,.245),current*.49);
   float fallStrand=pow(.5+.5*sin(97.5*brookUV.x+2.12*sin(brookUV.y*.11+brookClock*3.9)),2.2);
   float breakup=.55+.45*sin(brookUV.x*34.5+brookClock*3.2+brookUV.y*.58)*sin(brookUV.x*28.91-brookUV.y*1.05+brookClock*6.2);
   float lace=.5+.5*sin(brookUV.y*.73+brookClock*18.5+2.8*sin(brookUV.x*31.3+brookUV.y*.09));
   float white=smoothstep(.07,.79,cloudWhitewater)*(.26+.29*fallStrand+.28*lace+.24*breakup)*(1.-bank*.7);
   diffuseColor.rgb=mix(mix(deep,vec3(.23,.233,.119),bank*.57)+flash*vec3(.37,.46,.41),vec3(.70,.80,.77),white);
  `);
 };
 let triangles=0,whitewater=0;const cols=6,batches=[];
 for(let s=0;s<rows.length-1;s+=78){
  const end=Math.min(rows.length-1,s+78),P=[],U=[],I=[],F=[];
  for(let i=s;i<=end;i++){
   const q=rows[i],low=rows[Math.max(0,i-1)],high=rows[Math.min(rows.length-1,i+1)];
   const grade=Math.abs(high.y-low.y)/Math.max(.8,high.s-low.s);
   const cascade=Math.min(1,Math.max(0,grade-.18)*1.83+.23*Math.exp(-((q.s-CLOUDFALL.s+22)**2)/417));
   if(i>s||i===0)whitewater+=cascade>.48?1:0;
   for(let n=0;n<=cols;n++){
    const a=n/cols,off=a*(q.left+q.right)-q.left,v=cloudRootSeat(q.s,q.t+off);
    const crest=1-Math.min(1,Math.abs(q.s-CLOUDFALL.s-19)/95),sheet=crest>0?Math.max(q.y,H(q.s,q.t+off)+.31):q.y;
    P.push(v.x-base.x,sheet+.022*Math.sin(q.s*.26+off*1.7),v.z-base.z);U.push(a,q.s);F.push(cascade);
    if(i>s&&n>0){const b=(i-s)*(cols+1)+n;I.push(b-cols-2,b-1,b-cols-1,b-cols-1,b-1,b);}
   }
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('uv',new T.Float32BufferAttribute(U,2)).setAttribute('brookCascade',new T.Float32BufferAttribute(F,1)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();triangles+=I.length/3;
  const mesh=new T.Mesh(g,m);mesh.receiveShadow=true;root.add(mesh);
  const mid=rows[(s+end)>>1],pos=cloudRootSeat(mid.s,mid.t);batches.push({g,mesh,...pos});
 }
 let clock=0,showing=0;
 return {root,receipt:{stonebrookMetres:span,brookRows:rows.length,brookTriangles:triangles,brookBatches:batches.length,brookWhitewaterRows:whitewater},
  tick(t,x,z){clock=t;uniforms.brookClock.value=t;showing=0;for(const a of batches){a.mesh.visible=Math.hypot(a.x-x,a.z-z)<1800;if(a.mesh.visible)showing++;}},
  state(){return {clock,showing}},dispose(){for(const a of batches)a.g.dispose();m.dispose();}};
}
