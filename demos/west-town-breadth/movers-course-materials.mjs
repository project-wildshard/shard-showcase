import * as T from 'three';
const groups={
 'MOVERS approach gravel':['gravel',4],
 'MOVERS boardformed concrete':['stone',14],
 'MOVERS steel':['copper',29],
 'MOVERS rubber':['pit',1],
 'MOVERS safety orange':['active',17],
};
const common=`
float moH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float moN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(moH(i),moH(i+vec2(1.,0.)),f.x),mix(moH(i+vec2(0.,1.)),moH(i+1.),f.x),f.y);}
`;
const world=`
 vec3 e=-vViewPosition;
 vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
 vec3 normalAxis=abs(normalize(cross(dFdx(w),dFdy(w))));
 vec2 p=normalAxis.y>.52?w.xz:(normalAxis.x>normalAxis.z?w.zy:w.xy);
 float sc=max(length(dFdx(p)),length(dFdy(p))),fine=1.-smoothstep(.020,.115,sc);
 float low=moN(p*.145),mid=moN(p*1.09),grain=moN(p*18.35);
 float damp=(1.-smoothstep(.01,3.89,w.y))*(.42+.58*mid);
`;
const style={
 gravel:`vec3 soil=mix(vec3(.347,.284,.197),vec3(.248,.193,.139),mid*.73);
 float edges=smoothstep(.625,.795,grain)*fine;
 diffuseColor.rgb=mix(soil,vec3(.419,.377,.282),edges*.53)*(.84+.24*low+.16*mid);
 roughnessFactor=.91+.05*low;`,
 stone:`vec2 block=(p+vec2(.027*sin(p.y*5.19),.035*sin(p.x*7.1)))/vec2(1.025,.405);
 block.x+=.49*mod(floor(block.y),2.);
 vec2 u=fract(block),d=min(u,1.-u);
 float seam=1.-smoothstep(.018,.055,min(d.y,d.x)*.88+.052*(mid-.5));
 float key=moH(floor(block));
 vec3 rock=mix(vec3(.218,.194,.161),vec3(.429,.393,.314),.24+.62*key)*(.82+.19*mid+.14*grain*fine);
 vec3 mortar=mix(vec3(.145,.143,.122),vec3(.220,.201,.170),low);
 diffuseColor.rgb=mix(rock,mortar,seam*.65)*mix(vec3(1.),vec3(.73,.79,.70),.42*damp);
 roughnessFactor=.88+.09*low;`,
 copper:`float streak=moN(vec2(p.x*.84,p.y*11.25)),crust=moN(vec2(p.x*2.67,p.y*.70));
 float polish=smoothstep(.53,.78,.72*streak+.28*mid);
 vec3 soot=mix(vec3(.081,.106,.095),vec3(.163,.197,.168),crust);
 vec3 patina=mix(vec3(.148,.172,.124),vec3(.226,.270,.223),.18+.72*crust);
 diffuseColor.rgb=mix(soot,patina,.23+.65*low)*(.82+.23*streak+.12*grain*fine);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.233,.190,.123),.26*polish);
 roughnessFactor=.76+.14*crust;
 metalnessFactor=mix(metalnessFactor,.26,.74);`,
 pit:`float mud=moN(vec2(p.x*.47,p.y*2.));
 diffuseColor.rgb=mix(vec3(.145,.131,.103),vec3(.239,.211,.143),.31+.49*mud)*(.78+.29*mid+.15*grain*fine);
 roughnessFactor=.96;`,
 active:`float wear=moN(vec2(p.x*3.82,p.y*.85));
 float stripe=.48+.52*smoothstep(.12,.30,abs(fract(w.z*1.18+.13*sin(w.x*.12))-.5));
 vec3 keep=diffuseColor.rgb;
 vec3 copper=mix(vec3(.383,.160,.061),vec3(.557,.288,.130),.22+.71*wear);
 diffuseColor.rgb=mix(copper,keep,.24+.34*stripe)*(.80+.17*mid+.13*grain*fine);
 roughnessFactor=mix(.65,.85,wear);`,
};
export function buildMoversCourseMaterials(base){
 base.updateMatrixWorld(true);
 const materials=new Map(),members=new Map(),counts={};
 base.traverse(o=>{
  if(!o.isMesh||!o.name.startsWith('MOVERS_|_'))return;
  const source=o.material,entry=groups[source.name.split(' · ')[0]];if(!entry)return;
  const [role]=entry,geometry=o.geometry;
  if(!materials.has(source.uuid)){
   const m=source.clone();
   m.customProgramCacheKey=()=>source.customProgramCacheKey()+'/movers-course-material-v1/'+role;
   m.onBeforeCompile=(s,r)=>{source.onBeforeCompile(s,r);
    s.fragmentShader=common+s.fragmentShader.replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>\n{${world}${style[role]}}`);
   };
   materials.set(source.uuid,m);
  }
  members.set(o,{source,geometry,m:materials.get(source.uuid)});
  counts[role]=(counts[role]??0)+1;
 });
 for(const [, [role,need]] of Object.entries(groups))if(counts[role]!==need)throw Error('Original Movers '+role+' assignment changed: '+JSON.stringify(counts));
 const toggle=enabled=>{for(const [o,p] of members){
  if(o.geometry!==p.geometry)throw Error('Original course geometry changed');o.material=enabled?p.m:p.source;
 }};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,originalGeometry:true,safetyOrangeRetained:true,materialRoles:counts,originalMeshes:members.size}};
}
