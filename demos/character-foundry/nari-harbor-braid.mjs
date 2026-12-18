import * as T from 'three';
const P=Math.PI,R=2*P,S=Math.sin,C=Math.cos;
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),sm=T.MathUtils.smoothstep;
export const HARBOR_BRAID='Harbor utility braid';
export function harborHairline(x,z){
 const a=Math.atan2(x,z+.013),f=Math.max(0,C(a)),b=Math.max(0,-C(a));
 const part=Math.exp(-(((a+.34)/.18)**2)),sweep=Math.exp(-(((a-.52)/.69)**2));
 return .026+.028*f-.064*b+.007*part-.013*sweep-.008*S(a)*f+.0014*S(9.0*a);
}
export function harborPath(t){
 return [.001+.080*t-.023*S(P*t),-.316*t-.006*S(2*P*t),-.004-.112*S(P*.58*t)**.72-.024*t];
}
function create(points,uv,ids,colors,m,root,name){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 if(colors)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.setIndex(ids);g.computeVertexNormals();
 const mesh=new T.Mesh(g,m);mesh.name=name;root.add(mesh);return mesh;
}
/** Cap-free projected hair: clip the underlying head triangle chart at
 * the draft, retain natural cranium curvature, and add a low loft for
 * each continuous sweep. This avoids a converging polar seam. */
export function addHarborBraid(parent,sample,base){
 const src=sample.geometry.attributes.position,index=sample.geometry.index.array;
 const color=base.color.clone().lerp(new T.Color(0x2e231e),.30);
 const roots=new T.MeshPhysicalMaterial({color,roughness:.73,specularIntensity:.22,anisotropy:0,side:T.FrontSide});
 roots.transparent=true;roots.depthWrite=true;roots.alphaTest=.022;
 roots.customProgramCacheKey=()=>'Harbor scalp cut and combed part';
 roots.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 weave;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nweave=uv;');
  sh.fragmentShader='varying vec2 weave;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float axis=weave.x,edge=weave.y;
   float grain=axis*115.0;
   float fade=1.-smoothstep(.25,1.02,fwidth(grain));
   float broad=.88+.21*cos(axis*36.0)+.061*cos(axis*89.0);
   diffuseColor.rgb*=broad+.075*cos(6.283185*grain)*fade;
   float hairPart=exp(-pow((abs(axis)-.008)/.014,2.))*(1.-smoothstep(.021,.059,edge));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.104,.068,.052),.36*hairPart);
   diffuseColor.a*=smoothstep(.0001,.0084,edge);
  `);
 };
 const evalCut=p=>{
  const ear=sm(Math.abs(p.x),.070,.082)*(1-sm(p.y,.032,.068));
  return p.y-harborHairline(p.x,p.z)-.022*ear;
 };
 const point=i=>v().fromBufferAttribute(src,i);
 const pts=[],uv=[],ids=[],weight=[];
 // Share vertices across clipped source triangles so their directional
 // highlights follow native skull normals, not individual hair patches.
 const tess=new Map();
 const insert=(p,key,d)=>{
  if(tess.has(key))return tess.get(key);
  const axis=p.x+.025*(p.z+.010)*S(8.0*p.y)-.022+.021*(p.z+.012);
  const front=sm(p.z,.009,.074),edge=sm(d,0,.016);
  const uplift=.0027+(.0011+.0021*edge+.0011*front*edge)*sm(Math.abs(axis),.0001,.010)
    +.0016*Math.exp(-(((p.x+.047)/.037)**2))*front*edge;
  const n=p.clone().sub(v(0,.002,-.009)).normalize(),q=p.clone().addScaledVector(n,uplift);
  const k=pts.length/3;pts.push(...q.toArray());uv.push(axis*7.0,d);weight.push(d);tess.set(key,k);return k;
 };
 const split=(a,b,c)=>{
  const corners=[a,b,c],poly=[];
  for(let k=0;k<3;k++){
   const x=corners[k],y=corners[(k+1)%3],p=evalCut(x),q=evalCut(y);
   const key=i=>i.toArray().map(v=>Math.round(v*200000)).join(',');
   if(p>=0)poly.push(insert(x,key(x),p));
   if((p<0)!==(q<0)){
    const w=x.clone().lerp(y,p/(p-q));poly.push(insert(w,key(w),0));
   }
  }
  for(let k=1;k+1<poly.length;k++)ids.push(poly[0],poly[k],poly[k+1]);
 };
 for(let j=0;j<index.length;j+=3){
  const a=point(index[j]),b=point(index[j+1]),c=point(index[j+2]),marks=[evalCut(a),evalCut(b),evalCut(c)];
  if(Math.max(...marks)<-.021)continue;
  const ab=a.clone().lerp(b,.5),bc=b.clone().lerp(c,.5),ca=c.clone().lerp(a,.5);
  split(a,ab,ca);split(ab,b,bc);split(ca,bc,c);split(ab,bc,ca);
 }
 const full=create(pts,uv,ids,null,roots,parent,'Harbor / clipped scalp with asymmetric cut');
 full.renderOrder=1;
 const positions=full.geometry.attributes.position, att=full.geometry.attributes.normal;
 const topology=Array.from({length:positions.count},()=>new Set());
 for(let i=0;i<ids.length;i+=3){
  const [a,b,c]=ids.slice(i,i+3);
  topology[a].add(b).add(c);topology[b].add(a).add(c);topology[c].add(a).add(b);
 }
 // Retain coverage by picking a contact shell first; smooth tangentially
 // and outward only. Native hairline pins cannot float off temple skin.
 const bind=positions.array.slice(),wip=positions.array.slice();
 for(let step=0;step<5;step++){
  const prev=Float32Array.from(wip);
  for(let i=0;i<positions.count;i++){
   const k=3*i,edge=sm(weight[i],.007,.025),ring=topology[i];
   if(!edge||!ring.size)continue;
   const at=v().fromArray(prev,k),origin=v().fromArray(bind,k),rad=origin.clone().sub(v(0,.020,-.010)).normalize();
   const target=v();for(const j of ring)target.add(v().fromArray(prev,3*j));
   const move=target.multiplyScalar(1/ring.size).sub(at).multiplyScalar(.39*edge);
   const p=at.add(move);
   const delta=p.clone().sub(origin),depth=delta.dot(rad);
   if(depth<-.00055)p.addScaledVector(rad,-.00055-depth);
   if(delta.length()>.0029)p.copy(origin).add(delta.setLength(.0029));
   p.toArray(wip,k);
  }
 }
 positions.array.set(wip);positions.needsUpdate=true;full.geometry.computeVertexNormals();
 for(let i=0;i<att.count;i++){
  const p=v().fromBufferAttribute(positions,i),n=v().fromBufferAttribute(att,i);
  const radial=v(p.x/(.084*.084),(p.y-.019)/(.112*.112),(p.z+.012)/(.095*.095)).normalize();
  const q=n.lerp(radial,sm(weight[i],.012,.029)*.28+.64).normalize();
  att.setXYZ(i,q.x,q.y,q.z);
 }
 att.needsUpdate=true;full.geometry.computeBoundingSphere();
 const ray=new T.Raycaster();ray.set(v(.040,-.012,-.26),v(0,0,1));
 const knot=(ray.intersectObject(sample,false)[0]?.point??v(.040,-.012,-.083)).clone();
 knot.x+=.0012;knot.z-=.0021;
 const curve=new T.CatmullRomCurve3(Array.from({length:17},(_,i)=>knot.clone().add(v(...harborPath(i/16)))));
 const N=112,frame=curve.computeFrenetFrames(N,false);
 const mat=new T.MeshPhysicalMaterial({color,roughness:.82,specularIntensity:.20,anisotropy:.19,vertexColors:true,side:T.DoubleSide});
 mat.customProgramCacheKey=()=>'Harbor braid lengthwise shallow filaments';
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 strand;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nstrand=uv;');
  sh.fragmentShader='varying vec2 strand;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float wire=(strand.x+.029*cos(strand.y*13.0))*17.0;
   diffuseColor.rgb*=.92+.099*cos(wire*6.283)*(1.-smoothstep(.25,1.06,fwidth(wire)));
  `);
 };
 const pp=[],tt=[],ii=[],cc=[],fraction=[];
 for(let strand=0;strand<3;strand++){
  const first=pp.length/3;
  for(let j=0;j<=N;j++)for(let i=0;i<=16;i++){
   const t=j/N,u=i/16,q=u*R,p=curve.getPointAt(t),phase=t*R*4.75+strand*R/3;
   const bunch=(.0083-.0021*t)*sm(t,0,.061)*(1.-.93*sm(t,.84,1.0));
   const over=.79+.21*C(phase+.4),side=bunch*C(phase),rise=bunch*S(phase)*.77;
   const strandR=(.0105-.0038*t)*(.63+.37*sm(t,0,.046))*(1-.957*sm(t,.89,1));
   p.addScaledVector(frame.normals[j],side+strandR*C(q)*over).addScaledVector(frame.binormals[j],rise+strandR*S(q));
   pp.push(...p.toArray());tt.push(u,t);fraction.push(t);
   const shade=.82+.14*S(P*u)**.62+.07*C(phase);cc.push(shade,shade*.98,shade*.93);
   if(i&&j){const h=first+j*17+i;ii.push(h-18,h-17,h,h-18,h,h-1);}
  }
 }
 const braid=create(pp,tt,ii,cc,mat,parent,'Harbor / three interlocking tapering locks'), attr=braid.geometry.attributes.position, rest=attr.array.slice();
 const tieMat=new T.MeshPhysicalMaterial({color:0x493529,roughness:.84,side:T.DoubleSide});
 const ties=[.025,.895].map((t,i)=>{
  const mesh=new T.Mesh(new T.TorusGeometry(i?.0067:.0079,.0013,10,30),tieMat);
  mesh.name='Harbor / bound cloth tie';const p=curve.getPointAt(t);
  mesh.position.copy(p);mesh.quaternion.setFromUnitVectors(v(0,0,1),curve.getTangentAt(t).normalize());
  parent.add(mesh);return {mesh,p,t};
 });
 const swing=(t,phase,walking)=>{const w=t*t*(walking?1:.29);return v(w*.018*S(phase-1.10*t),w*.0048*C(phase-.55*t),w*.007*S(phase-.82*t));};
 parent.userData.fitGroom=(phase,walking)=>{
  const dx=Array.from({length:N+1},(_,j)=>swing(j/N,phase,walking));
  for(let j=0;j<attr.count;j++){
   const t=fraction[j],d=dx[Math.round(t*N)],i=j*3;
   attr.setXYZ(j,rest[i]+d.x,rest[i+1]+d.y,rest[i+2]+d.z);
  }
  for(const {mesh,p,t} of ties)mesh.position.copy(p).add(swing(t,phase,walking));
  attr.needsUpdate=true;braid.geometry.computeVertexNormals();
 };
}
