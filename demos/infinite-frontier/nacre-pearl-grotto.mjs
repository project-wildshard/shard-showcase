import * as T from 'three';
import {NACRE_GROTTO,grottoSeat,grottoField,grottoAxis} from './nacre-grotto-field.mjs';
import {groundAtWalk,noise} from './world.mjs';
const stoneDark=new T.Color('#676e66'), limestone=new T.Color('#c9c2a9'),stain=new T.Color('#829385');
const boxes=[[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];
const tets=[[0,5,1,6],[0,1,2,6],[0,2,3,6],[0,3,7,6],[0,7,4,6],[0,4,5,6]];
export function buildPearlGrotto(){
 const O=NACRE_GROTTO,base=groundAtWalk(O.x,O.z),root=new T.Group();
 root.position.set(O.x,base,O.z);root.name='Nacre · Pearl Grotto';
 const X=92,Y=28,Z=38,xMin=-59.5,yMin=-5.6,zMin=-23,step=1.29;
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
   const seam=.5+.5*Math.sin(x*.151+z*.085+y*1.33+1.8*noise(x*.29,z*.47-y*.11,5773));
   pigment.multiplyScalar((.83+.23*noise(x*.33,z*.27+y*.28,5763)+.15*seam)*(1.-.27*inlet));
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
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec3 nacreCavePos;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n nacreCavePos=position;');
  sh.fragmentShader=`varying vec3 nacreCavePos;
   float grottoH(vec2 q){vec3 p=fract(q.xyx*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
   float grottoN(vec2 q){vec2 p=floor(q),w=fract(q);w=w*w*(3.-2.*w);return mix(mix(grottoH(p),grottoH(p+vec2(1.,0.)),w.x),mix(grottoH(p+vec2(0.,1.)),grottoH(p+1.),w.x),w.y);}
  `+sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec3 p=nacreCavePos;
   vec2 q=p.xz*.59+vec2(p.y*.21,-p.y*.38);
   float grains=grottoN(q*vec2(4.23,3.31));
   float striation=sin(p.y*2.65+.54*p.x+.39*p.z+3.4*grottoN(q*1.51));
   float waterline=1.-smoothstep(1.10,8.35,p.y+2.6*grottoN(q*.11));
   float staining=grottoN(q*vec2(1.14,.195)-17.5);
   float textureFoot=max(length(dFdx(p)),length(dFdy(p)));
   float detail=1.-smoothstep(.175,1.33,textureFoot);
   diffuseColor.rgb*=.85+.21*staining+detail*(.10*striation+.12*grains);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.74,.91,1.13),waterline*(.19+.22*staining));
   roughnessFactor*=1.-.31*waterline*staining;
   vec3 ux=dFdx(-vViewPosition),uz=dFdy(-vViewPosition),r1=cross(uz,normal),r2=cross(normal,ux);
   float k=dot(ux,r1),micro=detail*(grains*.09+striation*.064);
   if(abs(k)>.0000001)normal=normalize(abs(k)*normal-sign(k)*(dFdx(micro)*r1+dFdy(micro)*r2));
  `);
 };
 const mesh=new T.Mesh(g,mat);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
 return {root,base,receipt:{grottoRockFaces:P.length/9,volumeSampleSpacing:step,passageAxisMetres:95,sideChambers:3,calcitePendants:6},
  dispose(){g.dispose();mat.dispose();}};
}
