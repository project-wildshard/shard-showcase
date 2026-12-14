import * as T from 'three';
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x),L=T.MathUtils.lerp,rad=Math.PI;
const rnd=(i,j)=>{const f=Math.sin(i*77.338+j*139.717+11.73)*43911.18;return f-Math.floor(f);};
const seats=[
 {name:'Bell Loft',try:[[132.1,-33.5],[135.65,-34.8],[138.1,-35.9]],x:5.8,z:6.4,roof:3.3,wall:4.9,kind:0},
 {name:'Sluice Ledger House',try:[[137.5,-21.6],[140.2,-20.5],[147.3,-19.1]],x:6.4,z:10.7,roof:2.1,wall:3.45,kind:1},
 {name:'Gutter Hall',try:[[147.8,-12.1],[150.8,-10.6],[154.7,-10.9],[146.7,-9.7]],x:6.15,z:5.8,roof:2.35,wall:3.95,kind:0},
 {name:'South Watch Shelter',try:[[151.6,25.8],[156.35,26.2],[158.6,26.4],[162.02,24.5],[153.1,17.7]],x:6.1,z:6.15,roof:2.8,wall:4.14,kind:1},
];
const limestone=['#8c8875','#a6a28a','#aba189','#777c6a','#b4a88f','#8d8e78'].map(C);
const oak=['#514235','#684e3b','#786047','#80644e'].map(C);
const plaster=['#c1a888','#bda17f','#c6b194','#c0a88e','#ac8e70'].map(C);
const covering=[
 ['#56685b','#647568','#5c6e63','#7e8a73','#647369','#6a796f','#53645b'],
 ['#78604e','#896e59','#96735b','#8c6b57','#a27e63','#84634f','#956554']
].map(a=>a.map(C));
function layer(name){
 const p=[],c=[],f=[];
 return {
  v(q,t){const j=p.length/3;p.push(...q.toArray());c.push(...t.toArray());return j;},
  tri(a,b,c){f.push(a,b,c);},
  quad(a,b,c,d,t){const q=[a,b,c,d].map(o=>this.v(o,t));f.push(q[0],q[1],q[2],q[0],q[2],q[3]);},
  geometry(q,t){
   const a=q.attributes.position,start=p.length/3;
   for(let i=0;i<a.count;i++)this.v(v(a.getX(i),a.getY(i),a.getZ(i)),t.clone().multiplyScalar(.88+.18*rnd(i,57)));
   const i=q.index?.array??Array.from({length:a.count},(_,i)=>i);
   for(let j=0;j<i.length;j+=3)this.tri(start+i[j],start+i[j+1],start+i[j+2]);
   q.dispose();
  },
  output(roughness=.87,metalness=0){
   if(!p.length)throw Error('Empty ridge layer '+name);
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(f);
   g.computeVertexNormals();g.computeBoundingSphere();
   const material=new T.MeshStandardMaterial({vertexColors:true,roughness,metalness,side:T.DoubleSide});
   material.customProgramCacheKey=()=>'shardbreak-ridge-hamlet-micro-v1';
   material.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 rhP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrhP=position;');
    s.fragmentShader='varying vec3 rhP;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     vec3 ver=abs(normalize(cross(dFdx(rhP),dFdy(rhP))));vec2 q=ver.x>ver.z?rhP.zy:rhP.xy;
     if(ver.y>.6)q=rhP.xz;
     vec2 grain=q*vec2(12.66,15.34);float a=.5+.5*sin(grain.x+5.2*sin(grain.y*.20));float b=.5+.5*cos(grain.y+4.3*sin(grain.x*.36));
     float distanceToEye=length(cameraPosition-rhP);
     float fine=(1.-smoothstep(28.,102.,distanceToEye));
     diffuseColor.rgb *= .91+.12*a+.10*b*fine+.06*sin(rhP.y*.728+rhP.z*.351);
    `);
   };
   const o=new T.Mesh(g,material);o.name=name;o.receiveShadow=true;o.castShadow=true;return o;
  },
  tris(){return f.length/3;}
 };
}
const up=v(0,1,0);
function bars(out,a,b,w,q,tint){
 const d=b.clone().sub(a),l=d.length();if(l<.012)return;
 const m=new T.Matrix4().compose(a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(up,d.divideScalar(l)),v(w,l,q));
 out.geometry(new T.BoxGeometry(1,1,1).applyMatrix4(m),tint);
}
function rock(out,mid,w,h,d,i,t){
 const g=new T.BoxGeometry(w,h,d,1,1,1);
 const a=g.attributes.position;
 for(let j=0;j<a.count;j++){
  const x=a.getX(j),y=a.getY(j),z=a.getZ(j),
   rr=(x<0?1:0)+(y<0?2:0)+(z<0?4:0);
  a.setXYZ(j,x*(.94+.09*rnd(i,rr+31)),y*(.93+.10*rnd(i,rr+52)),z*(.91+.10*rnd(i,rr+33)));
 }
 out.geometry(g.translate(...mid.toArray()),t);
}
const tilt=(x,z,axis)=>axis===0?[x,z]:[-z,x];
function wallPoint(place,u,y,w){
 const [a,b]=tilt(u,w,place.flip);
 return v(place.x+a,place.y+y,place.z+b);
}
function shingle(out,at,u0,u1,v0,v1,j,tint){
 const path=(x,z,b)=>at(x,z,b);
 const g0=path(u0,v0,.012),g1=path(u0,v1,.012),g2=path(u1,v1,.040),g3=path(u1,v0,.040);
 const lift=.026+.038*rnd(j,21);
 out.quad(g0,g1,g2,g3,tint);
 out.quad(g3,g2,g2.clone().add(v(0,-lift,0)),g3.clone().add(v(0,-lift,0)),tint.clone().multiplyScalar(.70));
}
export function buildShardbreakRidgeKeeperHamlet(scene){
 const shell=scene.getObjectByName('Stratified rock and vegetated cap');
 const cistern=scene.getObjectByName('Shardbreak Cistern · galleries and waterkeepers’ ledges');
 if(!shell?.isMesh||!cistern?.isGroup||shell.geometry.attributes.position.count!==26264)throw Error('The original galleries and measured ridge are required');
 const original=shell.geometry;scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(v(0,112,0),v(0,-1,0),0,98);
 const sample=(x,z)=>{ray.ray.origin.set(x,112,z);return ray.intersectObject(shell,false)[0]?.point.y??null;};
 const root=new T.Group();root.name='Shardbreak’s ridge hamlet · four weather stations above the cistern';
 const floor=layer('Cliff-rooted courses and stair foundations'),wall=layer('Ridge limewash and visible timber lattice openings'),
  frame=layer('Curved exposed rafters, gallery braces and timber doors'),glass=layer('Dark shutters and warm interior glazing'),
  roof=layer('Overlapping tapered slates on deep curved eaves'),copper=layer('Weathered drainage plates, crest details and dark channels');
 let slateCount=0,masonry=0,lights=0,cornices=0,rillStone=0;
 const arranged=[];
 for(const [j,site] of seats.entries()){
  let a=null;
  const flip=j===0?1:0;
  for(const [x,z] of site.try){
   const points=[];
   for(let m=0;m<=8;m++)for(let n=0;n<=7;n++){
    const [i,k]=tilt((m/8-.5)*(site.x+.5),(n/7-.5)*(site.z+.5),flip);
    const y=sample(x+i,z+k);if(y!==null)points.push(y);
   }
   if(points.length!==72)continue;
   const high=Math.max(...points),low=Math.min(...points);
   if(high-low>7.3||low<32.3||high>76)continue;
   if(arranged.some(q=>Math.hypot(q.x-x,q.z-z)<9.1))continue;
   a={...site,x,z,y:high+.19,low,high,flip,terrainSeats:points.length};break;
  }
  if(!a)throw Error('Cannot seat this ridge roof on real topography: '+site.name);
  arranged.push(a);
  const g=a.y,P=(x,y,z)=>wallPoint(a,x,y,z),sx=site.x,sz=site.z;
  // Each upper deck sits on a separately sampled rough masonry footing.
  // Reasons for the shapes read from the road before any tiny details do.
  for(let u=0;u<10;u++)for(let w=0;w<12;w++){
   const border=u===0||u===9||w===0||w===11;if(!border)continue;
   const xx=(u/9-.5)*sx,zz=(w/11-.5)*sz,p=P(xx,0,zz),datum=sample(p.x,p.z);
   if(!Number.isFinite(datum))throw Error('Raised ridge edge has no stone bearing');
   const base=datum-.23,depth=Math.max(.42,g-base),layers=Math.ceil(depth/.43);
   for(let d=0;d<layers;d++){
    const h=depth/layers,piece=P(xx+(rnd(u,d)-.5)*.064,base-g+(d+.49)*h,zz+(rnd(w,d)-.5)*.052);
    const sdr=(w+u+d+j)%limestone.length;
    rock(floor,piece,sx/9+.030,h*.949,sz/11+.043,u+w*41+d*17,limestone[sdr]);masonry++;
   }
  }
  rock(floor,P(0,-.14,0),sx+.51,.34,sz+.64,j,limestone[(j+3)%6]);masonry++;
  const eaves=site.wall,Lbound=-sx*.5,Rbound=sx*.5,head=sz*.5;
  for(const end of [-1,1]){
   const X=end*sx*.5;
   for(let k=0;k<6;k++){
    const a0=-head+k*sz/6,a1=a0+sz/6,gap=k===1||k===3||k===4;
    if(j===2&&end===-1&&(k===2||k===3)){
     wall.quad(P(X,2.31,a0),P(X,2.31,a1),P(X,eaves,a1),P(X,eaves,a0),plaster[(j+k)%5]);
     const recess=X+.17;
     glass.quad(P(recess,.12,a0+.011),P(recess,.12,a1-.011),P(recess,2.34,a1-.011),P(recess,2.34,a0+.011),C('#4c4032'));
     if(k===2)bars(frame,P(X,.13,a0+.02),P(X,2.40,a0+.02),.14,.15,oak[2]);
     if(k===3)bars(frame,P(X,.13,a1-.02),P(X,2.40,a1-.02),.14,.15,oak[2]);
     bars(frame,P(X,2.32,a0),P(X,2.32,a1),.17,.16,oak[2]);
     continue;
    }
    if(gap){
     wall.quad(P(X,.16,a0),P(X,.16,a1),P(X,1.08,a1),P(X,1.08,a0),plaster[(k+j)%5]);
     wall.quad(P(X,eaves-1.22,a0),P(X,eaves-1.22,a1),P(X,eaves,a1),P(X,eaves,a0),plaster[(k+1+j)%5]);
     for(const [l,r] of [[a0,a0+.31],[a1-.31,a1]])wall.quad(P(X,1.08,l),P(X,1.08,r),P(X,eaves-1.22,r),P(X,eaves-1.22,l),plaster[(k+j+2)%5]);
     const back=X-end*.17;
     glass.quad(P(back,1.11,a0+.17),P(back,1.11,a1-.17),P(back,eaves-1.28,a1-.17),P(back,eaves-1.28,a0+.17),
      C(k%3===0?'#b78e59':'#435550'));lights++;
     for(const z of [a0+.31,(a0+a1)*.5,a1-.31])bars(frame,P(X,1.09,z),P(X,eaves-1.21,z),.075,.076,oak[(k+j)%4]);
     bars(frame,P(X-end*.03,1.06,a0+.21),P(X-end*.03,1.06,a1-.21),.124,.15,oak[(k+j+1)%4]);
    }else{
     wall.quad(P(X,.10,a0),P(X,.10,a1),P(X,eaves,a1),P(X,eaves,a0),plaster[(k+j)%5]);
    }
    bars(frame,P(X,.04,a0),P(X,eaves+.09,a0),.18,.19,oak[(k+j)%4]);
   }
   bars(frame,P(X,.98,-head),P(X,.98,head),.139,.16,oak[1]);
   bars(frame,P(X,eaves-.15,-head),P(X,eaves-.15,head),.236,.24,oak[2]);
  }
  for(const end of [-1,1]){
   const Z0=end*head;
   for(let i=0;i<7;i++){
    const x=L(Lbound,Rbound,i/7),xx=L(Lbound,Rbound,(i+1)/7);
    if(i!==3||(j===0&&end>0)){
     wall.quad(P(x,.13,Z0),P(xx,.13,Z0),P(xx,eaves,Z0),P(x,eaves,Z0),plaster[(j+i)%5]);
    }else{
     wall.quad(P(x,2.36,Z0),P(xx,2.36,Z0),P(xx,eaves,Z0),P(x,eaves,Z0),plaster[(j+i)%5]);
     glass.quad(P(x,.05,Z0-end*.16),P(xx,.05,Z0-end*.16),P(xx,2.39,Z0-end*.16),P(x,2.39,Z0-end*.16),C('#64503d'));
    }
    bars(frame,P(x,.09,Z0),P(x,eaves+.097,Z0),.123,.155,oak[(j+i)%4]);
   }
   bars(frame,P(Lbound,eaves-.04,Z0),P(Rbound,eaves-.04,Z0),.179,.196,oak[3]);
  }
  const halfX=sx*.5+.94,halfZ=sz*.5+1.04,high=site.roof;
  const at=(eta,t,b=0)=>{
   const H=eaves+high*(1-Math.abs(eta)**1.42)+.39*Math.abs(eta)**4.8*Math.abs(t)**3.8
    +.13*Math.cos(t*rad*.92)+b;
   return P(eta*halfX,H,t*halfZ);
  };
  for(const s of [-1,1])for(let u=0;u<8;u++)for(let k=0;k<23;k++){
   const a0=s*(u/8),a1=s*((u+1+.15*rnd(k,u+j))/8),b0=L(-1,1,(k+(u%2?.056:.37))/23),
    b1=L(-1,1,Math.min(1.01,(k+1+(u%2?.07:.39))/23));
   const t=covering[site.kind][(k+Math.floor(rnd(u,k)*11)+j)%7].clone().multiplyScalar(.82+.29*rnd(u,k+92));
   shingle(roof,at,a0,a1,b0,b1,u*71+k,t);slateCount++;
  }
  for(const s of [-1,1]){
   for(let k=0;k<22;k++){
    const t0=L(-1.025,1.025,k/22),t1=L(-1.025,1.025,(k+1)/22);
    bars(frame,at(s,t0,-.066),at(s,t1,-.066),.141,.16,oak[(j+k)%4]);
    if(k%3===0)bars(frame,at(s,k/11-1,-.09),P(s*sx*.50,eaves-.62,(k/11-1)*halfZ),.109,.113,oak[(k+j)%4]);
   }
   for(let k=0;k<11;k++){
    const a0=L(-1,1,k/11),a1=L(-1,1,(k+1)/11);
    bars(frame,at(a0,s,-.035),at(a1,s,-.035),.183,.17,oak[(k+j+1)%4]);cornices++;
   }
  }
  for(let k=0;k<16;k++){
   const t0=L(-1.04,1.04,k/16),t1=L(-1.04,1.04,(k+1)/16);
   bars(copper,at(0,t0,.074),at(0,t1,.073),.212,.171,C('#667567').lerp(C('#988a6d'),rnd(k,j)));
  }
  for(const s of [-1,1]){
   bars(copper,at(0,s,.10),P(0,eaves+high+.63,s*(halfZ+.25)),.104,.086,C('#8c7d5c'));
   for(const z0 of [-head*.67,head*.47]){
    const p0=P(s*(halfX-.14),eaves-.17,z0),p1=P(s*(sx*.5+.26),2.36,z0+.10);
    bars(copper,p0,p1,.094,.091,C('#798370'));
   }
  }
 }
 // Nearby cisterns keep their existing rock footholds; two crest-edge
 // parapets join the new houses to the same masonry grammar without
 // carving the original escarpment or blocking the original road.
 for(let k=1;k<arranged.length;k++){
  const A=arranged[k-1],B=arranged[k];
  if(k===3)continue; // leave the old rock saddle entirely open
  const a=v(A.x-3.9,0,A.z),b=v(B.x-3.9,0,B.z);
  for(let j=3;j<28;j++){
   const t=j/31,p=a.clone().lerp(b,t);p.x-=.66*Math.sin(t*rad);const y=sample(p.x,p.z);
   if(y===null||y<37||y>73)continue;
   // The top of the irregular outer stone rises just above the face seat.
   for(const z of [-.158,.149]){
    rock(floor,v(p.x,y+.18+rnd(j,k)*.32,p.z+z),.63+.30*rnd(k,j),.49,.39,j*k,limestone[(j+k)%6]);rillStone++;
   }
  }
 }
 if(shell.geometry!==original||masonry<300||slateCount!==1472)throw Error('Unverified ridge hamlet geometry');
 root.add(floor.output(.92),wall.output(.86),frame.output(.89),glass.output(.74),roof.output(.87,.20),copper.output(.81,.31));scene.add(root);
 return {root,toggle:on=>{root.visible=!!on;},receipt:{sceneryOnly:true,unchangedExistingRock:true,existingCisternUnchanged:true,
  buildings:arranged.map(a=>({name:a.name,center:[a.x,+a.y.toFixed(2),a.z],supportSamples:a.terrainSeats,sectionRise:+(a.high-a.low).toFixed(2)})),
  slateCount,masonry,exteriorWindowLightPanes:lights,cornices,retainingStones:rillStone,addedColliders:0,drawBatches:root.children.length,
  triangles:[floor,wall,frame,glass,roof,copper].reduce((n,a)=>n+a.tris(),0)}};
}
