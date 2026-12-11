import * as T from 'three';

const windows=[
 {gate:'west',bounds:[-142,-115,-6.37,6.37],center:[-128,0],axis:'x'},
 {gate:'range',bounds:[-42.37,-29.63,51,77],center:[-36,60],axis:'z'},
];
const math=T.MathUtils;
export function approachWeight(x,z){
 const w=math.smoothstep(x,-142,-136.5)*(1-math.smoothstep(x,-119,-115))*(1-math.smoothstep(Math.abs(z),5.4,6.37));
 const r=math.smoothstep(z,51,55.2)*(1-math.smoothstep(z,68,77))*(1-math.smoothstep(Math.abs(x+36),5.4,6.37));
 return Math.max(w,r);
}
const common=`
varying vec3 gateP;
float gateHash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1099,.11369));q+=dot(q,q.yzx+21.71);return fract((q.x+q.y)*q.z);
}
float gateNoise(vec2 p){
 vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);
 return mix(mix(gateHash(i),gateHash(i+vec2(1,0)),f.x),mix(gateHash(i+vec2(0,1)),gateHash(i+1.),f.x),f.y);
}
vec3 gateSett(vec2 p,vec2 d,float width,float aa,float seed){
 vec2 warp=vec2(gateNoise(p*1.85+seed),gateNoise(p*2.71-seed))-.5;
 p+=warp*vec2(.125,.074);
 vec2 f=p/d;float row=floor(f.y);
 f.x+=.5*mod(row,2.)+.52*(gateHash(vec2(row,seed))-.5);
 f.x+=.40*(gateNoise(vec2(f.x*.71,row*.9)+seed)-.5);
 vec2 h=floor(f),a=min(fract(f),1.-fract(f))*d;
 float scratch=.034*(gateNoise(p*12.3+seed)-.5)+.012*(gateNoise(p*31.2+seed)-.5);
 float e=min(min(a.x,a.y),.69*(a.x+a.y)-.015)+scratch;
 return vec3(smoothstep(width-aa*.45,width+.018+aa*.72,e),smoothstep(.013,.073+aa,e),gateHash(h+seed));
}
`;
const finish=`
 vec3 gp=gateP;
 vec3 gdu=dFdx(gp),gdv=dFdy(gp),gn=cross(gdu,gdv);
 float gr=smoothstep(51.,55.2,gp.z)*(1.-smoothstep(68.,77.,gp.z))*(1.-smoothstep(5.4,6.37,abs(gp.x+36.)));
 float gm=gr*smoothstep(.67,.90,abs(gn.y)/max(length(gn),.000001))
    *smoothstep(-.11,-.045,gp.y)*(1.-smoothstep(.156,.212,gp.y));
 float gl=0.;
 if(gm>.0){
  float d=gp.z-60.;
  float a=gp.x+36.;
  vec2 p=vec2(d,a);
  float b=gateNoise(p*vec2(.29,.48)+.134);
  float broad=gateNoise(p*vec2(.13,.29)+38.1);
  float damp=gateNoise(p*vec2(.61,1.63)+49.2);
  float aa=clamp(max(length(dFdx(p)),length(dFdy(p)))*.65,.001,.12);
  float grit=(gateNoise(p*43.)-.5)*(1.-smoothstep(.013,.044,aa));
  float aggregate=(gateNoise(p*19.0+31.7)-.5)*(1.-smoothstep(.022,.068,aa));
  float pitted=(gateNoise(p*8.4+9.1)-.5)*(1.-smoothstep(.039,.119,aa));
  float rim=abs(a-.11*sin(d*.42));
  // The radial courses flare and rotate onto the yard.
  vec2 fans=vec2(a,(d+.31*abs(a)+.14*sin(a*.84)))*mat2(.98,.199,-.199,.98);
  float longDrain=(1.-smoothstep(.106,.246,abs(rim-3.89-.13*(b-.5))));
  float crossDrain=(1.-smoothstep(.096,.283,abs(d-2.69+.058*a+.019*a*a)))*(1.-smoothstep(3.81,4.37,rim));
  vec3 road=gateSett(fans,vec2(.481,.379),.017,aa,61.);
  vec3 flag=gateSett(vec2(d*.96,a),vec2(1.33,.71),.015,aa,80.);
  vec3 groove=gateSett(vec2(d,rim*1.12),vec2(.43,.33),.015,aa,89.);
  float shoulder=smoothstep(3.87,4.23,rim);
  float runoff=max(longDrain,crossDrain);
  vec3 st=mix(mix(road,flag,shoulder),groove,runoff);
  float wheel=(1.-smoothstep(.22,.57,abs(rim-1.41-.11*b)))*(1.-shoulder)*(.45+.55*b);
  vec3 slate=vec3(.170,.163,.141);
  vec3 stone=vec3(.311,.286,.219);
  vec3 rock=mix(slate,stone,.28+.19*broad+.45*st.z+.11*wheel);
  rock*=.81+.26*b+.26*grit+.28*aggregate+.18*pitted;rock*=mix(.89,1.,st.y);
  vec3 grout=mix(vec3(.122,.108,.087),vec3(.187,.166,.121),damp*.68+b*.27);
  float wet=runoff*(.30+.53*damp)+.19*smoothstep(.63,.88,damp)*shoulder;
  vec3 paving=mix(grout,rock,st.x)*mix(1.,.66,wet);
  float spill=smoothstep(4.52,5.92,rim+.23*(b-.5));
  vec3 fines=mix(vec3(.150,.134,.086),vec3(.251,.217,.153),.64*damp+.36*b);
  paving=mix(paving,fines,spill*(.61+.36*damp));
  diffuseColor.rgb=paving;
  roughnessFactor=mix(roughnessFactor,clamp(.916-.36*wet-.13*wheel+.08*grit,.57,.99),gm);
  gl=((.010*st.y+.0016*grit+.0044*aggregate+.0066*pitted)*(1.-spill)-.0064*wet);
 }
 diffuseColor.a *= smoothstep(.027,.84,gm);
`;
const normal=`
 vec3 gdx=dFdx(-vViewPosition),gdy=dFdy(-vViewPosition),ga=cross(gdy,normal),gb=cross(normal,gdx);
 float gdet=dot(gdx,ga);
 vec3 ggrad=sign(gdet)*(dFdx(gl)*ga+dFdy(gl)*gb);
 if(abs(gdet)>1e-8&&length(ggrad)>1e-10)normal=normalize(abs(gdet)*normal-ggrad);
`;
export function gateGroundMaterial(old){
 const m=old.clone(),key=old.customProgramCacheKey();
 m.customProgramCacheKey=()=> 'fitted-gate-approaches-v2/'+key;
 m.onBeforeCompile=(s,renderer)=>{
  old.onBeforeCompile(s,renderer);
  s.vertexShader='varying vec3 gateP;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
    '#include <worldpos_vertex>\n gateP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=common+s.fragmentShader.replace('#include <roughnessmap_fragment>',
    '#include <roughnessmap_fragment>\n'+finish).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normal);
 };
 return m;
}

// Preserve the West Gate's real chipped flags. Vary their surface rather
// than stencil a second tile grid on their silhouettes.
export function weatherWestFlags(old){
 const m=old.clone(),key=old.customProgramCacheKey();
 m.customProgramCacheKey=()=> 'west-worn-flags-v1/'+key;
 m.onBeforeCompile=(s,renderer)=>{
  old.onBeforeCompile(s,renderer);
  s.vertexShader='varying vec3 gateP;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n gateP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=common+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   {
    vec2 p=gateP.xz;
    float span=max(length(dFdx(p)),length(dFdy(p)));
    float mask=smoothstep(-142.,-136.5,p.x)*(1.-smoothstep(-119.,-115.,p.x))
      *(1.-smoothstep(5.4,6.37,abs(p.y)))*(1.-smoothstep(.137,.204,gateP.y));
    float undulation=.18*(gateNoise(p*vec2(.45,1.63))-.5);
    float r=abs(p.y-.092*sin(p.x*.33));
    float gutter=(1.-smoothstep(.093,.228,abs(r-3.67-undulation)));
    float storm=gateNoise(p*vec2(.48,1.6)+16.03);
    float crossway=(1.-smoothstep(.073,.34,abs(p.x+129.56+.095*p.y+.021*p.y*p.y)))*
      (1.-smoothstep(3.67,4.43,r));
    float drains=max(gutter,crossway)*(.39+.57*storm);
    float wheels=(1.-smoothstep(.21,.89,abs(r-1.44-undulation)))*(.36+.6*gateNoise(p*vec2(.29,1.39)));
    float ochre=gateNoise(p*vec2(.79,1.01)+93.26);
    float stain=smoothstep(.42,.85,storm)*(.49+.51*ochre);
    float dust=(gateNoise(p*34.)-.5)*(1.-smoothstep(.013,.061,span));
    vec3 base=diffuseColor.rgb;
    vec3 change=mix(base*(.91+.18*ochre+.10*dust+.12*wheels),
      base*vec3(.70,.73,.64),.42*stain+.43*drains);
    diffuseColor.rgb=mix(base,change,mask);
    roughnessFactor=mix(roughnessFactor,clamp(roughnessFactor-.22*drains-.085*wheels+.06*dust,.58,1.),mask);
   }
  `);
 };
 return m;
}
export function resurfaceGateApproaches({scene,floorY}){
 const proofs=[],draft=new T.Group(),changedWest=[];
 scene.traverseVisible(o=>{
  if(!o.isMesh||!o.material?.isMeshStandardMaterial||o.material.transparent)return;
  const owner=o.parent?.name??'';
  if(!/West Gate wheel-worn limestone carriageway/.test(owner)&&
     !/ZIP_.*West_Gate_exterior_approach/.test(o.name))return;
  o.material=weatherWestFlags(o.material);changedWest.push(o.name);
 });
 if(changedWest.length<1)throw Error('Could not locate West carriageway material');
 draft.name='Render-only fitted gate road skins';
 for(const gate of windows){
  const {axis,center:[cx,cz],bounds:[a,b,c,e]}=gate,supports=[];
  const positions=[],I=[],valid=[],width=37,depth=71;
  if(axis==='z'){
  const liftAt=(x,z)=>.065+.0025*Math.sin(x*3.1+z*.6)*Math.sin(z*1.8);
  // The continuous road skin covers the earlier relief blocks only in
  // the Range approach. The blend is feathered in the fragment, rather
  // than drawing new grooves over the relief and making a doubled grid.
  for(let j=0;j<=depth;j++)for(let i=0;i<=width;i++){
   const x=math.lerp(a,b,i/width),z=math.lerp(c,e,j/depth),y=floorY(x,z);
   positions.push(x,(y??0)+liftAt(x,z),z);
   valid.push(y!==null&&y>=-.11&&y<=.134?y:null);
   if(j&&i){
    const n=j*(width+1)+i,p=n-width-1,q=n-1,r=p-1;
    const h=[n,p,q,r].map(k=>valid[k]);
    if(h.every(v=>v!==null)&&Math.max(...h)-Math.min(...h)<.084)I.push(r,q,p,p,q,n);
   }
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setIndex(I);
  geo.computeVertexNormals();geo.computeBoundingBox();
  const mask=new T.MeshStandardMaterial({color:'#776e5b',roughness:.91,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-.35});
  const mesh=new T.Mesh(geo,gateGroundMaterial(mask));mesh.receiveShadow=true;mesh.castShadow=false;mesh.renderOrder=11;
  mesh.name=gate.gate+' fitted gate road';draft.add(mesh);
    if(I.length/3<4400)throw Error('Insufficient fitted road squares '+[gate.gate,I.length/3]);
  }
  for(let ai=0;ai<15;ai++)for(let di=0;di<17;di++){
   const a=-5.25+.75*ai,d=-4.2+.9*di;
   const [x,z]=axis==='x'?[cx-d,cz+a]:[cx+a,cz+d],y=floorY(x,z);
   if(y===null||y<-.11||y>.23||approachWeight(x,z)<.05)throw Error('Gate approach lost native road support: '+[gate.gate,x,y,z]);
   supports.push([x,y,z]);
  }
  proofs.push({gate:gate.gate,supports:supports.length,pattern:axis==='x'?'original flags, worn by carriage traffic':'fanned radial setts',flushDrains:2,visualTriangles:I.length/3,maxLift:axis==='x'?0:.0675});
 }
 scene.add(draft);
 return {proofs,meshCount:draft.children.length,westMaterialSlots:changedWest.length,nativeWalkGeometryChanged:false,groundMaterialOutsideWestChanged:false};
}
