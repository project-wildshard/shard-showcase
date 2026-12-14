import * as T from 'three';
const V=(...p)=>new T.Vector3(...p),L=T.MathUtils.lerp;
const D=Math.PI*2;
const j=(i,k)=>{const a=Math.sin((i+.21)*68.92+(k+.74)*37.91)*43758.5453;return a-Math.floor(a);};
const hash=`
float ash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float asn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ash(i),ash(i+vec2(1.,0.)),f.x),mix(ash(i+vec2(0.,1.)),ash(i+1.),f.x),f.y);}
`;
const movingWater=`
 vec2 p=field;
 float r=asn(vec2(p.x*13.41,p.y*.7)),slow=asn(vec2(p.x*9.3+1.6,p.y*3.3+atrTime*.32));
 float foam= smoothstep(.54,.89,r*.53+slow*.56);
 float torn=asn(vec2(p.x*39.+p.y*.14,p.y*2.61+atrTime*.73));
 float froth=smoothstep(.56,.80,torn*.53+foam*.61);
 float edge=1.-smoothstep(.32,.51,abs(p.x-.5));
 vec3 deep=mix(vec3(.128,.252,.248),vec3(.286,.453,.425),slow);
 vec3 chalk=vec3(.684,.779,.710);
 diffuseColor.rgb=mix(deep,chalk,clamp((.21+froth*.67)*edge,.05,.93));
 roughnessFactor=mix(.34,.58,froth);
`;
const darkRunoff=`
 vec3 p=basinCliffP;
 float center0=-38.1+.31*sin(p.y*.45)+.21*sin(p.y*.87);
 float center1=20.9+.31*sin(p.y*.45)+.21*sin(p.y*.87+1.);
 float lo=1.-smoothstep(1.07,2.62+.7*asn(p.yz*.81),abs(p.z-center0));
 float hi=1.-smoothstep(1.05,2.83+.8*asn(p.yz*.57),abs(p.z-center1));
 float poolDist=min(abs(p.z-center0),abs(p.z-center1));
 float band=max(lo*(1.-smoothstep(30.2,32.4,p.y)),hi*(1.-smoothstep(34.7,36.9,p.y)));
 float wet=band*(.64+.36*asn(p.yz*vec2(.77,2.13)))+.43*(1.-smoothstep(0.,5.5,p.y))*(1.-smoothstep(1.5,4.3,poolDist));
 vec3 moss=mix(vec3(.23,.28,.22),vec3(.37,.406,.305),asn(p.yz*.91));
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb*.77,moss,.32),wet*.81);
 roughnessFactor=mix(roughnessFactor,.63,wet*.42);
`;
const surfaceFragment=`
varying vec2 aUv;
uniform float atrTime;
`+hash+`
void main(){
 vec2 w=(aUv-.5)*2.;float q=length(w);
 float edge=1.-smoothstep(.64,1.,q);
 float r=asn(w*5.+vec2(atrTime*.23,-atrTime*.17)),tiny=asn(w*17.+vec2(atrTime*.31,-atrTime*.27));
 float fan=smoothstep(.035,.082,abs(fract(q*3.1+.23*r-atrTime*.34)-.5));
 float rings=(1.-fan)*sin(3.14159*min(1.,q));
 float white=smoothstep(.56,.78,r*.6+tiny*.36+rings*.24);
 vec3 lake=mix(vec3(.267,.401,.364),vec3(.446,.620,.571),r);
 vec3 foam=vec3(.701,.783,.726);
 gl_FragColor=vec4(mix(lake,foam,white),edge*(.53+.28*white));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;
function apply(old,tag,fn){
 const m=old.clone();m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/'+tag;
 m.onBeforeCompile=(s,r)=>{old.onBeforeCompile(s,r);const x='#include <metalnessmap_fragment>';
  if(!s.fragmentShader.includes(x))throw Error('No PBR stage in the Shardbreak water or rock');
  s.fragmentShader=fn(s.fragmentShader,x);
 };return m;
}
export function buildShardbreakSpillAprons(scene){
 const landmark=scene.getObjectByName('Shardbreak Cistern · galleries and waterkeepers’ ledges');
 const rock=scene.getObjectByName('Stratified rock and vegetated cap');
 if(!landmark||!rock?.isMesh)throw Error('Original Shardbreak scenery not found');
 const clock={value:1.65},changed=[],baseCliff=rock.geometry;
 const eastFloor=scene.getObjectByName("Clipped existing East road terrain"),groundRay=new T.Raycaster(V(0,4.7,0),V(0,-1,0),0,12);
 if(eastFloor)eastFloor.updateWorldMatrix(true,false);
 const bed=new T.Group();bed.name='Shardbreak foaming spill aprons';
 const vertex='varying vec2 aUv; void main(){aUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const warmWater=new T.ShaderMaterial({uniforms:{atrTime:clock},vertexShader:vertex,fragmentShader:surfaceFragment,transparent:true,depthWrite:false,side:T.DoubleSide});
 let streams=0,apronVerts=0;
 for(const id of [1,2]){
  const stream=landmark.getObjectByName('Cliff spillway '+id);
  const g=stream?.geometry,p=g?.getAttribute('position');
  if(!p||p.count!==455)throw Error('Expected signed spillway '+id);
  const old=stream.material;
  const water=old.clone();water.customProgramCacheKey=()=>old.customProgramCacheKey()+'/continuous-spill-apron-water-r1';
  water.onBeforeCompile=(s,r)=>{
   old.onBeforeCompile(s,r);s.uniforms.atrTime=clock;
   const mark='#include <metalnessmap_fragment>';
   if(!s.fragmentShader.includes('varying vec2 field')||!s.fragmentShader.includes(mark))throw Error('Original spillway UV binding changed');
   s.fragmentShader='uniform float atrTime;\n'+hash+s.fragmentShader.replace(mark,'{'+movingWater+'}\n'+mark);
  };
  changed.push([stream,old,g,water]);streams++;
  const x=p.getX(64*7+3),z=p.getZ(64*7+3),cx=x-2.22,size=id===1?3.59:3.75;
  const P=[],U=[],Trix=[],radials=48,steps=10;
  for(let b=0;b<=steps;b++)for(let k=0;k<=radials;k++){
   const a=D*k/radials,t=b/steps;
   const ed=.75+.23*Math.sin(3*a+.55*id)+.20*Math.sin(a*7+id)+.10*j(k,id);
   const xx=cx+Math.cos(a)*t*size*ed,zz=z+Math.sin(a)*t*2.04*ed;
   const clip=Math.min(xx,x-.11);
   groundRay.ray.origin.set(clip,4.7,zz);
   const y=eastFloor?groundRay.intersectObject(eastFloor,false)[0]?.point.y:undefined;
   P.push(clip,(y??.087)+.066+.018*Math.sin(t*Math.PI)+.004*Math.sin(a*7+b),zz);
   U.push(.5+.5*t*Math.cos(a),.5+.5*t*Math.sin(a));
   if(k&&b){const q=b*(radials+1)+k,r=q-radials-1;Trix.push(r-1,q-1,r,r,q-1,q);}
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('uv',new T.Float32BufferAttribute(U,2)).setIndex(Trix);
  geo.computeVertexNormals();geo.computeBoundingSphere();apronVerts+=geo.getAttribute('position').count;
  const mesh=new T.Mesh(geo,warmWater);mesh.name='Foaming base apron '+id;mesh.renderOrder=3;bed.add(mesh);
 }
 const old=rock.material,m=apply(old,'shardbreak-wet-bed-a1',(s,x)=>{
  if(!s.includes('basinCliffP'))throw Error('Original shaped cliff binding changed');
  return hash+s.replace(x,'{'+darkRunoff+'}\n'+x);
 });
 changed.push([rock,old,baseCliff,m]);scene.add(bed);
 function toggle(on){bed.visible=!!on;for(const [o,a,g,b] of changed){if(o.geometry!==g)throw Error('Native scenic geometry unexpectedly changed');o.material=on?b:a;}}
 toggle(true);
 return {root:bed,toggle,setTime(t){if(Number.isFinite(t))clock.value=t;},receipt:{sceneryOnly:true,sourceRockUnchanged:true,originalStreams:streams,foamingAprons:bed.children.length,apronVertices:apronVerts,underlyingCollidersTouched:0}};
}
