// World-space stamped gravel and muted planted islands. Only the surveyed
// Range loop material slots are cloned, so no road mesh or collision changes.
const loop=/range.*land.*inferred.*garden.*loop.*planted.*meadow.*isla/i;
const lawn=/range.*land.*green.*footprint.*with.*pedestrian.*square/i;
const materialKey=m=>String(m.name).split(' · ')[0];
const mats={
 'RANGE LAND pathstone':[60,0],
 'RANGE LAND palegrass':[84,1],
 'RANGE LAND moss':[84,2],
 'RANGE LAND grass':[12,3],
};
const varying='varying vec3 rgFloor;';
const shared=`
 ${varying}
 vec2 rgSeed(vec2 x){
   vec3 q=fract(vec3(x.xyx)*vec3(.1031,.1030,.0973));
   q+=dot(q,q.yzx+33.33);
   return fract((q.xx+q.yz)*q.zy);
 }
 float rgNoise(vec2 p){
   vec2 i=floor(p),f=fract(p);
   f=f*f*(3.0-2.0*f);
   return mix(mix(rgSeed(i).x,rgSeed(i+vec2(1.,0.)).x,f.x),
    mix(rgSeed(i+vec2(0.,1.)).x,rgSeed(i+1.).x,f.x),f.y);
 }
 vec2 rgGravel(vec2 p){
   vec2 i=floor(p),f=fract(p);
   float best=10.,tone=0.;
   for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 d=vec2(float(x),float(y)),j=rgSeed(i+d);
    vec2 r=d+.17+.66*j-f;
    r.x*=1.16;
    float z=dot(r,r);
    if(z<best){best=z;tone=rgSeed(i+d+13.37).y;}
   }
   return vec2(best,tone);
 }
 `;
const gravel=`
 vec2 p=rgFloor.xz;
 float large=rgNoise(p*.56),cut=rgNoise(p*2.88);
 float lod=max(length(dFdx(p)),length(dFdy(p)));
 vec2 coarse=rgGravel(p*12.4+vec2(rgNoise(p*3.1),rgNoise(p*2.9+57.8))*.36);
 float stone=(1.-smoothstep(.055,.146,coarse.x))*(1.-smoothstep(.021,.063,lod));
 float grain=rgNoise(p*47.1)*(1.-smoothstep(.006,.026,lod));
 vec3 packed=mix(vec3(.205,.170,.114),vec3(.38,.320,.219),.29+.34*large+.18*cut);
 vec3 flint=mix(vec3(.232,.215,.178),vec3(.456,.411,.327),coarse.y);
 diffuseColor.rgb=mix(packed,flint,.66*stone)*(.86+.25*cut+.12*grain);
 `;
const meadow=type=>`
 vec2 p=rgFloor.xz;float macro=rgNoise(p*.42),tuft=rgNoise(p*2.84),stubble=rgNoise(p*19.0);
 float lod=max(length(dFdx(p)),length(dFdy(p)));
 float clump=smoothstep(.24,.83,macro*.51+tuft*.49);
 vec3 dry=vec3(.259,.255,.143),humus=vec3(.143,.156,.086),reed=vec3(.227,.254,.115);
 vec3 turf=mix(humus,reed,clump);
 vec3 finish=mix(turf,dry,${type===1?'.26+.19*macro':'.15*macro'})*(.90+.15*tuft+.17*stubble*(1.-smoothstep(.018,.057,lod)));
 float cover=${type===3?'smoothstep(89.5,99.0,p.y)*(1.-smoothstep(149.,165.,p.y))*smoothstep(-92.,-80.,p.x)*(1.-smoothstep(-29.,-14.,p.x))':'1.'};
 diffuseColor.rgb=mix(diffuseColor.rgb,finish,cover);
 `;

export function finishRangeGardenFloor({base}){
 const slots=[];
 base.traverse(o=>{
  if(!o.isMesh)return;
  const name=materialKey(o.material),parent=o.parent?.name??'';
  if(!loop.test(parent)&&!(lawn.test(parent)&&name==='RANGE LAND grass'))return;
  const spec=mats[name];
  if(!spec)throw Error('Unsurveyed Range garden ground slot: '+name);
  const triangles=(o.geometry.index?.count??o.geometry.attributes.position.count)/3;
  if(triangles!==spec[0])throw Error('Changed source garden face count: '+name);
  slots.push({o,name,spec,triangles});
 });
 if(slots.length!==4||new Set(slots.map(x=>x.name)).size!==4)throw Error('Four authorial Range garden ground slots are required');
 for(const {o,spec} of slots){
  const old=o.material,next=old.clone(),k=spec[1];
  next.roughness=k===0?.92:.99;
  next.customProgramCacheKey=()=>old.customProgramCacheKey()+'/range-floor/v1/'+k;
  next.onBeforeCompile=(s,r)=>{
   old.onBeforeCompile(s,r);
   s.vertexShader=varying+'\n'+s.vertexShader.replace('#include <worldpos_vertex>',
    '#include <worldpos_vertex>\n rgFloor=(modelMatrix * vec4(transformed,1.0)).xyz;');
   s.fragmentShader=shared+s.fragmentShader.replace('#include <color_fragment>',
    '#include <color_fragment>\n { '+(k===0?gravel:meadow(k))+' }\n');
  };
  o.material=next;
 }
 return {surfaces:slots.map(({name,triangles})=>({name,triangles})),nativeFloorChanged:false,nativeCollisionChanged:false,geometryAdded:false,visualOnly:true};
}
