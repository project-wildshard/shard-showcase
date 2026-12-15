import * as T from 'three';
import {FROSTGLASS,frostglassSeat,frostglassLocal,coldwaterAt} from './frostglass-inlet-field.mjs';
import {groundAtWalk,WATER} from './world.mjs';
import {tidalMarketFloor} from './frostglass-tidal-market.mjs';
const c=s=>new T.Color(s),rootC={s:553,v:-709},TINT=[c('#435443'),c('#657457'),c('#8b894e'),c('#595b42'),c('#b4a181')],S=[c('#676958'),c('#909087'),c('#5c6463'),c('#827764')];
const rand=(a,b)=>{const n=Math.sin(a*89.143+b*93.071)*35592.7521;return n-Math.floor(n);};
export function coldwaterShingleNear(x,z){const p=frostglassLocal(x,z);return Math.hypot(p.s-rootC.s,p.v-rootC.v)<605;}
export function buildColdwaterShingle(){
 const root=new T.Group(),o=frostglassSeat(rootC.s,rootC.v);
 root.position.set(o.x,0,o.z);root.rotation.y=FROSTGLASS.yaw;
 const Q=new T.Object3D(),grass=[],color=[],rock=[];
 let tufts=0;
 function g(a,b,c,shade){for(const q of [a,b,c]){grass.push(...q);color.push(...shade.toArray());}}
 for(let i=0;i<42;i++)for(let j=0;j<29;j++){
  const s=398+(i+.08+.79*rand(i,j))*7.24,v=-829+(j+.08+.81*rand(j+5,i+11))*6.38;
  const q=frostglassSeat(s,v),y=groundAtWalk(q.x,q.z),l=coldwaterAt(s,v);if(y<WATER+1.07||y>48||l&&l.d<2.9)continue;
  if(tidalMarketFloor(q.x,q.z,y,y)>y+.2)continue;
  const tilt=Math.hypot(groundAtWalk(q.x+1.3,q.z)-y,groundAtWalk(q.x,q.z+1.3)-y)/1.3;
  if(tilt>.69)continue;
  const dune=.5+.5*Math.sin(i*.67+j*.42)*Math.cos(j*.56-i*.29),weight=dune*rand(i+17,j+5);
  for(let k=0;k<3&&weight>.13;k++){
   const a=s+(rand(i*3+k,j)-.5)*3.6,b=v+(rand(j+i,k+22)-.5)*4.1,O=frostglassSeat(a,b),h=groundAtWalk(O.x,O.z),line=coldwaterAt(a,b);
   if(h<WATER+.62||line&&line.d<2.25||tidalMarketFloor(O.x,O.z,h,h)>h+.16)continue;
   const size=(.18+.62*rand(i+j,k*6))*((k===2)?.78:1);
   rock.push({x:a-rootC.s,z:b-rootC.v,y:h-.026*size,w:size,h:size*(.27+.38*rand(k,j)),d:size*(.68+.31*rand(j+i,k)),co:S[(i+j+k)%4],ang:rand(j+k,i)*6.283});
  }
  if(weight<.24||tilt>.34||(l&&l.d<4.8))continue;
  for(let k=0;k<11;k++){
   const a=s+(rand(i*17+k,j)-.5)*2.12,b=v+(rand(j*19+k,i)-.5)*2.42,q=frostglassSeat(a,b),h=groundAtWalk(q.x,q.z),shade=TINT[(i+k+j)%5];
   if(h<WATER+1.1)continue;
   const x=a-rootC.s,z=b-rootC.v,k0=rand(i,k+j),f=rand(j,k+i)*6.283,w=.022+.019*k0,H=.11+k0*.29,d=.09+.10*k0;
   const dx=Math.cos(f),dz=Math.sin(f),p0=[x-dx*w,h-.025,z-dz*w],p1=[x+dx*w,h-.025,z+dz*w];
   const m=[x+.44*d+.17*w,h+H*.62,z-.12*d],tip=[x+d,h+H,z-d*.41];
   g(p0,p1,m,shade.clone().multiplyScalar(.74));g(p1,tip,m,shade.clone().multiplyScalar(.94));g(p0,m,tip,shade);
  }
  tufts++;
 }
 const g1=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(grass,3)).setAttribute('color',new T.Float32BufferAttribute(color,3));g1.computeVertexNormals();g1.computeBoundingSphere();
 const m1=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide});
 const meadow=new T.Mesh(g1,m1);meadow.receiveShadow=false;root.add(meadow);
 const g2=new T.IcosahedronGeometry(1,0),m2=new T.MeshStandardMaterial({roughness:.94});const b=new T.InstancedMesh(g2,m2,rock.length);
 rock.forEach((a,i)=>{Q.position.set(a.x,a.y,a.z);Q.scale.set(a.w,a.h,a.d);Q.rotation.set(.12,a.ang,.17);Q.updateMatrix();b.setMatrixAt(i,Q.matrix);b.setColorAt(i,a.co);});
 b.receiveShadow=true;b.computeBoundingSphere();root.add(b);
 return {root,receipt:{shale:rock.length,tufts,draws:2},dispose(){b.dispose();[g1,g2,m1,m2].forEach(x=>x.dispose());}};
}
