import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';

const base=coldwaterStep(386),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const bannerSites=[[349,7.86,1.08,2.97,0],[360,-9.25,1.15,3.17,1],[371,9.04,1.06,2.91,2],
 [386,-10.45,1.23,3.02,0],[398,8.06,1.04,3.28,1],[414,-9.31,1.15,2.98,2],[426,9.13,1.20,3.23,0]];
const wood=new T.Color('#6f4b39'),iron=new T.Color('#49433a'),hem=new T.Color('#d1b374');
const cloth=['#a74d40','#518280','#c3ab69'].map(x=>new T.Color(x));
const ink=['#e0b87f','#d5d9bb','#724d32'].map(x=>new T.Color(x));
export function harborWindClothNear(x,z){return Math.hypot(x-base.x,z-base.z)<360;}
export function buildHarborWindCloth(clock){
 let panels=0;const root=new T.Group(),P=[],RGB=[],wind=[],flx=[];
 root.position.set(base.x,0,base.z);
 const f=(a,b,c)=>{for(const q of [a,b,c]){
  P.push(...q.p.toArray());RGB.push(...q.c.toArray());wind.push(q.u,q.v,q.seed,q.weight);flx.push(q.dx,q.dz);
 }};
 const quad=(a,b,c,d)=>{f(a,b,c);f(a,c,d);};
 for(let j=0;j<bannerSites.length;j++){
  const [met,w,width,top,k]=bannerSites[j],a=coldwaterStep(met),b=coldwaterStep(met+.38),c=coldwaterStep(met-.38);
  const u=V(b.x-c.x,0,b.z-c.z).normalize(),v=V(u.z,0,-u.x),dir=w>0?-1:1;
  const x=a.x+v.x*w,z=a.z+v.z*w,origin=V(x-base.x,groundAtWalk(x,z)+top,z-base.z);
  const at=(s,h,t)=>origin.clone().addScaledVector(u,s).addScaledVector(v,t*dir).add(V(0,h,0));
  const rigid=(p,c)=>({p,c,u:0,v:0,seed:0,weight:0,dx:0,dz:0});
  function cedarRod(a,b,r,t){
   const h=b.clone().sub(a).normalize(),axis=Math.abs(h.y)>.92?u:V(0,1,0),s=h.clone().cross(axis).normalize(),z=h.clone().cross(s);
   const p=(o,n)=>rigid(o.clone().addScaledVector(s,r*Math.cos(n)).addScaledVector(z,r*Math.sin(n)),t);
   for(let i=0;i<8;i++){const A=i*Math.PI/4,B=(i+1)*Math.PI/4;quad(p(a,A),p(a,B),p(b,B),p(b,A));}
  }
  cedarRod(at(-width*.59,0,.07),at(width*.59,0,.07),.037,wood);
  for(const side of [-1,1]){
   cedarRod(at(side*width*.53,.04,.10),at(side*width*.53,.05,-.45),.032,iron);
   cedarRod(at(side*width*.53,-.367,-.41),at(side*width*.53,.02,.10),.028,wood);
  }
  const length=1.03+j%3*.094;
  const sample=(s,k0)=>{
   const u0=2*s-1,sway=.021*Math.cos(s*Math.PI*4.9+j*.30)*(1-k0),border=+ (s<.102||s>.898||k0>.89||k0<.075);
   const p=at(u0*width*.48,-k0*length+.045*k0*u0*u0,.068+sway);
   const motif=Math.abs(u0)<.59&&((k0>.22&&k0<.28&&Math.abs(u0)<.2)||(k0>.36&&k0<.61&&Math.abs(Math.abs(u0)-.23)<.16)||(k0>.68&&k0<.74&&Math.abs(u0)<.51));
   const pigment=cloth[k].clone().lerp(motif?ink[k]:hem,motif?.68:border?.73:.05).multiplyScalar(.85+.20*Math.sin(s*13.2+j)*Math.sin(s*13.2+j));
   return {p,c:pigment,u:s,v:k0,seed:j*.87,weight:.25+j%2*.06,dx:v.x*dir,dz:v.z*dir};
  };
  for(let i=0;i<16;i++)for(let n=0;n<15;n++){
   const u=i/16,v=n/15,U=(i+1)/16,Q=(n+1)/15;
   quad(sample(u,v),sample(U,v),sample(U,Q),sample(u,Q));panels++;
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3))
  .setAttribute('color',new T.Float32BufferAttribute(RGB,3))
  .setAttribute('clothWind',new T.Float32BufferAttribute(wind,4)).setAttribute('clothBend',new T.Float32BufferAttribute(flx,2));
 g.computeVertexNormals();g.computeBoundingSphere();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
 mat.onBeforeCompile=shader=>{
  shader.uniforms.harborClothTime=clock;
  shader.vertexShader='uniform float harborClothTime;attribute vec4 clothWind;attribute vec2 clothBend;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float tail=clothWind.y*clothWind.y;
   float phases=harborClothTime*2.4+clothWind.z;
   float bend=clothWind.w*tail*(.62*sin(phases+clothWind.x*6.8-clothWind.y*2.2)+.25*sin(phases*1.6-clothWind.x*4.1)+.14);
   transformed.xz+=clothBend*bend;
   transformed.y+=tail*clothWind.w*(.07+.09*sin(phases+clothWind.x*6.1));
  `);
 };
 mat.customProgramCacheKey=()=>'FrostglassHarborWovenWindCloth';
 const mesh=new T.Mesh(g,mat);mesh.receiveShadow=true;mesh.frustumCulled=false;root.add(mesh);
 return {root,receipt:{banners:bannerSites.length,clothPanels:panels,draws:1,anchored:true,clockDriven:true},dispose(){g.dispose();mat.dispose();}};
}
