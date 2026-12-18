import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const rnd=i=>{const v=Math.sin(13.115*i+2.3)*43758.54;return v-Math.floor(v);};
const wrap=(x)=>((x%1)+1)%1;
const rubber=(x)=>Math.max(0,Math.min(1,x));
export function addGarnetBraid(head,cap,color){
 const P=cap.attributes.position,N=cap.attributes.normal,a=V(),b=V(),c=V();
 const point=(u,v,raise=0)=>{
  const U=wrap(u)*64,Q=rubber(v)*39.999,i=Math.floor(U),j=Math.floor(Q),k=j*65+i;
  const span=q=>new T.Vector3().fromBufferAttribute(q,k).lerp(a.fromBufferAttribute(q,k+1),U-i)
   .lerp(b.fromBufferAttribute(q,k+65).lerp(c.fromBufferAttribute(q,k+66),U-i),Q-j);
  return span(P).addScaledVector(span(N).normalize(),raise);
 };
 const p=[],idx=[],uv=[],w=[],pigment=[];
 const strandTone=new T.Color();
 function ribbon(path,halfWidth,L,S,tint,moving=0,shape=.19){
  const curve=new T.CatmullRomCurve3(path),frames=curve.computeFrenetFrames(L,false),first=p.length/3;
  for(let j=0;j<=L;j++){
   const t=j/L,center=curve.getPointAt(t),width=halfWidth(t),dir=frames.normals[j],out=frames.binormals[j];
   for(let i=0;i<=S;i++){
    const theta=2*Math.PI*i/S,n=Math.cos(theta),o=Math.sin(theta),local=center.clone().addScaledVector(dir,width*n).addScaledVector(out,width*shape*o);
    p.push(...local.toArray());uv.push(i/S,t);w.push(moving*t*t*(3-2*t));
    strandTone.copy(tint).multiplyScalar(.80+.15*n*n+.050*Math.cos(7*theta+12*t));pigment.push(...strandTone.toArray());
    if(j<L&&i<S){const k=first+j*(S+1)+i;idx.push(k,k+1,k+S+1,k+1,k+S+2,k+S+1);}
   }
  }
 }
 const base=color.clone().multiplyScalar(.66);
 const warm=base.clone().lerp(new T.Color(0x5a372d),.33);
 const tied=point(.425,.640,.0035),gather=tied.clone().add(V(-.007,-.006,-.017));
 // Top sections are raked across measured scalp to a real off-centre gathering point.
 for(let j=0;j<54;j++){
  const u=(j+.38)/54,side=u<.48?1:-1,pull=.31*Math.sin((u-.425)*Math.PI*2),start=.035+.045*Math.sin(2.8*j)**2;
  const root=point(u,start,.00062),curve=[root,point(u+pull*.13,.24,.00105),point(u+pull*.25,.48,.0012),point(.425-(.425-u)*.31,.66,.00145),gather.clone().add(V(.011*Math.sin(u*6.28),.007*Math.cos(u*6.28),0))];
  const tint=base.clone().lerp(warm,(.32+.37*Math.sin(j*7.1)**2));
  ribbon(curve,t=>(.0022+.00066*rnd(j+88))*(.46+.61*Math.sin(Math.PI*t)**.8)*(1-.56*t**3),20,7,tint,0,.25);
 }
 // The plait follows a single changing spine, with trefoil-shaped lobes rotating
 // around it at different phase. Its width and pitch taper toward the clasp.
 const side=gather.x>0?1:-1;
 const spine=new T.CatmullRomCurve3([gather,gather.clone().add(V(side*.028,-.024,-.013)),
  V(side*.105,-.035,-.075),V(side*.123,-.085,-.042),V(side*.109,-.146,.011),V(side*.101,-.200,.039),V(side*.087,-.256,.048)]);
 const F=spine.computeFrenetFrames(72,false);
 for(let braid=0;braid<3;braid++){
  const turn=[];
  for(let j=0;j<=72;j++){const t=j/72,phase=braid*2*Math.PI/3+2*Math.PI*(7.2*t+.48*t*t),width=.00845*(1-.74*t**1.6),base=spine.getPointAt(t);
   turn.push(base.addScaledVector(F.normals[j],width*Math.cos(phase)).addScaledVector(F.binormals[j],width*Math.sin(phase)));
  }
  ribbon(turn,t=>.0103*(1-.76*t**1.66),108,10,base.clone().lerp(warm,.30+.16*braid),.77,.88);
 }
 // Fine staggered roots extend a few millimetres beyond the cap edge.
 // The crown surface is sampled for the tangent at the base, so these
 // follow the hairline rather than floating or making a straight ring.
 for(let j=0;j<110;j++){
  const u=(j+.52*rnd(j+171))/110,side=Math.sin(u*Math.PI*2),trail=.00032+.00194*rnd(j+239)**2;
  const edge=point(u,.007,.001);
  const shape=[point(u+.004,.082,.0014),point(u+.002,.030,.0013),edge,
   edge.clone().add(V(side*trail*.90,-trail,(1-2*Math.abs(u-.5))*(-.0011)))];
  ribbon(shape,t=>.00056*(.66+.48*Math.sin(Math.PI*t))*(1-.98*t*t),8,6,base.clone().lerp(warm,rnd(j+5)*.68),0,.31);
 }
 for(let j=0;j<10;j++){
  const u=j/9,s=j<5?1:-1,a0=s*(.066+.027*(u%0.5)),root=point(a0,.42+.19*u,.002);
  const end=point(a0+s*.083,.013,.003);
  const curve=[root,point(a0+s*.049,.21,.003),end,end.clone().add(V(.011*s,-.024-.031*u,-.007-.012*u))];
  ribbon(curve,t=>.0038*(.30+.71*Math.sin(Math.PI*t)**1.2)*(1-.91*t*t),20,7,warm,.08,.69);
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('strandWeight',new T.Float32BufferAttribute(w,1)).setAttribute('color',new T.Float32BufferAttribute(pigment,3)).setIndex(idx);
 geo.computeVertexNormals();
 const phase={value:0},travel={value:.14};
 const mat=new T.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,roughness:.63,specularIntensity:.34,sheen:.19,sheenRoughness:.72,sheenColor:warm});
 mat.customProgramCacheKey=()=>'garnet-braid-directional-v1';
 mat.onBeforeCompile=sh=>{
  sh.uniforms.ropePhase=phase;sh.uniforms.ropeTravel=travel;
  sh.vertexShader='varying vec2 fibre; attribute float strandWeight; uniform float ropePhase; uniform float ropeTravel;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfibre=uv;float t=ropePhase-position.y*6.2;transformed+=ropeTravel*strandWeight*vec3(.008*sin(t),.002*cos(t*2.),.009*cos(t+.3));');
  sh.fragmentShader='varying vec2 fibre;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat s=fibre.x*26.+.28*sin(fibre.y*8.);diffuseColor.rgb*=.93+.12*cos(s*6.28318)*(1.-smoothstep(.29,.93,fwidth(s)));');
 };
 const mesh=new T.Mesh(geo,mat);mesh.name='Ivara / three-strand wayfarer braid';mesh.castShadow=true;head.add(mesh);
 const tie=new T.Mesh(new T.TorusGeometry(.0138,.00215,8,36),new T.MeshStandardMaterial({color:0x54413b,roughness:.82}));
 tie.position.copy(gather);tie.lookAt(gather.clone().add(spine.getTangentAt(.02)));tie.castShadow=true;head.add(tie);
 head.userData.fitGroom=(t,walk)=>{phase.value=t;travel.value=walk?1:.14;};
}
