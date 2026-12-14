import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), C=x=>new T.Color(x), TAU=2*Math.PI;
const mix=T.MathUtils.lerp, soften=T.MathUtils.smoothstep;
const rnd=(a,b)=>{const n=Math.sin(a*103.211+b*173.853+14.85)*43756.164;return n-Math.floor(n);};
const families=[
 [-61,-53,14,30],[-48,-43,25,44],[-27,-16,17,32],[-4,6,24,43],[33,49,20,38],[62,74,26,42],
];
const hues=['#405438','#536640','#687348','#7c8756','#98a56c'].map(C);
function weather(old){
 const m=old.clone();m.customProgramCacheKey=()=>old.customProgramCacheKey()+'|shardbreak-weather-cut-stone-1';
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const a='#include <begin_vertex>',b='#include <normal_fragment_maps>';
  const varying='varying vec3 hoodRockP;\n';
  s.vertexShader=varying+s.vertexShader.replace(a,a+'\nhoodRockP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=varying+`
  float hoodH(vec2 q){vec3 a=fract(q.xyx*vec3(.1141,.0967,.1327));a+=dot(a,a.yzx+31.45);return fract((a.x+a.y)*a.z);}
  float hoodN(vec2 p){vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hoodH(a),hoodH(a+vec2(1,0)),f.x),mix(hoodH(a+vec2(0,1)),hoodH(a+1.),f.x),f.y);}
  `+s.fragmentShader.replace(b,b+`
  {
   vec3 p=hoodRockP;
   vec3 n=normalize(cross(dFdy(p),dFdx(p)));
   float nx=abs(n.x),ny=abs(n.y),nz=abs(n.z);
   vec2 scale=vec2(p.z+p.x*.54,p.y);
   float broad=hoodN(vec2(scale.x*.077,scale.y*.106));
   float crack=hoodN(vec2(scale.x*.50,scale.y*.27));
   float chip=hoodN(scale*1.73);
   float finely=1.-smoothstep(.028,.163,max(length(dFdx(scale)),length(dFdy(scale))));
   float gray=hoodN(scale*12.0)*finely;
   float fold=p.y*.83+p.z*.051+p.x*.103+(.6*broad+.54*crack)-.19*sin(p.z*.13);
   float line=1.-smoothstep(.014,.127,abs(fract(fold)-.49));
   float breaks=1.-smoothstep(.023,.145,abs(fract(scale.x*.295+.51*crack+.2*cos(scale.y*.28))-.45));
   float crevice=smoothstep(.23,.61,crack)*(line*.35+breaks*.21);
   float runnel=max(exp(-abs(p.z+38.1)*.12),exp(-abs(p.z-20.9)*.14));
   float drained=1.-smoothstep(.29,.78,ny);
   float lush=smoothstep(.37,.74,.41*broad+.19*crack+.18*ny+.22*runnel+.13*(1.-drained));
   float colonnade=1.-smoothstep(7.,14.,p.y);
   vec3 stone=mix(vec3(.079,.093,.096),vec3(.276,.273,.220),broad*.69+.23*chip);
   vec3 pewter=mix(vec3(.071,.084,.061),vec3(.177,.188,.134),.72*chip+.21*crack);
   stone=mix(stone,pewter,ny*.44);
   vec3 green=mix(vec3(.038,.065,.029),vec3(.133,.159,.077),.23+.48*crack+.22*chip);
   stone=mix(stone,green,lush*.83);
   stone*=.77+.20*crack+.16*chip+.16*gray-crevice;
   stone=mix(stone,diffuseColor.rgb*.89,colonnade*.67);
   diffuseColor.rgb=mix(diffuseColor.rgb,stone,.89);
   roughnessFactor=mix(.94,.67,lush*runnel*.55+crevice*.12);
   float grooves=.091*chip+.13*line+.32*crevice+.125*gray;
   vec3 change=dFdx(grooves)*cross(dFdy(p),n)+dFdy(grooves)*cross(n,dFdx(p));
   float det=max(.000015,abs(dot(dFdx(p),cross(dFdy(p),n))));
   vec3 bent=normalize(n-change/det*.046);
   normal=normalize(normal+mat3(viewMatrix)*(bent-n)*finely*.72);
  }`);
 };
 return m;
}
function leafBatch(){
 const xyz=[],rgb=[],idx=[];
 return {
  leaf(p,length,width,theta,tint){
   const a=V(-.32,Math.cos(theta),Math.sin(theta)).normalize(),side=V(.52,-a.z,a.y).normalize();
   const rim=[[-1,0],[-.51,-.45],[.33,-.66],[1,0],[.43,.65],[-.45,.47]],k=xyz.length/3;
   for(const [x,z] of rim){xyz.push(...p.clone().addScaledVector(a,x*length).addScaledVector(side,z*width).toArray());rgb.push(...tint.toArray());}
   xyz.push(...p.clone().add(V(-width*.27,0,0)).toArray());rgb.push(...tint.clone().multiplyScalar(1.06).toArray());
   for(let i=0;i<6;i++)idx.push(k+i,k+(i+1)%6,k+6);
  },
  count:()=>idx.length/18,
  mesh(){
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('color',new T.Float32BufferAttribute(rgb,3)).setIndex(idx);
   g.computeVertexNormals();g.computeBoundingSphere();
   const m=new T.Mesh(g,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.89,vertexColors:true}));m.receiveShadow=true;return m;
  }
 };
}
const protectedChambers=[[132.1,-33.5,7.4],[140.2,-20.5,8.7],[147.8,-12.1,6.8],[162.02,24.5,7.9]];
const cut=(z,y)=>y<13.4||Math.abs(z+38.1)<6.8||Math.abs(z-20.9)<6.7;
export function finishShardbreakCliffOutcrop(scene,keepOut=null){
 const shell=scene.getObjectByName('Stratified rock and vegetated cap');
 const wood=scene.getObjectByName('Shardbreak · wooded streaks and weather-darkened rock');
 if(!shell?.isMesh||!wood?.isGroup||shell.geometry.attributes.position.count!==26264)throw Error('Original cliffs and planted crest required');
 const native=shell.geometry,original=shell.material,material=weather(original);
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(V(55,0,0),V(1,0,0),0,144);
 const root=new T.Group();root.name='Shardbreak · dark sediment and rooted walls of trailing cliff plants';
 let rooted=0,rayHits=0,excluded=0,leaves=0;
 for(const [s,[z0,z1,y0,y1]] of families.entries()){
  const leaf=leafBatch(),roots=[];
  for(let j=0;j<83&&roots.length<26;j++){
   const i=187*s+j,u=rnd(i,1),z=mix(z0,z1,rnd(i,55))+.92*Math.sin(u*TAU),y=mix(y0,y1,u);
   if(cut(z,y)||roots.some(p=>Math.hypot(p.y-y,p.z-z)<1.22)){excluded++;continue;}
   ray.ray.origin.set(55,y,z); const first=ray.intersectObject(shell,false)[0];
   if(!first?.face||first.point.x<82||first.point.x>144)continue;
   const {x}=first.point;
   if(keepOut?.(x,z,2.75)||protectedChambers.some(([a,b,r])=>Math.hypot(x-a,z-b)<r)){excluded++;continue;}
   rayHits++;roots.push(first.point);
   for(let k=0;k<6;k++){
    const hang=.41+1.14*rnd(i,k+77),dz=.58*(rnd(i,k+41)-.5);
    for(let t=0;t<8;t++){
     const yy=y-hang*(t/7),zz=z+dz*(t/7)+.145*Math.sin(k+2.7*t/7);
     if(cut(zz,yy))continue;
     ray.ray.origin.set(55,yy,zz);const h0=ray.intersectObject(shell,false)[0];if(!h0?.face)continue;
     const xx=h0.point.x;if(Math.abs(xx-x)>1.98||keepOut?.(xx,zz,2.62)){excluded++;continue;}
     const ribbon=t/7,theta=TAU*rnd(i+t,k+75);
     const q=h0.point.clone().add(V(-.08-.20*Math.sin(.23+Math.PI*ribbon)-.1*rnd(i,k+t),.018,.14*(rnd(i,k+t+80)-.5)));
     const radius=(.10+.19*rnd(i,k*79+t))*(1.-ribbon*.42);
     leaf.leaf(q,radius,radius*.56,theta,hues[(i+k+t)%hues.length].clone().multiplyScalar(.88+.21*rnd(i,t+k+54)));
    }
   }
  }
  if(leaf.count()>0){const m=leaf.mesh();m.name='Rooted sediment fall '+(s+1);root.add(m);}
  rooted+=roots.length;leaves+=leaf.count();
 }
 if(rooted<61||leaves<1450)throw Error('Could not seat enough living cliff mats on the original rock '+rooted+' '+leaves);
 scene.add(root);
 const toggle=on=>{
  if(shell.geometry!==native)throw Error('Cliff donor geometry changed');
  shell.material=on?material:original;root.visible=!!on;
 };
 toggle(true);
 return {toggle,root,receipt:{nativeRockUnchanged:true,rootedFallMats:rooted,verifiedFirstSurfaceContacts:rayHits,excludedSeats:excluded,
  foliageLeaves:leaves,visualLayers:root.children.length,crevicePBR:true,addedColliders:0}};
}
