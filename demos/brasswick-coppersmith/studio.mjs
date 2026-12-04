import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

function workshopRoom(environment){
 const scene=new T.Scene();scene.background=new T.Color('#100b07');scene.environment=environment;scene.environmentIntensity=.35;
 const m=(c,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color:c,roughness,metalness});
 const plaster=m('#897557'), ash=m('#584536'), dark=m('#2b2321'), wood=m('#60402e'), grain=m('#825642');
 const metal=m('#655348',.63,.6), copper=m('#af6745',.31,.72), polished=m('#d69562',.25,.74), clay=m('#6c4c39'),
  patina=m('#59685e',.75,.4), soot=m('#291e18'), paper=m('#d3aa78'), twine=m('#a58b64');
 const parts=new Map();
 function add(geo,mat,x,y,z,q){
  geo.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),q??new T.Quaternion(),new T.Vector3(1,1,1)));
  if(geo.index){const g=geo;geo=g.toNonIndexed();g.dispose();}
  const bucket=parts.get(mat)??[];bucket.push(geo);parts.set(mat,bucket);
 }
 const box=(mat,x,y,z,w,h,d)=>add(new T.BoxGeometry(w,h,d),mat,x,y,z);
 const rod=(mat,a,b,r,r2=r,n=9)=>{
  const v=new T.Vector3(...b).sub(new T.Vector3(...a));
  add(new T.CylinderGeometry(r2,r,v.length(),n),mat,...a.map((t,i)=>t+v.getComponent(i)*.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));
 };
 const torus=(mat,x,y,z,R,r,rz=0)=>add(new T.TorusGeometry(R,r,8,26),mat,x,y,z,new T.Quaternion().setFromEuler(new T.Euler(0,rz,0)));
 const pot=(mat,x,y,z,s,variant)=>{
  const profiles=[
   [[0,0],[.12,0],[.16,.02],[.22,.16],[.23,.28],[.17,.36],[.12,.40],[.14,.43],[.125,.44],[.115,.41],[.10,.39],[.16,.35],[.205,.28],[.20,.16],[.13,.022],[0,.022]],
   [[0,0],[.135,0],[.17,.04],[.185,.30],[.232,.31],[.233,.335],[.200,.343],[.169,.308],[.154,.054],[0,.054]],
   [[0,0],[.22,0],[.255,.049],[.305,.19],[.306,.215],[.286,.221],[.278,.195],[.229,.070],[.17,.034],[0,.034]]];
  add(new T.LatheGeometry(profiles[variant].map(([a,b])=>new T.Vector2(a*s,b*s)),24),mat,x,y,z);
  if(variant===0){
   torus(metal,x-.23*s,y+.257*s,z,.096*s,.016*s);
   rod(mat,[x+.16*s,y+.20*s,z],[x+.29*s,y+.32*s,z],.061*s,.040*s,12);
   rod(polished,[x+.29*s,y+.32*s,z],[x+.35*s,y+.37*s,z],.039*s,.033*s,12);
  } else if(variant===1)torus(metal,x+.193*s,y+.19*s,z-.015,.09*s,.014*s,.28);
 };
 box(plaster,0,1.48,-3.30,4.85,3.08,.12);
 for(const x of [-2.41,2.41])box(ash,x,1.48,-1.72,.14,3.08,3.34);
 for(let j=0;j<19;j++)box(j%3?wood:ash,(j-9)*.25,-.087,-1.66,.242,.174,3.30);
 box(dark,0,3.08,-1.71,4.82,.24,3.37);
 for(const z of [-3.12,-2.22,-1.21,-.36])box(ash,0,2.91,z,4.78,.22,.13);
 for(const x of [-2.19,2.19])box(grain,x,1.51,-3.16,.11,3.02,.135);
 // Rear rack: separate compartments, hammer-work in progress and hanging pans.
 for(const y of [.99,1.88,2.49]){
  box(wood,0,y,-2.87,4.11,.105,.58);box(grain,0,y-.035,-2.56,4.12,.066,.061);
 }
 for(const x of [-1.99,-.68,.72,1.99])box(ash,x,1.7,-2.85,.09,1.73,.55);
 for(let k=0;k<9;k++){const x=(k-4)*.45;pot([copper,polished,patina,clay][k%4],x,1.942+(k===5?.04:0),-2.78,.66+(k%4)*.10,k%3);}
 for(let k=0;k<7;k++){const x=(k-3)*.56;pot([patina,copper,clay][k%3],x,1.045,-2.77,.78+(k%3)*.19,(k+1)%3);}
 for(let j=0;j<5;j++){
  const x=-1.84+j*.21;
  torus(j%2?polished:copper,x,2.47,-2.52,.087+j*.006,.021);
  rod(metal,[x,2.52,-2.52],[x+.02,2.62,-2.62],.012);
 }
 // Front bench and visible articles. Tool shapes live fully inside the room.
 box(ash,-.13,.54,-1.22,2.72,.84,.69);
 for(let j=0;j<5;j++)box(j%3?wood:grain,-.13,.995,-1.552+j*.159,2.86,.115,.151);
 for(const x of [-1.38,1.14])for(const z of [-1.51,-.93])box(grain,x,.53,z,.16,.91,.16);
 for(const x of [-.97,-.18,.62]){
  box(wood,x,.68,-.86,.70,.30,.055);
  box(grain,x,.53,-.822,.66,.042,.045);torus(metal,x,.703,-.82,.031,.008);
 }
 pot(copper,-.90,1.053,-1.16,1.18,0);pot(polished,-.15,1.056,-1.22,.99,2);pot(patina,.58,1.055,-1.34,.87,1);
 rod(grain,[.76,1.081,-1.42],[1.12,1.087,-1.19],.027,.021);
 box(metal,1.12,1.105,-1.17,.077,.096,.196);
 box(paper,.26,1.054,-.98,.44,.008,.35);
 for(let j=0;j<4;j++)box(soot,.24,1.06,-1.09+j*.042,.27-j*.04,.002,.005);
 // Lamp and hanging leather apron produce a distinct vertical composition.
 rod(metal,[-.54,2.96,-1.12],[-.54,2.21,-1.12],.021,.015);
 add(new T.CylinderGeometry(.07,.25,.17,24,1,true),copper,-.54,2.205,-1.12);
 rod(new T.MeshBasicMaterial({color:'#ffd08a'}),[-.54,2.165,-1.12],[-.54,2.10,-1.12],.045,.032,16);
 rod(metal,[1.66,2.60,-2.04],[1.66,2.60,-.66],.047,.041);
 box(clay,1.96,1.62,-1.69,.058,.81,.64);
 box(wood,1.96,2.099,-1.69,.048,.24,.35);
 for(const z of [-1.80,-1.59])rod(twine,[1.97,2.18,z],[1.82,2.49,-1.69],.017,.012);
 for(const [material,items] of parts){
  const geo=mergeGeometries(items);items.forEach(o=>o.dispose());scene.add(new T.Mesh(geo,material));
 }
 scene.add(new T.HemisphereLight('#d9ddc3','#8c4a29',.83));
 const lamp=new T.PointLight('#ffd09b',18,7.8,2);lamp.position.set(-.54,2.088,-1.12);scene.add(lamp);
 const windowLight=new T.PointLight('#c6dfeb',9,8.,2);windowLight.position.set(.35,1.87,.87);scene.add(windowLight);
 return scene;
}

export function finishStudio({T,r,scene,camera,sky,street,workshop,retained,ground}){
 if(!workshop||!ground||retained.length!==3)throw Error('Archived lane donors missing');
 scene.updateMatrixWorld(true);
 const alt=new URLSearchParams(location.search).get('mode')==='yard',phone=innerWidth<600;
 const meshes=workshop.children.filter(o=>o.isMesh&&o.material.color.getHexString()==='27655d');
 if(meshes.length!==1)throw Error('Expected one opaque glass insert');
 const bounds=new T.Box3().setFromObject(workshop), dims={l:-1.165,r:1.165,b:1.08,t:2.18,z:.044};
 const fixed=new T.Box3().setFromObject(ground);
 const studio=workshopRoom(scene.environment);
 const rt=new T.WebGLRenderTarget(768,368,{depthBuffer:true,minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 const innerCam=new T.PerspectiveCamera();
 const mica=new T.MeshBasicMaterial({map:rt.texture,color:'#f2ddc4'});
 mica.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 shopUv;').replace('#include <uv_vertex>','#include <uv_vertex>\nshopUv=uv;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 shopUv;').replace('#include <map_fragment>',`
   #include <map_fragment>
   float streak=.5+.5*sin(shopUv.x*81.+sin(shopUv.y*3.2)*.17);
   float grime=smoothstep(.91,1.,streak)*smoothstep(.48,.98,shopUv.y);
   float glint=exp(-pow((shopUv.x+shopUv.y*.36-.75)*7.,2.))*.034;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.26,.32,.30),.055+grime*.045+glint);
  `);
 };
 const panel=new T.Mesh(new T.PlaneGeometry(dims.r-dims.l,dims.t-dims.b),mica);
 panel.position.set(0,1.63,dims.z);panel.receiveShadow=false;
 const studioBounds=new T.Box3();
 workshop.add(panel);panel.visible=alt;if(alt)meshes[0].visible=false;
 workshop.updateMatrixWorld(true);
 // Exactly the same quad is present for geometry checks in both cuts.
 studioBounds.setFromObject(panel);
 if(studioBounds.max.x>street.x-street.fixtureHalf||!bounds.containsBox(studioBounds))throw Error('Glass extends beyond the original frontage pocket');
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const walk=new T.CatmullRomCurve3([V(20.03,0,8.26),V(20.34,0,4.10),V(20.65,0,.8),V(20.4,0,-3.7),V(20.07,0,-11.63)]);
 const ray=new T.Raycaster(),down=V(0,-1,0);
 let tested=0,miss=0,fixtureMargin=Infinity;
 for(let i=0;i<=120;i++){
  const p=walk.getPointAt(i/120);
  for(const dx of [-.32,0,.32])for(const dz of [-.32,0,.32]){
   const x=p.x+dx,z=p.z+dz;ray.set(V(x,1.79,z),down);ray.far=1.95;
   const hits=ray.intersectObject(ground,true);
   if(!hits.length||hits[0].point.y<-.112||hits[0].point.y>.075||Math.abs(x-street.x)>street.laneHalf)miss++;
   fixtureMargin=Math.min(fixtureMargin,x-studioBounds.max.x);tested++;
  }
 }
 if(miss||fixtureMargin<=2.7)throw Error('Existing road sample fails '+[tested,miss,fixtureMargin,fixed.min.y]);
 let workDraws=0,workTriangles=0;
 function windowCamera(from){
  const eye=workshop.worldToLocal(from.clone()),dist=eye.z-dims.z,near=.048;
  if(dist<1.)throw Error('Camera crossed shop glass');
  innerCam.position.copy(eye);
  innerCam.projectionMatrix.makePerspective((dims.l-eye.x)*near/dist,(dims.r-eye.x)*near/dist,(dims.t-eye.y)*near/dist,(dims.b-eye.y)*near/dist,near,16);
  innerCam.projectionMatrixInverse.copy(innerCam.projectionMatrix).invert();
  innerCam.updateMatrixWorld(true);
 }
 // Test that the portal camera keeps the four frame corners pinned while the room shifts.
 const features=[];
 let projectiveError=0;
 for(const [x,z] of [[20.34,5],[20.62,1.8],[20.41,-.4]]){
  windowCamera(V(x,1.72,z));
  for(const [u,v,xx,yy] of [[-1,-1,dims.l,dims.b],[1,-1,dims.r,dims.b],[-1,1,dims.l,dims.t],[1,1,dims.r,dims.t]]){
   const clip=V(xx,yy,dims.z).project(innerCam);
   projectiveError=Math.max(projectiveError,Math.abs(clip.x-u),Math.abs(clip.y-v));
  }
  features.push(V(-.9,1.27,-1.16).project(innerCam).x);
 }
 const parallaxSpan=Math.max(...features)-Math.min(...features);
 if(projectiveError>1e-6||parallaxSpan<.24)throw Error('Off-axis portal projection regression');
 function shoot(from,to,field){
  camera.aspect=innerWidth/innerHeight;camera.fov=field;camera.updateProjectionMatrix();
  camera.position.copy(from);camera.lookAt(to);camera.updateMatrixWorld(true);
  if(alt){
   windowCamera(from);
   const mapping=r.toneMapping;r.toneMapping=T.NoToneMapping;
   r.setRenderTarget(rt);r.render(studio,innerCam);
   workDraws=r.info.render.calls;workTriangles=r.info.render.triangles;
   r.setRenderTarget(null);r.toneMapping=mapping;
  }
  sky.position.set(from.x,0,from.z);r.render(scene,camera);
 }
 window.galleryProof=()=>({pathM:walk.getLength(),positions:Array.from({length:29},(_,i)=>walk.getPointAt(i/28).toArray()),
  exposure:r.toneMappingExposure,collision:{tested,miss,fixtureMargin,originalLaneWidth:street.laneHalf*2},
  geometry:{retainedBays:retained.length,glassPocket:studioBounds.toArray?.()??[studioBounds.min.toArray(),studioBounds.max.toArray()],originalStreet:street,projectiveError,parallaxSpan},
  note:'One editable 3D shop interior through original glass. Baseline and build have the same lights, street run, exterior fixtures, canopy and masonry, with separate studio surface only. No native map or device frame-rate claim.'});
 window.setRouteTime=t=>{
  const p=walk.getPointAt(t),from=V(p.x,1.72,p.z);
  const q=V(16.39,1.68,1.59).sub(from).normalize(),a=V(19.38,1.98,p.z-18).sub(from).normalize();
  const k=T.MathUtils.smoothstep(t,.02,.18)*(1.-T.MathUtils.smoothstep(t,.35,.54));
  shoot(from,from.clone().add(a.lerp(q,k).normalize()),phone?67:55);
 };
 window.setYardDetail=()=>shoot(V(19.12,1.76,2.10),V(16.39,1.65,1.59),phone?66:50);
 window.rendererStats=()=>({draws:r.info.render.calls,triangles:r.info.render.triangles,studioDraws:workDraws,studioTriangles:workTriangles,
  totalDraws:r.info.render.calls+workDraws,totalTriangles:r.info.render.triangles+workTriangles});
 window.measureAtLowRasterScale=()=>{r.setPixelRatio(.40);r.setSize(innerWidth,innerHeight,false);};
 r.setSize(innerWidth,innerHeight);window.setRouteTime(.22);document.documentElement.dataset.ready='true';
}
