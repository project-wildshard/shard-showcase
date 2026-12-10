import * as T from 'three';

const S=T.MathUtils.smoothstep,L=T.MathUtils.lerp,C=x=>new T.Color(x),TAU=Math.PI*2;
function H(a,b,c=0){const v=Math.sin(a*37.53+b*13.18+c*23.79)*15349.163;return v-Math.floor(v);}
const vs=()=>({p:[],c:[],i:[]});
function v(g,x,y,z,color){g.p.push(x,y,z);g.c.push(color.r,color.g,color.b);return g.p.length/3-1;}
function mesh(root,g,name){
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(g.p,3))
  .setAttribute('color',new T.Float32BufferAttribute(g.c,3)).setIndex(g.i);
 geo.computeVertexNormals();geo.computeBoundingBox();
 const o=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.94}));
 o.name=name;root.add(o);return geo;
}
// Diagonal scars open where the slope is already steep. Shared vertices and
// buried edges keep the strata part of the existing bank, not floating rocks.
const scars=[[-71,9.6,160.1,-.09,1.3],[-52,11.7,160.6,.075,1.7],[-36.5,9.8,161.12,-.086,1.82],[-22,5.2,161.45,.043,1.05]];
const ash=C('#a7a39a'),seam=C('#655f51'),chalk=C('#c2b6a1');
export function buildRangeChalkCoppice({root,surfaceAt}){
 const rock=vs(),wood=vs(),leaf=vs(),rootSamples=[];
 const gateFloor=156;
 for(const [k,[cx,w,cz,bend,d]] of scars.entries()){
  const start=rock.p.length/3,W=40,D=18;
  for(let j=0;j<=D;j++)for(let i=0;i<=W;i++){
   const u=2*i/W-1,t=2*j/D-1,x=cx+w*u;
   const z=cz+bend*w*u+(d*t+.17*Math.sin(u*8+k))*Math.sqrt(Math.max(.06,1-u*u));
   const y=surfaceAt(x,z),edge=S(1-Math.abs(u),0,.25)*S(1-Math.abs(t),0,.25);
   const bed=.5+.5*Math.sin((y+.19*x)*5.2+Math.sin(x*1.05+k)*.53);
   const ridge=.30+bed*.22+.13*Math.sin(x*1.63+t*2);
   const expose=S(y,.9,2.7),lift=edge*ridge*expose-.095;
   const color=ash.clone().lerp(seam,.67*S(bed,.08,.39)).lerp(chalk,.4*S(bed,.52,1))
    .multiplyScalar(.82+.25*H(i,j,k)*.47+.11*Math.sin(u*6.2));
   const n=v(rock,x,y+lift,z,color);
   if(i&&j){const q=W+1;rock.i.push(n-q-1,n-1,n-q,n-q,n-1,n);}
   if((i===W/2&&j===D/2))rootSamples.push([x,y,z]);
  }
  if(rock.p.length/3-start!==(W+1)*(D+1))throw Error('Invalid Range scar topology');
 }
 const bark=C('#5f5142'),green=C('#58694a'),deep=C('#3d5140'),sun=C('#76825a');
 let stems=0,crowns=0;
 function stem(x,y,z,h,r,sway,seed){
  const off=wood.p.length/3;
  for(let j=0;j<=5;j++)for(let k=0;k<6;k++){
    const t=j/5,a=k*TAU/6,rad=r*(1-.83*t)*(.85+.28*H(k,seed));
    v(wood,x+Math.cos(a)*rad+t*t*sway,y+h*t,z+Math.sin(a)*rad+t*.12,bark.clone().multiplyScalar(.79+H(k,j,seed)*.36));
    if(j){const q=off+j*6+k,b=off+j*6+(k+1)%6;wood.i.push(q,b,b-6,q,b-6,q-6);}
  }
 }
 function crown(x,y,z,h,r,seed,lean,tint){
  const off=leaf.p.length/3,K=8;
  const shape=[[0,.05],[.19,.48],[.37,.91],[.52,1],[.68,.83],[.85,.55],[1,.045]];
  for(const [j,[t,s]] of shape.entries())for(let k=0;k<K;k++){
   const a=(k+.10*j)*TAU/K+H(seed,2)*TAU;
   const fr=r*s*(.80+.39*H(k,j,seed)+.12*Math.cos(a*3+seed));
   const color=deep.clone().lerp(tint,.26+.63*t).lerp(sun,.19*H(k,j,seed+1));
   v(leaf,x+Math.cos(a)*fr+lean*t,y+h*t,z+Math.sin(a)*fr*.86,color);
   if(j){const q=off+j*K+k,b=off+j*K+(k+1)%K;leaf.i.push(q,b,b-K,q,b-K,q-K);}
  }
  crowns++;
 }
 // Alternating clear chalk banks and ironwood/hazel groves follow the contour.
 // Each copse has its own height, asymmetric lean and a soft outer edge.
 const groves=[[-84,7,163.3,24],[-65,5.9,164.8,19],[-45.8,6.4,164.0,26],[-30.0,5.4,164.65,31],[-19.4,3.7,165.2,17]];
 for(const [k,[cx,rx,cz,total]] of groves.entries()){
  for(let i=0;i<total;i++){
   const a=i*2.39996322973+H(i,k)*.49,d=Math.sqrt((i+.5)/total)*(.74+.24*H(i,k,3));
   const x=cx+rx*d*Math.cos(a),z=cz+2.25*d*Math.sin(a)+.22*Math.sin(x*1.04);
   const y=surfaceAt(x,z);
   if(y<2.65||z<161.03||z>166.6||x<-90.3||x>-15.6)continue;
   const height=(1.4+2.75*H(i,k,4)**1.13)*(1-.31*d);
   const r=height*(.20+.104*H(i,k,8)),sway=.18+H(i,k,12)*.48;
   const tint=green.clone().lerp(sun,H(i,k,16)*.50);
   rootSamples.push([x,y,z]);stems++;
   stem(x,y-.19,z,height,r*.15,sway,41*k+i);
   crown(x+sway*.37,y+.30*height,z,height*.81,r,71*k+i,sway*.83,tint);
   for(let l=0;l<2;l++){
    const angle=TAU*(H(i,k,l+6)+l*.5);
    crown(x+sway*.32+r*.71*Math.cos(angle),y+height*(.25+.12*H(i,l,k)),
     z+r*.72*Math.sin(angle),height*(.48+.18*H(i,l,19)),r*(.54+.23*H(i,l,14)),
     i+151*k+304*l,.31*sway,tint);
   }
  }
 }
 const geometries=[mesh(root,rock,'Range chalk seams · continuous bedding'),
  mesh(root,wood,'Range coppice · rooted trunks'),mesh(root,leaf,'Range coppice · overlapping crowns')];
 const envelope=new T.Box3();for(const geo of geometries)envelope.union(geo.boundingBox);
 if(envelope.min.z<gateFloor+.75||envelope.max.z>168||envelope.min.x< -92||envelope.max.x> -14)
  throw Error('Range coppice outside protected berm');
 return {scars:scars.length,stems,crowns,rootSamples,
  triangles:geometries.reduce((n,g)=>n+g.index.count/3,0),bounds:[envelope.min.toArray(),envelope.max.toArray()],
  existingBermReused:true,nativeCollisionChanged:false,nativeFloorChanged:false};
}
