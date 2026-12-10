// Material-only treatment of the existing climb, grappling and west road solids.
// Every climbing anchor, ledge and tower mesh keeps its original transform,
// geometry, silhouettes and material slot; no paving or collider is inferred.
const typeOf = (mesh,mat) => {
  if (/^crag_mesh_44m_zone|^scramble_wall_inferred_surface|^north_chimney_and_exterior_ladder/.test(mesh.name)
      && /^CLIMB (cliff|moss|slate|light|shadow)$/i.test(mat.name)) return 'rock';
  if (/^Cave_.*(chipped_shelves|continuous_carved)/.test(mesh.name)
      && /^(Ochre sandstone|Graphite seams)/.test(mat.name)) return 'rock';
  if (/^MODULE-001.*West_grapple_tower/.test(mesh.name)
      && /^(Signal orange powdercoat|Teal anodized rails|Orange painted edge|Light turquoise edges|Concrete footing|Textured gray deck panels)/.test(mat.name)) return 'tower';
  if (/^ZIP_.*West_Gate_exterior_approach|^source_yard_footprint_plus_two_West_Gate_branches/.test(mesh.name)) return 'track';
  if (/^ZIP_.*West_ground_extension|^WIP_precinct_ground|^CLIMB_.*southern_ground_extension/.test(mesh.name)) return 'grass';
  return null;
};

const noise = `
float wildWestHash(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*.1031);
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float wildWestNoise(vec2 p) {
  vec2 i=floor(p),f=fract(p),a=f*f*(3.-2.*f);
  return mix(mix(wildWestHash(i),wildWestHash(i+vec2(1,0)),a.x),
    mix(wildWestHash(i+vec2(0,1)),wildWestHash(i+vec2(1,1)),a.x),a.y);
}
`;

const programs = {
  rock: `
    vec3 w = wildWestPoint;
    // A shared bedding function follows height, including across source
    // material and triangulation boundaries; turn some beds into split
    // seams and let groundwater moss gather near the foot of the crag.
    float rise = w.y + .134*w.x + .081*w.z;
    float bed = rise * 1.13 + .59*wildWestNoise(w.xz*.31) + .17*wildWestNoise(w.xz*2.60);
    float s = fract(bed), range = min(fwidth(bed),.12);
    float joint = 1.-smoothstep(.031,.116+range,min(s,1.-s));
    float sweep = wildWestNoise(w.xz*.145+vec2(w.y*.26,-w.y*.19));
    float slabs = wildWestNoise(vec2(rise*.94,w.x*.62+w.z*.34));
    float grit = wildWestNoise(w.xz*32.+vec2(w.y*19.7,-w.y*27.1));
    float fade = 1.-smoothstep(.045,.20,max(length(dFdx(w)),length(dFdy(w))));
    float wet = smoothstep(.48,.82,sweep*.62+(1.-smoothstep(.12,4.1,w.y))*.37+.12*slabs);
    vec3 body = mix(vec3(.118,.108,.089),vec3(.34,.291,.219),.25+.46*sweep+.21*slabs);
    body = mix(body,vec3(.106,.137,.080),wet*.68);
    body *= (.88+.26*slabs)*(1.-joint*(.26+.10*sweep))*(1.+(grit-.5)*fade*.23);
    diffuseColor.rgb = mix(diffuseColor.rgb,body,.81);
  `,
  tower: `
    vec3 w = wildWestPoint;
    float wear = wildWestNoise(vec2(w.x*.51+w.z*.30,w.y*.40));
    float scale = wildWestNoise(vec2(w.x*3.1-w.z*2.4,w.y*3.6));
    float damp = 1.-smoothstep(.25,4.3,w.y);
    // Preserve the visible orange/cyan route cues; reduce the solid neon
    // base color and let exposure, dust and oxide accumulate coherently.
    float value = dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
    vec3 paint = mix(diffuseColor.rgb,vec3(value*.91,value*.86,value*.75),.29+.22*wear);
    paint *= .56+.44*wear+.15*scale;
    diffuseColor.rgb = mix(paint,paint*vec3(.66,.70,.56),damp*.43);
  `,
  track: `
    vec2 p = wildWestPoint.xz;
    float lanes = exp(-pow((abs(p.y)-1.33)*1.79,2.));
    float stones = wildWestNoise(p*5.7);
    float worn = wildWestNoise(p*vec2(.26,.91));
    float edges = smoothstep(3.55,5.6,abs(p.y)+.51*wildWestNoise(p*.74));
    vec3 compact = mix(vec3(.242,.195,.131),vec3(.36,.301,.210),worn*.76);
    vec3 verge = mix(vec3(.16,.19,.098),vec3(.245,.242,.133),worn);
    diffuseColor.rgb = mix(compact*(1.-lanes*.137),verge,edges*.46)*(.82+.32*stones);
  `,
  grass: `
    vec2 p = wildWestPoint.xz;
    float west = (1.-smoothstep(-141.,-131.,p.x))*smoothstep(-57.,-45.,p.y)*(1.-smoothstep(71.,89.,p.y));
    float coarse = wildWestNoise(p*.142), cover = wildWestNoise(p*.72), fleck = wildWestNoise(p*13.);
    float soil = smoothstep(.49,.84,coarse*.74+cover*.39);
    vec3 halfdry = mix(vec3(.153,.175,.081),vec3(.249,.263,.143),coarse);
    vec3 tone = mix(halfdry,vec3(.257,.208,.128),soil*.80)*(.88+.24*fleck);
    diffuseColor.rgb = mix(diffuseColor.rgb,tone,west*.76);
  `
};

export function giveWestOutworksSurface({base}){
  const variants=new Map(),counts={rock:0,tower:0,track:0,grass:0},materialNames={rock:new Set(),tower:new Set(),track:new Set(),grass:new Set()};
  base.traverse(o=>{
    if(!o.isMesh||!o.material||Array.isArray(o.material))return;
    const m0=o.material, family=typeOf(o,m0);
    if(!family)return;
    const key=m0.uuid+'/'+family;
    if(!variants.has(key)){
      const m=m0.clone(),prior=m0.onBeforeCompile.bind(m0);
      m.name=m0.name+' · West outworks '+family;
      m.customProgramCacheKey=()=> 'wild-west-outworks-v1/'+family+'/'+m0.customProgramCacheKey();
      m.onBeforeCompile=(s,r)=>{
        prior(s,r);
        s.vertexShader='varying vec3 wildWestPoint;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
          '#include <worldpos_vertex>\n wildWestPoint=(modelMatrix*vec4(transformed,1.)).xyz;');
        s.fragmentShader='varying vec3 wildWestPoint;\n'+noise+s.fragmentShader.replace('#include <color_fragment>',
          '#include <color_fragment>\n{\n'+programs[family]+'\n}\n');
      };
      variants.set(key,m);
    }
    o.material=variants.get(key);
    counts[family]++;
    materialNames[family].add(m0.name);
  });
  if(counts.rock<20||counts.tower<5||counts.track!==3||counts.grass!==3)
    throw new Error('Unexpected West outworks material scope: '+JSON.stringify(counts));
  return {counts,materials:Object.fromEntries(Object.entries(materialNames).map(([k,v])=>[k,[...v].sort()])),
    sourcePositionsUnchanged:true,sourceTransformsUnchanged:true,sourceCollisionUnchanged:true,
    visibleFootpathUnchanged:true,grappleSignalColorsRetained:true,variants:variants.size};
}
