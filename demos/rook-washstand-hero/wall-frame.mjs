import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const wood=new T.MeshStandardMaterial({color:'#5a4738',roughness:.85,vertexColors:true});
wood.customProgramCacheKey=()=> 'rook-framing-grain-v1';
wood.onBeforeCompile=s=>{
 s.vertexShader='attribute vec3 boardUV; varying vec3 vBoardUV;\n'+s.vertexShader
  .replace('#include <begin_vertex>','#include <begin_vertex>\nvBoardUV=boardUV;');
 s.fragmentShader='varying vec3 vBoardUV;\n'+s.fragmentShader
  .replace('#include <color_fragment>',`#include <color_fragment>
    vec3 q=vBoardUV;
    float ph=q.x*208.+3.5*sin(q.y*7.+q.z)+1.2*sin(q.y*31.+q.z*17.);
    float f=1.-smoothstep(.0018,.015,max(length(dFdx(q.xy)),length(dFdy(q.xy))));
    float large=.50+.25*sin(q.y*2.+q.z)+.20*cos(q.x*38.+q.y*12.);
    float seam=max(0.,sin(ph));float soft=pow(seam,11.);
    diffuseColor.rgb*=.91+.17*large+f*(.075*sin(ph)-.085*soft);
 `);
};
const iron=new T.MeshStandardMaterial({color:'#544c3f',metalness:.63,roughness:.57});
const frac=x=>x-Math.floor(x);
const p=n=>frac(Math.sin(n*49.71+3.1)*41131.62);
const beam=(a,b,w,depth,seed)=>{
 const A=new T.Vector3(...a),B=new T.Vector3(...b),len=A.distanceTo(B);
 const sh=new T.Shape(),x=w*.5,y=len*.5,e=.012;
 [[-x+e,-y],[x-e,-y],[x,-y+e],[x+.004*p(seed),y-e],[x-e,y],[-x+e,y],[-x,y-e],[-x,-y+e]]
  .forEach(([u,v],i)=>sh[i?'lineTo':'moveTo'](u,v));
 sh.closePath();
 const g=new T.ExtrudeGeometry(sh,{depth,bevelThickness:.008,bevelSize:.006,bevelSegments:2});
 const positions=g.attributes.position,color=[],board=[];
 for(let j=0;j<positions.count;j++){
  const q=positions.getY(j)/len,t=.79+.16*p(seed)+.085*Math.sin(q*5.2+seed*.2);
  color.push(t,t*.96,t*.93);board.push(positions.getX(j)+.3*positions.getZ(j),positions.getY(j),seed*.067);
 }
 g.setAttribute('color',new T.Float32BufferAttribute(color,3));
 g.setAttribute('boardUV',new T.Float32BufferAttribute(board,3));
 g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize()));
 return g.translate(...A.clone().lerp(B,.5).toArray());
};
export function newUpperTimber(){
 const g=new T.Group(),beams=[],pins=[];
 g.name='Rook lime plaster and repaired oak frame';
 const list=[-7.42,-6.17,-4.03,-2.31,2.23,4.01,6.05,7.4];
 for(const [i,x] of list.entries()){
  beams.push(beam([x,2.720,.046],[x+.014*Math.sin(i),4.14,.045],i===0||i===7?.119:.084,.074,20+i));
  for(const y of [2.86,4.07])pins.push(new T.CylinderGeometry(.014,.017,.012,8).rotateX(Math.PI/2).translate(x,y,.133));
 }
 // Short, non-repeating diagonal braces keep the two upper windows and sign clear.
 for(const [i,[x0,x1,y0,y1]] of [[-7.19,-6.44,2.76,3.57],[-3.95,-3.16,3.93,3.17],
  [3.09,3.74,3.28,3.96],[6.34,7.09,3.53,2.77]].entries())
  beams.push(beam([x0,y0,.051],[x1,y1,.052],.093,.059,42+i));
 for(const z of [.021]){
  beams.push(beam([-7.42,2.735,z],[7.4,2.746,z],.102,.137,30));
  beams.push(beam([-7.42,4.114,z],[7.4,4.144,z],.136,.134,61));
 }
 const o=new T.Mesh(mergeGeometries(beams),wood),h=new T.Mesh(mergeGeometries(pins.map(x=>x.toNonIndexed())),iron);
 o.castShadow=o.receiveShadow=h.receiveShadow=true;g.add(o,h);
 return g;
}
