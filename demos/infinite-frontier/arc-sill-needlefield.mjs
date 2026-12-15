// Persistent, wind-combed foothill plant communities. Their shape follows the
// contours of the sill rather than the terrain tile grid or the player camera.
import * as T from 'three';
import {glassCoilSeat} from './glasscoil-caldera.mjs';
import {SILL_U,SILL_V} from './arc-vault-sill-site.mjs';
import {groundAtWalk,hash} from './world.mjs';
const TAU=Math.PI*2,seed=181959;
const slopes=[
 [-65,-55,58,20,-.24],[36,-61,74,28,.46],[80,55,64,24,-.40],
 [-32,61,71,20,-.17],[138,-22,47,17,.56],[-113,19,46,22,.1],
 [-61,108,81,22,-.58],[116,105,76,25,.17],
];
const height=(x,z)=>{const p=glassCoilSeat(SILL_U+x,SILL_V+z);return groundAtWalk(p.x,p.z)};
export function sillFieldSites(){
 const list=[];
 for(let i=0;i<slopes.length;i++){
  const [x,z,rx,rz,b]=slopes[i],u=Math.cos(b),v=Math.sin(b);
  for(let j=0;j<262;j++){
   const n=j+i*262,r=Math.sqrt(hash(n,2,seed)),a=TAU*hash(n,3,seed);
   const s=r*rx*Math.cos(a),t=r*rz*Math.sin(a),X=x+u*s-v*t,Z=z+v*s+u*t;
   if(Math.abs(Z)<12&&X>-124&&X<139||Math.hypot(X,Z)<42||hash(n,8,seed)<.17)continue;
   const y=height(X,Z),grade=Math.hypot(height(X+1,Z)-y,height(X,Z+1)-y);
   if(grade>.52)continue;
   list.push({n,x:X,z:Z,y,large:hash(n,4,seed)>.88,field:i});
  }
 }
 return list;
}
export function buildSillNeedlefield(){
 const sites=sillFieldSites(),p=[],c=[],i=[],flex=[];
 const colors=['#383c32','#73704a','#aa9257','#b2a075','#5d6851','#89877a'].map(x=>new T.Color(x));
 let leaves=0,plumes=0;
 function vertex(X,Y,Z,color,s){p.push(X,Y,Z);c.push(color.r,color.g,color.b);flex.push(s)}
 for(const {n,x,z,y,large,field} of sites){
  const tone=.76+.36*hash(n,16,seed);
  for(let j=0;j<(large?9:6);j++){
   const a=TAU*hash(n,j,seed+9),u=Math.cos(a),v=Math.sin(a),rnd=hash(n,j,seed+19);
   const high=(.42+rnd*.94)*(large?1.52:1),spread=(.51+rnd*.79)*(large?1.4:1);
   const offset=.26*hash(n,j,seed+29),rootX=x+offset*u,rootZ=z+offset*v;
   const ink=colors[(j+n)%colors.length],dark=colors[0].clone().multiplyScalar(tone);
   const r=p.length/3;
   for(let q=0;q<5;q++){
    const t=q*.25,b=.084*(1-t*.95)*(large?1.38:1)*Math.sin(.4+2.45*t);
    const sway=(.48+high*.3)*t*t,dx=u*spread*t*t+sway,dz=v*spread*t*t+sway*.41;
    const h=y-.12+high*(1.13*t-.19*t*t);
    const coast=dark.clone().lerp(ink,t).multiplyScalar(.92+tone*.13);
    vertex(rootX+dx-v*b,h,rootZ+dz+u*b,coast,t*t*high);
    vertex(rootX+dx+v*b,h+.011,rootZ+dz-u*b,coast,t*t*high);
    if(q){const k=r+(q-1)*2;i.push(k,k+1,k+3,k,k+3,k+2);}
   }
   leaves++;
   if(large&&j%3===1){
    const bx=rootX+u*spread+.48+high*.3,bz=rootZ+v*spread+(.48+high*.3)*.41,top=y+high*.94;
    const at=p.length/3,cream=colors[(field+n)%2?3:2];
    vertex(bx,top-.22,bz,colors[1],high);vertex(bx-.079*v,top+.025,bz+.079*u,cream,high);
    vertex(bx+.13,top+.26,bz+.03,cream,high*1.11);vertex(bx+.079*v,top+.025,bz-.079*u,cream,high);
    i.push(at,at+1,at+2,at,at+2,at+3);plumes++;
   }
  }
 }
 const geometry=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
  .setAttribute('color',new T.Float32BufferAttribute(c,3)).setAttribute('flex',new T.Float32BufferAttribute(flex,1)).setIndex(i);
 geometry.computeVertexNormals();geometry.computeBoundingSphere();geometry.boundingSphere.radius+=1.1;
 const wind={value:0};
 const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.93});
 material.onBeforeCompile=s=>{
  s.uniforms.sillWind=wind;s.vertexShader='attribute float flex; uniform float sillWind;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  float w=.23*sin(sillWind*1.73+position.x*.079-position.z*.19)+.081*sin(sillWind*3.09+position.z*.24);
  transformed.x+=w*flex; transformed.z+=w*.38*flex; transformed.y-=abs(w)*.22*flex;`);
 };
 const mesh=new T.Mesh(geometry,material);mesh.name='Gold and silver needlefields';mesh.receiveShadow=true;
 return {mesh,receipt:{needleFieldPatches:slopes.length,needleFieldPlants:sites.length,needleFieldLeaves:leaves,needleFieldPlumes:plumes},tick(t){wind.value=t},dispose(){geometry.dispose();material.dispose()}};
}
