import * as T from 'three';
const {sin,cos,PI}=Math,TAU=2*PI;
const rand=n=>{const a=43758.5453*sin(n*91.73+49.13);return a-Math.floor(a);};
const G=(x,c,r)=>Math.exp(-(((x-c)/r)**2)),S=T.MathUtils.smoothstep;
export function fitBramRidgeline(head,cap,undercoat){
 const P=cap.attributes.position,N=cap.attributes.normal,vs=[],uv=[],ink=[],idx=[];
 function root(u,v,d){
  const x=(u%1+1)%1*64,y=T.MathUtils.clamp(v,.001,.998)*40,i=Math.floor(x),j=Math.floor(y),s=x-i,t=y-j,k=j*65+i;
  const at=(A,j)=>new T.Vector3().fromBufferAttribute(A,j),ave=A=>at(A,k).lerp(at(A,k+1),s).lerp(at(A,k+65).lerp(at(A,k+66),s),t);
  return ave(P).addScaledVector(ave(N).normalize(),d);
 }
 function style(u,v){
  const a=TAU*u,tilt=Math.atan2(sin(a+.31),cos(a+.31)),front=Math.max(0,cos(a));
  const wave=G(tilt,.26,.86)*G(v,.46,.24)*S(v,.07,.22),fold=.00083*sin(29*a+9*v+.70*sin(5*a-5*v))*sin(PI*v);
  return .00145+.0098*wave+.0025*sin(PI*v)*front+fold;
 }
 function rimAt(u){const a=TAU*u;return .029+.066*Math.abs(sin(a))+.028*(1-Math.max(0,cos(a)));}
 function laid(u,v,extra=0){
  const rim=rimAt(u),t=T.MathUtils.clamp((v-rim)/(1-rim),0,1);
  const bias=.040*sin(TAU*u-.55)*sin(PI*t);
  return root(u+bias,v,style(u,v)+extra);
 }
 // Torso viewer can resolve hair from all sides: a fitted combed skin
 // is sculpted directly from the cranium, then thin overlapping fibers
 // follow its rib direction. No floating plugs out beyond the back.
 const C=196,R=54,fieldV=[],fieldU=[],fieldI=[];
 for(let j=0;j<=R;j++)for(let i=0;i<=C;i++){
  const u=i/C,t=j/R,rim=rimAt(u);
  const v=rim+(1-rim)*t,p=laid(u,v);
  fieldV.push(...p.toArray());fieldU.push(u,t);
  const z=j*(C+1)+i;if(i<C&&j<R)fieldI.push(z,z+1,z+C+1,z+1,z+C+2,z+C+1);
 }
 const field=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(fieldV,3)).setAttribute('uv',new T.Float32BufferAttribute(fieldU,2)).setIndex(fieldI);field.computeVertexNormals();
 const brown=undercoat.color.clone().lerp(new T.Color(0x4d3c28),.52);
 const mat=new T.MeshPhysicalMaterial({color:brown,side:T.DoubleSide,transparent:true,depthWrite:false,roughness:.735,metalness:0,anisotropy:.23,sheen:.16,sheenRoughness:.79,sheenColor:0x77664d,specularIntensity:.28});
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 bramUv;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbramUv=uv;');
  s.fragmentShader='varying vec2 bramUv;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float a=bramUv.x*6.283185,t=bramUv.y;
   float comb=bramUv.x*204.+1.6*sin(8.*t+3.*a)+.24*sin(18.*t+5.*a);
   float finer=cos(6.283185*comb)*(1.-smoothstep(.16,1.09,fwidth(comb)));
   float group=cos(28.*a+7.*t+.54*sin(4.*a-7.*t));
   float rise=.081+.018*sin(a*4.+.9);
   diffuseColor.a*=smoothstep(rise-.06,rise+.15,t);
   float grey = smoothstep(.42,.9,abs(sin(a)))*(1.-smoothstep(.32,.70,t))*(.15+.085*group);
   diffuseColor.rgb=mix(diffuseColor.rgb*(.94+.127*finer+.078*group),vec3(.208,.180,.150),grey);
  `);
 };
 const surface=new T.Mesh(field,mat);surface.name='Bram | connected swept wave';head.add(surface);
 // Highlight-bearing thin locks are more tightly grouped on the crown
 // than the pinkish temple fade. Grey fibres break up the roots, not tips.
 for(let k=0;k<970;k++){
  const u=(k+.46)/970+.022*rand(k+9),a=TAU*u,front=Math.max(0,cos(a));
  const shaft=.109+.725*rand(k+19),r=G(a>PI?a-TAU:a,-.27,.99),s=S(shaft,.083,.24);
  const length=(.071+.095*front+.053*r)*(.43+.64*rand(k+18))*s;
  const shift=(.024+.060*front)*(.68+.60*rand(k+39))*(s*.87+.13);
  const width=(.00041+.00091*r+.00039*sin(PI*shaft))*(.55+.75*rand(k+42))*s;
  const crest=(.00092+.00335*r)*(.57+.54*rand(k+48))*s;
  const grey=Math.abs(sin(a))>(.79+.18*rand(k+3))&&shaft<.40&&rand(k+18)<.49;
  const row=vs.length/3;
  for(let j=0;j<=11;j++){
   const t=j/11,sweep=u+shift*t+.004*sin(PI*t+.1*k)*t*r,v=Math.min(.982,shaft+length*t);
   const extra=.00058+(.49*crest+.0011*r)*sin(PI*t)**1.28;
   const middle=laid(sweep,v,extra),direction=laid(sweep+.002,v).sub(laid(sweep-.002,v)).normalize();
   const w=width*(.40+.60*sin(PI*t)**.55)*(1-.991*t**2.7);
   for(const side of [-1,1]){
    vs.push(...middle.clone().addScaledVector(direction,side*w).toArray());uv.push((side+1)*.5,t);
    const shade=.81+.15*rand(k+7)+.058*sin(t*PI);
    ink.push(shade*(grey?1.13:1),shade*(grey?1.17:.986),shade*(grey?1.20:.95));
   }
   if(j<11){const z=row+j*2;idx.push(z,z+1,z+2,z+1,z+3,z+2);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(vs,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(ink,3)).setIndex(idx);g.computeVertexNormals();
 const fibres=new T.Mesh(g,new T.MeshPhysicalMaterial({color:brown,side:T.DoubleSide,roughness:.74,vertexColors:true,anisotropy:.26,specularIntensity:.25,sheen:.13}));
 fibres.name='Bram | rooted swept crown and grey temples';head.add(fibres);return fibres;
}
