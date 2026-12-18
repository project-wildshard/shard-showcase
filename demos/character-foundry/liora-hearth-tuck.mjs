// Original Bell Courier Hearth Tuck. Compact asymmetric upper tie and
// segmented shoulder-short lower locks. No external artwork or game meshes.
import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),TAU=2*Math.PI,S=T.MathUtils.smoothstep,mix=T.MathUtils.lerp;
const wrap=x=>x-Math.floor(x),signed=x=>wrap(x+.5)-.5,bell=(x,w)=>Math.exp(-((x/w)**2));
const chart=(cap,u,v)=>{
 const P=cap.attributes.position,N=cap.attributes.normal,a=64*wrap(u),b=40*Math.min(.99999,Math.max(0,v)),j=65*Math.floor(b)+Math.floor(a);
 const get=src=>V().fromBufferAttribute(src,j).lerp(V().fromBufferAttribute(src,j+1),a%1).lerp(V().fromBufferAttribute(src,j+65).lerp(V().fromBufferAttribute(src,j+66),a%1),b%1);
 return {p:get(P),n:get(N).normalize()};
};
export function hearthHeight(u,v){
 const p=signed(u+.072-.12*v),roof=S(v,0,.26)*(1-S(v,.74,.99));
 const lane=TAU*(12*u+1.51*v+.22*Math.sin(TAU*u*3-2.9*v));
 const root=roof*(.0036*bell(p+.064,.073)+.0026*bell(p-.092,.122)-.0011*bell(p,.015));
 return root+.0009*roof*Math.max(0,.48+.52*Math.cos(lane))**1.75+.00055*roof*Math.sin(TAU*(7*u-1.91*v))**2;
}
function sample(cap,u,v,lift=0){
 const {p,n}=chart(cap,u,v);
 return p.addScaledVector(n,hearthHeight(u,v)+lift);
}
function cover(cap){
 const NX=154,NY=54,p=[],uv=[],idx=[];
 for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){
  const u=i/NX,v=j/NY,o=sample(cap,u,v);p.push(...o.toArray());
  uv.push(u+.037*Math.sin(TAU*(u+v*.46))+.025*v,v);
  if(i&&j){const a=j*(NX+1)+i;idx.push(a-NX-2,a-NX-1,a-1,a-NX-1,a,a-1);}
 }
 const geom=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(idx);geom.computeVertexNormals();
 const n=geom.attributes.normal;
 for(let j=0;j<=NY;j++){const q=j*(NX+1),a=V().fromBufferAttribute(n,q).add(V().fromBufferAttribute(n,q+NX)).normalize();n.setXYZ(q,...a.toArray());n.setXYZ(q+NX,...a.toArray());}
 return geom;
}
function softHair(cap=false,color=0x44312b){
 const m=new T.MeshPhysicalMaterial({color,roughness:.73,metalness:0,ior:1.42,specularIntensity:.14,side:T.DoubleSide,anisotropy:.17,sheen:.20,sheenColor:0x735046,sheenRoughness:.82,envMapIntensity:.33});
 if(cap){m.alphaToCoverage=true;m.alphaTest=.17;}
 m.customProgramCacheKey=()=>`hearth-tuck-v57853-${cap}`;
 m.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 combUV;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncombUV=uv;');
  sh.fragmentShader='varying vec2 combUV;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float u=combUV.x,v=combUV.y;
    float lane=u*${cap?'247.':'43.'}+1.42*sin(13.5*u-4.7*v)+.56*sin(49.8*u+9.1*v);
    float wide=.5+.5*sin(6.283185*(u*${cap?'67.':'8.'}+.19*sin(v*9.+u*21.)));
    float comb=.5+.5*cos(lane*6.283185);
    comb=mix(comb,.5,smoothstep(.17,.81,fwidth(lane)));
    diffuseColor.rgb*=.83+.116*comb+.083*wide+.048*sin(3.7*v+1.4*u);
    ${cap?'float edge=.013+.003*sin(u*113.)+.002*sin(u*307.);diffuseColor.a*=smoothstep(edge-.012,edge+.018,v);':''}
  `);
 };
 return m;
}
function path(points){return new T.CatmullRomCurve3(points,false,'centripetal');}
function roundLock(group,frames,label,curve,width,depth,material,opt={}){
 const rings=opt.rings??33,radials=opt.radials??15,pos=[],uv=[],ids=[],drag=[];
 for(let j=0;j<=rings;j++){
  const t=j/rings,o=curve.getPoint(t),Tt=curve.getTangent(t).normalize();
  const r=opt.frame?.(t,o,Tt)??V(0,0,1),A=Tt.clone().cross(r).normalize();
  if(A.lengthSq()<.5)A.copy(Tt).cross(V(0,1,0)).normalize();
  const B=A.clone().cross(Tt).normalize(),rot=opt.twist?.(t)??0.;
  const w=width(t),h=depth(t),u=opt.key??0;
  for(let i=0;i<=radials;i++){
   const s=i/radials,ph=TAU*s+rot,flute=1+(.049*Math.sin(6*ph+1.27*t)+.023*Math.sin(3*ph+1.95*t));
   const p=o.clone().addScaledVector(A,w*Math.cos(ph)*flute).addScaledVector(B,h*Math.sin(ph)*flute);
   pos.push(...p.toArray());uv.push(s+.043*u,t);drag.push(opt.drag?.(t)??0);
   if(i&&j){const a=j*(radials+1)+i;ids.push(a-radials-2,a-1,a-radials-1,a-radials-1,a-1,a);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(ids);
 function normals(){
  g.computeVertexNormals();const n=g.attributes.normal;
  for(let j=0;j<=rings;j++){const a=j*(radials+1),v=V().fromBufferAttribute(n,a).add(V().fromBufferAttribute(n,a+radials)).normalize();n.setXYZ(a,...v.toArray());n.setXYZ(a+radials,...v.toArray());}
 }
 normals();const mesh=new T.Mesh(g,material);mesh.name=label;mesh.frustumCulled=false;group.add(mesh);
 if(drag.some(d=>d>0))frames.push({g,rest:Float32Array.from(pos),drag:Float32Array.from(drag),normals,key:opt.key??0});
 return mesh;
}
export function addHearthTuck(head,cap){
 const group=new T.Group();group.name='Liora hearth tuck';head.add(group);
 const crown=new T.Mesh(cover(cap),softHair(true));crown.name='hearth combed root support';group.add(crown);
 const root=(a,b,o=0)=>sample(cap,a,b,o);
 const mids=[softHair(false,0x422d28),softHair(false,0x49342b),softHair(false,0x382823)],frames=[];
 const anchors=[];
 // One short volume owns the nape. The outer locks peel off the joined
 // volume near their tips; they don't appear as separate hanging tubes.
 function lower(u){
  const a=.352+.402*u,w=Math.sin(Math.PI*u)**.84;
  const len=.132+.046*w+.010*Math.sin(13*u);
  const R=root(a,.21+.051*Math.sin(TAU*u),-.004),O=root(a,.030,.0032);
  const tipX=.103*(1.-2.*u)+.007*Math.sin(13*u),tipZ=-.094-.032*w;
  const M=V(mix(O.x,tipX,.52),O.y-len*.48,mix(O.z,tipZ,.63));
  const L=V(mix(O.x,tipX,.82),O.y-len*.77,tipZ-.003);
  const E=V(tipX,O.y-len,tipZ+.004*Math.cos(u*23));
  return {R,E,curve:path([R,O,M,L,E])};
 }
 for(let k=0;k<7;k++){
  const u=k/6,{R,E,curve}=lower(u);
  anchors.push({root:R.toArray(),tip:E.toArray()});
  const width=t=>(.0025+.0165*S(t,.02,.37)+.0014*Math.sin(Math.PI*t))*(1-.994*S(t,.58,1));
  const depth=t=>(.0027+.0058*Math.sin(Math.PI*t)**1.20)*(1-.995*S(t,.60,1));
  roundLock(group,frames,'hearth feathered end '+(k+1),curve,width,depth,mids[k%3],{key:k+.31,drag:t=>S(t,.56,1)**1.45,twist:t=>.29*Math.sin(9*u+1.92*t),radials:18});
 }
 const napeP=[],napeUV=[],napeI=[],jawDrag=[];
 const su=54,sv=48;
 for(let i=0;i<=su;i++){
  const u=i/su,{curve}=lower(u),w=Math.sin(Math.PI*u)*.0144;
  for(let j=0;j<=sv;j++){
   const v=j/sv,t=v*(.80+.051*Math.sin(TAU*u*3.1)+.031*Math.cos(TAU*u));
   const o=curve.getPoint(t),seat=S(t,.06,.32)*(1-S(t,.61,.90));
   // Underlying nape surface stays several millimetres inside the rear
   // locks. At the tips the cover joins their staggered lengths.
   o.z+=.0020+seat*(.0037-.0021*Math.sin(13*u))-.0014*Math.cos(TAU*u*8.3+3.1*t)*seat;
   o.y-=.12*w*seat;napeP.push(...o.toArray());napeUV.push(u*.86,v);jawDrag.push(.36*S(t,.60,.87));
   if(i&&j){const h=i*(sv+1)+j;napeI.push(h-sv-2,h-1,h-sv-1,h-sv-1,h-1,h);}
  }
 }
 const napeG=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(napeP,3)).setAttribute('uv',new T.Float32BufferAttribute(napeUV,2)).setIndex(napeI);
 const napeNormals=()=>napeG.computeVertexNormals();napeNormals();const napeMesh=new T.Mesh(napeG,mids[0]);napeMesh.name='continuous tapered nape';group.add(napeMesh);
 frames.push({g:napeG,rest:Float32Array.from(napeP),drag:Float32Array.from(jawDrag),normals:napeNormals,key:3.31});
 // Upper hair gathers toward one rear quarter, never a tall top pony.
 // These broad, lightly sculpted locks arc along actual scalp curves.
 const grip=root(.622,.322,.0068),behind=V(-.021,-.008,-.025);
 for(let k=0;k<6;k++){
  const u=k/5,a=mix(.798,.189,u),R=root(a,.65+.23*Math.sin(Math.PI*u),-.0027);
  const P=root(mix(a,.638,.48),.53+.20*Math.sin(Math.PI*u),.0012);
  const Q=root(.619+.091*(u-.5),.367+.064*Math.sin(Math.PI*u),.0031);
  const end=grip.clone().add(V(.0034*(u-.5),.0054*Math.cos(TAU*u),.0018+.0010*u));
  roundLock(group,frames,'pressed crown sweep '+(k+1),path([R,P,Q,end]),t=>.0020+.0063*Math.sin(Math.PI*t)**1.32,t=>.00074+.00155*Math.sin(Math.PI*t)**1.61,mids[k%3],{key:k,twist:t=>.37*Math.sin(Math.PI*t),rings:29,radials:13,frame:(t,o)=>o.clone().sub(V(0,.040,0)).normalize()});
 }
 // A small folded upper tail follows the binding ellipse. Its rounded
 // wedge overlaps the first lower lock, not the open side of the jaw.
 for(let k=0;k<3;k++){
  const a=k-1,R=grip.clone().add(V(a*.004,0,a*.003)),P=grip.clone().addScaledVector(behind,.61).add(V(a*.009,.004,0));
  const Q=grip.clone().addScaledVector(behind,1.1).add(V(a*.006,-.021,-.004));
  const E=grip.clone().addScaledVector(behind,.79).add(V(a*.006,-.034+.009*a,.005));
  roundLock(group,frames,'short folded upper fall '+(k+1),path([R,P,Q,E]),t=>(.0038+.0078*Math.sin(Math.PI*t)**.95)*(1-.97*S(t,.69,1)),t=>(.0028+.0059*Math.sin(Math.PI*t)**.88)*(1-.97*S(t,.65,1)),mids[k],{key:k+16,drag:t=>.38*S(t,.54,1),twist:t=>.30*a*t,rings:31,radials:16});
 }
 const wrapMat=new T.MeshPhysicalMaterial({color:0x58503d,roughness:.70,metalness:.14,specularIntensity:.16});
 // One narrow cloth tie; offset rearward and keyed to the wrapped knot.
 const strap=new T.Mesh(new T.TorusGeometry(.0087,.00165,9,32),wrapMat);strap.name='matte woven binding';
 strap.position.copy(grip).add(V(-.0046,-.0023,-.0048));strap.quaternion.setFromUnitVectors(V(0,0,1),behind.clone().normalize());strap.scale.set(.87,1.12,.67);group.add(strap);
 // The side part breaks into soft engraved locks adjacent to the
 // forehead, with narrow pointed tips that never cover the jawline.
 for(let k=0;k<3;k++){
  const u=k/2,a=-.065-.039*u;
  const R=root(a,.68+.17*u,-.0019),P=root(-.112-.014*u,.335+.21*u,.0045),Q=root(-.167-.035*u,.098+.079*u,.0062);
  const E=root(-.211-.018*u,.035+.102*u,.0023);
  roundLock(group,frames,'soft temple sweep '+(k+1),path([R,P,Q,E]),t=>(.0035+.0059*Math.sin(Math.PI*t)**1.4)*(1-.98*S(t,.72,1)),t=>(.0024+.0043*Math.sin(Math.PI*t))*(1-.94*S(t,.73,1)),mids[k],{key:k+12,frame:(t,o)=>o.clone().sub(V(0,.035,0)).normalize(),rings:29,radials:14});
 }
 function pose(phase,walk){
  for(const {g,rest,drag,normals,key} of frames){
   const a=walk?.0072:.0021,k=phase*.98-.47+key*.22;
   const x=a*Math.sin(k),y=.25*a*Math.cos(k*1.17),z=.68*a*Math.sin(k*1.11-.83);
   const p=g.attributes.position;
   for(let i=0;i<p.count;i++){
    const w=drag[i],l=3*i;if(w)p.setXYZ(i,rest[l]+w*x,rest[l+1]+w*y,rest[l+2]+w*z);
   }
   p.needsUpdate=true;normals();
  }
 }
 head.userData.fitGroom=pose;head.userData.hearthTuck={group,anchors};
 return group;
}
