import * as T from 'three';
const P=Math.PI,R=2*P,S=Math.sin,C=Math.cos;
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const mix=(a,b,t)=>a+(b-a)*t;
export function addBanksideGroom(parent,cap,base){
 const p=cap.attributes.position,n=cap.attributes.normal;
 function map(u,t,offset=0){
  u=((u%1+1)%1)*64;t=T.MathUtils.clamp(t,0,.997)*40;
  const i=Math.floor(u),j=Math.floor(t),q=j*65+i,a=u-i,b=t-j;
  const f=k=>v().fromBufferAttribute(k,q).lerp(v().fromBufferAttribute(k,q+1),a).lerp(v().fromBufferAttribute(k,q+65).lerp(v().fromBufferAttribute(k,q+66),a),b);
  return f(p).addScaledVector(f(n).normalize(),offset);
 }
 const brown=base.color.clone().lerp(new T.Color(0x382720),.27);
 const roots=parent.children.at(-1);
 if(roots?.geometry?.attributes.position.count===p.count){
  const m=roots.material.clone();
  m.color.copy(brown);m.roughness=.73;m.anisotropy=.24;
  m.alphaTest=.021;m.alphaToCoverage=false;m.transparent=true;m.depthWrite=false;
  roots.renderOrder=1;roots.material=m;
  m.customProgramCacheKey=()=>'Bankside / continuous swept scalp';
  m.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 bankUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbankUV=uv;');
   s.fragmentShader='varying vec2 bankUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float a=bankUV.x,t=bankUV.y;float d=fract(a-.938+.5)-.5;
     float swept=d*(1.-.54*t)+.083*pow(t,.82)+.014*sin(8.6*t+d*3.2);
     float macro=.5+.5*cos(swept*61.5+sin(swept*21.)*.21+t*2.0);
     float sFine=swept*620.;float aa=1.-smoothstep(.30,1.42,fwidth(sFine));
     float fibres=.5+.5*cos(sFine*6.283);
     diffuseColor.rgb*=.80+.25*macro+.205*aa*fibres;
     float part=exp(-pow((d+.147*sin(t*1.11))/(.0061+.0035*t),2.))*(1.-smoothstep(.35,.75,t));
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.127,.077,.051),part*.63);
     float root=.006+.0045*cos(a*67.+.2)+.0034*sin(a*147.2);
     float blur=max(.018,.67*fwidth(t));
     diffuseColor.a*=smoothstep(root-blur,root+.074+blur,t);
   `);
  };
 }
 const mat=new T.MeshPhysicalMaterial({color:brown,roughness:.73,anisotropy:.22,envMapIntensity:.23,vertexColors:true,ior:1.44,specularIntensity:.32,side:T.DoubleSide});
 mat.transparent=true;mat.alphaTest=.07;mat.depthWrite=false;mat.customProgramCacheKey=()=>'Bankside / tapered wrapped ribbons';
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 ribUV; attribute float edgeFade; varying float packAlpha;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nribUV=uv;packAlpha=edgeFade;');
  s.fragmentShader='varying vec2 ribUV; varying float packAlpha;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    diffuseColor.a*=packAlpha;
    float f=ribUV.x*31.+.12*sin(13.*ribUV.y);
    diffuseColor.rgb*=.91+.16*cos(f*6.283)*(1.-smoothstep(.30,1.15,fwidth(f)));
  `);
 };
 const px=[],uv=[],co=[],ids=[],opacity=[];let fringe=true;
 function draw(fn,count=53,cols=10){
  const k=px.length/3;
  for(let j=0;j<=count;j++)for(let i=0;i<=cols;i++){
   const u=i/cols,t=j/count,a=fn(u,t);
   px.push(...a.toArray());uv.push(u,t);
   opacity.push(fringe?T.MathUtils.smoothstep(u,0,.13)*(1-T.MathUtils.smoothstep(u,.82,1))*T.MathUtils.smoothstep(t,.015,.122)*(1-T.MathUtils.smoothstep(t,.79,1)):1);
   const tint=.86+.18*S(P*u)**.76+.038*C(14.2*u+5.1*t);co.push(tint,tint*.975,tint*.953);
   if(i&&j){const h=k+j*(cols+1)+i;ids.push(h-cols-2,h-cols-1,h,h-cols-2,h,h-1);}
  }
 }
 // Continuous face-framing wave swept across the forehead and fading
 // into the temple. Use a single tapered edge instead of comb teeth.
 draw((u,t)=>{
  const a=mix(.959,1.221,u)+.071*S(P*t)*S(P*u);
  const y=.020+.056*S(P*u)**1.6+(.39-.15*u)*t;
  const taper=(.0020+.0019*S(P*u)**1.16)*S(P*t*.985);
  return map(a,y,taper-.0011+.0012*S(u*P*6+.8)*S(P*t));
 },71,14);
 draw((u,t)=>{
  const a=mix(.783,.939,u)-.044*S(t*P)*S(u*P), y=.047+.038*S(u*P)+(.29-.082*u)*t;
  return map(a,y,.0018*S(t*P)*S(u*P)**.58-.0006);
 },56,12);
 fringe=false;
 const tie=map(.49,.265,-.010),center=tie.clone().add(v(-.003,.003,-.011));
 function tube(points,diam,n=61,flat=.8,bias=0){
  const curve=new T.CatmullRomCurve3(points),poses=curve.computeFrenetFrames(n,false);
  draw((u,t)=>{
   const a=u*R,k=Math.round(t*n),r=diam(t)*(1+.035*C(5*a+12*t+bias)),pos=curve.getPointAt(t);
   return pos.addScaledVector(poses.normals[k],r*C(a)).addScaledVector(poses.binormals[k],flat*r*S(a));
  },n,9);
 }
 // Three folded sections blend into a nested core. Their ends are
 // buried in the same nape anchor, with no protruding stem.
 for(let j=0;j<28;j++){
  const lane=j/28,p=.82+j*.991,r=.013+.014*S(P*lane)**1.19;
  const pts=Array.from({length:16},(_,i)=>{
   const t=i/15,a=p+R*(1.19+.51*lane)*t;
   return center.clone().add(v(r*C(a),r*.79*S(a)+.003*S(P*t),.010*C(a+.77)-.009*t-.008*lane));
  });
  pts.unshift(tie.clone().add(v(.007*C(p),.004*S(p),.004)));
  pts.push(tie.clone().add(v(.005*S(p),.005*C(p),-.003)));
  tube(pts,t=>.0018+(.0047+.0012*S(j*.83))*S(P*t)**.62,65,.86,j);
 }
 // Hand-placed loose hairs curve clear of the cheek. Each stalk is
 // rooted and uses a continuous tip angle rather than a hard card edge.
 for(const side of [-1,1])for(let i=0;i<4;i++){
  const u=(side===1?.152:.858)+side*.008*i;
  const pts=[map(u,.105+.021*i,.0022),map(u+side*.027,.030,.0038),
   v(side*(.063+.0026*i),.014-.004*i,.056+.001*i),
   v(side*(.070+.0017*i),-.018-.010*i,.056-.002*i),
   v(side*(.067-.002*i),-.043-.009*i-.017*(side===1),.060+.004*i)];
  tube(pts,t=>(.00025+.00105*S(P*t)**.53)*(1-.86*t**5),51,.81,701+i+side*21);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(px,3)).setAttribute('color',new T.Float32BufferAttribute(co,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('edgeFade',new T.Float32BufferAttribute(opacity,1)).setIndex(ids);g.computeVertexNormals();
 const h=new T.Mesh(g,mat);h.renderOrder=2;h.name='Bankside / integrated swept fringe and folded low bun';parent.add(h);
}
