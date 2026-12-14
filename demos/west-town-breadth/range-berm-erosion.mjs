import * as T from 'three';
const C=x=>new T.Color(x),V=(x,y,z)=>new T.Vector3(x,y,z),R=(a,b)=>{const n=Math.sin(a*94.77+b*31.43+4.9)*42478.11;return n-Math.floor(n);};
const TAU=2*Math.PI;
const rockPaint=['#77776b','#8e8770','#8c8269','#a1967e','#6e6d61'].map(C);

function stone(){
 const P=[],I=[],K=[],N=18,top=[[-1,.83],[-.61,1.0],[-.31,.85],[.04,.88],[.39,.97],[1,.89]];
 for(const [j,[y,s]] of top.entries())for(let a=0;a<N;a++){
  const u=a*TAU/N+Math.sin(a*.7)*.028;
  const ff=.85+.12*R(a,1)+.05*R(a,j*1.38);
  const x=s*ff*Math.cos(u),z=s*ff*Math.sin(u)*(1.+.17*Math.sin(u+.32));
  const v=y+.11*Math.sin(u*1.9)+.085*(R(a,j)-.5);
  P.push(x,v,z);
  const c=rockPaint[(j+a%3)%rockPaint.length].clone().multiplyScalar(.77+.16*s+.14*R(a,j+6));
  K.push(...c.toArray());
  if(j){const k=j*N+a,n=j*N+(a+1)%N;I.push(k-N,k,n-N,k,n,n-N);}
 }
 const center=P.length/3;P.push(-.033,1.04,.09);K.push(...C('#a39b83').toArray());
 for(let a=0;a<N;a++)I.push(center,(top.length-1)*N+(a+1)%N,(top.length-1)*N+a);
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(K,3)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();return g;
}
function finish(old){
 const a=old.clone();
 a.customProgramCacheKey=()=>old.customProgramCacheKey()+'/range-berm-erosion-v1';
 a.onBeforeCompile=(s,t)=>{
  old.onBeforeCompile(s,t);
  s.vertexShader='varying vec3 bermWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nbermWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=`varying vec3 bermWorld;
float beH(vec2 p){vec3 b=fract(p.xyx*vec3(.1084,.1141,.1377));b+=dot(b,b.yxz+15.13);return fract((b.x+b.y)*b.z);}
float beN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(beH(i),beH(i+vec2(1.,0.)),f.x),mix(beH(i+vec2(0.,1.)),beH(i+vec2(1.)),f.x),f.y);}
`+s.fragmentShader.replace('#include <alphamap_fragment>',`#include <alphamap_fragment>
 {
 vec3 b=bermWorld;
 vec3 n=normalize(cross(dFdx(b),dFdy(b)));vec2 p=vec2(b.x+b.z*.24,b.y);
 float cap=smoothstep(.82,.96,abs(n.y));
 float strata=abs(fract(2.31*b.y+.013*b.x+.12*beN(p*.27))-.5);
 float ridge=1.-smoothstep(.016,.144,strata);
 float seam=beN(vec2(p.x*.11,p.y*.73)+9.95);
 float bands=beN(vec2(p.x*.572,p.y*2.5)+beN(p*.99)*.67);
 float organic=beN(b.xz*.79+.12*beN(p*3.));
 float wear=smoothstep(.38,.79,seam*.74+organic*.40);
 float exposed=(1.-cap)*smoothstep(.52,1.6,b.y)*(1.-.71*wear)*.91;
 vec3 limestone=mix(vec3(.164,.150,.108),vec3(.367,.338,.272),.17+.66*bands);
 limestone*=.81+.31*beN(p*1.7)+(.11*ridge);
 vec3 moss=mix(vec3(.137,.188,.092),vec3(.244,.260,.127),smoothstep(.18,.84,organic));
 diffuseColor.rgb=mix(mix(diffuseColor.rgb,moss,.47*(1.-exposed)),limestone,exposed);
 float fn=max(length(dFdx(p)),length(dFdy(p)));
 diffuseColor.rgb*=.93+.16*beN(p*6.3)+.14*(1.-smoothstep(.019,.072,fn))*(beN(p*42.)-.5);
 }
`);
 };
 return a;
}
export function buildRangeBermErosion(scene,base){
 const berm=scene.getObjectByName('Range south berm rounded planted sandstone slope');
 const original=base.getObjectByName('south_landscape_berm_measured_78_by_12m_crown_10m');
 if(!berm?.isMesh||!original?.isMesh)throw Error('Range berm is missing its native or verified decorative mesh');
 const g=berm.geometry;
 if((g.index?.count??g.attributes.position.count)/3!==19200)throw Error('Changed authored Range berm surface');
 scene.updateMatrixWorld(true);
 const old=berm.material,paint=finish(old),root=new T.Group();root.name='Range berm erosion · bedded limestone and scree';
 const y0=new T.Raycaster(V(0,13,0),V(0,-1,0),0,14);
 function get(x,z){y0.ray.origin.set(x,13,z);return y0.intersectObject(berm,false)[0]?.point.y;}
 const out=[];
 for(let q=0;q<12;q++){
  const wave=(q*.91),cx=-87.8+q*6.28,zn=158.1+.64*R(q,4);
  const n=12+Math.floor(10*R(q,5));
  for(let i=0;i<n;i++){
   const along=(i+.2+.5*R(i,q))/n,xx=cx+(along-.5)*(3.+3.5*R(q,37));
   const zz=zn+.61*Math.sin(along*TAU+wave)+1.10*R(i+q,81);
   const p=get(xx,zz);if(!Number.isFinite(p)||p<1.45||p>7.7)continue;
   const local=(get(xx,zz+.22)??p)-(get(xx,zz-.22)??p);
   if(Math.abs(local)<.13||Math.abs(local)>2.4||R(i,q)<.16)continue;
   const size=.21+R(i,q+18)**1.38*.51,h=.063+.18*R(q+i,11),wid=1.2+.9*R(q+i,22);
   out.push([xx,p-.045,zz,size,h,wid,Math.atan2(local,.44),i+q*13]);
  }
 }
 if(out.length<70)throw Error('Too few embedded Range stone ledges '+out.length);
 const m=new T.InstancedMesh(stone(),new T.MeshStandardMaterial({vertexColors:true,roughness:.96}),out.length),x=new T.Object3D();
 for(const [i,[xx,y,z,s,h,w,tilt,n]] of out.entries()){
  x.position.set(xx,y,z);x.scale.set(s*w,h,s*.50);x.rotation.set(.55*tilt,.23*(R(n,8)-.50),.17*(R(n,2)-.5));x.updateMatrix();m.setMatrixAt(i,x.matrix);
 }
 m.receiveShadow=true;m.castShadow=true;m.computeBoundingSphere();root.add(m);scene.add(root);
 const native=original.geometry;
 const toggle=on=>{if(berm.geometry!==g||original.geometry!==native)throw Error('Range berm geometry changed');berm.material=on?paint:old;root.visible=!!on;};
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,originalBermTriangles:19200,originalGeometryUnchanged:true,nativeCollisionUnchanged:true,bermLength:78,embeddedRockLedges:out.length,addedColliders:0,drawBatches:1}};
}
