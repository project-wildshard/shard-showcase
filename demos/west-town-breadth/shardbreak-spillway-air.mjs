// Low drifting spray makes the two existing Shardbreak falls read through the bend.
// No replacement water, depth blockers, lights, or gameplay volumes.
import * as T from 'three';
const random=(a,b)=>{const p=Math.sin(a*74.197+b*116.27+0.72)*46913.782;return p-Math.floor(p);};
const vertex=`
 uniform float spClock;
 attribute vec3 spSeed;
 attribute float spKind;
 varying vec3 spRnd;
 varying float spAge;
 varying float spDepth;
 varying float spFine;
 void main(){
  float mode=spKind;
  float age=fract(spSeed.x+spClock*mix(.21,.57,mode));
  vec3 p=position;
  p.x-=mix(3.78,1.88,mode)*age;
  p.z+=(spSeed.y-.5)*mix(3.65,1.85,mode)*age+.25*sin(age*4.+spSeed.x*37.)*age;
  p.y+=mix(2.20,.66,mode)*sin(age*1.6)*(0.79+.44*spSeed.z);
  vec4 q=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*q;
  gl_PointSize=clamp((18.+72.*age)*mix(.81,.21,mode)*(0.68+.72*spSeed.z)*83./max(7.,-q.z),1.,88.);
  spAge=age;spRnd=spSeed;spDepth=-q.z;spFine=mode;
 }
`;
const fragment=`
 varying vec3 spRnd;
 varying float spAge;
 varying float spDepth;
 varying float spFine;
 void main(){
  vec2 uv=gl_PointCoord-.5;
  float rho=length(uv)*2.;
  float falloff=exp(-rho*rho*mix(5.6,9.0,spFine))*(1.-smoothstep(.56,1.,rho));
  float spGrain=0.86+.14*sin(uv.x*9.+uv.y*6.+spRnd.z*11.);
  float envelope=smoothstep(.0,.18,spAge)*(1.-smoothstep(.41,.96,spAge));
  float farFade=1.-smoothstep(63.,126.,spDepth);
  float alpha=falloff*spGrain*envelope*farFade*mix(.103,.21,spFine);
  if(alpha<.003)discard;
  vec3 tone=mix(vec3(.378,.552,.526),vec3(.681,.821,.795),.22+.60*spRnd.y);
  gl_FragColor=vec4(tone,alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
`;
export function addShardbreakSpillwayAir(scene){
 const anchor=scene.getObjectByName('Shardbreak Cistern · galleries and waterkeepers’ ledges');
 if(!anchor?.isGroup)throw Error('Original Shardbreak falls required');
 const P=[],seeds=[],kinds=[],feet=[],v=new T.Vector3();
 anchor.updateWorldMatrix(true,true);
 for(const id of [1,2]){
  const a=anchor.getObjectByName('Cliff spillway '+id),p=a?.geometry?.attributes.position;
  if(!p||p.count!==455)throw Error('Signed spillway strip changed '+id);
  v.set(p.getX(64*7+3),p.getY(64*7+3),p.getZ(64*7+3)).applyMatrix4(a.matrixWorld);
  if(!Number.isFinite(v.y)||v.x<84||v.x>145||v.y<0||v.y>5.55)throw Error('Unexpected spray foot contact '+id+': '+v.toArray());
  feet.push(v.toArray().map(x=>+x.toFixed(3)));
  for(let n=0;n<146;n++){
   const q=random(n,id),w=random(n,id+12),h=random(n,id+71),fine=n>106?1:0;
   P.push(v.x-.25-.72*w,v.y+.079+.88*h,v.z+(q-.5)*2.02);
   seeds.push(random(n,id+170),random(n,id+217),random(n,id+35));
   kinds.push(fine);
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3))
  .setAttribute('spSeed',new T.Float32BufferAttribute(seeds,3)).setAttribute('spKind',new T.Float32BufferAttribute(kinds,1));
 const clock={value:0},m=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,
  uniforms:{spClock:clock},transparent:true,depthWrite:false,blending:T.NormalBlending,toneMapped:true});
 const air=new T.Points(g,m);air.name='Two native Shardbreak spillway air banks';air.frustumCulled=false;
 // Keep it behind the brightest transparent foaming skirts, yet depth-tested against real rock.
 air.renderOrder=2;scene.add(air);
 return {root:air,toggle:on=>air.visible=!!on,time(t){if(Number.isFinite(t))clock.value=((t%3600)+3600)%3600;return clock.value;},
  receipt:{signedFallFeet:feet,particles:kinds.length,drawCalls:1,sourceWaterChanged:false,sourceGroundChanged:false,addedColliders:0}};
}
