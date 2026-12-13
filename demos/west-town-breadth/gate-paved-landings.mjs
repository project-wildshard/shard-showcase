import * as T from 'three';

// Distances follow the native street axes, measured in metres from each portal.
// Work on the current road surface itself, including its joins. No decal plane,
// painted wall, light, moved vertex, depth change, or new collision object.
export const gatePavedLandings=[
 {gate:'West',x:-128,z:0,axis:'x',run:[-7,14],across:6.13},
 {gate:'Park',x:-95,z:60,axis:'z',run:[-8,14],across:6.13},
];
const math=T.MathUtils;
const local=(q,d,l)=>q.axis==='x'?[q.x+d,q.z+l]:[q.x+l,q.z-d];
const mask=(d,l,q)=>math.smoothstep(d,q.run[0],q.run[0]+2.25)*
 (1-math.smoothstep(d,q.run[1]-3.1,q.run[1]))*(1-math.smoothstep(Math.abs(l),5.1,q.across));

const header=`
float gplHash(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1107,.0973));q+=dot(q,q.yzx+29.73);
 return fract((q.x+q.y)*q.z);
}
float gplNoise(vec2 p) {
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(gplHash(i),gplHash(i+vec2(1,0)),f.x),
            mix(gplHash(i+vec2(0,1)),gplHash(i+vec2(1,1)),f.x),f.y);
}
// Stagger and skew each course while keeping stone size in world metres.
vec3 gplStone(vec2 p,vec2 scale,float aa,float key){
 vec2 v=p+(vec2(gplNoise(p*1.7+key),gplNoise(p*2.8-key))-.5)*vec2(.112,.051);
 v/=scale;
 float row=floor(v.y);
 v.x+=.5*mod(row,2.)+.32*(gplHash(vec2(row,key))-.5);
 vec2 edge=min(fract(v),1.-fract(v))*scale;
 float d=min(min(edge.x,edge.y), .72*(edge.x+edge.y)-.012);
 d+=.013*(gplNoise(p*15.9+key)-.5);
 return vec3(smoothstep(.012-aa*.40,.027+aa*.65,d),
  smoothstep(.011,.057+aa,d),gplHash(floor(v)+key));
}
`;
const body=`
{
 vec3 p=gplWorld;
 vec2 wd=vec2(p.x+128.,p.z), pd=vec2(60.-p.z,p.x+95.);
 float wm=smoothstep(-7.,-4.75,wd.x)*(1.-smoothstep(10.9,14.,wd.x))*(1.-smoothstep(5.1,6.13,abs(wd.y)));
 float pm=smoothstep(-8.,-5.75,pd.x)*(1.-smoothstep(10.9,14.,pd.x))*(1.-smoothstep(5.1,6.13,abs(pd.y)));
 vec3 n=cross(dFdx(p),dFdy(p));
 float level=smoothstep(.64,.89,abs(n.y)/max(length(n),.000001));
 float mask=max(wm,pm)*level*smoothstep(-.17,-.08,p.y)*(1.-smoothstep(.165,.246,p.y));
 // Evaluate derivatives before branching to avoid fragment discontinuities.
 float aa=clamp(max(length(dFdx(p.xz)),length(dFdy(p.xz)))*.5,.002,.24);
 if(mask>.001){
  bool isWest=wm>pm;
  vec2 q=isWest?wd:pd;
  float broad=gplNoise(q*vec2(.36,.48)), low=gplNoise(q*vec2(.17,.29)+10.5);
  float textureNoise=(gplNoise(q*19.6)-.5)*(1.-smoothstep(.022,.062,aa));
  float wet=gplNoise(q*vec2(.54,2.2)+13.);
  float offset=q.y-(isWest?.14*sin(q.x*.44):(.19*sin(q.x*.38)+.08));
  // West's pale wheel-polished limestone borders a visibly darker stone
  // middle. Park's weathered small setts flow toward the planted shoulders.
  float halfWidth=isWest?2.53+.18*sin(q.x*.31):3.36+.48*smoothstep(1.,10.,q.x);
  float l=abs(offset), rim=l-halfWidth;
  float drain=(1.-smoothstep(.076,.25,abs(rim)))*(.90+.10*wet);
  float shoulder=smoothstep(.17,.63,rim);
  float fan=isWest?.035:.117;
  float waist=q.x+fan*offset*offset+.10*sin(offset*1.42);
  vec3 stone=gplStone(vec2(offset,waist),isWest?vec2(.69,.46):vec2(.427,.302),aa,isWest?30.1:67.1);
  vec3 packed=gplStone(vec2(q.x,l),isWest?vec2(.83,.47):vec2(.63,.417),aa,59.1);
  vec3 channel=gplStone(vec2(q.x,l),vec2(.30,.23),aa,23.1);
  vec3 dark=isWest?vec3(.128,.133,.118):vec3(.167,.146,.121);
  vec3 pale=isWest?vec3(.322,.293,.228):vec3(.334,.269,.180);
  float wheels=(1.-smoothstep(.21,.63,abs(l-(isWest?1.61:1.04))))*(.62+.38*broad);
  vec3 flags=mix(dark,pale,.17+.32*broad+.35*stone.z+.18*wheels);
  flags*=.80+.18*stone.y+.14*wet+.14*textureNoise;
  vec3 joint=isWest?vec3(.099,.097,.078):vec3(.127,.109,.077);
  float resolve=1.-smoothstep(.066,.22,aa);
  vec3 road=mix(joint,flags,mix(.81,stone.x,resolve));
  vec3 vergeTint=isWest?vec3(.291,.266,.206):vec3(.213,.214,.133);
  vec3 verge=mix(joint*.99,vergeTint*(.79+.43*broad+.20*packed.z),mix(.83,packed.x,resolve));
  vec3 wetRock=mix(joint*.69,vec3(.153,.153,.115)*(.73+.34*channel.z),channel.x);
  vec3 c=mix(mix(road,verge,shoulder),wetRock,drain*.85);
  float damp=(.24+.42*smoothstep(.36,.84,wet))*drain+.11*smoothstep(.56,.86,low);
  // The contact shadow and the donor's lighting remain on the original mesh.
  diffuseColor.rgb=mix(diffuseColor.rgb,c*(1.-.28*damp),mask*.93);
  roughnessFactor=mix(roughnessFactor,.96-.43*damp-.089*wheels,mask);
 }
}
`;
function finishGround(material){
 // Keep material identity and the renderer's sort order. The native street
 // and its underlying meadow overlap at several faces; cloning a material
 // can reorder the coplanar draws and show the unpainted meadow underneath.
 const prior=material.onBeforeCompile,key=material.customProgramCacheKey();
 material.customProgramCacheKey=()=>key+'|gate-paved-landings-v3';
 material.onBeforeCompile=(s,renderer)=>{
  prior.call(material,s,renderer);
  // Composite native grounds already approach the varyings limit on
  // portable WebGL. Alias their existing world-position signal if present.
  const source=[...s.vertexShader.matchAll(/(\w+)\s*=\s*\(modelMatrix\s*\*\s*vec4\(transformed\s*,\s*1\.?0*\)\)\.xyz\s*;/g)]
   .map(m=>m[1]).find(id=>s.vertexShader.includes('varying vec3 '+id+';')&&s.fragmentShader.includes('varying vec3 '+id+';'));
  if(!source)s.vertexShader='varying vec3 gplWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',`
   #include <worldpos_vertex>
   vec4 gplP=vec4(transformed,1.);
   #ifdef USE_BATCHING
   gplP=batchingMatrix*gplP;
   #endif
   #ifdef USE_INSTANCING
   gplP=instanceMatrix*gplP;
   #endif
   gplWorld=(modelMatrix*gplP).xyz;
  `);
  const binding=source?'#define gplWorld '+source+'\n':'varying vec3 gplWorld;\n';
  // Insert after the roughness hook, so previously wrapped ground runs
  // first. The alpha and depth behavior of the native surface are unchanged.
  s.fragmentShader=binding+header+s.fragmentShader.replace('#include <metalnessmap_fragment>',
   body+'\n#include <metalnessmap_fragment>');
 };
 material.needsUpdate=true;
}

export function surfaceGatePavedLandings({scene,floorY}){
 scene.updateMatrixWorld(true);
 const bins=[],proof=[],donors=new Set();
 for(const q of gatePavedLandings){
  const a=local(q,q.run[0],-q.across),b=local(q,q.run[1],q.across);
  bins.push(new T.Box3(new T.Vector3(Math.min(a[0],b[0]),-.17,Math.min(a[1],b[1])),
                      new T.Vector3(Math.max(a[0],b[0]),.246,Math.max(a[1],b[1]))));
  let samples=0,minY=Infinity,maxY=-Infinity;
  for(let i=0;i<=26;i++)for(let j=-8;j<=8;j++){
   const d=q.run[0]+(q.run[1]-q.run[0])*i/26,l=j*.72;
   if(mask(d,l,q)<.15)continue;
   const y=floorY(...local(q,d,l));
   if(y===null||y<-.17||y>.246)continue;
   samples++;minY=Math.min(minY,y);maxY=Math.max(maxY,y);
  }
  if(samples<270)throw Error(q.gate+' paved landing lost its native support: '+samples);
  proof.push({gate:q.gate,samples,minY:+minY.toFixed(5),maxY:+maxY.toFixed(5),
   length:q.run[1]-q.run[0],width:q.across*2});
 }
 const styles=new Set(),box=new T.Box3();
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||!o.material?.isMeshStandardMaterial)return;
  if(o.material.transparent&&!/road|pav|sett|apron|floor/i.test(o.name+' '+o.parent?.name))return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
  if(box.max.y-box.min.y>.57||!bins.some(b=>b.intersectsBox(box)))return;
  const m=o.material;
  styles.add(m);donors.add(o);
 });
 if(donors.size<4)throw Error('Expected fitted and native ground in the gate landings');
 for(const m of styles)finishGround(m);
 return {landings:proof,meshes:donors.size,materials:styles.size,materialOrderUnchanged:true,geometryChanged:false,collidersChanged:false};
}
