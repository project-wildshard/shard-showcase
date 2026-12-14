import * as T from 'three';
const carriers=[
 [-72.99,.44,75.95,2.04,.84,2.26],[-87.94,.43,75.99,2.46,.83,2.26],
 [-89.98,.63,80.95,2.24,1.23,2.13],[-17.90,.46,82.95,1.97,.88,2.20],
 [-28.98,.60,84.89,2.36,1.17,2.70],[-63.94,.67,85.98,2.29,1.30,2.47],
 [-43.99,.67,86.08,1.95,1.30,2.37],[-56.98,.55,87.04,2.44,1.07,2.94],
 [-89.91,.72,146.09,2.57,1.40,2.64],[-54.99,.61,151.95,2.97,1.18,2.40],
 [-25.99,.59,152.07,2.31,1.14,2.31],[-78.11,.53,152.05,2.50,1.03,2.26],
 [-87.03,.43,152.09,2.18,.83,2.11],[-71.94,.56,153.00,2.34,1.08,1.94],
 [-38.03,.58,153.02,2.25,1.13,1.89],[-43.04,.64,154.02,2.55,1.25,2.19],
 [-17.06,.54,154.00,2.04,1.04,1.97],[-89.10,.57,170.94,2.63,1.10,2.99],
 [-59.94,.63,171.08,2.47,1.23,2.80],[-75.03,.67,171.90,2.02,1.31,2.40],
 [-45.05,.63,172.06,2.30,1.22,2.71],[-26.07,.55,172.95,2.15,1.07,2.36]
];
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const random=(i,j)=>{const t=Math.sin(i*87.93+j*132.71+6.192)*43722.32;return t-Math.floor(t);};
const donors=['','_1','_2'].map(s=>'low_profile_ornamental_planting_outside_footpaths'+s);
const tones=['#365841','#48694b','#658255','#84955b','#a5a76c','#607765'].map(C);
function meshBank(){
 const p=[],c=[],ind=[];
 return {point(x,t){const n=p.length/3;p.push(...x.toArray());c.push(...t.toArray());return n;},
  tr(a,b,c){ind.push(a,b,c);},
  done(m){const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(ind);
   g.computeVertexNormals();g.computeBoundingSphere();const o=new T.Mesh(g,m);o.receiveShadow=true;o.castShadow=true;return o;}};
}
export function replaceRangeNativeShrubCanopies(scene,base,floorY){
 const beds=donors.map(n=>base.getObjectByName(n)),turf=base.getObjectByName('WIP_precinct_ground');
 if(beds.some(o=>!o?.isMesh)||!turf?.isMesh||beds.map(o=>o.geometry.attributes.position.count).join(',')!=='1078,924,924')
  throw Error('Signed Range ornamental proxy beds are required');
 const tg=turf.geometry,meta=beds.map(o=>[o,o.geometry,o.visible]),blades=meshBank(),vents=meshBank();
 let touches=0,leafCount=0;
 for(const [n,[x,y,z,sx,sy,sz]] of carriers.entries()){
  const native=y-sy*.5,measured=floorY(x,z),root=Number.isFinite(measured)&&Math.abs(measured-native)<.17?measured:native;
  if(!Number.isFinite(root)||root<-.15||root>.45)throw Error('Drifting source ornamental bed');
  touches++;
  for(let i=0;i<24;i++){
   const p=n*113+i,theta=i*2.399963+random(p,37),r=.13+.87*random(p,31)**.54,
    a=V(x+sx*.44*r*Math.cos(theta),root-.022,z+sz*.43*r*Math.sin(theta));
   const size=sy*(.28+.54*(1.-r)+.19*random(p,32)),tilt=.17+.25*r;
   const b=a.clone().add(V(tilt*Math.cos(theta),size,tilt*Math.sin(theta)));
   const d=b.clone().sub(a).normalize(),spin=V(-d.z,.17,d.x).normalize();
   const c0=tones[n%tones.length].clone().multiplyScalar(.72);
   const j=vents.point(a.clone().addScaledVector(spin,.019),c0),k=vents.point(a.clone().addScaledVector(spin,-.019),c0),m=vents.point(b,c0);
   vents.tr(j,k,m);
   for(let k=0;k<9;k++){
    const r=k/9+.04,p0=a.clone().lerp(b,r),angle=k*2.399963+theta,axis=V(Math.cos(angle),.32-.27*r,Math.sin(angle)).normalize(),
     w=V(-axis.z,.25,axis.x).normalize(),length=.085+.18*random(p,k+62),spread=length*(.29+.29*random(p,k+66));
    const tone=tones[(n+i+k)%tones.length].clone().multiplyScalar(.81+.31*random(p,k+41));
    const start=blades.point(p0,tone),l=blades.point(p0.clone().addScaledVector(axis,length*.53).addScaledVector(w,spread),tone),
     tip=blades.point(p0.clone().addScaledVector(axis,length).add(V(0,-.021,0)),tone),
     r0=blades.point(p0.clone().addScaledVector(axis,length*.45).addScaledVector(w,-spread*.86),tone),
     spine=blades.point(p0.clone().addScaledVector(axis,length*.48).add(V(0,.023,0)),tone.clone().multiplyScalar(1.10));
    for(const [u,v] of [[start,l],[l,tip],[tip,r0],[r0,start]])blades.tr(u,v,spine);leafCount++;
   }
  }
 }
 const root=new T.Group();root.name='Range promenade · leaf-grown forms rooted in 22 ornamental sites';
 root.add(blades.done(new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide})),
  vents.done(new T.MeshStandardMaterial({vertexColors:true,roughness:.96,side:T.DoubleSide})));
 scene.add(root);
 function toggle(on){if(turf.geometry!==tg)throw Error('Native Range ground changed');
  for(const [o,g,was] of meta){if(o.geometry!==g)throw Error('Source shrub proxy geometry changed');o.visible=on?false:was;}
  root.visible=!!on;
 }
 toggle(true);
 return {root,toggle,receipt:{originalBushFootings:touches,shapedCanopyLeaves:leafCount,originalGeometryRetained:true,renderBatches:root.children.length,addedColliders:0}};
}
