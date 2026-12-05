import * as T from 'three';
import {runoffPoint,applyRunoffShader} from './wash-runoff.mjs';
const bands=[-1,-.90,-.70,-.53,-.31,0,.31,.53,.70,.90,1];
const cut=[0,.136,.281,.428,.573,.72,.842,.961];
const warm=new T.Color('#706d60'), cold=new T.Color('#59635d');
const fit=(a,b,t)=>a+(b-a)*t;
const rough=(a,b)=>Math.sin(a*126.78+b*331.93)*.64+Math.sin(a*413.28-b*56.8)*.36;
export function stoneRillGeometry(){
 const xyz=[],rgb=[],ix=[];
 for(let j=0;j<cut.length-1;j++){
  const start=xyz.length/3;
  for(let i=0;i<=12;i++){
   const f=fit(cut[j]+(j?.0012:0),cut[j+1]-.0012,i/12);
   const [x,z]=runoffPoint(f),[l,k]=runoffPoint(f-.014),[r,s]=runoffPoint(f+.014);
   const norm=Math.hypot(r-l,s-k),nx=(s-k)/norm,nz=-(r-l)/norm;
   const width=(.172+.008*Math.cos(j*4.87))*T.MathUtils.lerp(1,.68,T.MathUtils.smoothstep(f,.76,.96));
   const color=warm.clone().lerp(cold,.28+.22*Math.cos(j*1.82));
   for(let b=0;b<bands.length;b++){
    const q=bands[b],a=Math.abs(q);
    const w=q*width+rough(f,q)*.003*Math.sin(a*1.8);
    // Shallow concave throat, rounded cut shoulder and fully buried toe.
    const shoulder=T.MathUtils.smoothstep(a,.19,.69);
    const toe=T.MathUtils.smoothstep(a,.75,1);
    const top=.0797+(.014-.004*f)*shoulder-.034*toe-.0017*f;
    const y=top+rough(f,q)*.00066+(i===0||i===12?-.0005:0);
    xyz.push(x+w*nx,y,z+w*nz);
    const c=(.98+.08*rough(f,q))*(1-.13*toe);
    rgb.push(color.r*c,color.g*c,color.b*c);
    if(i&&b){
     const p=start+i*bands.length+b;
     ix.push(p-bands.length-1,p-1,p-bands.length,p-1,p,p-bands.length);
    }
   }
  }
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 g.setIndex(ix);g.computeVertexNormals();g.computeBoundingBox();
 return g;
}
export function installStoneRill(scene,clock){
 const g=stoneRillGeometry();
 const m=new T.MeshStandardMaterial({name:'Chisel-dressed drain blocks',vertexColors:true,roughness:.88});
 m.customProgramCacheKey=()=> 'rook-stone-rill-1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 rookFlag;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n rookFlag=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=`varying vec3 rookFlag;
  float rkStoneHash(vec3 q){q=fract(q*.1031);q+=dot(q,q.zxy+31.37);return fract((q.x+q.z)*q.y);}
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 rs=rookFlag;
   float chisel=sin(rs.x*218.3+rs.z*78.+sin(rs.z*44.)*2.);
   float chip=rkStoneHash(floor(rs*vec3(218.,140.,189.)));
   float grains=1.-smoothstep(.005,.034,max(length(dFdx(rs)),length(dFdy(rs))));
   diffuseColor.rgb*=1.+grains*(.14*(chip-.5)+.045*chisel);
  `);
  applyRunoffShader(s,clock);
 };
 const stones=new T.Mesh(g,m);
 stones.name='Seven fitted washstand rill stones';stones.receiveShadow=true;
 scene.add(stones);
 return {blocks:cut.length-1,triangles:g.index.count/3,drainApproach:[...runoffPoint(cut.at(-1))],
  bounds:[g.boundingBox.min.toArray(),g.boundingBox.max.toArray()],visualOnly:true};
}
