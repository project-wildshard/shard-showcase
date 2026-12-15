import {coatColdwaterAshlar} from './frostglass-harbor-stone.mjs';
import * as T from 'three';
import {coldwaterStep,coldwaterAt,frostglassLocal} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatFrostglassMarketWood} from './frostglass-market-surfaces.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),UP=V(0,1,0);
const origin=coldwaterStep(220),begin=195,end=269;
const hash=(a,b)=>{const k=Math.sin(a*27.87+b*119.52)*40921.7;return k-Math.floor(k);};
function point(d,off){
 const p=coldwaterStep(d),q=coldwaterStep(d+.28),a=coldwaterStep(d-.28);
 const dx=q.x-a.x,dz=q.z-a.z,k=1/Math.hypot(dx,dz),x=p.x+off*dz*k,z=p.z-off*dx*k;
 return V(x-origin.x,groundAtWalk(x,z),z-origin.z);
}
const rel=(d,off,height)=>{const p=point(d,off);p.y+=height;return p;};
const wallSide=d=>-6.25-.68*Math.sin((d-196)*.078)-2.8*Math.exp(-(((d-216)/9)**2));
export const coldwaterOverlookNear=(x,z)=>Math.hypot(x-origin.x,z-origin.z)<920;
export function coldwaterOverlookClear(x,z){
 const {s,v}=frostglassLocal(x,z),a=coldwaterAt(s,v);
 if(!a||a.arc<begin||a.arc>end||a.d<5||a.d>17)return true;
 const p=point(a.arc,0),edge=point(a.arc,wallSide(a.arc)),q=V(x-origin.x,0,z-origin.z);
 const k=edge.clone().sub(p);k.y=0;
 const off=-q.sub(p).dot(k)/k.length(),wall=wallSide(a.arc);
 return Math.abs(off-wall)>.34&&(a.arc<239||a.arc>256||off>wall-1.4);
}
export function buildColdwaterOverlook(){
 const root=new T.Group();root.position.copy(V(origin.x,0,origin.z));
 const positions=[],colors=[],items=[],lightP=[],lightC=[];
 const rect=new T.Object3D();
 const stone=['#6b7772','#85847a','#918b76','#706963','#778281','#9b947e','#626869'].map(C);
 const dark=C('#3a3830'),lacquer=C('#884635'),cedar=C('#503129'),cap=C('#aaa38a'),plaster=C('#c5ad83'),tile=C('#864735');
 const pots=C('#736154'),olive=C('#536141'),leaf=C('#758049'),amber=C('#ffc073');
 function face(a,b,c,t){
  positions.push(...a.toArray(),...b.toArray(),...c.toArray());
  for(let i=0;i<3;i++)colors.push(t.r,t.g,t.b);
 }
 function quad(a,b,c,d,t){face(a,b,c,t);face(a,c,d,t);}
 function box(p,scale,col,rotation=new T.Quaternion(),kind=0){items.push({p,scale,col,rotation,kind});}
 function beam(a,b,w,d,color,kind=0){
  const k=b.clone().sub(a);if(k.lengthSq()<1e-6)return;
  box(a.clone().lerp(b,.5),V(w,k.length(),d),color,new T.Quaternion().setFromUnitVectors(UP,k.clone().normalize()),kind);
 }
 function horizontal(a,b,h,w,color,kind=0){
  const k=b.clone().sub(a),n=k.length();if(n<1e-6)return;
  const rot=new T.Quaternion().setFromAxisAngle(UP,Math.atan2(-k.z,k.x));
  box(a.clone().lerp(b,.5),V(n,h,w),color,rot,kind);
 }
 const mortar=C('#494b43');let blocks=0,panels=0,greenery=0,luminaires=0;
 // Two-level retaining edge. The apron stays flush to the walk, with a dark bed under the brightly capped masonry.
 for(let d=begin;d<end;d+=.66){
  const e=Math.min(end,d+.66),w=wallSide(d),ww=wallSide(e),u=rel(d,w-.04,.79),v=rel(e,ww-.04,.79);
  const low=rel(d,w-.04,-1.32),lo2=rel(e,ww-.04,-1.32);
  quad(low,lo2,v,u,mortar);
  const a=rel(d,w+.41,.028),b=rel(e,ww+.41,.028),c=rel(e,-2.22,.026),f=rel(d,-2.22,.026);
  quad(a,b,c,f,stone[3].clone().lerp(stone[1],.33+.38*hash(d,3)));
  panels++;
 }
 for(let row=0;row<6;row++){
  for(let d=begin+(row%2)*.26;d<end;){
   const l=.35+.84*hash(d,row),e=Math.min(end,d+l),a=d+.016,b=e-.016;
   if(b<=a)break;
   const w=wallSide(a),ww=wallSide(b),y=-1.21+row*.354,v=y+.337,m=(a+b)*.5;
   const tone=stone[Math.floor(hash(m,row+8)*stone.length)].clone().multiplyScalar(.83+.26*hash(m,row+45));
   const p=rel(a,w+.044,y+.035),q=rel(b,ww+.044,y+.026),r=rel(b,ww+.044,v-.035),s=rel(a,w+.044,v-.028),k=rel(m,wallSide(m)+.101,v-.11);
   face(p,q,k,tone);face(q,r,k,tone.clone().multiplyScalar(.88));face(r,s,k,tone.clone().multiplyScalar(1.06));face(s,p,k,tone);
   if(row===5){
    const l=rel(a,w+.21,v+.10),r=rel(b,ww+.21,v+.10),f=rel(b,ww-.26,v+.10),g=rel(a,w-.26,v+.10);
    quad(l,r,f,g,cap.clone().multiplyScalar(.87+.26*hash(m,77)));
    quad(l,rel(a,w+.21,v-.07),rel(b,ww+.21,v-.07),r,tone);
   }
   blocks++;d=e;
  }
 }
 // Offset seat niches and plants give the repeated stone a human scale. Warm
 // lights sit below eye-level so the islands keep their clear silhouette.
 for(const d of [198,204,211,218,226,234,258,265]){
  const w=wallSide(d),a=rel(d,w+.16,.96),base=rel(d,w+.11,.62);
  beam(base,a,.125,.11,lacquer);
  for(const shift of [-.16,.16])beam(rel(d+shift,w+.23,.96),rel(d+shift,w+.23,1.43),.052,.052,cedar);
  horizontal(rel(d-.22,w+.23,.97),rel(d+.22,w+.23,.97),.075,.30,dark);
  horizontal(rel(d-.25,w+.23,1.42),rel(d+.25,w+.23,1.42),.11,.36,dark);
  const p=rel(d,w+.26,1.19),q=V(.125,.19,.10);
  for(const [x,y,z] of [[-1,-1,1],[1,-1,1],[1,1,1],[-1,-1,1],[1,1,1],[-1,1,1],[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,-1,-1],[1,1,-1],[-1,1,-1]]){lightP.push(p.x+x*q.x,p.y+y*q.y,p.z+z*q.z);lightC.push(amber.r,amber.g,amber.b);}
  luminaires++;
 }
 for(let i=0;i<51;i++){
  const d=begin+.8+hash(i,34)*(end-begin-1.8),w=wallSide(d);
  if(d>237&&d<255)continue;
  const a=rel(d,w-1.0-hash(i,29)*2.3,.03);
  for(let j=0;j<9;j++){
   const k=j*2.4+i,dx=Math.cos(k),dz=Math.sin(k),l=.30+hash(i,j)*.58,n=.018+hash(j,i)*.032;
   const b=a.clone().add(V(dx*l,l*.54,dz*l)),c=a.clone().lerp(b,.61).add(V(-dz*n,.052,dx*n)),f=a.clone().lerp(b,.61).add(V(dz*n,.052,-dx*n));
   face(a,c,b,olive);face(a,b,f,leaf);
  }
  greenery++;
 }
 // Roofed lookout on the *far* bay side of the parapet. Leave the approach
 // open for twenty metres before the gallery so the arch appears first.
 const D=247.1,A=point(D,wallSide(D)-5.2),B=point(D+.5,wallSide(D+.5)-5.2),heading=B.clone().sub(A);heading.y=0;heading.normalize();
 const side=V(-heading.z,0,heading.x);
 const local=(x,y,z)=>A.clone().addScaledVector(heading,x).addScaledVector(side,z).add(V(0,y,0));
 const rot=new T.Quaternion().setFromAxisAngle(UP,Math.atan2(-heading.z,heading.x));
 const part=(x,y,z,w,h,d,c,k=0)=>box(local(x,y,z),V(w,h,d),c,rot,k);
 let solid=-1;
 for(const x of [-8,8])for(const z of [-3.8,3.8]){const p=local(x,0,z);solid=Math.min(solid,groundAtWalk(p.x+origin.x,p.z+origin.z)-A.y);}
 part(0,(solid+.30)/2,0,16.5,.30-solid,7.55,stone[0],1);
 part(0,.22,0,16.8,.22,7.82,cap,1);
 part(0,2.35,2.85,14.9,4.2,.28,plaster,1);
 for(const x of [-7.3,-4.8,-2.4,0,2.4,4.8,7.3])for(const z of [-3.15,3.15]){
  part(x,2.36,z,.21,4.08,.21,lacquer);
  part(x,.50,z,.36,.30,.36,stone[4],1);
  part(x,4.17,z,.41,.32,.48,cedar);
  for(const d of [-1,1])beam(local(x,3.62,z),local(x+.5*d,4.25,z),.13,.13,cedar);
 }
 for(const z of [-3.15,3.15]){
  part(0,4.33,z,15.5,.31,.31,lacquer);
  part(0,.98,z,14.9,.13,.28,dark);
 }
 for(const x of [-5.8,-3.5,-1.15,1.15,3.5,5.8]){
  part(x,2.82,2.66,1.1,1.19,.10,dark);
  for(const t of [-.31,0,.31])part(x+t,2.82,2.56,.067,1.17,.09,lacquer);
  part(x,2.13,2.49,1.26,.115,.30,cedar);
 }
 function roof(x,z){
  const ax=Math.abs(x),az=Math.abs(z),end=Math.max(0,ax-.65);
  return local(x*8.55,4.25+2.58*(1-az**.77)*(1-1.67*end)+.57*ax**5*az**2,z*(4.35-.66*end));
 }
 for(let i=0;i<45;i++)for(let j=0;j<24;j++){
  const a=-1+i/22.5,b=-1+j/12,u=1/22.5,v=1/12;
  const p=roof(a,b),q=roof(a+u,b),r=roof(a+u,b+v),s=roof(a,b+v);
  quad(p,q,r,s,tile.clone().multiplyScalar(.81+.29*hash(i,j)+.09*(i%2)));
 }
 for(const x of [-1,1])for(let j=0;j<12;j++)beam(roof(x,-1+j/6),roof(x,-1+(j+1)/6),.15,.17,cedar);
 for(const z of [-1,1])for(let i=0;i<22;i++)beam(roof(-1+i/11,z),roof(-1+(i+1)/11,z),.16,.18,lacquer);
 for(let i=0;i<22;i++)beam(roof(-1+i/11,0),roof(-1+(i+1)/11,0),.23,.20,dark);
 for(const x of [-5.3,-2.7,2.7,5.3]){
  part(x,3.67,-3.08,1.11,.86,.06,lacquer);
  part(x,3.55,-3.12,1.1,.058,.065,cap);
  part(x,3.37,-3.12,.55,.08,.065,cap);
 }
 const geometry=(pos,col)=>{const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();g.computeBoundingSphere();return g;};
 const g=geometry(positions,colors),mat=coatColdwaterAshlar(new T.MeshStandardMaterial({vertexColors:true,roughness:.90,side:T.DoubleSide}),{weight:.84});
 const masonry=new T.Mesh(g,mat);masonry.receiveShadow=true;masonry.castShadow=true;root.add(masonry);
 const lg=geometry(lightP,lightC),lm=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 root.add(new T.Mesh(lg,lm));
 const bg=new T.BoxGeometry(),bm=new T.MeshStandardMaterial({roughness:.83});coatFrostglassMarketWood(bm);
 bg.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(Float32Array.from(items,a=>a.kind),1));
 const mesh=new T.InstancedMesh(bg,bm,items.length);
 items.forEach((a,i)=>{rect.position.copy(a.p);rect.quaternion.copy(a.rotation);rect.scale.copy(a.scale);rect.updateMatrix();mesh.setMatrixAt(i,rect.matrix);mesh.setColorAt(i,a.col);});
 mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere();root.add(mesh);
 return {root,receipt:{apronMetres:end-begin,stoneBlocks:blocks,settPanels:panels,plants:greenery,lanterns:luminaires,galleryRoofs:1,draws:3},dispose(){mesh.dispose();[g,mat,lg,lm,bg,bm].forEach(a=>a.dispose());}};
}
