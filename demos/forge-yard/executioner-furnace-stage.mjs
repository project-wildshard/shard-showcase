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

export function createExecutionerFurnaceStage(scene){
 const stage=new T.Group();stage.name='Executioner foundry threshold';scene.add(stage);
 const floor=scene.getObjectByName('Foundry evening shift')?.children.find(
  o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters.width===26);
 if(!floor)throw Error('Foundry floor missing');
 const mat=floor.material.clone();
 mat.color.setHex(0xa29c8c);
 mat.roughness=.66;
 const noise=floorNoiseTexture();
 mat.onBeforeCompile=shader=>{
  shader.uniforms.forgeFloorNoise={value:noise};
  shader.vertexShader='varying vec3 vFurnaceWorld;\n'+shader.vertexShader.replace(
   '#include <begin_vertex>','#include <begin_vertex>\nvFurnaceWorld=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader=`
   varying vec3 vFurnaceWorld;
   uniform sampler2D forgeFloorNoise;
   float fn(vec2 p){return texture2D(forgeFloorNoise,p*.03125).r;}
  `+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   vec2 p=vFurnaceWorld.xz;
   vec2 s=p+vec2(.11,-.14)*fn(p*1.33)+.06*fn(p*4.8);
   float cloud=fn(p*1.12), pile=fn(p*15.);
   float abrasion=fn(vec2(p.x*9.,p.y*31.)+pile*.29);
   float texel=length(fwidth(p));
   float grit=fn(p*107.)*(1.-smoothstep(.002,.017,texel));
   float stone=smoothstep(.66,.92,pile*.71+cloud*.29);
   float poured=smoothstep(.47,.79,.54*cloud+.46*fn(p*.66+16.8));
   float puddle=.39*smoothstep(.68,.91,.84*fn(p*.73+22.4)+.16*fn(p*6.));
   vec2 b=vec2(.895*s.x-.446*s.y,.446*s.x+.895*s.y);
   float mills=(1.-smoothstep(.008,.043,abs(fract((p.x+.13*p.y)*.23)-.5)))*
                smoothstep(.38,.81,fn(vec2(p.x*2.,p.y*8.3)));
   diffuseColor.rgb*=.64+.27*cloud+.20*abrasion+.24*grit-.29*mills;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.143,.137,.121),stone*.21);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.094,.105,.102),puddle*.65);
   roughnessFactor=clamp(.77+.11*poured+.05*stone-.31*puddle-.09*mills,.27,.93);
   float pane=(1.-smoothstep(.39,.47,abs(fract((b.x+.32)/3.12)-.5)))*
              (1.-smoothstep(.36,.46,abs(fract((b.y+.1)/2.28)-.5)));
   pane*=smoothstep(-7.4,-4.9,b.y)*(1.-smoothstep(-.96,.46,b.y))*
         smoothstep(-5.2,-3.7,b.x)*(1.-smoothstep(1.9,3.9,b.x));
   float grainSlope=.0013*pile+.00061*abrasion-.0031*mills+.0014*grit;
  `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
   vec3 sx=cross(py,normal),sy=cross(normal,px);
   float handed=dot(px,sx);
   vec3 shallow=sign(handed)*(dFdx(grainSlope)*sx+dFdy(grainSlope)*sy)/max(1e-9,abs(handed));
   normal=normalize(normal-shallow*min(.56,.30/max(.00001,length(shallow))));
  `).replace('#include <opaque_fragment>',`
   outgoingLight+=vec3(.51,.53,.53)*pane*(.045+.16*puddle+.032*grit+.060*abrasion);
   #include <opaque_fragment>
  `);
 };
 mat.customProgramCacheKey=()=> 'executioner-forge-floor-v2';
 floor.material=mat;
 const frameMat=new T.MeshStandardMaterial({color:0x2e3335,metalness:.54,roughness:.55});
 const glass=new T.MeshStandardMaterial({color:0x657b86,metalness:.08,roughness:.67,emissive:0x91bbd2,
  emissiveIntensity:.56,side:T.DoubleSide});
 const clip=new T.MeshStandardMaterial({color:0x45525c,metalness:.10,roughness:.67,emissive:0x84a9bd,emissiveIntensity:.23,side:T.DoubleSide});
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
 // A little suspended forge dust, feathered along the actual direction
 // from the high windows. Keep it behind the playable fight and far
 // dimmer than the mask; no bright full-screen fog or gameplay cues.
 const volume=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  uniforms:{pale:{value:new T.Color(0xa2c5d6)}},
  vertexShader:`varying vec2 vShaft; varying vec3 vShaftWorld;
   void main(){vShaft=uv; vShaftWorld=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform vec3 pale; varying vec2 vShaft; varying vec3 vShaftWorld;
   void main(){
    float bank=1.-smoothstep(.12,.5,abs(vShaft.x-.5));
    float fade=smoothstep(0.,.16,vShaft.y)*(1.-smoothstep(.55,1.,vShaft.y));
    float slit=.55+.22*sin(vShaft.x*19.5+.7*sin(12.*vShaft.y));
    float dust=.88+.12*sin(7.*vShaftWorld.x+10.*vShaftWorld.y-5.*vShaftWorld.z);
    gl_FragColor=vec4(pale,bank*fade*slit*dust*.095);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 const pos=[],uv=[],indices=[];
 for(const [x,z,wx] of [[-6.15,-9.39,.85],[-2.60,-9.40,.91],[1.05,-9.44,.82]]){
  const index=pos.length/3;
  // Cross the strips so the fade stays readable when the camera orbits.
  for(const sign of [-1,1]){
   const i=pos.length/3;
   pos.push(x-wx,4.08-sign*.21,z,x+wx,4.08+sign*.21,z,
    x+3.22-wx*1.6,.045,-3.29-sign*.37,x+3.22+wx*1.6,.045,-3.29+sign*.37);
   uv.push(0,0,1,0,0,1,1,1);
   indices.push(i,i+1,i+2,i+2,i+1,i+3);
  }
  if(pos.length/3!==index+8)throw Error('Incomplete foundry beam');
 }
 const volumes=new T.BufferGeometry();
 volumes.setAttribute('position',new T.Float32BufferAttribute(pos,3));volumes.setAttribute('uv',new T.Float32BufferAttribute(uv,2));volumes.setIndex(indices);
 const shafts=new T.Mesh(volumes,volume);shafts.name='Clerestory light through suspended dust';stage.add(shafts);
 return {floor,stage};
}
