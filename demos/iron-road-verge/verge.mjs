export const vergeMode=new URLSearchParams(location.search).get('mode')==='yard';

function paintShoulder(mat) {
 const prior=mat.onBeforeCompile.bind(mat);
 mat.customProgramCacheKey=()=> 'iron-road-verge-v1';
 mat.onBeforeCompile=(shader,renderer)=>{
  prior(shader,renderer);
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   float edgeV=abs(vGrain.x);
   float routeV=(1.-smoothstep(-5.,-2.,vGrain.z))*smoothstep(-55.,-44.,vGrain.z);
   float maskV=routeV*smoothstep(6.51,6.83,edgeV)*(1.-smoothstep(24.,30.,edgeV));
   float seamV=7.14+.12*sin(vGrain.z*.43)+.12*noiseG(vGrain*.69);
   float runV=exp(-1.3*pow((edgeV-seamV)*2.25,2.));
   float fineV=noiseG(vec3(vGrain.x*24.,vGrain.y*8.,vGrain.z*23.));
   float seamNoise=noiseG(vec3(vGrain.x*2.9,vGrain.y*6.,vGrain.z*.97));
   float wetV=maskV*runV*smoothstep(.21,.55,seamNoise);
   float fines=maskV*exp(-pow((edgeV-8.05)*.96,2.));
   float clinker=maskV*smoothstep(8.6,11.5,edgeV)*(1.-smoothstep(15.,22.,edgeV));
   float mossV=clinker*smoothstep(.48,.72,q)*(1.-.35*runV);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.086,.064,.045)*(.8+fineV*.9),.46*fines);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.036,.042,.025)*(.85+fineV*.5),.66*wetV);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.064,.077,.035)*(.52+fineV*.55),.57*mossV);
   float grainChips=smoothstep(.63,.75,noiseG(vec3(vGrain.x*21.,vGrain.y*9.,vGrain.z*26.)));
   float gritPatches=smoothstep(.36,.66,seamNoise+.15*q);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.23,.195,.14)*(.64+.52*fineV),.71*fines*grainChips*gritPatches);
   diffuseColor.rgb*=1.+clinker*(.38*fineV-.15);
   roughnessFactor=mix(roughnessFactor,.43,wetV*.73);
  `);
 };
 mat.needsUpdate=true;
}

function shoulderDetail(T,groundY,seeded,surfaceY) {
 const group=new T.Group();group.name='Iron Road · set gravel and bunchgrass';
 const s=seeded,p=[],c=[],g=[],gc=[];
 const color=new T.Color(),rgb=new T.Color(),mark=(dest,v)=>dest.push(...v);
 const basalt=['#594f43','#736657','#938474','#343a32','#948474','#716552'].map(q=>new T.Color(q));
 const grass=['#525638','#777954','#857646','#959064','#4b5540'].map(q=>new T.Color(q));
 const facet=new T.IcosahedronGeometry(1,0).attributes.position;
 for(const side of [-1,1])for(let k=0;k<35;k++){
  const id=k+73*(side>0),z0=-4.95-k*1.24-.68*s(id*9),x0=9.78+4.8*s(id*13+3);
  const bank=s(id*18)>.22;
  for(let j=0;j<15;j++){
   const q=id*71+j,z=z0+(s(q*19)-.5)*1.37;
   const clearDrain=[-8,-22,-36].every(k=>Math.abs(z-k)>1.23);
   const inner=j<8&&clearDrain;
   const x=side*(inner?7.62+.87*s(q*11):x0+.63*s(q*13+9));
   const r=.025+.105*s(q*64)**2, ry=r*(.30+.55*s(q*87)), angle=s(q*37)*6.28;
   const y=surfaceY(x,z)-.011+ry*.38;
   for(let i=0;i<facet.count;i++){
    const fx=facet.getX(i)*r*(1.02+.35*s(q*8)),fz=facet.getZ(i)*r*(.76+.27*s(q*11));
    p.push(x+fx*Math.cos(angle)+fz*Math.sin(angle),y+facet.getY(i)*ry,z-fx*Math.sin(angle)+fz*Math.cos(angle));
    rgb.copy(basalt[q%basalt.length]).multiplyScalar(.75+.25*s(q*8+i));c.push(rgb.r,rgb.g,rgb.b);
   }
  }
  if(bank)for(let j=0;j<4;j++){
   const q=id*115+j, x=side*(x0+.45+s(q*6)*1.25),z=z0+(s(q*972)-.5)*.84;
   const y=surfaceY(x,z)-.018;
   for(let blade=0;blade<12;blade++){
    const n=q*21+blade,d=s(n*36)*6.283,dx=Math.cos(d),dz=Math.sin(d);
    const h=.18+.38*s(n*11),w=.023+.021*s(n*8),spill=.09+.28*s(n*4);
    const px=x+dx*.042*s(n*15),pz=z+dz*.042*s(n*15);
    const v0=[px-dz*w*.31,y,pz+dx*w*.31],v1=[px+dz*w*.31,y,pz-dx*w*.31];
    const v2=[px+dx*spill*.37-dz*w*.5,y+h*.71,pz+dz*spill*.37+dx*w*.5];
    const v3=[px+dx*spill*.37+dz*w*.5,y+h*.71,pz+dz*spill*.37-dx*w*.5];
    const v4=[px+dx*spill,y+h,pz+dz*spill];
    for(const [v,a] of [[v0,.61],[v1,.60],[v2,.83],[v2,.83],[v1,.60],[v3,.92],[v2,.83],[v3,.92],[v4,1.24]]){
     mark(g,v);color.copy(grass[Math.floor(s(n*69)*grass.length)]).multiplyScalar(a);gc.push(color.r,color.g,color.b);
    }
   }
  }
 }
 for(const [positions,colors,material] of [[p,c,{roughness:.93}],[g,gc,{roughness:.95,side:T.DoubleSide}]]){
  const mesh=new T.BufferGeometry();
  mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3));mesh.setAttribute('color',new T.Float32BufferAttribute(colors,3));mesh.computeVertexNormals();
  const o=new T.Mesh(mesh,new T.MeshStandardMaterial({vertexColors:true,...material}));o.receiveShadow=true;group.add(o);
 }
 return group;
}

export function finish({T,r,scene,sky,camera,terrainMesh,paved,raised,span,left,right,shrub,map,groundY,seeded,modelCount}){
 const V=(x,y,z)=>new T.Vector3(x,y,z), ray=new T.Raycaster(),down=V(0,-1,0);
 const pos=(x,z,obs)=>{ray.set(V(x,6,z),down);ray.far=7;return ray.intersectObjects(obs,false)[0]?.point.y};
 scene.updateMatrixWorld(true);
 const art=shoulderDetail(T,groundY,seeded,(x,z)=>pos(x,z,[terrainMesh,raised])??groundY(x,z)-.014);
 scene.add(art);
 if(vergeMode)paintShoulder(terrainMesh.material);
 art.visible=vergeMode;
 const bb=[span,left,right].map(o=>new T.Box3().setFromObject(o));
 const walk=new T.CatmullRomCurve3([V(-.9,0,14.2),V(-.65,0,7.5),V(-.25,0,-.73),V(1.05,0,-8.7),V(2.58,0,-17.1)]);
 let tested=0,miss=0,minGap=Infinity,minDrainGap=Infinity,edgeCount=0;
 for(let i=0;i<=120;i++){
  const p=walk.getPointAt(i/120);
  for(const dx of [-.32,0,.32])for(const dz of [-.32,0,.32]){
   const x=p.x+dx,z=p.z+dz,y=pos(x,z,[terrainMesh,paved]), verge=pos(x,z,[raised]);
   tested++;
   if(!Number.isFinite(y)||y<-.018||y>.033||Number.isFinite(verge)||Math.abs(x)>5.8)miss++;
   minGap=Math.min(minGap,map.roadHalf-Math.abs(x));
  }
 }
 art.traverse(o=>{
  if(!o.isMesh)return;
  const a=o.geometry.attributes.position;
  for(let i=0;i<a.count;i++){
   const x=Math.abs(a.getX(i)),z=a.getZ(i);
   if(x<7.47||z>-3.8||z<-50.0)throw Error('Shoulder update crossed reserved corridor '+[x,z]);
   for(const center of [-8,-22,-36]){
    const gap=Math.hypot(Math.max(0,7.92-1.35-x,x-7.92-1.35),Math.max(0,Math.abs(z-center)-.62));
    minDrainGap=Math.min(minDrainGap,gap);
   }
   edgeCount++;
  }
 });
 if(miss||minDrainGap<=.25||minGap<3||bb[0].min.y<6.18||bb[2].min.x-bb[1].max.x<12)
  throw Error('Archive lane or opening regression '+JSON.stringify({tested,miss,minDrainGap,minGap,height:bb[0].min.y}));
 const phone=innerWidth<600;
 function shoot(from,to,field){
  camera.aspect=innerWidth/innerHeight;camera.fov=field;camera.updateProjectionMatrix();
  camera.position.copy(from);camera.lookAt(to);sky.position.set(from.x,0,from.z);
  r.render(scene,camera);
 }
 window.galleryProof=()=>({pathM:walk.getLength(),positions:Array.from({length:29},(_,i)=>walk.getPointAt(i/28).toArray()),
  exposure:r.toneMappingExposure,collision:{tested,miss,minGap,minDrainGap,edgeCount},geometry:{jambGap:bb[2].min.x-bb[1].max.x,
  crownBottom:bb[0].min.y,modelCount,map},archivedShrubs:shrub.count,note:'Stone apron, drains, walls, terrain grade and road datum unchanged. Static browser scene; no runtime traversal, iPhone frame rates or new lighting claim.'});
 window.setRouteTime=t=>{
  const p=walk.getPointAt(t),from=V(p.x,1.68,p.z);
  const bend=T.MathUtils.smoothstep(t,.56,.93);
  const pan=T.MathUtils.lerp(.10,13.7,bend);
  shoot(from,V(pan,T.MathUtils.lerp(3.05,.14,bend),p.z-18.2),phone?69:54);
 };
 window.setYardDetail=()=>shoot(V(5.91,1.53,-15.3),V(9.04,.18,-22.10),phone?57:50);
 window.rendererStats=()=>({draws:r.info.render.calls,triangles:r.info.render.triangles});
 window.measureAtLowRasterScale=()=>{r.setPixelRatio(.40);r.setSize(innerWidth,innerHeight,false);};
 r.setSize(innerWidth,innerHeight);
 window.setRouteTime(.86);document.documentElement.dataset.ready='true';
}
