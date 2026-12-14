import * as T from 'three';
import {groundAtWalk,SEED,hash} from './world.mjs';
import {thread,threadDeck,threadGround,threadWidth} from './rainwood-thread-route.mjs';
import {tidalTimber,sailWeave} from './frontier-surface-craft.mjs';
const V=(a,b,c)=>new T.Vector3(a,b,c),C=x=>new T.Color(x),L=T.MathUtils.lerp;
const bark=['#69543e','#765c41','#8c7455','#786552','#a28a61','#605442'].map(C);
const ash=['#827d65','#9b9179','#57594c','#b0a88c'].map(C);
const timber=tidalTimber(new T.MeshStandardMaterial({vertexColors:true,roughness:.87,side:T.DoubleSide}),{abrasion:.93});
const stillWood=tidalTimber(new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide}),{abrasion:.83});
const stone=new T.MeshStandardMaterial({vertexColors:true,roughness:.87,side:T.DoubleSide});
const cord=new T.MeshStandardMaterial({color:'#a29169',roughness:.91});
const alloy=new T.MeshStandardMaterial({color:'#756d55',roughness:.61,metalness:.57});
const verdigris=new T.MeshStandardMaterial({color:'#4a6d60',metalness:.27,roughness:.69});
const windcloth=sailWeave(new T.MeshStandardMaterial({vertexColors:true,roughness:.84,side:T.DoubleSide}));
const glow=new T.MeshBasicMaterial({color:'#f1d591'});
const ts={value:0};
const {west,east,ramp,span,z}=thread;
function swayed(m){
 const w=m.onBeforeCompile.bind(m),k=m.customProgramCacheKey.bind(m);
 m.onBeforeCompile=s=>{
  w(s);s.uniforms.threadClock=ts;
  s.vertexShader="uniform float threadClock;\n"+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float f=clamp((position.x-${west.toFixed(9)})/${span.toFixed(4)},0.,1.);
   float mid=sin(f*3.14159265);
   transformed.y+=.111*mid*sin(threadClock*1.61+f*1.13);
   transformed.z+=.139*mid*sin(threadClock*.96+f*1.32);
  `);
 };
 m.customProgramCacheKey=()=>k()+':threadbridge-current';
}
swayed(timber);swayed(cord);swayed(windcloth);
const tint=(x,y,p=bark)=>p[Math.floor(hash(x,y,SEED+3661)*p.length)].clone().multiplyScalar(.86+.25*hash(y,x,SEED+3667));
function stock(root,m,label){
 const pp=[],cc=[],ii=[];
 const v=(p,t)=>{const n=pp.length/3;pp.push(...p.toArray());cc.push(...t.toArray());return n;};
 const draw=(a,b,c,d,t)=>{const [i,j,k,l]=[a,b,c,d].map(p=>v(p,t));ii.push(i,j,k,i,k,l);};
 const bake=cast=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pp,3)).setAttribute('color',new T.Float32BufferAttribute(cc,3)).setIndex(ii);
  g.computeVertexNormals();g.computeBoundingSphere();const n=new T.Mesh(g,m);n.castShadow=cast;n.receiveShadow=true;n.name=label;root.add(n);return n;
 };
 return {draw,bake};
}
function part(root,g,m,pos){
 const o=new T.Mesh(g,m);if(pos)o.position.copy(pos);o.receiveShadow=true;root.add(o);return o;
}
function zip(root,points,width,mat=cord,res=48){
 return part(root,new T.TubeGeometry(new T.CatmullRomCurve3(points),res,width,6,false),mat);
}
const staticGround=(x,z)=>threadGround(x,z,groundAtWalk(x,z),0);
function walkingDeck(root){
 const m=stock(root,timber,'Moving ironwood walking boards');
 let n=0;
 for(let p=west-ramp;p<east+ramp;p+=.342){
  const a=p+.008,b=Math.min(east+ramp,p+.326),d0=threadWidth(a),d1=threadWidth(b);
  const lip=[V(a,staticGround(a,z-d0 )+.062,z-d0),V(a,staticGround(a,z+d0 )+.062,z+d0),
    V(b,staticGround(b,z+d1 )+.062,z+d1),V(b,staticGround(b,z-d1 )+.062,z-d1)];
  // t=0 geometry is the unstirred surface; frame deformation is shared
  // by the physics sampler, and only animates the suspended span.
  for(const e of lip){e.y-=threadSwayInitial(e.x);}
  const under=lip.map(q=>q.clone().add(V(0,-.17,0))),tint0=tint(n,3761);
  m.draw(lip[0],lip[1],lip[2],lip[3],tint0);
  for(let i=0;i<4;i++){const j=(i+1)%4;m.draw(lip[i],lip[j],under[j],under[i],tint0.clone().multiplyScalar(.73));}
  n++;
 }
 m.bake(true);return n;
}
const threadSwayInitial=x=>.111*Math.sin(clip((x-west)/span)*Math.PI)*Math.sin(clip((x-west)/span)*1.13);
const clip=x=>Math.max(0,Math.min(1,x));
function ropework(root){
 let joints=0;
 for(const side of [-1,1]){
  const main=[],rail=[],body=[];
  const np=112;
  for(let i=0;i<=np;i++){
   const f=i/np,x=L(west,east,f),w=threadWidth(x),k=threadDeck(x,0)-threadSwayInitial(x);
   const boom=k+3.43+6.18*(1.-Math.sin(f*Math.PI));
   main.push(V(x,boom,z+side*(w-.25)));
   rail.push(V(x,k+.97,z+side*(w-.22)));
   body.push(V(x,k-.43,z+side*(w-.29)));
  }
  zip(root,main,.082,cord,180);zip(root,rail,.054,cord,165);zip(root,body,.079,cord,165);
  for(let i=1;i<np;i+=3){
   const p=main[i],r=rail[i],b=body[i];
   zip(root,[p,p.clone().lerp(b,.49).add(V(.10,.05,.04)),b],i%6===1?.03:.038,cord,7);
   if(i%3===1&&i%6!==1){
    const o=part(root,new T.TorusGeometry(.086,.021,6,14),alloy,r.clone());o.rotation.y=Math.PI*.5;
   }
   joints++;
  }
 }
 return joints;
}
function towers(root){
 const m=stock(root,stillWood,'Layered cedar portals and riven-lattice trusses'),rock=stock(root,stone,'Limestone shore seats');
 const N=42;
 for(const [j,x] of [west,east].entries()){
  const y=threadDeck(x,0),edge=2.53;
  for(const side of [-1,1]){
   const zs=z+side*edge;
   const low=Math.min(y-.62,groundAtWalk(x,zs)-.51);
   for(const [r,p] of [[.63,low],[.58,y-.2],[.55,y+1.3]]){
    const P=[V(x-r,p,zs-r),V(x+r,p,zs-r),V(x+r,p,zs+r),V(x-r,p,zs+r)],T=P.map(q=>q.clone().add(V(0,.77,0)));
    for(let k=0;k<4;k++){const b=(k+1)%4;rock.draw(P[k],P[b],T[b],T[k],tint(k,j,ash));}
   }
   for(const [dx,an] of [[-.97,-.24],[.97,.24]]){
    const main=V(x+dx,y-.13,zs),high=V(x+an,y+8.71,zs-.14*side);
    const off=[-.192,.192];
    for(const [i,U] of off.entries()){
     const a=main.clone().add(V(U,0,-.142)),b=main.clone().add(V(U,0,.142)),c=high.clone().add(V(U,0,.14)),d=high.clone().add(V(U,0,-.14));
     m.draw(a,b,c,d,tint(j,i+67));
    }
    m.draw(main.clone().add(V(-.192,0,-.142)),main.clone().add(V(.192,0,-.142)),high.clone().add(V(.192,0,-.142)),high.clone().add(V(-.192,0,-.142)),tint(j,97));
    zip(root,[main.clone().add(V(.03,1.1,0)),high.clone().add(V(0,-.5,.02))],.13,verdigris,15);
   }
  }
  for(let i=0;i<N;i++){
   const l=i/N,h=(i+1)/N,Q=(t,d)=>V(x+d,y+7.99+2.46*Math.sin(t*Math.PI),z+(t-.5)*5.8);
   const a=Q(l,-.26),b=Q(h,-.26),c=Q(h,.26),d=Q(l,.26);
   m.draw(a,b,c,d,tint(i,j+27));m.draw(a,a.clone().add(V(0,-.43,0)),b.clone().add(V(0,-.43,0)),b,tint(i,j+58));
  }
  for(const dx of [-.39,.39]){
   const U=Array.from({length:30},(_,i)=>{const t=i/29;return V(x+dx,y+8.11+2.41*Math.sin(t*Math.PI),z+(t-.5)*5.82);});
   zip(root,U,.067,alloy,49);
  }
  for(const side of [-1,1]){
   const v=z+side*1.91,P=part(root,new T.CylinderGeometry(.122,.182,.41,9),glow,V(x,y+6.46,v));
   part(root,new T.ConeGeometry(.23,.182,8),verdigris,V(x,y+6.71,v));
   zip(root,[V(x,y+6.67,v),V(x,y+8.0,v)],.017,alloy,2);
  }
 }
 rock.bake(true);m.bake(true);
 return 2;
}
function watchBay(root){
 const p=stock(root,windcloth,'Folded windbreak panels over the waterfall overlook');
 for(let j=0;j<3;j++){
  const x=thread.x-13+j*4.0,y=threadDeck(x,0)-threadSwayInitial(x);
  const z0=z-threadWidth(x)+.12;
  const P=(u,v)=>V(x+u*3.6,y+1.06+v*1.27-.27*Math.sin(u*3.14159),z0+.32*Math.sin(Math.PI*v)*Math.sin(Math.PI*u));
  for(let a=0;a<19;a++)for(let b=0;b<7;b++){
   const u=a/19,U=(a+1)/19,v=b/7,V0=(b+1)/7,k=tint(j*91+a,b,[C('#3e6d5c'),C('#507363'),C('#8b926b'),C('#446e69')]);
   p.draw(P(u,v),P(U,v),P(U,V0),P(u,V0),k);
  }
 }
 p.bake(true);
 return 3;
}
export function buildThreadbridge(){
 const root=new T.Group();root.name='Rainwood Threadbridge';
 const planks=walkingDeck(root),ropeJoints=ropework(root),portals=towers(root),clothPanels=watchBay(root);
 return {root,update(t){ts.value=t;},receipt:{planks,ropeJoints,portals,clothPanels,spanMetres:thread.span}};
}
