import {addExecutionerFoundryRoof} from './executioner-foundry-roof.mjs';
import {addExecutionerMeltBay} from './executioner-melt-bay.mjs';
// Opt-in encounter lighting and dressing. No authored collision changes.
import * as T from 'three';

// Repeating spatial noise, precomputed at startup. A single filtered
// lookup replaces four lattice hashes for every procedural layer on the
// floor, while the larger stain painting and all lighting stay independent.
function floorNoiseTexture(){
 const period=32, size=256, data=new Uint8Array(size*size);
 const grid=Array.from({length:period*period},(_,i)=>{
  let h=Math.imul(i+1879,0x45d9f3b);h=Math.imul(h^(h>>>16),0x45d9f3b);
  return ((h^(h>>>16))>>>0)/4294967295;
 });
 const at=(x,y)=>grid[(y%period)*period+(x%period)];
 const lerp=(a,b,t)=>a+(b-a)*t;
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const x=(i+.5)*period/size,y=(j+.5)*period/size,X=Math.floor(x),Y=Math.floor(y);
  const a=x-X,b=y-Y,u=a*a*(3-2*a),v=b*b*(3-2*b);
  data[j*size+i]=Math.round(255*lerp(lerp(at(X,Y),at(X+1,Y),u),lerp(at(X,Y+1),at(X+1,Y+1),u),v));
 }
 const tex=new T.DataTexture(data,size,size,T.RedFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;
 tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;
 tex.generateMipmaps=true;tex.needsUpdate=true;
 return tex;
}

// Light only, not a skybox: use the same window bearings as the room,
// then blur the cards to a reflection map for this encounter alone.
export function executionerFoundryReflection(pmrem){
 const w=192,h=96,data=new Uint16Array(w*h*4);
 const s=T.MathUtils.smoothstep, half=T.DataUtils.toHalfFloat;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const phi=((i+.5)/w-.5)*Math.PI*2, theta=((j+.5)/h-.5)*Math.PI;
  const top=Math.sin(theta),east=Math.cos(phi),south=Math.sin(phi);
  const cold=Math.max(0,-east),rear=Math.max(0,-south);
  const deck=s(top,-.16,.02)*(1-s(top,.03,.38));
  const upper=s(top,.28,.44)*(1-s(top,.72,.86));
  const slot=.34+.66*s(Math.abs(Math.sin((phi+.14)*13.*Math.PI)),.18,.40);
  const west=1.86*Math.pow(cold,14.)*upper*slot;
  const tall=.96*Math.pow(rear,9.)*upper*(.65+.35*slot);
  const vent=.69*Math.pow(Math.max(0,east),20.)*deck;
  const rafters=.42*s(top,.64,.93)*(.26+.74*slot);
  const ground=.028*(.2+.8*Math.max(0,-top));
  const n=4*(j*w+i);
  data[n]=half(.047+ground+.68*west+.62*tall+vent+.76*rafters);
  data[n+1]=half(.058+ground*.62+.86*west+.72*tall+.38*vent+.88*rafters);
  data[n+2]=half(.071+ground*.48+west+.83*tall+.14*vent+rafters);
  data[n+3]=half(1.);
 }
 const source=new T.DataTexture(data,w,h,T.RGBAFormat,T.HalfFloatType,T.EquirectangularReflectionMapping);
 source.minFilter=source.magFilter=T.LinearFilter;
 source.generateMipmaps=false;source.needsUpdate=true;
 const target=pmrem.fromEquirectangular(source);
 source.dispose();
 return target;
}

function weatherYardFixtures(root,noise){
 // Keep the same cover footprints and geometry. The old bright teal paint
 // read out of scale with the iron-clad opponent, so its finish is only
 // replaced on this encounter's view.
 const palette=new Map([
  [0x255359,[0x404c4b,0x72736a]], [0x1e3f46,[0x2c3638,0x6c7974]],
  [0x855237,[0x634636,0x927457]], [0x734231,[0x584034,0x846447]],
  [0x798489,[0x717974,0x9b9c86]], [0x376e68,[0x3a5150,0x759391]],
  [0x8e5030,[0x613a29,0x9a6451]], [0xb98347,[0x81694b,0xb29460]],
 ]);
 const materials=new Map();
 root.traverse(o=>{
  if(!o.isInstancedMesh||!o.material?.isMeshStandardMaterial)return;
  const original=o.material, key=original.color.getHex(), finish=palette.get(key);
  if(o.geometry.type==='CylinderGeometry'&&[0x255359,0x1e3f46,0x855237,0x734231].includes(key))o.castShadow=true;
  if(!finish)return;
  if(materials.has(original)){o.material=materials.get(original);return;}
  const mat=original.clone();
  mat.color.setHex(finish[0]);
  mat.roughness=Math.min(.79,original.roughness+.096);
  mat.emissiveIntensity*=.56;
  mat.customProgramCacheKey=()=> 'executioner-worn-yard-kit-v1';
  mat.onBeforeCompile=sh=>{
   sh.uniforms.forgeKitField={value:noise};
   sh.uniforms.scuffedMetal={value:new T.Color(finish[1])};
   sh.vertexShader='varying vec3 vKitWorld;\n'+sh.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nvKitWorld=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;');
   sh.fragmentShader='uniform sampler2D forgeKitField; uniform vec3 scuffedMetal; varying vec3 vKitWorld;\n'+sh.fragmentShader.replace(
    '#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     vec3 p=vKitWorld;
     float cloud=texture2D(forgeKitField,(p.xz+p.y*.47)*.13).r;
     float rub=texture2D(forgeKitField,vec2(p.x*.71+p.z*.58,p.y*1.9)).r;
     float erode=smoothstep(.53,.82,.58*cloud+.42*rub);
     float oldDrips=smoothstep(.54,.84,
          texture2D(forgeKitField,vec2(p.x*1.8+p.z*1.6,p.y*.29)).r)*smoothstep(.12,1.1,p.y);
     diffuseColor.rgb*=.73+.18*cloud+.19*rub;
     diffuseColor.rgb=mix(diffuseColor.rgb,scuffedMetal,erode*.62);
     diffuseColor.rgb*=1.-oldDrips*.23;
     roughnessFactor=clamp(roughnessFactor+cloud*.13-erode*.24,.37,.88);
    `);
  };
  materials.set(original,mat);o.material=mat;
 });
}
export function createExecutionerFurnaceStage(scene,{skylight=false}={}){
 const stage=new T.Group();stage.name='Executioner foundry threshold';scene.add(stage);
 const oldYard=scene.getObjectByName('Foundry evening shift');
 const floor=oldYard?.children.find(
  o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters.width===26);
 if(!floor)throw Error('Foundry floor missing');
 const mat=floor.material.clone();
 mat.color.setHex(0xa29c8c);
 mat.roughness=.66;
 const noise=floorNoiseTexture();
 weatherYardFixtures(oldYard,noise);
 mat.onBeforeCompile=shader=>{
  shader.uniforms.forgeFloorNoise={value:noise};
  shader.vertexShader='varying vec3 vFurnaceWorld;\n'+shader.vertexShader.replace(
   '#include <begin_vertex>','#include <begin_vertex>\nvFurnaceWorld=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader=`
   varying vec3 vFurnaceWorld;
   uniform sampler2D forgeFloorNoise;
   float fn(vec2 p){return texture2D(forgeFloorNoise,p*.03125).r;}
  `+shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',
   '#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>').replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   vec2 p=vFurnaceWorld.xz;
   vec2 s=p+vec2(.11,-.14)*fn(p*1.33)+.06*fn(p*4.8);
   float cloud=fn(p*1.12), pile=fn(p*15.);
   float abrasion=fn(vec2(p.x*9.,p.y*31.)+pile*.29);
   float texel=length(fwidth(p));
   float grit=fn(p*107.)*(1.-smoothstep(.002,.017,texel));
   float stone=smoothstep(.66,.92,pile*.71+cloud*.29);
   float poured=smoothstep(.47,.79,.54*cloud+.46*fn(p*.66+16.8));
   float puddle=.39*smoothstep(.68,.91,.84*fn(p*.73+22.4)+.16*fn(p*6.));
   // Project the west clerestory grid down its actual light direction.
   // This gives the wall openings and their floor highlights the same grid,
   // across the route rather than a percentage-stretched screen vignette.
   float fromWall=s.x+9.62;
   float glassY=fromWall*.397,glassZ=s.y-fromWall*.326;
   float paneRun=mod(glassZ+1.403,3.6)-1.8;
   float paneLead=1.-smoothstep(1.246,1.35,abs(paneRun));
   float paneHigh=smoothstep(2.875,2.98,glassY)*(1.-smoothstep(4.50,4.61,glassY));
   float boundaries=(1.-smoothstep(.024,.087,abs(paneRun+.65)))+
    (1.-smoothstep(.024,.087,abs(paneRun)))+(1.-smoothstep(.024,.087,abs(paneRun-.65)));
   float centreBar=1.-smoothstep(.024,.085,abs(glassY-3.75));
   float mills=(1.-smoothstep(.008,.043,abs(fract((p.x+.13*p.y)*.23)-.5)))*
                smoothstep(.38,.81,fn(vec2(p.x*2.,p.y*8.3)));
   diffuseColor.rgb*=.64+.27*cloud+.20*abrasion+.24*grit-.29*mills;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.143,.137,.121),stone*.21);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.094,.105,.102),puddle*.65);
   roughnessFactor=clamp(.77+.11*poured+.05*stone-.31*puddle-.09*mills,.27,.93);
   float pane=paneLead*paneHigh*(1.-.67*clamp(boundaries,0.,1.))*(1.-.74*centreBar);
   pane*=smoothstep(-8.35,-7.96,glassZ)*(1.-smoothstep(1.61,1.95,glassZ));
   float grainSlope=.0013*pile+.00061*abrasion-.0031*mills+.0014*grit;
  `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
   vec3 sx=cross(py,normal),sy=cross(normal,px);
   float handed=dot(px,sx);
   vec3 shallow=sign(handed)*(dFdx(grainSlope)*sx+dFdy(grainSlope)*sy)/max(1e-9,abs(handed));
   normal=normalize(normal-shallow*min(.56,.30/max(.00001,length(shallow))));
  `).replace('#include <opaque_fragment>',`
   outgoingLight+=vec3(.73,.75,.72)*pane*(.088+.132*puddle+.023*grit+.051*abrasion)*getShadowMask();
   #include <opaque_fragment>
  `);
 };
 mat.customProgramCacheKey=()=> 'executioner-forge-floor-v4';
 floor.material=mat;
 const frameMat=new T.MeshStandardMaterial({color:0x2e3335,metalness:.54,roughness:.55});
 const glass=new T.MeshStandardMaterial({color:0x657b86,metalness:.08,roughness:.67,emissive:0x91bbd2,
  emissiveIntensity:.56,side:T.DoubleSide});
 const clip=new T.MeshStandardMaterial({color:0x45525c,metalness:.10,roughness:.67,emissive:0x84a9bd,emissiveIntensity:.23,side:T.DoubleSide});
 if(skylight){
  glass.emissive.setHex(0xc0d8ec);glass.emissiveIntensity=1.63;
  clip.emissive.setHex(0x829fb9);clip.emissiveIntensity=.68;
  frameMat.color.setHex(0x3b464e);
 }
 const sharedBox=new T.BoxGeometry(1,1,1), paneGeo=new T.PlaneGeometry(1,1);
 const pieces=[];
 const box=(x,y,z,w,h,d)=>pieces.push([x,y,z,w,h,d]);
 const lightWindow=(x,y,z,turn=0)=>{
  const group=new T.Group();group.position.set(x,y,z);group.rotation.y=turn;stage.add(group);
  const put=(geometry,material,xx,yy,zz,sx,sy,sz)=>{
   const o=new T.Mesh(geometry,material);o.position.set(xx,yy,zz);o.scale.set(sx,sy,sz);group.add(o);
  };
  put(sharedBox,frameMat,0,0,-.025,2.69,1.91,.14);
  for(let j=0;j<2;j++)for(let i=0;i<4;i++){
   put(paneGeo,(i+j*7)%5===1?clip:glass,-.98+.655*i,-.409+.818*j,.050,.599,.754,1);
  }
 };
 for(const x of [-2.65,.95,4.55]){
  lightWindow(x,3.72,-9.63);
  box(x,2.69,-9.69,2.7,.23,.42);
  box(x+1.66,2.38,-9.69,.19,4.75,.21);
 }
 for(const z of [-6.8,-3.2,.4]){
  lightWindow(-9.63,3.75,z,Math.PI*.5);
  box(-9.70,2.73,z,.40,.23,2.70);
 }
 const frames=new T.InstancedMesh(sharedBox,frameMat,pieces.length),t=new T.Object3D();
 for(const [i,[x,y,z,w,h,d]] of pieces.entries()){
  t.position.set(x,y,z);t.scale.set(w,h,d);t.updateMatrix();frames.setMatrixAt(i,t.matrix);
 }
 stage.add(frames);
 addExecutionerMeltBay(stage);
 addExecutionerFoundryRoof(stage);
 // A little suspended forge dust, feathered along the actual direction
 // from the high windows. Keep it behind the playable fight and far
 // dimmer than the mask; no bright full-screen fog or gameplay cues.
 const volume=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  uniforms:{pale:{value:new T.Color(0xa2c5d6)},scatter:{value:skylight?.158:.095}},
  vertexShader:`varying vec2 vShaft; varying vec3 vShaftWorld;
   void main(){vShaft=uv; vShaftWorld=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform vec3 pale; uniform float scatter; varying vec2 vShaft; varying vec3 vShaftWorld;
   void main(){
    float bank=1.-smoothstep(.12,.5,abs(vShaft.x-.5));
    float fade=smoothstep(0.,.16,vShaft.y)*(1.-smoothstep(.55,1.,vShaft.y));
    float slit=.55+.22*sin(vShaft.x*19.5+.7*sin(12.*vShaft.y));
    float dust=.88+.12*sin(7.*vShaftWorld.x+10.*vShaftWorld.y-5.*vShaftWorld.z);
    gl_FragColor=vec4(pale,bank*fade*slit*dust*scatter);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 const pos=[],uv=[],indices=[];
 for(const z of [-6.8,-3.2,.4]){
  // Two crossed ribbons in the actual light direction, softly feathered
  // and visually tied to the projected window grid below.
  const x=-9.54, wx=.86;
  for(const sign of [-1,1]){
   const i=pos.length/3;
   pos.push(x,3.75-sign*.20,z-wx,x,3.75+sign*.20,z+wx,
    -.21,.046,z+3.07-wx*1.31-sign*.37,-.21,.046,z+3.07+wx*1.31+sign*.37);
   uv.push(0,0,1,0,0,1,1,1);
   indices.push(i,i+1,i+2,i+2,i+1,i+3);
  }
 }
 const volumes=new T.BufferGeometry();
 volumes.setAttribute('position',new T.Float32BufferAttribute(pos,3));volumes.setAttribute('uv',new T.Float32BufferAttribute(uv,2));volumes.setIndex(indices);
 const shafts=new T.Mesh(volumes,volume);shafts.name='Clerestory light through suspended dust';stage.add(shafts);
 return {floor,stage};
}

// A presentation grade for the existing spar partner, not a costume or a
// stats change. Keep the player's blue/copper identity but reserve high
// colour contrast for the opponent's signal and the existing action ring.
export function gradeWalkerForFurnace(scene){
 const finishes=new Map([
  ['Pale ceramic mask',[[.29,.33,.35],.49]],
  ['Deep petrol ceramic enamel',[[.036,.079,.104],.52]],
  ['Blued steeling',[[.062,.082,.096],.52]],
  ['Darkened bronze plates',[[.239,.151,.110],.44]],
  ['Sea-glass visor',[[.025,.171,.194],.32]],
  ['Brushed edge',[[.23,.26,.28],.45]],
  ['Ivory heat shield enamel',[[.34,.30,.25],.55]],
  ['Deep indigo duck canvas',[[.036,.071,.113],.69]],
  ['Oxblood flameproof wrap',[[.22,.042,.028],.81]],
 ]);
 const swapped=new Map();
 const shade=m=>{
  const finish=finishes.get(m?.name);
  if(!finish||!m.isMeshStandardMaterial)return m;
  if(swapped.has(m))return swapped.get(m);
  const mat=m.clone(),[rgb,roughness]=finish;
  mat.color.setRGB(...rgb);
  mat.roughness=roughness;
  mat.emissiveIntensity*=.73;
  swapped.set(m,mat);
  return mat;
 };
 scene.traverse(o=>{
  if(!o.isMesh||!o.material)return;
  o.material=Array.isArray(o.material)?o.material.map(shade):shade(o.material);
 });
}
