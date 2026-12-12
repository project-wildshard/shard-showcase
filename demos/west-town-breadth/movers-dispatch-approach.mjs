import * as T from 'three';
import {drafter,surf,prism} from './rebuilt-block.mjs';
const C=x=>new T.Color(x),L=T.MathUtils.lerp,S=T.MathUtils.smoothstep,V=(...p)=>new T.Vector3(...p);
const R=k=>{const p=Math.sin(k*83.71+.51)*23137.67;return p-Math.floor(p);};
const oak=C('#554e3c'), dry=C('#76674d'), stone=C('#948979'), sand=C('#a59b81'), slate=C('#52655c');

// Same loading footprint, four existing supports and no new obstruction
// in the center. The bay is read as an open-sided weigh shed, not a tarp.
export function drawMoversWeighShed({d,shed,clear,support}){
 const [lo,hi,zlo,zhi]=shed,xm=(lo+hi)*.5,zm=(zlo+zhi)*.5;
 const y=(x,z)=>{
  const a=Math.abs((x-xm)/((hi-lo)*.5)),b=Math.abs((z-zm)/((zhi-zlo)*.5));
  const h=Math.max(b,S(a,.69,1.01));
  return 2.88+.96*(1-h**.91)+.077*Math.cos((x-xm)*1.4)-.025*b;
 };
 let slates=0;const bounds=new T.Box3();
 const append=(m,g,c,k)=>{
  g.computeBoundingBox();bounds.union(g.boundingBox);
  if(bounds.min.x<lo-.015||bounds.max.x>hi+.015||bounds.min.z<zlo-.012||bounds.max.z>zhi+.012)throw Error('Renewed weigh shed leaves original parcel');
  d.add(m,g,c,null,.021,k);
 };
 const box=(m,w,h,k,x,y,z,c,n)=>append(m,new T.BoxGeometry(w,h,k).translate(x,y,z),c,n);
 const beam=(m,a,b,w,k,c,n)=>{
  const A=V(...a),B=V(...b),t=B.clone().sub(A);
  const g=new T.BoxGeometry(w,t.length(),k).applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),t.normalize())).translate(...A.lerp(B,.5).toArray());
  append(m,g,c,n);
 };
 for(const {at:[x,g,z]} of clear){
  const side=Math.sign(x-xm),front=Math.sign(z-zm),top=y(x,z)-.16;
  for(const [j,dy,r] of [[0,.095,.223],[1,.19,.201],[2,.25,.178]]){
   const block=new T.CylinderGeometry(r,r+.024,.103,8).rotateY(Math.PI/8).translate(x,g+dy,z);
   append('limestone',block,stone.clone().lerp(sand,.15+j*.22),x*7+j);
  }
  beam('oak',[x,g+.26,z],[x-side*.071,top,z-front*.062],.157,.201,oak,63+x);
  beam('oak',[x,g+1.98,z],[x-side*.71,top-.083,z],.115,.095,dry,32+x);
  beam('oak',[x,g+2.02,z],[x-side*.022,top-.062,z-front*.53],.094,.109,oak,22+x);
  box('iron',.18,.104,.22,x,g+.347,z,C('#5a5d51'),49+x);
 }
 for(const s of [-1,1]){
  const z=s>0?zhi-.35:zlo+.38;
  beam('oak',[lo+.30,y(lo+.30,z)-.17,z],[hi-.29,y(hi-.29,z)-.17,z],.134,.157,oak,14+s);
  for(let n=0;n<14;n++){
   const x=L(lo+.068,hi-.069,n/13);
   beam('oak',[x,y(x,zm)-.12,zm],[x,y(x,z)-.13,z],.076,.101,dry,22+n+s);
  }
 }
 // Narrow lengthwise boards, slates in staggered courses, and curved ends.
 for(const side of [-1,1]){
  const z1=side<0?zlo+.062:zhi-.062;
  for(let row=0;row<7;row++)for(let n=0;n<(row%2?23:24);n++){
   const w=row%2?23:24;
   const a=L(lo+.024,hi-.025,n/w)+.004,b=L(lo+.024,hi-.025,(n+1)/w)-.004;
   const z=L(zm,z1,row/7),zz=L(zm,z1,Math.min(1,(row+1.26)/7));
   const P=[[a,y(a,z)+.012,z],[b,y(b,z)+.012,z],[a,y(a,zz)+.025,zz],[b,y(b,zz)+.025,zz]];
   append('tile',surf(P.flat(),side>0?[0,2,1,1,2,3]:[0,1,2,1,3,2]),slate.clone().lerp(sand,.11+.25*R(n*661+row*19+side)).multiplyScalar(.85+.26*R(n*91+row*15+side)),n+row*89);
   slates++;
  }
  for(let j=0;j<17;j++){
   const x=L(lo+.05,hi-.05,j/17),b=L(lo+.05,hi-.05,(j+1)/17);
   beam('oak',[x,y(x,z1)-.04,z1],[b,y(b,z1)-.044,z1],.089,.092,oak,22+j);
  }
  for(let j=0;j<15;j++){
   const x=L(lo+.031,hi-.031,j/15),b=L(lo+.031,hi-.031,(j+1)/15);
   const P=[[x,y(x,zm)-.038,zm],[b,y(b,zm)-.038,zm],[x,y(x,z1)-.039,z1],[b,y(b,z1)-.039,z1]];
   append('oak',surf(P.flat(),side>0?[0,1,2,1,3,2]:[0,2,1,1,2,3]),oak.clone().multiplyScalar(.82+.21*R(j*155+side)),91+j);
  }
 }
 for(let j=0;j<16;j++){
  const a=L(lo+.06,hi-.06,j/16),b=L(lo+.06,hi-.06,(j+1)/16);
  beam('tile',[a,y(a,zm)+.043,zm],[b,y(b,zm)+.043,zm],.105,.138,slate,65+j);
 }
 for(const [j,wx] of [xm-1.95,xm-.91,xm+.12].entries()){
  const zz=zm-.62,gy=support(wx,zz);
  if(gy===null)throw Error('Movers counter missing native support');
  const shape=[[wx-.435,gy+.83],[wx+.419,gy+.83],[wx+.431,gy+.925],[wx+.374,gy+.959],[wx-.372,gy+.952],[wx-.435,gy+.924]];
  append('oak',prism(shape,zz-.341,zz+.332),dry,j*159);
  for(const s of [-1,1])beam('oak',[wx+s*.30,gy+.045,zz+s*.199],[wx+s*.254,gy+.87,zz+s*.176],.121,.116,oak,j*32+s);
 }
 return {frame:'tapered hipped slate weigh shed',slates,siteBounds:[bounds.min.toArray(),bounds.max.toArray()],unchangedFootings:clear.length};
}

const named=/R02_source_cross_lane_north_fragment|MOVERS_\|_gate-to-start_gravel_threshold|MOVERS_\|_eastward_entry_court|^source_ground_plane_and_added_circulation|paving|setts|carriage|aprons|threshold/i;
export function joinMoversDispatchRoad(scene){
 const donors=[],styles=new Map();
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
  if(!o.isMesh||!o.visible||Array.isArray(o.material)||!o.material?.isMeshStandardMaterial)return;
  const b=new T.Box3().setFromObject(o);
  if(b.min.y<-.23||b.max.y>.32||b.min.z>-43||b.max.z<-80||b.min.x>-83||b.max.x<-102||!named.test([o.name,o.parent?.name].join(' ')))return;
  const old=o.material;
  if(!styles.has(old)){
   const m=old.clone();
   m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/movers-dispatch-edges-v1';
   m.onBeforeCompile=(s,r)=>{
    old.onBeforeCompile.call(old,s,r);
    s.vertexShader='varying vec3 dispatchP;\n'+s.vertexShader.replace('#include <begin_vertex>',
     '#include <begin_vertex>\n dispatchP=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=`varying vec3 dispatchP;
     float dispatchHash(vec2 p){p=fract(p*vec2(.113,.1039));p+=dot(p,p.yx+31.27);return fract(p.x*p.y);}
     float dispatchNoise(vec2 p){vec2 i=floor(p),v=fract(p);v=v*v*(3.-2.*v);return mix(mix(dispatchHash(i),dispatchHash(i+vec2(1,0)),v.x),mix(dispatchHash(i+vec2(0,1)),dispatchHash(i+vec2(1)),v.x),v.y);}
    `+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     {
      vec3 g=dispatchP;
      float z=-g.z,c=-95.+9.7*smoothstep(73.,84.3,z);
      vec3 n=abs(normalize(cross(dFdx(g),dFdy(g))));
      float u=g.x-c, v=abs(u+.21*sin(g.z*.72)),w=dispatchNoise(vec2(u*.8,z*.43)),grain=dispatchNoise(g.xz*8.9);
      float span=smoothstep(42.5,48.6,z)*(1.-smoothstep(80.,86.3,z));
      float aperture=1.-smoothstep(4.05,5.82,v);
      float band=1.-smoothstep(.34,.59,abs(v-3.62-.21*(w-.5)));
      float water=1.-smoothstep(.071,.21,abs(v-3.91-.12*(w-.5)));
      float glazed=1.-smoothstep(.14,.50,abs(v-1.21-.22*(w-.5)));
      float fan=(1.-smoothstep(.69,1.35,abs(z-60.15+.054*u*u)))*aperture;
      float centre=1.-smoothstep(2.61,3.87,v);
      vec3 current=diffuseColor.rgb;
      vec3 tint=current*mix(vec3(.78,.83,.79),vec3(1.08,1.055,.985),.51*w+.49*grain);
      tint=mix(tint,current*vec3(1.17,1.12,1.027),.46*band+.24*fan);
      tint=mix(tint,tint*vec3(.57,.64,.59),.64*water);
      tint=mix(tint,tint*vec3(.73,.80,.76),.31*glazed*centre);
      float blend=span*aperture*smoothstep(.71,.95,n.y)*(1.-smoothstep(.196,.258,g.y));
      diffuseColor.rgb=mix(current,tint,blend*.95);
      roughnessFactor=max(.42,roughnessFactor-blend*(.17*water+.063*glazed));
     }`);
   };
   styles.set(old,m);
  }
  o.material=styles.get(old);donors.push(o.name);
 });
 if(donors.length<4)throw Error('Movers continuous road missing source surfaces');
 return {donors,variants:styles.size,finishOnly:true};
}

// Wing ledges adjoin the inland pier faces but sit outside the surveyed
// 8-metre cartway. They shorten the tall, uninterrupted masonry bases.
export function buildMoversDispatchFeet({scene,base,floorY}){
 const root=new T.Group(),d=drafter(),wing=[],lamps=[];
 root.name='Movers Gate, raked stone feet and dispatch lanterns';
 for(const side of [-1,1]){
  const native=base.getObjectByName(side<0?'Gate_pier002':'Gate_pier003');
  if(!native?.isMesh)throw Error('Missing Movers pier for dispatch toe');
  const b=new T.Box3().setFromObject(native,true);
  if(Math.abs(b.min.z+61)>.02||Math.abs(b.max.z+59)>.02)throw Error('Mover pier survey altered');
  const x=-95+side*5.80, throat=side<0?-100.2:-89.8;
  const n=side<0?17:14,near=side<0?-59.04:-59.03,far=side<0?-55.9:-56.42;
  const support=[];
  for(const z of [near+.02,(near+far)/2,far-.025])for(const a of [side*.21,side*.45]){
   const y=floorY(x+a,z);
   if(y===null||y<-.1||y>.58)throw Error('No loaded Movers foot support '+[x+a,z,y]);
   support.push([x+a,y,z]);
  }
  const ground=Math.min(...support.map(v=>v[1]))-.019;
  const edgeWidth=s=>.852-.27*S(s,.24,1)+.11*Math.sin(s*Math.PI);
  const shoulder=s=>side<0?.78-.54*S(s,.19,1):.99-.55*S(s,.04,1);
  const point=(s,u,h)=>[throat+side*(.04+u),ground+h,L(near,far,s)];
  for(let j=0;j<n;j++){
   const s=j/n,t=(j+1)/n,l=s+.006,r=t-.006;
   for(let row=0;row<4;row++){
    const z0=point(l,edgeWidth(l)*(1-row*.085),shoulder(l)*row/4),
      z1=point(r,edgeWidth(r)*(1-row*.085),shoulder(r)*row/4),
      z2=point(l,edgeWidth(l)*(1-(row+1)*.085),shoulder(l)*(row+1)/4-.013),
      z3=point(r,edgeWidth(r)*(1-(row+1)*.085),shoulder(r)*(row+1)/4-.017);
    const back=[point(l,.055,shoulder(l)*(row+1)/4-.015),point(r,.055,shoulder(r)*(row+1)/4-.015)];
    const col=stone.clone().lerp(sand,.18+.44*R(j*25+row*69+side)).multiplyScalar(.88+.25*R(j*113+row*131));
    const ixs=side<0?[0,1,2,1,3,2,2,3,4,3,5,4]:[0,2,1,1,2,3,2,4,3,3,4,5];
    d.add('limestone',surf([...z0,...z1,...z2,...z3,...back[0],...back[1]],ixs),col,null,.033,j*311+row);
   }
  }
  // Shift the visible shape inward above the old floor. The long
  // bracket and pendants all clear 4.56 metres across the opening.
  const z=side<0?-59.61:-59.39,tip=throat-side*(side<0?1.80:1.52),rear=throat+side*.043;
  const metal=C('#536158'),brass=C('#917245'),glass=C('#bc9657');
  for(const [y,u] of [[5.91,.22],[5.01,.17]]){
   d.box('iron',.14,u,.35,rear,y,z,metal);
   for(const dz of [-.115,.115])d.box('iron',.088,.056,.055,rear-side*.094,y,z+dz,brass);
  }
  d.bar('oak',[rear,5.88,z],[tip,5.81,z],.139,.171,oak);
  for(const off of [-.062,.062]){
   const points=[V(rear,5.045,z+off),V(L(rear,tip,.31),5.354,z+off),V(L(rear,tip,.58),5.643,z+off),V(tip,5.792,z+off)];
   d.add('iron',new T.TubeGeometry(new T.CatmullRomCurve3(points),16,.028,7,false),metal,null,.02,181+side);
  }
  d.bar('iron',[tip,5.822,z],[tip,5.33,z],.049,.049,metal);
  const ring=n=>new T.CylinderGeometry(Math.max(.06,n-.04),n,.111,8);
  d.add('iron',ring(.275).translate(tip,5.273,z),metal,null,.023,205+side);
  d.add('iron',new T.CylinderGeometry(.249,.184,.158,8).translate(tip,4.615,z),metal,null,.019,223+side);
  const pale=C('#bf995a'), amber=C('#a67743');
  for(let j=0;j<8;j++){
   const a=Math.PI/8+j*Math.PI/4,b=a+Math.PI/4;
   const A=(r,h,i)=>[tip+r*Math.cos(i),h,z+r*Math.sin(i)];
   const P=[A(.203,4.693,a),A(.203,4.693,b),A(.252,5.211,b),A(.252,5.211,a)];
   const color=glass.clone().lerp(j%2?pale:amber,.35+.40*R(j+side));
   d.add('limestone',surf(P.flat(),[0,2,1,0,3,2]),color,null,.016,j+130);
   d.bar('iron',A(.210,4.676,a),A(.260,5.229,a),.034,.039,metal);
   d.bar('iron',A(.245,4.977,a),A(.245,4.977,b),.028,.028,brass);
  }
  lamps.push({side,z,suspension:[tip,5.82,z],bottom:4.536,anchoredTo:native.name,visualOnly:true});
  wing.push({side,support,minimumFromRoadCentre:5.24,length:Math.abs(far-near),height:shoulder(0),nativeFenceAndFloorUnchanged:true});
 }
 const batches=d.attach(root);scene.add(root);
 return {wing,lamps,batches,originalOpeningUnchanged:true};
}
