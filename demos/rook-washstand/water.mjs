import * as T from 'three';
const PERIOD=1.6;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const vertex='varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const surface=`varying vec2 v;
 uniform float time;
 void main(){
  vec2 p=(v-.5)*vec2(1.64,.594);
  float n=sin(p.x*24.+sin(p.y*23.+time*3.926990817)*.9)+sin(p.y*34.+p.x*12.+time*7.853981634);
  float rings=0.;
  float d=length(p-vec2(0.,-.015));
  for(int j=0;j<3;j++){
   float r=fract(time/1.6+float(j)/3.);
   rings+=exp(-pow((d-r*.229)*78.,2.))*(1.-r)*smoothstep(0.,.08,d);
  }
  float a=pow(max(0.,sin(p.x*7.1-p.y*9.+n*.38)),9.)*.11;
  vec3 color=mix(vec3(.052,.157,.139),vec3(.485,.623,.503),a+rings*.21);
  gl_FragColor=vec4(color,.92);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;
export function washWater(){
 const root=new T.Group(), time={value:0};
 root.name='WSC-VFX-005 Washstand trickle and basin rings';
 const R=64,vertices=[0,.715,0],uv=[.5,.5],indices=[];
 for(let i=0;i<=R;i++){
  const t=i*Math.PI*2/R,c=Math.cos(t),s=Math.sin(t);
  const X=.818*Math.sign(c)*Math.sqrt(Math.abs(c)),Z=.286*Math.sign(s)*Math.sqrt(Math.abs(s));
  vertices.push(X,.715,Z);uv.push(.5+X/1.64,.5+Z/.594);
  if(i)indices.push(0,i+1,i);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);
 const m=new T.ShaderMaterial({uniforms:{time},vertexShader:vertex,fragmentShader:surface,transparent:true,depthWrite:false,side:T.DoubleSide});
 const pool=new T.Mesh(g,m);pool.renderOrder=1;root.add(pool);
 const points=Array.from({length:14},(_,i)=>{
  const t=i/13;return new T.Vector3(.005*Math.sin(t*6),.926-.206*t,-.015+.019*t+Math.sin(t*4)*.011);
 });
 const jet=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),25,.0125,8,false),
 new T.MeshStandardMaterial({color:0xa2dacf,roughness:.17,metalness:.16,transparent:true,opacity:.73,depthWrite:false}));
 jet.renderOrder=2;root.add(jet);
 const drops=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:'#b2e6dd',transparent:true,opacity:.74,depthWrite:false}),12);
 drops.renderOrder=3;root.add(drops);
 const o=new T.Object3D();
 return {root,period:PERIOD,setTime(value){
  const t=((value%PERIOD)+PERIOD)%PERIOD;time.value=t;
  let low=Infinity,high=-Infinity,wide=0;
  for(let i=0;i<12;i++){
   const p=(t*2.5+.0833333333*i)%1,a=i*2.399963;
   if(i<6){
    const r=.026+.12*p;o.position.set(Math.cos(a)*r,.718+.19*p*(1-p),-.008+Math.sin(a)*r);
    o.scale.setScalar(.0065+.002*Math.sin(i));
   }else{
    o.position.set(.007*Math.sin(a),.921-.195*p,-.015+.018*p);
    o.scale.set(.0064,.014,.0064);
   }
   low=Math.min(low,o.position.y);high=Math.max(high,o.position.y);wide=Math.max(wide,Math.abs(o.position.z));
   o.updateMatrix();drops.setMatrixAt(i,o.matrix);
  }
  drops.instanceMatrix.needsUpdate=true;
  jet.material.opacity=.70+.065*Math.sin(2*Math.PI*t/PERIOD*2);
  return {low:clamp(low,0,2),high:clamp(high,0,2),depth:wide};
 }};
}
