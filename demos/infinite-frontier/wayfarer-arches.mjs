import * as T from 'three';
import {height,riverX,hash} from './world.mjs';

const z=-360,centre=riverX(z),half=66,deck=Math.max(height(centre-half,z),height(centre+half,z))+2.1;
export const ford={x:centre,z,west:centre-half,east:centre+half,deck};
const L=T.MathUtils.lerp, shade=new T.Color('#8b806a'),warm=new T.Color('#b5a388'),light=new T.Color('#c1b090');
export function createWayfarerArches(){
 const P=[],I=[],C=[];
 let n=0,pierCount=0,blocks=0;
 const width=6.5,stops=Array.from({length:6},(_,i)=>centre-half+i*26.4),spring=deck-16.28;
 const tone=(k,a=0)=>shade.clone().lerp(warm,.22+.61*hash(k,19,75551)+a).multiplyScalar(.85+.22*hash(k,8,19027));
 function face(a,b,c,d,k){
  const id=P.length/3;P.push(...a,...b,...c,...d);
  for(let j=0;j<4;j++)C.push(...k.toArray());
  I.push(id,id+1,id+2,id,id+2,id+3);
 }
 function prism(q,from,to,k){
  const front=q.map(([a,b])=>[a,b,from]),back=q.map(([a,b])=>[a,b,to]);
  for(let j=1;j<q.length-1;j++){
   face(front[0],front[j],front[j+1],front[j+1],k);
   face(back[j+1],back[j],back[0],back[0],k.clone().multiplyScalar(.93));
  }
  for(let j=0;j<q.length;j++){
   const b=(j+1)%q.length;
   face(front[j],back[j],back[b],front[b],k.clone().multiplyScalar(j%2?.84:1.04));
  }
 }
 function block(x0,y0,x1,y1,zz0,zz1,k,rough=.12){
  const w=x1-x0,h=y1-y0,e=Math.min(w*.20,h*.17,rough);
  const q=[[x0+e,y0],[x1-e,y0],[x1,y0+e],[x1-.012,y1-e],[x1-e,y1],[x0+e,y1],[x0,y1-e],[x0,y0+e]];
  prism(q,zz0,zz1,k);
 }
 for(const [i,x] of stops.entries()){
  let foot=Infinity;
  for(const dx of [-2.4,0,2.4])for(const dz of [-4.0,0,4.0])foot=Math.min(foot,height(x+dx,z+dz));
  const bottom=Math.min(foot-.47,spring-.68),top=spring+1.3;
  const rows=Math.ceil((top-bottom)/1.42);
  for(let j=0;j<rows;j++){
   const a=j/rows,b=(j+1)/rows,y0=L(bottom,top,a),y1=L(bottom,top,b);
   const foot=3.33+(j<2?.29:0)-a*.72,depth=4.82-a*.74;
   const q=[x-foot,x-.89-.28*(j%2),x+1.05-.21*(j%2),x+foot];
   for(let r=0;r<3;r++){
    block(q[r]+.021,y0+.018,q[r+1]-.021,y1-.018,z-depth,z+depth,tone(i*707+j*49+r));blocks++;
   }
  }
  // From the impost to the deck, lock each neighboring spandrel into
  // a continuous pier head instead of giving it a visible vertical seam.
  for(let yy=spring+1.13,j=0;yy<deck-.66;yy+=1.34,j++){
   const hi=Math.min(deck-.63,yy+1.355);
   block(x-1.48,yy,x+1.48,hi,z-3.16,z+3.16,tone(9091+i*57+j));blocks++;
  }
  pierCount++;
 }
 for(let j=0;j<5;j++){
  const x1=stops[j],x2=stops[j+1],mid=(x1+x2)/2,a=(x2-x1)/2-2.55;
  const h=11.78,theta=k=>k*Math.PI/38;
  function at(k,d=0){const v=theta(k);return [mid+Math.cos(v)*(a+d),spring+Math.sin(v)*(h+d)];}
  for(let k=0;k<38;k++){
   const first=at(k),last=at(k+1),upper=at(k,1.28),next=at(k+1,1.28);
   prism([first,last,next,upper],z-3.32,z+3.32,tone(2000+j*71+k,.13));blocks++;
   const top=deck-.66;
   prism([upper,next,[next[0],top],[upper[0],top]],z-3.12,z+3.12,tone(3000+j*71+k));blocks++;
  }
  for(let k=0;k<17;k++){
   const A=L(x1,x2,k/17),B=L(x1,x2,(k+.98)/17);
   block(A,deck-.78,B,deck-.24,z-width*.51,z+width*.51,tone(4000+j*70+k,.10));blocks++;
   for(const side of [-1,1]){
    const q=z+side*2.94;
    block(A+.013,deck-.24,B-.015,deck+.64,q-.14,q+.14,tone(5000+j*71+k,.22));blocks++;
   }
  }
  for(const end of [x1,x2]){
   for(const side of [-1,1]){
    const q=z+side*2.96;
    block(end-.35,deck-.16,end+.35,deck+1.24,q-.30,q+.30,light.clone());
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.89,side:T.DoubleSide});
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 archP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\narchP=position;');
  s.fragmentShader=`varying vec3 archP;
 float ah(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.27);return fract((q.x+q.y)*q.z);}
 float an(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(ah(i),ah(i+vec2(1,0)),u.x),mix(ah(i+vec2(0,1)),ah(i+1.),u.x),u.y);}
 `+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 vec2 p=vec2(archP.x+archP.z*.34,archP.y);
 float stain=an(p*vec2(.17,.49)),crop=an(p*vec2(.72,1.38));
 float pix=max(length(dFdx(p)),length(dFdy(p))),grain=(an(p*8.0)-.5)*(1.-smoothstep(.07,.3,pix));
 diffuseColor.rgb*=.78+.26*stain+.18*crop+.2*grain;
 `);
 };
 m.customProgramCacheKey=()=>'frontier-river-arches-1';
 const mesh=new T.Mesh(g,m);mesh.name='The Wayfarer arches at the river notch';mesh.castShadow=true;mesh.receiveShadow=true;
 return {mesh,receipt:{spanMetres:132,vaults:5,piers:pierCount,blocks,terrainSampledSeats:pierCount*9,generatedIndependently:true,sceneryOnly:true}};
}
