import * as T from 'three';
import {coldwaterStep,coldwaterAt,frostglassLocal} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatFrostglassMarketWood} from './frostglass-market-surfaces.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=c=>new T.Color(c),Y=V(0,1,0);
const base=coldwaterStep(252);
const rng=(x,y)=>{const r=Math.sin(x*28.57+y*91.75)*27688.79;return r-Math.floor(r);};
// Signed distances use the same downhill route as the gate, not an
// unconnected asset grid. The shop doors and galleries face the player.
function site(arc,offset,w,d,h,bays,kind){
 const p=coldwaterStep(arc),a=coldwaterStep(arc-.4),b=coldwaterStep(arc+.4),t=V(b.x-a.x,0,b.z-a.z).normalize(),s=V(-t.z,0,t.x);
 const x=p.x-s.x*offset,z=p.z-s.z*offset;
 return {arc,w,d,h,bays,kind,t,s,x,z,y:groundAtWalk(x,z)+.16};
}
const row=[site(232,13.7,14.7,7.8,7.9,3,0),site(250,14.8,17.2,9.8,9.2,4,1),site(273,14.1,14.2,7.2,6.8,3,2)];
export function sailmakersNear(x,z){return Math.hypot(x-base.x,z-base.z)<1020;}
export function sailmakersClear(x,z){
 const u=frostglassLocal(x,z),k=coldwaterAt(u.s,u.v);if(!k||k.arc<212||k.arc>287||k.d<5)return true;
 return row.every(q=>{const a=x-q.x,b=z-q.z;return Math.abs(a*q.t.x+b*q.t.z)>q.w/2+.25||Math.abs(a*q.s.x+b*q.s.z)>q.d/2+.26;});
}
export function buildSailmakersRow(){
 const root=new T.Group();root.position.set(base.x,0,base.z);
 const P=[],A=[],LP=[],LA=[],Q=[],plants=[],obj=new T.Object3D(),empty=new T.Quaternion();
 const rock=C('#726e63'),bone=C('#cbb797'),umber=C('#382722'),iron=C('#4d4440'),red=C('#8b412f'),ochre=C('#b48b4a'),green=C('#516d61');
 const plaster=[C('#cbb797'),C('#dbc19c'),C('#b9a385')],roofColors=[C('#47716a'),C('#944e3a'),C('#a96d49')];
 function tri(a,b,c,color,live=false){const p=live?LP:P,t=live?LA:A;for(const v of [a,b,c]){p.push(...v.toArray());t.push(color.r,color.g,color.b);}}
 function quad(a,b,c,d,color,live=false){tri(a,b,c,color,live);tri(a,c,d,color,live);}
 function add(p,s,t,q=empty,k=0){Q.push({p,s,t,q,k});}
 function joint(a,b,n,d,t){const v=b.clone().sub(a);add(a.clone().lerp(b,.5),V(n,v.length(),d),t,new T.Quaternion().setFromUnitVectors(Y,v.normalize()));}
 let recesses=0,lanterns=0,awnings=0,windowLights=0,tiles=0;
 for(const q of row){
  const {w,d,h,bays,kind}=q,W=w*.5,D=d*.5,dx=w/bays,rise=2.55+.31*kind,center=V(q.x-base.x,q.y,q.z-base.z);
  const p=(x,y,z)=>center.clone().addScaledVector(q.t,x).addScaledVector(q.s,z).add(V(0,y,0));
  const orientation=new T.Quaternion().setFromAxisAngle(Y,Math.atan2(-q.t.z,q.t.x));
  const inset=(x,y,z,w,h,d,c,k=0)=>add(p(x,y,z),V(w,h,d),c,orientation,k);
  const stone=[rock,rock.clone().lerp(bone,.20),rock.clone().lerp(green,.32)];
  let floor=-.64;
  for(const x of [-W,W])for(const z of [-D,D]){const a=p(x,0,z);floor=Math.min(floor,groundAtWalk(a.x+base.x,a.z+base.z)-q.y);}
  inset(0,(floor-.17)/2,0,w+.32,-.17-floor+.10,d+.35,stone[0],1);
  for(const z of [-1,1])for(let r=0;r<3;r++){
   for(let i=0;i<bays*4;i++){const t=(i+.5)*w/(bays*4)-W;inset(t,r*.26-.24,z*(D+.13),w/(bays*4)-.06,.23,.26,stone[(i+r)%3],1);}
  }
  const beamColor=kind===1?red:umber,wall=plaster[kind];
  inset(0,h*.5,-D,w,h,.31,wall,1);
  for(const x of [-W,W]){
   inset(x,h*.5,0,.30,h,d,wall,1);
   inset(x,h*.54,D+.08,.22,h*.94,.23,beamColor);
   inset(x,h*.54,-D-.03,.22,h*.94,.23,beamColor);
   for(const y of [.68,h*.49,h-.33])inset(x,y,0,.36,.22,d+.25,beamColor);
  }
  inset(0,.38,D-.29,w,.66,.61,wall,1);
  inset(0,h*.47,D-.29,w,.50,.61,wall,1);
  inset(0,h-.38,D-.29,w,.76,.61,wall,1);
  for(let i=0;i<=bays;i++){
   const x=-W+i*dx;
   inset(x,h*.55,D-.20,.36,h*.91,.69,wall,1);
   inset(x,h*.55,D+.08,.22,h*.91,.20,beamColor);
  }
  for(const y of [.75,h*.49,h-.78])inset(0,y,D+.08,w,.20,.23,beamColor);
  const balcony=h*.495;
  inset(0,balcony,D+.62,w+.44,.205,1.28,umber);
  inset(0,balcony+1.05,D+1.16,w+.36,.12,.14,beamColor);
  for(let j=0;j<18;j++)inset(-W+(j+.5)*w/18,balcony+.56,D+1.16,.077,.99,.10,beamColor);
  for(let i=0;i<bays;i++){
   const x=-W+(i+.5)*dx,window=kind===1&&i===1?dx*.74:dx*.64;
   // The lights are at the back of a real timber reveal: no painted wall pretending to be an opening.
   const lower=balcony+.40,upper=h-.94,depth=D-.52;
   inset(x,(upper+lower)/2,depth-.025,dx-.39,upper-lower,.087,umber);
   const lit=kind===1||i%2===0;
   const tint=lit?C('#e8b779').clone().multiplyScalar(.66+.16*rng(i,kind)):C('#38585a');
   quad(p(x-window/2,lower,depth+.036),p(x+window/2,lower,depth+.036),p(x+window/2,upper,depth+.036),p(x-window/2,upper,depth+.036),tint,lit);
   if(lit)windowLights++;
   for(const j of [-2,-1,0,1,2])inset(x+j*window*.244,(upper+lower)/2,depth+.093,.044,upper-lower,.039,umber);
   inset(x,upper-.22,depth+.09,window,.062,.049,umber);
   for(const s of [-1,1]){
    inset(x+s*window*.53,(upper+lower)/2,D+.034,.094,upper-lower+.14,.102,beamColor);
    const xx=x+s*window*.64;
    for(let sl=0;sl<8;sl++)inset(xx,lower+.12+sl*(upper-lower-.23)/7,D+.061,.32,.083,.093,kind===1?umber:green);
   }
   inset(x,lower-.111,D+.16,window*1.20,.13,.34,beamColor);
   const half=dx*.42,zBack=D-1.83,doorTop=balcony-.67;
   inset(x,(doorTop+.62)/2,zBack,half*2,doorTop-.62,.13,umber);
   inset(x,.65,D-.88,half*2,.13,1.84,stone[0],1);
   for(const s of [-1,1])inset(x+s*half,(doorTop+.59)/2,D-.78,.13,doorTop-.59,1.62,umber);
   inset(x,doorTop,D-.75,half*2,.13,1.54,beamColor);
   const open=(i+kind)%3!==2;
   if(open){
    recesses++;
    inset(x+half*.16,1.38,D-.62,half*1.5,.93,.44,beamColor);
    inset(x+half*.16,1.90,D-.61,half*1.61,.14,.66,umber);
    for(let k=0;k<5;k++)inset(x-half*.48+k*.25,2.05+(k%2)*.07,D-.64,.18,.25+(k%2)*.14,.23,[bone,ochre,green,red,rock][k],1);
   }else{
    for(let k=0;k<8;k++)inset(x+(k-3.5)*half*.237,(doorTop+.67)/2,zBack+.21,half*.223,doorTop-.67,.12,kind?green:beamColor);
    inset(x,1.53,zBack+.31,half*1.94,.076,.11,umber);
   }
   if(i===0||kind===1||i===bays-1){
    const a=x-half*.84,z=D+.36,sy=balcony-.48;
    inset(a,sy+.09,z,.064,.55,.062,umber);
    for(const h of [sy-.23,sy-.93])inset(a,h,z,.44,.095,.35,umber);
    for(const s of [-1,1])inset(a+s*.17,sy-.58,z,.045,.69,.28,iron);
    const L=C('#ffc67f');
    quad(p(a-.165,sy-.9,z+.167),p(a+.165,sy-.9,z+.167),p(a+.165,sy-.25,z+.167),p(a-.165,sy-.25,z+.167),L,true);lanterns++;
   }
   if(open){
    const edge=(u,v)=>p(x+u*half,.40+doorTop-.67*v+.09*Math.sin(u*11)*v-.135*v*v,D+.32+1.14*v);
    const stripes=kind===1?[bone,red,bone,ochre]:[green,bone,green,ochre];
    for(let j=0;j<12;j++)for(let k=0;k<6;k++){
     const a=-1+j/6,b=k/6;
     quad(edge(a,b),edge(a+1/6,b),edge(a+1/6,b+1/6),edge(a,b+1/6),stripes[Math.floor(j/3.1)%4].clone().multiplyScalar(.91+.12*rng(i+j,k)));
    }
    for(const s of [-1,1])joint(p(x+s*half,doorTop+.4,D+.2),edge(s,1),.084,.073,umber);
    awnings++;
   }
  }
  for(const s of [-1,1]){
   const a=p(s*(W-.44),0,D+.39),potY=a.y+.28;
   const c=C('#845643');
   for(let i=0;i<9;i++){
    const m=i*Math.PI*2/9,n=(i+1)*Math.PI*2/9,v=t=>V(Math.cos(t),0,Math.sin(t));
    const foot=t=>a.clone().addScaledVector(v(t),.35),lip=t=>a.clone().addScaledVector(v(t),.51).add(V(0,.65,0));
    quad(foot(m),foot(n),lip(n),lip(m),c.clone().multiplyScalar(.83+.22*rng(i,kind)));
   }
   for(let j=0;j<37;j++){
    const branch=j*2.39996,len=.28+.39*rng(j,kind),spread=.13+.82*rng(j+81,kind),y=.48+(1-spread)*1.06;
    const b=V(a.x+spread*Math.cos(branch),potY+y,a.z+spread*Math.sin(branch));
    const l=b.clone().add(V(Math.cos(branch)*len, .18+.31*rng(j,3),Math.sin(branch)*len));
    const side=V(Math.sin(branch),.42,-Math.cos(branch)).multiplyScalar(.099+.042*rng(j,kind));
    const t=C('#344b3e').lerp(C('#9c9b58'),rng(j,27)*.77);
    tri(b,b.clone().lerp(l,.46).add(side),l,t);tri(b,l,b.clone().lerp(l,.46).sub(side),t.clone().multiplyScalar(.83));
   }
  }
  const roof=(u,v)=>{
   const x=Math.abs(u),z=Math.abs(v),hip=Math.max(0,x-(kind===1?.66:.77));
   return p((W+1.17)*u,h-.08+rise*(1-z**.74)*(1-1.62*hip)+.65*x**5*z**5,v*(D+1.27-.9*hip));
  };
  const m=Math.round(w*4),n=22;
  for(let i=0;i<m;i++)for(let j=0;j<n;j++){
   const a=-1+i*2/m,b=-1+j*2/n,du=2/m,dv=2/n;
   const tint=roofColors[kind].clone().multiplyScalar(.82+.33*rng(i,j)+.11*Math.sin(i*1.924));
   const r=roof(a+du,b+dv),s=roof(a,b+dv),f=roof(a,b),e=roof(a+du,b);
   quad(f,e,r,s,tint);tiles++;
   if(i%2===0){const p=f.clone().lerp(e,.23),q=e.clone().lerp(f,.23),u=q.clone().lerp(r,.57).add(V(0,.055,0)),v=p.clone().lerp(s,.57).add(V(0,.055,0));quad(p,q,u,v,tint.clone().multiplyScalar(.88));}
  }
  for(const s of [-1,0,1])for(let i=0;i<23;i++)joint(roof(-1+i*2/23,s),roof(-1+(i+1)*2/23,s),s?.13:.21,.19,beamColor);
 }
 function geo(p,c){const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();g.computeBoundingSphere();return g;}
 const g=geo(P,A),m=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide}),lg=geo(LP,LA),lm=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
 const skin=new T.Mesh(g,m);skin.castShadow=true;skin.receiveShadow=true;root.add(skin,new T.Mesh(lg,lm));
 const bg=new T.BoxGeometry(),bm=new T.MeshStandardMaterial({roughness:.84});coatFrostglassMarketWood(bm);
 bg.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(Float32Array.from(Q,a=>a.k),1));
 const bat=new T.InstancedMesh(bg,bm,Q.length);Q.forEach((a,i)=>{obj.position.copy(a.p);obj.scale.copy(a.s);obj.quaternion.copy(a.q);obj.updateMatrix();bat.setMatrixAt(i,obj.matrix);bat.setColorAt(i,a.t);});
 bat.castShadow=true;bat.receiveShadow=true;bat.computeBoundingSphere();root.add(bat);
 return {root,receipt:{shopfronts:row.length,recesses,awnings,lanterns,windowLights,tileFacets:tiles,draws:3},dispose(){bat.dispose();[g,m,lg,lm,bg,bm].forEach(q=>q.dispose());}};
}
