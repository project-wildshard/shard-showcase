import * as T from 'three';
import {fitThresholdSeams} from './threshold-seams.mjs';
const C=h=>new T.Color(h);
const R=n=>{const a=Math.sin(n*73.304+.71)*12375.11;return a-Math.floor(a);};
const saddles=[
 {id:'Range gate west footway through the inner throat',axis:'z',length:[58.94,61.44],first:[-41.83,-38.86],last:[-41.98,-39.07],seed:972,step:.28,line:1,base:'#a39880',grout:'#867b67',edge:'#8a7f68',low:.021,high:.033,min:27,edgeWiggle:.14,proofStride:2},
 {id:'Range gate east footway through the inner throat',axis:'z',length:[58.94,61.44],first:[-33.11,-30.17],last:[-32.99,-30.03],seed:983,step:.27,line:0,base:'#a0957d',grout:'#857963',edge:'#8a7d66',low:.021,high:.033,min:27,edgeWiggle:.14,proofStride:2}
];
function toeSurface({scene,floorY}){
 const positions=[],colors=[],mask=[],ix=[],chosen=[],u=-36;
 const soil=C('#90856e'),pale=C('#a7987b'),seeded=C('#79815a'),ash=C('#8c8d6f');
 for(const side of [-1,1]){
  const nx=23,nz=32,minz=61.52,maxz=68.89;
  const base=positions.length/3,rows=[];
  let cells=0,bad=0;
  for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
   const a=i/nx,b=j/nz,z=minz+(maxz-minz)*b;
   const near=6.16+.168*Math.sin(z*.68+side),far=8.39+.27*Math.cos(z*.759+side);
   const x=u+side*T.MathUtils.lerp(near,far,a),y=floorY(x,z),ok=y!==null&&y>=-.10&&y<=.215;
   const taper=T.MathUtils.smoothstep(a,0,.22)*(1.-T.MathUtils.smoothstep(a,.62,1))*
    T.MathUtils.smoothstep(b,0,.19)*(1.-T.MathUtils.smoothstep(b,.77,1));
   const m=.12+R(i*173+j*55+side*493)*.31+T.MathUtils.smoothstep(a,.18,.89)*.38;
   const tint=pale.clone().lerp(soil,.26+R(i*29+j*371+side)*.34).lerp(seeded,m).lerp(ash,.13)
    .multiplyScalar(.894+.19*R(i*33+j*71+side*50));
   const lift=.011+.011*taper;
   positions.push(x,(y??0)+lift,z);colors.push(tint.r,tint.g,tint.b);mask.push(taper);rows.push(ok?y:null);
   if(i&&j){
    const k=j*(nx+1)+i,q=k-nx-1,n=k-1,p=q-1;
    if([k,q,n,p].some(n=>rows[n]===null)||Math.max(...[k,q,n,p].map(n=>rows[n]))-Math.min(...[k,q,n,p].map(n=>rows[n]))>.08){bad++;continue;}
    ix.push(...(side>0?[k,q,n,q,p,n]:[k,n,q,q,n,p]).map(n=>base+n));cells++;
   }
  }
  if(cells<470)throw Error('Unsupported Range shoulder taper '+[side,cells]);
  chosen.push({side,cells,rejected:bad,limits:[u+side*6.0,u+side*8.66,minz,maxz],maxRise:.022});
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3))
  .setAttribute('color',new T.Float32BufferAttribute(colors,3)).setAttribute('mask',new T.Float32BufferAttribute(mask,1)).setIndex(ix);
 g.computeVertexNormals();
 const m=new T.MeshStandardMaterial({vertexColors:true,transparent:true,depthWrite:false,roughness:.99,polygonOffset:true,polygonOffsetFactor:-.5});
 m.customProgramCacheKey=()=> 'range-scree-toe-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader='attribute float mask; varying float vergeMask; varying vec2 vergePoint;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n vergeMask=mask; vergePoint=(modelMatrix*vec4(transformed,1.)).xz;');
  s.fragmentShader=`varying float vergeMask;varying vec2 vergePoint;
   float toeHash(vec2 p){p=fract(p*vec2(.1031,.113));p+=dot(p,p.yx+23.45);return fract(p.x*p.y);}
   float toeNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(toeHash(i),toeHash(i+vec2(1,0)),f.x),mix(toeHash(i+vec2(0,1)),toeHash(i+vec2(1)),f.x),f.y);}
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  {
   vec2 p=vergePoint;
   float a=toeNoise(p*2.07),n=toeNoise(p*32.2);
   float aa=max(length(dFdx(p)),length(dFdy(p)));
   float gr=(n-.5)*(1.-smoothstep(.014,.072,aa));
   diffuseColor.rgb*=(.89+.26*a+.23*gr);
   diffuseColor.a*=smoothstep(.02,.82,vergeMask+(.24*a-.12))*0.94;
  }`);
 };
 const mesh=new T.Mesh(g,m);mesh.name='Range gate ground color transition outside gate piers';mesh.receiveShadow=true;scene.add(mesh);
 return {chosen,triangles:ix.length/3,visualOnly:true,originalCentralOpening:12};
}
export function joinRangeGateShoulders(args){
 return {walks:fitThresholdSeams(args,saddles),toe:toeSurface(args)};
}
