import * as T from 'three';
const V=(...x)=>new T.Vector3(...x),C=x=>new T.Color(x);
const R=(i,j=0)=>{const n=Math.sin(i*93.661+j*41.517+.1)*32617.819;return n-Math.floor(n);};
const loc=[[-42.812,-72.08],[-29.224,-72.08]];
const tex=`
float swH(vec2 v){vec3 q=fract(v.xyx*vec3(.1031,.10373,.13783));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float swN(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(swH(i),swH(i+vec2(1.,0.)),f.x),mix(swH(i+vec2(0.,1.)),swH(i+1.),f.x),f.y);}
`;
const weather=`
 vec3 e=-vViewPosition;
 vec3 r=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
 vec3 n=abs(normalize(cross(dFdx(r),dFdy(r))));
 vec2 p=n.x>n.z?r.zy:r.xy;
 float v=max(length(dFdx(p)),length(dFdy(p)));
 float damp=(1.-smoothstep(.03,.51,r.y))*(.34+.61*swN(p*2.33));
 float marks=swN(vec2(p.x*.91,p.y*25.6)),run=swN(vec2(p.x*.69,p.y*9.28));
 float few=swN(vec2(p.x*3.21,p.y*43.47))*(1.-smoothstep(.009,.085,v));
 float sunwashed=smoothstep(.26,.78,swN(p*vec2(.84,3.88)));
 vec3 wood=mix(vec3(.177,.118,.068),vec3(.358,.265,.154),.24+.55*run+.16*marks);
 vec3 lime=mix(vec3(.380,.354,.275),vec3(.568,.521,.429),.22+.57*marks);
 vec3 color=mix(wood,lime,.18+.44*sunwashed);
 diffuseColor.rgb=mix(color,color*vec3(.65,.73,.63),.57*damp)*(.84+.14*marks+.12*few);
 roughnessFactor=.88-.09*damp;
`;
function rock(dst,x,y,z,w,h,d,k){
 const cham=Math.min(w,d)*(.12+.06*R(k,3));
 const profile=[[-w/2+cham,-d/2],[w/2-cham,-d/2],[w/2,-d/2+cham],[w/2,d/2-cham],[w/2-cham,d/2],[-w/2+cham,d/2],[-w/2,d/2-cham],[-w/2,-d/2+cham]];
 const r=k%2===0?1:-1,G=[C('#777365'),C('#aaa08a'),C('#8a7c66'),C('#9e927d')],nom=G[k%G.length];
 const levels=[[-h*.50,.84],[-h*.37,1],[h*.38,1],[h*.5,.85]];
 const rings=levels.map(([a,s],j)=>profile.map(([u,v],i)=>V(x+u*s+.020*r*(R(k+i,1)-.5),y+a+(R(k+i,2)-.5)*h*.08,z+v*s+.025*(R(i,4+k)-.5))));
 const tri=(a,b,c,i)=>{
  const tone=nom.clone().multiplyScalar(.82+.27*R(k,i));
  for(const u of [a,b,c]){dst.p.push(...u.toArray());dst.c.push(...tone.toArray());}
 };
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){
  const m=(i+1)%8,a=rings[j],b=rings[j+1];
  tri(a[i],b[i],b[m],i+j*8);tri(a[i],b[m],a[m],i+j*8+3);
 }
 for(let i=1;i<7;i++){tri(rings[3][0],rings[3][i+1],rings[3][i],42+i);tri(rings[0][0],rings[0][i],rings[0][i+1],55+i);}
}
export function buildStablePaddockThreshold({scene,base}){
 const swaps=[],mats=new Map();
 base.traverse(o=>{
  if(!o.isMesh||!/^Paddockchute_fence_/.test(o.name)||!/^Whitewash(?: |$)/.test(o.material.name))return;
  const old=o.material;
  if(!mats.has(old.uuid)){
   const f=old.clone(); f.customProgramCacheKey=()=>old.customProgramCacheKey()+'/stable-paddock-threshold-v1';
   f.onBeforeCompile=(s,ren)=>{old.onBeforeCompile(s,ren);s.fragmentShader=tex+s.fragmentShader.replace('#include <metalnessmap_fragment>',`{${weather}}\n#include <metalnessmap_fragment>`);};
   mats.set(old.uuid,f);
  }
  swaps.push([o,o.geometry,old,mats.get(old.uuid)]);
 });
 if(swaps.length<120)throw Error('Expected complete native paddock rail dressing');
 const root=new T.Group();root.name='Paddock entrance ashlar piers and aged field rails';
 const d={p:[],c:[]};
 let stones=0;
 for(const [k,[x,z]] of loc.entries()){
  rock(d,x,.107,z,1.04,.215,.998,k+31);stones++;
  for(let i=0;i<9;i++){
   const y=.317+i*.213,j=k*102+i*17;
   if(i%2){
    for(const a of [-1,1]){rock(d,x+a*.221,y,z,.441,.205,.830,i+k*102+(a+1)*7);stones++;}
   }else{
    for(const a of [-1,1]){rock(d,x,y,z+a*.206,.875,.202,.404,i+k*112+(a+1)*13);stones++;}
   }
  }
  rock(d,x,2.167,z,1.045,.182,1.001,k+76);
  rock(d,x,2.30,z,.863,.126,.851,k+103);stones+=2;
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(d.p,3)).setAttribute('color',new T.Float32BufferAttribute(d.c,3));
 g.computeVertexNormals();
 const piers=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.92}));
 piers.name='Offset hand-set stone piers';piers.castShadow=true;piers.receiveShadow=true;root.add(piers);
 scene.add(root);
 const toggle=on=>{for(const [o,geo,old,paint] of swaps){if(o.geometry!==geo)throw Error('Native paddock fence geometry changed');o.material=on?paint:old;}root.visible=!!on;};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,nativeRailMeshes:swaps.length,nativeMaterialSlots:mats.size,piers:loc,stones,protectedRouteInterval:[-42,-30]}};
}
