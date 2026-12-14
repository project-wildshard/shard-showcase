import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),S=T.MathUtils.smoothstep;
const palette=['#938775','#aa9a80','#766f64','#5a5e50','#a2947d','#7c796a'].map(C);
const layout=[
 {name:'Upper gathering rill',w:1.39,l:9.7,turn:.18,options:[[-29.8,77.9],[-29.4,82.5],[-48.6,83.2],[-29.5,86.1],[-47.2,74.8],[-32.9,71.9],[-54.4,68.7]]},
 {name:'Middle retaining pool',w:2.15,l:11,turn:-.21,options:[[-34.6,102.1],[-32.8,101.4],[-33.1,96.8],[-51.9,103.4],[-35.0,105.7],[-56.0,111.1],[-36.2,112.2]]},
 {name:'Lower trough at the exercise turn',w:1.63,l:10.3,turn:.25,options:[[-37.6,126.7],[-56.3,129.2],[-37.7,132.5],[-36.6,136.8],[-56.8,143.2],[-40.2,141.8],[-47.3,149.6],[-62.8,134.9]]}
];
const H=(a,b)=>{const k=Math.sin(a*103.17+b*318.41+17.1)*43758.5453;return k-Math.floor(k);};
class Skin{
 constructor(){this.v=[];this.rgb=[];this.ix=[];}
 point(o,col){const i=this.v.length/3;this.v.push(o.x,o.y,o.z);this.rgb.push(col.r,col.g,col.b);return i;}
 quad(a,b,c,d,color){const r=[a,b,c,d].map(p=>this.point(p,color));this.ix.push(r[0],r[1],r[2],r[0],r[2],r[3]);}
 mesh(m,name){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(this.v,3))
   .setAttribute('color',new T.Float32BufferAttribute(this.rgb,3)).setIndex(this.ix);
  g.computeVertexNormals();g.computeBoundingSphere();
  const o=new T.Mesh(g,m);o.name=name;o.receiveShadow=true;return o;
 }
}
function fluid(time){
 const m=new T.MeshStandardMaterial({color:'#345951',metalness:.0,roughness:.60,side:T.DoubleSide,vertexColors:true});
 m.customProgramCacheKey=()=> 'range-catchwater-flow-v1';
 m.onBeforeCompile=s=>{
  s.uniforms.rangeWaterClock=time;
  const vertex='varying vec3 rangeWaterWorld;\n';
  s.vertexShader=vertex+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n rangeWaterWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');
  const w=`uniform float rangeWaterClock;varying vec3 rangeWaterWorld;
    float rgWh(vec2 x){vec3 p=fract(x.yxx*vec3(.1371,.1173,.0993));p+=dot(p,p.yzx+19.73);return fract((p.x+p.y)*p.z);}
    float rgWn(vec2 x){vec2 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(rgWh(p),rgWh(p+vec2(1,0)),f.x),mix(rgWh(p+vec2(0,1)),rgWh(p+vec2(1,1)),f.x),f.y);}
  `;
  s.fragmentShader=w+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {
    vec2 xy=rangeWaterWorld.xz;
    float t=rangeWaterClock;
    float n=rgWn(xy*vec2(1.25,.61)+vec2(t*.142,-t*.48));
    float small=rgWn(vec2(xy.x*7.16,xy.y*2.14+t*.72));
    float sx=sin(dot(xy,vec2(3.13,13.18))-t*3.54+2.9*sin(xy.x*5.14)+4.55*n);
    float sy=sin(xy.x*29.1+xy.y*11.+t*2.51);
    vec3 wave=normalize(normal+vec3(sy*.031,sx*.026,0.));
    normal=wave;
    vec3 jade=mix(vec3(.022,.068,.055),vec3(.055,.137,.103),n*.92);
    float q=pow(1.-abs(normal.z),2.42);
    vec3 light=mix(vec3(.091,.165,.124),vec3(.193,.263,.224),small);
    float smallRipple=smoothstep(.76,.99,sx)*smoothstep(.44,.80,small);
    diffuseColor.rgb=mix(jade,light,.095+.30*q)+vec3(.031,.044,.038)*smallRipple;
    roughnessFactor=.57+.18*n-.083*smallRipple;
   }`);
 };
 return m;
}
export function buildRangeStoneCatchwaters(scene,base,floor,view){
 const terrain=base.getObjectByName('WIP_precinct_ground'),native=terrain?.geometry;
 if(!native||typeof view!=='function')throw Error('Expected the signed southern path');
 scene.updateMatrixWorld(true);
 const points=Array.from({length:154},(_,i)=>view(i/153).eye),guard=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o===terrain||o.isInstancedMesh||o.material?.transparent||!o.geometry)return;
  const b=new T.Box3().setFromObject(o,true),d=b.getSize(V());
  if(b.min.x< -15&&b.max.x> -88&&b.max.z>60&&b.min.z<157&&b.min.y<3.1&&b.max.y>.13&&d.x<65&&d.z<93)
   guard.push([o,b]);
 });
 let probes=0;const near=new T.Raycaster(V(),V(0,-1,0),0,4.1),rows=[];
 const stone=new Skin(),water=new Skin(),dry=new Skin(),kv=new Map(),clock={value:0};
 function shape(q,cx,cz,t,u){
  const x=.72*Math.sin(t*Math.PI)*(t*.77-.36)+u*(q.w*(.14+.86*Math.sin(Math.PI*t)**.51))*.5;
  const z=(t-.5)*q.l;
  return [cx+x*Math.cos(q.turn)+z*Math.sin(q.turn),cz-x*Math.sin(q.turn)+z*Math.cos(q.turn)];
 }
 function seat(q,x,z){
  let clearance=Infinity;const heights=[];
  for(let i=0;i<=14;i++)for(const j of [-1.28,-.72,0,.72,1.28]){
   const [a,b]=shape(q,x,z,i/14,j),gap=Math.min(...points.map(([x,,z])=>Math.hypot(a-x,b-z)));
   if(gap<3.30)return null;
   const p=floor(a,b);probes++;
   if(!Number.isFinite(p)||p<-.11||p>.16)return null;
   near.ray.origin.set(a,3.5,b);
   if(near.intersectObjects(guard.filter(([,v])=>a>=v.min.x&&a<=v.max.x&&b>=v.min.z&&b<=v.max.z).map(([o])=>o),false).some(h=>h.point.y>p+.16))return null;
   heights.push(p);clearance=Math.min(gap,clearance);
  }
  const min=Math.min(...heights),max=Math.max(...heights);
  return max-min<.13?{min,max,clearance,samples:heights.length}:null;
 }
 for(const [k,q] of layout.entries()){
  let c=null;
  for(const [x,z] of q.options){const a=seat(q,x,z);if(a){c={x,z,...a};break;}}
  if(!c)throw Error('No complete original footing for '+q.name);
  const l=c.max+.084+.008*k,N=49;
  const at=(t,u,y)=>{const [x,z]=shape(q,c.x,c.z,t,u);return V(x,y,z);};
  const rim=(t,side)=>{
   const fade=Math.sin(Math.PI*t),v=.14+.07*fade+.023*Math.sin(13.3*t+side);
   return c.max+v+.048*Math.sin(t*39.2+side+k);
  };
  const earthy=C('#8e8468'),damp=C('#646650'),wet=C('#737668');
  for(let i=0;i<N;i++){
   const a=i/N,b=(i+1)/N;
   water.quad(at(a,-.84,l),at(b,-.84,l),at(b,.84,l),at(a,.84,l),palette[k]);
   for(const sign of [-1,1]){
    const u0=.95+.086*Math.sin(a*23.7+sign+k),u1=.95+.086*Math.sin(b*23.7+sign+k);
    const v0=1.43+.19*Math.sin(a*29.8+2*sign),v1=1.43+.19*Math.sin(b*29.8+2*sign);
    const r0=rim(a,sign),r1=rim(b,sign),sat=.27+.42*H(i,k);
    const tint=earthy.clone().lerp(wet,sat).multiplyScalar(.86+.26*H(i,44+sign)),wetd=damp.clone().lerp(tint,.62);
    dry.quad(at(a,sign*.82,l+.001),at(b,sign*.82,l+.001),at(b,sign*u1,r1-.012),at(a,sign*u0,r0-.012),wetd);
    dry.quad(at(a,sign*u0,r0-.012),at(b,sign*u1,r1-.012),at(b,sign*v1,c.max+.014),at(a,sign*v0,c.max+.014),tint);
    kv.set(q.name,(kv.get(q.name)??0)+1);
   }
  }
  for(const f of [0,1]){
   const step=f?-.037:.037;
   dry.quad(at(f,-.92,l+.15),at(f,.92,l+.15),at(f+step,.92,l-.008),at(f+step,-.92,l-.008),earthy);
  }
  // Ease the bank into the original ground with worn, streaked cobbles.
  // A break stays unobstructed at either end and where reeds can grow.
  for(let i=1;i<=39;i++)for(const side of [-1,1]){
   const t=i/40;
   if(t<.040||t>.967||H(i,k+side)<.40||Math.sin(t*33+k)<-.80)continue;
   const w=.008+.013*H(i,7+side),span=.19+.14*H(i+4,7),height=.08+.115*H(i,side);
   const p=at(t,side*(1.09+.15*H(i,side)),rim(t,side)+.022),tail=[];
   const shade=palette[(i+k)%palette.length].clone().lerp(earthy,.34);
   for(let j=0;j<7;j++){
    const a=j/7*6.283185,x=t+Math.cos(a)*w*(.72+.31*H(j,i)),u=side*(1.12+span*Math.sin(a));
    tail.push(at(x,u,p.y-height*.63));
   }
   const p2=p.clone();p2.y+=height*.27;
   for(let j=0;j<7;j++){
    const a=tail[j],b=tail[(j+1)%7],q1=a.clone().lerp(p2,.43),q2=b.clone().lerp(p2,.44);
    stone.quad(a,b,q2,q1,shade.clone().multiplyScalar(.83+.23*H(i+j,k)));
    stone.quad(q1,q2,p2,p2,shade.clone().multiplyScalar(.94+.18*H(i,j)));
   }
  }
  rows.push({name:q.name,centre:[c.x,c.z],nativeFootingRays:c.samples,clearanceMetres:+c.clearance.toFixed(2),
   lengthMetres:q.l,wettedBankQuads:kv.get(q.name)});
 }
 const root=new T.Group();root.name='South Range · three lined rain catchwaters beyond the original footway';
 const cut=stone.mesh(new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.9}),'Worn limestone cobbles against shaped wet banks');cut.castShadow=true;
 root.add(cut,water.mesh(fluid(clock),'Flowing shallow catchwater surface'),dry.mesh(new T.MeshStandardMaterial({side:T.DoubleSide,vertexColors:true,roughness:.99}),'Rain-dark silt beside basin walls'));
 scene.add(root);
 return {root,toggle(on){if(terrain.geometry!==native)throw Error('Native Range floor changed');root.visible=!!on;},
  time(t){if(!Number.isFinite(t))throw Error('Finite water time required');clock.value=t;},
  receipt:{signedPavingAndTerrainRetained:terrain.geometry===native,rows,totalPredictedGroundQueries:probes,
   fittedWaterLengthMetres:+rows.reduce((s,r)=>s+r.lengthMetres,0).toFixed(2),animatedSurfaceBatches:1,extraDraws:3,addedColliders:0}};
}
