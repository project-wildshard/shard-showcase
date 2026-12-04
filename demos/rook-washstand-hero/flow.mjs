import * as T from 'three';
import {waterY,mouth,impact,drain} from './hero.mjs';
const period=4;
const V=(...p)=>new T.Vector3(...p);
const W=.809,D=.270;
const VS=`
varying vec3 point;
varying vec3 cameraDir;
void main(){
 point=position;
 cameraDir=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`;
const FS=`
varying vec3 point;
varying vec3 cameraDir;
uniform float secs;
uniform vec2 hit;
uniform vec2 drainPosition;
float wave(vec2 p){
 float d=length(p-hit);
 float r=0.;
 for(int i=0;i<5;i++){
  float f=fract(secs*.75+float(i)*.2);
  float h=d-(.018+f*.345);
  r+=sin(h*203.)*exp(-h*h*1300.)*(1.-f)*.00096;
 }
 float swirl=atan(p.y-drainPosition.y,p.x-drainPosition.x);
 float dist=length(p-drainPosition);
 return r+.000833*sin(p.x*55.+p.y*29.+secs*6.283)*sin(p.y*42.+p.x*15.-secs*3.1416)+
  .0007*sin(dist*112.-3.*swirl+secs*6.283)*exp(-dist*18.);
}
void main(){
 vec2 p=point.xz;
 float h=wave(p),d=length(p-hit),r=length(p-drainPosition);
 float dx=wave(p+vec2(.004,0))-h,dz=wave(p+vec2(0,.004))-h;
 vec3 N=normalize(vec3(-dx,.004,-dz)),V=normalize(cameraDir),L=normalize(vec3(-.441,.771,.451));
 float fresnel=.039+.85*pow(1.-max(.01,dot(V,N)),4.);
 // Directional hint of the near sill and awning in the moving surface.
 // It is bounded analytic reflection, not a screen-space color sample.
 vec3 bounced=reflect(-V,N);
 // Ray against a bounded local reflection proxy of the shop bay behind
 // the bowl. Small moving ripples break the reflected wood strips.
 float hitTime=(-.515-p.y)/min(-.001,bounced.z);
 vec2 w=vec2(p.x,0.)+max(0.,hitTime)*bounced.xy;
 float fwidthX=clamp(fwidth(w.x)*.50,.004,.060);
 float stiles=smoothstep(.149-fwidthX,.149+fwidthX,abs(fract(w.x/.515+.7)-.5)*.515);
 float sash=smoothstep(.024,.052,abs(w.y-.049));
 float frame=(1.-stiles)*sash*(1.-smoothstep(.47,.61,w.y));
 float sky=smoothstep(.025,.43,bounced.y);
 vec3 glass=mix(vec3(.082,.126,.110),vec3(.327,.424,.452),sky*.88);
 vec3 skyRef=mix(glass,vec3(.088,.072,.042),frame*(1.-step(0.,bounced.z))*.76);
 float impacted=exp(-length(p-hit)*9.8);
 float rim=smoothstep(.0024,.0048,abs(dx)+abs(dz));
 skyRef+=vec3(.21,.25,.225)*rim*impacted*.48;
 float sheen=pow(max(0.,dot(normalize(V+L),N)),31.);
 float gold=pow(max(0.,dot(normalize(V+vec3(.19,.63,-.75)),N)),48.)*.17;
 float foam=exp(-d*47.)*(.21+.12*cos(secs*12.566))+exp(-r*42.)*.10;
 vec3 basin=vec3(.067,.106,.093)+exp(-p.y*p.y*23.)*.013;
 vec3 col=mix(basin,skyRef,fresnel)+vec3(.64,.65,.53)*sheen*.27+vec3(.53,.32,.15)*gold;
 col+=vec3(.083,.115,.104)*clamp(abs(dx)+abs(dz),0.,.004)*46.;
 col+=vec3(.45,.55,.46)*foam;
 gl_FragColor=vec4(col,clamp(.45+fresnel*.71+foam*.20,.45,.88));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}
`;
export function flow(){
 const root=new T.Group();root.name='Gravitational flow, impact and drain preview';
 const pos=[0,waterY,0],ix=[],N=112,clock={value:0};
 for(let i=0;i<=N;i++){
  const a=(i%N)*6.28318530718/N,c=Math.cos(a),s=Math.sin(a);
  pos.push(W*Math.sign(c)*Math.abs(c)**.68,waterY,D*Math.sign(s)*Math.abs(s)**.68);
  if(i)ix.push(0,i+1,i);
 }
 const plane=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3));plane.setIndex(ix);plane.computeVertexNormals();
 const pool=new T.Mesh(plane,new T.ShaderMaterial({uniforms:{secs:clock,hit:{value:new T.Vector2(impact[0],impact[2])},
  drainPosition:{value:new T.Vector2(drain[0],drain[2])}},vertexShader:VS, fragmentShader:FS,transparent:true,depthWrite:false,side:T.DoubleSide}));
 pool.renderOrder=3;root.add(pool);
 const points=[];
 for(let i=0;i<=24;i++){
  const t=i/24;
  points.push(V(mouth[0]+(impact[0]-mouth[0])*t,mouth[1]-.0005-(mouth[1]-impact[1])*t*t,
   mouth[2]+(impact[2]-mouth[2])*t));
 }
 const curve=new T.CatmullRomCurve3(points);
 const g=new T.TubeGeometry(curve,36,.0098,8,false), p=g.attributes.position;
 for(let j=0;j<=36;j++){
  const t=j/36,c=curve.getPointAt(t),scale=1.15-.33*t+.077*Math.sin(t*6.283*6);
  for(let i=0;i<=8;i++){
   const k=j*9+i;
   p.setXYZ(k,c.x+(p.getX(k)-c.x)*scale,p.getY(k),c.z+(p.getZ(k)-c.z)*scale);
  }
 }
 g.computeVertexNormals();
 const jet=new T.Mesh(g,new T.MeshStandardMaterial({color:0xafcfc6,roughness:.22,metalness:.13,transparent:true,opacity:.70,depthWrite:false}));
 jet.renderOrder=4;root.add(jet);
 const drops=new T.InstancedMesh(new T.SphereGeometry(1,9,6),new T.MeshStandardMaterial({color:0xc4d4bd,roughness:.30,metalness:.07,transparent:true,opacity:.79,depthWrite:false}),34);
 drops.frustumCulled=false;drops.renderOrder=5;root.add(drops);
 const o=new T.Object3D();
 const hash=n=>{const d=Math.sin(n*136.4+8.391)*41371.363;return d-Math.floor(d);};
 const result={root,period,setTime(seconds){
  const t=(seconds%period+period)%period;clock.value=t;
  jet.material.opacity=.69+.05*Math.sin(t*6.2831853);
  let maxWidth=0,minY=2,maxY=0;
  for(let i=0;i<34;i++){
   const phase=(t*(i<24?2:1.5)+hash(i))%1, theta=hash(i+39)*6.2831853;
   const radius=.093*phase*(.21+hash(17+i))+.009;
   if(i<24){
    o.position.set(impact[0]+Math.cos(theta)*radius,waterY+.003+(.22+hash(i+88)*.26)*phase*(1-phase),impact[2]+Math.sin(theta)*radius);
    const s=.0015+hash(i+690)*.0023;o.scale.set(s,s*(1.15+.32*phase),s);
   }else{
    o.position.copy(curve.getPoint(phase));o.scale.set(.0033,.0076+phase*.004,.0033);
   }
   minY=Math.min(minY,o.position.y);maxY=Math.max(maxY,o.position.y);
   if(i<24)maxWidth=Math.max(maxWidth,Math.hypot(o.position.x-impact[0],o.position.z-impact[2]));
   o.updateMatrix();drops.setMatrixAt(i,o.matrix);
  }
  drops.instanceMatrix.needsUpdate=true;
  return {minY,maxY,maxWidth};
 }};
 result.setTime(0);
 return result;
}
