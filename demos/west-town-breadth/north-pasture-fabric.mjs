import * as T from 'three';
const q=n=>+n.toFixed(3),C=x=>new T.Color(x),V=(...x)=>new T.Vector3(...x);
const R=(i,j=0)=>{const x=Math.sin(i*49.387+j*132.71+6.517)*36214.895;return x-Math.floor(x);};
const frag=`
float npH(vec2 p){vec3 x=fract(p.xyx*vec3(.1031,.1173,.13787));x+=dot(x,x.yxz+19.19);return fract((x.x+x.y)*x.z);}
float npN(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(npH(i),npH(i+vec2(1.,0.)),a.x),mix(npH(i+vec2(0.,1.)),npH(i+1.),a.x),a.y);}
`;
const mask=`
 vec3 view=-vViewPosition;
 vec3 p=cameraPosition+vec3(dot(viewMatrix[0].xyz,view),dot(viewMatrix[1].xyz,view),dot(viewMatrix[2].xyz,view));
 vec2 a=p.xz;
 float z=-a.y;
 float coverage=smoothstep(70.,94.,z)*(1.-smoothstep(140.,152.,z))*
                smoothstep(-112.,-97.,a.x)*(1.-smoothstep(-9.,2.,a.x));
 float reach=npN(a*vec2(.030,.086)),soil=npN(a*.23),walk=npN(a*.67);
 float skirt=abs(a.x+41.+2.3*sin(.075*a.y)+5.6*(reach-.5));
 float moist=(1.-smoothstep(.5,5.8,abs(a.x+66.+5.0*sin(a.y*.114))))*(.31+.67*reach);
 float turf=smoothstep(.22,.82,reach+.23*npN(a*.085));
 float sc=max(length(dFdx(a)),length(dFdy(a)));
 float grit=npN(a*16.76)*(1.-smoothstep(.029,.14,sc));
 vec3 light=mix(vec3(.247,.277,.125),vec3(.399,.365,.204),walk*.51+.21);
 vec3 dark=mix(vec3(.128,.198,.092),vec3(.284,.325,.16),soil*.52+.24);
 vec3 v=mix(dark,light,turf*.77+.13);
 v=mix(v,v*vec3(.55,.73,.59),.60*moist);
 float orients=npN(vec2(a.x*.42+a.y*.101,a.y*2.19));
 v*=.83+.18*walk+.12*orients+.16*grit;
 v=mix(v,mix(vec3(.278,.246,.160),vec3(.388,.342,.218),soil),.23*(1.-smoothstep(3.,13.,skirt)));
 diffuseColor.rgb=mix(diffuseColor.rgb,v,coverage*.91);
 roughnessFactor=mix(roughnessFactor,.93-.11*moist,coverage);
`;
const strips=[
 {x:-76,z:-92,end:-139,dx:6.8,k:831},
 {x:-22,z:-83,end:-133,dx:3.6,k:558},
 {x:-59,z:-105,end:-139,dx:4.4,k:221},
];
function leafCanopy(k){
 const a=[],c=[],ix=[];
 for(let i=0;i<8;i++){
  const y=.51+.23*R(i,k),rd=.19+.12*R(i+41,k),ph=2.4*i,off=a.length/3;
  for(let j=0;j<=7;j++)for(let u=0;u<12;u++){
   const th=(u/12)*Math.PI*2,lat=(j/7)*Math.PI,r=rd*Math.sin(lat)*(.82+.29*R(i+9*u,k));
   a.push(r*Math.cos(th)+.17*Math.cos(ph),y+.23*Math.cos(lat)+.037*Math.sin(th*5+j)*Math.sin(lat),r*Math.sin(th)+.15*Math.sin(ph));
   c.push(...C(['#5e754e','#749055','#566f4c','#849361'][(i+u+k)%4]).multiplyScalar(.80+.28*R(i+u*7,j)).toArray());
   if(j){const b=off+j*12+u,d=off+j*12+(u+1)%12;ix.push(b,d,b-12,d,d-12,b-12);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(a,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ix);g.computeVertexNormals();return g;
}
export function buildNorthPastureFabric({scene,base,support}){
 const source=base.getObjectByName('WIP_precinct_ground');
 if(!source?.isMesh||!/^meadow( |$)/.test(source.material.name))throw Error('Original northern meadow material missing');
 const mat=source.material,finish=mat.clone();
 finish.customProgramCacheKey=()=>mat.customProgramCacheKey()+'/north-pasture-v1';
 finish.onBeforeCompile=(s,r)=>{
  mat.onBeforeCompile(s,r);
  s.fragmentShader=frag+s.fragmentShader.replace('#include <metalnessmap_fragment>',`{ ${mask} }\n#include <metalnessmap_fragment>`);
 };
 const g=new T.Group();g.name='Northern grazed fields and pollarded field boundaries';
 const rows=[[],[],[]],foot=[];
 for(const {x,z,end,dx,k} of strips){
  for(let i=0;i<125;i++){
   const s=R(i+9,k),bz=T.MathUtils.lerp(z,end,s),bx=x+dx*Math.sin(s*2.7+k)+2.8*(R(i,k)-.5);
   const tall=R(i+17,k)<.30,h=tall?2.40+1.68*R(i,k+11):.56+1.15*R(i,k+21);
   const wide=h*(tall?.66:.91)*(.82+.24*R(i,k+81));
   if(foot.some(p=>Math.hypot(p.x-bx,p.z-bz)<(tall?3.2:1.25)))continue;
   if(![[0,0],[-wide*.55,0],[wide*.55,0],[0,-wide*.55],[0,wide*.55]].every(([p,u])=>support(bx+p,bz+u)))continue;
   const at={x:bx,y:-.032,z:bz,h,wide,turn:R(i+19,k)*Math.PI*2};
   rows[i%3].push(at);foot.push(at);
  }
 }
 const bark=new T.CylinderGeometry(.032,.06,.69,7).translate(0,.319,0);
 const barkMat=new T.MeshStandardMaterial({color:'#554d39',roughness:.95});
 const leafMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.98,side:T.DoubleSide});
 for(const [k,list] of rows.entries()){
  const trees=new T.InstancedMesh(leafCanopy(k),leafMat,list.length),twigs=new T.InstancedMesh(bark,barkMat,list.length),o=new T.Object3D();
  for(const [i,{x,y,z,h,wide,turn}] of list.entries()){
   o.position.set(x,y,z);o.rotation.y=turn;o.scale.set(wide,h,wide*.88);o.updateMatrix();
   trees.setMatrixAt(i,o.matrix);twigs.setMatrixAt(i,o.matrix);
  }
  trees.computeBoundingSphere();twigs.computeBoundingSphere();g.add(trees,twigs);
 }
 const newGeometry=source.geometry;
 const toggle=on=>{if(source.geometry!==newGeometry)throw Error('Underlying pasture geometry changed'); source.material=on?finish:mat;g.visible=!!on;};
 scene.add(g);toggle(true);
 return {toggle,receipt:{renderOnly:true,originalGroundUnchanged:true,originalGeometry:source.name,grovePlants:foot.length,trees:foot.filter(p=>p.h>2).length,plantExtent:[Math.min(...foot.map(a=>a.x)),Math.max(...foot.map(a=>a.x)),Math.min(...foot.map(a=>a.z)),Math.max(...foot.map(a=>a.z))].map(q)}};
}
