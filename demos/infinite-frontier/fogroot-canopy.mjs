import {rainwoodBridgePlantBuffer} from './rainwood-thread-route.mjs';
import {rainwoodTrailDistance} from './rainwood-trail-math.mjs';
import {needleCardBuilder,canopyCardMat} from './fogroot-needle-cards.mjs';
import * as T from 'three';
import {TILE,SEED,hash,noise,WATER,renderedHeight} from './world.mjs';
import {fogrootStrength,forestPathAt} from './fogroot-field.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),tau=Math.PI*2;
const bark=[C('#4b362b'),C('#79513e'),C('#705143'),C('#594437'),C('#958473')];
const leaves=[C('#243a2b'),C('#37503b'),C('#586446'),C('#6d7951'),C('#415d54'),C('#8b8b58')];
const barkMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.95});
barkMat.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 barkSeat;\n'+s.vertexShader.replace('#include <begin_vertex>',
 '#include <begin_vertex>\n barkSeat=position;');
 s.fragmentShader=`varying vec3 barkSeat;
 float barkH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float barkN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(barkH(i),barkH(i+vec2(1.,0.)),f.x),mix(barkH(i+vec2(0.,1.)),barkH(i+1.),f.x),f.y);}
 `+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 {
  vec3 p=barkSeat;float u=atan(p.x,p.z)*9.24;
  vec2 b=vec2(u+barkN(vec2(u*.44,p.y*.65))*.91,p.y*.30);
  float stripe=.5+.5*sin(b.x*5.32+barkN(b*.83)*2.52);
  float broad=barkN(b*vec2(.44,.85));
  float crack=smoothstep(.61,.88,stripe)*(.31+.62*broad);
  float pixel=max(length(dFdx(p)),length(dFdy(p)));
  float fine=(barkN(b*vec2(2.1,4.1))-.5)*(1.-smoothstep(.055,.25,pixel));
  diffuseColor.rgb*=mix(.81,1.14,broad)*(.84+.25*crack+.18*fine);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.75,1.08,.73),exp(-max(0.,p.y)*.19)*broad*.43);
 }
 `);
};
barkMat.customProgramCacheKey=()=>'fogroot-damp-bark-1';
const needles=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
function carrier(){
 const p=[],c=[],ix=[];
 return {
  put(q,k){const o=p.length/3;p.push(q.x,q.y,q.z);c.push(...k.toArray());return o;},
  tri:a=>ix.push(...a),
  geometry(){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ix);
   g.computeVertexNormals();g.computeBoundingSphere();return g;
  }
 };
}
function bole(g,centres,radii,seed,sides,buttress=false) {
 let prev=[];
 for(let j=0;j<centres.length;j++){
  const a=centres[Math.min(j+1,centres.length-1)].clone().sub(centres[Math.max(j-1,0)]).normalize();
  const b=V(1,.2,0).cross(a).normalize(),c=a.clone().cross(b),row=[];
  for(let i=0;i<sides;i++){
   const q=centres[j],angle=i/sides*tau;
   const wr=(.87+.24*hash(seed,i,SEED+1661))*(1+(buttress?.23:0)*Math.sin(angle*6)*Math.exp(-Math.max(0,q.y)*1.12));
   const r=radii[j]*wr,offset=q.clone().addScaledVector(b,Math.cos(angle)*r).addScaledVector(c,Math.sin(angle)*r);
   const f=hash(i,seed+1,SEED+1662),h=hash(i,seed+j*3,SEED+1663);
   const tone=bark[i%4].clone().lerp(bark[0],.18+.37*f).multiplyScalar(.84+.27*h);
   row.push(g.put(offset,tone));
   if(i&&j){g.tri([prev[i-1],prev[i],row[i-1]]);g.tri([prev[i],row[i],row[i-1]]);}
  }
  if(j){const i=sides-1;g.tri([prev[i],prev[0],row[i]]);g.tri([prev[0],row[0],row[i]]);}
  prev=row;
 }
}
function evergreenSpray(g,base,angle,long,w,seed,detail){
 const u=V(Math.cos(angle),0,Math.sin(angle)),side=V(-u.z,.07,u.x).normalize(),segments=detail?3:2;
 const col=leaves[Math.floor(hash(seed,77,SEED+1665)*leaves.length)];
 const v=(t,h)=>base.clone().addScaledVector(u,t*long).addScaledVector(side,h)
  .add(V(0,long*(.32*t-.53*t*t),0));
 let a=g.put(base,col.clone().multiplyScalar(.78)),b=a,c=a;
 for(let j=1;j<=segments;j++){
  const t=j/segments,d=w*Math.sin(Math.PI*t*.98)*(.9+.11*hash(seed,j,SEED+1667)),S=col.clone().multiplyScalar(.82+.35*t);
  const mid=g.put(v(t,0).add(V(0,d*.15,0)),S.clone().multiplyScalar(1.09)),
   left=g.put(v(t,-d),S),right=g.put(v(t,d),S.clone().multiplyScalar(.86));
  g.tri([a,b,left]);g.tri([b,mid,left]);g.tri([b,c,mid]);g.tri([c,right,mid]);
  a=left;b=mid;c=right;
 }
}
function sequoia(kind,detail){
 const seed=67171+kind*3661,logs=carrier(),fronds=carrier(),cards=needleCardBuilder();
 const wz=(hash(seed,3,199)-.5)*4.0,wx=(hash(seed,7,201)-.5)*3.5;
 const bendH=h=>V(h*h*wx,h*34.2,h*h*wz);
 const lift=[-.30,.02,1.20,2.45,5.56,9.85,15.25,21.1,27.5,32.96,34.14].map(a=>bendH(a/34.2));
 const radii=[1.82,2.06,1.67,1.29,1.10,.89,.69,.53,.36,.16,.032].map(r=>r*(.83+kind*.13));
 bole(logs,lift,radii,seed,detail?17:10,true);
 const rootCount=detail?10:6;
 for(let i=0;i<rootCount;i++){
  const a=i/rootCount*tau+(hash(i,seed,SEED+1679)-.5)*.17,u=Math.cos(a),v=Math.sin(a),rr=2.1+4.0*hash(i,seed,SEED+1681);
  const q=t=>V(u*t+.11*Math.sin(t),0,v*t);
  bole(logs,[q(.59).add(V(0,1.90,0)),q(rr*.39).add(V(0,.37,0)),q(rr*.65).add(V(0,.02,0)),q(rr).add(V(0,-.92,0))],[.49,.39,.21,.015],seed+i*13,detail?8:5);
 }
 const branchN=detail?23:16;
 for(let i=0;i<branchN;i++){
  const a=i*2.399963+(hash(i,seed,SEED+1685)-.5)*.83,h=.26+.70*i/branchN;
  const fw=V(Math.cos(a),0,Math.sin(a)),o=bendH(h),length=(.83+.26*hash(i,seed,SEED+1687))*(4.4+5.8*Math.sin(Math.PI*h))*(1.04-h*.79);
  const hitches=[o,o.clone().addScaledVector(fw,length*.38).add(V(0,-.38,0)),
   o.clone().addScaledVector(fw,length*.74).add(V(0,-.69,0)),o.clone().addScaledVector(fw,length).add(V(0,.49,0))];
  bole(logs,hitches,[.22*(1.-h*.39),.13,.067,.014],seed+i,detail?6:5);
  const across=V(-fw.z,.045,fw.x).normalize(),cup=.75+.29*hash(i,seed,SEED+2103);
  const crown=new T.Color('#d1d6b2').lerp(new T.Color('#9fc0a6'),.55*h).multiplyScalar(.91+.15*hash(i,kind,SEED+2109));
  cards.append(o.clone().addScaledVector(fw,length*.22).add(V(0,.08,0)),fw,across,length*.83,2.07*cup,.55,crown,.43);
  for(let k=0;k<(detail?3:2);k++){
   const u=.35+.22*k,dir=a+(k%2?1:-1)*(.46+k*.15),b=V(Math.cos(dir),.041,Math.sin(dir));
   const p=o.clone().addScaledVector(fw,length*u).add(V(0,-.22-u*.23,0));
   const side=V(-b.z,.05,b.x).normalize();
   cards.append(p,b,side,3.2*(1.-.37*h)*cup,1.51*cup,.71,crown,.29);
  }
  if(i%3!==0){
   const dr=a+.23*(i%2?-1:1),ff=V(Math.cos(dr),.12,Math.sin(dr));
   const s=V(-ff.z,.64,ff.x).normalize(),b=o.clone().addScaledVector(fw,length*.41).add(V(0,.38,0));
   cards.append(b,ff,s,length*.68,1.7*cup,.72,crown.clone().multiplyScalar(.74),.55);
  }
  const fans=detail?7:3;
  for(let j=0;j<fans;j++){
   const t=.22+.78*j/fans,k=hash(seed+13*i,j,SEED+1688);
   const wave=V(0,Math.sin(t*Math.PI)*-.43+Math.pow(t,4)*.45,0);
   const p=o.clone().addScaledVector(fw,length*t).add(wave),
    spur=a+(j%2?1:-1)*(.32+.98*k);
   const ext=(1.09+.92*k)*(1.24-.35*t);
   evergreenSpray(fronds,p,spur,ext,.26+.18*k,seed+i*73+j,detail);
   if(detail&&j%3===0)evergreenSpray(fronds,p.clone().add(V(.18,-.09,.04)),spur+.31,ext*.76,.20+k*.10,seed+i*73+j+823,detail);
  }
 }
 for(let i=0;i<21;i++){
  const a=i*2.39996,o=bendH(.88+i*.005),k=hash(seed,i,164433);
  evergreenSpray(fronds,o,a,1.4+k*.89,(1.1-.045*i)*.38,seed-i,detail);
 }
 return [logs.geometry(),fronds.geometry(),cards.bake()];
}
const prototypes=Array.from({length:4},(_,i)=>[sequoia(i,false),sequoia(i,true)]);
export function rootedFogroot(cx,cz,n,ring,ground=null){
 const root=new T.Group(),rows=15,groups=[[],[],[],[]];
 if(ring>3||fogrootStrength((cx+.5)*TILE,(cz+.5)*TILE)<.02)return {root,total:0,stems:[]};
 const at=ground??((x,z)=>renderedHeight(cx,cz,x,z,n));
 for(let j=0;j<rows;j++)for(let i=0;i<rows;i++){
  const X=cx*rows+i,Z=cz*rows+j,xx=hash(X,Z,SEED+1691),zz=hash(X,Z,SEED+1692);
  const x=(cx+(i+.11+xx*.78)/rows)*TILE,z=(cz+(j+.12+zz*.77)/rows)*TILE,g=at(x,z);
  if(fogrootStrength(x,z)<.045||g<WATER+12||g>144||forestPathAt(x,z)<9)continue;
  if(rainwoodTrailDistance(x,z)<6.2||rainwoodBridgePlantBuffer(x,z)<9.4)continue;
  const slope=Math.max(Math.abs(at(x+3,z)-g),Math.abs(at(x,z+3)-g)),p=fogrootStrength(x,z);
  const glade=noise(x*.009+32,z*.0091-76,SEED+1693);
  const cluster=p*(.70+.35*glade);
  if(slope>1.55||glade<.22||hash(X,Z,SEED+1694)>cluster*.82)continue;
  const spread=.58+.42*hash(X,Z,SEED+1696),kind=Math.floor(hash(Z,X,SEED+1697)*4);
  groups[kind].push({x,z,y:g-.19,s:spread,h:spread*(.89+.91*hash(X,Z,SEED+1699)),a:(zz-.5)*tau,rank:hash(X,Z,SEED+1701)+Math.min(.39,forestPathAt(x,z)*.0014)});
 }
 const nearest=ring===0?1:0;
 const ordered=groups.map(list=>list.sort((a,b)=>a.rank-b.rank));
 const cap=ring===0?67:ring===1?46:ring===2?31:21;
 const quotaPerKind=Math.ceil(cap/groups.length);
 for(const group of ordered)group.splice(quotaPerKind);

 const m=new T.Matrix4(),q=new T.Quaternion(),up=V(0,1,0),total=groups.reduce((a,b)=>a+b.length,0);
 for(const [i,rows] of groups.entries()){
  if(!rows.length)continue;
  for(const [part,g] of prototypes[i][nearest].entries()){
   const mesh=new T.InstancedMesh(g,part===2?canopyCardMat:part===1?needles:barkMat,rows.length);
   mesh.receiveShadow=true;mesh.castShadow=nearest&&(part===0||part===2);
   rows.forEach((f,j)=>{
    q.setFromAxisAngle(up,f.a);
    m.compose(V(f.x-cx*TILE,f.y,f.z-cz*TILE),q,V(f.s,f.h,f.s));mesh.setMatrixAt(j,m);
   });
   mesh.computeBoundingSphere();root.add(mesh);
  }
 }
 return {root,total,stems:groups.flat().map(f=>({x:f.x,z:f.z,r:f.s*1.95+.28}))};
}
