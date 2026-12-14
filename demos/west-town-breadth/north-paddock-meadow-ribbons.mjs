import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), C=(x)=>new T.Color(x),S=T.MathUtils.smoothstep;
const stems=[
 [[-48.3,-79],[-46.7,-87.4],[-48.8,-96.5],[-47.3,-108.0],[-50.1,-118.4],[-48.9,-130]],
 [[-29,-79],[-30.6,-87.7],[-26.5,-97.4],[-27.9,-106.7],[-28.1,-115.9],[-25.9,-129]],
 [[-51.5,-116.5],[-56.9,-121.2],[-54.0,-131.8],[-55.9,-140.6]],
 [[-26.9,-133.5],[-23.2,-140.8],[-27.7,-147.8],[-33.4,-153.6]]
];
const noGrow=[[-55.7,-92.7,4.5,5.0],[-21.1,-109.2,4.6,5.4]];
const herbs=['#465334','#62704a','#82905c','#a49b62','#b9a977','#d1b990'].map(C);
function rng(seed){
 let state=seed>>>0;return ()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};
}
function dressing(old){
 const material=old.clone(),uniform={value:1};
 material.customProgramCacheKey=()=>old.customProgramCacheKey()+'|north-paddock-ribbons-01';
 const common=`
  float pdrRH(vec2 k){vec3 t=fract(k.yxx*vec3(.1031,.1113,.1069));t+=dot(t,t.yzx+14.17);return fract((t.x+t.y)*t.z);}
  float pdrRN(vec2 k){vec2 l=floor(k),b=fract(k);b=b*b*(3.-2.*b);return mix(mix(pdrRH(l),pdrRH(l+vec2(1,0)),b.x),mix(pdrRH(l+vec2(0,1)),pdrRH(l+vec2(1,1)),b.x),b.y);}
  float pdrRD(vec2 p,vec2 a,vec2 b){vec2 x=b-a;return length(p-a-x*clamp(dot(p-a,x)/dot(x,x),0.,1.));}
 `;
 material.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  s.uniforms.paddockNewTurf=uniform;
  s.fragmentShader='uniform float paddockNewTurf;\n'+common+s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  if(paddockNewTurf>.5){
   vec3 e=-vViewPosition;
   vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
   vec2 p=w.xz;
   float band=smoothstep(72.,81.,-p.y)*(1.-smoothstep(141.3,156.,-p.y));
   float a=mix(-38.,-40.,smoothstep(128.,141.,-p.y));
   float span=abs(p.x-a);
   float mask=band*smoothstep(4.2,6.4,span)*(1.-smoothstep(26.7,39.,span));
   if(mask>.001){
    float start=pdrRN(p*vec2(.07,.099)+15.62);
    float sedge=pdrRN(p*vec2(.27,.52)+18.9);
    float silt=pdrRN(p*vec2(1.82,2.37));
    float grain=pdrRN(p*vec2(26.,37.));
    float run=pdrRN(vec2(p.x*.48+p.y*.17,p.y*.47));
    float l=sin(p.x*.97+p.y*.41+2.1*start+1.8*sedge)*.5+.5;
    float tuft=smoothstep(.22,.81,.38*start+.25*sedge+.19*run+.18*l);
    vec3 deep=mix(vec3(.055,.083,.034),vec3(.118,.152,.061),start);
    vec3 oat=mix(vec3(.121,.139,.053),vec3(.235,.225,.100),tuft);
    vec3 soil=mix(deep,oat,.18+.68*sedge);
    float compact=max(1.-smoothstep(.75,2.68,pdrRD(p,vec2(-44.4,-88.9),vec2(-55.5,-91.0))),
      1.-smoothstep(.65,2.85,pdrRD(p,vec2(-31.4,-105.4),vec2(-21.8,-110.1))));
    soil=mix(soil,vec3(.239,.201,.126),compact*(.51+.24*silt));
    float mip=1.-smoothstep(.018,.113,max(length(dFdx(p)),length(dFdy(p))));
    soil*=.83+.26*silt+.16*grain*mip;
    diffuseColor.rgb=mix(diffuseColor.rgb,soil,mask*.92);
    roughnessFactor=mix(roughnessFactor,.97-.14*compact,mask*.89);
   }
  }`);
 };
 return {material,uniform};
}
function dist(x,z,b){
 return Math.hypot(Math.max(b.min.x-x,0,x-b.max.x),Math.max(b.min.z-z,0,z-b.max.z));
}
export function buildNorthPaddockMeadowRibbons(scene,base,floor){
 const soil=base.getObjectByName('WIP_precinct_ground');
 const stripNames=['Paddock_central_route','Paddock_to_oval_chute_12m','479m_oval_actual_geometry'];
 const strips=stripNames.map(x=>base.getObjectByName(x));
 if(!soil?.isMesh||strips.some(x=>!x?.isMesh)||!soil.material?.isMeshStandardMaterial)throw Error('The original grass and course are required');
 const original=soil.geometry,signed=strips.map(o=>o.geometry),terrain=dressing(soil.material);
 const edges=strips.map((o,i)=>i<2?new T.Box3().setFromObject(o,true):null);
 const fence=[];
 base.traverse(o=>{
  if(o.isMesh&&/fence|training|mounting|barrel|step/i.test(o.name))
   fence.push(new T.Box3().setFromObject(o,true));
 });
 const gap=(x,z)=>Math.min(...edges.slice(0,2).map(b=>dist(x,z,b)),
   Math.abs(Math.hypot(x-T.MathUtils.clamp(x,-182,-62),z+186)-38)-6);
 const root=new T.Group();root.name='Paddock · scalloped amber meadow strips joining the original grass to the course';
 const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.91});
 let rays=0,tufts=0,blades=0,minGap=Infinity;
 for(const [i,line] of stems.entries()){
  const path=new T.CatmullRomCurve3(line.map(([x,z])=>V(x,0,z)),false,'centripetal');path.arcLengthDivisions=160;
  const r=rng(96391+i*41852),p=[],c=[],idx=[];let used=0;
  function index(v,h){const n=p.length/3;p.push(v.x,v.y,v.z);c.push(h.r,h.g,h.b);return n;}
  for(let n=0;n<370;n++){
   const t=.015+.97*r(),center=path.getPointAt(t),tang=path.getTangentAt(t);
   const w=.55+1.14*Math.sin(t*22+i)**2+.98*Math.sin(t*6.3)**2,spread=(r()-r())*w;
   const x=center.x-tang.z*spread,z=center.z+tang.x*spread;
   const clearance=gap(x,z);
   if(clearance<1.85||noGrow.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)||
      fence.some(b=>dist(x,z,b)<.42)||(r()<.35&&Math.cos(x*.79+z*.46)>.25))continue;
   const y=floor(x,z);rays++;
   if(!Number.isFinite(y)||y<-.035||y>.10)continue;
   minGap=Math.min(minGap,clearance);used++;tufts++;
   // Each seed head is a widening lance on the same modeled bend as
   // its blade. No particle texture is stretched toward the camera.
   const b=6+Math.floor(r()*5),s=.65+r()*.88,base=V(x,y,z),tallness=.18+.38*r();
   let dark=herbs[0].clone().lerp(herbs[1],r()),light=herbs[2].clone().lerp(herbs[4],r());
   for(let k=0;k<b;k++){
    const a=r()*6.2831853,dir=V(Math.cos(a),0,Math.sin(a)),n=V(-dir.z,0,dir.x);
    const start=base.clone().addScaledVector(dir,.10*r()*s),height=tallness*(.59+.53*r());
    const bend=height*(.34+.37*r()),width=.014+.016*r();
    const middle=start.clone().addScaledVector(dir,bend*.37).add(V(.05,height*.61,-.018));
    const end=start.clone().addScaledVector(dir,bend).add(V(.093,height,-.041));
    const a0=index(start.clone().addScaledVector(n,-width),dark),a1=index(start.clone().addScaledVector(n,width),dark);
    const b0=index(middle.clone().addScaledVector(n,-width*.72),light),b1=index(middle.clone().addScaledVector(n,width*.72),light);
    const b2=index(end,light.clone().lerp(herbs[4],.33));idx.push(a0,a1,b1,a0,b1,b0,b0,b1,b2);blades++;
    if(k%4===0){
     const peak=end.clone().addScaledVector(dir,.04).add(V(.015,height*.22,-.012));
     const seed=middle.clone().lerp(end,.83).add(V(.016,height*.12,-.016));
     const lightSeed=herbs[4].clone().lerp(herbs[5],r());
     const u=index(seed.clone().addScaledVector(n,.014),lightSeed),v=index(seed.clone().addScaledVector(n,-.014),lightSeed);
     const q=index(peak,lightSeed);idx.push(q,u,v);
    }
   }
  }
  if(used<120)throw Error('A meadow band is not sufficiently seated '+[i,used]);
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(c,3)).setIndex(idx);
  g.computeVertexNormals();
  const mesh=new T.Mesh(g,m);mesh.name='Native grass drift '+(1+i);mesh.receiveShadow=true;root.add(mesh);
 }
 if(tufts<750||minGap<1.85)throw Error('Incomplete native meadow ribbons');
 soil.material=terrain.material;scene.add(root);
 return {root,toggle(on){
  if(original!==soil.geometry||strips.some((o,i)=>o.geometry!==signed[i]))throw Error('Pasture must preserve the three signed courses');
  root.visible=!!on;terrain.uniform.value=on?1:0;
 },receipt:{signedGeometryRetained:true,meadowDrifts:stems.length,terrainRays:rays,rootedTufts:tufts,modeledBlades:blades,
  clearanceMetres:+minGap.toFixed(2),threeOriginalRoutesPreserved:true,addedColliders:0,extraDraws:stems.length}};
}
