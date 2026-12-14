import * as T from 'three';
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=h=>new T.Color(h),TAU=Math.PI*2;
const R=(i,j)=>{const g=Math.sin((i+.091)*73.147+(j+.319)*133.347)*42384.964;return g-Math.floor(g);};
const palette=[
 ['#243e32','#324c3c','#42614b','#62765a','#728468'],
 ['#354835','#475b3f','#5f6d47','#718053','#967f4e'],
 ['#314233','#424f36','#596447','#758158','#91996f'],
].map(a=>a.map(C));
const leafStep=[
 [-1,0],[-.42,-.58],[.25,-.71],[.73,-.41],[1,0],[.67,.44],[.16,.74],[-.55,.53]
];
function drawer(){
 const xyz=[],rgb=[],i=[];
 return {
  push(p,c){const k=xyz.length/3;xyz.push(...p.toArray());rgb.push(...c.toArray());return k;},
  tri(a,b,c){i.push(a,b,c);},
  pack(){const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(i);
   g.computeVertexNormals();g.computeBoundingSphere();return g;},
 };
}
function nextCrown(style,seed){
 const d=drawer(),pal=palette[style],needles=style===0?82:102;
 for(let i=0;i<needles;i++){
  const u=i+seed*171,y=1-2*(i+.58)/needles,phi=i*2.3999632+.54*R(u,3),grow=(.6+.40*R(u,11))*(.81+.16*Math.sin(phi*4.3+y*4.4));
  const rv=Math.sqrt(Math.max(0,1-y*y))*grow;
  const pos=v(Math.cos(phi)*rv,y*grow,Math.sin(phi)*rv);
  const axis=v(Math.cos(phi),-.22+.53*R(u,91),Math.sin(phi)).normalize(),width=v(-axis.z,(R(u,73)-.5)*.56,axis.x).normalize(),normal=axis.clone().cross(width).normalize();
  const length=.17+.20*R(u,21),span=length*(style===0?.18+.21*R(u,27):.45+.19*R(u,27));
  const tone=pal[Math.min(4,Math.floor(Math.max(0,4.7*(R(u,12)*.72+.29*(y+1)*.5))))].clone().multiplyScalar(.80+.33*R(u,55));
  const k=leafStep.map(([u,w])=>d.push(pos.clone().addScaledVector(axis,length*u).addScaledVector(width,span*w)
   .addScaledVector(normal,length*.19*u*u),tone));
  const current=d.push(pos.clone().addScaledVector(normal,-length*.14),tone.clone().multiplyScalar(1.10));
  for(let j=0;j<8;j++)d.tri(k[j],k[(j+1)%8],current);
 }
 return d.pack();
}
const cliffBand=[
 [-72,-55,16,29,19],[-57,-48,26,40,13],[-40,-26,35,44,17],
 [-24,-7,20,35,16],[-8,10,17,27,14],[4,17,31,42,19],
 [29,48,23,42,30],[46,62,17,29,18],[59,80,28,43,22]
];
const ridgeBands=[
 [128,165,-77,-60,15],[129,142,-54,-44,11],[148,165,-42,-26,12],
 [145,172,-27,-14,10],[155,174,-7,12,12],[156,179,33,59,18],[145,174,57,85,18]
];
function shareTrack(z,y){
 // Preserve the foreground runnels, cliff mouths, and stair rails; foliage
 // only owns damp ledge edges and open cap pockets.
 if(Math.abs(z+38.1)<8.4&&y>21&&y<36)return true;
 if(Math.abs(z-20.9)<8.7&&y>22&&y<40)return true;
 // Keep the entire existing travel and lower wall line visible.
 return y<12.8;
}
const mossFns=`
float srwH(vec2 p){vec3 q=fract(p.xyx*vec3(.11369,.1031,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float srwN(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(srwH(i),srwH(i+vec2(1.,0.)),a.x),mix(srwH(i+vec2(0.,1.)),srwH(i+vec2(1.)),a.x),a.y);}
`;
function rockFinish(shell,old){
 const m=old.clone();m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|rock-pocket-woodland-v1';
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const color=`
  vec3 q=-vViewPosition;
  vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,q),dot(viewMatrix[1].xyz,q),dot(viewMatrix[2].xyz,q));
  float wet1=srwN(vec2(w.z*.094+w.x*.051,w.y*.101)),wet2=srwN(vec2(w.z*.273,w.y*.427));
  float foot=smoothstep(6.0,15.,w.y),cap=smoothstep(33.,53.,w.y);
  float waterCut=max(exp(-abs(w.z+38.1)/7.8),exp(-abs(w.z-20.9)/8.5))*(1.-smoothstep(35.,48.,w.y));
  float mantle=smoothstep(.41,.79,.43*wet1+.23*wet2+cap*.16+waterCut*.27+foot*.071);
  float miner=srwN(vec2(w.z*.55+w.x*.30,w.y*.66));
  float layer=w.y*.65+w.z*.032+w.x*.117+.31*sin(w.z*.14)+.19*miner;
  float band=1.-smoothstep(.039,.115,abs(fract(layer)-.4));
  float gum=(.63+.24*wet1+.22*wet2)*(1.-.24*band*wet1);
  vec3 wetter=mix(vec3(.093,.131,.100),vec3(.188,.231,.148),.56*wet1+.34*miner);
  vec3 slate=mix(vec3(.220,.197,.157),vec3(.393,.359,.285),.67*wet1+.23*miner);
  vec3 stone=mix(diffuseColor.rgb,slate,.42*foot*(.38+.44*wet2))*gum;
  stone=mix(stone,wetter,(.57+.23*waterCut)*mantle);
  diffuseColor.rgb=mix(diffuseColor.rgb,stone,.42+.42*foot);
  roughnessFactor=mix(roughnessFactor,.89-.17*waterCut*mantle,.67);
  `;
  s.fragmentShader=mossFns+s.fragmentShader.replace('#include <normal_fragment_begin>','{'+color+'}\n#include <normal_fragment_begin>');
 };
 return m;
}
export function buildShardbreakRockPocketWoodland(scene,keepOut=null){
 const shell=scene.getObjectByName('Stratified rock and vegetated cap'),hamlet=scene.getObjectByName('Shardbreak’s ridge hamlet · four weather stations above the cistern');
 if(!shell?.isMesh||!hamlet?.isGroup||shell.geometry.attributes.position.count!==26264)throw Error('The signed ridge and existing hamlet seats are required');
 scene.updateMatrixWorld(true);
 const native=shell.geometry,original=shell.material,changed=rockFinish(shell,original);
 const group=new T.Group();group.name='Shardbreak · wooded streaks and weather-darkened rock';
 const sideRay=new T.Raycaster(v(52,0,0),v(1,0,0),0,138),downRay=new T.Raycaster(v(0,104,0),v(0,-1,0),0,102);
 const wood=[],spray=[[],[],[]],nests=[],cliffReport=[],ridgeReport=[];let keptClear=0;
 const house=[];
 for(const [x,z,w] of [[132.1,-33.5,6.7],[140.2,-20.5,8.3],[147.8,-12.1,5.9],[162.02,24.5,6.8]])house.push({x,z,w});
 const seatSafe=(x,z,plus=0)=>house.every(h=>Math.hypot(x-h.x,z-h.z)>h.w+plus);
 const out=v(-1,0,0);
 function put(q,k,style,h,width,lean){
  const root=q.clone().addScaledVector(lean,-.14),waist=q.clone().addScaledVector(lean,h*.31).add(v(.031,h*.318,.093*(R(k,81)-.4))),
   tip=waist.clone().addScaledVector(lean,h*.29).add(v(.10,h*.29,.15*(R(k,33)-.48)));
  const rad=.041+.025*h,land=h>.99;
  wood.push([root,waist,rad,k],[waist,tip,rad*.63,k+1]);
  for(let j=0;j<(land?9:6);j++){
   const r=j===0?.08:.53+.42*R(k,j+20),a=j*2.3999632+R(k,5)*TAU;
   const p=tip.clone().add(v(Math.cos(a)*width*r,(R(k,j+40)-.52)*h*.41+(j===0?h*.24:0),Math.sin(a)*width*r));
   if(land)wood.push([j%3===1?waist:tip,p,rad*.31,k+j]);
   const spread=width*(j===0?.73:.46+.38*R(k,j+63));
   spray[(style+(j===4?1:0))%3].push([p,spread*(.81+.26*R(k,j)),spread*(.57+.49*R(k,j+19)),spread,a,k]);
  }
 }
 for(const [b,[z0,z1,y0,y1,target]] of cliffBand.entries()){
  let count=0;
  for(let n=0;n<target*12&&count<target;n++){
   const k=b*801+n,z=T.MathUtils.lerp(z0,z1,R(k,1)),t=R(k,3),y=T.MathUtils.lerp(y0,y1,t)+1.47*Math.sin(z*.39+b*.9);
   if(shareTrack(z,y)||nests.some(p=>Math.hypot((p.y-y)*1.13,p.z-z)<1.32))continue;
   sideRay.ray.origin.set(52,y,z);
   const hit=sideRay.intersectObject(shell,false)[0];
   if(!hit?.face?.normal||hit.point.x<78||hit.point.x>141||!seatSafe(hit.point.x,z))continue;
   if(keepOut?.(hit.point.x,z,1.70)){keptClear++;continue;}
   const norm=hit.face.normal.clone().transformDirection(shell.matrixWorld);
   if(norm.x>0)norm.negate();
   // Conifers require a true shelf. Narrow roots stay vines on the steep slots.
   const allowed=norm.y>=.19,lean=allowed?v(-.38,.67,.12*(R(k,4)-.5)).normalize():out.clone().add(v(0,.19,.23*(R(k,5)-.5))).normalize();
   const h=allowed?.48+1.40*R(k,78)**1.25:.31+.53*R(k,17),w=.38+.47*R(k,22)+(allowed?.33:0);
   put(hit.point,k,b%3,h,w,lean);nests.push(hit.point);count++;
  }
  if(count<target*.65)throw Error('Not enough honest cliff leaf seats '+b+' '+count);
  cliffReport.push(count);
 }
 const crest=[];
 for(const [b,[x0,x1,z0,z1,target]] of ridgeBands.entries()){
  let count=0;
  for(let n=0;n<target*22&&count<target;n++){
   const k=8600+b*801+n,x=T.MathUtils.lerp(x0,x1,R(k,1)),z=T.MathUtils.lerp(z0,z1,R(k,16));
   if(!seatSafe(x,z,.75)||crest.some(p=>Math.hypot(p.x-x,p.z-z)<2.99))continue;
   if(keepOut?.(x,z,2.88)){keptClear++;continue;}
   downRay.ray.origin.set(x,104,z);
   const hit=downRay.intersectObject(shell,false)[0];
   if(!hit?.face?.normal||hit.point.y<35||hit.point.y>72.8||hit.face.normal.y<.51)continue;
   const d=downRay.ray.origin.clone();d.x+=.47;d.z-=.39;downRay.ray.origin.copy(d);
   const other=downRay.intersectObject(shell,false)[0]?.point.y;
   if(!Number.isFinite(other)||Math.abs(other-hit.point.y)>1.52)continue;
   const h=1.65+3.96*R(k,52)**1.56,w=.76+h*.28+.43*R(k,85),
    lean=v((R(k,65)-.51)*.38,.77,(R(k,19)-.52)*.38).normalize();
   put(hit.point,k,R(k,23)<.65?0:(b+1)%3,h,w,lean);
   crest.push(hit.point);count++;
  }
  if(count<target*.65)throw Error('Insufficient supported ridge trees '+b+' '+count);
  ridgeReport.push(count);
 }
 const t=new T.Object3D(),up=v(0,1,0),bark=new T.MeshStandardMaterial({color:'#726354',roughness:.94});
 const stems=new T.InstancedMesh(new T.CylinderGeometry(.41,1,1,7),bark,wood.length);stems.name='Branching altered-width cliff and crest stems';
 for(const [i,[a,b,w,k]] of wood.entries()){
  const e=b.clone().sub(a);
  t.position.copy(a).lerp(b,.5);t.quaternion.setFromUnitVectors(up,e.clone().normalize());t.scale.set(w,e.length(),w);t.updateMatrix();stems.setMatrixAt(i,t.matrix);
  stems.setColorAt(i,C('#b1a48a').lerp(C('#6b6255'),R(k,19)));
 }
 stems.computeBoundingSphere();stems.receiveShadow=true;group.add(stems);
 let trianglesFoliage=0;
 for(const [s,unpartitioned] of spray.entries()){
  const g=nextCrown(s,s+17),m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88});
  const sections=new Map();
  for(const item of unpartitioned){
   const z=item[0].z,x=item[0].x,k=Math.floor((z+80)/48)+':'+Math.floor((x-78)/51);
   if(!sections.has(k))sections.set(k,[]);sections.get(k).push(item);
  }
  for(const [key,set] of sections){
   const mesh=new T.InstancedMesh(g,m,set.length);mesh.name='Cut individual leaves and cedar sprays · sector '+s+'/'+key;
   for(const [i,[p,x,y,z,a,k]] of set.entries()){
    t.position.copy(p);t.rotation.set(.12*Math.sin(a),a,.31*(R(k,52)-.51));t.scale.set(x,y,z);t.updateMatrix();mesh.setMatrixAt(i,t.matrix);
   }
   trianglesFoliage+=g.index.count/3*set.length;
   mesh.computeBoundingSphere();mesh.receiveShadow=true;group.add(mesh);
  }
 }

 scene.add(group);
 const toggle=on=>{if(native!==shell.geometry)throw Error('The original cliff geometry was edited');shell.material=on?changed:original;group.visible=!!on;};
 toggle(true);
 return {root:group,toggle,receipt:{sceneryOnly:true,originalCliffAndCisternUnchanged:true,originalRoadUnchanged:true,plantedCliffPockets:nests.length,
  crestTrees:crest.length,avoidedSwitchbackSeats:keptClear,leafLobes:spray.reduce((n,x)=>n+x.length,0),frustumCullableLeafTriangles:trianglesFoliage,branches:wood.length,cliffBands:cliffReport,ridgeBands:ridgeReport,
  addedColliders:0,drawBatches:group.children.length}};
}
