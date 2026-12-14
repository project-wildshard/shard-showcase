import * as T from 'three';
import {hash,groundAtWalk} from './world.mjs';
import {cliffPathSeat} from './russet-cliff-path.mjs';
const dim=256;
const clamp=(a,b,u)=>Math.max(a,Math.min(b,u));
export function packCliffMask(path){
 const points=path.points,pad=5.4,x0=Math.min(...points.map(q=>q.x))-pad,z0=Math.min(...points.map(q=>q.z))-pad;
 const x1=Math.max(...points.map(q=>q.x))+pad,z1=Math.max(...points.map(q=>q.z))+pad;
 const data=new Uint8Array(dim*dim),sx=(x1-x0)/dim,sz=(z1-z0)/dim;
 for(let j=1;j<points.length;j++){
  const a=points[j-1],b=points[j],X0=clamp(0,dim-1,Math.floor((Math.min(a.x,b.x)-pad-x0)/sx)),X1=clamp(0,dim-1,Math.ceil((Math.max(a.x,b.x)+pad-x0)/sx));
  const Z0=clamp(0,dim-1,Math.floor((Math.min(a.z,b.z)-pad-z0)/sz)),Z1=clamp(0,dim-1,Math.ceil((Math.max(a.z,b.z)+pad-z0)/sz));
  const dx=b.x-a.x,dz=b.z-a.z,s2=dx*dx+dz*dz;
  for(let z=Z0;z<=Z1;z++)for(let x=X0;x<=X1;x++){
   const qx=x0+(x+.5)*sx-a.x,qz=z0+(z+.5)*sz-a.z,t=clamp(0,1,(qx*dx+qz*dz)/s2);
   const d=Math.hypot(qx-dx*t,qz-dz*t);
   const v=clamp(0,1,(3.6-d)/2.9),i=x+z*dim;
   data[i]=Math.max(data[i],Math.round(255*v*v*(3-2*v)));
  }
 }
 const tex=new T.DataTexture(data,dim,dim,T.RedFormat,T.UnsignedByteType);
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearFilter;tex.needsUpdate=true;
 return {tex,data,bounds:new T.Vector4(x0,z0,x1-x0,z1-z0)};
}
export function coatCliffPath(m){
 const old=m.onBeforeCompile.bind(m),key=m.customProgramCacheKey.bind(m),shown={value:0},bound={value:new T.Vector4()},mask={value:null},trailTint={value:new T.Vector3(.381,.265,.172)};
 m.onBeforeCompile=s=>{
  old(s);
  Object.assign(s.uniforms,{cliffPathOn:shown,cliffPathBounds:bound,cliffPathMask:mask,cliffPathTint:trailTint});
  const hook='#include <normal_fragment_maps>';
  s.fragmentShader='uniform float cliffPathOn;uniform vec4 cliffPathBounds;uniform sampler2D cliffPathMask;uniform vec3 cliffPathTint;\n'+s.fragmentShader.replace(hook,hook+`
   if(cliffPathOn>.5){
    vec2 uv=(pFrontier.xz-cliffPathBounds.xy)/cliffPathBounds.zw;
    if(all(greaterThan(uv,vec2(0.)))&&all(lessThan(uv,vec2(1.)))){
     float p=texture2D(cliffPathMask,uv).r;
     float grad=lsN(pFrontier.xz*.65);
     float blend=smoothstep(.20,.84,p*(.80+.33*grad));
     diffuseColor.rgb=mix(diffuseColor.rgb,cliffPathTint*(.74+.33*grad),blend*.56);
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>key()+':native-cliff-path-tint-2';
 return q=>{shown.value=+!!q;mask.value=q?.tex??null;if(q){bound.value.copy(q.bounds);trailTint.value.set(...(q.tint??[.381,.265,.172]));}};
}
export function placeCliffPath(path){
 const g=new T.Group(),N=Math.floor(path.length/37);
 const stone=new T.DodecahedronGeometry(.41,0),rock=new T.MeshStandardMaterial({roughness:.92,color:'#9b7965'});
 const cairns=new T.InstancedMesh(stone,rock,N*4),o=new T.Object3D();
 for(let i=0;i<N;i++){
  const p=cliffPathSeat(path,18+i*37),s=i%2?.1:-.08;
  const x=p.x+(i%2?3.42:-3.42)*Math.cos(p.yaw),z=p.z-(i%2?3.42:-3.42)*Math.sin(p.yaw),y=groundAtWalk(x,z);
  for(let j=0;j<4;j++){
   const r=(.97-.16*j)*(.79+.32*hash(i,j,11883));o.position.set(x+s*j,y+.16+.19*j,z);
   o.scale.set(r,.56*r,r*.91);o.rotation.set(.08*i,.41*i+j,.1*j);o.updateMatrix();cairns.setMatrixAt(i*4+j,o.matrix);
  }
 }
 cairns.computeBoundingSphere();cairns.castShadow=cairns.receiveShadow=true;g.add(cairns);
 const end=path.points.at(-1),tx=end.x+3.25,tz=end.z+1.91;
 const bannerGeometry=new T.PlaneGeometry(1.6,.67,12,5),pos=bannerGeometry.attributes.position;
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i);pos.setZ(i,.23*Math.sin(x*5.6+y*2.6)*(x+.8));}
 bannerGeometry.computeVertexNormals();
 const cloth=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.91,color:'#a86643'});
 const pole=new T.CylinderGeometry(.053,.081,3.05,9),m=new T.MeshStandardMaterial({roughness:.88,color:'#594539'});
 const y=groundAtWalk(tx,tz),p=new T.Mesh(pole,m);p.position.set(tx,y+1.48,tz);p.castShadow=true;g.add(p);
 const flag=new T.Mesh(bannerGeometry,cloth);flag.position.set(tx+.77,y+2.63,tz+.04);flag.castShadow=true;g.add(flag);
 const d=packCliffMask(path);
 return {root:g,raster:d,status:{length:path.length,rise:path.rise,grade:path.grade,markers:N,endpoint:path.points.at(-1)},
  dispose(){stone.dispose();rock.dispose();cairns.dispose();bannerGeometry.dispose();cloth.dispose();pole.dispose();m.dispose();d.tex.dispose();}};
}
