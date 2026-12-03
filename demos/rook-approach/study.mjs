const pathPoints=[[-11.7,1.66,-.30],[-8.15,1.66,-.59],[-3.65,1.66,-1.16],[.21,1.66,-1.44],[3.32,1.66,-1.41],[6.28,1.66,-.98]];
const lookPoints=[[-4.3,2.08,-2.7],[-1.2,2.26,-4.65],[-.35,2.48,-5.30],[2.55,2.47,-5.20],[6.8,2.07,-4.13],[12.2,1.85,-3.74]];
const rand=i=>{const a=Math.sin(i*127.1067+2.7359)*43758.5453;return a-Math.floor(a);};
const lerp=(a,b,t)=>a+(b-a)*t;
const palettes={
 street:['#55544e','#6a6255','#514f49','#6b695b','#787163','#615a50','#5e6360'],
 walk:['#928670','#a79a81','#8c816e','#9d8c73','#756c60','#9a8f7d'],
 sandstone:['#998671','#a68b71','#867669','#aa8971','#9e8e7f']
};
function texture(T,kind){
 const c=document.createElement('canvas');c.width=c.height=1024;
 const x=c.getContext('2d');
 x.fillStyle=kind==='street'?'#383a36':'#554d41';x.fillRect(0,0,1024,1024);
 const nx=kind==='street'?12:9,nz=kind==='street'?11:7,W=1024/nx,H=1024/nz,tones=palettes[kind];
 function p(i,j){
  const id=((i%nx+nx)%nx)*101+((j%nz+nz)%nz)*319;
  return [i*W+(H*.18)*(rand(id)-.5)+(j%2?.36*W:0),j*H+H*.21*(rand(id+1)-.5)];
 }
 for(let j=-1;j<nz+1;j++)for(let i=-1;i<nx+1;i++){
  const id=((i%nx+nx)%nx)*101+((j%nz+nz)%nz)*319;
  const points=[p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)];
  // Adjacent rows share their corners. Shrink each cell and round the four chipped corners.
  const X=points.reduce((s,p)=>s+p[0],0)/4,Y=points.reduce((s,p)=>s+p[1],0)/4;
  const poly=points.map(p=>[lerp(X,p[0],.90),lerp(Y,p[1],.89)]);
  x.beginPath();
  let from=poly[3],to=poly[0];x.moveTo(lerp(from[0],to[0],.86),lerp(from[1],to[1],.86));
  for(let k=0;k<4;k++){
    const a=poly[k],b=poly[(k+1)%4];
    x.quadraticCurveTo(a[0],a[1],lerp(a[0],b[0],.12),lerp(a[1],b[1],.12));
    x.lineTo(lerp(a[0],b[0],.88),lerp(a[1],b[1],.88));
  }
  x.closePath();x.fillStyle=tones[Math.floor(rand(id+3)*tones.length)];x.fill();
  x.lineWidth=1.4;x.strokeStyle='rgba(233,226,212,.22)';x.stroke();
  x.save();x.clip();
  if(rand(id+11)>.89){
    x.beginPath();x.moveTo(X-35,Y+16);x.lineTo(X-18,Y+9);x.lineTo(X+4,Y+12);x.lineTo(X+34,Y-2);
    x.strokeStyle='rgba(24,22,18,.31)';x.lineWidth=1.4;x.stroke();
  }
  for(let k=0;k<23;k++){
   x.fillStyle=k%2?'rgba(27,29,25,.15)':'rgba(232,216,198,.14)';
   x.fillRect(X+(rand(id+19+k*73)-.5)*W,Y+(rand(id+31+k*65)-.5)*H,rand(id+k*11)*9+.5,rand(id+k*33)*3+.5);
  }
  x.restore();
 }
 for(let i=0;i<27000;i++){
  const q=rand(67*i);x.fillStyle=i%3?'#161914':'#eae2cf';x.globalAlpha=.018+.16*q;
  x.fillRect(rand(191*i)*1024,rand(107*i)*1024,1+4*q,1+2*q);
 }
 for(let i=0;i<190;i++){
  const q=rand(5*i),X=rand(323*i)*1024,Y=rand(321*i)*1024,r=9+q*45;
  const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,i%3?'rgba(34,37,29,.21)':'rgba(233,224,217,.13)');g.addColorStop(1,'rgba(0,0,0,0)');
  x.globalAlpha=1;x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r);
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;tex.wrapS=tex.wrapT=T.RepeatWrapping;return tex;
}
function addLayer(T,group,kind,x,z,w,d,y){
 const t=texture(T,kind);const bump=t.clone();bump.colorSpace=T.NoColorSpace;bump.needsUpdate=true;
 const g=new T.PlaneGeometry(w,d);
 const uv=g.attributes.uv,ps=g.attributes.position;
 for(let i=0;i<uv.count;i++){
   uv.setXY(i,(x+ps.getX(i))/(kind==='street'?4.65:3.25),(z-ps.getY(i))/(kind==='street'?3.65:2.65));
 }
 const m=new T.Mesh(g,new T.MeshStandardMaterial({map:t,bumpMap:bump,bumpScale:kind==='street'?.035:.026,roughness:kind==='street'?.8:.91}));
 m.position.set(x,y,z);m.rotation.x=-Math.PI/2;m.receiveShadow=true;group.add(m);return m;
}
function addFacadeGrade(T,scene){
 const wash=document.createElement('canvas');wash.width=1024;wash.height=256;
 const x=wash.getContext('2d');
 let g=x.createLinearGradient(0,256,0,0);
 g.addColorStop(0,'rgba(48,44,30,.49)');g.addColorStop(.47,'rgba(73,63,40,.17)');g.addColorStop(1,'rgba(73,63,40,0)');
 x.fillStyle=g;x.fillRect(0,0,1024,256);
 for(let i=0;i<185;i++){
  const z=rand(i*43);x.fillStyle=i%2?'rgba(83,61,43,.028)':'rgba(39,51,44,.079)';
  x.fillRect(1024*rand(i*79),88+170*z,1+2*z,17+65*z);
 }
 const t=new T.CanvasTexture(wash);t.colorSpace=T.SRGBColorSpace;
 const mat=new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false});
 const g2=new T.PlaneGeometry(14.62,.76);
 for(const s of [-1,1]){
  const q=new T.Mesh(g2,mat);q.position.set(-.50,.436,s*5.49);q.rotation.y=s<0?0:Math.PI;scene.add(q);
 }
}
export async function overlay({T,scene,camera,renderer:r,placeAligned,paved,blocked,roots,counterCenter,sun,sky,flowers,barrel}){
 const opt=new URLSearchParams(location.search),after=opt.get('mode')!=='before';
 const layers=new T.Group(),dress=[];
 if(after){
  // Long strips end behind the bookend lots. No texture-painted rise or moved floor.
  addLayer(T,layers,'street',.6,0,45.6,5.00,.005);
  for(const sign of [-1,1])addLayer(T,layers,'walk',.6,sign*4.26,45.6,2.53,.060);
  // The sills retain the original 56 mm sidewalk. Leave each of the ten drain grilles exposed.
  const verge=new T.Group(),edgeTex=texture(T,'sandstone');
  const edgeMat=new T.MeshStandardMaterial({color:'#e1d5bb',map:edgeTex,roughness:.91});
  const rim=(a,end,lo,hi,sign)=>{
   const w=end-a;if(w<=.01)return;
   const g=new T.PlaneGeometry(w,hi-lo),v=g.attributes.uv;
   v.setXY(0,a/5,lo*.4);v.setXY(1,end/5,lo*.4);v.setXY(2,a/5,hi*.4);v.setXY(3,end/5,hi*.4);
   const q=new T.Mesh(g,edgeMat);q.rotation.x=-Math.PI/2;q.position.set((a+end)/2,.062,sign*(lo+hi)/2);
   q.receiveShadow=true;verge.add(q);
  };
  for(const sign of [-1,1]){
   // Continuous road-facing header courses mask the accidental alternating sidewalks.
   rim(-22.2,23.4,2.04,2.65,sign);
   rim(-22.2,23.4,3.02,3.12,sign);
   let a=-22.2;
   for(const b of [-19.99,-14.84,-9.69,-4.54,.61,5.76,10.91,16.06,21.21,23.63]){
    rim(a,Math.min(b-.23,23.4),2.65,3.02,sign);a=b+.23;
   }
  }
  scene.add(layers,verge);
  addFacadeGrade(T,scene);
  sun.color.set('#ffd3a0');sun.intensity=2.85;sun.position.set(-13.8,8.5,11.7);
  for(const o of scene.children)if(o.isHemisphereLight){o.color.set('#bed3dd');o.groundColor.set('#968768');o.intensity=.61;}
  scene.environmentIntensity=.52;r.toneMappingExposure=.99;scene.fog.color.set('#b3b9ad');
  if(sky.material.uniforms){sky.material.uniforms.zenith.value.set('#6c899d');sky.material.uniforms.horizon.value.set('#d3c2a8');}
  // Existing pots and cooperage cluster against the facade, outside the pedestrian corridor.
  dress.push(placeAligned(flowers,-6.73,.056,-5.11,.66));
  dress.push(placeAligned(barrel,-8.36,.056,-5.27,.11));
  dress.push(placeAligned(barrel,-9.12,.056,-5.30,-.3));
  const warm=new T.PointLight('#ffac60',6.2,3.2,2);warm.position.set(-.4,1.99,-5.40);scene.add(warm);
 }
 scene.updateMatrixWorld(true);
 const C=new T.CatmullRomCurve3(pathPoints.map(p=>new T.Vector3(...p))), A=new T.CatmullRomCurve3(lookPoints.map(p=>new T.Vector3(...p)));
 const hit=new T.Raycaster(),down=new T.Vector3(0,-1,0);
 const bb=dress.map(o=>new T.Box3().setFromObject(o,true));
 let tested=0,miss=0,min=Infinity,max=-Infinity,objectOverlap=0,visualMiss=0,visualMin=Infinity,visualMax=-Infinity;
 for(let i=0;i<=120;i++){
   const p=C.getPointAt(i/120);
   for(let j=-3;j<=3;j++){
    hit.set(new T.Vector3(p.x,1.8,p.z+j*.15),down);
    const k=hit.intersectObject(paved,true)[0];tested++;
    if(!k)miss++;else{min=Math.min(min,k.point.y);max=Math.max(max,k.point.y);}
    if(bb.some(b=>p.x>=b.min.x&&p.x<=b.max.x&&p.z+j*.15>=b.min.z&&p.z+j*.15<=b.max.z))objectOverlap++;
    if(after){
     const q=hit.intersectObject(layers,true)[0];
     if(!q)visualMiss++;else{visualMin=Math.min(visualMin,q.point.y);visualMax=Math.max(visualMax,q.point.y);}
    }
   }
 }
 function render(t,amp=0){
   const p=C.getPointAt(t),a=A.getPointAt(t);
   p.y+=amp*Math.sin(t*44*Math.PI);
   camera.aspect=innerWidth/innerHeight;camera.fov=camera.aspect<.68?69:55;camera.updateProjectionMatrix();
   camera.position.copy(p);camera.lookAt(a);
   r.setSize(innerWidth,innerHeight,false);r.render(scene,camera);
 }
 let t=Number(opt.get('t')??.38);
 function animate(ms){
   if(opt.has('play'))t=Math.min((ms-start)/7800,1);
   render(t,opt.has('play')?.016:0);
   if(t<1&&opt.has('play'))requestAnimationFrame(animate);
 }
 const start=performance.now();render(t);if(opt.has('play'))requestAnimationFrame(animate);
 window.addEventListener('resize',()=>render(t));
 window.setRouteTime=s=>{t=s;render(t);};
 window.galleryProof=()=>({after,pathM:C.getLength(),cameraY:1.66,collision:{tested,miss,min,max,objectOverlap},visual:after?{visualMiss,visualMin,visualMax}:null,dressAABBs:bb.map(b=>[b.min.toArray(),b.max.toArray()]),counterCenter,positions:[0,.25,.5,.75,1].map(t=>C.getPointAt(t).toArray()),draws:r.info.render.calls,triangles:r.info.render.triangles});
 document.documentElement.dataset.ready='true';
}
