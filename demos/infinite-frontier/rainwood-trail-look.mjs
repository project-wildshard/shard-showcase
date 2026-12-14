import * as T from 'three';
import {trailSegments,trailBounds} from './rainwood-trail-math.mjs';
import {rainwoodTrail} from './rainwood-trail-data.mjs';
import {groundAtWalk,hash,SEED} from './world.mjs';
import {tidalTimber} from './frontier-surface-craft.mjs';

export function coatRainwoodTrail(m){
 const previous=m.onBeforeCompile.bind(m),cache=m.customProgramCacheKey.bind(m),n=trailSegments.length;
 m.onBeforeCompile=s=>{
  previous(s);
  s.uniforms.contourTrail={value:trailSegments.map(p=>new T.Vector4(p.x,p.z,p.dx,p.dz))};
  s.fragmentShader='uniform vec4 contourTrail['+n+'];\n'+s.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   {
    vec2 uv=pFrontier.xz;
    if(uv.x>${trailBounds.loX.toFixed(1)}&&uv.x<${trailBounds.hiX.toFixed(1)}&&uv.y>${trailBounds.loZ.toFixed(1)}&&uv.y<${trailBounds.hiZ.toFixed(1)}){
     float best=50000.,along=0.;
     for(int j=0;j<${n};j++){
      vec4 seg=contourTrail[j];
      vec2 dp=uv-seg.xy;
      float f=clamp(dot(dp,seg.zw)/dot(seg.zw,seg.zw),0.,1.);
      vec2 p=dp-seg.zw*f;
      float h=dot(p,p);
      if(h<best){best=h;along=f*length(seg.zw);}
     }
     float d=sqrt(best),grain=fBm(uv*.448+vec2(13.,-49.));
     float edge=smoothstep(2.18,4.04,d+(grain-.50)*1.48);
     float rut=1.-smoothstep(.18,.64,abs(d-1.14)+(grain-.5)*.3);
     float humus=fBm(uv*.111-31.1);
     float grit=(lsN(uv*vec2(6.2,4.7))-.40)*(1.-smoothstep(.032,.37,max(length(dFdx(uv)),length(dFdy(uv)))));
     vec3 soil=mix(vec3(.123,.078,.051),vec3(.291,.216,.129),grain*.48+.47*humus);
     soil*=.91+.20*grit-.22*rut;
     diffuseColor.rgb=mix(diffuseColor.rgb,soil,(1.-edge)*.87);
     roughnessFactor=mix(roughnessFactor,.91-.16*humus,(1.-edge)*.77);
    }
   }
  `);
 };
 m.customProgramCacheKey=()=>cache()+':rainwood-contour-road:'+n;
 return m;
}

const wood=tidalTimber(new T.MeshStandardMaterial({color:'#65503a',roughness:.90}),{abrasion:.88});
const tint=new T.MeshStandardMaterial({color:'#567871',roughness:.66,metalness:.26});
const metal=new T.MeshStandardMaterial({color:'#917443',roughness:.62,metalness:.49});
const highlight=new T.MeshBasicMaterial({color:'#e7ce81'});
const V=(a,b,c)=>new T.Vector3(a,b,c);
function twig(root,a,b,r,m){
 const d=b.clone().sub(a),o=new T.Mesh(new T.CylinderGeometry(r*.93,r,d.length(),8),m);
 o.position.copy(a.clone().addScaledVector(d,.5));o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());o.castShadow=true;root.add(o);return o;
}
function signTexture(title,sub) {
 if(typeof document==='undefined')return null;
 const c=document.createElement('canvas');c.width=540;c.height=210;const ctx=c.getContext('2d');
 const g=ctx.createLinearGradient(0,0,0,210);g.addColorStop(0,'#695640');g.addColorStop(1,'#39362c');ctx.fillStyle=g;ctx.fillRect(0,0,540,210);
 ctx.strokeStyle='#987d53';ctx.lineWidth=7;ctx.strokeRect(13,13,514,184);
 ctx.strokeStyle='#65503b';ctx.lineWidth=1.25;
 for(let j=0;j<105;j++){
  const rng=(x)=>hash(x,j,SEED+3709),X=rng(41)*540,y=rng(83)*210;
  ctx.beginPath();ctx.moveTo(X,y);ctx.bezierCurveTo(X+20,y-2,X+64,y+2,X+141,y+rng(117)*4);ctx.stroke();
 }
 ctx.textAlign='center';ctx.fillStyle='#e9dcb7';ctx.font='600 55px Georgia,serif';ctx.fillText(title,267,104);
 ctx.fillStyle='#bcae86';ctx.font='600 26px system-ui,sans-serif';ctx.fillText(sub,270,154);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}
let signs=null;
export function buildRainwoodTrailMarks(){
 const root=new T.Group();root.name='Rainwood trail posts and distance plates';
 if(!signs)signs=[signTexture('FOGROOT','FOREST PATH'),signTexture('RAINWOOD','THREADBRIDGE')];
 const forwardMat=new T.MeshStandardMaterial({map:signs[0],color:'#e4d4b6',roughness:.85});
 const backwardMat=new T.MeshStandardMaterial({map:signs[1],color:'#e5d5b7',roughness:.85});
 for(const [i,[x,z]] of rainwoodTrail.entries()){
  if(i%2!==0&&i!==rainwoodTrail.length-1)continue;
  const target=rainwoodTrail[i===rainwoodTrail.length-1?i-1:i+1],yaw=Math.atan2(target[0]-x,target[1]-z),
   d=i===rainwoodTrail.length-1?-4.1:4.1,X=x+Math.cos(yaw)*d,Z=z-Math.sin(yaw)*d,y=groundAtWalk(X,Z);
  const sign=new T.Group();sign.position.set(X,y,Z);sign.rotation.y=yaw;root.add(sign);
  for(const side of [-.43,.43])twig(sign,V(side,-.28,0),V(side+.029,1.76,.026),.082,wood);
  const plate=new T.Mesh(new T.BoxGeometry(1.81,.71,.095),[wood,wood,wood,wood,forwardMat,backwardMat]);
  plate.position.set(0,1.313,.037);plate.castShadow=true;sign.add(plate);
  const pin=new T.Mesh(new T.ConeGeometry(.116,.18,8),metal);
  pin.position.set(.45,1.81,-.009);sign.add(pin);
  const bell=new T.Mesh(new T.CylinderGeometry(.055,.079,.20,8),highlight);
  bell.position.set(-.54,.94,.02);sign.add(bell);
  const socket=new T.Mesh(new T.CylinderGeometry(.083,.11,.075,8),tint);
  socket.position.set(-.53,1.077,.017);sign.add(socket);
 }
 return {root,receipt:{postedWaypoints:Math.ceil(rainwoodTrail.length/2),segments:trailSegments.length}};
}
