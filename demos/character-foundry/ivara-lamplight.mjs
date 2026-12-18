import * as T from 'three';
const {sin,cos,exp,PI}=Math,TAU=PI*2;
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),wrap=t=>t-Math.floor(t);
const bell=(x,w)=>exp(-((x/w)**2)),near=(u,c)=>wrap(u-c+.5)-.5;
const M=T.MathUtils.lerp,H=T.MathUtils.smoothstep;
function sampled(cap,u,v){
 const x=wrap(u)*64,y=Math.min(.999999,Math.max(0,v))*40,i=Math.floor(x),j=Math.floor(y),n=j*65+i;
 function blend(a){return V().fromBufferAttribute(a,n).lerp(V().fromBufferAttribute(a,n+1),x-i)
   .lerp(V().fromBufferAttribute(a,n+65).lerp(V().fromBufferAttribute(a,n+66),x-i),y-j);}
 return [blend(cap.attributes.position),blend(cap.attributes.normal).normalize()];
}
const field=(u,velvet=false)=>{
 const a=TAU*u,s=sin(a),c=cos(a),rear=Math.max(0,-c);
 const falls=H(Math.abs(near(u,0)),.105,.238);
  const tuck=velvet?bell(near(u,.742),.073):0,spill=velvet?bell(near(u,.257),.059):0;
 const length=(.192+.085*rear)*falls+.026*bell(near(u,.094),.047)+.013*bell(near(u,.837),.046);
 return {a,s,c,rear,falls,tuck,spill,offset:(velvet?.064:.028)+.014*rear+.013*bell(near(u,.10),.14),length:velvet?length*.78-.058*tuck+.042*spill:length};
};
export function lamplightPoint(cap,u,t,velvet=false){
 u=wrap(u);const {a,s,c,rear,falls,offset,length,tuck,spill}=field(u,velvet);
 const breakpoint=.73-.31*falls,leave=.023+.227*falls;
 const profile=(v,p)=>{
  const adv=offset*sin(PI*p*.57)**2+(velvet?.015*sin(5.1*p+2.3*a)*sin(PI*p):0);
  const [point,out]=sampled(cap,u+adv,v);
  const part=bell(near(u,(velvet?.822:.910)+.039*sin(PI*p)),.015);
  const folds=(.00105*cos(22*a+p*3.7)+.00063*sin(37*a+p*6.9))*sin(PI*p)**1.25;
  return point.addScaledVector(out,.00135+.0034*sin(PI*p)**.87-.0031*part*sin(PI*p)+folds);
 };
 if(t<breakpoint)return profile(M(.994,leave,t/breakpoint),t);
 const p=profile(leave,breakpoint),w=profile(leave+.012,breakpoint-.009);
 const tangent=p.clone().sub(w).normalize();
 const lip=profile(.018,breakpoint);
 const wave=.011*sin(3*a+1.87)+.0063*sin(7*a+1.53);
 const ey=-length+falls*(.006*sin(12*a+1.37)+.0018*sin(27*a+.81))+.0023*(1-falls)*sin(10*a+1.11);
 const plan=lip.clone().add(V(s*(.026+.012*rear)*falls+wave*falls-.013*s*tuck+.018*s*spill,ey,c*.023*falls-.049*falls-.023*rear*falls-.013*tuck+.020*spill));
 const d=p.distanceTo(plan);
 const first=p.clone().addScaledVector(tangent,d*.27);first.z-=.026*rear*falls;
 const second=plan.clone().add(V(s*.009*falls,d*.32,.008*falls-.031*rear*falls));
 const q=(t-breakpoint)/(1-breakpoint),v=new T.CubicBezierCurve3(p,first,second,plan).getPoint(q);
 const ear=(bell(near(u,.245),.054)+bell(near(u,.754),.061))*bell(v.y+.010,.034);
 v.x+=s*.0108*ear*H(q,0,.33);
 const ripple=(.0015*sin(26*a+2.4*q)+.00085*sin(46*a-3.2*q))*falls*H(q,.19,1);
 if(velvet){
  const wave=(.010*spill+.0051*rear)*H(q,.07,.38)*sin(q*TAU*1.11+a*.7);
  v.x+=s*wave;v.z+=c*wave*.9-.007*tuck*H(q,.1,.4);
 }
 v.x+=s*ripple;v.z+=c*ripple;
 return v;
}
export function addLamplight(head,cap,tint,velvet=false){
 const nx=179,ny=97,xyz=[],uv=[],motion=[],colors=[],ids=[];
 const dye=tint.clone().lerp(new T.Color(velvet?0x242326:0x271f21),.74),color=new T.Color();
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/ny,pt=lamplightPoint(cap,u,v,velvet),{a,falls}=field(u,velvet);
  xyz.push(...pt.toArray());uv.push(u,v);
  motion.push(falls*H(v,.61,1)**1.58);
  color.copy(dye).multiplyScalar(.79+.12*cos(a+v*1.18)+.10*cos(11*a+3.2*v));colors.push(...color.toArray());
  if(i&&j){const k=j*(nx+1)+i;ids.push(k-nx-2,k-1,k-nx-1,k-nx-1,k-1,k);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(xyz,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(colors,3))
 .setAttribute('lamplightMotion',new T.Float32BufferAttribute(motion,1)).setIndex(ids);g.computeVertexNormals();
 const norm=g.attributes.normal;
 for(let i=0;i<=ny;i++){const j=i*(nx+1),k=j+nx,v=V().fromBufferAttribute(norm,j).add(V().fromBufferAttribute(norm,k)).normalize();
  norm.setXYZ(j,...v.toArray());norm.setXYZ(k,...v.toArray());}
 const phase={value:0},travel={value:0};
 const m=new T.MeshPhysicalMaterial({color:0xffffff,side:T.DoubleSide,vertexColors:true,roughness:.72,specularIntensity:.27,sheen:.15,sheenRoughness:.81,sheenColor:0x79644c,envMapIntensity:.47,alphaToCoverage:true,alphaTest:.28});
 m.customProgramCacheKey=()=>'lamplight-single-bound-surface-2:'+String(velvet);
 m.onBeforeCompile=sh=>{
  sh.uniforms.lampPhase=phase;sh.uniforms.lampTravel=travel;
  sh.vertexShader='varying vec2 lampFiber; attribute float lamplightMotion; uniform float lampPhase,lampTravel;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlampFiber=uv;float s=lampPhase+position.y*6.;transformed+=lamplightMotion*lampTravel*vec3(sin(s)*.006,cos(s+.7)*.003,sin(s+.9)*.012);');
  sh.fragmentShader='varying vec2 lampFiber;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 p=lampFiber;
   const float tau=6.2831853;
   float grain=p.x*391.+1.56*sin(p.y*7.5+p.x*16.)+.42*sin(p.y*17.+32.*p.x);
   float detail=(1.-smoothstep(.28,1.08,fwidth(grain)))*cos(tau*grain);
   diffuseColor.rgb*=.91+.13*detail+.08*cos(tau*(p.x*41.+.49*sin(p.y*5.4+p.x*16.)));
   float w=fract(p.x-(${velvet?'.822':'.910'}+.039*sin(3.14159*p.y))+.5)-.5;
   float part=exp(-pow(w/.0051,2.))*smoothstep(.04,.13,p.y)*(1.-smoothstep(.49,.68,p.y));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.115,.078),part*.30);
   float gate=.987+.004*cos(grain*tau)+.002*cos(p.x*87.3);
   diffuseColor.a*=1.-smoothstep(gate-.020,gate+.011,p.y);
  `);
 };
 const mesh=new T.Mesh(g,m);mesh.name=velvet?'Ravene / velvet nape sweep':'Lamplight / continuous long silk sweep';mesh.castShadow=true;mesh.frustumCulled=false;head.add(mesh);
 // A small handful of thin transitional strands ease the nearly
 // straight temple border without reintroducing thick floating plugs.
 const fly=new T.MeshPhysicalMaterial({color:dye,roughness:.67,specularIntensity:.21});
 for(let i=0;i<9;i++){
  const side=i<5?1:-1,u=side>0?.169+.007*i:.827-.007*(i-5);
  const a=lamplightPoint(cap,u,.61,velvet),b=lamplightPoint(cap,u-.010*side,.78,velvet);
  const c=lamplightPoint(cap,u-.017*side,.91,velvet);
  const tip=c.clone().add(V(.003*side+.001*sin(i*3),-.006-.0013*i,.0035));
  const guide=new T.CatmullRomCurve3([a,b,c,tip]);
  const strand=new T.Mesh(new T.TubeGeometry(guide,17,.00027+.000036*sin(i*2.48),5,false),fly);
  strand.name='Lamplight / tapered temple transition';head.add(strand);
 }
 head.userData.fitGroom=(t,w)=>{phase.value=t;travel.value=w?1:.15;};
 return mesh;
}
