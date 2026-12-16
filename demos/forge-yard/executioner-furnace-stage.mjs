// Opt-in encounter lighting and dressing. No authored collision changes.
import * as T from 'three';

export function createExecutionerFurnaceStage(scene){
 const stage=new T.Group();stage.name='Executioner foundry threshold';scene.add(stage);
 const floor=scene.getObjectByName('Foundry evening shift')?.children.find(
  o=>o.isMesh&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters.width===26);
 if(!floor)throw Error('Foundry floor missing');
 const mat=floor.material.clone();
 mat.color.setHex(0xa29c8c);
 mat.roughness=.66;
 mat.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 vFurnaceWorld;\n'+shader.vertexShader.replace(
   '#include <begin_vertex>','#include <begin_vertex>\nvFurnaceWorld=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader=`
   varying vec3 vFurnaceWorld;
   float fh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   float fn(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(fh(i),fh(i+vec2(1,0)),a.x),mix(fh(i+vec2(0,1)),fh(i+vec2(1)),a.x),a.y);
   }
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
 mat.customProgramCacheKey=()=> 'executioner-forge-floor-v1';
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
 for(const x of [-6.25,-2.65,.95,4.55]){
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
 return {floor,stage};
}
