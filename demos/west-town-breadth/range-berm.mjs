import * as T from 'three';
import {buildRangeChalkCoppice} from './range-chalk-coppice.mjs';

const name=/range.*land.*south.*landscape.*berm.*78.*12/i;
const originals={'moss':56,palegrass:40,shadow:12,cliff:40,grass:74};
const V=(...a)=>new T.Vector3(...a),C=x=>new T.Color(x);
const pi2=2*Math.PI;
const R=n=>{const v=Math.sin(n*51.83+.91)*13048.37;return v-Math.floor(v);};
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const smooth=t=>{const a=clamp(t,0,1);return a*a*(3-2*a);};
const sample=(x,z)=>Math.sin(x*.61+z*1.11)*.54+Math.sin(x*1.11-z*.65)*.31+Math.sin(x*2.19+z*1.41)*.15;
const moist=C('#626747'),grass=C('#858357'),shale=C('#777367'),loam=C('#6f6853');
export function fitRangeBerm({scene,base,floorY,chalkCoppice=false}){
 const originalsFound={},donors=[];
 base.traverse(o=>{
  if(!o.isMesh||!name.test(o.parent?.name??''))return;
  const mat=String(o.material.name).split(' · ')[0],slot=mat.replace('RANGE LAND ','');
  const tris=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;
  if(originals[slot]!==tris||originalsFound[slot])throw Error('Range berm donor changed: '+[mat,tris]);
  originalsFound[slot]=tris;donors.push(o);
 });
 if(donors.length!==5)throw Error('Five original Range berm surfaces required');
 const ray=new T.Raycaster(),up=V(),down=V(0,-1,0);
 function native(x,z){
  ray.set(up.set(clamp(x,-91.999,-14.001),12,clamp(z,156.001,167.999)),down);ray.far=13;
  const y=ray.intersectObjects(donors,false)[0]?.point.y;
  if(y===undefined)throw Error('Missing measured Range berm surface '+[x,z]);
  return y;
 }
 const x0=-92,z0=156,dx=.39,dz=.25,nx=200,nz=48,stride=nx+1;
 const values=new Float32Array(stride*(nz+1)),yValues=new Float32Array(values.length);
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++)values[j*stride+i]=native(x0+i*dx,z0+j*dz);
 const get=(i,j)=>values[clamp(j,0,nz)*stride+clamp(i,0,nx)];
 const pos=[],uvs=[],index=[],col=[];
 let maxShift=0,peak=0,locked=0;
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const x=x0+i*dx,z=z0+j*dz,yRaw=get(i,j),border=i===0||i===nx||j===0||j===nz;
  const weight=border?0:smooth((yRaw-.65)/.95)*smooth(Math.min(i,nx-i,j,nz-j)/4.);
  let total=0;
  for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
   total+=(3-Math.abs(a))*(3-Math.abs(b))*get(i+a,j+b);
  }
  // Round the angular donor joins in place. A softly eroded ridgeline
  // keeps the original lip, point maxima, x/z envelope and all toes.
  const rough=sample(x,z),shift=clamp(total/81-yRaw,-.31,.25)+.099*rough;
  const y=clamp(yRaw+weight*shift,.010,10.03);
  if(weight===0)locked++;
  peak=Math.max(peak,y);maxShift=Math.max(maxShift,Math.abs(y-yRaw));
  yValues[j*stride+i]=y;
  pos.push(x,y,z);uvs.push(x,z);
  if(i<nx&&j<nz){
   const k=j*stride+i;
   index.push(k,k+stride,k+1,k+1,k+stride,k+stride+1);
  }
  const riseX=(get(i+1,j)-get(i-1,j))/(2*dx),riseZ=(get(i,j+1)-get(i,j-1))/(2*dz);
  const slope=Math.hypot(riseX,riseZ),patch=.47+.31*sample(x*.51,z*.53)+.13*rough;
  const expose=smooth((slope-.62)*1.04)*smooth((y-.3)/1.2)*smooth((sample(x*.83-11,z*.35)+.24)*1.27);
  const mat=moist.clone().lerp(grass,clamp(patch,.02,.94)).lerp(loam,.24*smooth((rough+.06)*.99))
   .lerp(shale,expose*.63).multiplyScalar(.94+.12*sample(x*2.02,z*1.17));
  col.push(mat.r,mat.g,mat.b);
 }
 const geometry=new T.BufferGeometry();
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
 geometry.setAttribute('color',new T.Float32BufferAttribute(col,3));
 geometry.setIndex(index);geometry.computeVertexNormals();
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.99,side:T.DoubleSide});
 mat.customProgramCacheKey=()=>'range berm matte sandstone grain v1';
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 grainPos;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n grainPos=(modelMatrix*vec4(transformed,1.0)).xyz;');
  s.fragmentShader=`varying vec3 grainPos;
   float bermSeed(vec2 p){p=fract(p*vec2(.1031,.1166));p+=dot(p,p.yx+31.73);return fract((p.x+p.y)*p.x);}
   float bermNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(bermSeed(i),bermSeed(i+vec2(1.,0.)),f.x),
      mix(bermSeed(i+vec2(0.,1.)),bermSeed(i+1.),f.x),f.y);
   }
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  {
   vec2 p=grainPos.xz+vec2(0.,grainPos.y*.53);
   float d=max(length(dFdx(p)),length(dFdy(p)));
   float rip=1.-smoothstep(.016,.052,d), grain=bermNoise(p*37.0)-.5, pebbles=bermNoise(p*9.0)-.5;
   diffuseColor.rgb*=1.+.24*pebbles*(1.-smoothstep(.06,.19,d))+.20*rip*grain;
  }`);
 };
 const hill=new T.Mesh(geometry,mat);hill.name='Range south berm rounded planted sandstone slope';
 hill.castShadow=true;hill.receiveShadow=true;
 const root=new T.Group();root.name='Range ridge unchanging source envelope';root.add(hill);
 const floor=[];
 for(let x=x0;x<=-14;x+=3){
  const a=floorY(x,155.5),b=floorY(x,168.5);
  if(a===null||b===null||Math.max(a,b)>.11)throw Error('Unexpected terrain at Range berm toe '+x);
  floor.push([x,a,b]);
 }
 // Recess faint exposed fragments into the steep side for a non-uniform
 // edge. Native walk positions remain untouched and fragments are high.
 function surfaceAt(x,z){
  const u=clamp((x-x0)/dx,0,nx-.0001),v=clamp((z-z0)/dz,0,nz-.0001);
  const i=Math.floor(u),j=Math.floor(v),m=u-i,n=v-j,k=j*stride+i;
  return (1-n)*((1-m)*yValues[k]+m*yValues[k+1])+n*((1-m)*yValues[k+stride]+m*yValues[k+stride+1]);
 }
 const shaleMesh=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.98}),129);
 shaleMesh.name='Banked weathered shale along the Range slope';
 const m=new T.Object3D();let rocks=0;
 for(let g=0;g<12;g++){
  const u=-87+g*6.24+R(8+g*3)*2;
  for(let n=0;n<14;n++){
   const k=397*g+n*79+3,a=R(k)*pi2,rad=R(k+12)*2.9,x=u+Math.cos(a)*rad,z=159.7+Math.sin(a)*rad*.39+R(g*19)*1.0;
   const y=surfaceAt(x,z);
   if(y<1.55||y>8.55||rocks===129||sample(x*.50,z*.61)<-.22)continue;
   const f=.09+.31*R(k+8)**1.6,q=(k%5===0)?1.64:1;
   m.position.set(x,y-.049,z);m.scale.set(f*q,.087+.14*R(k+39),f*.61);
   m.rotation.set(.36+R(k+31)*.21,a*.47,.28*(R(k+13)-.5));m.updateMatrix();
   shaleMesh.setMatrixAt(rocks,m.matrix);shaleMesh.setColorAt(rocks,shale.clone().lerp(loam,.60*R(k+99)).multiplyScalar(.82+.25*R(k+44)));rocks++;
  }
 }
 shaleMesh.count=rocks;shaleMesh.castShadow=true;shaleMesh.receiveShadow=true;root.add(shaleMesh);
 const coppice=chalkCoppice?buildRangeChalkCoppice({root,surfaceAt}):null;
 for(const o of donors)o.visible=false;
 scene.add(root);
 if(rocks<55||maxShift>.415||peak<9.78)throw Error('Unexpected Range berm envelope '+[rocks,maxShift,peak]);
 return {bounds:[-92,-14,156,168],surfaceTriangles:index.length/3,lockedGroundVertices:locked,
   peak,maxShift,coarseSourceTriangles:Object.values(originalsFound).reduce((a,b)=>a+b,0),
   rocks,...(coppice?{coppice}:{}),toePoints:floor.length*2,visualOnly:true,sourceFloorChanged:false,sourceCollisionChanged:false};
}
