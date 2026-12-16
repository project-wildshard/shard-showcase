import {makeHarborSmoke} from './frostglass-harbor-smoke.mjs';
import * as T from 'three';
import {coldwaterStep} from './frostglass-inlet-field.mjs';
import {groundAtWalk} from './world.mjs';
import {coatFrostglassMarketWood} from './frostglass-market-surfaces.mjs';
import {coatColdwaterAshlar} from './frostglass-harbor-stone.mjs';

const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Y=V(0,1,0),C=v=>new T.Color(v),o=coldwaterStep(385);
const palette=['#9a503a','#486e66','#7a5c44','#745949','#5d6659'].map(C);
const cloth=[C('#8e4533'),C('#57817a'),C('#b4ad84')],paper=C('#dac394'),wood=C('#78503d'),dark=C('#3c3933'),stone=C('#85877a'),lime=C('#bcb093');
const r=(a,b)=>{const c=Math.sin(a*42.93+b*77.13)*53753.017;return c-Math.floor(c);};
const sites=[
 [344,12.1,11.3,8.1,6.7,0],[359,-13.9,11.6,8.9,7.1,1],
 [369,13.7,13.5,8.8,8.0,2],[379,26.5,12.6,9.8,7.2,1],
 [387,-14.8,13.6,8.3,6.7,3],[398,12.2,14.4,8.0,7.8,4],
 [413,-13.9,12.0,8.4,8.7,0],[428,13.7,15.0,8.8,7.2,1]
];
function axes(d){
 const a=coldwaterStep(d),p=coldwaterStep(d-.4),n=coldwaterStep(d+.4),v=V(n.x-p.x,0,n.z-p.z).normalize(),q=V(v.z,0,-v.x);
 return {a,v,q};
}
function spot(d,w){
 const {a,q}=axes(d),x=a.x+q.x*w,z=a.z+q.z*w;return V(x-o.x,groundAtWalk(x,z),z-o.z);
}
const footprints=sites.map(([d,w,wide,deep,high,kind])=>{const {v,q}=axes(d);return {d,w,wide,deep,high,kind,v,q,p:spot(d,w)};});
export function lowerHarborNear(x,z){return Math.hypot(x-o.x,z-o.z)<1300;}
export function lowerHarborClear(x,z){
 const p=V(x-o.x,0,z-o.z);
 return footprints.every(({p:a,v,q,wide,deep})=>{const d=p.clone().sub(a);return Math.abs(d.dot(v))>wide*.52||Math.abs(d.dot(q))>deep*.52;});
}
export function lowerHarborEntry(){const a=coldwaterStep(319),b=coldwaterStep(338);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.075};}
export function buildLowerHarborBlock(clock={value:0}){
 const root=new T.Group(),P=[[],[]],Tints=[[],[]],inst=[],staticRoot=new T.Object3D(),lamps=[],flues=[];
 root.position.set(o.x,0,o.z);
 let lampX=Infinity,lampZ=Infinity,activeLights=0;
 let slateFlags=0,bays=0,liveWindows=0,panels=0,bayEnds=0,canopyLights=0,serviceGalleries=0,serviceOpenings=0;
 function f(a,b,c,t,layer=0){for(const v of [a,b,c]){P[layer].push(...v.toArray());Tints[layer].push(...t.toArray());}}
 function quad(a,b,c,d,t,i=0){f(a,b,c,t,i);f(a,c,d,t,i);}
 const box=(p,w,h,d,t,k=0,q=new T.Quaternion())=>inst.push({p,w,h,d,t,k,q});
 function beam(a,b,w,d,t,k=0){const delta=b.clone().sub(a);box(a.clone().lerp(b,.5),w,delta.length(),d,t,k,new T.Quaternion().setFromUnitVectors(Y,delta.normalize()));}
 for(let j=0;j<footprints.length;j++){
  const {p,v,q,wide,deep,high:h,w:offset,kind}=footprints[j],W=wide*.5,D=deep*.5;
  const s=offset>0?-1:1;
  const orient=new T.Quaternion().setFromAxisAngle(Y,Math.atan2(-v.z,v.x));
  const local=(x,y,z)=>p.clone().addScaledVector(v,x).addScaledVector(q,z*s).add(V(0,y,0));
  const put=(x,y,z,w,h,d,c,k=0)=>box(local(x,y,z),w,h,d,c,k,orient);
  const colors=palette[kind],paint=lime.clone().lerp(colors,.09+.16*r(kind,j));
  let lowest=-.71;
  for(const x of [-W,W])for(const z of [-D,D]){const a=local(x,0,z);lowest=Math.min(lowest,groundAtWalk(a.x+o.x,a.z+o.z)-a.y-.27);}
  put(0,(lowest+.35)/2,0,wide+.53,.35-lowest,deep+.57,stone,1);
  // The sea sees the backs of the workshops. Use deep shadowed courts,
  // loading shutters and braced service decks rather than blank shell walls.
  const rearLow=h*.39,rearHigh=h*.82;
  put(0,h*.14,-D,wide,h*.233,.36,stone,1);
  put(0,h*.945,-D,wide,h*.14,.36,paint,1);
  const columns=j%2===0?4:3,cell=wide/columns;
  for(let k=0;k<=columns;k++){
   const x=-W+k*cell;
   put(x,h*.59,-D,.32,h*.63,.37,wood);
   if(k<columns){
    const x1=x+cell*.50;
    put(x1,h*.58,-D+.48,cell-.29,h*.65,.15,dark);
    put(x1,h*.522,-D-.07,cell-.30,.29,.38,wood);
    for(const e of [-1,1]){
     const lower=h*.16+rearLow*.55;
     put(x1+e*cell*.23,lower,-D+.13,.14,rearLow*.70,.145,paint,1);
    }
   }
  }
  for(let k=0;k<columns;k++){
   const x=-W+(k+.5)*cell,ww=cell*.73,y=rearHigh-.46;
   const tint=(k+j)%3===0?colors:paint.clone().lerp(colors,.29);
   const z=-D+.153;
   quad(local(x-ww/2,y-1.17,z),local(x+ww/2,y-1.17,z),local(x+ww/2,y-.051,z),local(x-ww/2,y-.051,z),tint);
   for(let m=0;m<6;m++)put(x+(m-2.5)*ww*.166,y-.61,z-.108,.050,1.071,.105,wood);
   put(x,y-1.21,z-.142,ww+.14,.09,.245,stone,1);
   serviceOpenings++;
  }
  if(j!==3){
   const M=Math.min(W-.22,4.94),z=-D-1.07,y=h*.48,rr=y+.88;
   for(let k=0;k<8;k++){
    const t=-M+(k+.5)*(M/4);
    put(t,y,z,M/4-.038,.146,1.75,wood.clone().lerp(colors,.13+.24*r(j,k)));
   }
   put(0,y-.18,z+.77,M*2,.25,.252,wood);
   for(const k of [-1.0,-.55,-.08,.40,.90]){
    const x=k*M;
    beam(local(x,y-.08,z+.19),local(x,y-.87,z+1.38),.18,.185,wood);
    put(x,y+.51,z-.92,.112,.97,.136,wood);
   }
   put(0,rr,z-.92,M*2+.03,.123,.151,wood);
   put(0,y+.30,z-.92,M*2+.03,.087,.113,colors);
   const awning=(t,q)=>local(t*M,y+2.52-.46*q+.085*Math.sin(t*8+j)*q,q*(-1.32)-D-.24);
   for(let k=0;k<19;k++){
    const x=-1+k*2/19,z=-1+(k+1)*2/19;
    quad(awning(x,0),awning(z,0),awning(z,1),awning(x,1),
      colors.clone().lerp(cloth[(j+(k%5>2?1:0))%3],.38+.18*r(k,j)));
   }
   serviceGalleries++;
  }
  const h0=h*.45;
  for(const side of [-1,1]){
   put(side*(W-.11),h0*.26,0,.31,h0*.51,deep,stone,1);
   const upper=h*.57,stretch=deep*.46;
   for(const a of [-1,1]){
    put(side*(W-.135),upper,a*(D-.77),.33,h*.60,1.54,paint,1);
    put(side*(W+.008),h*.48,a*D,.22,h*.91,.30,wood);
   }
   put(side*(W-.13),h*.37,0,.36,h*.22,deep-.92,paint,1);
   put(side*(W-.13),h*.85,0,.36,h*.30,deep-.84,paint,1);
   put(side*(W-.24),h*.622,0,.12,h*.29,stretch*1.68,dark);
   // An angled projecting bay is six distinct faces, not a decal.
   const perimeter=[[-D*.83,0],[-D*.57,.46],[D*.57,.46],[D*.83,0]];
   for(let k=0;k<3;k++){
    const [u,x]=perimeter[k],[v,z]=perimeter[k+1];
    for(const [bottom,top,pigment] of [[h*.45,h*.54,paint],[h*.54,h*.72,dark],[h*.72,h*.76,wood]]){
     quad(local(side*(W+x),bottom,u),local(side*(W+z),bottom,v),local(side*(W+z),top,v),local(side*(W+x),top,u),pigment);
    }
    const panes=k===1?5:2;
    for(let q=0;q<panes;q++){
     const f=(q+.09)/panes,g=(q+.86)/panes,m=(q+1)/panes;
     const at=t=>u+(v-u)*t,dep=t=>W+.027+x+(z-x)*t;
     const tint=paper.clone().lerp(colors,.38+.31*r(q+j,k));
     quad(local(side*dep(f),h*.56,at(f)),local(side*dep(g),h*.56,at(g)),local(side*dep(g),h*.699,at(g)),local(side*dep(f),h*.699,at(f)),tint);
     beam(local(side*dep(m),h*.534,at(m)),local(side*dep(m),h*.73,at(m)),.12,.098,wood);
    }
    quad(local(side*(W+x+.62),h*.82,u),local(side*(W+z+.62),h*.82,v),local(side*(W+z+.75),h*.77,v),local(side*(W+x+.75),h*.77,u),colors);
   }
   for(let l=0;l<11;l++){
    const yy=h*.17+l*h*.025;
    put(side*(W+.021),yy,0,.082,.095,deep-.028,colors.clone().lerp(wood,.42+.16*r(l,j)));
   }
   for(const a of [-1,1]){
    put(side*(W+.15),h*.36,a*D*.78,.32,.15,.55,wood);
    beam(local(side*(W+.02),h*.345,a*D*.77),local(side*(W+.55),h*.42,a*D*.77),.13,.15,wood);
   }
   bayEnds++;
  }
  put(0,(h+h0)/2,D-.12,wide,h-h0,.30,paint,1);
  put(0,h0+.13,D+.04,wide+.30,.23,.22,wood);
  for(const x of [-W/3,W/3])put(x,h0*.58,D+.08,.25,h0,.26,wood);
  const n=j%3===0?3:4;
  for(let i=0;i<n;i++){
   const x=-W+wide*(i+.5)/n,y=h*.69,half=wide/(n*3.0),shut=(i+j)%4===0;
   put(x,y,D+.075,half*2,.99,.18,dark);
   if(shut){
    for(let k=0;k<6;k++)put(x-half+.08+k*half*.34,y,D+.20,.108,.94,.075,colors);
   }else{
    const t=i%2===j%2?paper.clone().multiplyScalar(.59):paper.clone().lerp(C('#666e66'),.67).multiplyScalar(.76);
    quad(local(x-half+.04,y-.449,D+.179),local(x+half-.04,y-.449,D+.179),local(x+half-.04,y+.449,D+.179),local(x-half+.04,y+.449,D+.179),t,1);liveWindows++;
    for(let k=0;k<=4;k++)put(x-half+k*half*.50,y,D+.225,.047,.96,.071,wood);
   }
   put(x,y-.51,D+.265,half*2.23,.079,.27,wood);
  }
  for(let i=0;i<3;i++){
   const x=(i-1)*wide/3,half=wide*.134;
   put(x,h0*.55,D-.89,half*2,h0*.77,.16,dark);
   put(x,h0*.18,D-.39,half*1.96,.54,.90,i%2===0?wood:colors);
   if(i===1||j%4===0){
    put(x,h0*.59,D+.02,half*1.94,h0*.69,.14,colors);
    for(let b=0;b<6;b++)put(x+(b-2.5)*half*.29,h0*.59,D+.12,.055,h0*.66,.077,dark);
   }else{bays++;
    for(let k=0;k<5;k++){
     const at=local(x-half*.83+k*half*.35,h0*.18+.38,D-.31),t=cloth[(k+j)%3],s=.12+.14*r(k,j);
     for(let b=0;b<8;b++){
      const a=b*Math.PI/4,c=(b+1)*Math.PI/4,z=.30+.16*r(k,j+41);
      quad(at.clone().add(V(.78*s*Math.cos(a),0,.78*s*Math.sin(a))),at.clone().add(V(.78*s*Math.cos(c),0,.78*s*Math.sin(c))),at.clone().add(V(s*Math.cos(c),z,s*Math.sin(c))),at.clone().add(V(s*Math.cos(a),z,s*Math.sin(a))),t);
     }
    }
   }
  }
  for(const sh of [-1,1]){
   const x=sh*W*.55;
   lamps.push(local(x,h0-.58,D-.49));canopyLights++;
   put(x,h0-.34,D-.46,.29,.40,.30,wood);put(x,h0-.459,D-.32,.18,.225,.054,paper);
   beam(local(x,h0-.23,D-.46),local(x,h0+.11,D-.46),.062,.052,dark);
  }
  const flap=(a,b)=>local(a*W*.88,h0+.01-b*.72+.10*Math.cos(a*13+j)*b**1.8,D+.22+b*(j%3===0?1.56:1.16));
  for(let i=0;i<16;i++)for(let j0=0;j0<8;j0++){
   const a=-1+i*.125,b=j0/8;
   quad(flap(a,b),flap(a+.125,b),flap(a+.125,b+.125),flap(a,b+.125),cloth[(Math.floor(i/3)+j)%3]);
  }
  const ridge=(a,b)=>{
   const e=Math.abs(a),k=Math.abs(b),knee=kind%3===2?.50:.71,hip=Math.max(0,e-knee)*(kind%3===2?1.37:1.1);
   return local((W+1.14)*a,h-.21+(1-k**.84)*(1-hip)*(2.0+.69*r(kind,j))+.54*e**5*k**4,
    (D+1.09)*b*(1-.086*e**3)+.30*Math.sin(a*Math.PI)*k);
  };
  for(let i=0;i<32;i++)for(let j0=0;j0<17;j0++){
   const a=-1+i/16,b=-1+j0*2/17,t=colors.clone().multiplyScalar(.85+.23*r(i,j0+j*17));
   quad(ridge(a,b),ridge(a+1/16,b),ridge(a+1/16,b+2/17),ridge(a,b+2/17),t);panels++;
  }
  for(const b of [-1,0,1])for(let j0=0;j0<18;j0++){
   const a=-1+j0/9;beam(ridge(a,b),ridge(a+1/9,b),.116,.18,b===0?dark:colors);
  }
  // Several real timber workshops have smoke pots. Attach the flues
  // through the roof planes so the plume starts above functional masonry.
  if(j===0||j===2||j===4||j===5||j===6){
   const dx=j%2===0?-W*.36:W*.29,z=D*(j%3===1?.17:-.20),top=h+3.52+.14*(j%3);
   const base=roofAtFloor(dx/W,z/D);
   function roofAtFloor(a,b){return ridge(a,b).y-p.y-.40;}
   const tint=stone.clone().lerp(colors,.19);
   put(dx,(top+base)*.50,z,.66,top-base,.63,tint,1);
   put(dx,top-.14,z,.84,.14,.78,pavingCap(),1);
   put(dx,top+.02,z,.54,.09,.49,dark,0);
   flues.push(local(dx,top+.09,z));
   function pavingCap(){return lime.clone().lerp(colors,.34);}
  }
  // Slight proud drainage ribs cast real profiles across the eave.
  for(let k=0;k<Math.floor(wide*1.28);k++){
   const a=-.97+1.94*k/Math.floor(wide*1.28);
   for(const q0 of [-1,1])for(let t=0;t<6;t++){
    const u=t/6,w=(t+1)/6;
    beam(ridge(a,u*q0).add(V(0,.031,0)),ridge(a,w*q0).add(V(0,.031,0)),.095,.086,colors.clone().multiplyScalar(.87+.14*r(k,t)));
   }
  }
 }
 // Weathered amphibolite and slate setts have a clipped perimeter,
 // tapered cheeks and uneven crown. Only the dressed surfaces change:
 // the playable ground heights and building-collision domains stay intact.
 let chippedSetts=0,drainSetts=0,vergeSetts=0;
 const paving=['#777f79','#81817b','#929080','#79746a','#858e87','#8c8e83','#707974'].map(C);
 const dampStone=C('#526955'),edgeStone=C('#4e514b');
 function sett(start,end,offset,width,y,tone,k,j){
  const dw=width,dl=end-start;
  const clip=(n)=>.084+.143*r(k+n,j+12);
  const E=[[clip(1),0],[1-clip(2),0],[1,clip(3)*.87],[1,1-clip(4)*.96],
   [1-clip(5),1],[clip(6),1],[0,1-clip(7)*.90],[0,clip(8)*.91]];
  const top=E.map(([a,b],i)=>spot(start+dl*(.026+.947*a),offset+dw*(b-.5)*1.88).add(V(0,y+.010*r(i+k,j),0)));
  const toe=E.map(([a,b])=>spot(start+dl*a,offset+dw*(b-.5)*2).add(V(0,Math.max(.009,y-.040),0)));
  const crown=spot((start+end)*.50,offset).add(V(0,y+.018+.010*r(j,k),0));
  for(let i=0;i<E.length;i++){
   const t=(i+1)%E.length,shade=tone.clone().multiplyScalar(.93+.13*r(i+9,k+j));
   f(crown,top[i],top[t],shade);
   quad(top[i],toe[i],toe[t],top[t],shade.clone().lerp(edgeStone,.31));
  }
  chippedSetts++;
 }
 for(let k=0;k<7;k++)for(let d=318+(k%3)*.28,j=0;d<447;j++){
  const a=d,b=Math.min(d+.54+.69*r(j,k),447),w=(k-3)*.752+.035*Math.sin(j*.29+k*.82),hw=.340+.021*r(j+4,k);
  const light=.87+.24*r(j+k,k),patch=.50+.50*Math.sin(.099*d+.29*Math.sin(w*3.1));
  const p=paving[(k*5+j*3)%paving.length].clone().lerp(lime,.08+.23*r(j,18)).multiplyScalar(light);
  p.lerp(dampStone,(1-patch)*(.09+.11*Math.abs(w)));
  if(b-a>.09){sett(a+.011,b-.010,w,hw,.059+.019*r(j,k),p,k,j);slateFlags++;}
  d=b;
 }
 for(const side of [-1,1])for(let a=334,i=0;a<444;a+=.79,i++){
  const p=(s,w)=>spot(s,w).add(V(0,.028,0)),w=side*(2.88+.077*Math.sin(i*.22));
  const stain=edgeStone.clone().lerp(dampStone,.41+.23*r(i,41));
  quad(p(a+.006,w-.104),p(a+.773,w-.104),p(a+.776,w+.108),p(a+.004,w+.105),stain);
  for(const s of [-1,1])sett(a+.017,a+.766,w+s*.173,.065,.063,paving[(i+s+7)%7],i,s+5);
  drainSetts+=2;
 }
 for(const side of [-1,1])for(let a=335,i=0;a<442;a+=1.11,i++){
  const center=3.8+.29*Math.sin(i*.062);
  for(let k=0;k<3;k++){
   const c=side*(center+k*.73),hw=.34+.046*r(k,i),d=a+.032;
   if(k===2&&i%7<2)continue;
   const pigment=paving[(i+k)%7].clone().lerp(lime,.10+.22*r(k+7,i)).multiplyScalar(.84+.26*r(i,k));
   sett(d,a+1.055,c,hw,.066+.016*k,pigment,k+i,side);vergeSetts++;
  }
 }
 const m=[
  coatColdwaterAshlar(new T.MeshStandardMaterial({vertexColors:true,roughness:.89,side:T.DoubleSide}),{weight:.50}),
  new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
  new T.MeshStandardMaterial({roughness:.78})
 ];
 coatFrostglassMarketWood(m[2]);
 const geos=[];
 for(const i of [0,1]){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P[i],3)).setAttribute('color',new T.Float32BufferAttribute(Tints[i],3));g.computeVertexNormals();g.computeBoundingSphere();
  const node=new T.Mesh(g,m[i]);node.castShadow=i===0;node.receiveShadow=i===0;root.add(node);geos.push(g);
 }
 const bg=new T.BoxGeometry();bg.setAttribute('aMarketSurface',new T.InstancedBufferAttribute(Float32Array.from(inst,a=>a.k),1));geos.push(bg);
 const boxBatch=new T.InstancedMesh(bg,m[2],inst.length);
 inst.forEach((a,i)=>{staticRoot.position.copy(a.p);staticRoot.scale.set(a.w,a.h,a.d);staticRoot.quaternion.copy(a.q);staticRoot.updateMatrix();boxBatch.setMatrixAt(i,staticRoot.matrix);boxBatch.setColorAt(i,a.t);});
 boxBatch.castShadow=true;boxBatch.receiveShadow=true;boxBatch.computeBoundingSphere();root.add(boxBatch);
 const pool=new T.Group();
 const bulbs=Array.from({length:4},()=>{
  const light=new T.PointLight('#ffc089',0,5.9,2);pool.add(light);return light;
 });
 root.add(pool);pool.visible=false;
 const smoke=makeHarborSmoke(flues,clock);root.add(smoke.mesh);
 return {root,receipt:{houses:sites.length,workingBays:bays,loftWindows:liveWindows,roofPanels:panels,slateFlags,bayEnds,canopyLights,vergeSetts,chippedSetts,drainSetts,roofFlues:smoke.count,smokeDraws:1,serviceGalleries,serviceOpenings,draws:3},setLights(x,z){
  if(Math.hypot(lampX-x,lampZ-z)<2.2)return activeLights;
  lampX=x;lampZ=z;
  const d=lamps.map(v=>Math.hypot(v.x+o.x-x,v.z+o.z-z));
  const order=d.map((_,i)=>i).sort((a,b)=>d[a]-d[b]);
  pool.visible=d[order[0]]<62;
  activeLights=0;
  bulbs.forEach((v,i)=>{
   const id=order[i],dist=d[id],attenuation=1-T.MathUtils.smoothstep(dist,13,19);
   v.position.copy(lamps[id]);v.intensity=9.4*attenuation;
   if(attenuation>0)activeLights++;
  });
  return activeLights;
 },dispose(){smoke.dispose();boxBatch.dispose();[...geos,...m].forEach(a=>a.dispose());}};
}
