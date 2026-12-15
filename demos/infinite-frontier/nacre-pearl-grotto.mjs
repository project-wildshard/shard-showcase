import * as T from 'three';
import {NACRE_GROTTO,grottoSeat,grottoField,grottoAxis} from './nacre-grotto-field.mjs';
import {groundAtWalk,noise} from './world.mjs';
const stoneDark=new T.Color('#676e66'), limestone=new T.Color('#c9c2a9'),stain=new T.Color('#829385');
const boxes=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];
const tets=[[0,5,1,6],[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6]];
export function buildPearlGrotto(){
 const O=NACRE_GROTTO,base=groundAtWalk(O.x,O.z),root=new T.Group();
 root.position.set(O.x,base,O.z);root.name='Nacre · Pearl Grotto';
 const X=78,Y=24,Z=31,xMin=-58,yMin=-6,zMin=-22,step=1.45;
 const values=new Float32Array((X+1)*(Y+1)*(Z+1)),at=(x,y,z)=>x+(X+1)*(y+(Y+1)*z);
 for(let z=0;z<=Z;z++)for(let y=0;y<=Y;y++)for(let x=0;x<=X;x++)values[at(x,y,z)]=grottoField(xMin+x*step,yMin+y*step,zMin+z*step);
 const P=[],C=[],N=[];
 const gradient=(x,y,z)=>new T.Vector3(
   grottoField(x+.11,y,z)-grottoField(x-.11,y,z),grottoField(x,y+.11,z)-grottoField(x,y-.11,z),grottoField(x,y,z+.11)-grottoField(x,y,z-.11)).normalize();
 function corner(x,y,z){
  const x0=xMin+x*step,y0=yMin+y*step,z0=zMin+z*step;
  return {x:x0,y:y0,z:z0,s:values[at(x,y,z)]};
 }
 function rim(A,B){
  const t=A.s/(A.s-B.s);
  return new T.Vector3(A.x+(B.x-A.x)*t,A.y+(B.y-A.y)*t,A.z+(B.z-A.z)*t);
 }
 const q0=grottoSeat(0,0),qu=grottoSeat(1,0),qv=grottoSeat(0,1);
 function tri(a,b,c){
  const normal=gradient((a.x+b.x+c.x)/3,(a.y+b.y+c.y)/3,(a.z+b.z+c.z)/3);
  if(new T.Vector3().subVectors(b,a).cross(new T.Vector3().subVectors(c,a)).dot(normal)<0)[b,c]=[c,b];
  for(const p of [a,b,c]){
   const {x,y,z}=p,q=grottoSeat(x,z),n=gradient(x,y,z);
   P.push(q.x-O.x,y,q.z-O.z);
   N.push(n.x*(qu.x-q0.x)+n.z*(qv.x-q0.x),n.y,n.x*(qu.z-q0.z)+n.z*(qv.z-q0.z));
   const broad=noise(x*.119,z*.163+y*.084,5761),band=.5+.5*Math.sin(y*.64+.11*x-.16*z+3.3*broad),
    shell=Math.min(1,Math.abs(z-grottoAxis(x))/6.8),inlet=(Math.max(0,1-Math.abs(x)/44))*(1-shell**5)*.73;
   const pigment=stoneDark.clone().lerp(limestone,.43+.34*band+.23*broad).lerp(stain,.19*(1-band)*broad);
   pigment.multiplyScalar((.84+.23*noise(x*.33,z*.27+y*.28,5763))*(1.-.48*inlet));
   C.push(...pigment.toArray());
  }
 }
 for(let z=0;z<Z;z++)for(let y=0;y<Y;y++)for(let x=0;x<X;x++){
  const cell=boxes.map(([i,j,k])=>corner(x+i,y+j,z+k));
  if(cell.every(q=>q.s>=0)||cell.every(q=>q.s<0))continue;
  for(const ids of tets){
   const inside=[],outside=[];for(const id of ids)(cell[id].s<0?inside:outside).push(cell[id]);
   if(!inside.length||!outside.length)continue;
   if(inside.length===1){const a=inside[0];tri(rim(a,outside[0]),rim(a,outside[1]),rim(a,outside[2]));}
   else if(outside.length===1){const a=outside[0];tri(rim(a,inside[0]),rim(a,inside[1]),rim(a,inside[2]));}
   else{
    const [i,j]=inside,[a,b]=outside,p=rim(i,a),q=rim(i,b),r=rim(j,a),s=rim(j,b);tri(p,q,r);tri(q,s,r);
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setAttribute('normal',new T.Float32BufferAttribute(N,3));
 g.computeBoundingSphere();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide});
 const mesh=new T.Mesh(g,mat);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
 return {root,base,receipt:{grottoRockFaces:P.length/9,voxelSpacing:step,passageAxisMetres:95},
  dispose(){g.dispose();mat.dispose();}};
}
