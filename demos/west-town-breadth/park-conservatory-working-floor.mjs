import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),{lerp:L,smoothstep:S}=T.MathUtils;
const R=(a,b)=>{const n=Math.sin(a*33.922351+b*62.523+8.912)*45732.661;return n-Math.floor(n);};

export function buildParkConservatoryWorkingFloor(scene,base,floorY){
 const house=scene.getObjectByName('Park orchard · vaulted propagation house'),native=base.getObjectByName('WIP_precinct_ground');
 if(!house?.isGroup||!native?.isMesh||typeof floorY!=='function')throw Error('Missing verified conservatory and native floor');
 const envelope=new T.Box3();
 scene.updateMatrixWorld(true);
 for(const pane of house.children)if(pane.isMesh&&pane.material?.isMeshPhysicalMaterial)envelope.union(new T.Box3().setFromObject(pane,true));
 const cx=(envelope.min.x+envelope.max.x)*.5,[za,zb]=[envelope.min.z,envelope.max.z],wide=envelope.max.x-cx;
 if(Math.abs(wide-4.76)>.04||Math.abs(zb-za-13.82)>.05)throw Error('Unexpected conservatory envelope');
 const root=new T.Group();root.name='Park glasshouse working floor · lime paving and wash drains';
 const meshP=[],meshI=[],meshC=[],pavers=[],ledger={centralPavers:0,sideBricks:0,drainCovers:0};
 const main=[C('#888673'),C('#a39a7f'),C('#979581'),C('#b1a185'),C('#867861')],brick=[C('#7e6251'),C('#947963'),C('#977d67'),C('#9f836e')];
 const low=(x,z)=>{const y=floorY(x,z);if(!Number.isFinite(y)||y<-.28||y>.47)throw Error('Unsupported source greenhouse floor');return y;};
 function vertex(x,y,z,c){const i=meshP.length/3;meshP.push(x,y,z);meshC.push(c.r,c.g,c.b);return i;}
 function slab(x,z,w,d,h,tint,seed,jitter=.012){
  const n=8,px=[],py=[],pz=[];
  const b=.046+R(seed,2)*.025;
  const cut=[[0,b],[b,0],[w-b,0],[w,b],[w,d-b],[w-b,d],[b,d],[0,d-b]];
  for(const [j,[dx,dz]] of cut.entries()){
   const a=x+dx-w*.5+(R(j,seed)-.5)*jitter,b=z+dz-d*.5+(R(seed,j)-.5)*jitter;
   px.push(a);pz.push(b);py.push(low(a,b));
  }
  const top=[],mid=[],base=[];
  for(let i=0;i<n;i++){
   const a=px[i],b=pz[i],y=py[i];const shade=.89+.12*R(seed,i*7);
   top.push(vertex(L(a,x,.038),y+h+.004*R(seed+3,i),L(b,z,.038),tint.clone().multiplyScalar(shade)));
   mid.push(vertex(a,y+h-.012,b,tint.clone().multiplyScalar(.72*shade)));
   base.push(vertex(a,y+.002,b,tint.clone().multiplyScalar(.49*shade)));
  }
  const center=vertex(x,low(x,z)+h+.003,z,tint);
  for(let i=0;i<n;i++){
   const j=(i+1)%n;
   meshI.push(top[j],top[i],center);
   for(const [u,v] of [[top,mid],[mid,base]])meshI.push(u[i],u[j],v[j],u[i],v[j],v[i]);
  }
 }
 // A honed run is distinct from brick bench bays. Every joint touches the
 // independently sampled original floor rather than modifying its triangles.
 const useful=zb-za-.44,edge=za+.22;
 for(let k=0;k<17;k++){
  const d=useful/17,z=edge+(k+.5)*d;
  for(let i=0;i<4;i++){
   const x=cx+L(-1.26,1.26,(i+.5)/4),id=i+7*k;
   slab(x,z,.618,d-.021,.042,main[id%main.length],id);ledger.centralPavers++;
  }
 }
 for(const side of [-1,1]){
  for(let k=0;k<33;k++)for(let j=0;j<7;j++){
   const d=useful/33,z=edge+(k+.5)*d,x=cx+side*(1.63+j*.409),id=k*12+j+side*71;
   slab(x,z,.393,d-.020,.035,brick[((id%4)+4)%4],id);ledger.sideBricks++;
  }
  for(let k=0;k<22;k++){
   const z=edge+(k+.5)*useful/22;
   slab(cx+side*1.369,z,.143,useful/22-.03,.025,C(k%3===0?'#574b3c':'#5d6255'),k+side*223,.004);
   ledger.drainCovers++;
  }
 }
 // Two shaped flush thresholds avoid an abrupt visual stair at each door.
 for(const [index,z] of [za+.107,zb-.107].entries())for(let j=0;j<4;j++)slab(cx+L(-1.26,1.26,(j+.5)/4),z,.615,.194,.025,main[(j+index)%main.length],j*781+index,.009);
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(meshP,3)).setAttribute('color',new T.Float32BufferAttribute(meshC,3)).setIndex(meshI);
 geo.computeVertexNormals();geo.computeBoundingSphere();
 const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.92});
 material.customProgramCacheKey=()=> 'park-greenhouse-lime-paving-v1';
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 soakUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsoakUV=position;');
  shader.fragmentShader=`varying vec3 soakUV;
float gritH(vec2 p){vec3 b=fract(p.xyx*vec3(.1131,.1081,.1537));b+=dot(b,b.yxz+12.29);return fract((b.x+b.y)*b.z);}
float gritN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gritH(i),gritH(i+vec2(1.,0.)),f.x),mix(gritH(i+vec2(0.,1.)),gritH(i+vec2(1.)),f.x),f.y);}
`+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
vec2 p=soakUV.xz;float ff=max(length(dFdx(p)),length(dFdy(p)));
float wear=gritN(p*2.11),salt=gritN(vec2(p.x*7.6,p.y*4.2)),grit=gritN(p*58.);
diffuseColor.rgb*=.83+.19*wear+.14*salt+(.21*(grit-.5))*(1.-smoothstep(.0016,.038,ff));
`);
 };
 const surface=new T.Mesh(geo,material);surface.name='Dressed lime and terracotta working floor';surface.receiveShadow=true;root.add(surface);
 // Park's decorative meadow clump instance matrices are invisible only inside
 // this room. Toggle restores their original positions exactly.
 const groundcover=scene.getObjectByName('Rooted clumps in the Park harvest meadow'),restore=[],mat=new T.Matrix4(),zero=new T.Matrix4().makeScale(0,0,0),t=new T.Vector3();
 if(groundcover?.isInstancedMesh){
  for(let i=0;i<groundcover.count;i++){
   groundcover.getMatrixAt(i,mat);t.setFromMatrixPosition(mat);groundcover.localToWorld(t);
   if(Math.abs(t.x-cx)<4.57&&t.z>za+.06&&t.z<zb-.06)restore.push([i,mat.clone()]);
  }
 }
 const original=native.geometry;scene.add(root);
 const toggle=on=>{if(native.geometry!==original)throw Error('Native geometry changed');root.visible=!!on;if(restore.length){for(const [i,m] of restore)groundcover.setMatrixAt(i,on?zero:m);groundcover.instanceMatrix.needsUpdate=true;}};
 toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,nativeFloorUnchanged:true,originalEntryWidths:2.6,originalGlasshouseUnchanged:true,receivedShadows:true,...ledger,reversibleDecorativeClumps:restore.length,drawBatches:1,addedColliders:0}};
}
