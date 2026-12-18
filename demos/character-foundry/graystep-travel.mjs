import * as T from 'three';
import {finish} from './garment-finish.mjs';

export const GRAYSTEP='thornrunner-robe-graystep';
export const STIRRUP='thornrunner-boots-stirrup';
export const GRAYSTEP_CLOTH=0x45483d;
const {smoothstep:H}=T.MathUtils;
export function graystepMask(x,y,z,arm,wrist,L){
 const front=H(z,-.025,.086),cut=.395-.048*front**3+.006*H(Math.abs(x),.080,.182);
 return Math.min(Math.max(Math.min((cut-y/L)*L,(y/L+.026)*L),(arm-.38)*.17),wrist+.207*L);
}
export function graystepShoulder(x,y,z,arm,L){
 const a=Math.abs(x),h=y/L;
 const crown=H(a,.097,.187)*(1-H(a,.235,.282))*H(h,.273,.321)*(1-H(h,.365,.406));
 const seam=Math.exp(-(((a-.189)/.058)**2)-(((h-.225)/.043)**2))*H(arm,.28,.72);
 return [-Math.sign(x)*(.0052*crown-.0019*seam),(-.0181*crown+.0024*seam)*L,-.0024*crown*H(z,-.019,.063)];
}

// Bind physical welt vertices to measured triangles once. Each later
// sample follows the same three live vertices and their local normal;
// no static approximating chest surface is left floating during posing.
export function bindGraystepWelt(parent,src,L){
 const coat=src.getAttribute('position'),sourceNormal=()=>src.getAttribute('normal');
 const proxy=new T.Mesh(src,new T.MeshBasicMaterial({side:T.DoubleSide}));
 // Our native source has multiple material groups; a proxy with a single
 // material raycasts the whole indexed surface without using those groups.
 proxy.updateMatrixWorld(true);
 const ray=new T.Raycaster(),from=new T.Vector3(),forward=new T.Vector3(0,0,-1);
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),q=new T.Vector3(),norm=new T.Vector3(),tmp=new T.Vector3(),uv=new T.Vector3();
 const bands=[],leather=finish(0x655444,'hide'),woven=finish(0x696b56,'linen'),
  fold=finish(0x66664e,'linen'),cord=finish(0xb2a287,'linen'),thread=finish(0x827560,'linen');
 function add(name,mat,U,V,chart){
  const geometry=new T.BufferGeometry(),index=[];
  const positions=new Float32Array((U+1)*(V+1)*3),records=[];
  for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){
   const [x,y,d]=chart(i/U,j/V);records.push({x,y,d,hit:null});
   if(i<U&&j<V){const k=j*(U+1)+i,n=k+U+1;index.push(k,k+1,n,n,k+1,n+1);}
  }
  geometry.setIndex(index).setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage));
  const mesh=new T.Mesh(geometry,mat);mesh.name='Graystep / '+name;mesh.castShadow=true;mesh.receiveShadow=true;mesh.frustumCulled=false;parent.add(mesh);
  bands.push({geometry,positions,records});
 }
 const y=v=>(.057+.258*v)*L;
 const line=v=>(.026+.046*v+.013*Math.sin(Math.PI*v))*L;
 add('rolled canvas underlap',fold,20,61,(u,v)=>{
  const w=(.009+.019*H(v,.03,.20)*(1-H(v,.82,.992))), across=2*u-1;
  const raised=.0010+.0043*Math.sin(Math.PI*u)**.85;
  return [line(v)+w*(across+.12*Math.sin(Math.PI*v)),y(v)-.009*across*across*Math.sin(Math.PI*v),raised];
 });
 add('raised doubled leather welt',leather,11,60,(u,v)=>[line(v)+(.0036+.0036*Math.sin(Math.PI*v)**.68)*(2*u-1),y(v),.0047+.00365*Math.sin(Math.PI*u)]);
 for(const side of [-1,1])add('rolled bound edge '+side,thread,7,58,(u,v)=>{
  const a=u*Math.PI*2,r=(.0010+.00045*Math.sin(Math.PI*v))*(.55+.45*Math.sin(Math.PI*v)**.45);
  return [line(v)+side*(.0047+.0040*Math.sin(Math.PI*v)**.62)+r*Math.cos(a),y(v),.0058+r*Math.sin(a)];
 });
 // Two sewn lacing points and flexible knotted cord loops.
 for(const side of [-1,1]){
  const p=line(.79)+side*.0121,py=y(.79);
  add('folded canvas cord opening '+side,woven,22,6,(u,v)=>{
   const a=2*Math.PI*u;return [p+(.0025+.0038*v)*Math.cos(a),py+(.0028+.0031*v)*Math.sin(a),.0061+.0013*Math.sin(Math.PI*v)];
  });
  add('draping cotton drawstring '+side,cord,9,32,(u,v)=>{
   const a=2*Math.PI*u,r=.00082*(1-.51*v**4);
   const x=p+side*(.010*v+.010*Math.sin(Math.PI*.91*v))+r*Math.cos(a);
   return [x,py-.044*v+.007*Math.sin(Math.PI*1.70*v),.0080+.0049*Math.sin(Math.PI*v)+r*Math.sin(a)];
  });
 }
 let bound=false;
 function frame(){
  const normal=sourceNormal();
  if(!bound){
   src.computeBoundingSphere();
   for(const band of bands)for(const item of band.records){
    from.set(item.x,item.y,.64);ray.set(from,forward);
    const hit=ray.intersectObject(proxy,false)[0];if(!hit?.face)return false;
    const {a:i,b:j,c:k}=hit.face;
    a.fromBufferAttribute(coat,i);b.fromBufferAttribute(coat,j);c.fromBufferAttribute(coat,k);
    T.Triangle.getBarycoord(hit.point,a,b,c,uv);
    item.hit={ids:[i,j,k],mix:uv.toArray()};
   }
   bound=true;
  }
  for(const band of bands){
   for(let i=0;i<band.records.length;i++){
    const {ids,mix}=band.records[i].hit;q.set(0,0,0);norm.set(0,0,0);
    for(let j=0;j<3;j++){
     q.addScaledVector(tmp.fromBufferAttribute(coat,ids[j]),mix[j]);
     norm.addScaledVector(tmp.fromBufferAttribute(normal,ids[j]),mix[j]);
    }
    if(norm.z<0)norm.negate();
    q.addScaledVector(norm.normalize(),band.records[i].d).toArray(band.positions,3*i);
   }
   band.geometry.attributes.position.needsUpdate=true;band.geometry.computeVertexNormals();band.geometry.computeBoundingSphere();
  }
  return true;
 }
 return {frame,bands};
}
