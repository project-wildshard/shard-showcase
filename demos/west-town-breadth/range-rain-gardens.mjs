import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';
const C=x=>new T.Color(x),V=(...p)=>new T.Vector3(...p);
const {lerp:L,smoothstep:S}=T.MathUtils;
const {PI}=Math;
const R=(x,y=0)=>{const f=Math.sin(112.058*x+39.29*y+2.14)*42919.53;return f-Math.floor(f);};
const q=x=>+x.toFixed(3);
const ROOT='Range Gate rain gardens · stone collectors';
const pal={stone:C('#b6a482'),stain:C('#807f6b'),slate:C('#595f56'),ring:C('#c0b096'),loam:C('#787f60'),mud:C('#525e50'),leaf:C('#728054')};
const cases=[
 [{x:-48.63,z:70.95,rx:3.96,rz:3.15,ang:.26},{x:-51.65,z:70.36,rx:3.85,rz:3.19,ang:-.24},{x:-54.55,z:70.9,rx:3.81,rz:3.2,ang:.18},{x:-47.05,z:72.65,rx:3.22,rz:2.62,ang:.21},{x:-59.7,z:72.0,rx:3.81,rz:3.09,ang:-.2},{x:-61.4,z:75.44,rx:3.45,rz:2.79,ang:.14}],
 [{x:-23.12,z:73.5,rx:3.44,rz:2.56,ang:-.18},{x:-22.14,z:77.3,rx:3.42,rz:2.85,ang:.21},{x:-21.60,z:71.9,rx:3.12,rz:2.49,ang:.28},{x:-23.87,z:76.5,rx:2.93,rz:2.67,ang:.18},{x:-20.55,z:73.75,rx:2.92,rz:2.64,ang:-.13},{x:-21.95,z:68.34,rx:2.62,rz:2.41,ang:.07}],
];

function xz(c,t,u=1){
 const a=t*PI*2,rx=c.rx*u*Math.cos(a),rz=c.rz*u*Math.sin(a),dx=Math.cos(c.ang),dz=Math.sin(c.ang);
 const slip=1+.022*Math.sin(a*3.0+.64)+.029*Math.cos(a*5-.72);
 return [c.x+(rx*dx-rz*dz)*slip,c.z+(rx*dz+rz*dx)*slip];
}
function buffer(pos,idx,uv,colors){
 const m=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setIndex(idx);
 if(uv)m.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 if(colors){const stride=colors.length*3/pos.length;if(stride!==3&&stride!==4)throw Error('Invalid garden color stride');m.setAttribute('color',new T.Float32BufferAttribute(colors,stride));}
 m.computeVertexNormals();return m;
}
function waterMaterial(){
 const m=new T.MeshPhysicalMaterial({color:'#4a746a',roughness:.235,metalness:.13,clearcoat:.91,clearcoatRoughness:.15,side:T.DoubleSide});
 m.customProgramCacheKey=()=> 'wildshard-range-collector-water-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 collectorXYZ;varying float collectorRadius;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n collectorXYZ=position;collectorRadius=uv.x;');
  s.fragmentShader=`varying vec3 collectorXYZ;varying float collectorRadius;
float wetNoise(vec2 p){vec3 f=fract(p.xyx*vec3(.0917,.1031,.13787));f+=dot(f,f.yxz+33.41);return fract((f.x+f.y)*f.z);}
`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 {
 vec2 p=collectorXYZ.xz;
 float r=collectorRadius;
 float a=sin(4.89*p.x+2.39*p.y+.68*sin(p.y*6.21));
 float b=sin(6.71*p.y-2.91*p.x+.39*sin(p.x*4.11));
 float c=cos(7.67*(p.x+p.y)-.41*sin(p.y*11.11));
 float lod=max(length(dFdx(p)),length(dFdy(p)));
 float fine=1.-smoothstep(.057,.18,lod);
 vec3 deep=vec3(.072,.158,.139),shore=vec3(.19,.266,.183);
 vec3 col=mix(deep,shore,smoothstep(.67,1.,r));
 col*=.89+.21*fine*(.44*a+.32*b+.24*c);
 float line=pow(max(.0,a*.51+b*.26+c*.23),8.)*fine;
 col+=vec3(.11,.14,.12)*line+.041*wetNoise(floor(p*15.3))*fine;
 diffuseColor.rgb=mix(diffuseColor.rgb,col,.79);
 }
 `);
 };
 return m;
}
function liftWall(d,c,base,height,index){
 const n=57;
 let stones=0;
 for(let course=0;course<3;course++)for(let j=0;j<n;j++){
  const t0=(j+.017+.15*(course%2))/n,t1=(j+.983+.15*(course%2))/n;
  const u0=course===2?.827:.822,u1=course===0?1.013:course===1?1.001:1.022;
  const lower=base+(course===0?-.021:course===1?.21:.419),upper=base+(course===0?.207:course===1?.421:.557);
  const a=xz(c,t0,u0),b=xz(c,t0,u1),e=xz(c,t1,u0),f=xz(c,t1,u1);
  const points=[[a[0],lower,a[1]],[b[0],lower,b[1]],[f[0],lower,f[1]],[e[0],lower,e[1]],
   [a[0],upper,a[1]],[b[0],upper,b[1]],[f[0],upper,f[1]],[e[0],upper,e[1]]];
  const indices=[0,1,5,0,5,4,2,3,7,2,7,6,1,2,6,1,6,5,3,0,4,3,4,7,4,5,6,4,6,7,0,3,2,0,2,1];
  for(let k=0;k<indices.length;k+=3)[indices[k],indices[k+1]]=[indices[k+1],indices[k]];
  const tone=pal.stone.clone().lerp(pal.stain,.13+.55*R(j,course+index*5)).multiplyScalar(.88+.19*R(j+44,course));
  if(course===2)tone.lerp(pal.ring,.52);
  d.add('limestone',buffer(points.flat(),indices),tone,null,.056,j+course*500+index*1700);
  stones++;
 }
 return stones;
}
function addApron(root,c,h0,floorY){
 const p=[],m=[],ii=[],N=72,W=8;
 for(let j=0;j<=W;j++)for(let i=0;i<=N;i++){
  const u=j/W,t=i/N,k=xz(c,t,1.009+.29*u+(u*.028)*Math.sin(t*PI*10));
  const measured=floorY(k[0],k[1]);
  const y=Number.isFinite(measured)?measured:h0;
  p.push(k[0],y+L(.111,.015,u),k[1]);
  const color=pal.loam.clone().lerp(pal.ring,.39+.27*R(i,j)).lerp(pal.mud,S(u,.39,1)*.38);
  m.push(color.r,color.g,color.b,.88*(1-S(u,.59,1)));
  if(i&&j){const a=j*(N+1)+i,b=a-(N+1);ii.push(a-1,b-1,a,a,b-1,b);}
 }
 const mat=new T.MeshStandardMaterial({transparent:true,vertexColors:true,roughness:.96,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:T.DoubleSide});
 const mesh=new T.Mesh(buffer(p,ii,null,m),mat);mesh.renderOrder=1;mesh.name='Worn ground around the collector';
 mesh.receiveShadow=true;root.add(mesh);
}
function addWater(root,c,y){
 const p=[],ii=[],uv=[],N=72,W=9;
 for(let j=0;j<=W;j++)for(let i=0;i<=N;i++){
  const u=j/W,t=i/N,k=xz(c,t,u*.85);
  p.push(k[0],y+.0012*Math.sin(k[0]*14.9)*Math.cos(k[1]*11.8),k[1]);uv.push(u,t);
  if(i&&j){const a=j*(N+1)+i,b=a-(N+1);ii.push(a-1,b-1,a,a,b-1,b);}
 }
 const mesh=new T.Mesh(buffer(p,ii,uv),waterMaterial());mesh.name='Mottled wet collector surface';mesh.receiveShadow=true;root.add(mesh);
}
function addPlants(root,c,floor,base,index){
 const p=[],colors=[],faces=[];
 for(let j=0;j<13;j++){
  const a=j*2.39996,dx=Math.cos(a),dz=Math.sin(a),h=.15+.47*R(j+index*99),rr=.08+.19*R(j+15,index),w=.03+.013*R(j+4,6);
  const shade=pal.leaf.clone().lerp(C('#af9f60'),.17+.45*R(j+919));
  const at=p.length/3;
  for(let k=0;k<=7;k++){
   const t=k/7,rad=rr*t*t;
   for(const sign of [-1,1]){p.push(rad*dx+sign*(-dz)*w*(1-t),h*(t-.115*t*t),rad*dz+sign*dx*w*(1-t));colors.push(...shade.clone().multiplyScalar(.73+.48*t).toArray());}
   if(k){const a=at+k*2;faces.push(a-2,a-1,a,a-1,a+1,a);}
  }
 }
 const geometry=buffer(p,faces,null,colors),m=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
 const plants=[];
 for(let j=0;j<63;j++){
  const t=.30+R(j,index*83+j)*.49,u=.78+.47*R(j+100,index*71);
  const [x,z]=xz(c,t,u),g=floor(x,z);
  if(!Number.isFinite(g)||Math.abs(g-base)>.27)continue;
  const y=u<.846?base+.333:u<=1.035?base+.544:g+.017;
  plants.push([x,y,z,.43+.74*R(j+1,index),R(j+501,index*14)*PI*2]);
 }
 const batch=new T.InstancedMesh(geometry,m,plants.length);batch.name='Low rushes at the settling edge';batch.receiveShadow=true;
 const transform=new T.Matrix4(),rot=new T.Quaternion(),up=V(0,1,0);
 for(const [j,[x,y,z,s,theta]] of plants.entries()){rot.setFromAxisAngle(up,theta);transform.compose(V(x,y,z),rot,V(s,s,s));batch.setMatrixAt(j,transform);}
 batch.computeBoundingSphere();root.add(batch);return plants.length;
}
export function buildRangeRainGardens({scene,floorY,conflicts}){
 const root=new T.Group();root.name=ROOT;
 const d=drafter(),reports=[];
 for(const [i,spots] of cases.entries()){
  let site=null;
  const rec=[],search=[...spots];
  const xs=i===0?[-50.8,-54.8,-57.8,-61.0,-64.7,-46.6]:[-23.2,-20.5,-18.8,-25.45];
  for(const z of [68.2,71.8,74.7,78.7,88.3,92.6])for(const x of xs)search.push({x,z,rx:i===0?3.07:2.62,rz:i===0?2.51:2.28,ang:(i?-.16:.24)});
  for(const c of search){
   let blocked=false,ground=[],offset=100;
   for(let j=0;j<=4&&!blocked;j++)for(let k=0;k<27;k++){
    const u=j/4*1.31,[x,z]=xz(c,k/27,u),y=floorY(x,z);
    const clash=conflicts?.(x,z,y);
    if(!Number.isFinite(y)||y<-.09||y>.34||Math.abs(x+36)<6.55||clash){
     if(rec.length<14)rec.push([c.x,c.z,q(x),q(z),y,clash||null]);
     blocked=true;break;
    }
    ground.push(y);offset=Math.min(offset,Math.abs(x+36));
   }
   if(blocked||Math.max(...ground)-Math.min(...ground)>.23)continue;
   site={c,y:Math.min(...ground),ground:ground.length,offset};break;
  }
  if(!site)throw Error('Range rain garden footprint '+i+' overlaps protected routes or structures: '+JSON.stringify(rec));
  const {c,y,ground,offset}=site;
  const stones=liftWall(d,c,y,.56,i);
  addApron(root,c,y,floorY);addWater(root,c,y+.386);
  const plants=addPlants(root,c,floorY,y,i);
  const [a,b]=xz(c,.73,.96);
  d.add('limestone',new T.CylinderGeometry(.19,.22,.35,10).translate(a,y+.681,b),pal.slate);
  d.add('iron',new T.CylinderGeometry(.081,.081,.28,10).rotateZ(PI/2).translate(a+.105,y+.777,b),C('#978864'));
  reports.push({position:[c.x,q(y),c.z],dimensions:[q(2.042*c.rx),q(2.042*c.rz)],stoneCount:stones,rushes:plants,footprintSamples:ground,minimumRouteSetback:q(offset)});
 }
 d.attach(root);scene.add(root);
 return {root,receipt:{reports,waterScenes:2,visualOnly:true,originalRoutesChanged:false}};
}
