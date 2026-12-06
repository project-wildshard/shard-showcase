import * as T from 'three';

const V=(x,y,z)=>new T.Vector3(x,y,z);
const C=x=>new T.Color(x);
const R=k=>{const u=Math.sin(k*78.233+5.21)*43758.5453;return u-Math.floor(u);};
const plantings=[
 // All six stems sit behind the first walkable verge, on the original meadow.
 [-46.9,68.15,4.5,3.05,1],[-50.2,74.3,5.6,3.25,0],[-47.0,84.5,5.1,2.63,0],
 [-25.3,67.9,4.7,2.92,1],[-21.8,75.4,5.9,3.34,0],[-25.6,84.5,4.4,2.72,1],
];
const greens=['#515c3a','#606e3e','#6d7a49','#747c4b','#89935e','#65774d','#95a071'].map(C);
const sedges=['#6c7244','#7b8250','#8c8c55','#9a9761','#65724b','#9d945d'].map(C);
const hill=[-56,-16,61.2,89.5];
const originalName=m=>String(m?.name??'').split(' · ')[0];

function meadowFinish(base){
 const changed=[],muted=new Map();
 base.traverse(o=>{
  const old=o.material;
  if(!o.isMesh||!old||!/^(RANGE LAND (grass|palegrass|moss)|meadow)$/i.test(originalName(old)))return;
  let m=muted.get(old);
  if(!m){
   m=old.clone();
   m.customProgramCacheKey=()=> 'range-gate-meadow-66-v1/'+old.customProgramCacheKey();
   const prev=old.onBeforeCompile.bind(old);
   m.onBeforeCompile=(s,r)=>{
    prev(s,r);
    s.vertexShader='varying vec3 rangeMeadow;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nrangeMeadow=(modelMatrix*vec4(transformed,1.0)).xyz;');
    s.fragmentShader=`
     varying vec3 rangeMeadow;
     float rmHash(vec2 p){p=fract(p*vec2(.1031,.1257));p+=dot(p,p.yx+31.7);return fract((p.x+p.y)*p.x);}
     float rmNoise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
      return mix(mix(rmHash(i),rmHash(i+vec2(1.,0.)),u.x),mix(rmHash(i+vec2(0.,1.)),rmHash(i+1.),u.x),u.y);}
     `+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      {
      vec2 p=rangeMeadow.xz;
      float broad=rmNoise(p*.31), tufts=rmNoise(p*1.75), edge=abs(p.x+36.0);
      float footprint=smoothstep(-56.,-51.,p.x)*(1.-smoothstep(-21.,-16.,p.x))*smoothstep(61.,63.,p.y)*(1.-smoothstep(86.,89.5,p.y));
      float roll=1.-smoothstep(6.6,9.5,edge+1.2*(broad-.5));
      vec3 wet=vec3(.125,.141,.066),summer=vec3(.268,.276,.137),sand=vec3(.294,.263,.171);
      vec3 green=mix(wet,summer,.63*broad+.37*tufts);
      green=mix(green,sand,roll*.88);
      float d=max(length(dFdx(p)),length(dFdy(p))),micro=rmNoise(p*72.)*(1.-smoothstep(.014,.040,d));
      green*=.86+.24*tufts+.18*micro;
      float pedestrianCrossing=(1.-smoothstep(1.97,2.28,abs(p.y-80.0)))*smoothstep(-56.,-53.,p.x)*(1.-smoothstep(-21.,-19.,p.x));
      diffuseColor.rgb=mix(diffuseColor.rgb,green,footprint*.98*(1.-pedestrianCrossing));
      }
     `);
   };
   muted.set(old,m);
  }
  o.material=m;changed.push(o.name);
 });
 return changed;
}

export function rebuildRangeVerge({scene,base,floorY}){
 const ray=new T.Raycaster(), down=V(0,-1,0),top=V(0,0,0);
 const surfaces=[];
 base.traverse(o=>{
  if(!o.isMesh)return;
  if(/^(RANGE LAND (grass|palegrass|moss|pathstone|light|sand)|meadow)$/i.test(originalName(o.material)))surfaces.push(o);
 });
 if(!surfaces.length)throw Error('Missing original Range verge support mesh');
 const support=(x,z)=>{
  if(Math.abs(x+36)<6.20||z<61.1||z>89.3)return null;
  // Exact stone crosswalk and east return from the canonical Range footprint.
  if(z>77.4&&z<82.55)return null;
  if(z>79.75&&x>-25.15&&x< -20.85)return null;
  ray.set(top.set(x,.45,z),down);ray.far=.76;
  const hits=ray.intersectObjects(surfaces,false);
  const h=hits.sort((a,b)=>{
   const dy=b.point.y-a.point.y;
   return Math.abs(dy)>1e-4?dy:Number(/^meadow/i.test(a.object.material.name))-Number(/^meadow/i.test(b.object.material.name));
  })[0];
  if(h&&/^RANGE LAND (pathstone|light|sand)$/i.test(originalName(h.object.material)))return null;
  const y=h?.point.y??floorY(x,z);
  return y!==null&&y>-.11&&y<.115?y:null;
 };
 const coords={wood:[],canopy:[],grass:[]},colors={wood:[],canopy:[],grass:[]};
 const tri=(bin,a,b,c,tone)=>{
  for(const p of [a,b,c]){coords[bin].push(p.x,p.y,p.z);colors[bin].push(tone.r,tone.g,tone.b);}
 };
 const twig=(a,b,lower,upper,k)=>{
  const n=b.clone().sub(a).normalize(),u=new T.Vector3().crossVectors(n,V(1,.13,0)).normalize(),w=new T.Vector3().crossVectors(n,u).normalize();
  const sides=7;
  for(let i=0;i<sides;i++){
   const angle=(i/sides)*Math.PI*2,after=((i+1)/sides)*Math.PI*2;
   const dir=q=>u.clone().multiplyScalar(Math.cos(q)).addScaledVector(w,Math.sin(q));
   const d=dir(angle),e=dir(after),q1=a.clone().addScaledVector(d,lower),q2=a.clone().addScaledVector(e,lower),q3=b.clone().addScaledVector(e,upper),q4=b.clone().addScaledVector(d,upper);
   const brown=C('#554938').multiplyScalar(.76+.52*R(k+11*i));
   tri('wood',q1,q2,q3,brown);tri('wood',q1,q3,q4,brown);
  }
 };
 const blade=(p,length,width,a,lean,tone,bin='grass')=>{
  const u=V(Math.cos(a),0,Math.sin(a)),v=V(-u.z,0,u.x);
  const l=p.clone().addScaledVector(u,-width),r=p.clone().addScaledVector(u,width);
  const m=p.clone().addScaledVector(v,lean*.49).add(V(0,length*.56,0));
  const q=p.clone().addScaledVector(v,lean).add(V(0,length,0));
  tri(bin,l,r,m,tone.clone().multiplyScalar(.82));
  tri(bin,l,m,q,tone);tri(bin,r,q,m,tone.clone().multiplyScalar(1.12));
 };
 const leaf=(centre,a,size,tilt,tone)=>{
  const u=V(Math.cos(a),tilt,Math.sin(a)).normalize().multiplyScalar(size);
  const v=V(-Math.sin(a),.30,Math.cos(a)).multiplyScalar(size*.48);
  const [base,tip,left,right]=[centre.clone().sub(u),centre.clone().add(u),centre.clone().add(v),centre.clone().sub(v)];
  const ridge=centre.clone().add(V(0,size*.14,0));
  tri('canopy',base,left,ridge,tone);tri('canopy',left,tip,ridge,tone);
  tri('canopy',tip,right,ridge,tone.clone().multiplyScalar(.91));tri('canopy',right,base,ridge,tone.clone().multiplyScalar(.88));
 };
 let leafCount=0;
 const trees=[];
 for(const [i,[px,pz,h,r,fork]] of plantings.entries()){
  let point=null;
  for(let j=0;j<20;j++){
   const a=j*2.399963,dis=j*.083,x=px+Math.cos(a)*dis,z=pz+Math.sin(a)*dis;
   const y=support(x,z);
   if(y!==null){point=V(x,y,z);break;}
  }
  if(!point)throw Error('Cannot ground Range Verge tree '+i);
  const x=point.x,y=point.y,z=point.z,k=i*641+75;
  if(Math.abs(x+36)-r<6.15)throw Error('Tree entering the protected 12m open route');
  const mid=V(x+.16*(i%2?-1:1),y+h*.46,z-.13);
  const high=V(x+.32*(i%2?-1:1),y+h*.79,z-.31);
  twig(point,mid,.205,.133,k);twig(mid,high,.135,.062,k+4);
  for(let j=0;j<14;j++){
   const seed=k*179+j*103,a=j*2.399963+R(seed)*.73;
   const out=r*(.29+.40*R(seed+3)), spread=r*(.25+.12*R(seed+9));
   const from=mid.clone().lerp(high,.05+.68*R(seed+13));
   const c=V(x+Math.cos(a)*out,y+h*(.59+.5*R(seed+7))+fork*.17,z+Math.sin(a)*out);
   const elbow=from.clone().lerp(c,.59).add(V(0,.18,0));
   twig(from,elbow,.055,.031,seed);twig(elbow,c,.033,.012,seed+13);
   for(let n=0;n<121;n++){
    const q=seed*19+n*43,angle=n*2.399963+.23*R(q),rr=spread*Math.cbrt(R(q+7));
    const off=2*R(q+11)-1,horizontal=Math.sqrt(1-off*off);
    const p=V(c.x+Math.cos(angle)*rr*horizontal,c.y+off*rr*.82,c.z+Math.sin(angle)*rr*horizontal);
    if(Math.abs(p.x+36)<6.15)continue;
    const shade=.76+.23*R(q+15)+(.11*off);
    const green=greens[Math.floor(R(q+31)*greens.length)].clone().multiplyScalar(shade);
    leaf(p,angle,.090+.093*R(q+51),.36*(R(q+87)-.5),green);
    leafCount++;
   }
  }
  trees.push({center:point.toArray(),height:h,spread:r});
 }
 const strips=[[-48.9,-42.35,62.5,86.8],[-29.65,-23.15,62.6,86.7]];
 let tufts=0;
 for(const [i,[x0,x1,z0,z1]] of strips.entries()){
  for(let n=0;n<1175;n++){
   const k=i*7921+n*67,x=x0+(x1-x0)*R(k),z=z0+(z1-z0)*R(k+4);
   // Break up the placement into clustered dry stands and bare soil.
   const shade=.34*Math.sin(x*1.08+z*.73)+.23*Math.sin(z*1.38-x*.61)+.44;
   if(R(k+12)>shade+.12)continue;
   const y=support(x,z);if(y===null)continue;
   const p=V(x,y-.005,z),height=.10+.30*R(k+19);
   for(let j=0;j<4;j++){
    const q=k+j*73,a=j*2.399963+R(q+7),tint=sedges[Math.floor(R(q+13)*sedges.length)];
    blade(p,height*(.7+.38*R(q+2)),.012+.018*R(q+9),a,height*(.38+.33*R(q+11)),tint);
   }
   tufts++;
  }
 }
 const draws=[];
 for(const key of Object.keys(coords)){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(coords[key],3))
   .setAttribute('color',new T.Float32BufferAttribute(colors[key],3));
  g.computeVertexNormals();
  const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.94,side:T.DoubleSide}));
  mesh.name='Range Gate south approach '+key;mesh.receiveShadow=true;mesh.castShadow=key!=='grass';
  scene.add(mesh);draws.push({key,triangles:coords[key].length/9});
 }
 const guard=[];
 for(let z=60;z<=89;z++)for(const offset of [-5.8,-3.5,0,3.5,5.8]){
  const n=floorY(-36+offset,z);if(n===null)throw Error('Route floor missing at Range Gate');
  guard.push(n);
 }
 return {visualOnly:true,originalRangeLookoutPath:true,vergeBounds:hill,vegetatedStrips:strips,trees,leafCount,tufts,draws,routeSupport:guard.length,materialMeshes:meadowFinish(base)};
}
