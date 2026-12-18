import * as T from 'three';
const {sin,cos,PI}=Math;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const noise=n=>{const x=Math.sin(n*93.173+31.4)*41257.43;return x-Math.floor(x);};

// Radial interpolation of the fitted scalp, in the live face's own
// parameter space. Hair uses geometry, not extra painted vertical lanes.
export function buildHedgefell(head,scalp,base){
 const P=scalp.attributes.position,N=scalp.attributes.normal,position=[],faces=[],colors=[],uv=[];
 const sample=(u,v,d)=>{
  const X=((u%1+1)%1)*64,Y=clamp(v,.0001,.998)*40,i=Math.floor(X),j=Math.floor(Y),x=X-i,y=Y-j,k=j*65+i;
  const at=(A,i)=>new T.Vector3().fromBufferAttribute(A,i);
  const blend=A=>at(A,k).lerp(at(A,k+1),x).lerp(at(A,k+65).lerp(at(A,k+66),x),y);
  return blend(P).addScaledVector(blend(N).normalize(),d);
 };
 const groups=2280;
 for(let k=0;k<groups;k++){
  const cell=k%114,band=Math.floor(k/114),du=(cell+.15+.70*noise(k+9))/114;
  const a=du*2*PI,fore=Math.max(0,cos(a)),side=Math.abs(sin(a)),rear=Math.max(0,-cos(a));
  const flow=Math.atan2(sin(a+.24),cos(a+.24));
  const top=Math.exp(-((flow/.77)**2));
  const start=.048+.082*side+.053*rear;
  const root=start+(band+.2+.67*noise(k+8))/20*(.974-start);
  const trim=T.MathUtils.smoothstep(root,start,start+.186);
  if(noise(k+84)>trim*(.81+.19*fore)+.027)continue;
  const wave=T.MathUtils.smoothstep(root,.17,.47)*(1-.59*T.MathUtils.smoothstep(root,.68,.95));
  const grow=(.035+.150*wave*top+.060*wave)*( .41+.65*noise(k+13))*trim;
  const drift=(.007+.034*top)*wave*(noise(k+19)*.53+.65)*(fore>0?.86:-.35);
  const lift=(.00055+.0022*top+.0017*fore)*wave*(.39+.76*noise(k+28));
  const width=(.00046+.00120*wave)*(.53+.73*noise(k+30))*(.35+.65*trim);
  const count=10,base=position.length/3;
  for(let j=0;j<=count;j++){
   const t=j/count,arc=du+drift*t**1.14+.004*sin(PI*t+.4)*t*wave,th=root+grow*t;
   const center=sample(arc,th,.00019+lift*sin(PI*t*.76));
   const vector=sample(arc+.003,th,.0001).sub(sample(arc-.003,th,.0001)).normalize();
   const w=width*(.43+.57*sin(PI*t)**.71)*(1-.99*t**2.42);
   for(const side of [-1,1]){
    const p=center.clone().addScaledVector(vector,w*side);position.push(...p.toArray());uv.push((side+1)/2,t);
    const shade=(.77+.23*noise(k+73))*(.94+.096*t)*(.96+.04*trim);
    colors.push(shade,shade*.996,shade*.96);
   }
   if(j<count){const p=base+j*2;faces.push(p,p+1,p+2,p+1,p+3,p+2);}
  }
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(position,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(faces);
 geo.computeVertexNormals();
 const mat=new T.MeshPhysicalMaterial({color:base.color.clone().lerp(new T.Color(0x4a3830),.32),side:T.DoubleSide,roughness:.76,metalness:0,vertexColors:true,anisotropy:.23,specularIntensity:.25,sheen:.10,sheenColor:0x795d4b,sheenRoughness:.81});
 const fibers=new T.Mesh(geo,mat);fibers.name='Hedgefell / continuous-root short fibres';head.add(fibers);
 return fibers;
}
