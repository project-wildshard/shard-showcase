import * as T from 'three';
import {batch,pipe,rod} from '../rook-parade/kit.mjs';
const left=-3.52,right=3.52,panels=11;
const pi=Math.PI,tau=pi*2;
export const awningShape=Object.freeze({left,right,panels});
export function awningDatum(x,t){
 const s=(x-left)/(right-left),p=s*panels;
 const tension=.012+.025*Math.sin(p*pi)**2;
 const bow=(.012*Math.sin(s*pi*3.4+.7)+.006*Math.sin(s*tau*12.3))*Math.sin(t*pi);
 return [x,.403-.363*t-.135*t*t-tension*Math.sin(t*pi)+bow,.045+1.302*t];
}
export function joinedCloth(hem=false){
 const p=[],uv=[],indices=[],N=111,rows=hem?8:18;
 for(let j=0;j<=rows;j++)for(let i=0;i<N;i++){
  const s=i/(N-1),t=j/rows,x=left+s*(right-left);
  const [a,y,z]=awningDatum(x,hem?1:t),fold=Math.sin(s*tau*panels);
  p.push(a,hem?y-t*(.192+.007*fold+.007*Math.sin(s*tau*4.3+.32)):y,hem?z+t*(.013+.007*fold):z);
  uv.push(s,t);
  if(i&&j){const k=j*N+i;indices.push(k-N-1,k-1,k-N,k-1,k,k-N);}
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setIndex(indices);g.computeVertexNormals();g.computeBoundingBox();return g;
}
function dye(hem){
 const material=new T.MeshStandardMaterial({name:hem?'Stitched hem of shared canopy':'Oilcloth over both work bays',color:'#657568',roughness:.89,side:T.DoubleSide});
 material.customProgramCacheKey=()=>`rook-sewn-canopy-${hem?1:0}`;
 material.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 rookClothUv;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n rookClothUv=uv;');
  const shader=`
   vec2 cloth=rookClothUv;
   float panel=cloth.x*11.;
   float nearSeam=min(fract(panel),1.-fract(panel));
   float seam=1.-smoothstep(.008,.037,nearSeam);
   float panelFade=.5+.5*sin(floor(panel)*3.618+.31);
   float used=.5+.5*sin(cloth.x*41.4+sin(cloth.y*27.)*1.9+cloth.y*23.);
   float threadFade=1.-smoothstep(.011,.052,max(length(dFdx(cloth)),length(dFdy(cloth))));
   float yarn=sin(cloth.x*1668.)*sin(cloth.y*460.);
   diffuseColor.rgb*=.88+.16*panelFade+.065*used-.19*seam+.065*yarn*threadFade;
   ${hem?`float tape=smoothstep(.692,.722,cloth.y)*(1.-smoothstep(.777,.812,cloth.y));
    tape+=.68*smoothstep(.835,.854,cloth.y)*(1.-smoothstep(.896,.923,cloth.y));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.25,.20,.112)*(.84+.14*used),tape*.77);
   `:''}
  `;
  s.fragmentShader='varying vec2 rookClothUv;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+shader);
 };
 return material;
}
export function buildJoinedCanopy(){
 const root=new T.Group(),structure=new T.Group();
 const iron=new T.MeshStandardMaterial({color:'#514743',roughness:.75,metalness:.49});
 const ties=new T.MeshStandardMaterial({color:'#92765a',roughness:.71,metalness:.52});
 for(const hem of [false,true]){
  const o=new T.Mesh(joinedCloth(hem),dye(hem));o.name=hem?'Single stitched valance':'Continuous sloped cloth';
  o.castShadow=o.receiveShadow=true;root.add(o);
 }
 rod(structure,iron,[-3.55,-.087,1.334],[3.55,-.087,1.334],.025,.025,12);
 rod(structure,iron,[-3.52,.385,.058],[3.52,.385,.058],.023,.023,10);
 for(const x of [-3.36,-1.54,1.12,3.35]){
  // A short triangular arm climbs from a fixed wall cleat to the front stay.
  // Attach only at masonry piers; nothing in either workshop opening.
  pipe(structure,iron,[[x,-.434,.081],[x,-.374,.299],[x,-.238,.78],[x,-.086,1.334]],.019,10);
  for(const y of [-.378,-.442])rod(structure,ties,[x,y,.047],[x,y,.104],.020,.020,8);
  pipe(structure,iron,[awningDatum(x,.04),awningDatum(x,.38),awningDatum(x,.71),awningDatum(x,.97)].map(([a,y,z])=>[a,y-.013,z]),.013,14);
 }
 for(const x of [left,right]){
  pipe(structure,ties,Array.from({length:11},(_,i)=>awningDatum(x,i/10)),.008,20);
  rod(structure,ties,[x-.025,-.086,1.333],[x+.025,-.086,1.333],.033,.033,8);
 }
 const metal=batch(structure);metal.name='Shared canopy stays';root.add(metal);
 root.name='Rook shared forge-and-repair canopy';
 root.userData.canopy={spanM:right-left,boltStays:4,panels,cover:[[-1.10,1.10],[1.10,3.36]],visualOnly:true};
 return root;
}
