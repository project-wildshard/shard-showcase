import * as T from 'three';

// Keep Three's native shadow maps, parallax, reflections, transparency and
// indirect lighting. Only replace the direct-light diffuse response per normal.
export function buildAnimeLook(scene,room,exterior){
 const daylight={value:1};
 function addActor(actor){
  const profiles=[
   [/cotton cardigan|woven ribbing|clothing seam|school trousers|trouser seam/i,.68,.15,.34],
   [/hair/i,.90,.25,.58],
   [/skin|ear inset/i,.26,.08,.14],
   [/broadcloth|collar fold/i,.42,.13,.21]
  ];
  actor.traverse(o=>{
   if(!o.isMesh)return;
   for(const m of (Array.isArray(o.material)?o.material:[o.material])){
    if(!m?.isMeshStandardMaterial||seen.has(m)||m.transparent)continue;
    const profile=profiles.find(([pattern])=>pattern.test(m.name));if(!profile)continue;
    const [,band,key,cool]=profile;seen.add(m);
    m.onBeforeCompile=shader=>{
     shader.uniforms.watcherAnime={value:look.value};
     shader.uniforms.watcherDaylight=daylight;
     m.userData.runtimeUniform=shader.uniforms.watcherAnime;
     // A broad, cool window bounce on the planes facing the window. A second,
     // much softer warm bounce from the floor keeps the shadow shapes readable.
     const physical=T.ShaderChunk.lights_physical_pars_fragment.replace(
      'vec3 irradiance = dotNL * directLight.color;',
      `float steps = .25*smoothstep(.12,.24,dotNL)+.39*smoothstep(.43,.57,dotNL)+.36*smoothstep(.77,.89,dotNL);
        vec3 irradiance = mix(dotNL,steps,watcherAnime*${band}) * directLight.color;`
     );
     shader.fragmentShader='uniform float watcherAnime;uniform float watcherDaylight;\n'+shader.fragmentShader
      .replace('#include <lights_physical_pars_fragment>',physical)
      .replace('#include <opaque_fragment>',`
       vec3 worldN=normalize((vec4(normal,0.) * viewMatrix).xyz);
       float faceWindow=smoothstep(-.20,.84,dot(worldN,normalize(vec3(.28,.63,-1.))));
       float faceFloor=smoothstep(.1,.77,dot(worldN,normalize(vec3(-.55,-1.,.26))));
       float day=watcherAnime*watcherDaylight;
       outgoingLight *= mix(vec3(1.),mix(vec3(.88,.93,1.17),vec3(1.07,1.025,.96),faceWindow),${cool}*day);
       outgoingLight += day * diffuseColor.rgb * (faceWindow*vec3(.68,.85,1.25)*${key}+faceFloor*vec3(.056,.030,.012));
       float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.3);
       outgoingLight+=day*faceWindow*rim*vec3(.27,.38,.60)*${key};
       #include <opaque_fragment>`);
    };
    m.customProgramCacheKey=()=>`watcher-actor-1-${band}-${key}-${cool}`;m.needsUpdate=true;
   }
  });
 }
 const isInkObject=/Headboard (vertical plank|cap)|Seat back|desk top|bevelled desktop|Sliding sash (upright|cross rail)|ash window sill|front cloth|chair rail|bookcase/i;
 const look={value:1},seen=new Set(),contours=[];
 room.updateWorldMatrix(true,true);
 for(const [root,scale] of [[room,1],[exterior,.75]]){
  root.traverse(o=>{
   if(!o.isMesh)return;
   for(const m of (Array.isArray(o.material)?o.material:[o.material])){
    if(!m||seen.has(m)||!m.isMeshStandardMaterial||m.transparent)continue;
    seen.add(m);
    m.onBeforeCompile=shader=>{
     shader.uniforms.watcherAnime={value:look.value};
     m.userData.runtimeUniform=shader.uniforms.watcherAnime;
     const physical=T.ShaderChunk.lights_physical_pars_fragment.replace(
      'vec3 irradiance = dotNL * directLight.color;',
      `float shaped = 0.31 * smoothstep(0.10,0.15,dotNL) + 0.31 * smoothstep(0.45,0.50,dotNL) + 0.38 * smoothstep(0.77,0.83,dotNL);
        vec3 irradiance = mix(dotNL,shaped,watcherAnime * ${scale.toFixed(2)}) * directLight.color;`
     );
     shader.fragmentShader='uniform float watcherAnime;\n'+shader.fragmentShader
      .replace('#include <lights_physical_pars_fragment>',physical)
      .replace('#include <opaque_fragment>',`
       float watcherLuma=dot(outgoingLight,vec3(0.2126,0.7152,0.0722));
       float watcherShade=1.0-smoothstep(0.06,0.32,watcherLuma);
       vec3 watcherTone=mix(vec3(1.05,1.015,.955),vec3(.80,.845,1.16),watcherShade * .68);
       outgoingLight *= mix(vec3(1.),watcherTone,watcherAnime);
       #include <opaque_fragment>`);
    };
    m.customProgramCacheKey=()=>`watcher-anime-2-${scale}`;
    m.needsUpdate=true;
   }
   if(root===room&&!o.isSkinnedMesh&&!o.isInstancedMesh&&isInkObject.test(o.name)){
    const spans=new T.Box3().setFromObject(o).getSize(new T.Vector3());
    if(spans.length()<.115||spans.length()>2.8)return;
    const lines=new T.LineSegments(new T.EdgesGeometry(o.geometry,38),new T.LineBasicMaterial({color:0x29213b,transparent:true,opacity:.21,depthWrite:false}));
    lines.position.copy(o.position);lines.quaternion.copy(o.quaternion);lines.scale.copy(o.scale);
    lines.name='Selective drawn seam';lines.renderOrder=1;contours.push([o.parent,lines]);
   }
  });
 }
 for(const [parent,o] of contours)parent.add(o);
 const horizon=new T.Mesh(new T.SphereGeometry(79,38,24),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{night:{value:0},anime:look},
  vertexShader:`varying vec3 worldDir; void main(){worldDir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 worldDir; uniform float night;uniform float anime;
  float h2(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+1.),f.x),f.y);}
  void main(){vec3 d=normalize(worldDir);float b=smoothstep(-.052,.365,d.y);
   vec3 color=mix(vec3(.52,.64,.78),vec3(.095,.25,.59),b);
   float u=atan(d.x,-d.z),v=d.y;
   float ridge=n2(vec2(u*9.+.65,v*14.))+0.40*n2(vec2(u*21.+6.,v*38.));
   float cloud=smoothstep(.82,.885,ridge)*(1.-smoothstep(.09,.27,v))*smoothstep(.015,.07,v);
   color=mix(color,vec3(.91,.73,.65),cloud*.76);
   color=mix(color,mix(vec3(.042,.081,.167),vec3(.013,.026,.067),b),night);
   gl_FragColor=vec4(color,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 }));
 horizon.name='Procedural day-to-night anime sky';horizon.frustumCulled=false;horizon.renderOrder=-100;scene.add(horizon);
 return {setAnime(on){look.value=on?1:0;for(const m of seen)if(m.userData.runtimeUniform)m.userData.runtimeUniform.value=look.value;for(const [,o] of contours)o.visible=on;},addActor,setNight(v){daylight.value=v?0:1;horizon.material.uniforms.night.value=v?1:0;},get isAnime(){return look.value===1;},count:seen.size};
}
