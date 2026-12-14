import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), C=x=>new T.Color(x), TAU=2*Math.PI;
const up=V(0,1,0), sun=V(-.46,.73,.51).normalize();
const row=[
 {name:'Forage break',sites:[[-57.2,-104.4,7.4],[-53.0,-112.6,9.5],[-58.5,-128.1,7.2],[-52.2,-128.7,5.7]]},
 {name:'Tack break',sites:[[-24.8,-88.5,7.8],[-19.0,-94.3,9.4],[-24.7,-124.2,8.8],[-19.0,-129.3,6.6]]}
];
const species=[
 ['#3b5038','#647959','#9eaa74','#a9b499'],
 ['#47533b','#6d7752','#acaa69','#b8ba99'],
 ['#324b3f','#52745f','#859971','#a2b3a2'],
].map(a=>a.map(C));
function random(seed){
 let state=seed>>>0;
 return ()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
}
class Surface{
 constructor(){this.p=[];this.c=[];}
 face(a,b,c,x,y=x,z=x){
  for(const [v,w] of [[a,x],[b,y],[c,z]]){this.p.push(v.x,v.y,v.z);this.c.push(w.r,w.g,w.b);}
 }
 mesh(material,name,shadow){
  const g=new T.BufferGeometry()
   .setAttribute('position',new T.Float32BufferAttribute(this.p,3))
   .setAttribute('color',new T.Float32BufferAttribute(this.c,3));
  g.computeVertexNormals();g.computeBoundingSphere();
  const o=new T.Mesh(g,material);o.name=name;o.castShadow=shadow;o.receiveShadow=true;return o;
 }
}
function branch(batch,p,radii,seed,arcs=9){
 const r=random(seed),rings=[],colors=[],angles=Array.from({length:arcs},(_,i)=>TAU*i/arcs);
 const bark=C('#564b3d'),l=C('#9e9680'),dark=C('#36352f'), moss=C('#485040');
 for(let j=0;j<p.length;j++){
  const axis=p[Math.min(p.length-1,j+1)].clone().sub(p[Math.max(0,j-1)]).normalize();
  const side=V(1,0,0).cross(axis).normalize(),across=axis.clone().cross(side).normalize();
  rings.push(angles.map((a,k)=>{
   const radius=radii[j]*(1+.10*Math.sin(a*3+seed)+.062*Math.cos(a*5+j));
   return p[j].clone().addScaledVector(side,radius*Math.cos(a+k*.004*j)).addScaledVector(across,radius*Math.sin(a+k*.004*j));
  }));
  colors.push(angles.map((_,k)=>
   bark.clone().lerp(k%3===0?l:dark,.10+.41*r()).lerp(moss,j<2?.40:.10).multiplyScalar(.88+.20*r())));
 }
 for(let j=1;j<rings.length;j++)for(let k=0;k<arcs;k++){
  const n=(k+1)%arcs,a=rings[j-1],b=rings[j],x=colors[j-1],y=colors[j];
  batch.face(a[k],a[n],b[n],x[k],x[n],y[n]);batch.face(a[k],b[n],b[k],x[k],y[n],y[k]);
 }
}
function blade(batch,o,a,b,size,width,tones,k){
 const l=o.clone().addScaledVector(a,-size*.41);
 const r=o.clone().addScaledVector(a,size*.61).addScaledVector(up,-size*.08);
 const u=o.clone().addScaledVector(b,width*size).addScaledVector(a,size*.02);
 const d=o.clone().addScaledVector(b,-width*size*.78).addScaledVector(a,size*.17);
 const ridge=o.clone().addScaledVector(up,size*.13);
 const t=tones[0].clone().lerp(tones[1],k).multiplyScalar(.84+.21*k);
 const rim=t.clone().lerp(tones[2],.17+.25*k),shade=t.clone().multiplyScalar(.78);
 batch.face(l,u,ridge,shade,rim,t);batch.face(u,r,ridge,rim,rim,t);
 batch.face(r,d,ridge,rim,shade,t);batch.face(d,l,ridge,shade,shade,t);
}
const leafMat=()=>new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.88});
function crown(batch,o,ext,tones,seed,count,density=.91){
 const r=random(seed);
 for(let j=0;j<count;j++){
  const a=TAU*r(),f=r()*2-1,band=Math.sqrt(1-f*f),s=Math.pow(r(),1-density*.69);
  const l=V(Math.cos(a)*band,f,Math.sin(a)*band),p=V(l.x*ext.x,l.y*ext.y,l.z*ext.z).multiplyScalar(s).add(o);
  const theta=TAU*r(),axis=V(Math.cos(theta),-.52+r()*.92,Math.sin(theta)).normalize();
  const side=V(-Math.sin(theta),.86*r()-.43,Math.cos(theta)).normalize();
  const glow=T.MathUtils.clamp(.41+.34*l.dot(sun)+.27*r(),.12,.99);
  blade(batch,p,axis,side,.19+.28*r(),.34,tones,glow);
 }
}
const gap=(x,z,b)=>Math.hypot(Math.max(b.min.x-x,x-b.max.x,0),Math.max(b.min.z-z,z-b.max.z,0));
export function buildStableFieldWindbreak(scene,base,floorY){
 const field=base.getObjectByName('WIP_precinct_ground');
 const roads=['Paddock_central_route','Paddock_to_oval_chute_12m'].map(n=>base.getObjectByName(n));
 if(!field?.isMesh||roads.some(o=>!o?.isMesh))throw Error('Signed field and hoof-track required');
 const groundGeo=field.geometry,roadGeo=roads.map(o=>o.geometry);
 const lane=roads.map(o=>new T.Box3().setFromObject(o,true));
 const seatBoxes=[];
 base.traverse(o=>{
  if(o.isMesh&&/training|station|fence|oak.*flared.trunk/i.test(o.name))seatBoxes.push(new T.Box3().setFromObject(o,true));
 });
 const safe=(x,z,r,dist)=>Math.min(...lane.map(b=>gap(x,z,b)))>=dist+r&&!seatBoxes.some(b=>gap(x,z,b)<r);
 const grp=new T.Group();grp.name='North Stable field windbreak | deep pasture silhouette';
 const groups=[],seed=773133, data=[];
 let roots=0,leaves=0,stems=0,nativeRays=0,minTrack=Infinity;
 function native(x,z){
  const g=floorY(x,z);nativeRays++;return Number.isFinite(g)&&g>=-.06&&g<=.13?g:null;
 }
 for(const [j,lobe] of row.entries()){
  const bark=new Surface(),leaf=new Surface(),grass=new Surface();
  const r=random(seed+90*j),l=[];
  for(const [i,[x,z,h]] of lobe.sites.entries()){
   const t=species[(i+j)%species.length],y=native(x,z);
   if(y===null||!safe(x,z,.63,4.3))throw Error('Windbreak not seated: '+[x,z,y]);
   const edge=Math.min(...lane.map(b=>gap(x,z,b)));
   minTrack=Math.min(minTrack,edge);const twist=TAU*r(),lean=V(Math.cos(twist),0,Math.sin(twist));
   const p=(a,d=0)=>V(x,y+a*h,z).addScaledVector(lean,h*d);
   const w=.25+h*.021;
   branch(bark,[p(-.02),p(.075,.005),p(.28,.018),p(.50,.056),p(.75,.087),p(.98,.17)], [w*1.39,w*.97,w*.72,w*.47,w*.24,.024],seed+27*i+73*j,12);
   roots++;
   for(let k=0;k<5;k++){
    const a=k*TAU/5+twist+.2*r(),d=V(Math.cos(a),0,Math.sin(a));
    const b=V(x,y,z).addScaledVector(d,.71+.32*r()),f=native(b.x,b.z);
    if(f===null)throw Error('Windbreak root outside signed ground');
    b.y=f-.025;
    branch(bark,[p(.075),V(x,y+.13,z).addScaledVector(d,.46),b],[w*.40,w*.25,.025],k+i*25+seed,6);
   }
   for(let k=0;k<11;k++){
    const h0=.30 + k*.051, h1=Math.min(1,h0+.22+.053*r()), a=twist+k*2.399+.4*r();
    const v=V(Math.cos(a),0,Math.sin(a)),baseP=p(h0,.018+h0*.102);
    const reach=h*(.10+(.25*(1-h1))+.075*r());
    const b=p((h0+h1)*.5,.05).addScaledVector(v,reach*.60);
    const e=p(h1,.08).addScaledVector(v,reach);
    branch(bark,[baseP,b,e],[.12*(1-h0)+.025,.067*(1-h0)+.012,.012],seed+31*k+i*117,7);
    for(let m=0;m<4;m++){
     const a2=a+(m-1.5)*.59+(r()-.5)*.37;
     const arm=V(Math.cos(a2),.15+r()*.43,Math.sin(a2)).normalize();
     const stem=b.clone().lerp(e,.34+m*.21),tip=stem.clone().addScaledVector(arm,.59+.64*r());
     branch(bark,[stem,stem.clone().lerp(tip,.66).addScaledVector(up,.08),tip],[.033,.019,.009],seed+k*151+m+i*285,5);
     const scale=(.69+.50*r())*(1+.15*(1-h0));
     crown(leaf,tip,V(scale*.98,scale*.65,scale*.86),t,seed+i*109+k*29+m*15+j*839,112);leaves+=112;
    }
   }
   l.push({x,z,metres:h,originalFloor:+y.toFixed(3),roadGap:+edge.toFixed(2)});
   // Patchy skirts rather than a continuous wall. Leave the open field
   // and the slope behind the shelter visible between gaps in the copse.
   for(let n=0;n<56;n++){
    const a=TAU*r(),rad=.65+3.5*Math.sqrt(r()),gx=x+Math.cos(a)*rad,gz=z+Math.sin(a)*rad;
    if(!safe(gx,gz,.46,3.2)||Math.sin(gx*1.13+gz*.63)+.6*Math.cos(gz*.38)<-.45)continue;
    const gy=native(gx,gz);if(gy===null)continue;
    const tone=tonesGrass(j,r());
    for(let k=0;k<8;k++){
     const a0=TAU*r(),v=V(Math.cos(a0),0,Math.sin(a0));
     const o=V(gx+(r()-.5)*.26,gy+.002,gz+(r()-.5)*.26);
     const ht=.15+.57*r(),bend=.15+.20*r(),w=.025+.014*r();
     const s=o.clone().addScaledVector(v,bend*.28).addScaledVector(up,ht*.55),
     e=o.clone().addScaledVector(v,bend).addScaledVector(up,ht),
     n=V(-v.z,0,v.x),mid=tone.clone().lerp(C('#a8aa6f'),.28),top=tone.clone().lerp(C('#d2bc84'),.56);
     grass.face(o.clone().addScaledVector(n,-w),o.clone().addScaledVector(n,w),s.clone().addScaledVector(n,w*.68),tone,tone,mid);
     grass.face(o.clone().addScaledVector(n,-w),s.clone().addScaledVector(n,w*.68),s.clone().addScaledVector(n,-w*.68),tone,mid,mid);
     grass.face(s.clone().addScaledVector(n,-w*.68),s.clone().addScaledVector(n,w*.68),e,mid,mid,top);
     stems++;
    }
   }
  }
  const block=new T.Group();block.name=lobe.name;
  block.add(bark.mesh(new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide}),'Fluted ash, roots and forks',true),
   leaf.mesh(leafMat(),'Folded leaves over split crowns',true),grass.mesh(leafMat(),'Broken oatgrass skirts in the lee',false));
  grp.add(block);groups.push(block);data.push(l);
 }
 if(roots!==8||leaves!==39424||stems<700||minTrack<7)throw Error('Incomplete or crowded windbreak '+[roots,leaves,stems,minTrack]);
 scene.add(grp);
 return {root:grp,toggle(on){
  if(field.geometry!==groundGeo||roads.some((o,i)=>o.geometry!==roadGeo[i]))throw Error('Original surface or track replaced');
  grp.visible=Boolean(on);
 },receipt:{matureTrees:roots,individuallyFoldedLeaves:leaves,grassStems:stems,exactNativeFloorRays:nativeRays,
  originalTrackClearance:+minTrack.toFixed(2),originalGroundAndRouteRetained:true,addedColliders:0,drawBatches:groups.length*3,sites:data}};
}
function tonesGrass(j,k){
 return C(j?'#576647':'#505b3e').lerp(C(j?'#847c54':'#817653'),k);
}

// Shared mesh construction for the two revised woodland districts.
export {Surface as WoodlandSurface,crown as plantWoodlandCrown,branch as makeWoodlandBranch};
