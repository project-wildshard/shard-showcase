import * as T from 'three';
const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const tint=s=>new T.Color(s), mix=T.MathUtils.lerp;
const r=(i,j)=>{const a=Math.sin((i+.17)*67.179+(j+.15)*123.993)*47672.51;return a-Math.floor(a);};
const layouts=[
 {name:'Road shoulder collector',key:12,points:[[-148.6,-84.53],[-156.25,-85.12],[-163.2,-84.58],[-170.65,-84.41],[-176.67,-83.83],[-180.3,-85.04]],wide:1.24,depth:.24},
 {name:'Filtration return collector',key:63,points:[[-169.8,-124.8],[-175.2,-123.9],[-180.12,-123.75],[-185,-124.6],[-192.3,-124.22],[-195.8,-122.89]],wide:1.46,depth:.28},
];
function buffer(){
 const p=[],c=[],f=[];
 return {
  vertex(q,t){const i=p.length/3;p.push(...q.toArray());c.push(...t.toArray());return i;},
  triangle(a,b,d){f.push(a,b,d);},
  geometry(){
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(f);
   g.computeVertexNormals();g.computeBoundingSphere();return g;
  }
 };
}
const silts=['#3b5341','#48533b','#656447','#807352','#8b845c'].map(tint),
waterColors=['#1b3c42','#295151','#355949','#4a624c','#5d6d4b'].map(tint),
moss=['#7a8262','#66694c','#9a9471','#656956','#aaa18b'].map(tint),
irises=['#38523c','#536741','#71884e','#899252','#8c9b60'].map(tint),
flowers=['#b9a34e','#ba8e55','#aeb266','#d0b46c'].map(tint);

function ribbon(path,rows,material,name,def){
 const data=buffer(),n=path.arcLengthDivisions;
 let last=[];
 for(let i=0;i<=n;i++){
  const t=i/n,center=path.getPointAt(t),heading=path.getTangentAt(t),lat=vec(-heading.z,0,heading.x);
  const ids=rows.map((s,j)=>{const {w,y,tone}=def(t,s,j,i);return data.vertex(center.clone().addScaledVector(lat,w).setY(y),tone);});
  if(i)for(let j=1;j<rows.length;j++){data.triangle(last[j-1],ids[j-1],last[j]);data.triangle(ids[j-1],ids[j],last[j]);}
  last=ids;
 }
 const mesh=new T.Mesh(data.geometry(),material);mesh.name=name;mesh.receiveShadow=true;return mesh;
}
function stillWater(){
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.26,metalness:.26,envMapIntensity:.52});
 m.customProgramCacheKey=()=>'junction-west-wet-flush-v1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 jwc;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\njwc=position;');
  s.fragmentShader='varying vec3 jwc;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   vec2 a=jwc.xz;
   float under=.5+.5*sin(9.21*a.y+2.13*a.x+3.14*sin(a.x*.72));
   float pattern=.5+.5*cos(2.6*a.x+15.6*a.y+1.52*cos(a.x*.81));
   float distanceToEye=length(cameraPosition-jwc);
   float ripple=(.4+.6*under)*pattern*(1.-smoothstep(22.,64.,distanceToEye));
   diffuseColor.rgb *= .90+.19*under+.15*ripple;
   roughnessFactor=mix(.38,.19,ripple*.78);
   `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec3 w=vec3(jwc.x,jwc.y,jwc.z);
   vec3 slope=vec3(.030*cos(w.x*2.2+w.z*7.6),0.,.047*cos(w.x*.76+w.z*9.1));
   normal=normalize(normal+mat3(viewMatrix)*slope);
   `);
 };
 return m;
}
function planted(builder,loc,key,scale){
 for(let blade=0;blade<9;blade++){
  const k=key*19+blade,a=blade*2.399963+1.57*r(k,3),d=vec(Math.cos(a),0,Math.sin(a)),lat=vec(-d.z,0,d.x);
  const length=(.37+.44*r(k,17))*scale,width=(.031+.036*r(k,16))*scale,reach=(.16+.32*r(k,99))*scale;
  const base=loc.clone().addScaledVector(d,.035*r(k,34)),
   color=irises[(blade+key)%irises.length].clone().multiplyScalar(.82+.29*r(k,5));
  let old=[];
  for(let j=0;j<=8;j++){
   const t=j/8,cur=[],b=width*(.36+.78*Math.sin(t*Math.PI))*(1-t)**.48+.0009;
   const q=base.clone().addScaledVector(d,reach*t**1.56);
   q.y+=length*(t-.25*t**4);
   for(const s of [-1,0,1])cur.push(builder.vertex(q.clone().addScaledVector(lat,b*s).add(vec(0,s===0?b*.27:0,0)),color.clone().multiplyScalar(.83+t*.24+(s===0?.072:0))));
   if(j)for(let a=1;a<3;a++){builder.triangle(old[a-1],old[a],cur[a]);builder.triangle(old[a-1],cur[a],cur[a-1]);}
   old=cur;
  }
 }
}
function straw(builder,top,key,s){
 const palette=flowers[key%flowers.length],c=top.clone(),foot=top.clone().add(vec(.065*s,-.42*s,-.018*s));
 for(let i=0;i<5;i++){
  const a=i*2.399963+TAU*r(key,51),offset=vec(Math.sin(a),0,Math.cos(a)).multiplyScalar((.031+.019*r(i,key))*s),
    q=c.clone().add(offset).add(vec(0,.026*i*s,0)),t=vec(-offset.z,0,offset.x).normalize().multiplyScalar(.033*s);
  const k=[builder.vertex(q.clone().add(t),palette),builder.vertex(q.clone().sub(t),palette),builder.vertex(q.clone().add(vec(0,.087*s,0)),palette.clone().multiplyScalar(1.28))];
  builder.triangle(...k);
 }
 const a=builder.vertex(foot.clone().add(vec(.012*s,0,0)),irises[1]),b=builder.vertex(foot.clone().sub(vec(.012*s,0,0)),irises[1]),
  d=builder.vertex(c.clone().add(vec(.008*s,0,0)),irises[3]),e=builder.vertex(c.clone().sub(vec(.008*s,0,0)),irises[3]);
 builder.triangle(a,b,d);builder.triangle(b,e,d);
}
const TAU=Math.PI*2;

export function buildWestJunctionCollectorSwales(scene,base,floorY){
 const ground=base.getObjectByName('WIP_precinct_ground');
 if(!ground?.isMesh||!floorY)throw Error('Original Junction site is required');
 const source=ground.geometry, obstacles=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(obj=>{
  if(!obj.isMesh||obj===ground||obj.isInstancedMesh)return;
  const b=new T.Box3().setFromObject(obj);
  if(b.max.x< -198||b.min.x> -145||b.max.z< -129||b.min.z> -80||b.min.y>.49||b.max.y<.034||b.max.x-b.min.x>145||b.max.z-b.min.z>145)return;
  obstacles.push([obj,b]);
 });
 let samples=0;
 function assertSeat(p,y=.025){
  const f=floorY(p.x,p.z);
  if(!Number.isFinite(f)||Math.abs(f)>.078)throw Error('Missing original flat ground near the West drain '+[p.x,p.z]);
  samples++;
  return Math.max(f,y);
 }
 const root=new T.Group();root.name='West Junction · paired runoff collectors and planted ledges';
 const rocks=[],leaves=buffer(),blooms=buffer(),result=[];
 const bedMaterial=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
 const ray=new T.Raycaster(),down=vec(0,-1,0);
 const onOther=q=>{
  const opts=obstacles.filter(([,b])=>b.min.x<q.x&&b.max.x>q.x&&b.min.z<q.z&&b.max.z>q.z).map(([o])=>o);
  ray.set(vec(q.x,.72,q.z),down);ray.far=.69;return ray.intersectObjects(opts,false)[0]?.object?.name??null;
 };
 for(const L of layouts){
  const path=new T.CatmullRomCurve3(L.points.map(([x,z])=>vec(x,0,z)),false,'centripetal');path.arcLengthDivisions=86;
  const smooth=t=>Math.sin(Math.PI*t)**.59;
  const across=(t,p)=>p*L.wide*(.62+.38*smooth(t))*(1+.12*Math.sin(t*19.1+L.key));
  const bankY=(t,s)=>.018+L.depth*(.35+.65*smooth(t))*Math.exp(-7.55*(Math.abs(s)-.81)**2);
  let bedChecks=0;
  for(let i=0;i<=86;i++){
   const t=i/86,p=path.getPointAt(t),d=path.getTangentAt(t),lat=vec(-d.z,0,d.x);
   for(const f of [-1,0,1]){
    const q=p.clone().addScaledVector(lat,across(t,f));assertSeat(q);bedChecks++;
    const conflict=onOther(q);if(conflict)throw Error('Collector would overlap the original route/structure at '+[L.name,q.x,q.z,conflict]);
   }
  }
  const bed=ribbon(path,[-1.64,-1.30,-1.00,-.81,-.55,-.38,0,.38,.55,.81,1.00,1.30,1.64],bedMaterial,L.name+' earth shoulders',(t,s,j,i)=>{
   const w=across(t,s),k=i*43+j+L.key,hh=Math.abs(s)>1.31?.0006:bankY(t,s);
   return {w,y:hh,tone:silts[Math.floor(r(k,11)*5)].clone().multiplyScalar((Math.abs(s)>.99?1.09:.79)+.29*r(k,74))};
  });
  root.add(bed);
  const water=ribbon(path,[-.58,-.34,0,.34,.58],stillWater(),L.name+' shallow moving-water surface',(t,s,j,i)=>{
   const scale=.20+.80*smooth(t),v=r(i+L.key,j);
   return {w:across(t,s)*scale,y:.082+.004*Math.sin(t*15.23+s*9.3),tone:waterColors[Math.floor(4.98*v)].clone().multiplyScalar(.96+.076*(j%2))};
  });
  root.add(water);
  let stoneCount=0,plants=0,flowersShown=0;
  for(const side of [-1,1]){
   for(let k=0;k<93;k++){
    const j=k+L.key*109+(side===1?117:0),t=(k+.45+.27*r(j,49))/93;
    if(r(j,91)>.85||t<.033||t>.979)continue;
    const q=path.getPointAt(t),d=path.getTangentAt(t),lat=vec(-d.z,0,d.x);
    q.addScaledVector(lat,across(t,side*(.78+.13*r(j,53))));q.y=bankY(t,.8)-.045;
    if(onOther(q))continue;assertSeat(q);
    const size=.083+.108*r(j,22);
    rocks.push([q,size,Math.atan2(d.x,d.z)+.25*(r(j,31)-.5),j]);stoneCount++;
   }
   for(let k=0;k<41;k++){
    const j=k+L.key*112+(side===1?99:0),t=(k+.21+.4*r(j,2))/41,pocket=.18+.76*Math.sin(t*11.4+side+L.key)**2;
    if(r(j,13)>pocket)continue;
    const q=path.getPointAt(t),d=path.getTangentAt(t),lat=vec(-d.z,0,d.x),offset=.54+.76*r(j,54);
    q.addScaledVector(lat,across(t,side*offset));q.y=bankY(t,offset)-.045;
    if(onOther(q))continue;assertSeat(q);
    const s=.61+.64*r(j,7);planted(leaves,q,j,s);plants++;
    if(r(j,23)>.72){straw(blooms,q.clone().add(vec(.065*s,.45*s,.004*s)),j,s);flowersShown++;}
   }
  }
  if(stoneCount<90||plants<28)throw Error('Incomplete West collector coverage');
  result.push({name:L.name,length:+path.getLength().toFixed(2),bankSeats:bedChecks,stoneCount,plants,flowerSpikes:flowersShown});
 }
 const b=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({color:'#aaa38b',roughness:.91}),rocks.length);
 const o=new T.Object3D();
 for(const [i,[p,s,orientation,j]] of rocks.entries()){
  o.position.copy(p);o.rotation.set((r(j,73)-.5)*.42,orientation,(r(j,19)-.5)*.44);o.scale.set(s*(.70+.53*r(j,23)),s*(.71+.46*r(j,61)),s*(1.1+.52*r(j,60)));o.updateMatrix();b.setMatrixAt(i,o.matrix);
  b.setColorAt(i,moss[j%moss.length]);
 }
 b.name='Hand-set irregular lime coping and moss';b.receiveShadow=true;b.computeBoundingSphere();root.add(b);
 const verdure=new T.Mesh(leaves.geometry(),new T.MeshStandardMaterial({vertexColors:true,roughness:.90,side:T.DoubleSide}));
 verdure.name='Layered sword-leaf iris and water grasses';verdure.receiveShadow=true;root.add(verdure);
 const spikes=new T.Mesh(blooms.geometry(),new T.MeshStandardMaterial({vertexColors:true,roughness:.78,side:T.DoubleSide}));
 spikes.name='Amber late-autumn inflorescences';root.add(spikes);
 if(ground.geometry!==source)throw Error('Native grade changed');
 scene.add(root);
 return {root,toggle:on=>{root.visible=!!on;},receipt:{sceneryOnly:true,nativeGroundUnchanged:true,noNewColliders:true,
  bedAndPlacementSamples:samples,zones:result,drawBatches:root.children.length,areasBeyondMainWalk:true}};
}

const apronSizes=Object.freeze({'lower valve bay':[9.30,5.40],'silt and filter court':[8.65,5.90]});
const formalRoad=Object.freeze([[-169.95,-92],[-176.5,-89],[-186.8,-91.3],[-192.3,-95.5],[-193.5,-97],[-192.65,-102]]);
function closest(x,z,points){
 let d=Infinity;
 for(let i=1;i<points.length;i++){
  const [u,v]=points[i-1],[a,b]=points[i],dx=a-u,dz=b-v,
   f=T.MathUtils.clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz),0,1);
  d=Math.min(d,Math.hypot(x-u-f*dx,z-v-f*dz));
 }
 return d;
}
export function buildWestJunctionCleanSedges(scene,yards){
 const orig=scene.getObjectByName('Living sedges and grass through the West Junction catchment');
 if(orig?.children.length!==3||orig.children.some(q=>!q.isInstancedMesh)||yards?.length!==2)return null;
 const checks=yards.map(q=>{
  if(!apronSizes[q.use])throw Error('Unexpected Junction service yard '+q.use);
  return {center:q.center,dims:apronSizes[q.use]};
 });
 const next=new T.Group();next.name='West Junction · grass clear of paved basins and open channels';
 const counts={paving:0,walkway:0,wetBeds:0};
 let kept=0;
 const matrix=new T.Matrix4(),p=vec();
 for(const old of orig.children){
  const n=new T.InstancedMesh(old.geometry,old.material,old.count);
  n.name=old.name+' · paved seats excluded';
  let ix=0;
  for(let i=0;i<old.count;i++){
   old.getMatrixAt(i,matrix);p.setFromMatrixPosition(matrix);
   if(checks.some(({center:[x,,z],dims:[w,d]})=>Math.abs(p.x-x)<w*.5+.18&&Math.abs(p.z-z)<d*.5+.18)){counts.paving++;continue;}
   if(closest(p.x,p.z,formalRoad)<1.56){counts.walkway++;continue;}
   if(layouts.some(({points,wide})=>closest(p.x,p.z,points)<wide*.65)){counts.wetBeds++;continue;}
   n.setMatrixAt(ix++,matrix);
  }
  n.count=ix;kept+=ix;n.castShadow=old.castShadow;n.receiveShadow=old.receiveShadow;n.computeBoundingSphere();next.add(n);
 }
 if(!counts.paving||kept<130)throw Error('Unexpected west apron vegetation '+[JSON.stringify(counts),kept]);
 scene.add(next);
 const toggle=on=>{orig.visible=!on;next.visible=!!on;};
 toggle(true);
 return {toggle,receipt:{retainedInstances:kept,removedOverlappingInstances:counts,nativeGroundUnchanged:true,sameDrawBatchCount:3}};
}
