import * as T from 'three';
const R=(a,b,c=2)=>{const q=Math.sin(.948+a*69.91+b*92.11+c*23.19)*47993.275;return q-Math.floor(q);};
const C=x=>new T.Color(x),V=(x,y,z)=>new T.Vector3(x,y,z);
const tau=Math.PI*2;
function groundMat(old,wet){
 const v=old.clone();
 v.customProgramCacheKey=()=>old.customProgramCacheKey()+'/range-garden-island-rich-v2-'+(wet?'inner':'outer');
 v.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  s.vertexShader='varying vec3 islandWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nislandWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=`varying vec3 islandWorld;
float isHash(vec2 p){vec3 b=fract(p.xyx*vec3(.1134,.1191,.1567));b+=dot(b,b.yxz+16.27);return fract((b.x+b.y)*b.z);}
float isNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(isHash(i),isHash(i+vec2(1.,0.)),f.x),mix(isHash(i+vec2(0.,1.)),isHash(i+vec2(1.)),f.x),f.y);}
`+s.fragmentShader.replace('#include <alphamap_fragment>',`#include <alphamap_fragment>
 {
 vec2 pos=islandWorld.xz;
 float f=max(length(dFdx(pos)),length(dFdy(pos)));
 float islandPatch=isNoise(pos*.46)+.31*isNoise(pos*1.23);
 float comb=isNoise(vec2(pos.x*.6+pos.y*.19,pos.y*4.2-pos.x*.18));
 float grain=isNoise(pos*32.);
 vec3 base=mix(vec3(.18,.225,.112),vec3(.31,.306,.179),smoothstep(.37,1.04,islandPatch));
 ${wet?'base*=vec3(.78,.88,.79);':'base*=vec3(1.08,1.00,.89);'}
 diffuseColor.rgb=mix(diffuseColor.rgb,base,.76);
 diffuseColor.rgb*=.89+.23*comb+(.22*(grain-.5))*(1.-smoothstep(.008,.056,f));
 }
`);
 };
 return v;
}
function form(k){
 const P=[],F=[],K=[];
 const colors=k===0?['#6f8048','#465c3c','#899353','#918c52']:k===1?['#365b43','#668353','#7d945d','#5d7c51']:['#7c8250','#586846','#a89965','#9c8d59'];
 const tones=colors.map(C);
 function vert(x,y,z,col){const a=P.length/3;P.push(x,y,z);K.push(col.r,col.g,col.b);return a;}
 function tube(a,b,dx,dz,w,col){const n=P.length/3;vert(a[0]-dx*w,a[1],a[2]-dz*w,col);vert(a[0]+dx*w,a[1],a[2]+dz*w,col);vert(b[0]-dx*w*.55,b[1],b[2]-dz*w*.55,col);vert(b[0]+dx*w*.55,b[1],b[2]+dz*w*.55,col);F.push(n,n+1,n+2,n+2,n+1,n+3);}
 for(let j=0;j<(k===0?19:k===1?12:14);j++){
  const a=j*2.399963+.50*R(j,k),dx=Math.cos(a),dz=Math.sin(a),r=.04+.235*R(j,k,11);
  const sx=dx*r,sz=dz*r,h=(k===0?.17:k===1?.23:.40)+R(j,k,7)*(k===2?.34:.26),dr=.09+.27*R(j,k,9);
  const w=(k===1?.023:.016)+.014*R(j,k,12);
  const c=tones[Math.floor(R(j,k,4)*tones.length)];
  let p=null;
  for(let m=0;m<=7;m++){
   const u=m/7,g=u*u;
   const q=[sx+dx*dr*g,h*u-(k===1?.22:.09)*g*g,sz+dz*dr*g];
   if(p)tube(p,q,dz,-dx,w*(1.-u*.95)*(k===1?Math.sin(.4+2.7*u):1.),c.clone().multiplyScalar(.73+.33*u));
   p=q;
  }
  if(k===1&&j%2===0){
   const o=[p[0],p[1]+.056,p[2]];
   tube(p,o,dz,-dx,.004,tones[0]);
   const n=vert(...o,C('#d3b98f'));
   for(let p0=0;p0<7;p0++){
    const a0=a+tau*p0/7,rr=.018+.016*R(j,p0,k);
    const l=vert(o[0]+rr*Math.cos(a0),o[1]+.006,o[2]+rr*Math.sin(a0),C(p0%2===0?'#d9cfa7':'#c8b99b'));
    const e=vert(o[0]+rr*.88*Math.cos(a0+.41),o[1]+.005,o[2]+rr*.88*Math.sin(a0+.41),C('#d6cb9e'));
    F.push(n,l,e);
   }
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(K,3)).setIndex(F);
 g.computeVertexNormals();g.computeBoundingSphere();return g;
}
export function buildRangeMeadowIslands(scene,base){
 const grass=base.getObjectByName('inferred_garden_loop_and_three_planted_meadow_islands');
 const moss=base.getObjectByName('inferred_garden_loop_and_three_planted_meadow_islands_1');
 const paths=base.getObjectByName('inferred_garden_loop_and_three_planted_meadow_islands_2');
 if(!grass?.isMesh||!moss?.isMesh||!paths?.isMesh)throw Error('Missing verified Range planted islands');
 const keep=[grass,moss,paths].map(o=>({geometry:o.geometry,material:o.material}));
 const paints=[groundMat(grass.material,false),groundMat(moss.material,true)];
 const b=new T.Box3().setFromObject(grass,true),ray=new T.Raycaster(V(0,.90,0),V(0,-1,0),0,1.10);
 scene.updateMatrixWorld(true);
 const bucket=[[],[],[]],nByBand=[0,0,0];
 const active=[grass,moss,paths];
 function probe(x,z){ray.ray.origin.set(x,.90,z);return ray.intersectObjects(active,false)[0];}
 for(let i=0;i<=67;i++)for(let j=0;j<=62;j++){
  const x=b.min.x+(b.max.x-b.min.x)*(i+.55*R(i,j))/68;
  const z=b.min.z+(b.max.z-b.min.z)*(j+.55*R(i,j,7))/63;
  const hit=probe(x,z);if(!hit||hit.object===paths)continue;
  const band=(x<-62?0:x< -49?1:2), edge=band===0?.28:band===1?.30:.26;
  const interest=.5+.5*Math.sin(x*.92+z*.56+1.5*Math.sin(z*.31));
  if(R(i,j,326)<.54-.16*interest)continue;
  let safe=true;
  for(let k=0;k<6;k++){
   const a=k*tau/6,h=probe(x+edge*Math.cos(a),z+edge*Math.sin(a));
   if(!h||h.object===paths||Math.abs(h.point.y-hit.point.y)>.035){safe=false;break;}
  }
  if(!safe)continue;
  const k=(hit.object===moss&&R(i,j,11)>.31)?1:((R(i,j,22)+interest*.42)>.94?2:0);
  bucket[k].push([x,hit.point.y+.003,z,.61+.33*R(i,j,6),tau*R(i,j,18)]);nByBand[band]++;
 }
 if(nByBand.some(n=>n<35)||bucket.some(a=>a.length<20))throw Error('Range island plant support failed: '+nByBand);
 const root=new T.Group();root.name='Range three meadow islands · damp hollows and living ground cover';
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
 const o=new T.Object3D();
 for(const [k,list] of bucket.entries()){
  const m=new T.InstancedMesh(form(k),mat,list.length);m.name=['Cut meadow edge','Cream wild carrot in wet ground','Ungrazed copper fescue'][k];m.receiveShadow=true;
  for(const [i,[x,y,z,s,a]] of list.entries()){o.position.set(x,y,z);o.scale.setScalar(s);o.rotation.set(0,a,0);o.updateMatrix();m.setMatrixAt(i,o.matrix);}
  m.computeBoundingSphere();root.add(m);
 }
 scene.add(root);
 const toggle=on=>{for(const [i,o] of active.entries())if(o.geometry!==keep[i].geometry)throw Error('Range original ground changed');grass.material=on?paints[0]:keep[0].material;moss.material=on?paints[1]:keep[1].material;root.visible=!!on;};
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,originalIslandsUnchanged:true,originalPathGeometryAndMaterialUnchanged:true,paintedNativeGroundSurfaces:2,islandRootCounts:nByBand,rootedSpeciesCounts:bucket.map(a=>a.length),totalRootedClumps:bucket.reduce((x,y)=>x+y.length,0),drawBatches:3,addedColliders:0}};
}
