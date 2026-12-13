import * as T from 'three';
const {lerp:L,smoothstep:S}=T.MathUtils;
const C=x=>new T.Color(x);
const R=(i,j,k)=>{const a=Math.sin((i+.17)*87.147+(j+.29)*34.113+(k+.71)*51.191)*41377.893;return a-Math.floor(a);};
function noise(x,z,k){
 const i=Math.floor(x),j=Math.floor(z),a=S(x-i,0,1),b=S(z-j,0,1);
 return L(L(R(i,j,k),R(i+1,j,k),a),L(R(i,j+1,k),R(i+1,j+1,k),a),b);
}
const area={minX:2.985,maxX:148,minZ:136,maxZ:248.015};
const line=z=>32+8*Math.sin(z*.041+1.3)+5*Math.sin(z*.089-.3);
export function rangeEasternHeight(x,z){
 if(x<=3.03||z>=247.95)return -.30;
 const u=S(x,3.03,9.5),shore=S(z,136,164)*(1-S(z,229.4,247.95));
 const fold=8.3*S(x,line(z)-18,line(z)+2)*(1-S(x,line(z)+8,line(z)+58));
 const field=.72*Math.sin(z*.168+x*.069)+1.35*noise(x*.088,z*.080,3);
 const steep=12.9*S(x,43,108)*(.62+.38*Math.sin(z*.028-2.7))*(1-.42*S(x,118,148));
 const cut=.51*noise(x*.38,z*.45,17)-.42;
 return -.30+u*shore*(fold+steep+field+cut);
}
function clump(k){
 const verts=[],tint=[],tri=[];
 const clrs=[C('#3d573e'),C('#6d7b54'),C('#4e6446'),C('#809062')];
 for(let i=0;i<7;i++){
  const ang=i*2.399963+R(i,k,7),y=.49+.22*R(i,k,9),r=i===0?.32:.166+.10*R(i,k,29),fl=i===0?.04:.26*R(i,k,41);
  const off=verts.length/3;
  for(let a=0;a<=9;a++)for(let j=0;j<14;j++){
   const q=a/9,theta=2*Math.PI*j/14,sc=Math.sin(q*Math.PI)*r*(.81+.26*R(a,j+i*15,k));
   verts.push(fl*Math.cos(ang)+sc*Math.cos(theta)+.021*Math.sin(a*.45+j),
    y+.29*(q-.5)+.04*Math.sin(j*.83+i)*Math.sin(q*Math.PI),
    fl*Math.sin(ang)+sc*Math.sin(theta)+.019*Math.cos(a*.51+j));
   tint.push(...clrs[(j+2*i+k)%4].clone().multiplyScalar(.81+.27*R(a,j+i*20,k)).toArray());
   if(a){let p=off+a*14+j,n=off+a*14+(j+1)%14;tri.push(p,p-14,n,n,p-14,n-14);}
  }
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3)).setAttribute('color',new T.Float32BufferAttribute(tint,3)).setIndex(tri);
 geo.computeVertexNormals();return geo;
}
export function buildRangeEasternFolds(scene,base){
 if(base){
  base.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(base,true);
  if(Math.abs(b.max.x-3)>.025||Math.abs(b.max.z-248)>.025)throw new Error('Changed native east/south boundary');
 }
 const g=new T.Group();g.name='South Range eastern meadow folds and coppice';
 const nx=140,nz=110,pos=[],rgb=[],faces=[];
 const green=C('#657550'),gray=C('#979478'),leaf=C('#738057'),dry=C('#998e61'),dark=C('#52624b');
 let peak=0;
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const x=L(area.minX,area.maxX,i/nx),z=L(area.minZ,area.maxZ,j/nz),h=rangeEasternHeight(x,z);
  const broad=noise(x*.038,z*.052,31),micro=noise(x*.31,z*.26,11),sl=Math.hypot(rangeEasternHeight(x+.7,z)-h,rangeEasternHeight(x,z+.7)-h);
  const br=S(Math.abs(x-line(z)),0,22);
  const c=green.clone().lerp(leaf,.62*broad).lerp(dark,(1-br)*.36).lerp(dry,micro*.40).lerp(gray,S(sl,.41,1.76)*.52);
  pos.push(x,h,z);rgb.push(...c.multiplyScalar(.87+.19*noise(x*.59,z*.53,88)).toArray());peak=Math.max(peak,h);
  if(i&&j){const a=j*(nx+1)+i,b=a-nx-1;faces.push(b-1,a-1,b,b,a-1,a);}
 }
 const mesh=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(faces);
 mesh.computeVertexNormals();mesh.computeBoundingBox();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1});
 m.customProgramCacheKey=()=> 'wildshard-range-eastern-folds-r1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 eastMeadow;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n eastMeadow=position.xz;');
  s.fragmentShader=`varying vec2 eastMeadow;
float eastHash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float eastNoise(vec2 p){vec2 i=floor(p),t=fract(p);t=t*t*(3.-2.*t);return mix(mix(eastHash(i),eastHash(i+vec2(1.,0.)),t.x),mix(eastHash(i+vec2(0.,1.)),eastHash(i+1.),t.x),t.y);}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  {
   vec2 p=eastMeadow;
   float r=eastNoise(p*vec2(1.7,.74)),g=eastNoise(p*.095),a=max(length(dFdx(p)),length(dFdy(p)));
   float f=eastNoise(p*13.)*(1.-smoothstep(.025,.16,a));
   diffuseColor.rgb*=.80+.14*r+.22*g+.17*f;
  }`);
 };
 const patch=new T.Mesh(mesh,m);patch.name='Eastern fold landform';patch.receiveShadow=true;g.add(patch);
 const rows=[[],[],[]],roots=[];
 for(let i=0;i<580;i++){
  const z=L(154,237,R(i,2,7)), x=line(z)+(R(i,4,5)-.38)*59,y=rangeEasternHeight(x,z);
  if(y<1.9||x<12||noise(x*.081,z*.093,3)<.42||roots.some(p=>Math.hypot(p[0]-x,p[2]-z)<2.25)||R(i,6,7)>.65)continue;
  roots.push([x,y,z]);rows[i%3].push([x,y-.06,z,2.35+5.6*R(i,8,7)**1.28,R(i,35,7)]);
 }
 const leafMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.97,side:T.DoubleSide});
 const stemMat=new T.MeshStandardMaterial({roughness:.98,color:'#5f5646'});
 const stem=new T.CylinderGeometry(.024,.049,.59,7).translate(0,.276,0);
 for(const [k,group] of rows.entries()){
  const c=new T.InstancedMesh(clump(k),leafMat,group.length),b=new T.InstancedMesh(stem,stemMat,group.length),p=new T.Object3D();
  for(const [j,[x,y,z,h,u]] of group.entries()){
   p.position.set(x,y,z);p.rotation.y=u*2*Math.PI;p.scale.set(h*(.78+.31*u),h,h*(.89+.24*(1-u)));p.updateMatrix();
   c.setMatrixAt(j,p.matrix);b.setMatrixAt(j,p.matrix);
  }
  c.computeBoundingSphere();b.computeBoundingSphere();g.add(c,b);
 }
 scene.add(g);
 return {root:g,receipt:{sceneryOnly:true,originalBoundary:[3,248],footprint:[area.minX,area.maxX,area.minZ,area.maxZ],peak:+peak.toFixed(3),triangles:faces.length/3,plantedTrees:roots.length}};
}
