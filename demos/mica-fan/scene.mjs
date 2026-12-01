import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {box,mat,mesh,seed} from '../bracken-deck/kit.mjs';
const view=new URLSearchParams(location.search).get('view')||'foot';
const cams={foot:[[-12.05,2.7,9.5],[-2.98,4.52,-3.05]],ridge:[[-18,21,17],[-1,6.35,-10.5]],fronds:[[-9.1,1.62,4.21],[-6,.68,.18]]};
const cam=new T.PerspectiveCamera(innerWidth/innerHeight<.7?63:48,innerWidth/innerHeight,.045,160);
cam.position.set(...cams[view][0]);cam.lookAt(...cams[view][1]);
const sc=new T.Scene();sc.background=new T.Color('#9baba6');sc.fog=new T.FogExp2('#9baba6',.013);
const gl=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});gl.setSize(innerWidth,innerHeight);
gl.toneMapping=T.ACESFilmicToneMapping;gl.toneMappingExposure=1.16;
gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFShadowMap;document.body.appendChild(gl.domElement);
sc.add(new T.HemisphereLight('#c8e0e6','#807658',2.27));
const sun=new T.DirectionalLight('#ffe2b2',3.30);sun.position.set(-17,23,11);sun.target.position.set(-2,0,-4);sc.add(sun,sun.target);
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:.5,far:80});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.035;
const fill=new T.DirectionalLight('#bddff8',.94);fill.position.set(11,14,-16);sc.add(fill);
const loader=new GLTFLoader();
const b=o=>new T.Box3().setFromObject(o,true);
const W=[-216,0,72];
const fans=[[-7.17,0,-.63,.94,.12],[-9.55,0,-1.67,.67,-.24],[-7.95,0,-2.49,.72,-.23]];
const ferns=[[-5.49,0,.24,1.18,.72],[-6.57,0,1.17,.92,.30],[-7.71,0,.60,.86,1.8],[-8.83,0,1.48,1.04,-.6],[-5.39,0,-.89,.81,.25],[-9.77,0,-.17,.66,-.8],[-7.71,0,-3.23,.59,-1.2]];
const toes=[[0,.06,.30],[0,5.35,-4.59],[1.50,10.75,-8.65]], lips=[[0,5.35,-2.95],[1.50,10.75,-6.84],[3.40,16,-11.70]];
function cast(os,a,c){
 const o=new T.Vector3(...a),d=new T.Vector3(...c).sub(o);
 return new T.Raycaster(o,d.clone().normalize(),0,d.length()).intersectObjects(os,true)[0]
}
async function run(){
 const [donor,fan,fern]=await Promise.all(['w8b-context.glb','wsc-module-078-mica-fan.glb','wsc-prop-129-rock-spleenwort.glb'].map(async n=>(await loader.loadAsync('./'+n)).scene));
 sc.add(donor);sc.updateMatrixWorld(true);
 const terrain=donor.getObjectsByProperty('isMesh',true).filter(o=>o.name.includes('crag_mesh')||o.name.includes('southern_ground'));
 if(!terrain.length)throw Error('Retained terrain missing');
 const inst=[];
 for(const [template,list] of [[fan,fans],[fern,ferns]])for(const [x,y,z,s,r] of list){
  const o=template.clone(),h=cast(terrain,[x,.42,z],[x,-.18,z]);
  if(!h||Math.abs(h.point.y)>.10)throw Error('Unseated flank: '+[x,z,h?.point.y]);
  o.position.set(x,h.point.y-.015,z);o.scale.setScalar(s);o.rotation.y=r;sc.add(o);inst.push(o);
 }
 sc.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});sc.updateMatrixWorld(true);
 const all=[donor,...inst],bounds=inst.map(b);let matched=0,rays=0,rest=0,gap=Infinity;
 for(let n=0;n<3;n++){
  const U=new T.Vector3(...toes[n]),V=new T.Vector3(...lips[n]);
  const d=V.clone().sub(U),S=new T.Vector3(-d.z,0,d.x).normalize(),N=S.clone().cross(d).normalize();
  if(N.z<0)N.negate();
  for(let i=1;i<40;i++){
   const C=U.clone().lerp(V,i/40);
   for(const x of [-.71,-.37,0,.37,.71]){
    const q=C.clone().addScaledVector(S,x),a=q.clone().addScaledVector(N,.82),c=q.clone().addScaledVector(N,-.30);
    const r=cast([donor],a.toArray(),c.toArray()),g=cast(all,a.toArray(),c.toArray());
    if(!r||!g||r.object!==g.object||Math.abs(r.distance-g.distance)>1e-6)throw Error('Retained pitch sample '+JSON.stringify([n,i,x,q.toArray()]));
    matched++;
   }
   for(const h of [.30,1.1,1.82]){
    const A=C.clone().addScaledVector(S,-.95).add(new T.Vector3(0,h,.04)),B=A.clone().addScaledVector(S,1.9);
    if(cast(inst,A.toArray(),B.toArray()))throw Error('New geometry enters pitch envelope');
    rays++;
   }
   for(const bb of bounds)gap=Math.min(gap,bb.distanceToPoint(C));
  }
 }
 for(let k=0;k<2;k++){
  const a=new T.Vector3(...lips[k]),c=new T.Vector3(...toes[k+1]);
  for(let i=1;i<8;i++)for(const x of [-.52,0,.52]){
   const q=a.clone().lerp(c,i/8);q.x+=x;
   const s=[q.x,q.y+.44,q.z],t=[q.x,q.y-.25,q.z],ref=cast([donor],s,t),act=cast(all,s,t);
   if(!ref||!act||ref.object!==act.object||Math.abs(ref.point.y-act.point.y)>1e-6)throw Error('Cedar rest mismatch');
   rest++;
  }
 }
 if(gap<3.0)throw Error('Fan envelope too close to route');
 // Lightweight stage hills and foreground scree are outside the recorded local fit.
 const hill=[mat('#788e86',.97),mat('#7d8f86',.94),mat('#657e77',.92)];
 for(let i=0;i<13;i++){
  const o=mesh(sc,new T.IcosahedronGeometry(1,2),hill[i%3],-52+i*9,-3.8,-38-seed(i)*17);
  o.scale.set(6+seed(i+31)*9,7+seed(i+67)*15,8+seed(i+15)*17);o.rotation.y=seed(i+13)*4;
 }
 const turf=box(sc,mat('#737959',.96),-12,-.095,11,150,.15,105);turf.receiveShadow=true;
 // Subtle preview-only turf colour; original topology and placements are unchanged.
 const c=document.createElement('canvas');c.width=c.height=192;
 const ctx=c.getContext('2d'),data=ctx.createImageData(192,192);
 for(let y=0;y<192;y++)for(let x=0;x<192;x++){
  const a=x*Math.PI/96,b=y*Math.PI/96;
  const blend=.53+.17*Math.sin(a*3+Math.sin(b*4))+.14*Math.sin(b*5+a*4)+.12*Math.cos(a*12-b*7);
  const sand=blend>.72?15:0,q=(seed(x+192*y)-.5)*27;
  data.data.set([125+blend*34+sand+q,136+blend*27+q,85+blend*20+sand*.41+q,255],(x+y*192)*4);
 }
 ctx.putImageData(data,0,0);
 const tx=new T.CanvasTexture(c);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.colorSpace=T.SRGBColorSpace;
 const grass=mat('#d5c98f',.95);grass.map=tx;
 for(const m of [...terrain.filter(o=>o.name.includes('southern_ground')),turf]){
  m.updateMatrixWorld(true);const a=m.geometry.attributes.position,uv=[];
  for(let i=0;i<a.count;i++){
   const q=new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld);uv.push(q.x*.245,q.z*.245);
  }
  m.geometry=m.geometry.clone();m.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));m.material=grass;
 }
 gl.render(sc,cam);
 window.micaProof=()=>({view,pitches:3,rests:2,retainedPitchMatches:matched,retainedRestSamples:rest,newClearCrosschecks:rays,minimumFanAndFernBBoxMargin:+gap.toFixed(4),rootedPlacementCount:inst.length,localOrigin:W,triangles:gl.info.render.triangles});
 document.documentElement.dataset.mica='ready';
}
run().catch(e=>{document.getElementById('error').textContent=e.message;console.error(e)});
