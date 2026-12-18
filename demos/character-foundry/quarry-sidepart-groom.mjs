import * as T from 'three';
const S=Math.sin,C=Math.cos,sm=T.MathUtils.smoothstep;
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const bell=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
export const QUARRY_SIDEPART='Quarry side part';
export function quarryLine(x,z){
 const a=Math.atan2(x,z+.011),f=Math.max(0,C(a)),rear=Math.max(0,-C(a));
 const temple=bell(Math.abs(a),.70,.29),returnBurn=bell(Math.abs(a),1.18,.16);
 return .029+.025*f-.069*rear+.022*temple-.014*returnBurn-.0026*S(2*a+.25)+.0013*S(7*a+.4);
}
export function quarryLift(x,y,z,d){
 const age=sm(d,0,.017),fore=sm(z,.010,.072),up=sm(y,.032,.101);
 const axis=x+.037-.127*(z-.014)-.010*S(14.2*y);
 const ridge=bell(x,.019,.036)*bell(y,.077,.036)*fore;
 return .00035+.00120*age+.0021*up*age+.0060*ridge*age
   -.00115*bell(axis,0,.0054)*age+.0005*C(167*x-3.5*z)*up*age;
}
export function addQuarrySidepart(parent,sample,base){
 const src=sample.geometry.attributes.position,index=sample.geometry.index.array;
 const color=base.color.clone().lerp(new T.Color(0x392b24),.23);
 const mat=new T.MeshPhysicalMaterial({color,roughness:.79,specularIntensity:.23,side:T.FrontSide});
 mat.transparent=true;mat.depthWrite=true;mat.alphaTest=.024;
 mat.customProgramCacheKey=()=>'Quarry side part taper / one native fitted shell';
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='varying vec2 comb; varying vec3 crownDatum;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncomb=uv;crownDatum=position;');
  sh.fragmentShader='varying vec2 comb; varying vec3 crownDatum;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float d=comb.y, x=comb.x;
   float wave=x+.031*cos(173.*crownDatum.z+9.*crownDatum.y)*smoothstep(.006,.028,d);
   float fibres=wave*114.;
   float coverage=1.-smoothstep(.24,1.10,fwidth(fibres));
   float sidepart=exp(-pow(x/.021,2.))*(.38+.62*smoothstep(-.013,.049,crownDatum.z));
   float shorn=smoothstep(.037,.079,abs(crownDatum.x))*(1.-smoothstep(.025,.070,crownDatum.z));
   float nape=(1.-smoothstep(-.076,-.027,crownDatum.z))*(1.-smoothstep(.027,.071,crownDatum.y));
   float taper=max(shorn,nape);
   float lo=1.-smoothstep(.002,.023+.008*taper,d);
   float grain=.87+.18*cos(43.*wave)+.072*cos(6.283185*120.*wave)*coverage;
   diffuseColor.rgb*=grain;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.109,.074,.052),sidepart*.42);
   float uvGrain=sin(3390.*crownDatum.y + 978.*crownDatum.z) * sin(1520.*crownDatum.x-780.*crownDatum.z);
   float fuzz=(.78+.22*uvGrain)*(1.-smoothstep(.010,.035,d));
   float growth=smoothstep(.0001,.006+.019*taper,d);
   diffuseColor.a*=growth*(1.-lo*.18*fuzz);
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+.075*lo-.028*cos(36.*wave),.71,.92);
  `);
 };
 const pts=[],uv=[],idx=[],cuts=[],solved=new Map();
 const cut=p=>p.y-quarryLine(p.x,p.z)-.022*sm(Math.abs(p.x),.071,.087)*(1-sm(p.y,.041,.079));
 const point=i=>v().fromBufferAttribute(src,i);
 function put(p,k,d){
  if(solved.has(k))return solved.get(k);
  const a=(p.x+.037-.127*(p.z-.014)-.010*S(14.2*p.y))*8;
  const n=p.clone().sub(v(0,.017,-.009)).normalize();
  const nudge=quarryLift(p.x,p.y,p.z,d);
  const q=p.clone().addScaledVector(n,nudge);
  const i=pts.length/3;
  pts.push(...q.toArray());uv.push(a,d);cuts.push(d);solved.set(k,i);return i;
 }
 const key=p=>p.toArray().map(q=>Math.round(q*200000)).join(',');
 function clip(a,b,c){
  const t=[a,b,c],p=[];
  for(let i=0;i<3;i++){
   const x=t[i],y=t[(i+1)%3],u=cut(x),w=cut(y);
   if(u>=0)p.push(put(x,key(x),u));
   if((u<0)!==(w<0)){
    const z=x.clone().lerp(y,u/(u-w));p.push(put(z,key(z),0));
   }
  }
  for(let i=1;i+1<p.length;i++)idx.push(p[0],p[i],p[i+1]);
 }
 for(let i=0;i<index.length;i+=3){
  const a=point(index[i]),b=point(index[i+1]),c=point(index[i+2]);
  if(Math.max(cut(a),cut(b),cut(c))<-.023)continue;
  const ab=a.clone().lerp(b,.5),bc=b.clone().lerp(c,.5),ca=c.clone().lerp(a,.5);
  clip(a,ab,ca);clip(ab,b,bc);clip(ca,bc,c);clip(ab,bc,ca);
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.setIndex(idx);geo.computeVertexNormals();
 const p=geo.attributes.position,normal=geo.attributes.normal,bind=p.array.slice(),
  links=Array.from({length:p.count},()=>new Set());
 for(let i=0;i<idx.length;i+=3){
  const a=idx[i],b=idx[i+1],c=idx[i+2];links[a].add(b).add(c);links[b].add(a).add(c);links[c].add(a).add(b);
 }
 for(let step=0;step<4;step++){
  const rest=p.array.slice();
  for(let i=0;i<p.count;i++){
   const edge=sm(cuts[i],.009,.025),ns=links[i];if(!edge||!ns.size)continue;
   const shape=v().fromArray(bind,3*i),at=v().fromArray(rest,3*i),out=shape.clone().sub(v(0,.019,-.009)).normalize(),avg=v();
   for(const j of ns)avg.add(v().fromArray(rest,j*3));
   at.add(avg.multiplyScalar(1/ns.size).sub(at).multiplyScalar(.35*edge));
   const delta=at.clone().sub(shape),rad=delta.dot(out);
   if(rad<-.00046)at.addScaledVector(out,-.00046-rad);
   p.setXYZ(i,at.x,at.y,at.z);
  }
 }
 p.needsUpdate=true;geo.computeVertexNormals();
 for(let i=0;i<p.count;i++){
  const q=v().fromBufferAttribute(p,i),n=v().fromBufferAttribute(normal,i),
   radial=v(q.x/.0070,(q.y-.019)/.0134,(q.z+.010)/.0091).normalize();
  n.lerp(radial,.67+.17*sm(cuts[i],.012,.029)).normalize();normal.setXYZ(i,n.x,n.y,n.z);
 }
 normal.needsUpdate=true;
 const mesh=new T.Mesh(geo,mat);mesh.name='Quarry / tapered combed side-part';mesh.renderOrder=1;parent.add(mesh);
}
