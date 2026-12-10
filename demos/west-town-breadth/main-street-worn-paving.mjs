// Procedural finish on existing walkable meshes. All five runs share the
// same world coordinates so tile dimensions do not reset at mesh edges.
export const mainPavingBounds={x:[-122.5,-64.5],z:[-6.42,6.42],y:[-.16,.24]};
const isGroundName=s=>/ground|floor|pave|gravel|sett|threshold|path|plaza|limestone|flagstone|basalt|\broad\b|W0b (?:sand|trim|stone)\b/i.test(s);
export const mainPavingRegions=[
 ['north flagstone',-6.42,-3.78],['north runoff seam',-3.78,-3.43],
 ['worn carriage setts',-3.43,3.43],['south runoff seam',3.43,3.78],['south flagstone',3.78,6.42]
];
const shader=`
varying vec3 mainPavingP;
float mpHash(vec2 p){
 p=fract(p*vec2(.1031,.1173));p+=dot(p,p.yx+13.87);
 return fract((p.x+p.y)*p.x);
}
float mpNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mpHash(i),mpHash(i+vec2(1,0)),f.x),
            mix(mpHash(i+vec2(0,1)),mpHash(i+vec2(1,1)),f.x),f.y);
}
vec3 mpCell(vec2 q, vec2 size,float seed,float aa,float strength){
 vec2 p=q/size;
 float sway=.23*(mpNoise(q*vec2(.43,1.39)+seed)-.5);
 p.y+=sway;
 float row=floor(p.y);
 p.x+=mod(row,2.)*.43+(mpHash(vec2(row,seed))-.5)*.82;
 p.x+=.69*(mpNoise(vec2(p.x*.42,row*.69)+seed)-.5);
 p.x+=.085*(mpNoise(q*vec2(2.7,1.68)+seed)-.5);
 vec2 cell=floor(p), uv=fract(p);
 vec2 edge=min(uv,1.-uv)*size;
 float nib=(mpNoise(q*15.+seed)-.5)*.020;
 float diag=(edge.x+edge.y)*.707-.018*mpHash(cell+seed+8.);
 float gap=min(min(edge.x,edge.y),diag)+nib;
 float width=.009+strength*.004;
 float face=smoothstep(width-aa*.35,width+.017+aa*.58,gap);
 float rim=smoothstep(.008,.045+aa,gap);
 float variation=mpHash(cell+seed);
 return vec3(face,rim,variation);
}
`;
export function mainPavingMaterial(old){
 const m=old.clone(),key=old.customProgramCacheKey();
 m.customProgramCacheKey=()=> 'main-street-worn-paving-v1/'+key;
 m.onBeforeCompile=(s,renderer)=>{
  old.onBeforeCompile(s,renderer);
  s.vertexShader='varying vec3 mainPavingP;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n mainPavingP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=shader+s.fragmentShader.replace('#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   {
    vec3 c=mainPavingP;
    vec2 p=c.xz;
    vec3 dx=dFdx(c),dy=dFdy(c);
    float span=max(length(dx),length(dy));
    vec3 g=cross(dx,dy);
    float horizontal=smoothstep(.52,.83,abs(g.y)/max(length(g),.00001));
    float mask=horizontal*smoothstep(-122.5,-118.5,c.x)*(1.-smoothstep(-68.,-64.5,c.x))
      *(1.-smoothstep(5.90,6.42,abs(c.z)))*(1.-smoothstep(.17,.24,c.y))*smoothstep(-.16,-.10,c.y);
    if(mask>.0){
     float aa=clamp(span,.001,.094);
     float crown=.095*sin((p.x+82.)*.17)+.057*sin(p.x*.41);
     float crossZ=p.y-crown;
     float edge=abs(crossZ);
     float foot=smoothstep(3.54,3.83,edge);
     float seam=smoothstep(3.35,3.44,edge)*(1.-smoothstep(3.70,3.82,edge));
     float drift=mpNoise(p*vec2(.21,.37));
     float wheel=max(1.-smoothstep(.18,.94,abs(crossZ-.95-.15*drift)),
       1.-smoothstep(.16,1.08,abs(crossZ+1.34-.23*drift)));
     vec3 sett=mpCell(vec2(p.x,crossZ),vec2(.49,.34),21.,aa,0.);
     vec3 flags=mpCell(vec2(p.x,crossZ),vec2(1.05,.68),77.,aa,1.);
     vec3 gutter=mpCell(vec2(p.x,edge-3.41),vec2(.59,.42),38.,aa,.43);
     vec3 block=mix(mix(sett,flags,foot),gutter,seam);
     float macro=mpNoise(p*vec2(.17,.44));
     float pit=(mpNoise(p*13.)-.5)*(1.-smoothstep(.025,.073,span));
     float grain=(mpNoise(p*48.)-.5)*(1.-smoothstep(.008,.026,span));
     // Mineral fines along the wheel runs lighten the packed joints. The
     // building thresholds gain warmer flags, not a painted stripe.
     float rammed=wheel*(1.-foot)*(.40+.60*drift);
     vec3 tone=mix(vec3(.191,.163,.122),vec3(.275,.245,.192),foot);
     tone=mix(tone,vec3(.161,.157,.135),seam*.80);
     tone*=.84+.34*macro+.32*(block.z-.5)+.24*pit+.14*grain;
     vec3 grout=mix(vec3(.142,.126,.102),tone,rammed*.63+foot*.075);
     vec3 paving=mix(grout,tone,block.x);
     paving*=mix(.88,1.0,block.y);
     diffuseColor.rgb=mix(diffuseColor.rgb,paving,mask*.984);
     roughnessFactor=mix(roughnessFactor,clamp(.90+pit*.13+grain*.09-wheel*.085,.75,.98),mask);
    }
   }
  `);
 };
 return m;
}
export function fitMainStreetPaving({T,scene,floorY}){
 const {x,z,y}=mainPavingBounds;
 const region=new T.Box3(new T.Vector3(x[0],y[0],z[0]),new T.Vector3(x[1],y[1],z[1]));
 const b=new T.Box3(),shared=new Map(),materials={},touch=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!o.geometry?.attributes.position||!o.material)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  if(!b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld).intersectsBox(region))return;
  const map=m=>{
   if(!m?.isMeshStandardMaterial||m.transparent||m.depthWrite===false||
    !isGroundName(o.name+' '+m.name)||/water|foliage|grass|reed|leaf|glass|gloss/i.test(m.name))return m;
   if(!shared.has(m)){
    shared.set(m,mainPavingMaterial(m));materials[m.name]=(materials[m.name]??0)+1;
   }
   return shared.get(m);
  };
  const a=o.material,n=Array.isArray(a)?a.map(map):map(a);
  if(Array.isArray(a)?n.some((m,i)=>m!==a[i]):n!==a){o.material=n;touch.push(o.name);}
 });
 if(touch.length<3)throw Error('Missing source Main Street paving meshes');
 const supports=[];
 for(let a=-121.5;a<=-66;a+=.75)for(const z of [-5.86,-4.68,-3.61,-1.82,0,1.72,3.61,4.79,5.83]){
  const y=floorY(a,z);
  if(y===null||y<-.14||y>.29)throw Error('Original Main Street support gone: '+[a,y,z]);
  supports.push([a,y,z]);
 }
 return {mainPavingBounds,mainPavingRegions,materialCount:shared.size,meshCount:touch.length,materials,
  supportSamples:supports.length,geometryChanged:false,artReviewOnly:true};
}
