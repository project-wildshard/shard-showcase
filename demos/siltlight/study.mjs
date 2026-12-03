import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {shelf,flutter} from './kit.mjs';
const names=['wsc-module-105-siltlight-lichen-shelf.glb','wsc-prop-164-siltlight-moth-cluster.glb'];
export async function siltlight({T,sc,cam,r,terrain,liner,artWall,mark,drain,sky,sun,S,lant,inside,south,near}){
 const V=(x,y,z)=>new T.Vector3(x,y,z), args=new URLSearchParams(location.search),ray=new T.Raycaster(),down=V(0,-1,0);
 const box=o=>new T.Box3().setFromObject(o,true);
 function cast(o,d,far,objects){ray.set(o,d);ray.far=far;return ray.intersectObjects(objects,true)[0];}
 const coord=V(-3.88,0,5.74), rock=shelf(), {group,clip,actors}=flutter();
 const y=cast(V(coord.x,2,coord.z),down,4,[terrain])?.point.y;
 if(!Number.isFinite(y))throw Error('Lichen support missing');
 rock.position.set(coord.x,y-.021,coord.z);group.position.set(coord.x,y+.35,coord.z+.10);
 rock.rotation.y=.26;sc.add(rock,group);
 const mixer=new T.AnimationMixer(group);mixer.clipAction(clip).play();
 sc.updateMatrixWorld(true);
 const phaseTimes=[0,.173,.43,.66,1.02,1.39,1.79,2.24,2.73,3.07,3.56,3.91];
 const envelope=box(rock);
 for(const t of phaseTimes){mixer.setTime(t);sc.updateMatrixWorld(true);envelope.union(box(group));}
 if(envelope.max.x>=-1.91||envelope.min.z<1.9||box(rock).intersectsBox(box(mark))||envelope.intersectsBox(box(drain)))throw Error('Envelope crosses approach or existing fixture '+JSON.stringify(envelope));
 const old=[artWall,mark,drain], additions=[rock,group];let floors=0,slit=0,ramp=0,flightChecks=0;
 // Baseline floors and opening checks at original aperture; all-pose box above bounds dynamic clearance.
 for(let k=0;k<=45;k++)for(let j=-6;j<=6;j++){
  const p=V(j*.20,2,k*.28+.021),a=cast(p,down,3,[terrain]),b=cast(p,down,3,[terrain,...additions]);
  if(!a||!b||a.point.distanceTo(b.point)>1e-10)throw Error('Original apron floor changed');
  floors++;
 }
 for(let i=-5;i<=5;i++)for(let j=0;j<9;j++){
  const p=V(i*.22,.35+j*.21,2),d=V(0,0,-1);
  if(cast(p,d,2.41,old)||cast(p,d,2.41,[...old,...additions]))throw Error('Cave aperture obstructed');
  slit++;
 }
 for(let i=1;i<=51;i++){
  const z=-i*.33-.011,f=south.findIndex(p=>p[0]-60>z),a=south[Math.max(0,f-1)],b=south[Math.max(1,f)];
  const v=T.MathUtils.lerp(a[1],b[1],(z+60-a[0])/(b[0]-a[0])), p=V(.09,3,z);
  ray.set(p,down);ray.far=15;
  if(!ray.intersectObjects([liner,...additions],true).some(h=>Math.abs(h.point.y-v)<.002)||cast(p,down,15,additions))throw Error('Liner reference moved');
  ramp++;
 }
 for(let i=0;i<=144;i++){
  mixer.setTime(i/36);sc.updateMatrixWorld(true);
  for(const o of actors){
   const b=box(o);
   if(b.max.x>=-1.91||b.min.y<.32||b.min.z<1.9||b.intersectsBox(box(mark))||b.intersectsBox(box(rock)))throw Error('Flight crosses side verge');
   flightChecks++;
  }
 }
 window.study={scope:'Tinted local art study of the pinned Ferncut Mouth. Path, marker, side runnel and four liner stations retained. Moths and shelf outside travel; no native interaction, item, collision or phone playthrough.',reference:'b0eec2f37a9874364f659553289f0f957eb3edc0',mouthWorld:[-200,0,74],linerStations:south.map(a=>a[0]),floors,slit,ramp,flightChecks,envelope:[envelope.min.toArray(),envelope.max.toArray()],shelfWorldOffset:rock.position.toArray(),period:clip.duration,actors:actors.length};
 window.exportModels=async()=>{
  const a=[];
  for(const [i,m] of [rock,group].entries()){
   mixer.setTime(0);
   const o=m.clone(true);o.position.setScalar(0);o.rotation.set(0,0,0);o.visible=true;
   const data=await new GLTFExporter().parseAsync(o,{binary:true,onlyVisible:true,animations:i?[clip]:[]});
   const re=await new GLTFLoader().parseAsync(data,''), bb=box(re.scene), src=box(o);
   if(src.min.distanceTo(bb.min)>2e-5||src.max.distanceTo(bb.max)>2e-5)throw Error('GLB reimport bounds drift');
   let triangles=0,meshes=0;re.scene.traverse(s=>{if(s.isMesh){meshes++;triangles+=(s.geometry.index?.count??s.geometry.attributes.position.count)/3}});
   let animation;
   if(i){
    if(re.animations.length!==1||Math.abs(re.animations[0].duration-4)>1e-5||re.animations[0].tracks.length!==12)throw Error('Flight clip not preserved');
    const mix=new T.AnimationMixer(re.scene), firstNode=re.scene.getObjectByName('Moth_0'),wing=re.scene.getObjectByName('Lwing_0');
    mix.clipAction(re.animations[0]).play();mix.setTime(0);const p0=firstNode.position.clone(),q0=wing.quaternion.clone();
    mix.setTime(.56);
    const shift=firstNode.position.distanceTo(p0),angle=q0.angleTo(wing.quaternion);
    if(shift<.15||angle<.25)throw Error('Reimported channels are static');
    mix.setTime(4);if(firstNode.position.distanceTo(p0)>.0001||q0.angleTo(wing.quaternion)>.001)throw Error('Loop does not close');
    animation={name:re.animations[0].name,duration:re.animations[0].duration,tracks:12,verifiedShift:shift,verifiedWingRad:angle,closed:true};
   }
   const bytes=new Uint8Array(data);let raw='';for(let j=0;j<bytes.length;j+=16384)raw+=String.fromCharCode(...bytes.subarray(j,j+16384));
   a.push({filename:names[i],triangles,meshes,min:bb.min.toArray(),max:bb.max.toArray(),bytes:bytes.length,b64:btoa(raw),...(animation?{animation}:{})});
  }
  return a;
 };
 // Twilight treatment; the old marker and aperture are not replaced by a glow surface.
 sc.fog.color.setHex(0x697b80);sc.fog.density=.021;
 S.sunPosition.value.set(-8,.8,9);S.turbidity.value=4.2;S.rayleigh.value=1.5;
 sun.color.setHex(0xffcaa0);sun.intensity=1.60;sun.position.set(-15,8,12);
 const blue=new T.HemisphereLight(0xb7d8fa,0x58605e,.71);sc.add(blue);
 const rim=new T.DirectionalLight(0xafd4ff,1.11);rim.position.set(7,8,3);sc.add(rim);
 const fill=new T.PointLight(0xb8e1a7,3.0,2.1,2);fill.position.set(-3.89,y+.73,5.84);sc.add(fill);
 r.toneMappingExposure=1.08;
 const before=args.has('before');if(before){rock.visible=false;group.visible=false;fill.visible=false;}
 const tall=innerWidth<600, view=args.get('view')??'approach';
 const cameras={
 approach:tall?[[-3.47,2.23,10.60],[-2.32,1.38,3.17],63]:[[-2.90,2.40,10.23],[-1.87,1.49,2.62],52],
 detail:tall?[[-4.06,2.08,9.55],[-3.88,y+.70,5.70],56]:[[-4.25,1.76,8.52],[-3.86,y+.68,5.74],51],
 wide:tall?[[-.90,4.48,12.75],[-1.81,1.05,3.62],60]:[[-1.44,4.59,12.77],[-1.21,1.24,2.68],55]};
 const [a,b,f]=cameras[view]??cameras.approach;
 cam.position.set(...a);cam.lookAt(...b);cam.aspect=innerWidth/innerHeight;cam.fov=f;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);
 mixer.setTime(view==='detail'?1.54:view==='wide'?2.22:.31);r.render(sc,cam);
 if(args.has('play')&&!before){const start=performance.now();const draw=t=>{mixer.setTime((t-start)/1000%4);r.render(sc,cam);requestAnimationFrame(draw);};requestAnimationFrame(draw);}
 document.documentElement.dataset.ready='true';
}
