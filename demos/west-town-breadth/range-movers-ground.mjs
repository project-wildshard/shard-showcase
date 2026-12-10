/** Continuous world-space material across the original ground triangles.
 * The marks are confined to the old pasture, gravel and Range circulation:
 * no marker, course platform, building, mesh topology or collider is edited.
 */
const land=/^WIP_precinct_ground$/;
const course=/^MOVERS_\|_(course_start_approach|Station_observation_path|eastward_entry_court|gate-to-start_gravel_threshold)$/;
const range=/^source_ground_plane_and_added_circulation(?:_[123])?$/;
const marginGLSL=`
varying vec2 w192Ground;
float w192hash(vec2 p){
  vec3 q=fract(vec3(p.xyx)*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float w192noise(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(w192hash(i),w192hash(i+vec2(1,0)),f.x),
             mix(w192hash(i+vec2(0,1)),w192hash(i+1.),f.x),f.y);
}
float w192rect(vec2 p,vec4 b,float edge){
  vec2 nearEdge=min(p-b.xy,b.zw-p);
  return smoothstep(0.,edge,min(nearEdge.x,nearEdge.y));
}
`;
const moversGLSL=`
  float edge=w192rect(p,vec4(-121.,-128.,-72.,-64.),5.);
  float grain=w192noise(p*6.3);
  float field=w192noise(p*vec2(.16,.26))*.64+w192noise(p*.60)*.36;
  // Mown track follows the original gate axis, then bends toward the yard.
  float center=-95.+4.0*smoothstep(-79.,-105.,p.y);
  float distanceFromWalk=abs(p.x-center+1.1*sin(.084*p.y));
  float wild=smoothstep(3.5,12.,distanceFromWalk);
  vec3 ochre=vec3(.294,.247,.150);
  vec3 grass=mix(ochre,vec3(.140,.221,.094),smoothstep(.16,.74,field));
  grass=mix(grass,vec3(.110,.155,.071),wild*.36);
  float scrub=w192noise(p*vec2(2.8,.64)+2.);
  float stubble=smoothstep(.36,.74,scrub)*wild;
  grass*=.83+.23*grain+.19*stubble;
  diffuseColor.rgb=mix(diffuseColor.rgb,grass,edge*.84);
`.replace('smoothstep(-79.,-105.,p.y)','(1.-smoothstep(-105.,-79.,p.y))');
const gravelGLSL=`
  float edge=w192rect(p,vec4(-121.,-128.,-72.,-64.),4.);
  float packed=w192noise(p*vec2(.9,.21)+6.);
  float footprint=w192noise(p*vec2(1.7,.66));
  float turning=smoothstep(.28,.75,.63*packed+.37*footprint);
  vec3 trail=mix(vec3(.156,.133,.103),vec3(.285,.235,.171),turning);
  float pebbles=w192noise(p*12.7);
  trail*=.87+.26*pebbles;
  diffuseColor.rgb=mix(diffuseColor.rgb,trail,edge*.76);
`;
const rangeGLSL=`
  float edge=w192rect(p,vec4(-40.,11.,-22.5,39.),2.8);
  // Wear is broader along the open walking line. Short, alternating
  // courses break up the otherwise unbroken pale floor at the wall feet.
  float damp=w192noise(p*.68+.15*w192noise(p*3.));
  vec2 a=p*vec2(1.42,2.52);
  a.x+=mod(floor(a.y),2.)*.5;
  vec2 offset=.048*(vec2(w192noise(p*2.5+11.),w192noise(p*2.5-4.))-.5);
  vec2 edgeCoord=.5-abs(fract(a+offset)-.5);
  float seamWidth=clamp(max(fwidth(a.x),fwidth(a.y))*.75,.013,.19);
  float inset=smoothstep(.013,.024+seamWidth,min(edgeCoord.x,edgeCoord.y));
  float sett=w192hash(floor(a));
  vec3 limestone=mix(vec3(.264,.235,.191),vec3(.428,.380,.302),.70*sett+.30*damp);
  vec3 mortar=mix(vec3(.152,.141,.111),vec3(.220,.196,.152),damp);
  vec3 patina=mix(mortar,limestone,inset)*(.93+.13*w192noise(p*8.8));
  diffuseColor.rgb=mix(diffuseColor.rgb,patina,edge*.73);
`;
const shaders={pasture:moversGLSL,gravel:gravelGLSL,limestone:rangeGLSL};
export function finishRangeMoversGround(base){
  const report={pasture:[],gravel:[],limestone:[]};
  const clones=new Map();
  base.traverse(o=>{
    if(!o.isMesh||!o.material||Array.isArray(o.material))return;
    const source=o.material,n=o.name,m=source.name;
    const k=land.test(n)&&/^meadow\b/i.test(m)?'pasture':
      course.test(n)&&/^MOVERS approach gravel\b/.test(m)?'gravel':
      range.test(n)&&/^W0b (?:trim|plaza|path|sand)\b/.test(m)?'limestone':null;
    if(!k)return;
    if(!clones.has(source))clones.set(source,new Map());
    const variants=clones.get(source);
    if(!variants.has(k)){
      const copy=source.clone();
      copy.name=source.name+' · seated '+k;
      copy.customProgramCacheKey=()=>source.customProgramCacheKey()+'|w192-ground-'+k;
      copy.onBeforeCompile=(s,r)=>{
        source.onBeforeCompile(s,r);
        s.vertexShader='varying vec2 w192Ground;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
          '#include <worldpos_vertex>\n w192Ground=(modelMatrix*vec4(transformed,1.)).xz;');
        s.fragmentShader=marginGLSL+s.fragmentShader.replace('#include <color_fragment>',
          '#include <color_fragment>\n { vec2 p=w192Ground;\n'+shaders[k]+'\n }');
      };
      variants.set(k,copy);
    }
    o.material=variants.get(k);
    report[k].push({mesh:n,source:m,vertices:o.geometry.getAttribute('position').count});
  });
  if(report.pasture.length!==1||report.gravel.length!==4||report.limestone.length!==4)
    throw new Error('Unexpected original ground material scope '+JSON.stringify(report));
  return {surfaces:report,materialsOnly:true,moversMarkersAndPlatformsUntouched:true,
    nativeCollisionChanged:false,geometryChanged:false};
}
