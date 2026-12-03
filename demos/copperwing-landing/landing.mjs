import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const ref=[V(-15.45,0,54.12),V(-19.4,0,53.68),V(-24.1,0,53.33),V(-27.6,0,53.56),V(-29.28,0,52.73),V(-29.51,0,51.64)];
export const walk=new T.CatmullRomCurve3(ref);
const salt=s=>()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
export function landing(){
 const group=new T.Group(),brass=[],slate=[],oak=[],etched=[],R=salt(50622);
 function push(set,g,hex,noise=.14){
  if(g.index)g=g.toNonIndexed();
  const c=new T.Color(hex),a=g.attributes.position,cc=[];
  for(let j=0;j<a.count;j++){
   const x=a.getX(j),y=a.getY(j),z=a.getZ(j);
   const f=.89+noise*(.48+.33*Math.cos(x*8.1+z*7.4)+.24*Math.sin(y*43.1+z*12.4));
   cc.push(c.r*f,c.g*f,c.b*f);
  }
  g.deleteAttribute('uv');g.setAttribute('color',new T.Float32BufferAttribute(cc,3));set.push(g);
 }
 function rod(set,a,b,r0,r1,n,c){
  const d=b.clone().sub(a),g=new T.CylinderGeometry(r1,r0,d.length(),n,1);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));
  g.translate(...a.clone().lerp(b,.5).toArray());push(set,g,c);
 }
 function block(set,x,y,z,w,h,d,c,wear=.035){
  const g=new T.BoxGeometry(w,h,d,2,2,2).toNonIndexed(),a=g.attributes.position;
  for(let j=0;j<a.count;j++){
   const X=a.getX(j),Y=a.getY(j),Z=a.getZ(j),q=1-wear*(.8+.7*Math.cos(X*17+Z*19)+.33*Math.sin(Y*27+Z*33));
   a.setXYZ(j,X*q,Y*q,Z*q);
  }
  g.computeVertexNormals();g.translate(x,y,z);push(set,g,c,.21);
 }
 // Low rail plus seats sit in the gap between the original pavilion and stone terraces.
 // The rail ends before the meadow and keeps the original approach manoeuvring room.
 const z=50.36,x0=-30.68;
 const stones=[0x978a74,0x817769,0xa99b7f,0x8a8069];
 for(let i=0;i<10;i++){
  const x=x0+.574*i;
  block(slate,x,.105,z,.55,.205,.41,stones[i%4],.068);
  block(slate,x+.027,.215,z,.573,.048,.462,stones[(i+1)%4],.038);
 }
 for(const x of [-30.66,-29.15,-27.56,-25.52]){
  const y=.232;block(oak,x,y+.36,z,.153,.73,.18,0x695947,.023);
  block(oak,x,y+.704,z,.227,.065,.208,0x5f4d3e,.039);
  const a=x+.072;
  rod(brass,V(a,y+.13,z+.077),V(a,y+.49,z+.077),.032,.025,7,0x775e47);
 }
 const X=[-30.66,-29.15,-27.56,-25.52];
 for(let i=0;i<X.length-1;i++){
  const a=X[i],b=X[i+1];
  for(const y of [.52,.77])rod(brass,V(a,y,z),V(b,y,z),.018,.018,7,0x414d43);
  block(oak,(a+b)*.5,.923,z,b-a+.02,.111,.145,0x86664c,.019);
 }
 // Dark copper sight dial, with etched rings and directional cardinal tick marks.
 const x=-29.52,cZ=z+.041,base=.997;
 rod(brass,V(x,.865,cZ),V(x,base,cZ),.11,.12,16,0x42564b);
 rod(brass,V(x,base,cZ),V(x,base+.051,cZ),.244,.252,36,0xa08256);
 rod(brass,V(x,base+.050,cZ),V(x,base+.064,cZ),.206,.205,34,0x535f53);
 const ring=new T.TorusGeometry(.173,.005,7,44);ring.rotateX(-Math.PI/2);ring.translate(x,base+.065,cZ);push(etched,ring,0xbda774);
 for(let j=0;j<24;j++){
  const a=Math.PI*j/12,L=j%6===0?.039:.020,h=base+.068;
  rod(etched,V(x+.164*Math.cos(a),h,cZ+.164*Math.sin(a)),V(x+(.164-L)*Math.cos(a),h,cZ+(.164-L)*Math.sin(a)),.004,.005,5,0xc4ad79);
 }
 for(let j=0;j<4;j++){
  const a=Math.PI*j/2,r=j===0?.143:.110;
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute([x+.035*Math.sin(a),base+.066,cZ-.035*Math.cos(a),x+r*Math.cos(a),base+.067,cZ+r*Math.sin(a),x-.035*Math.sin(a),base+.066,cZ+.035*Math.cos(a)],3));g.computeVertexNormals();
  push(etched,g,j===0?0xe9c778:0xb7ab80);
 }
 // Low marker stones outside the path, in warm/cool alternation.
 for(let j=0;j<12;j++){
  const x=-19.05-j*.416,z=55.48+.045*Math.sin(j*.8);
  if(j>5&&j<9)continue;
  block(slate,x,.090,z,.319+.052*R(),.161,.30+.05*R(),stones[j%4],.12);
  if(j%4===0)block(brass,x,.179,z,.15,.032,.17,0x72795a,.047);
 }
 for(const [list,roughness,metalness,side] of [[slate,.94,0,T.FrontSide],[oak,.87,0,T.FrontSide],[brass,.61,.35,T.FrontSide],[etched,.68,.35,T.DoubleSide]]){
  const m=new T.Mesh(mergeGeometries(list),new T.MeshStandardMaterial({vertexColors:true,roughness,metalness,side}));
  const kind=list===oak?0:list===slate?1:2;
  m.material.customProgramCacheKey=()=> 'copperwing-yard-micro-'+kind;
  m.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 landingP;\n'+shader.vertexShader;
   shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlandingP=position;');
   shader.fragmentShader='varying vec3 landingP;\n'+shader.fragmentShader;
   const finish=kind===0?`
    float grain=sin(landingP.y*247.+landingP.z*198.+sin(landingP.x*6.6)*1.68);
    float knot=sin(landingP.z*126.+landingP.x*1.19+sin(landingP.x*7.1+landingP.y*15.)*1.2);
    diffuseColor.rgb*=.93+.068*grain+.042*knot;
   `:kind===1?`
    float moss=smoothstep(.48,.92,.46+.22*sin(11.4*landingP.x+4.8*landingP.z)+.22*cos(16.8*landingP.z-2.1*landingP.y));
    float fleck=fract(sin(dot(floor(226.*landingP),vec3(7.851,13.16,64.15)))*4329.13);
    diffuseColor.rgb=mix(diffuseColor.rgb*(.90+.17*fleck),vec3(.13,.155,.084),moss*.24);
   `:`
    float speck=fract(sin(dot(floor(137.*landingP),vec3(29.51,15.21,7.13)))*3671.17);
    float oxid=smoothstep(.70,.93,.51+.33*sin(19.*landingP.x+sin(24.*landingP.y)+39.*landingP.z));
    diffuseColor.rgb=mix(diffuseColor.rgb*(.93+.12*speck),vec3(.082,.129,.102),oxid*.21);
   `;
   shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+finish);
  };
  m.castShadow=list===slate||list===oak;m.receiveShadow=true;group.add(m);
 }
 group.name='Copperwing spectator rail and sight dial';return group;
}
