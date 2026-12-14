import {skyErosion,strataLayers} from './skyshard-erosion.mjs';
import * as T from 'three';
import {SEED,hash,noise} from './world.mjs';
import {skyshard,skyIslands,skyEdge,skyCap,skyWorld,skyMark} from './skyshard-reach-field.mjs';
const V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),tau=Math.PI*2;
const capColours=['#686b55','#708365','#797e61','#8e9f75','#5d7661','#858a74'].map(C);
const slate=['#403e4b','#55515f','#675f69','#4c515e','#7c737d','#515861'].map(C);
const glimmer=['#84a4a1','#668b88','#48696c'].map(C);
const metal=new T.MeshStandardMaterial({color:'#756852',roughness:.61,metalness:.49});
const silver=new T.MeshStandardMaterial({color:'#7ca4a4',roughness:.62,metalness:.18});
const warm=new T.MeshBasicMaterial({color:'#c4e9de'});
const skin=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
const meadow=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
const verdure=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});

skin.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 shard;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n shard=position;');
 s.fragmentShader=`varying vec3 shard;
  float shH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
  float shN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(shH(i),shH(i+vec2(1,0)),f.x),mix(shH(i+vec2(0,1)),shH(i+1.),f.x),f.y);}
  `+s.fragmentShader.replace('#include <normal_fragment_begin>',`
  #include <normal_fragment_begin>
  {
   vec3 p=shard,n=normalize(cross(dFdx(p),dFdy(p)));
   float u=mix(p.x,p.z,abs(n.x)/(abs(n.x)+abs(n.z)+.0001));
   vec2 q=vec2(u*.21,p.y*.25);
   float thick=shN(q*.74+29.37),line=shN(q*1.94+thick*.58),grain=shN(q*vec2(2.6,5.41));
   float crack=pow(max(0.,sin((p.y+.35*p.x-.18*p.z)*.32+thick*4.1)),13.)*smoothstep(.39,.70,line);
   float base=.73+.23*thick+.26*line+.16*grain;
   diffuseColor.rgb*=base;
   diffuseColor.rgb*=1.-.47*crack;
   diffuseColor.rgb+=vec3(.022,.061,.063)*smoothstep(.46,.79,line)*(.17+.41*crack);
   roughnessFactor=clamp(.93-.19*thick+.11*grain,.64,.98);
  }
  `);
};
skin.customProgramCacheKey=()=>'skyshard-layered-strata2';
// Local coordinates keep the meadow pattern fixed during world-origin rebases.
meadow.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 meadowSeat;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n meadowSeat=position;');
 s.fragmentShader=`varying vec3 meadowSeat;
 float mdH(vec2 q){vec3 v=fract(q.xyx*vec3(.10317,.1072,.11763));v+=dot(v,v.zxy+23.46);return fract((v.x+v.y)*v.z);}
 float mdN(vec2 q){vec2 i=floor(q),r=fract(q);r=r*r*(3.-2.*r);return mix(mix(mdH(i),mdH(i+vec2(1.,0.)),r.x),mix(mdH(i+vec2(0.,1.)),mdH(i+1.),r.x),r.y);}
 `+s.fragmentShader.replace('#include <color_fragment>',`
  #include <color_fragment>
  {
   vec2 p=meadowSeat.xz;
   float sc=mdN(p*.17+vec2(6.31,8.5)),sh=mdN(p*.053);
   float grit=mdN(p*vec2(4.3,5.1));
   float fw=max(length(dFdx(p)),length(dFdy(p)));
   float resolved=1.-smoothstep(.065,.45,fw);
   float blades=mdN((p+vec2(sc,.8*sh)*.65)*vec2(13.8,8.1));
   float bare=smoothstep(.57,.83,sc*.76+sh*.28)*.61;
   vec3 cover=diffuseColor.rgb*(.88+.35*sh+(blades-.5)*resolved*.29);
   vec3 soil=mix(vec3(.129,.108,.064),vec3(.262,.217,.121),sc*.55+grit*.32);
   diffuseColor.rgb=mix(cover,soil,bare);
  }
 `);
};
meadow.customProgramCacheKey=()=>'skyshard-meadow-weathered-mat-1';

function stack(root,mat,label){
 const P=[],C=[],I=[],tri=(a,b,c)=>I.push(a,b,c);
 const v=(p,x)=>{const i=P.length/3;P.push(...p.toArray());C.push(...x.toArray());return i;};
 const q=(a,b,c,d)=>I.push(a,b,c,a,c,d);
 const finish=(cast=false)=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
  g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,mat);m.name=label;m.receiveShadow=true;m.castShadow=cast;root.add(m);return m;
 };
 return {v,q,tri,finish};
}
const tint=(p,i,j)=>p[Math.floor(hash(i,j,SEED+3847)*p.length)].clone().multiplyScalar(.87+.28*hash(j,i,SEED+3849));
function island(f,root){
 const g=new T.Group();g.name='Skyshard formation '+(f.id+1);g.position.set(f.x,f.y,f.z);g.rotation.y=f.angle;root.add(g);
 const top=stack(g,meadow,'Seeded island meadow'),cliff=stack(g,skin,'Inverted strata and weathered stone ribs');
 const M=f.id===0?76:48,Ln=f.id===0?20:14;
 const centre=top.v(V(0,skyCap(f,0,0,0)-f.y,0),capColours[2]),edge=[];
 let last=[];
 for(let j=1;j<=Ln;j++){
  const r=j/Ln,ring=[];
  for(let k=0;k<M;k++){
   const a=k/M*tau,u=Math.cos(a)*f.rx*skyEdge(f.id,a)*r,z=Math.sin(a)*f.rz*skyEdge(f.id,a)*r,y=skyCap(f,u,z,r)-f.y,
   palette=r>.82?capColours.map(t=>t.clone().lerp(slate[2],(r-.82)*2.3)):capColours;
   const aF=noise((u+f.x)*.070,(z+f.z)*.065,SEED+6711);
   const bF=noise((u+f.x)*.172,(z+f.z)*.160,SEED+6719);
   const grass=palette[0].clone().lerp(palette[3],aF*.87).lerp(palette[2],bF*.27);
   ring.push(top.v(V(u,y,z),grass));
   if(j===Ln)edge.push({u,z,y,a});
   if(k&&j===1)top.tri(centre,ring[k],ring[k-1]);else if(k)top.q(last[k-1],last[k],ring[k],ring[k-1]);
  }
  if(j===1)top.tri(centre,ring[0],ring[M-1]);else top.q(last[M-1],last[0],ring[0],ring[M-1]);last=ring;
 }
 top.finish(f.id<3);
 const rings=strataLayers;
 last=[];
 for(const [i,leg] of rings.entries()){
  const row=[];
  for(let j=0;j<M;j++){
   const p=edge[j],profile=skyErosion(f,i,p.a,p.u,p.z);
   const y=p.y-profile.drop+(hash(i,j+f.id*19,SEED+3851)-.5)*leg*7.5;
   const u=profile.x,z=profile.z;
   const t=tint(i%4===1?glimmer:slate,j,i+f.id*95).lerp(slate[0],leg*.23);
   row.push(cliff.v(V(u,y,z),t));
   if(i&&j)cliff.q(last[j-1],last[j],row[j],row[j-1]);
  }
  if(i)cliff.q(last[M-1],last[0],row[0],row[M-1]);
  if(i===rings.length-1)for(let j=1;j<M-1;j++)cliff.tri(row[0],row[j],row[j+1]);
  last=row;
 }
 cliff.finish(true);
 if(f.id===0||f.id===1){
  const g0=stack(g,verdure,'High meadow grass');
  for(let j=0;j<102;j++){
   const a=hash(j,13,SEED+3855)*tau,r=.39+.52*hash(j,41,SEED+3857),u=Math.cos(a)*f.rx*skyEdge(f.id,a)*r,z=Math.sin(a)*f.rz*skyEdge(f.id,a)*r;
   if(f.id===0&&Math.abs(z)<6.0)continue;
   const y=skyCap(f,u,z,r);
   for(let k=0;k<5;k++){
    const h=.28+.44*hash(k,j,SEED+3856),th=hash(j,k,SEED+3861)*tau,vx=u+(hash(j,k,SEED+3863)-.5)*.39,vz=z+(hash(k,j,SEED+3865)-.5)*.45;
    const dx=Math.cos(th),dz=Math.sin(th),t=tint(capColours,j,k);
    const A=g0.v(V(vx-dx*.069,y-.035,vz-dz*.069),t.clone().multiplyScalar(.73)),
     B=g0.v(V(vx+dx*.069,y-.035,vz+dz*.069),t.clone().multiplyScalar(.81)),
     D=g0.v(V(vx+dx*.18,y+h,vz+dz*.18),t);
    g0.tri(A,B,D);
   }
  }
  g0.finish();
 }
}
function archBridge(root){
 const base=skyIslands[0],p=skyWorld(base,22.7,4.0),y=skyCap(base,22.7,4,.28);
 const q=new T.Group();q.position.set(p.x,y,p.z);q.rotation.y=.517;root.add(q);
 const m=stack(q,skin,'Open Skyshard arch and split plinth');
 const col=(a,b)=>tint(slate,a,b);
 for(const r of [-5.41,5.41]){
  let prev=[];
  for(let j=0;j<=15;j++){
   const t=j/15,a=t*13.2,scale=(1.-.36*t)*1.25,row=[];
   for(let k=0;k<8;k++){
    const th=k/8*tau+.42;
    row.push(m.v(V(r+Math.cos(th)*scale+.69*t*t*(r<0?1:-1),a,Math.sin(th)*scale+.19*Math.sin(a*.55)),col(j,k)));
    if(j&&k)m.q(prev[k-1],prev[k],row[k],row[k-1]);
   }
   if(j)m.q(prev[7],prev[0],row[0],row[7]);prev=row;
  }
 }
 for(let i=0;i<35;i++){
  const th=i/35*Math.PI+.002,T=(i+1)/35*Math.PI-.002;
  const pt=(r,a,w)=>V(Math.cos(a)*r,10.43+Math.sin(a)*r,w),c=col(i,431);
  for(const z of [-.82,.82])m.q(m.v(pt(4.42,th,z),c),m.v(pt(5.56,th,z),c),m.v(pt(5.56,T,z),c),m.v(pt(4.42,T,z),c));
  const l=pt(4.42,th,-.82),u=pt(4.42,th,.82),v=pt(4.42,T,.82),w=pt(4.42,T,-.82);
  m.q(m.v(l,c),m.v(u,c),m.v(v,c),m.v(w,c));
 }
 m.finish(true);
 const arc=new T.CatmullRomCurve3(Array.from({length:26},(_,i)=>V(4.42*Math.cos(i/25*Math.PI),10.43+4.42*Math.sin(i/25*Math.PI),-.86)));
 const pipe=new T.Mesh(new T.TubeGeometry(arc,49,.044,8,false),metal);q.add(pipe);
 const seal=new T.Mesh(new T.TorusGeometry(.78,.074,10,48),silver);seal.position.set(0,12.19,.54);q.add(seal);
 const centre=new T.Mesh(new T.SphereGeometry(.21,18,12),warm);centre.position.copy(seal.position);q.add(centre);
 const post=new T.Group();post.position.set(skyMark.x,skyCap(base,17.1,2.70,.20),skyMark.z);root.add(post);
 const rod=new T.Mesh(new T.CylinderGeometry(.14,.34,1.52,11),metal);rod.position.set(.9,.72,0);post.add(rod);
 const little=new T.Mesh(new T.TorusGeometry(.31,.044,7,25),silver);little.position.set(.90,1.62,0);post.add(little);
 return {tick(t,on){seal.rotation.y=.18+(on?t*.34:0);centre.visible=on;centre.scale.setScalar(.91+.15*Math.sin(t*3.4));little.rotation.z=on?.34*Math.sin(t*1.77):.18;}};
}
function driftingCloud(root){
 const p=[],attrs=[];
 for(let j=0;j<320;j++){
  const x=(hash(j,4,SEED+3873)-.5)*1450,z=(hash(j,7,SEED+3875)-.5)*1280,y=152+157*hash(j,19,SEED+3877)+9*Math.sin(x*.004+z*.0056);
  p.push(skyshard.x+x,y,skyshard.z+z);
  attrs.push(hash(j,36,SEED+3878),hash(j,44,SEED+3882),j/320);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('bloomSeed',new T.Float32BufferAttribute(attrs,3));
 const m=new T.ShaderMaterial({uniforms:{clock:{value:0},screen:{value:570}},transparent:true,depthWrite:false,
  vertexShader:`attribute vec3 bloomSeed;varying float w;uniform float clock,screen;
  void main(){
   float a=fract(bloomSeed.x+clock*.0044);
   vec3 p=position+vec3(95.*a-36.,7.*sin(a*3.14+bloomSeed.z),43.*a-17.);
   vec4 v=modelViewMatrix*vec4(p,1.);
   float d=max(1.,-v.z);
   gl_PointSize=clamp(screen*(22.+87.*bloomSeed.y)/d,3.,162.);
   w=sin(a*3.14159)*.30*smoothstep(31.,180.,d)*(1.-smoothstep(758.,1548.,d));
   gl_Position=projectionMatrix*v;
  }`,
  fragmentShader:`varying float w;void main(){
   vec2 p=gl_PointCoord-.5;
   float n=.066*sin(p.x*17.+p.y*24.)+.034*cos(p.x*31.-p.y*11.);
   float r=length(vec2(p.x*.83,p.y*1.64+n));
   float a=(1.-smoothstep(.07,.43,r))*w*(.86+.14*sin(15.*p.x+9.4*p.y));
   vec3 shade=mix(vec3(.51,.60,.65),vec3(.82,.86,.89),smoothstep(-.24,.25,p.y+n));
   gl_FragColor=vec4(shade,a);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 });
 const points=new T.Points(g,m);points.frustumCulled=false;points.renderOrder=8;root.add(points);
 return m.uniforms;
}
export function buildSkyshardReach(){
 const root=new T.Group();root.name='Skyshard Reach suspended formations';
 for(const islandData of skyIslands)island(islandData,root);
 const seal=archBridge(root),p=driftingCloud(root);seal.tick(0,false);
 return {root,update(t,screen,on){p.clock.value=t;p.screen.value=screen;seal.tick(t,on);},
  receipt:{islands:skyIslands.length,highestShelf:Math.max(...skyIslands.map(f=>f.y)),landingPads:skyIslands.length,cloudPatches:320}};
}
