import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const H=(a,b)=>{const k=Math.sin(a*127.19+b*413.41+49.3)*43578.516;return k-Math.floor(k);};
const cloudV=`
 attribute float mistSeed;
 attribute float ageOffset;
 uniform float yardVapourTime;
 varying vec2 fogUV;
 varying float fSeed;
 varying float age;
 void main(){
  fogUV=uv;
  fSeed=mistSeed;
  float k=yardVapourTime*.18+ageOffset;
  age=fract(k);
  vec3 root=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
  vec3 q=root+vec3(-.72*age*age-.039*sin(8.*age+fSeed)*age,3.36*age,1.57*age*age+.12*age*sin(mistSeed+age*5.));
  float wiggle=.81+.26*sin(mistSeed+age*4.2);
  float size=(.39+1.94*age)*wiggle;
  vec4 eye=viewMatrix*vec4(q,1.0);
  eye.xy+=vec2(position.x*size,position.y*size*.89);
  gl_Position=projectionMatrix*eye;
 }
 `;
const cloudF=`
 uniform float yardVapourTime;
 uniform vec3 vapourTint;
 varying vec2 fogUV;
 varying float fSeed;
 varying float age;
 float vapH(vec3 p){p=fract(p*vec3(.1031,.1099,.1387));p+=dot(p,p.yxz+31.32);return fract((p.x+p.z)*p.y);}
 float vapN(vec3 p){
  vec3 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  float a=mix(mix(vapH(q),vapH(q+vec3(1,0,0)),f.x),mix(vapH(q+vec3(0,1,0)),vapH(q+vec3(1,1,0)),f.x),f.y);
  q.z+=1.;
  float b=mix(mix(vapH(q),vapH(q+vec3(1,0,0)),f.x),mix(vapH(q+vec3(0,1,0)),vapH(q+vec3(1,1,0)),f.x),f.y);
  return mix(a,b,f.z);
 }
 void main(){
  vec2 f=(fogUV-.5)*2.;
  float scaleF=.51+.42*age;
  float shape=1.0-smoothstep(.24,1.03,length(vec2(f.x*1.12,f.y))+ .20*sin((f.y-f.x)*4.2)*age);
  float wiggle=vapN(vec3(f*vec2(5.1,6.7)+vec2(age*2.12,-yardVapourTime*.35),fSeed*.078+age*.83));
  float fine=vapN(vec3(f*13.6,fSeed*.291+yardVapourTime*.52));
  float vein=smoothstep(.18,.72,.73*wiggle+.27*fine);
  float alpha=shape*vein*.31*scaleF*(1.-smoothstep(.43,1.,age))*smoothstep(.02,.16,age);
  if(alpha<.006)discard;
  gl_FragColor=vec4(vapourTint*(.86+.16*vein),alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }
 `;
export function buildWestJunctionWorkingVapour(scene,base,yards, wheel){
 const land=base.getObjectByName('WIP_precinct_ground'),native=land?.geometry;
 if(!native||yards?.length!==2||wheel?.realPaddles!==25)throw Error('Operating pressure works and field wheel required');
 const [[x,y,z],[a,b,c]]=yards.map(row=>row.center);
 const positions=[V(x-3.21,y+.54,z+2.41),V(x+3.11,y+.46,z-2.32),V(a+1.07,b+1.01,c+.24),V(wheel.location[0]+2.76,1.17,wheel.location[1]+.41)];
 const root=new T.Group();root.name='West Junction · four very light pressure vapour plumes';
 const cap=new T.InstancedMesh(new T.CylinderGeometry(.145,.18,.17,12),new T.MeshStandardMaterial({color:'#75674e',metalness:.28,roughness:.81}),positions.length);
 const ring=new T.InstancedMesh(new T.TorusGeometry(.115,.031,7,14).rotateX(Math.PI/2),new T.MeshStandardMaterial({color:'#737e73',metalness:.23,roughness:.74}),positions.length);
 const o=new T.Object3D();
 for(const [i,p] of positions.entries()){
  o.position.copy(p);o.updateMatrix();cap.setMatrixAt(i,o.matrix);ring.setMatrixAt(i,o.matrix);
 }
 cap.computeBoundingSphere();ring.computeBoundingSphere();cap.receiveShadow=ring.receiveShadow=true;
 const clock={value:0},g=new T.PlaneGeometry(1,1),count=44,data=[],offset=[];
 for(let i=0;i<count;i++){data.push(i+H(i,31)*11.13);offset.push((i%11+.32*H(i,70))/11);}
 g.setAttribute('mistSeed',new T.InstancedBufferAttribute(new Float32Array(data),1));
 g.setAttribute('ageOffset',new T.InstancedBufferAttribute(new Float32Array(offset),1));
 const cloud=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:{yardVapourTime:clock,vapourTint:{value:C('#bdcbca')}},
  vertexShader:cloudV,fragmentShader:cloudF,depthWrite:false,transparent:true,side:T.DoubleSide}),count);
 for(let i=0;i<count;i++){
  const p=positions[Math.floor(i/11)];
  o.position.copy(p).add(V((H(i,16)-.5)*.11,.16,(H(i,21)-.5)*.17));
  o.updateMatrix();cloud.setMatrixAt(i,o.matrix);
 }
 cloud.frustumCulled=false;cloud.renderOrder=4;root.add(cap,ring,cloud);scene.add(root);
 return {root,at(t){if(!Number.isFinite(t))throw Error('Finite draw phase');clock.value=t;return clock.value;},
  toggle(on){if(land.geometry!==native)throw Error('Original Junction terrain changed');root.visible=!!on;},
  receipt:{plumes:positions.length,puffs:count,amortizedBatches:3,changedOriginalPipeGeometry:false,editedNativeRoute:false,addedColliders:0}};
}
