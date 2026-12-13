import * as T from 'three';
const V=(...x)=>new T.Vector3(...x),C=x=>new T.Color(x);
const {lerp:L,smoothstep:S,clamp}=T.MathUtils;
const q=x=>+x.toFixed(3);
const R=(x,z,k=0)=>{const f=Math.sin(x*122.83+z*69.117+k*26.87+5.19)*42922.859;return f-Math.floor(f);};
function n(x,z,k){
 const i=Math.floor(x),j=Math.floor(z),a=S(x-i,0,1),b=S(z-j,0,1);
 return L(L(R(i,j,k),R(i+1,j,k),a),L(R(i,j+1,k),R(i+1,j+1,k),a),b);
}
const ga=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
const band={minX:-177,maxX:78,minZ:247.98,maxZ:345};
const sand=C('#9a927c'),shade=C('#625f52'),high=C('#b5ab8e'),green=C('#62684f'),moss=C('#777958');
const ROOT='Southern range escarpment and crown woodland';
export function rangeSouthHeight(x,z){
 const rim=S(x,-177,-137)*(1-S(x,36,78)),distance=z-248;
 if(distance<=.035)return -.27;
 const meander=263.5+5.8*Math.sin((x+43)*.050)+8.3*(n(x*.059+11,.77,6)-.5);
 const crest=29.8+17.4*ga(x,-88,31)+9.02*ga(x,-7,28)-13.1*ga(x,-45,16);
 const cut=1.05*Math.sin(x*.157+z*.77)+.46*Math.sin(z*1.4-x*.201);
 const main=crest*S(z,meander-10.4,meander+9.0)*(1-.64*S(z,meander+13,meander+50));
 const stepped=4.9*ga(z,meander-5.1,3.4)*(Math.sin(x*.47+5.2*n(x*.22,z*.21,3))*.37+.55);
 const tail=5.05*ga(z,meander-10.2,4.8)*(n(x*.051,z*.074,17)*.67+.27);
 const rough=1.84*(n(x*.28,z*.34,19)-.5)+.71*(n(x*.72,z*.63,88)-.5);
 const front=S(distance,.035,4.25),far=1-S(z,322.,345.);
 return -.27+front*far*rim*(tail+main+stepped+rough+cut*S(z,meander-9,meander+1)*(1-S(z,meander+9,meander+13)));
}
function foliage(k){
 const p=[],colors=[],idx=[],mo=[C('#53634d'),C('#657357'),C('#62705c'),C('#79836a')];
 for(let i=0;i<8;i++){
  const y=.29+i*.086,sz=.31-.029*i;
  for(let j=0;j<=4;j++)for(let u=0;u<13;u++){
   const angle=u/13*Math.PI*2,t=j/4;
   const f=sz*Math.sin(t*Math.PI*.71)*(.76+.34*R(i*61+u,j,k));
   const h=y+.12*(1-t)-.091*t*t+.041*Math.sin(angle*3+i);
   p.push(f*Math.cos(angle)+.022*Math.sin(i*.79+k),h,f*Math.sin(angle)+.027*Math.cos(i*.83+k));
   colors.push(...mo[(u+i+k)%mo.length].clone().multiplyScalar(.85+.26*R(i*77+u,j,k)).toArray());
   if(j){const at=(i*5+j)*13+u,next=(i*5+j)*13+(u+1)%13;idx.push(at,next,at-13,next,next-13,at-13);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(idx);
 g.computeVertexNormals();return g;
}
export function buildRangeSouthEscarpment(scene,base=null){
 if(base){base.updateMatrixWorld(true);const b=new T.Box3().setFromObject(base);if(b.max.z>248.03||b.max.z<247.97)throw Error('Native southern ground envelope moved');}
 const root=new T.Group();root.name=ROOT;
 const nx=212,nz=98,P=[],K=[],ids=[];
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const x=L(band.minX,band.maxX,i/nx),z=L(band.minZ,band.maxZ,j/nz),y=rangeSouthHeight(x,z);
  const a=n(x*.114,z*.22,17),b=n(x*.39,z*.53,39);
  const dy=rangeSouthHeight(x,z+1)-y,dx=rangeSouthHeight(x+1,z)-y;
  const slope=Math.hypot(dx,dy);
  const l=C('#777758').lerp(moss,.31+.53*a);
  let c=l.lerp(green,.52*b).lerp(shade,S(slope,.26,1.38)*(.28+.29*b));
  c.lerp(sand,S(slope,.88,2.32)*(.50+.40*a));c.lerp(high,S(y,27.,43.)*S(slope,.35,1.5)*.57);
  c.multiplyScalar(.90+.19*b+.044*Math.sin(y*2.18+z*.24+a));
  P.push(x,y,z);K.push(...c.toArray());
  if(i&&j){const k=j*(nx+1)+i,a=k-nx-1;ids.push(a-1,k-1,a,a,k-1,k);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(K,3)).setIndex(ids);
 g.computeVertexNormals();g.computeBoundingBox();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.95});
 m.customProgramCacheKey=()=> 'wildshard-range-south-escarpment-r1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 southernRock;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n southernRock=position;');
  s.fragmentShader=`varying vec3 southernRock;
float soH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float soN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(soH(i),soH(i+vec2(1.,0.)),f.x),mix(soH(i+vec2(0.,1.)),soH(i+1.),f.x),f.y);}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  {
   vec3 a=southernRock;
   vec2 p=vec2(a.x+a.z*.37,a.y+a.z*.16);
   float cracks=soN(p*vec2(.28,1.18)),co=soN(p*.10);
   float lip=1.-smoothstep(.06,.26,abs(fract(a.y*.61+.31*co+.08*sin(a.x*.89))-.50));
   float d=max(length(dFdx(p)),length(dFdy(p)));
   float grain=soN(p*17.6)*(1.-smoothstep(.018,.16,d));
   diffuseColor.rgb*=.81+.29*cracks+.15*co+.12*grain-.09*lip;
  }
 `);
 };
 const ground=new T.Mesh(g,m);ground.name='South Range contiguous weathered slope';ground.receiveShadow=true;root.add(ground);
 const seeds=[[],[],[]],anchors=[];
 for(let i=0;i<610;i++){
  const x=L(-161,62,R(i,44)),z=L(258,318,R(i,57)),y=rangeSouthHeight(x,z);
  const cluster=n(x*.061+13,z*.076,78),slope=Math.hypot(rangeSouthHeight(x+1,z)-y,rangeSouthHeight(x,z+1)-y);
  if(y<8.2||slope>1.56||cluster<.43||R(i,29)>.70)continue;
  const h=2.8+5.8*R(i,81)**1.1;
  if(anchors.some(a=>Math.hypot(a[0]-x,a[2]-z)<2.3))continue;
  anchors.push([q(x),q(y),q(z)]);seeds[i%3].push([x,y-.079,z,h,R(i,24)*Math.PI*2]);
 }
 const wood=new T.CylinderGeometry(.024,.043,.68,7).translate(0,.321,0),woodMat=new T.MeshStandardMaterial({color:'#625b48',roughness:.98});
 const mat=new T.Matrix4(),at=V(),sz=V(),rot=new T.Quaternion(),up=V(0,1,0);
 for(const [k,rows] of seeds.entries()){
  if(!rows.length)continue;
  const pine=new T.InstancedMesh(foliage(k),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.96}),rows.length);
  const stems=new T.InstancedMesh(wood,woodMat,rows.length);
  for(const [j,[x,y,z,h,a]] of rows.entries()){
   at.set(x,y,z);sz.set(h*(.87+.20*R(j,k)),h,h*(.82+.29*R(j+3,k)));rot.setFromAxisAngle(up,a);
   mat.compose(at,rot,sz);pine.setMatrixAt(j,mat);stems.setMatrixAt(j,mat);
  }
  pine.computeBoundingSphere();stems.computeBoundingSphere();root.add(pine,stems);
 }
 scene.add(root);
 return {root,receipt:{sceneryOnly:true,x:[band.minX,band.maxX],z:[band.minZ,band.maxZ],nativeLimitZ:248,peak:q(g.boundingBox.max.y),triangles:ids.length/3,anchors:anchors.length}};
}
