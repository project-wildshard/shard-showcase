import * as T from 'three';

// Finish authored roof and coping surfaces without changing their
// meshes. Use distinct families at the gate, market and houses.
const families={
 gate:{deck:['#9d9380','#b5aa90','#776f60'], coping:'#aea28a'},
 market:{deck:['#73514a','#977164','#554239'],coping:'#8f695a'},
 village:{deck:['#54615c','#788179','#46504d'],coping:'#a79c87'},
};
const hash=`
 float roofHash(vec2 p){p=fract(p*vec2(.1031,.1207));p+=dot(p,p.yx+19.81);return fract((p.x+p.y)*p.x);}
 float roofNoise(vec2 p){
  vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(roofHash(i),roofHash(i+vec2(1,0)),u.x),mix(roofHash(i+vec2(0,1)),roofHash(i+vec2(1,1)),u.x),u.y);}
`;
function coat(m,kind,family,id,roofY){
 const {deck,coping}=families[family],v=m.clone(),prev=m.onBeforeCompile.bind(m);
 v.onBeforeCompile=(s,r)=>{
  prev(s,r);
  s.uniforms.w0bJunctionTint={value:new T.Color(coping)};
  s.uniforms.w0bRoofBase={value:new T.Color(deck[0])};
  s.uniforms.w0bRoofLighter={value:new T.Color(deck[1])};
  s.uniforms.w0bRoofDark={value:new T.Color(deck[2])};
  s.uniforms.w0bRoofHeight={value:roofY};
  s.uniforms.w0bRoofSeed={value:id%17};
  s.vertexShader='varying vec3 vWestRoof;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vWestRoof=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vWestRoof; uniform vec3 w0bJunctionTint,w0bRoofBase,w0bRoofLighter,w0bRoofDark; uniform float w0bRoofHeight,w0bRoofSeed;\n'+hash+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   {
   vec3 roof=vWestRoof;
   vec3 dxr=dFdx(roof),dyr=dFdy(roof);
   vec3 nr=abs(normalize(cross(dxr,dyr)));
   float rx=max(length(dxr),length(dyr));
   ${kind==='coping'?`
   float edge=roof.y-w0bRoofHeight;
   vec2 face=vec2(nr.x>nr.z?roof.z:roof.x,roof.y);
   float ws=roofNoise(face*7.12+w0bRoofSeed);
   float stone=roofHash(vec2(floor((face.x+w0bRoofSeed*.33)/.74),1.));
   float cut=abs(fract((face.x+w0bRoofSeed*.33)/.74)-.5);
   float joint=1.-smoothstep(.437,.487-min(.025,rx*.10),cut);
   vec3 band=w0bJunctionTint*(.68+.29*stone+.11*ws)*mix(.73,1.,joint);
   float cap=smoothstep(-.24,-.1,edge);
   float lead=smoothstep(-.48,-.17,edge)*(1.-smoothstep(-.08,-.04,edge));
   diffuseColor.rgb=mix(diffuseColor.rgb,band*(.94+cap*.10),smoothstep(-.62,-.25,edge));
   diffuseColor.rgb*=1.-lead*.24;
   `:`
   const vec2 slip=vec2(${family==='gate'?'1.11,.71':family==='market'?'.64,.44':'.54,.33'});
   vec2 rt=roof.xz+vec2(.14,.21)*clamp(roof.y-w0bRoofHeight,-.56,2.);
   float nd=roofNoise(rt*2.04+w0bRoofSeed*.33);
   vec2 warped=rt+.032*vec2(nd-.5,roofNoise(rt*4.75+19.)-.5);
   vec2 setts=warped/slip;
   setts.x+=.49*mod(floor(setts.y),2.);
   vec2 gap=min(fract(setts),1.-fract(setts))*slip;
   float seam=min(gap.x,gap.y);
   float joints=smoothstep(.009,.030+min(.021,rx*.17),seam);
   float hf=(roofNoise(rt*62.)-.5)*(1.-smoothstep(.016,.056,rx));
   float roofVeil=roofNoise(rt*.43+w0bRoofSeed*.51)*.44;
   float slab=min(1.,roofHash(floor(setts)+w0bRoofSeed*.83)*.69+roofVeil);
   vec3 mat=mix(w0bRoofBase,w0bRoofLighter,slab)*(.84+.24*nd+.18*hf);
   mat=mix(w0bRoofDark*.61,mat,joints);
   float drip=roofNoise(vec2(rt.x*3.0,rt.y*.38))*.76;
   diffuseColor.rgb=mix(diffuseColor.rgb,mat*(.90+.13*drip),smoothstep(.25,.80,nr.y));
   `}
   }
  `);
 };
 v.customProgramCacheKey=()=> 'w0b-roof-junction-v2-'+family+'-'+kind+'-'+m.customProgramCacheKey();
 return v;
}
export function finishRoofline({base,lots}){
 const scope={gate:[],market:[],village:[]},meshCount={deck:0,coping:0},refs=[];
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material))return;
  let lot=0;
  for(let n=o;n&&n!==base;n=n.parent){
   const m=n.name.match(/LOT[^0-9]*([0-9]+)/i);if(m){lot=Number(m[1]);break;}
  }
  const l=lots[lot-1];if(!l||['zip','stable'].includes(l.kind))return;
  const role=l.kind==='gatehouse'?'gate':l.kind==='shop'||l.kind==='tolet'?'market':'village';
  // The pitched house kit reuses its secondary roof material on
  // window shades. Leave that material role alone.
  const m=o.material,n=m.name.toLowerCase();
  const isDeck=(n==='w0b roof'||n==='w0b roof2')&&!(role==='village'&&n==='w0b roof2');
  const isCoping=n==='w0b trim';
  if(!isDeck&&!isCoping)return;
  const kind=isDeck?'deck':'coping';
  o.material=coat(m,kind,role,lot,l.h+.3);
  if(!scope[role].includes(lot))scope[role].push(lot);
  meshCount[kind]++;
  if(role==='gate'&&isDeck)refs.push(o.name);
 });
 if(scope.gate.length!==2||scope.market.length!==5||scope.village.length!==35||refs.length!==2)throw Error('Unexpected roofline donor scope');
 return {scope,meshCount,preservedGateRoofMesh:refs,visualOnly:true,addedMeshes:0};
}
