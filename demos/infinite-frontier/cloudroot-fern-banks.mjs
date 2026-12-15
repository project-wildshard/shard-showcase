import * as T from 'three';
import {cloudFallsWayDistance,cloudPostRoadDistance,cloudRootBed,cloudRootSeat,cloudRootLandmark} from './cloudroot-vale.mjs';
import {groundAtWalk,hash} from './world.mjs';
const base=cloudRootSeat(0,0),seed=943712,TAU=Math.PI*2;
const inks=['#344a35','#4d663f','#577148','#69804b','#84934d','#486a49'].map(c=>new T.Color(c));
const H=(a,b)=>hash(a,b,seed);
export const cloudFernsNear=(x,z)=>Math.hypot(x-base.x,z-base.z)<4560;
export function cloudFernSites(){
 const bands=[];
 for(let i=0;i<11;i++){
  const start=-3460+i*630,p=cloudRootSeat(start+315,cloudRootBed(start+315));
  const plants=[];
  for(let j=0;j<185;j++){
   const n=i*193+j,s=start+630*H(n,4),side=j%2?1:-1;
   const gap=21+238*H(n,7)**2.8,t=cloudRootBed(s)+side*gap;
   if(Math.min(cloudPostRoadDistance(s,t),cloudFallsWayDistance(s,t))<2.7||Math.abs(side*gap-145)<13||H(n,13)>.40+.20*Math.sin(s*.045+side*.5))continue;
   const q=cloudRootSeat(s,t),y=groundAtWalk(q.x,q.z);
   if(y<61||y>399)continue;
   plants.push({...q,y,n,size:.56+H(n,8)*.99,gap});
  }
  bands.push({...p,plants});
 }
 return bands;
}
export function buildCloudFernBanks(){
 const root=new T.Group();root.name='Stonebrook blade and fern understorey';root.position.set(base.x,0,base.z);
 const ranges=[],wind={value:0},m=new T.MeshStandardMaterial({vertexColors:true,roughness:.89,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  s.uniforms.fernBreeze=wind;s.vertexShader='attribute float flex; uniform float fernBreeze;\n'+s.vertexShader;
  s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   float v=.16*sin(1.86*fernBreeze+position.x*.14+position.z*.038)+.052*sin(fernBreeze*3.57-position.z*.21);
   transformed.x+=v*flex; transformed.z+=v*.62*flex;`);
 };
 let plants=0,leaflets=0;
 for(const band of cloudFernSites()){
  const pos=[],colors=[],flex=[],idx=[];
  const put=(x,y,z,c,w)=>{const offset=pos.length/3;pos.push(x-base.x,y,z-base.z);colors.push(...c.toArray());flex.push(w);return offset;};
  for(const p of band.plants){
   for(let f=0;f<6;f++){
    const a=TAU*(f+.31*H(p.n,f+19))/6,co=Math.cos(a),si=Math.sin(a),L=p.size*(.63+.55*H(p.n,f+32)),arch=.53*L;
    const curve=(t)=>[p.x+co*L*t,p.y-.05+arch*Math.sin(Math.PI*t*.79)+.08*t,p.z+si*L*t];
    const c=inks[(f+p.n)%inks.length],stem=c.clone().multiplyScalar(.82);
    for(let j=1;j<9;j++){
     const t=j/9,s=curve(t),n=curve(t-.11),k=pos.length/3;
     put(n[0]-.016*si,n[1],n[2]+.016*co,stem,t*t*L*.71);
     put(n[0]+.016*si,n[1],n[2]-.016*co,stem,t*t*L*.71);
     put(s[0]+.013*si,s[1],s[2]-.013*co,stem,t*t*L);
     put(s[0]-.013*si,s[1],s[2]+.013*co,stem,t*t*L);
     idx.push(k,k+1,k+2,k,k+2,k+3);
     if(j<8){
      const w=L*(.15+.26*Math.sin(Math.PI*t)**.6)*(1-t*.77);
      for(const side of [-1,1]){
       const shade=c.clone().lerp(inks[4],t*.18).multiplyScalar(.83+.27*H(p.n,j*11+f));
       const R=pos.length/3,d=[co,si];
       put(s[0]-co*w*.14,s[1],s[2]-si*w*.14,shade,t*t*L);
       put(s[0]+co*w*.19-si*w*.59*side,s[1]+w*.13,s[2]+si*w*.19+co*w*.59*side,shade,t*t*L+.06);
       put(s[0]+co*w*.42-si*w*side,s[1]-.024,s[2]+si*w*.42+co*w*side,shade,t*t*L+.14);
       put(s[0]+co*w*.36,s[1]+.012,s[2]+si*w*.36,shade,t*t*L);
       idx.push(R,R+1,R+2,R,R+2,R+3);leaflets++;
      }
     }
    }
   }plants++;
  }
  const geometry=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setAttribute('flex',new T.Float32BufferAttribute(flex,1)).setIndex(idx);
  geometry.computeVertexNormals();geometry.computeBoundingSphere();
  const mesh=new T.Mesh(geometry,m);mesh.receiveShadow=true;root.add(mesh);ranges.push({...band,mesh,geometry});
 }
 let visible=0;
 return {root,receipt:{cloudrootFernPlants:plants,cloudrootFernLeaflets:leaflets,cloudrootFernBands:ranges.length},
  tick(t,x,z){wind.value=t;visible=0;for(const b of ranges){b.mesh.visible=Math.hypot(x-b.x,z-b.z)<1050;if(b.mesh.visible)visible++;}},
  state(){return visible;},
  dispose(){for(const b of ranges)b.geometry.dispose();m.dispose();}};
}
