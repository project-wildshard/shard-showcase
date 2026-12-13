import * as T from 'three';
const C=s=>new T.Color(s),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),S=x=>{x=clamp(x);return x*x*(3-2*x);};
const L=(a,b,n)=>a+(b-a)*n;
const hash=(i,j=0)=>{const n=Math.sin(i*127.12+j*18.894+3.4)*43721.9231;return n-Math.floor(n);};
function noise(x,y){const i=Math.floor(x),j=Math.floor(y),u=S(x-i),v=S(y-j);return L(L(hash(i,j),hash(i+1,j),u),L(hash(i,j+1),hash(i+1,j+1),u),v);}
const xmin=-247.4,xmax=2.9,zNear=-244.99,zFar=-353.5;
const g=(n,c,s)=>Math.exp(-(((n-c)/s)**2));
export function northCourseRidgeHeight(x,z){
 const d=-z-245;if(d<=.07)return -.12;
 const ridge1=34*g(x,-184,53)+18*g(x,-216,28)+8*g(x,-142,16);
 const ridge2=42*g(x,-70,48)+10*g(x,-51,24)+8*g(x,-28,16);
 const pass=13.0*g(x,-119,21);
 const toe1=4+3.3*Math.sin(x*.049+1.14)+1.8*(noise(x*.052,18)-.5);
 const toe2=10+4.2*Math.sin(x*.038-1.05)+2.2*(noise(x*.048,41)-.5);
 const a=S((d-toe1)/25)*(1-.52*S((d-55)/37)),b=S((d-toe2)/37)*(1-.45*S((d-66)/42));
 const shoulder=5.8*S((d-9)/12)*(1-S((d-29)/16))*(.53+.47*noise(x*.037,6.1));
 const folds=(noise(x*.024,d*.051)-.5)*9 + (noise(x*.089,d*.138)-.5)*3.8 +(noise(x*.28,d*.37)-.5)*1.43;
 const strat=.37*Math.sin(x*.23+d*.92)+.32*Math.sin(x*.53+d*.57);
 const cap=S((x-xmin)/15)*S((xmax-x)/16),end=1-S((d-93)/16);
 return -.12+S(d/4.8)*cap*end*Math.max(0,ridge1*a+ridge2*b+folds+shoulder+strat-pass*S(d/22));
}
const strata=`
float nsH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float nsN(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(nsH(i),nsH(i+vec2(1.,0.)),a.x),mix(nsH(i+vec2(0.,1.)),nsH(i+1.),a.x),a.y);}
`;
const sceneName='North course sawtooth ridge and scree';
function ridgeline(){
 const nx=249,nz=136,p=[],color=[],ix=[];
 const limestone=C('#b1a38a'),moss=C('#77775d'),dark=C('#6d6650'),scree=C('#9e9175'),lawn=C('#818261');
 let peak=0;
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const x=L(xmin,xmax,i/nx),z=L(zNear,zFar,j/nz),y=northCourseRidgeHeight(x,z);
  const dx=northCourseRidgeHeight(x+1,z)-y,dz=northCourseRidgeHeight(x,z-1)-y,slope=Math.hypot(dx,dz);
  const n=noise(x*.14,z*.18),m=noise(x*.048,z*.054);
  const rough=S((slope-.40)/1.28),bluff=S((slope-.66)/1.45),strataLine=.55+.45*Math.sin(y*.81+x*.033+n*1.07);
  const a=lawn.clone().lerp(moss,m).lerp(dark,bluff*.25);
  a.lerp(scree,rough*(.29+.55*n)).lerp(limestone,.46*rough*strataLine+.16*m*bluff).multiplyScalar(.82+.21*n+.14*m);
  p.push(x,y,z);color.push(...a.toArray());peak=Math.max(peak,y);
  if(i&&j){const q=j*(nx+1)+i;ix.push(q-nx-2,q-nx-1,q-1,q-nx-1,q,q-1);}
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(color,3)).setIndex(ix);
 geo.computeVertexNormals();geo.computeBoundingBox();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:1});
 mat.customProgramCacheKey=()=>'wildshard-north-fold-rock-v1';
 mat.onBeforeCompile=s=>{s.vertexShader='varying vec3 nSaw;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n nSaw=position;');s.fragmentShader='varying vec3 nSaw;\n'+strata+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {vec3 a=nSaw; vec2 p=vec2(a.x+a.z*.42,a.y+a.z*.24);
 float s=max(length(dFdx(p)),length(dFdy(p)));
 float n=nsN(p*vec2(.22,.80)),m=nsN(p*.065),grain=nsN(p*15.7)*(1.-smoothstep(.029,.195,s));
 float ledge=1.-smoothstep(.045,.235,abs(fract(a.y*.51+.18*nsN(p*.11)+.059*sin(a.x*.52))-.46));
 diffuseColor.rgb*=.83+.16*n+.21*m+.13*grain-.101*ledge;
 }`);};
 const out=new T.Mesh(geo,mat);out.name='Northern limestone fold extending only beyond native z=-245';out.receiveShadow=true;
 return {out,peak,tri:ix.length/3};
}
function pineMesh(){
 const p=[],t=[],index=[];
 const layers=9,radials=12;
 for(let l=0;l<layers;l++){
  const y=.21+l*.084,r=.33*(1-l*.096);
  for(let j=0;j<=5;j++)for(let i=0;i<radials;i++){
   const a=i/radials*Math.PI*2,f=j/5;const rad=r*Math.sin(f*Math.PI*.78)*( .67+.23*hash(l*33+i,j));
   p.push(Math.cos(a)*rad+.045*Math.sin(l*1.89),y+.156*(1-f)-.077*f*f+.036*Math.sin(a*3+l),Math.sin(a)*rad+.047*Math.cos(l*1.03));
   const c=C(['#4c5741','#667453','#556449','#738064'][(l+i)%4]).multiplyScalar(.83+.24*hash(i+l*57,j+8));t.push(...c.toArray());
   if(j){const cur=(l*6+j)*radials+i,next=(l*6+j)*radials+(i+1)%radials;index.push(cur,next,cur-radials,next,next-radials,cur-radials);}
  }
 }
 const mesh=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(t,3)).setIndex(index);mesh.computeVertexNormals();return mesh;
}
export function buildNorthCourseSawtooth(scene,base){
 if(base){base.updateMatrixWorld(true);const b=new T.Box3().setFromObject(base,true);if(b.min.z!==-245)throw Error('Signed original north boundary moved');}
 const root=new T.Group();root.name=sceneName;
 const {out,peak,tri}=ridgeline();root.add(out);
 const anchors=[];
 for(let i=0;i<980;i++){
  const x=L(-231,-12,hash(i,10)),z=L(-318,-251.5,hash(i,28)),y=northCourseRidgeHeight(x,z);
  const slope=Math.hypot(northCourseRidgeHeight(x+1,z)-y,northCourseRidgeHeight(x,z-1)-y);
  if(y<3.4||slope>1.10||noise(x*.055,z*.078)<.43||hash(i,18)>.53||anchors.some(a=>Math.hypot(a.x-x,a.z-z)<2.83))continue;
  anchors.push({x,y,z,h:2.1+5.6*hash(i,17)**1.3,j:i});
 }
 const pines=new T.InstancedMesh(pineMesh(),new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.97}),anchors.length);
 const trunks=new T.InstancedMesh(new T.CylinderGeometry(.029,.044,.65,6).translate(0,.30,0),new T.MeshStandardMaterial({color:'#655643',roughness:.91}),anchors.length);
 const o=new T.Object3D();
 for(const [i,a] of anchors.entries()){
  o.position.set(a.x,a.y-.063,a.z);const f=.79+.34*hash(a.j,47);o.scale.set(a.h*f,a.h,a.h*(.86+.29*hash(a.j,23)));
  o.rotation.y=6.283185*hash(a.j,11);o.updateMatrix();pines.setMatrixAt(i,o.matrix);trunks.setMatrixAt(i,o.matrix);
 }
 for(const m of [pines,trunks]){m.computeBoundingSphere();root.add(m);}
 scene.add(root);
 return {root,receipt:{sceneryOnly:true,originalBoundaryZ:-245,bounds:[xmin,xmax,zFar,zNear],peak:+peak.toFixed(2),groundTriangles:tri,rootedTrees:anchors.length}};
}
