import * as T from 'three';
const C=x=>new T.Color(x);
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
function edge(x,y,a,b,c,d,w){
 const u=c-a,v=d-b,p=x-a,q=y-b,t=clamp((u*p+v*q)/(u*u+v*v));
 return 1-smooth(w*.63,w,Math.hypot(p-u*t,q-v*t));
}
export function frostglassSealTexture(){
 const n=320,A=new Uint8Array(n*n*4),blood=[143,60,41],gold=[214,168,83],cream=[234,216,170],shadow=[121,64,45];
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const x=(i+.5)/n*2-1,y=(j+.5)/n*2-1,r=Math.hypot(x,y);
  const d=Math.sin(x*71+y*7.2)*Math.sin(y*27.6+x*9.8),grain=.93+.059*Math.cos(y*88+x*9)*Math.sin(x*19.4)+.026*d;
  const round=smooth(.77,.795,r)*(1-smooth(.885,.91,r)),inside=1-smooth(.708,.744,r);
  const shard=Math.max(
   edge(x,y,-.39,-.34,-.28,.17,.069),edge(x,y,-.28,.17,-.04,.56,.063),edge(x,y,-.04,.56,.087,.21,.071),
   edge(x,y,.087,.21,.31,-.35,.073),edge(x,y,.35,-.34,.19,.055,.052),edge(x,y,.19,.055,.44,.31,.064),
   edge(x,y,-.48,-.38,.51,-.38,.048),edge(x,y,-.26,-.53,.34,-.53,.034),edge(x,y,-.28,.17,.087,.21,.052));
  const alpha=1-smooth(.975,.999,r),index=(j*n+i)*4;
  for(let k=0;k<3;k++){const base=blood[k]*(1-inside)+cream[k]*inside,field=base*(1-shard*.96)+shadow[k]*shard*.96;A[index+k]=Math.round(grain*(field*(1-round)+gold[k]*round));}
  A[index+3]=Math.round(255*alpha);
 }
 const t=new T.DataTexture(A,n,n,T.RGBAFormat);t.colorSpace=T.SRGBColorSpace;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t;
}
export function buildFrostglassPortIdentity(scale=1){
 const g=new T.Group(),parts=[];
 const texture=frostglassSealTexture();
 const m=new T.MeshStandardMaterial({map:texture,roughness:.93,alphaTest:.09,side:T.DoubleSide});
 const iron=new T.MeshStandardMaterial({color:'#71513e',roughness:.73,metalness:.18});
 const dark=new T.MeshStandardMaterial({color:'#4e3028',roughness:.90});
 const clothM=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide});
 const mesh=(geo,mat,x,y,z)=>{const q=new T.Mesh(geo,mat);q.position.set(x,y,z);q.castShadow=true;q.receiveShadow=true;g.add(q);parts.push(geo);return q;};
 const plaque=mesh(new T.CylinderGeometry(.78,.74,.18,41),dark,0,0,.038);plaque.rotation.x=Math.PI/2;
 const plate=mesh(new T.PlaneGeometry(1.51,1.51),m,0,0,-.060);plate.rotation.y=Math.PI;
 const rim=mesh(new T.TorusGeometry(.743,.046,7,55),iron,0,0,-.055);
 mesh(new T.BoxGeometry(.091,.21,.159),iron,-.471,.657,.006);mesh(new T.BoxGeometry(.091,.21,.159),iron,.471,.657,.006);
 for(const side of [-1,1]){
  const p=[],colors=[],x=side*1.82,y=-.09;
  const raw=(i,j)=>{const u=i/13,v=j/16,w=u-.5;return [x+w*.67*(1-.17*v),y-v*2.04,.082+.23*v*Math.sin(w*4.2+v*5.2+side*.43)+.06*Math.cos(w*11.3+v*8.8)];};
  const f=(a,b,c,t)=>{for(const p0 of [a,b,c]){p.push(...p0);colors.push(...t.toArray());}};
  for(let i=0;i<13;i++)for(let j=0;j<16;j++){
   const tone=C('#9d452e').lerp(C('#d9bc74'),i===0||i===12||j===1||j===14?.75:.072);
   const a=raw(i,j),b=raw(i+1,j),c=raw(i+1,j+1),d=raw(i,j+1);f(a,b,c,tone);f(a,c,d,tone);
  }
  const g0=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3));g0.computeVertexNormals();
  mesh(g0,clothM,0,0,0);
  mesh(new T.BoxGeometry(.91,.075,.086),dark,x,.05,.11);
 }
 g.scale.setScalar(scale);
 return {root:g,receipt:{motifs:3,proceduralSeal:true,draws:g.children.length},dispose(){texture.dispose();[m,iron,dark,clothM,...parts].forEach(p=>p.dispose());}};
}
