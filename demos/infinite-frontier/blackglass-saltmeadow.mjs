import * as T from 'three';
import {WATER,TILE,SEED,hash,noise,land,renderedHeight} from './world.mjs';
import {blackglassRegion} from './blackglass-coast.mjs';
import {toQuay} from './blackglass-skiff-route.mjs';
import {signal,station} from './blackglass-signal.mjs';

export const breezeTime={value:0};
const C=h=>new T.Color(h),V=(x,y,z)=>new T.Vector3(x,y,z);
const tau=2*Math.PI;
const colours=[
 [C('#364831'),C('#6f7447'),C('#9b8a5a'),C('#c6ae77')],
 [C('#293d35'),C('#435942'),C('#748859'),C('#9fa473')],
 [C('#49583e'),C('#7a8a61'),C('#b16b7f'),C('#c49a9d')],
 [C('#51514a'),C('#67625a'),C('#76776a'),C('#3e4843')]
];
const material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91});
material.onBeforeCompile=s=>{
 s.uniforms.worldBreeze=breezeTime;
 s.vertexShader='uniform float worldBreeze;\n'+s.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 #ifdef USE_INSTANCING
 float pos=instanceMatrix[3].x*.078+instanceMatrix[3].z*.123;
 float tip=max(0.,transformed.y)*clamp(transformed.y*.69,0.,1.);
 transformed.x+=sin(pos+worldBreeze*1.64)*.129*tip;
 transformed.z+=sin(pos*.77+worldBreeze*.94)*.077*tip;
 #endif
 `);
};
material.customProgramCacheKey=()=>'blackglass-oat-breeze1';
const stone=new T.MeshStandardMaterial({vertexColors:true,roughness:.95});
function bag(){
 const p=[],c=[],ix=[];
 return {
  vertex(a,b){const i=p.length/3;p.push(a.x,a.y,a.z);c.push(...b.toArray());return i;},
  triangle(a,b,c){ix.push(a,b,c);},
  asGeometry(){const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();return g;}
 };
}
function leaf(mesh,base,ang,length,width,lean,tone,seed,segments){
 const bend=V(Math.cos(ang),0,Math.sin(ang)),east=V(-bend.z,0,bend.x);
 const old=[];
 for(let j=0;j<=segments;j++){
  const t=j/segments,q=base.clone().addScaledVector(bend,lean*t*t);
  q.y+=length*(t-.17*t*t*t);q.x+=.27*length*t*t;
  const w=width*Math.pow(1-t,.8)*(.77+.23*Math.sin(t*Math.PI))+.0007;
  const dark=tone.clone().multiplyScalar(.64+.43*t+.12*hash(seed,j,SEED+1375));
  const l=mesh.vertex(q.clone().addScaledVector(east,-w),dark);
  const m=mesh.vertex(q.clone().addScaledVector(bend,-.039*Math.sin(t*Math.PI)),dark.clone().multiplyScalar(1.17));
  const r=mesh.vertex(q.clone().addScaledVector(east,w),dark);
  if(j){const [i,k,n]=old;mesh.triangle(i,k,l);mesh.triangle(k,m,l);mesh.triangle(k,n,m);mesh.triangle(n,r,m);}
  old[0]=l;old[1]=m;old[2]=r;
 }
}
function floret(mesh,center,r,seed,pink){
 const c=mesh.vertex(center.clone().add(V(0,r*.33,0)),pink.clone().multiplyScalar(1.03)),petals=[];
 for(let i=0;i<6;i++){
  const a=i*tau/6,rr=r*(.8+.32*hash(i,seed,12037));
  petals.push(mesh.vertex(center.clone().add(V(Math.cos(a)*rr,r*.08*Math.sin(a),Math.sin(a)*rr)),pink));
 }
 for(let i=0;i<petals.length;i++)mesh.triangle(c,petals[i],petals[(i+1)%petals.length]);
}
function petalCluster(mesh,kind,detail){
 const palette=colours[kind],n=detail?[17,21,10][kind]:[8,10,5][kind];
 for(let i=0;i<n;i++){
  const seed=31849+kind*1371+i*13,r=hash(seed,4,132)*.34,a=hash(seed,5,135)*tau;
  const base=V(Math.cos(a)*r,0,Math.sin(a)*r),height=(.33+.78*hash(seed,7,140))*(kind===1?.51:kind===2?.42:1),width=kind===1?.082:kind===2?.023:.039;
  const drift=(.13+.31*hash(seed,7,191))*(kind===1?1.28:.99);
  leaf(mesh,base,a,height,width,drift,palette[i%3],seed,detail?5:3);
  if(kind===2&&i%2===0){
   const yy=height+.34*hash(seed,21,122),l=.19*height;
   const stem=V(base.x+.21*yy,0,base.z);
   leaf(mesh,stem,a,yy,.0066,l,palette[0],seed+2,detail?5:3);
   const f=stem.clone().add(V(.27*yy+l*Math.cos(a),yy*.83,l*Math.sin(a)));
   floret(mesh,f,.036+.022*hash(seed,11,144),seed,palette[i%4===2?2:3]);
   if(detail)floret(mesh,f.clone().add(V(.044,-.016,-.035)),.032,seed+3,palette[2]);
  }else if(kind===0&&i%4===0&&detail){
   const a1=a+.12,top=base.clone().add(V(.27*height+drift*Math.cos(a1),height*.83,drift*Math.sin(a1)));
   for(let j=0;j<5;j++){
    const o=top.clone().add(V(j*.024,j*.049,j*.013));
    floret(mesh,o,.023*(1-j*.09),seed+j,palette[3]);
   }
  }
 }
}
function shelfStone(mesh,detail){
 const N=detail?10:7,sets=[],seed=6739;
 for(let j=0;j<5;j++){
  const h=[-.14,.01,.28,.47,.51][j],r=[.79,.97,.82,.56,.29][j];
  const ring=[];sets.push(ring);
  for(let i=0;i<N;i++){
   const a=i/N*tau,rr=r*(.76+hash(seed,i,SEED+1137)*.48),v=V(Math.cos(a)*rr+.11*j,h+(hash(seed+i,j,15111)-.5)*.14,Math.sin(a)*rr*.74);
   const tint=colours[3][(j+i)%4].clone().multiplyScalar(.83+.28*hash(i,j,11618));
   ring.push(mesh.vertex(v,tint));
   if(j&&i){
    const [k,l]=[sets[j-1][i-1],sets[j-1][i]];
    mesh.triangle(k,l,ring[i-1]);mesh.triangle(l,ring[i],ring[i-1]);
   }
  }
  if(j){const o=sets[j-1];mesh.triangle(o[N-1],o[0],ring[N-1]);mesh.triangle(o[0],ring[0],ring[N-1]);}
  if(j===4)for(let i=1;i<N-1;i++)mesh.triangle(ring[0],ring[i+1],ring[i]);
 }
}
const forms=Array.from({length:4},(_,kind)=>[false,true].map(detail=>{
 const m=bag();if(kind===3)shelfStone(m,detail);else petalCluster(m,kind,detail);
 return m.asGeometry();
}));
export function makeSaltMeadow(cx,cz,n,ring,seat=null){
 const root=new T.Group(),N=ring<=1?26:14;
 const groups=[[],[],[],[]],trees=[];
 if(ring>2||blackglassRegion((cx+.5)*TILE,(cz+.5)*TILE)<.50)return {root,counts:[0,0,0,0]};
 const ground=seat??((x,z)=>renderedHeight(cx,cz,x,z,n));
 const center=TILE*.5;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const J=cx*N+i,K=cz*N+j;
  const x=(cx+(i+.097+hash(J,K,SEED+1409)*.80)/N)*TILE,z=(cz+(j+.097+hash(K,J,SEED+1421)*.80)/N)*TILE;
  const d=ground(x,z);
  if(d<WATER+.05||d>138)continue;
  const delta=Math.max(Math.abs(ground(x+.7,z)-d),Math.abs(ground(x,z+.7)-d));
  if(delta>.51)continue;
  const {u,v}=toQuay(x,z);
  if(v>-18&&v<30&&Math.abs(u)<3.86||Math.hypot(x-signal.x,z-signal.z)<10||Math.hypot(x-station.x,z-station.z)<4.6)continue;
  const tuft=noise(x*.012-90,z*.012+15,SEED+1393),tide=hash(J,K,SEED+1403),sway=hash(J+2,K,SEED+1401);
  let type=-1;
  if(d<WATER+3.8&&tide>.28)type=3;
  else if(tuft>.53&&(d<66||tide>.65))type=0;
  else if(tuft<.30&&d>WATER+3.4&&delta<.23)type=1;
  else if(tuft>.42&&tide>.67&&d<WATER+39)type=2;
  if(type<0)continue;
  const r=type===3?.25+.87*sway:type===0?.55+1.15*sway:type===1?.57+1.66*sway:.57+.86*sway;
  groups[type].push({x,z,y:d,r,a:(sway-.49)*1.04+.20});
  if(ring<=1&&type!==3&&tide>.63){
   const jx=x+1.24*(sway-.38),jz=z+.93*(.48-tide);
   if(jx>cx*TILE&&jx<(cx+1)*TILE&&jz>cz*TILE&&jz<(cz+1)*TILE)groups[type].push({x:jx,z:jz,y:ground(jx,jz),r:r*.83,a:sway*.7});
  }
 }
 const index=ring<=1?1:0,Mm=new T.Matrix4(),q=new T.Quaternion(),y=V(0,1,0);
 for(let k=0;k<4;k++)if(groups[k].length){
  const g=new T.InstancedMesh(forms[k][index],k===3?stone:material,groups[k].length);
  groups[k].forEach((p,i)=>{
   q.setFromAxisAngle(y,p.a+(k===3?p.r*4.8:0));
   Mm.compose(V(p.x-cx*TILE,p.y-.033,p.z-cz*TILE),q,V(p.r,p.r*(k===3?.85:1),p.r));g.setMatrixAt(i,Mm);
  });
  g.computeBoundingSphere();g.receiveShadow=true;root.add(g);
 }
 return {root,counts:groups.map(g=>g.length)};
}
