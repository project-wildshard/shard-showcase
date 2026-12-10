import {finishStableTerminalBearing} from './stable-terminal-bearing.mjs';
import {stableReceivingCourses} from './working-street-joins.mjs';
import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';

const V=(x,y,z)=>new T.Vector3(x,y,z);
const C=hex=>new T.Color(hex);
const R=k=>{const u=Math.sin(k*87.71+12.19)*43758.54;return u-Math.floor(u);};

const plan=[
 {id:'court center', box:[-75.86,-66.60,-31.88,-19.22], step:[.31,.58], tint:'#8d8572', bed:'#625c4c', axis:'z'},
 {id:'court west threshold', box:[-76.91,-75.86,-31.88,-20.58], step:[.43,.71], tint:'#a09880', bed:'#665c48', axis:'x'},
 {id:'court east threshold', box:[-66.60,-65.10,-31.88,-21.02], step:[.46,.76], tint:'#a1977e', bed:'#645b49', axis:'x'},
 {id:'court alley', box:[-76.88,-43.98,-35.91,-32.07], step:[.30,.57], tint:'#817d6f', bed:'#615c50', axis:'x'},
 {id:'court throat', box:[-74.61,-68.31,-32.07,-31.88], step:[.09,.54], tint:'#68685b', bed:'#5f5747', axis:'x'},
 {id:'stable main link', box:[-31.02,-9.02,-36.73,-32.00], step:[.34,.64], tint:'#837f6a', bed:'#60584a', axis:'x'},
 {id:'stable cooling edge', box:[-28.05,-9.35,-37.82,-36.73], step:[.52,.81], tint:'#9b9079', bed:'#66594a', axis:'z'},
 {id:'stable service edge', box:[-29.83,-9.16,-32.00,-31.12], step:[.45,.73], tint:'#979079', bed:'#615746', axis:'z'},
];
const originalBounds=[
 {x:-75.57,z:-27.02,rx:1.27,rz:1.44},
 {x:-24.49,z:-32.06,rx:1.40,rz:1.04},
];
const withinFixtures=(x,z)=>originalBounds.some(p=>(Math.abs(x-p.x)<=p.rx&&Math.abs(z-p.z)<=p.rz));
const material=new T.MeshStandardMaterial({name:'West courts fitted setts',vertexColors:true,roughness:.87,side:T.FrontSide});
material.customProgramCacheKey=()=> 'w67-local-setts-v1';
material.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 courtSettsWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\ncourtSettsWorld=(modelMatrix*vec4(transformed,1.0)).xyz;');
 s.fragmentShader=`varying vec3 courtSettsWorld;
 float w67Hash(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+31.09);return fract((p.x+p.y)*p.x);}
 float w67Noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(w67Hash(i),w67Hash(i+vec2(1.,0.)),f.x),mix(w67Hash(i+vec2(0.,1.)),w67Hash(i+1.),f.x),f.y);}
 `+s.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 {
  vec2 p=courtSettsWorld.xz;
  float f=max(length(dFdx(p)),length(dFdy(p)));
  float matte=w67Noise(p*16.3)*.16+w67Noise(p*.73)*.19;
  float damp=1.-smoothstep(.22,.84,w67Noise(p*.53+vec2(-.81,.62)));
  float lime=(w67Noise(p*113.2)-.5)*(1.-smoothstep(.014,.048,f));
  diffuseColor.rgb*=.86+matte+.14*lime-.12*damp;
 }
 `);
};

function dressEnd({scene,base,floorY,terminalBearing}){
 const ray=new T.Raycaster(),east=V(1,0,0),original=[];
 base.traverse(o=>{if(o.isMesh&&o.visible)original.push(o);});
 function wallAt(z,y){
  ray.set(V(-11.6,y,z),east);ray.far=4.3;
  return ray.intersectObjects(original,false).find(h=>h.point.x>-9.70&&h.point.x< -6.8);
 }
 const z=-34.31;
 const refs=[-.76,0,.76].flatMap(off=>[.35,1.55,2.45].map(y=>wallAt(z+off,y)));
 if(refs.some(q=>!q))return {used:false,why:'End-wall support did not match original surface'};
 const [lo,hi]=[Math.min(...refs.map(q=>q.point.x)),Math.max(...refs.map(q=>q.point.x))];
 if(hi-lo>.24)return {used:false,why:'End-wall varies outside the stone recess allowance'};
 const y=floorY(lo-.54,z);
 if(y===null||y<-.08||y>.27)return {used:false,why:'Missing pavement where end-wall treatment would sit'};
 const m=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(lo-.022,y,z);
 const d=drafter(),s=C('#8f826a'),t=C('#665d49'),shadow=C('#463c2f'),oak=C('#645443');
 const B=(kind,w,h,k,x,py,pz,c)=>d.box(kind,w,h,k,x,py,pz,c,m);
 const shaped=(shape,k,c)=>d.add('limestone',prism(shape,-.025,k),c,m,.036);
 const width=2.06,half=width*.5,jamb=.20,crown=2.64,head=1.78;
 // A shallow, wall-mounted closed service alcove; it is not a doorway or collision change.
 d.add('oak',prism([[-.75,.18],[.75,.18],[.75,1.73],[.59,1.98],[.34,2.16],[0,2.24],[-.34,2.16],[-.59,1.98],[-.75,1.73]],.031,.066),shadow,m,.08);
 for(let j=0;j<11;j++){
  const x=(j-5)*.128;
  const h=1.74+.28*Math.sqrt(Math.max(0,1-(x/.75)**2));
  B('oak',.117,h,.055,x,.18+h*.5,.085,oak.clone().multiplyScalar(.79+.23*R(j+217)));
 }
 for(const side of [-1,1]){
  for(let j=0;j<6;j++){
   const u=side*(half-jamb*.51),fy=.17+j*.282,k=.206+.019*R(j*37+side);
   shaped([[u-.11,fy],[u+.095,fy+.01],[u+.112,fy+.066],[u+.105,fy+.263],[u-.104,fy+.256],[u-.12,fy+.191]],k,s.clone().multiplyScalar(.80+.32*R(j*9+side)));
  }
 }
 for(let i=0;i<13;i++){
  const a=.018+i*Math.PI/13,b=(i+1)*Math.PI/13-.018;
  const ring=i===6?1.067:.986+.046*R(i*21);
  shaped([[.749*Math.cos(a),head+.51*Math.sin(a)],[ring*Math.cos(a),head+.68*Math.sin(a)],
   [ring*Math.cos(b),head+.68*Math.sin(b)],[.749*Math.cos(b),head+.51*Math.sin(b)]],.215,s.clone().multiplyScalar(.79+.34*R(i*79)));
 }
 B('limestone',2.27,.16,.25,0,.13,.101,t);
 for(const side of [-1,1])B('iron',.72,.078,.066,side*.427,1.33,.139,C('#514d3c'));
 B('limestone',2.43,.133,.256,0,crown-.122,.061,s);
 const bearing=terminalBearing?finishStableTerminalBearing({d,t:m,floorY}):null;
 const mesh=new T.Group();mesh.name='Shallow terminal service recess on existing curtain wall';
 const emitted=d.attach(mesh);scene.add(mesh);
 return {used:true,...(bearing?{bearing}:{}),originalWallX:[lo,hi],floor:y,originalName:refs[4].object.name,height:crown,maximumVisualInsetIntoLane:.26,emitted};
}
export function fitCourtLinks({scene,base,lots,floorY,receivingStreets=false,terminalBearing=false}){
 const courses=receivingStreets?plan.flatMap(stableReceivingCourses):plan;
 const p=[],r=[];
 const pt=(q,c)=>{p.push(...q);r.push(c.r,c.g,c.b);};
 const triangle=(a,b,c,col)=>{
  const ux=b[0]-a[0],uz=b[2]-a[2],vx=c[0]-a[0],vz=c[2]-a[2];
  if(uz*vx-ux*vz<0)[b,c]=[c,b];pt(a,col);pt(b,col);pt(c,col);
 };
 // Cull original ground-bearing meshes to the eight plan rectangles.
 // Final route checks are still made against the caller's full source ray.
 const groundRay=new T.Raycaster(),groundDown=V(0,-1,0),groundOrigin=V(0,0,0),localFloor=[];
 base.traverse(o=>{
  if(!o.isMesh||!o.geometry)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.min.y>.63||b.max.y<-.37)return;
  if(plan.some(p=>b.min.x<=p.box[1]&&b.max.x>=p.box[0]&&b.min.z<=p.box[3]&&b.max.z>=p.box[2]))localFloor.push({mesh:o,b});
 });
 function sampleGround(x,z){
  if(!localFloor.length)return floorY(x,z);
  const objs=localFloor.filter(({b})=>x>=b.min.x-1e-5&&x<=b.max.x+1e-5&&z>=b.min.z-1e-5&&z<=b.max.z+1e-5).map(q=>q.mesh);
  groundRay.set(groundOrigin.set(x,.63,z),groundDown);groundRay.far=1.0;
  return groundRay.intersectObjects(objs,false)[0]?.point.y??null;
 }
 const lotKeep=(x,z)=>lots.some(l=>x>l.x0+.04&&x<l.x1-.04&&z>l.z0+.04&&z<l.z1-.04);
 const settle=(q,lift)=>{
  const [x,z]=q;
  if(withinFixtures(x,z)||lotKeep(x,z))return null;
  const y=sampleGround(x,z);
  return y===null||y<-.09||y>.28?null:[x,y+lift,z];
 };
 let rejected=0,maxLift=0;
 const receipts=[],probes=[];
 for(const [i,d] of courses.entries()){
  const i0=plan.indexOf(d); const stableIndex=i0>=0?i0:i;
  const [x0,x1,z0,z1]=d.box;
  const [U0,U1,V0,V1]=d.axis==='x'?[x0,x1,z0,z1]:[z0,z1,x0,x1];
  const xy=(u,v)=>d.axis==='x'?[u,v]:[v,u];
  const face=C(d.tint), mortar=C(d.bed);
  let count=0,beds=0;
  for(let v=V0,j=0;v<V1-.036;j++){
   const next=Math.min(V1,v+d.step[0]*(.91+.17*R(stableIndex*469+j*47)));
   for(let u=U0,k=0;u<U1-.055;k++){
    const key=stableIndex*3229+j*239+k*37;
    const end=Math.min(U1,u+d.step[1]*(k===0&&j%2?.54:.76+.54*R(key)));
    if(end-u<.082||next-v<.041){u=end;continue;}
    const a=u+.006,c=end-.006,b=v+.005,e=next-.005,bevel=Math.min(.032,(e-b)*.20,(c-a)*.16);
    const P=[[a+bevel,b],[c-bevel,b],[c,b+bevel],[c,e-bevel],[c-bevel,e],[a+bevel,e],[a,e-bevel],[a,b+bevel]];
    const cx=(a+c)*.5,cz=(b+e)*.5,middle=xy(cx,cz),lift=d.lift===undefined?.026+.012*R(key+1):d.lift-.004+.007*R(key+1);
    const center=settle(middle,lift);
    const lp=P.map(([x,z])=>settle(xy(x,z),.012));
    const hp=P.map(([x,z])=>settle(xy(x+.029*(cx-x),z+.038*(cz-z)),lift));
    const Q=[[u,v],[end,v],[end,next],[u,next]].map(([x,z])=>settle(xy(x,z),.008));
    if(Q.every(Boolean)){triangle(Q[0],Q[1],Q[2],mortar);triangle(Q[0],Q[2],Q[3],mortar);beds++;}
    if(!center||lp.some(q=>!q)||hp.some(q=>!q)){rejected++;u=end;continue;}
    const tone=face.clone().multiplyScalar(.82+.31*R(key+5));
    if(j===0||next>V1-.10)tone.multiplyScalar(.91);
    for(let f=0;f<8;f++){
      const n=(f+1)%8;
      triangle(center,hp[f],hp[n],tone.clone().multiplyScalar(.94+.10*R(key+f*13)));
      triangle(lp[f],hp[n],hp[f],tone.clone().multiplyScalar(.74));
      triangle(lp[f],lp[n],hp[n],tone.clone().multiplyScalar(.80));
    }
    if(j%4===1&&k%6===1)probes.push(middle);
    count++;maxLift=Math.max(maxLift,lift);u=end;
   }
   v=next;
  }
  receipts.push({id:d.id,box:d.box,stones:count,beds});
 }
 if(receipts.some(q=>q.stones<14))throw Error('Missing supported paving in court links '+JSON.stringify(receipts));
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3))
  .setAttribute('color',new T.Float32BufferAttribute(r,3));g.computeVertexNormals();
 const mesh=new T.Mesh(g,material);mesh.name='North Court and Stable Link walkable-surface art';mesh.receiveShadow=true;scene.add(mesh);
 const ray=new T.Raycaster(),down=V(0,-1,0);
 let checks=0;
 for(const [x,z] of probes){
  const y=floorY(x,z);ray.set(V(x,.64,z),down);
  const h=ray.intersectObject(mesh,false)[0];
  if(!h||h.point.y-y<.008||h.point.y-y>.043)throw Error('Visual stone diverged from original court floor');
  checks++;
 }
 const route=[];
 for(const [x0,x1,z0,z1] of [[-73,-70,-31,-21],[-73,-48,-34.3,-33.9],[-31,-9.3,-34.65,-33.8]]){
  for(let x=x0;x<=x1;x+=1.4)for(let z=z0;z<=z1;z+=.62){
   const v=floorY(x,z);if(v!==null&&!lotKeep(x,z))route.push([x,z,v]);
  }
 }
 return {visualOnly:true,receipts,originalPointChecks:route.length,visualLiftChecks:checks,maxLift,...(receivingStreets?{receivingStreets:true}:{}),leftAgainstOriginal:rejected,triangles:p.length/9,endWall:dressEnd({scene,base,floorY,terminalBearing})};
}
