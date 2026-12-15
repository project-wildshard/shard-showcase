import * as T from 'three';
import {FROSTGLASS,frostglassSeat,frostglassLocal,frostAxis,FROST_STACKS} from './frostglass-inlet-field.mjs';
import {height,groundAtWalk} from './world.mjs';
const X=621,Z=186,V=(x,y,z)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const R=(i,j)=>{const a=Math.sin(i*89.713+j*41.974)*41839.427;return a-Math.floor(a);};
const DAY=[4,5,6,7],up=V(0,1,0),world=frostglassSeat(X,Z),olive=C('#465f49'),pine=C('#354d46'),rust=C('#706851'),bark=C('#555447');
export function clifftopScrubNear(x,z){const p=frostglassLocal(x,z);return Math.hypot(p.s-X,p.v-Z)<2990;}
export function clifftopSites(){
 const sites=[];
 for(const id of DAY){
  const flora=[],a=FROST_STACKS[id],could=[];
  for(let ix=0;ix<23;ix++)for(let iz=0;iz<24;iz++){
   const j=ix*25+iz,u=-.75+ix*.067+(R(j,id)-.5)*.059,v=-.77+iz*.067+(R(id,j)-.5)*.057,s=a.s+u*a.a,z=a.v+v*a.b+frostAxis(s);
   const p=frostglassSeat(s,z),y=height(p.x,p.z),race=groundAtWalk(p.x,p.z);
   const slope=Math.hypot(height(p.x+2,p.z)-height(p.x-2,p.z),height(p.x,p.z+2)-height(p.x,p.z-2))/4;
   const span=.6+.4*Math.sin(u*12+v*11+id);
   if(y<85||Math.abs(race-y)>3.1||slope>.63||span<.35)continue;
   could.push({s,z,y:Math.min(y,race)-.55,rank:R(j+71,id)*.7+.3*span,j,id});
  }
  could.sort((a,b)=>b.rank-a.rank);
  for(const p of could){
   if(flora.some(a=>Math.hypot(p.s-a.s,p.z-a.z)<6.8))continue;
   flora.push({...p,h:3.6+6.2*R(p.j,id+81),tilt:.82+R(p.j+51,id)*1.10});
   if(flora.length>=22)break;
  }
  sites.push(...flora);
 }
 return sites;
}
export function buildClifftopScrub(){
 const root=new T.Group(),P=[],A=[];
 root.position.set(world.x,0,world.z);root.rotation.y=FROSTGLASS.yaw;
 const sites=clifftopSites();
 function tri(a,b,c,t){for(const p of [a,b,c]){P.push(...p.toArray());A.push(...t.toArray());}}
 function trunk(a,b,c,ra,rb,k){
  // Intersect the two short twig rings at branches; leaf lobes hide roots
  // whilst the main bent stem reads as a single thin silhouette.
  const d=b.clone().sub(a).normalize(),u=d.clone().cross(V(0,0,1)).normalize(),v=d.clone().cross(u).normalize();
  for(let j=0;j<6;j++){
   const x=j*Math.PI/3,y=(j+1)*Math.PI/3;
   const r=t=>u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t));
   const n=r(x),m=r(y),t=c.clone().multiplyScalar(.81+.31*R(j,k));
   const p=a.clone().addScaledVector(n,ra),q=a.clone().addScaledVector(m,ra),w=b.clone().addScaledVector(m,rb),s=b.clone().addScaledVector(n,rb);
   tri(p,q,w,t);tri(p,w,s,t);
  }
 }
 function crown(c,w,h,d,j,col){
  const ring=(u,v)=>{
   const n=1+.19*Math.sin(3*u+j*.17)+.10*Math.cos(5*u+v*1.72+j*.31);
   return c.clone().add(V(w*n*Math.cos(u)*Math.sin(v),h*Math.cos(v)+.19*h*Math.sin(u+v)*Math.sin(v),d*n*Math.sin(u)*Math.sin(v)));
  };
  for(let i=0;i<8;i++)for(let k=0;k<5;k++){
   const a=i*Math.PI/4,b=(i+1)*Math.PI/4,q=k*Math.PI/5,p=(k+1)*Math.PI/5;
   const x=ring(a,q),y=ring(b,q),v=ring(b,p),w=ring(a,p),c0=col.clone().multiplyScalar(.75+.37*R(j+i*17,k)+.15*Math.cos(q));
   tri(x,v,y,c0);tri(x,w,v,c0);
  }
 }
 for(const p of sites){
  const a=V(p.s-X,p.y,p.z-Z),k=p.j+p.id*97,t=p.h;
  const rootBend=(j)=>a.clone().add(V(j*j*p.tilt,t*j,.44*j*j*p.tilt+.27*Math.sin(j*Math.PI)));
  for(let j=0;j<4;j++)trunk(rootBend(j/4).add(V(0,-.025,0)),rootBend((j+1)/4).add(V(0,.025,0)),bark,.21*(1-j/5),.21*(1-(j+1)/5),k+j);
  const color=pine.clone().lerp(olive,.30+.54*R(k,34)).lerp(rust,.13*R(k,80));
  for(let j=0;j<7;j++){
   const n=.42+.066*j,seat=rootBend(n),theta=j*2.399+.51*R(k,12);
   const side=V(Math.cos(theta),0,Math.sin(theta)),spread=t*(.19-.011*j)*(.82+.48*R(k,j));
   const l=seat.clone().addScaledVector(side,spread).add(V(.31,.26+spread*.18,.03));
   trunk(seat,l,bark,.073,.017,k+j);
   crown(l,1.18+1.18*R(k+18,j),.39+.41*R(k+52,j),.81+.89*R(k+77,j),k+j,color);
  }
  crown(rootBend(.91),1.13+R(k,88),1.11+R(k,38)*.61,1.0+R(k,71),k,color);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(A,3));
 g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.98,side:T.DoubleSide});
 const trees=new T.Mesh(g,m);trees.name='Wind-shaped cliff scrub';trees.receiveShadow=true;root.add(trees);
 const wing=new T.BufferGeometry(),gp=new Float32Array(11*6*3*3);
 const gw=new T.BufferAttribute(gp,3);gw.setUsage(T.DynamicDrawUsage);wing.setAttribute('position',gw);
 const gm=new T.MeshStandardMaterial({color:'#dccab1',side:T.DoubleSide,roughness:.95});
 const gulls=new T.Mesh(wing,gm);gulls.frustumCulled=false;gulls.name='Lantern Arch coastal gulls';root.add(gulls);
 let tick=-10;
 const counts=DAY.map(id=>sites.filter(x=>x.id===id).length);
 function update(s){
  if(s-tick<1/14)return;tick=s;
  let i=0;const point=(v)=>{gp[i++]=v.x;gp[i++]=v.y;gp[i++]=v.z;};
  for(let k=0;k<11;k++){
   const j=s*.105+k*.34,centre=V(-172+165*Math.cos(j)+k*5.2,159+12*Math.sin(j*1.17)+R(k,7)*19,-70+111*Math.sin(j)+k*2.65);
   const forward=V(-Math.sin(j)*165,.071*Math.cos(j*1.17),111*Math.cos(j)).normalize(),side=forward.clone().cross(up).normalize();
   const f=.18*Math.sin(s*5.3+k*.77)**3,tip=1.23+.22*R(k,3);
   function face(a,b,c){point(a);point(b);point(c);}
   const top=centre.clone().addScaledVector(forward,.37),back=centre.clone().addScaledVector(forward,-.31);
   for(const sign of [-1,1]){
    const root=centre.clone().addScaledVector(side,sign*.19),elbow=centre.clone().addScaledVector(side,sign*.65).add(V(0,.13+f*.55,0));
    const end=centre.clone().addScaledVector(side,sign*tip).addScaledVector(forward,-.279).add(V(0,.20+f,0));
    face(top,elbow,root);face(root,elbow,back);face(elbow,end,back);
   }
  }
  gw.needsUpdate=true;wing.computeVertexNormals();
 }
 update(0);
 return {root,update,receipt:{islands:DAY.length,counts,scrubTrees:sites.length,gulls:11,draws:2},dispose(){[g,m,wing,gm].forEach(v=>v.dispose());}};
}
