import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';
const V=(...v)=>new T.Vector3(...v), C=s=>new T.Color(s), L=T.MathUtils.lerp, S=T.MathUtils.smoothstep;
const R=k=>{const v=Math.sin(k*77.35+16.18)*43691.355;return v-Math.floor(v);};

function bankPlant(d,x,z,y,seed,scale=1){
 const bark=C('#4d4a38'), leaves=['#566442','#66714b','#7c8051','#908958','#75815a'].map(C);
 const root=V(x,y-.059,z), height=(1.66+.66*R(seed))*scale, lean=(R(seed+18)-.5)*.74*scale;
 const center=V(x+lean,y+height*.62,z+.26*scale);
 const stem=(a,b,q,w,k)=>{
  const path=new T.CatmullRomCurve3([a,a.clone().lerp(b,.34).add(V(.12*R(k),.013,-.08)),a.clone().lerp(b,.65),b]);
  const tube=new T.TubeGeometry(path,6,1,6,false),p=tube.attributes.position;
  for(let i=0;i<=6;i++){
   const v=path.getPointAt(i/6),t=L(q,w,i/6)*scale;
   for(let j=0;j<=6;j++){
    const n=i*7+j,o=V().fromBufferAttribute(p,n).sub(v).multiplyScalar(t).add(v);p.setXYZ(n,o.x,o.y,o.z);
   }
  }
  p.needsUpdate=true;tube.computeVertexNormals();d.add('oak',tube,bark.clone().multiplyScalar(.84+.22*R(k+1)),null,.018,k);
 };
 stem(root,center,.071,.038,seed);
 for(let i=0;i<9;i++){
  const k=seed+i*113,a=i*2.39996+R(k),r=(.32+.42*R(k+11))*scale,h=.5+.48*R(k+23);
  const start=root.clone().lerp(center,.53+.39*R(k+7));
  const end=V(x+lean*.8+Math.cos(a)*r,y+height*h,z+Math.sin(a)*r*.91);
  stem(start,end,.027,.007,k);
  const positions=[],indices=[];
  for(let j=0;j<22;j++){
   const n=k+j*139,az=j*2.39996+R(n),f=R(n+23);
   const px=end.x+Math.cos(az)*(.07+f*.30)*scale,pz=end.z+Math.sin(az)*(.07+f*.27)*scale;
   const py=end.y+(-.045+.32*(R(n+43)-.32))*scale;
   const H=(.11+.15*R(n+3))*scale,W=(.061+.053*R(n+9))*scale,c=Math.cos(az),s=Math.sin(az),o=positions.length/3;
   positions.push(px-c*H,py-.025,pz-s*H,px-s*W,py+.033,pz+c*W,px,py+.075,pz,px+s*W,py-.010,pz-c*W,px+c*H,py+.058,pz+s*H);
   for(const [a,b,c] of [[0,1,2],[0,2,3],[1,4,2],[4,3,2]])indices.push(o+a,o+b,o+c,o+a,o+c,o+b);
  }
  d.add('tile',surf(positions,indices),leaves[(i+Math.floor(seed))%leaves.length],null,.072,k);
 }
 return height;
}

const bankLines=[
 {side:-1,z:[74.8,85.5],edge:[6.36,6.23],width:2.44,key:290},
 {side:1,z:[76.9,88.5],edge:[6.24,6.40],width:1.88,key:710},
];
function parkSection(d,floorY,style){
 const bed=C('#5d654b'),stone=C('#8c826c'),shadow=C('#676857'),gravel=C('#898376');
 const ground=(x,z)=>{const y=floorY(x,z);return y===null||y<-.05||y>.042?null:y;};
 const groups=[];
 for(const a of bankLines){
  const edge=t=>L(...a.edge,t)+.13*Math.sin(t*7+a.key)+.24*Math.sin(t*3.1416)**2;
  const xz=(t,w)=>[-95+a.side*(edge(t)+w),L(...a.z,t)];
  let placed=0,maxHeight=0;
  if(style!=='stone'){
   const mesh=[],indices=[],known=[];
   const M=32,N=8;
   for(let i=0;i<=M;i++)for(let j=0;j<=N;j++){
    const t=i/M,s=j/N,[x,z]=xz(t,s*a.width),g=ground(x,z);
    known.push(g!==null);
    const gain=S(t,0,.25)*(1-S(t,.74,1))*Math.sin(Math.PI*s)**1.6;
    const y=(g??0)+.007+(g===null?0:gain)*(.32+.42*R(a.key+i*3+j)+.10*Math.sin(t*13.6));
    mesh.push(x,y,z);if(g!==null)maxHeight=Math.max(maxHeight,y-g);
   }
   for(let i=0;i<M;i++)for(let j=0;j<N;j++){
    const n=i*(N+1)+j;
    if(![n,n+1,n+N+1,n+N+2].every(q=>known[q]))continue;
    indices.push(...(a.side===1?[n,n+N+1,n+1,n+N+1,n+N+2,n+1]:[n,n+1,n+N+1,n+N+1,n+1,n+N+2]));
   }
   d.add('road',surf(mesh,indices),bed,null,.016,a.key);
   for(let i=0;i<8;i++){
    const k=a.key+37*i,t=.17+i*.092+.023*R(k),s=1.43+.33*R(k+1),[x,z]=xz(t,s),g=ground(x,z);
    if(g===null)continue;
    maxHeight=Math.max(maxHeight,bankPlant(d,x,z,g+.24,k)+.36);placed++;
   }
  }else{
   // An expanding masonry cheek on each verge, not a fence across the gate.
   // Faces shift per joint; the top courses terminate in supported seat caps.
   const courses=a.side===-1?4:3;
   for(let j=0;j<courses;j++)for(let i=0,n=21;i<n;i++){
    const k=a.key+i*319+j*113;
    const t=(i+(j%2)*.38)/n,u=Math.min(1,t+(.87+.16*R(k))/n);
    if(u<=t)continue;
    const tap=S(t,0,.24)*(1-S(t,.83,1));
    const w=.27+.43*tap;
    const A=xz(t,.32+j*.052),B=xz(u,.32+j*.052);
    const ga=ground(...A),gb=ground(...B);
    if(ga===null||gb===null)continue;
    const H=.20+.103*tap,g=(ga+gb)*.5-.013;
    const dz=B[1]-A[1],dx=B[0]-A[0],len=Math.hypot(dx,dz);
    const dir=Math.atan2(dz,-dx);
    const T0=new T.Matrix4().makeRotationY(dir).setPosition((A[0]+B[0])*.5,g+j*H,(A[1]+B[1])*.5);
    const t1=.049+.031*R(k+1);
    const ring=[[-len/2,0],[len/2-.042,.013],[len/2,.074],[len/2-.040,H-.013],[-len/2+.025,H],[-len/2,.102]];
    d.add('limestone',prism(ring,-w*.49,w*.47-t1),stone.clone().lerp(shadow,R(k+15)*.75).multiplyScalar(.86+.22*R(k+17)),T0,.021,k);
    if(j===courses-1&&tap>.20){
     d.add('limestone',prism([[-len/2-.024,H],[len/2+.013,H+.008],[len/2-.025,H+.102],[-len/2+.046,H+.118]],-w*.57,w*.59),gravel.clone().multiplyScalar(.88+.25*R(k+33)),T0,.018,k+35);
    }
    if(j===0)placed++;
    maxHeight=Math.max(maxHeight,(j+1)*H+.112);
   }
  }
  groups.push({side:a.side,beginZ:a.z[0],endZ:a.z[1],placed,maxHeight});
 }
 if(groups.some(x=>x.placed<5))throw Error('Park sections did not retain sufficient original support');
 if(style==='grove'){
  // The little shrubs vanish at player height through the narrow lens. Two
  // offset older trees create full height silhouettes outside the route.
  for(const [x,z,k,b] of [[-105.2,96.3,612,2.58],[-85.1,98.9,891,2.62]]){
   const y=ground(x,z);
   if(y===null)throw Error('Park grove tree has no native bed '+[x,z]);
   const H=bankPlant(d,x,z,y,k,b);
   groups.push({side:Math.sign(x+95),beginZ:z,endZ:z,placed:1,maxHeight:H+.13,highCanopy:true});
  }
 }
 return groups;
}

const stableShader=`
varying vec3 landingPosition;
float ldHash(vec2 p) {
 p=fract(p*vec2(.1031,.1237));p+=dot(p,p+31.49);
 return fract(p.x*p.y);
}
float ldNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(ldHash(i),ldHash(i+vec2(1.,0.)),f.x),
  mix(ldHash(i+vec2(0.,1.)),ldHash(i+vec2(1.,1.)),f.x),f.y);
}
`;
function stableStoneLanding(scene,base){
 const donors=new Set();
 base.traverse(o=>{if(o.isMesh&&/Stable.to.paddock.approach|Stable.Lane.exact.12/i.test(o.name))donors.add(o);});
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.material?.isMeshStandardMaterial||o.material.transparent||!/road|paving|threshold|landing|wheel|apron/i.test([o.name,o.parent?.name].join(' ')))return;
  const b=new T.Box3().setFromObject(o,true);
  if(b.min.y>=-.13&&b.max.y<=.17&&b.max.x> -41.35&&b.min.x< -30.75&&b.min.z< -52&&b.max.z> -66.4)donors.add(o);
 });
 const maps=new Map();
 for(const o of donors){
  const old=o.material;if(!old?.isMeshStandardMaterial)continue;
  if(!maps.has(old)){
   const m=old.clone();
   m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/stable-landing-wheel-ruts-v1';
   m.onBeforeCompile=(s,r)=>{
    old.onBeforeCompile.call(old,s,r);
    s.vertexShader='varying vec3 landingPosition;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
      '#include <worldpos_vertex>\n landingPosition=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=stableShader+'\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     {
      vec2 p=landingPosition.xz;
      float mass=ldNoise(p*vec2(.57,.39));
      float use=smoothstep(-66.6,-63.9,p.y)*(1.-smoothstep(-55.9,-51.3,p.y))*
        (1.-smoothstep(3.4,5.08,abs(p.x+36.07+.32*(mass-.5))))*(1.-smoothstep(.095,.181,landingPosition.y));
      float turn=p.x+36.07+.20*sin(p.y*.37)+.19*(mass-.5);
      float wheel=(1.-smoothstep(.14,.69,abs(abs(turn)-1.05)))*(.46+.41*ldNoise(p*vec2(1.27,.63)));
      float edge=smoothstep(1.79,3.35,abs(turn));
      float outcrop=.21*ldNoise(p*24.)+.79*ldNoise(p*3.91);
      vec3 prev=diffuseColor.rgb;
      vec3 stone=prev*mix(vec3(.61,.67,.64),vec3(.97,.93,.81),outcrop);
      stone=mix(stone,prev*vec3(.69,.56,.43),edge*.66*mass);
      stone=mix(stone,prev*vec3(.91,.85,.72),wheel*.83);
      diffuseColor.rgb=mix(prev,stone,use*.84);
      roughnessFactor-=min(max(roughnessFactor-.52,0.),use*(.05+.09*wheel));
     }`);
   };
   maps.set(old,m);
  }
  o.material=maps.get(old);
 }
 if(donors.size<2)throw Error('Stable landing survey did not find original floor');
 return {floorSlots:donors.size,variantCount:maps.size,materialOnly:true};
}

export function rebuildGateLandingSilhouettes({scene,base,floorY,style}){
 if(!['coppice','stone','grove'].includes(style))throw Error('Unrecognized Park landing study');
 const draft=drafter(),g=new T.Group();g.name='Park gate approach · '+style;
 const sections=parkSection(draft,floorY,style),batches=draft.attach(g);
 scene.add(g);
 const stable=stableStoneLanding(scene,base);
 return {style,sections,stable,triangles:Object.values(batches).reduce((a,b)=>a+b,0),aperture:12.2,collisionUnchanged:true};
}
