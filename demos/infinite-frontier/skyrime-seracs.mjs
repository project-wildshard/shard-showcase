import {softenRockNormals} from './frontier-rock-normals.mjs';
import * as T from 'three';
import {groundAtWalk,hash} from './world.mjs';
import {skyrimeSeat,skyrimeLocal} from './skyrime-glacial-trough.mjs';
const tau=Math.PI*2,V=(x,y,z)=>new T.Vector3(x,y,z);
const milk=new T.Color('#a7c8cb'),glass=new T.Color('#6c9daa'),turq=new T.Color('#537f97');
const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.55,metalness:.11,emissive:'#30556a',emissiveIntensity:.17});
mat.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 seracP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nseracP=position;');
 s.fragmentShader='varying vec3 seracP;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec3 ip=seracP;
   float haze=sin(ip.y*2.17+ip.x*.27+sin(ip.z*.58)*.71);
   float fluid=sin(ip.y*.47-ip.z*.66+ip.x*.19+sin(ip.z*1.9)*.36);
   float falloff=1.-smoothstep(.011,.34,length(dFdx(ip))+length(dFdy(ip)));
   float broken=pow(max(.02,haze*.63+fluid*.37),5.);
   float crystal=sin(ip.y*30.4+ip.x*7.68)*sin(ip.z*8.27-ip.y*7.21);
   float silhouette=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.5);
   diffuseColor.rgb=mix(diffuseColor.rgb*(1.+.13*fluid-.22*broken+.072*falloff*crystal),vec3(.592,.730,.790),.28*silhouette);
   roughnessFactor=mix(roughnessFactor,.39+.23*broken,.37);
 `);
};
mat.customProgramCacheKey=()=>'skyrime-seracs-milky-ice-1';
const beds=[[-188,417],[181,454],[-112,488],[108,501],[-148,563],[109,577],[-104,639],[133,664],[-148,745],[107,790],[-187,846],[171,871]];
export function skyrimeSeracSites(){
 const out=[];
 for(const [j,[u,v]] of beds.entries())for(let i=0;i<7;i++){
  const a=i*2.39996+j*.17,r=i===0?0:4.33+2.4*i,seed=hash(j,i,691157);
  const p=skyrimeSeat(u+Math.cos(a)*r,v+Math.sin(a)*r),y=groundAtWalk(p.x,p.z),side=skyrimeLocal(p.x,p.z).u;
  if(y<93||y>215||Math.abs(side)<75||Math.abs(groundAtWalk(p.x+2,p.z)-y)>1.75)continue;
  const width=(i===0?4.04:1.22)+hash(i,j,85473)*2.08,
   h=(i===0?17.55:5.3)+13.1*seed;
  if(out.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<(q.w+width)*.63))continue;
  out.push({...p,y,w:width,h,seed:i+17*j,bend:.32+.91*hash(i,2*j,59173)});
 }
 return out;
}
export function buildSkyrimeSeracs(smooth=true){
 const sites=skyrimeSeracSites(),o=skyrimeSeat(0,656),P=[],RGB=[],F=[],N=[];
 const tri=(a,b,c,tone)=>{const j=P.length/3,n=b.clone().sub(a).cross(c.clone().sub(a)).normalize();
  for(const v of [a,b,c]){P.push(...v.toArray());N.push(...n.toArray());RGB.push(...tone.toArray());}F.push(j,j+1,j+2);
 };
 for(const q of sites){
  const shape=[],rows=[],n=8+q.seed%4;for(let i=0;i<n;i++)shape.push(.74+.45*hash(q.seed,i,389161));
  const Y=q.y-.79,bear=hash(q.seed,51,890191)*tau,X=q.x-o.x,Z=q.z-o.z;
  for(let j=0;j<=12;j++){
   const t=j/12,row=[],bend=q.bend*q.h*.21*t*t,w=q.w*(.09+.91*Math.pow(1-t,.61));
   for(let i=0;i<n;i++){
    const a=i/n*tau+.31*Math.sin(q.seed+t),n0=.80+.24*hash(q.seed+i,j>>1,55043),radius=shape[i]*w*n0;
    const y=Y+q.h*t+.28*Math.sin(a*3.01+j*.741)*(1-t)+.83*hash(q.seed,i,59223)*t*t;
    row.push(V(X+Math.cos(a)*radius+Math.sin(bear)*bend,y,Z+Math.sin(a)*radius*.73+Math.cos(bear)*bend));
   }
   rows.push(row);
  }
  for(let j=1;j<rows.length;j++)for(let i=0;i<n;i++){
   const k=(i+1)%n,A=rows[j-1][i],B=rows[j-1][k],D=rows[j][k],E=rows[j][i];
   const color=glass.clone().lerp(turq,.21+.24*hash(q.seed,i,97571)).lerp(milk,.23+.45*hash(j,i+q.seed,28411)).multiplyScalar(.75+.26*hash(i,q.seed,84051));
   tri(A,B,D,color);tri(A,D,E,color);
  }
  const top=rows.at(-1);for(let i=1;i<n-1;i++)tri(top[0],top[i],top[i+1],milk);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('normal',new T.Float32BufferAttribute(N,3))
 .setAttribute('color',new T.Float32BufferAttribute(RGB,3)).setIndex(F);
 if(smooth)softenRockNormals(g);
 g.computeBoundingSphere();
 const m=new T.Mesh(g,mat);m.position.set(o.x,0,o.z);m.name='Fractured blue-ice seracs';m.castShadow=m.receiveShadow=true;
 return {root:m,stats:{iceFins:sites.length,highestFin:Math.max(...sites.map(s=>s.h)),batches:1},clear(a,x,z){
  return !sites.some(p=>a.y<p.y+p.h+.2&&Math.hypot(x-p.x,z-p.z)<p.w*.70&&Math.hypot(x-p.x,z-p.z)<Math.hypot(a.x-p.x,a.z-p.z));
 },dispose(){g.dispose();}};
}
