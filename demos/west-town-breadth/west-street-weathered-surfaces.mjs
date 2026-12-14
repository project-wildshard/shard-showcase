// The West Gate working frontages share real stone, lime, oak, and weathered roof
// surfaces. Last-mile world coordinates join existing batches without moving meshes.
const scopes=[
 'West Gate and four Zip House warehouse faces',
 'Main Street lease lots: dressed approaches, different roof frames',
 'West Gate trade street · signed working porch sequence'
];
const variety={plaster:'lime',limestone:'stone',oak:'oak',tile:'tile',iron:'iron'};
const common=`
varying vec3 wsWorld;
float wsHash(vec2 q) {
 vec3 p=fract(q.xyx*vec3(.12959,.11369,.173));
 p+=dot(p,p.yzx+23.61);
 return fract((p.x+p.y)*p.z);
}
float wsN(vec2 v) {
 vec2 a=floor(v),t=fract(v);
 t=t*t*(3.-2.*t);
 return mix(mix(wsHash(a),wsHash(a+vec2(1,0)),t.x),
  mix(wsHash(a+vec2(0,1)),wsHash(a+vec2(1,1)),t.x),t.y);
}
`;
const terrain=`
 vec3 w=wsWorld, n=abs(normalize(cross(dFdx(w),dFdy(w))));
 vec2 p=n.y>.61?w.xz:(n.x>n.z?w.zy:w.xy);
 float footprint=max(length(dFdx(p)),length(dFdy(p)));
 float mid=1.-smoothstep(.038,.176,footprint);
 float near=1.-smoothstep(.009,.046,footprint);
 float scour=wsN(p*.41+5.51), coarse=wsN(p*3.45), grain=wsN(p*29.1);
 float cap=(1.-smoothstep(.32,1.96,w.y+.44*(scour-.5)))*(1.-smoothstep(.28,.78,n.y));
 float scope=smoothstep(-131.,-122.,w.x)*(1.-smoothstep(-76.,-67.,w.x))*(1.-smoothstep(18.,28.,abs(w.z)));
 vec3 wd=diffuseColor.rgb;
 float wr=roughnessFactor;
`;
const finish={
 lime:`
  vec2 streakP=vec2(p.x*4.07,p.y*.57);
  float run=wsN(streakP+coarse*.21), boundary=wsN(p*1.28+9.6);
  float wsLimePatch=smoothstep(.42,.72,(.58*boundary+.42*scour));
  float erosion=smoothstep(.55,.81,.56*run+.44*coarse)*(.36+.64*cap);
  vec3 shade=mix(vec3(.72,.83,.84),vec3(1.21,1.13,.93),wsLimePatch);
  wd*=shade*(.82+.24*scour+.15*coarse+.081*near*(grain-.39));
  wd=mix(wd,wd*vec3(.53,.68,.65),cap*.49+erosion*.27);
  wr=mix(.96,.63,cap*.39+erosion*.37);
  wsHeight=((.009*boundary+.007*coarse+.0027*grain*near)-erosion*.016)*mid;
 `,
 stone:`
  vec2 g=(p+0.019*vec2(scour,coarse))/vec2(.76,.39);
  float row=floor(g.y), stepSize=.81+.27*wsHash(vec2(row,2));
  g.x=g.x/stepSize+row*.478;
  vec2 edge=abs(fract(g)-.5);
  float mortar=smoothstep(.428,.492,max(edge.x,.974*edge.y))*mid;
  float key=wsHash(floor(g)), speck=wsN(p*12.6+coarse*.33);
  float chipped=smoothstep(.65,.84,speck*.62+.38*grain)*near;
  wd*=mix(vec3(.83,.9,1.),vec3(1.19,1.08,.89),key)*(.83+.26*scour+.21*coarse);
  wd=mix(wd,wd*vec3(.56,.59,.54),mortar*.63+cap*.29);
  wr=mix(.85+.14*grain,.66,mortar*.28+cap*.39);
  wsHeight=(.014*speck+.007*coarse-.031*mortar-.007*chipped)*mid;
 `,
 oak:`
  float longGrain=wsN(vec2(p.x*17.8,p.y*.98)+.62*scour);
  float silver=wsN(vec2(p.x*2.6,p.y*.41)+.11*coarse);
  float ripple=sin(p.x*124.+longGrain*5.1+silver*3.7)*.5+.5;
  float knot=wsN(vec2(p.x*4.1,p.y*1.41)+7.5);
  wd*=mix(vec3(.73,.72,.67),vec3(1.22,1.11,.87),silver)*(.89+.25*longGrain);
  wd*=.85+.20*near*ripple+.15*knot;
  wr=clamp(.68+.22*silver+.09*longGrain,.68,.96);
  wsHeight=(.0025*ripple*near+.008*longGrain+.003*knot)*mid;
 `,
 tile:`
  vec2 g=p/vec2(.29,.235);
  float row=floor(g.y);g.x+=row*.5;
  vec2 e=abs(fract(g)-.5);
  float sid=1.-smoothstep(.35,.47,e.x);
  float tail=smoothstep(.40,.497,e.y)*mid;
  float cell=wsHash(floor(g));
  wd*=mix(vec3(.71,.76,.81),vec3(1.24,1.12,.92),cell)*(.78+.23*scour+.19*coarse+.21*sid);
  wd*=1.-.47*tail;
  wr=.71+.21*coarse+.06*cell;
  wsHeight=(.014*sid-.024*tail+.006*coarse)*mid;
 `,
 iron:`
  float ox=wsN(p*2.6+5.0), fleck=wsN(p*28.4+coarse);
  float patina=smoothstep(.40,.79,ox*.65+scour*.35);
  wd*=mix(vec3(1.21,1.10,.86),vec3(.57,.87,.82),patina)*(.87+.28*coarse+.10*fleck*near);
  wr=mix(.39,.82,patina);
  wsHeight=(.004*ox+.002*fleck*near)*mid;
 `
};
export function repairWestStreetSurfaces(scene){
 const rows=[],family=new Map();
 for(const name of scopes){
  const root=scene.getObjectByName(name);
  if(!root?.isGroup)throw Error('Missing established street surface scope '+name);
  root.traverse(o=>{
   const m=o.material, key=variety[o.name.match(/^Rebuilt block (\w+)$/)?.[1]];
   if(!key||!m?.isMeshStandardMaterial||m.transparent||!o.isMesh) return;
   const k=m.uuid+'|'+key;
   if(!family.has(k)){
    const patched=m.clone();
    patched.customProgramCacheKey=()=>m.customProgramCacheKey()+'|west-street-wear-v1|'+key;
    patched.onBeforeCompile=(s,r)=>{
     m.onBeforeCompile(s,r);
     s.vertexShader='varying vec3 wsWorld;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nwsWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
     s.fragmentShader=common+s.fragmentShader.replace('#include <metalnessmap_fragment>',`
      float wsHeight=0.;
      {${terrain}${finish[key]}
       diffuseColor.rgb=mix(diffuseColor.rgb,wd,scope);
       roughnessFactor=mix(roughnessFactor,wr,scope);
       wsHeight*=scope;
      }
      #include <metalnessmap_fragment>
     `).replace('#include <normal_fragment_maps>',`
      #include <normal_fragment_maps>
      vec3 wsX=dFdx(-vViewPosition),wsY=dFdy(-vViewPosition);
      vec3 wsR1=cross(wsY,normal),wsR2=cross(normal,wsX);
      float wsDet=dot(wsX,wsR1);
      if(abs(wsDet)>1e-7){
       vec3 wsGrad=sign(wsDet)*(dFdx(wsHeight)*wsR1+dFdy(wsHeight)*wsR2);
       normal=normalize(abs(wsDet)*normal-wsGrad);
      }
     `);
    };
    family.set(k,patched);
   }
   rows.push({o,m,geometry:o.geometry,set:family.get(k),name,key});
  });
 }
 if(new Set(rows.map(v=>v.name)).size!==scopes.length||new Set(rows.map(v=>v.key)).size!==5)
  throw Error('All three west surface districts and five finishes must be present');
 function toggle(on){for(const v of rows){if(v.geometry!==v.o.geometry)throw Error('No geometry edits in the West material pass');v.o.material=on?v.set:v.m;}}
 toggle(true);
 return {toggle,receipt:{surfaceBatches:rows.length,scopes:[...scopes],families:[...new Set(rows.map(v=>v.key))].sort(),
  geometricNormalRelief:true,projection:'meter-scale world projection with distance-filtered grain',
  originalGeometry:true,worldScope:[-131,-67],extraDraws:0,addedCollision:0}};
}
