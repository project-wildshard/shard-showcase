import * as T from 'three';

const roofRows = new Set(['w0b roof','w0b roof2']);
const wallRows = new Set(['w0b lime','w0b clay','w0b sand','w0b sage','w0b trim','w0b stone']);
const hash=`
 float wEnvelopeHash(vec2 p){p=fract(p*vec2(.1031,.11279));p+=dot(p,p.yx+19.33);return fract((p.x+p.y)*p.x);}
 float wEnvelopeNoise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(wEnvelopeHash(i),wEnvelopeHash(i+vec2(1,0)),u.x),mix(wEnvelopeHash(i+vec2(0,1)),wEnvelopeHash(i+1.),u.x),u.y);}
`;
const colors={horizon:new T.Color('#b5c9d2'),upper:new T.Color('#4273a5'),cloud:new T.Color('#f3eee4')};
function installSky(scene,infiniteSky){
 const sky=new T.Mesh(new T.SphereGeometry(280,36,16),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{warm:{value:colors.horizon},cool:{value:colors.upper},white:{value:colors.cloud}},
  vertexShader:infiniteSky?`
   varying vec3 vSkyTown;
   void main(){
    // Sky position is a world direction, not a physical world point.
    // Use only the rotation of the camera, then put it at far depth.
    // A camera at the edge of the source city cannot leave this sky.
    vSkyTown=position;
    vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position=clip.xyww;
   }`:`varying vec3 vSkyTown;void main(){vSkyTown=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform vec3 warm,cool,white;varying vec3 vSkyTown;
  ${hash}
  void main(){
   vec3 d=normalize(vSkyTown);float h=max(d.y,0.);
   vec3 c=mix(warm,cool,pow(clamp(1.-exp(-3.9*h),0.,1.),.75));
   vec2 p=d.xz*(vec2(1.8,.79)/(h+.29))+vec2(1.68,-2.39);
   float mist=.59*wEnvelopeNoise(p)+.27*wEnvelopeNoise(p*2.04)+.14*wEnvelopeNoise(p*4.56);
   float clouds=smoothstep(.53,.78,mist)*smoothstep(.009,.14,h);
   c=mix(c,white,clouds*.55);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 }));
 sky.frustumCulled=false;sky.renderOrder=-100;
 if(!infiniteSky)sky.position.set(-69,0,0);sky.name='West Town high haze and broken cloud';
 scene.add(sky);
}
function surface(original,mode,lotKey){
 const mat=original.clone(),k=lotKey%11;
 if(mode==='tile'){
  mat.color.multiplyScalar(.92);mat.roughness=.86;
 }else if(mode==='wall'){
  mat.color.multiplyScalar(.96);
 }else{
  // Preserve route stripe colour as an authored clue; only the flat
  // cyan donor deck surface and rooftop plane get this worn treatment.
  mat.color.lerp(new T.Color('#5d7971'),.40);mat.roughness=.88;
 }
 mat.customProgramCacheKey=()=> 'w0b-tile-wall-envelope-v1-'+mode;
 mat.onBeforeCompile=s=>{
  s.uniforms.envelopeKey={value:k};
  s.vertexShader='varying vec3 vWestEnvelope;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n vWestEnvelope=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vWestEnvelope;uniform float envelopeKey;\n'+hash+
   s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 wq=vWestEnvelope;
    vec3 u=dFdx(wq),v=dFdy(wq),n=abs(normalize(cross(u,v)));
    float coarse=max(length(u),length(v));
    ${mode==='wall'?`
    vec2 p=vec2(n.x>n.z?wq.z:wq.x,wq.y);
    float t=wEnvelopeNoise(p*1.61+envelopeKey*.61);
    float c=wEnvelopeNoise(p*8.2)*(.47+.53*(1.-smoothstep(.04,.12,coarse)));
    float damp=1.-smoothstep(.35,1.82,wq.y+.67*t);
    float grain=(wEnvelopeNoise(p*113.)-.5)*(1.-smoothstep(.014,.047,coarse));
    float streak=wEnvelopeNoise(vec2(p.x*11.1,p.y*.53)+envelopeKey);
    vec3 wall=diffuseColor.rgb*(.91+.15*t+.08*c+.13*grain-.14*damp);
    wall=mix(wall,wall*vec3(.84,.92,.79),damp*.43+smoothstep(.65,.9,streak)*.12);
    diffuseColor.rgb=mix(diffuseColor.rgb,wall,1.-smoothstep(.15,.75,n.y));
    `:`
    vec2 slope=vec2(wq.x,wq.z)+vec2(.31,.47)*wq.y;
    ${mode==='deck'?'slope=wq.xz;':''}
    float pitch=${mode==='deck'?'.72':'.335'};
    vec2 cell=slope/vec2(pitch,${mode==='deck'?'.72':'.41'});
    cell.x+=(mod(floor(cell.y),2.)*.493);
    vec2 q=fract(cell),m=min(q,1.-q);
    float segment=min(m.x,m.y);
    float joint=1.-smoothstep(.019,.061+coarse*.07,segment);
    float stoneTint=.73+.36*wEnvelopeHash(floor(cell)+envelopeKey*.207);
    float lip=(1.-smoothstep(.04,.16,q.y))*.18;
    float ridge=.88+.17*wEnvelopeNoise(slope*3.4);
    float grain=(wEnvelopeNoise(slope*145.)-.5)*(1.-smoothstep(.014,.05,coarse));
    vec3 tile=diffuseColor.rgb*(stoneTint+lip+.12*grain)*ridge;
    tile*=1.-joint*(.28+.18*wEnvelopeNoise(slope*6.15));
    diffuseColor.rgb=mix(diffuseColor.rgb,tile,smoothstep(.34,.67,n.y));
    `}
   `);
 };
 return mat;
}
export function finishTownEnvelopes({scene,base,sun,renderer,infiniteSky=false}){
 const caches=new Map(),lots=new Set(),deckNodes=[],done={wall:0,tile:0,deck:0};
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material))return;
  const label=o.material.name.toLowerCase();
  let lot=null;
  for(let p=o;p&&p!==base;p=p.parent){
   const m=p.name.match(/LOT[^0-9]*([0-9]+)/i);if(m){lot=Number(m[1]);break;}
  }
  const zip=/Zip.?House.?rooftop.?plane|flat.?cyan.?shell/i.test(o.name);
  if((!lot||!roofRows.has(label)&&!wallRows.has(label))&&!zip)return;
  const mode=zip?'deck':roofRows.has(label)?'tile':'wall',m=o.material,id=[m.id,mode,lot%11].join(':');
  if(!caches.has(id))caches.set(id,surface(m,mode,lot??6));
  o.material=caches.get(id);done[mode]++;
  if(lot)lots.add(lot);if(zip)deckNodes.push(o.name);
 });
 if(lots.size<40||!deckNodes.length)throw Error('Original West Town envelope scope not found');
 installSky(scene,infiniteSky);
 scene.fog.color.set('#c2c4af');
 sun.color.set('#ffe4bf');sun.intensity=2.58;
 for(const o of scene.children)if(o.isHemisphereLight){o.color.set('#c2d4e6');o.groundColor.set('#a59575');o.intensity=.96;}
 renderer.toneMappingExposure=1.03;
 return {visualOnly:true,lotIds:[...lots].sort((a,b)=>a-b),roofAndWallPrimitiveCounts:done,protectedZipDeckNodes:deckNodes,materialVariants:caches.size,originalMeshTransforms:true,cloudPass:true,...(infiniteSky?{skyDepth:'far plane, rotation only',viewpointClipping:false}:{})};
}
