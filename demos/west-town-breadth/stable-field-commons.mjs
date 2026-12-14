import * as T from 'three';
const V=(...p)=>new T.Vector3(...p),C=x=>new T.Color(x),TAU=2*Math.PI;
const R=(a,b)=>{const k=Math.sin(a*76.841+b*23.871+1.84)*31835.582;return k-Math.floor(k);};
const white=C('#aea28a'),deep=C('#746b59'),oak=C('#675341'),dark=C('#514839');
const greens=['#5c7962','#60745e','#789080','#779184','#686b59'].map(C);
const W=[[-46.55,-70.20],[-47.55,-73.36],[-47.63,-66.34],[-49.62,-69.50]];
const E=[[-25.18,-73.89],[-24.58,-67.98],[-22.24,-73.29],[-25.02,-76.45]];
function meshes(){
 const data=[];
 return {
  add(g,col){
   const v=g.attributes.position,a=new Float32Array(v.count*3);
   for(let j=0;j<v.count;j++)a.set(col.toArray(),j*3);
   g.setAttribute('color',new T.Float32BufferAttribute(a,3));
   if(g.index)g=g.toNonIndexed();
   g.deleteAttribute('uv');data.push(g);
  },
  data
 };
}
const box=new T.BoxGeometry(1,1,1),up=V(0,1,0);
function b(m,c,x,y,z,w,h,d){m.add(box.clone().scale(w,h,d).translate(x,y,z),c);}
function pole(m,c,a,d,w,t){
 const v=d.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(up,v.clone().normalize());
 m.add(box.clone().applyMatrix4(new T.Matrix4().compose(a.clone().lerp(d,.5),q,V(w,v.length(),t))),c);
}
function quilt(m,c,a,b,d,e){
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([a,b,d,e].flatMap(v=>v.toArray()),3)).setIndex([0,2,1,0,3,2]);
 g.computeVertexNormals();m.add(g,c);
}
export async function buildStableFieldCommons(scene,base,floorY){
 const {mergeGeometries}=await import('three/addons/utils/BufferGeometryUtils.js');
 const nativeFence=[];
 base.traverse(o=>{if(o.isMesh&&/Paddock.central.route|Stable.to.paddock.approach|fence|training|course|station/i.test(o.name)){
   const bb=new T.Box3().setFromObject(o,true);
   if(bb.max.z>-82&&bb.min.z< -63&&bb.max.x> -56&&bb.min.x< -15)nativeFence.push([o,bb]);
 }});
 if(nativeFence.length<2)throw Error('Missing original paddock border and course references');
 const scenery=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||!/roof|wall|shed|foliage|stone|planter|rail|fence/i.test(o.name+' '+o.parent?.name))return;
  const bb=new T.Box3().setFromObject(o,true);
  if(bb.max.z<-61&&bb.min.z>-83&&bb.min.x< -13&&bb.max.x> -54&&bb.max.y>.41&&bb.min.y<2.8)scenery.push([o,bb]);
 });
 const checks=new Map(),ray=new T.Raycaster(),down=V(0,-1,0);
 function layout(options,area,side){
  for(const [x,z] of options){
   const good=[],h=[];
   for(const i of [-1,-.7,-.3,0,.3,.7,1])for(const j of [-1,-.55,0,.55,1]){
    const px=x+i*area[0]*.5,pz=z+j*area[1]*.5,y=floorY(px,pz);
    if(y===null||y<-.13||y>.12||Math.abs(px+36.70)<7.6)continue;
    const overlaps=[...nativeFence,...scenery].filter(([,bb])=>px>bb.min.x-.03&&px<bb.max.x+.03&&pz>bb.min.z-.03&&pz<bb.max.z+.03).map(([o])=>o);
    ray.set(V(px,3.2,pz),down);ray.far=3.52;
    if(ray.intersectObjects(overlaps,false).some(t=>t.point.y>y+.13))continue;
    h.push(y);good.push([px,+y.toFixed(3),pz]);
   }
   if(good.length===35&&Math.max(...h)-Math.min(...h)<=.121){
    checks.set(side,good);return [x,h.reduce((a,b)=>a+b,0)/h.length,z];
   }
  }
  throw Error('No original stable field footing for '+side);
 }
 const [wx,wy,wz]=layout(W,[4.10,4.37],'watering yard');
 const [ex,ey,ez]=layout(E,[4.12,4.88],'drying and forage yard');
 const stone=meshes(),timber=meshes(),copper=meshes(),water=meshes();
 const top=wy+.63;let ashlar=0,roofPanels=0;
 // Round-ended communal horse trough in a fitted tufa set, not a second
 // fountain. The front edge is open to the animal parking apron.
 const tube=(u,v,y)=>V(wx+u,y,wz+v);
 for(let j=0;j<4;j++)for(const s of [-1,1]){
  const y=wy+j*.154;for(let i=0;i<14;i++){
   const a=(i/14-.5)*Math.PI,aa=((i+.965)/14-.5)*Math.PI;
   const p=(u,r,h)=>tube(s*(1.11+r*Math.cos(u)),r*Math.sin(u),h);
   for(const [r,h] of [[.79,y+.137],[.77,y+.105]]){
    quilt(stone,white.clone().lerp(deep,.41*R(j,i+s)).multiplyScalar(.84+.23*R(i,j)),p(a,r,y+.015),p(aa,r,y+.015),p(aa,r,h),p(a,r,h));
    ashlar++;
   }
  }
  for(let j2=0;j2<2;j2++)for(let i=0;i<7;i++){
   const x=(i-3)*.32+.008*(j%2),dy=j2===0?-.008:.019;
   b(stone,white.clone().lerp(deep,.25+.36*R(i+j,j2)),wx+x,y+.075,wz+s*(.79+dy),.312,.149,.121);
   ashlar++;
  }
 }
 const inner=.677;
 for(const sign of [-1,1]){
  const at=(r,a,y)=>tube(sign*(1.11+r*Math.cos(a)),r*Math.sin(a),y);
  for(let j=0;j<32;j++){
   const a=(j/32-.5)*Math.PI,b=((j+1)/32-.5)*Math.PI;
   const color=white.clone().multiplyScalar(.89+.25*R(j,sign));
   quilt(stone,color,at(.83,a,top),at(.83,b,top),at(inner,b,top+.006),at(inner,a,top+.006));
   quilt(stone,deep.clone().lerp(white,.29),at(inner,a,top+.005),at(inner,b,top+.005),at(inner,b,top-.22),at(inner,a,top-.22));
   const c=tube(sign*1.11,top-.037,0);
   quilt(water,C('#53756d'),at(inner-.006,a,top-.037),at(inner-.006,b,top-.037),c,c);
  }
  b(stone,white,wx,top-.013,wz+(.83+inner)/2*sign,2.22,.076,.153);
 }
 quilt(water,C('#53756d'),tube(-1.111,-inner+.006,top-.037),tube(1.111,-inner+.006,top-.037),tube(1.111,inner-.006,top-.037),tube(-1.111,inner-.006,top-.037));
 for(const s of [-1,1])for(const [i,x] of [-1.43,-.46,.46,1.43].entries()){
  const z=.94*s;
  b(stone,deep.clone().lerp(white,.4),wx+x,wy+.054,wz+z,.33,.123,.286);
  b(stone,white.clone().multiplyScalar(.75+.20*R(i,s)),wx+x,wy+.112,wz+z,.316,.045,.266);
 }
 // Across the hoof-track sits a fine-bay shed, openly pitched. Its west
 // opening points back to town; roof drains toward a small forage area.
 const local=(x,y,z)=>V(ex+x,ey+y,ez+z);
 const roof=(u,v)=>2.80+.88*Math.pow(1-Math.abs(u),.80)-.08*v*v+.041*Math.sin(v*3.3);
 for(const s of [-1,1])for(const j of [-1,0,1]){
  const z=j*1.80,x=s*1.41;
  b(stone,white.clone().lerp(deep,.27),ex+x,ey+.11,ez+z,.38,.233,.40);
  pole(timber,oak,local(x,.18,z),local(x,.0+roof(s*.93,j)-.08,z),.197,.219);
  pole(timber,dark,local(x,2.01,z),local(x*.63,roof(s*.63,j)-.113,z),.103,.105);
  if(j===0)for(const v of [-1,1])pole(timber,dark,local(x,2.19,z),local(x,2.75,z+v*.67),.089,.121);
 }
 for(const s of [-1,1])pole(timber,oak,local(s*1.39,2.72,-2.05),local(s*1.39,2.72,2.06),.127,.176);
 for(let i=0;i<25;i++)for(let j=0;j<15;j++){
  const u=-1+2*i/25,U=-1+2*(i+1)/25,v=-1+2*j/15,VV=-1+2*(j+1)/15;
  const a=(x,z)=>local(x*1.76,roof(x,z),z*2.13);
  const tone=.26+.17*Math.sin(i*.71+j*.32)+.27*R(i,j);
  quilt(copper,greens[0].clone().lerp(greens[3],tone).multiplyScalar(.89+.19*R(i,j+16)),
    a(u,v),a(U,v),a(U,VV),a(u,VV));roofPanels++;
 }
 // The hand-folds sit atop a continuous skin; daylight never punches
 // through a course on the sheltered underside.
 for(const u of [-.91,-.66,-.38,.39,.65,.91]){
  const at=v=>local(u*1.76,roof(u,v)+.012,2.13*v);
  for(let i=0;i<14;i++){
   const a=-1+2*i/14,b=-1+2*(i+1)/14;
   pole(copper,greens[1].clone().lerp(dark,.21),at(a),at(b),.017,.023);
  }
 }
 for(let i=0;i<21;i++){
  const z=-2.13+i*.199,Z=z+.203,p=local(0,roof(0,z/2.13)+.019,z),q=local(0,roof(0,Z/2.13)+.019,Z);
  pole(copper,greens[0],p,q,.094,.079);
 }
 // Hand-bundled forage, with softened ends and visible spiral ties.
 // Its cot sits deep in the shed, behind the open circulation edge.
 const fiber=['#b29a64','#a58d5d','#978156','#aa915f'].map(C);
 for(const [i,z] of [-1.38,.96].entries()){
  const x=-.51+(i-.5)*.51,y=.47,r=.38+.043*i;
  const bale=new T.LatheGeometry([[0,-.38],[.74,-.38],[.92,-.32],[1,-.19],[1,.19],[.93,.32],[.73,.38],[.0,.38]].map(([a,h])=>new T.Vector2(a*r,h)),30)
       .rotateZ(Math.PI/2).translate(ex+x,ey+y,ez+z);
  timber.add(bale,fiber[i].clone());
  for(const j of [-1,1]){
   const rope=new T.TorusGeometry(r*.98,.017,6,24).rotateY(Math.PI/2).translate(ex+x+j*.220,ey+y,ez+z);
   timber.add(rope,dark.clone().lerp(white,.26));
  }
  for(let s=0;s<35;s++){
   const phi=TAU*R(i,s),r0=r*(.78+.19*R(s,i+7)),z0=z+Math.sin(phi)*r0,y0=y+Math.cos(phi)*r0;
   const l=.038+.108*R(s,i);
   pole(timber,fiber[(s+i)%fiber.length],local(x-.35-l*.63,y0,z0),local(x-.33,y0+.103*l,z0+.35*l),.019,.013);
  }
  b(timber,dark,ex+x,ey+.097,ez+z,.94,.15,1.04);
 }
 const root=new T.Group();root.name='Stable Field Commons · drinking court and roofed forage station';
 for(const [name,part,rough,side] of [['Fitted limestone trough and bearings',stone,.94,T.DoubleSide],['Forage frames and saddlers’ bundles',timber,.83,T.FrontSide],['Weathered copper vault',copper,.64,T.DoubleSide],['Shallow watering trough',water,.33,T.DoubleSide]]){
  const g=mergeGeometries(part.data);const m=new T.Mesh(g,new T.MeshStandardMaterial({side,vertexColors:true,roughness:rough,metalness:rough<.8?.17:0}));m.name=name;m.castShadow=part!==water;m.receiveShadow=true;root.add(m);}
 scene.add(root);
 const toggle=on=>{root.visible=!!on;};toggle(true);
 return {root,toggle,receipt:{sceneryOnly:true,stableTrackAndFencesUnchanged:true,checkedOriginalGroundSeats:70,restYards:2,ashlar,roofPanels,continuousCopperSkin:true,
  stationCenters:[[wx,wy,wz],[ex,ey,ez]],nativeCollidersAdded:0,drawBatches:4}};
}
