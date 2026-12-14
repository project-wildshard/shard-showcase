const names=['Main Street lease lots: dressed approaches, different roof frames','Guild Market: five working frontages','Paired civic gatehouses with carved masonry','Civic threshold · planted stone forecourts framing the avenue'];
const styleByKey={plaster:'lime',limestone:'stone',oak:'oak',slate:'roof',tile:'roof',terracotta:'roof',roof:'roof',copper:'copper',iron:'metal',road:'paving'};
const common=`
varying vec3 civicAvenueWorld;
float caHash(vec2 f){vec3 x=fract(f.xyx*vec3(.10317,.09143,.13233));x+=dot(x,x.yzx+31.17);return fract((x.x+x.y)*x.z);}
float caNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(caHash(i),caHash(i+vec2(1,0)),f.x),mix(caHash(i+vec2(0,1)),caHash(i+1.),f.x),f.y);}
`;
const main=`
 vec3 wp=civicAvenueWorld;
 float scope=smoothstep(-105.,-83.,wp.x)*(1.-smoothstep(-9.,3.,wp.x))*(1.-smoothstep(24.,35.,abs(wp.z)));
 vec3 gn=normalize(cross(dFdy(wp),dFdx(wp)));
 vec3 wm=abs(gn);
 vec2 uv=wm.y>.59?wp.xz:(wm.x>wm.z?wp.zy:wp.xy);
 float size=max(length(dFdx(uv)),length(dFdy(uv)));
 float nearF=1.-smoothstep(.025,.119,size);
 float wide=caNoise(uv*vec2(.62,.49)),powder=caNoise(uv*3.9),chips=caNoise(uv*17.31)*nearF;
 float moisture=1.-smoothstep(.43,1.71,wp.y);
 float band=sin((wp.x+2.)*.172+wp.z*.20)*.5+.5;
 vec3 starting=diffuseColor.rgb;
 float originalRoughness=roughnessFactor;
`;
const styles={
 lime:`
  float p=caNoise(vec2(uv.x*2.1,uv.y*.72)+9.4);
  float stain=smoothstep(.46,.78,p*.63+.37*wide)*moisture;
  float patches=smoothstep(.46,.77,wide*.62+.25*powder+.13*band);
  vec3 warm=mix(vec3(.246,.209,.163),vec3(.427,.360,.268),wide*.64+.30*powder);
  vec3 cool=mix(vec3(.209,.218,.190),vec3(.337,.350,.306),.25+.54*wide);
  vec3 lime=mix(warm,cool,band*.56+patches*.38);
  lime*=.81+.21*wide+.16*powder+.08*chips;
  lime=mix(lime,vec3(.142,.146,.120),stain*.74);
  diffuseColor.rgb=mix(starting,lime,.57+.22*moisture);
  roughnessFactor=mix(.98,.83,stain*.78);
 `,
 stone:`
  float strata=1.-smoothstep(.042,.127,abs(fract(uv.y*7.1+uv.x*.11+.21*wide)-.51));
  vec3 cream=mix(vec3(.176,.175,.150),vec3(.358,.321,.256),.32+.58*wide);
  cream*=.71+.14*powder+.22*wide+.14*chips;
  cream=mix(cream,cream*.58,moisture*.42*powder+strata*.18*nearF);
  diffuseColor.rgb=mix(starting,cream,.51+.24*moisture);
  roughnessFactor=.91+.061*powder;
 `,
 oak:`
  float gall=caNoise(uv*vec2(.72,1.71)),fibre=caNoise(uv*vec2(17.4,3.2));
  float ring=1.-smoothstep(.024,.097,abs(fract(uv.x*8.4+.45*gall+uv.y*.017)-.5));
  vec3 sweet=mix(vec3(.112,.070,.036),vec3(.256,.164,.087),gall*.68+.23*powder);
  sweet*=.86+.18*fibre+.25*powder-ring*.15*nearF;
  diffuseColor.rgb=mix(starting,sweet,.72);
  roughnessFactor=.81+.09*fibre;
 `,
 roof:`
  vec2 uvTiles=(uv+vec2(.022*wide,.024*powder))/vec2(.278,.214);
  uvTiles.x+=.5*mod(floor(uvTiles.y),2.);
  vec2 edge=abs(fract(uvTiles)-.5);
  float rib=pow(max(0.,1.-edge.x*2.),.69);
  float tileID=caHash(floor(uvTiles));
  float overlap=smoothstep(.399,.492,edge.y);
  vec3 clay=mix(vec3(.146,.088,.062),vec3(.325,.167,.105),.21+.73*tileID);
  vec3 slate=mix(vec3(.082,.109,.099),vec3(.216,.270,.230),wide*.57+tileID*.30);
  vec3 roofing=mix(slate,clay,band);
  roofing*=.76+.13*powder+.14*rib+.10*chips;
  roofing*=1.-overlap*.22*nearF;
  diffuseColor.rgb=mix(starting,roofing,.70);
  roughnessFactor=.71+.24*powder;
 `,
 copper:`
  float p=caNoise(uv*2.71+13.5),grit=caNoise(uv*39.0)*nearF;
  float oxidation=smoothstep(.44,.75,p*.72+.22*wide+.12*moisture);
  vec3 copper=mix(vec3(.274,.147,.062),vec3(.446,.278,.134),wide);
  vec3 blue=mix(vec3(.061,.159,.137),vec3(.170,.260,.212),.29+.60*p);
  diffuseColor.rgb=mix(starting,mix(copper,blue,oxidation)*(.81+.23*powder+.13*grit),.76);
  roughnessFactor=.49+.40*oxidation;
 `,
 metal:`
  float grain=caNoise(uv*7.72);
  vec3 oxide=mix(vec3(.082,.091,.081),vec3(.186,.183,.159),powder*.74+.18*wide);
  diffuseColor.rgb=mix(starting,oxide*(.74+.31*grain+.13*chips),.61);
  roughnessFactor=.69+.22*grain;
 `,
 civicPaving:`
  float porous=caNoise(wp.xz*2.84);float grazing=caNoise(wp.xz*vec2(.22,.59));
  float worn=smoothstep(.42,.76,wide*.63+porous*.37);
  vec3 amber=vec3(1.17,1.052,.915),shade=vec3(.723,.835,.891);
  vec3 coat=mix(shade,amber,.37+.52*grazing);
  diffuseColor.rgb=starting*coat*(.83+.18*porous+.15*wide+.11*chips);
  roughnessFactor=mix(.68,.94,worn);
 `,
 paving:`
  vec2 p=wp.xz,grid=p/vec2(.81,.61);
  grid.x+=.5*mod(floor(grid.y),2.);
  float tile=caHash(floor(grid)),edge=smoothstep(.431,.496,max(abs(fract(grid.x)-.5),abs(fract(grid.y)-.5)));
  vec3 grit=mix(vec3(.184,.169,.133),vec3(.364,.326,.246),.33+.58*tile);
  grit*=.79+.13*wide+.15*powder+.14*chips;
  grit=mix(grit,vec3(.116,.111,.096),edge*.72);
  diffuseColor.rgb=mix(starting,grit,.71);
  roughnessFactor=.91+.07*powder;
 `
};
export function harmonizeCivicAvenueMaterials(scene){
 const roots=names.map(n=>scene.getObjectByName(n));
 if(roots.slice(0,2).some(r=>!r?.isGroup))throw Error('The established Main Street and Guild Market shells are required');
 const rows=[],families=new Map();
 const add=(o,i,override=null)=>{
  if(!o.isMesh||!o.material?.isMeshStandardMaterial||o.material.transparent)return;
  const key=o.name.match(/^Rebuilt block (\w+)$/)?.[1],mode=override??styleByKey[key],original=o.material;
  if(!mode)return;
  const id=original.uuid+'|'+mode;
  if(!families.has(id)){
   const m=original.clone();
   m.customProgramCacheKey=()=>original.customProgramCacheKey()+'|civic-avenue-v1|'+mode;
   m.onBeforeCompile=(s,r)=>{
    original.onBeforeCompile(s,r);
    s.vertexShader='varying vec3 civicAvenueWorld;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncivicAvenueWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader=common+s.fragmentShader.replace('#include <metalnessmap_fragment>',
      '{'+main+styles[mode]+'\n diffuseColor.rgb=mix(starting,diffuseColor.rgb,scope);roughnessFactor=mix(originalRoughness,roughnessFactor,scope);}\n#include <metalnessmap_fragment>');
   };
   families.set(id,m);
  }
  rows.push({o,original,geometry:o.geometry,mode,district:i,material:families.get(id)});
 };
 for(const [i,root] of roots.entries())root?.traverse(o=>add(o,i));
 const floor=scene.getObjectByName('Fitted civic paving and four-sided stone plinth');
 if(floor)add(floor,4,'civicPaving');
 if(rows.length<9||new Set(rows.map(x=>x.district)).size<2)throw Error('The signed avenues have too few PBR sources '+rows.length);
 function toggle(on){for(const x of rows){if(x.o.geometry!==x.geometry)throw Error('An original street envelope changed');x.o.material=on?x.material:x.original;}}
 toggle(true);
 return {toggle,receipt:{visualContinuity:['Main Street','Guild Market','Civic threshold'],nativeMeshesUnchanged:true,compatibleSurfaceBatches:rows.length,
   surfaceFamilies:[...new Set(rows.map(r=>r.mode))].sort(),civicFlagstoneIncluded:!!floor,worldSpaceBands:true,additionalDraws:0,additionalColliders:0}};
}
