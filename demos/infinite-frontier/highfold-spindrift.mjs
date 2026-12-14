import * as T from 'three';
import {hash,SEED,groundAtWalk} from './world.mjs';
import {iceGallery,iceWorld,iceLocal,iceBed,galleryCurve,inIceGallery} from './highfold-ice-route.mjs';
const V=(a,b,c)=>new T.Vector3(a,b,c),C=s=>new T.Color(s);
const ice=['#6493aa','#83a7b7','#548297','#b8d2d7','#4f7e8c','#8fbbc7'].map(C);
const rock=['#6c7880','#8d9a9d','#a7b3b7','#65707a'].map(C);
const wind=2.19;
const teeth=[
 // Unequal volumes form a wide V outside each of the two actual entrances.
 [-6.40,-6.75,2.1,8.76,.28], [6.83,-4.82,2.72,13.59,.42],
 [-11.20,-14.51,3.60,16.83,.26],[12.89,-11.90,3.69,21.30,.53],
 [-17.88,-25.45,5.90,14.53,.12],[22.31,-34.87,5.20,22.11,.68],
 [-28.69,-42.10,6.35,11.04,.39],[29.39,-66.70,8.45,29.70,.83],
 [-6.72,139.93,2.29,10.19,.49],[6.69,138.35,2.29,8.58,.72],
 [-12.44,148.37,4.63,17.31,.19],[12.79,153.32,4.08,24.30,.89],
 [-21.01,163.81,5.90,20.41,.26],[23.62,177.51,5.81,22.68,.46],
 [-30.93,196.01,7.40,17.05,.15],[32.92,187.71,6.90,26.38,.64]
];
export const seracFoundations=teeth.map(([q,s,r,h,c],i)=>{
 let top=-Infinity,base=Infinity;
 for(let j=0;j<14;j++){
  const a=j/14*Math.PI*2,p=iceWorld(q+r*Math.sin(a)*.88,s+r*Math.cos(a)*.63);
  const h=groundAtWalk(p.x,p.z);base=Math.min(base,h);top=Math.max(top,h);
 }
 return {q,s,r,h,c,i,base:base-.28,seatRange:top-base};
});
export function spindriftAllows(pos,x,z) {
 const a=iceLocal(x,z);
 if(a.s< -77||a.s>204||Math.abs(a.u)>45||inIceGallery(pos))return true;
 for(const t of seracFoundations){
  const d=(a.u-t.q)/t.r,e=(a.s-t.s)/t.r;
  if(d*d/ .78+e*e/.43<.78&&pos.y<t.base+t.h-.12)return false;
 }
 return true;
}
const surface=new T.MeshStandardMaterial({vertexColors:true,roughness:.64,metalness:.08,side:T.DoubleSide,emissive:'#21404b',emissiveIntensity:.13});
surface.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 seracP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n seracP=position;');
 s.fragmentShader=`varying vec3 seracP;
  float seHash(vec2 q){vec3 p=fract(q.xyx*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
  float snF(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(seHash(i),seHash(i+vec2(1.,0.)),f.x),mix(seHash(i+vec2(0.,1.)),seHash(i+1.),f.x),f.y);}
 `+s.fragmentShader.replace('#include <normal_fragment_begin>',`
 #include <normal_fragment_begin>
 {
  vec3 p=seracP;
  vec2 q=vec2(p.x*.64+p.z*.81,p.y*.14);
  float veins=snF(q*.84);
  float stretch=snF(q*vec2(2.59,.72)+veins*.29);
  float chipped=snF(q*vec2(4.89,7.32));
  float sunlit=smoothstep(.64,.74,veins*.73+chipped*.27);
  float lig=.76+.32*veins+.19*stretch-.16*chipped;
  diffuseColor.rgb=mix(diffuseColor.rgb*lig,diffuseColor.rgb*vec3(1.14,1.22,1.23),sunlit*.72);
  roughnessFactor=clamp(.88-.34*veins-.09*sunlit,.43,.94);
 }
 `);
};
surface.customProgramCacheKey=()=>'highfold-serac1';
function seracShape() {
 const pp=[],co=[],ix=[];
 const add=(a,y,c,b,k)=>{const i=pp.length/3;pp.push(a,y,b);co.push(...c.toArray());return i;};
 const poles=[];
 for(const {q,s,r,h,c,i,base,seatRange} of seracFoundations){
  const N=11,rises=[-.22,.08,.295,.54,.72,.88,1.0],flare=[1.10,1.03,.84,.73,.54,.44,.16];
  let before=null;
  for(let j=0;j<rises.length;j++){
   const t=rises[j],y=base+t*h+Math.min(seatRange,6.5)*t*.48,row=[];
   for(let k=0;k<N;k++){
    const a=k/N*Math.PI*2+.16*(hash(k,i,SEED+2941)-.5),whorl=(.72+.36*hash(i,k,SEED+2943))*(.9+.21*hash(k,j+i,SEED+2945)),
     m=r*whorl*flare[j],lean=t*t*(.25+.54*c)*r;
    const t0=(j<2?rock:ice)[Math.floor(hash(k,j+i,SEED+2947)*(j<2?rock.length:ice.length))].clone().multiplyScalar(.79+.25*hash(j,k+i,SEED+2949)+.15*t);
    const u=q+Math.sin(a)*m+lean*Math.sin(.37*i),w=s+Math.cos(a)*m*(.64+.22*c)+lean*Math.cos(.37*i);
    row.push(add(u,y+(hash(k,i+j,SEED+2950)-.5)*r*.34,t0,w,k));
    if(before&&k){ix.push(before[k-1],before[k],row[k-1],before[k],row[k],row[k-1]);}
   }
   if(before){ix.push(before[N-1],before[0],row[N-1],before[0],row[0],row[N-1]);}
   if(j===rises.length-1)for(let i=1;i<N-1;i++)ix.push(row[0],row[i+1],row[i]);
   before=row;
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pp,3)).setAttribute('color',new T.Float32BufferAttribute(co,3)).setIndex(ix);
 g.computeVertexNormals();g.computeBoundingSphere();const o=new T.Mesh(g,surface);o.receiveShadow=true;o.castShadow=true;o.name='Fractured seracs over seeded ground';return o;
}
function snowDrift(){
 const point=[],attrs=[],n=720;
 for(let j=0;j<n;j++){
  const side=j%2===0,uu=(hash(j,17,SEED+2973)-.50)*85,range=hash(j,22,SEED+2975)*55;
  const v=side?-37+range:iceGallery.length-9+range;
  const p=iceWorld(uu,v),y=groundAtWalk(p.x,p.z);
  const rise=.8+hash(j,24,SEED+2977)*15;
  point.push(uu,y+rise,v);attrs.push(hash(j,32,SEED+2979),hash(j,46,SEED+2981),hash(j,51,SEED+2983));
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(point,3)).setAttribute('grain',new T.Float32BufferAttribute(attrs,3));
 const uniforms={clock:{value:0},viewport:{value:780},strength:{value:.82}};
 const m=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
  vertexShader:`attribute vec3 grain;uniform float clock,viewport,strength;varying float tr;
   void main(){
    float q=fract(grain.x+clock*(.054+.041*grain.z));
    vec3 loc=position+vec3(-12.3+q*28.0,sin(q*3.14159)*(.61+2.26*grain.y)-q*3.7,
     -8.+13.*q+sin(clock*.66+grain.z*81.)*1.9);
    vec4 at=modelViewMatrix*vec4(loc,1.);
    float d=max(.1,-at.z),size=.29+grain.z*.21;
    gl_PointSize=clamp(viewport*size/d,1.,11.);
    float screen=smoothstep(4.,30.,d)*(1.-smoothstep(65.,180.,d));
    tr=strength*screen*smoothstep(.0,.1,q)*(1.-smoothstep(.78,1.,q))*.64;
    gl_Position=projectionMatrix*at;
   }`,
  fragmentShader:`varying float tr;void main(){
   vec2 p=gl_PointCoord-.5;float v=1.-smoothstep(.17,.49,length(p*vec2(.72,1.15)));
   gl_FragColor=vec4(.86,.96,1.,v*tr);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 });
 const o=new T.Points(g,m);o.frustumCulled=false;
 return {object:o,n,update(t,screen,strength){uniforms.clock.value=t;uniforms.viewport.value=screen;uniforms.strength.value=strength;}};
}
export function makeHighfoldStorm() {
 const root=new T.Group();root.name='Glacial portal walls and spindrift';root.position.set(iceGallery.x,0,iceGallery.z);root.rotation.y=iceGallery.yaw;
 root.add(seracShape());const snow=snowDrift();root.add(snow.object);
 return {root,update(t,viewport,p){
   const q=iceLocal(p.x,p.z),inside=inIceGallery(p);
   snow.object.visible=!inside&&Math.min(Math.abs(q.s),Math.abs(q.s-iceGallery.length))<128&&Math.abs(q.u)<132;
   if(snow.object.visible)snow.update(t,viewport,.84);
  },receipt:{seracs:seracFoundations.length,spindriftParticles:snow.n}};
}
