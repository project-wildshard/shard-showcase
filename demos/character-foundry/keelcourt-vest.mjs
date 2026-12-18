import * as T from 'three';
import {fittedFieldShell,fieldTail} from './fitted-field-shell.mjs';
import {finish} from './garment-finish.mjs';
export const KEELCOURT='storm-lancer-robe-keelcourt';
export const KEEL_SUITING=0x34383e;
const TAU=2*Math.PI,{sin:S,cos:C}=Math,{lerp:M,smoothstep:H}=T.MathUtils;
const yarn=(p)=>Math.abs(S(Math.PI*p));

export function keelQuilt(u,v){
 const d1=yarn(7.0*u+4.0*v),d2=yarn(7.0*u-4.0*v);
 const end=Math.pow(Math.max(0,S(Math.PI*u)*S(Math.PI*v)),.26);
 return (.00355*Math.sqrt(d1*d2)-.00045*Math.exp(-16*Math.min(d1,d2)))*end;
}
export function fitKeelcourt({spine,b,L,legs,pattern},{surface,strip,fit,follow}){
 const teal=finish(0x35565a,'wool'),pine=finish(0x253d43,'wool'),garnet=finish(0x725054,'silk'),cord=finish(0x8a7f6e,'linen');
 const fabric=fittedFieldShell(L,b,pattern,.082,{chestBridge:true});
 const whole=(a,v,d=0)=>{
  const p=fabric(.5+a/TAU,.067+.888*v),side=Math.abs(S(a)),r=H(v,.90,1);
  const ease=.0057+.010*H(side,.40,.89)*Math.exp(-(((v-.74)/.22)**2))+
   .010*H(-C(a),.49,.94)*Math.exp(-(((v-.79)/.17)**2));
  const slab=.0043*H(v,.23,.47)*(1-H(v,.78,.94))*Math.max(0,C(a))**3;
  const e=d+ease+slab+.00176*S(13*a+10*v)*S(Math.PI*v)**2;
  return [M(p[0],.064*S(a),r)+(e)*S(a),M(p[1],(.384+.025*Math.max(0,-C(a)))*L,r),
   M(p[2],.013+.063*C(a),r)+e*C(a)];
 };
 const panel=(p,n,m,f,U=56,V=41)=>{const o=surface(p,m,f,U,V);o.name='Keelcourt / '+n;return o;};
 const sewn=(p,m,f,w=.00110)=>strip(p,m,Array.from({length:53},(_,i)=>f(i/52)),w);
 // Smooth lower belly and side stays bridge the seams at the
 // junction with the independently hung front/rear quarters.
 const waist=(u,v,d=0)=>{
  const a=(u-.5)*TAU,y=(.020+.021*v-.006*Math.abs(S(a)))*L;
  const r=pattern(a,y)+.007+d;return [r*S(a),y,.015+r*C(a)];
 };
 panel(spine,'bound hip shell behind all four quarters',pine,waist,78,23);
 for(const f of [.12,.87])sewn(spine,cord,u=>waist(u,f,.0012),.00085);
 // The vest continues below the pelvis on four small anchored quarters.
 // The longer left front is cut away from the hand arc; the rear slits don't
 // become a rigid skirt, as each follows its own leg.
 for(const [i,leg] of legs.entries()){
  const side=i?1:-1;
  const th=fit(leg.thigh,.0061,.0069);
  for(const rear of [false,true]){
   const motion=follow(leg.upper,side,rear,rear?.59:.66,th,true);
   const shape=fieldTail(L,b,leg,side,rear,(u,v)=>whole((u-.5)*TAU,.008+.77*v,.0048),i?.205:.287,.231);
   const cut=(u,v,d=0)=>{
    const s=side<0?1-u:u,[x,y,z]=shape(M(.19+.071*v,.86-.064*v,u),v);
    return [x-side*(.021*s*S(Math.PI*v)+.007*(1-v)**2),y+(.034*(1-v)**3+(.032+.066*s)*v*v)*L,z+(rear?-1:1)*(.0057+d+.0041*S(Math.PI*u)*S(Math.PI*v))];
   };
   panel(motion,rear?'split rear lining quarter':'asymmetric long front quarter',rear?pine:teal,cut,48,44);
   const turnout=(u,v,d=0)=>cut(.023+.953*u,.806+.177*v,.0020+d+keelQuilt(u,v));
   panel(motion,'garnet quilted hem turnout',garnet,turnout,62,28);
   sewn(motion,cord,u=>turnout(.02+.96*u,.831,.0012),.00073);
  }
 }
}

// Two independently drafted upper fronts / enclosing back. Each cloth
// point solves onto the live body only once, then uses barycentric bind
// weights. Raised facing, quilted backing and seam tubes are geometry.
export function bindKeelUpper(spine,src,L){
 const native=src.attributes.position,probe=new T.Mesh(src,new T.MeshBasicMaterial({side:T.DoubleSide}));
 probe.updateMatrixWorld(true);
 const ray=new T.Raycaster(),o=new T.Vector3(),dir=new T.Vector3(),u3=new T.Vector3();
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),p=new T.Vector3(),n=new T.Vector3(),t=new T.Vector3();
 const wool=finish(0x345a60,'wool'),storm=finish(0x263e45,'wool'),red=finish(0x6f5259,'linen'),cord=finish(0x8b806e,'linen'),clasp=finish(0x9e8e75,'bronze');
 const all=[];
 const mesh=(name,mat,chart,U=54,V=51)=>{
  const data=new Float32Array((U+1)*(V+1)*3),idx=[],contains=[];
  for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){
   const [x,y,offset,side=1]=chart(i/U,j/V);contains.push({x,y,offset,side,bind:null});
   if(i<U&&j<V){const k=j*(U+1)+i,n=k+U+1;idx.push(k,k+1,n,n,k+1,n+1);}
  }
  const geometry=new T.BufferGeometry().setIndex(idx).setAttribute('position',new T.BufferAttribute(data,3).setUsage(T.DynamicDrawUsage));
  const o=new T.Mesh(geometry,mat);o.name='Keelcourt upper / '+name;o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;spine.add(o);
  all.push({geometry,contains,data});
 };
 const f=(side,u,v,d=0)=>{
  const inner=M(side>0?-.047:.008,.067,H(v,.48,.97));
  const outer=.119+.012*S(Math.PI*v)-.023*H(v,.64,1);
  const y=(.039+.309*v-.009*u*u*H(v,.72,1))*L;
  const rot=(side===1?.0058:.0032)+.0043*S(Math.PI*u)*S(Math.PI*v);
  return [side*M(inner,outer,u)*L,y,rot+d,1];
 };
 for(const s of [-1,1]){
  mesh('full overlapping raglan front '+s,s===1?wool:storm,(u,v)=>f(s,u,v));
  mesh('returned armhole piping '+s,storm,(u,v)=>{
   const a=TAU*u,[x,y,z]=f(s,.989,.012+.968*v,.00175);
   return [x+.00101*C(a),y,z+.00101*S(a),1];
  },8,46);
  mesh('folded contrasting edge '+s,red,(u,v)=>f(s,.017+.144*u*(.66+.34*v),.025+.948*v,.0016+.0017*S(Math.PI*u)),19,53);
  mesh('bound collar edge '+s,cord,(u,v)=>{
   const a=TAU*u,[x,y,z]=f(s,.014+.135*(.66+.34*v),.032+.921*v,.0028);
   return [x+.00083*C(a),y,z+.00083*S(a),1];
  },7,48);
 }
 const rear=(u,v,d=0)=>{
  const x=(2*u-1)*(.122+.011*S(Math.PI*v)-.025*H(v,.61,1))*L;
  return [x,(.037+.315*v-.017*(2*u-1)**2*v**2)*L,.0058+d,-1];
 };
 mesh('full continuous matching back',storm,rear,58,52);
 const quilt=(u,v,d=0)=>rear(.052+.896*u,.029+.582*v,.0018+keelQuilt(u,v)+d);
 mesh('independently quilted waist lining',red,quilt,92,70);
 for(const side of [-1,1]) for(let j=-2;j<10;j++){
  // Local chart-angle threads are geometrical, not displayed texture.
  const start=side>0?Math.max(.034,(j-6.71)/4):Math.max(.034,(.25-j)/4);
  const stop=side>0?Math.min(.962,(j-.25)/4):Math.min(.962,(6.71-j)/4);
  if(stop-start<.1)continue;
  mesh('low raised diagonal quilting thread',cord,(u,v)=>{
   const a=TAU*u,w=M(start,stop,v),q=(j-side*4*w)/7,[x,y,z]=quilt(q,w,.0011);
   return [x+.00045*C(a),y,z+.00045*S(a),-1];
  },6,20);
 }
 for(const v of [.27,.437])mesh('flat vest closure',clasp,(u,w)=>{
  const a=TAU*u;
  return f(1,.156+.056*w*C(a),v+.018*w*S(a),.0035+.0014*(1-w*w));
 },23,8);
 let bound=false;
 return {frame(){
  const normals=src.attributes.normal;
  if(!bound){
   src.computeBoundingSphere();
   for(const g of all)for(const seed of g.contains){
    o.set(seed.x,seed.y,seed.side*.64);dir.set(0,0,-seed.side);ray.set(o,dir);
    let hit=ray.intersectObject(probe,false)[0];
    for(const k of [.99,.97,.94,.89,.82,.73])if(!hit?.face){
     o.x=seed.x*k;ray.set(o,dir);hit=ray.intersectObject(probe,false)[0];
    }
    if(!hit?.face)for(const adjust of [-.009,.011,-.021,.023,-.036,.036]){ 
     for(const k of [.96,.86,.70,.50]){
      o.x=seed.x*k;o.y=seed.y+adjust*L;ray.set(o,dir);hit=ray.intersectObject(probe,false)[0];
      if(hit?.face)break;
     }
     if(hit?.face)break;
    }
    if(!hit?.face)return false;
    const ids=[hit.face.a,hit.face.b,hit.face.c];a.fromBufferAttribute(native,ids[0]);b.fromBufferAttribute(native,ids[1]);c.fromBufferAttribute(native,ids[2]);
    T.Triangle.getBarycoord(hit.point,a,b,c,u3);seed.bind={ids,weights:u3.toArray()};
   }
   bound=true;
  }
  for(const {geometry,data,contains} of all){
   for(let i=0;i<contains.length;i++){
    const {bind:{ids,weights},offset,side}=contains[i];p.set(0,0,0);n.set(0,0,0);
    for(let j=0;j<3;j++){p.addScaledVector(t.fromBufferAttribute(native,ids[j]),weights[j]);n.addScaledVector(t.fromBufferAttribute(normals,ids[j]),weights[j]);}
    n.normalize();if(n.z*side<0)n.negate();p.addScaledVector(n,offset).toArray(data,3*i);
   }
   geometry.attributes.position.needsUpdate=true;geometry.computeVertexNormals();geometry.computeBoundingSphere();
  }
  return true;
 }};
}
