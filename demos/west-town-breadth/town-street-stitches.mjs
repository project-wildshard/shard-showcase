import * as T from 'three';

const nativeNames=[
 'ZIP_|_Main_Street_measured_section',
 'source_ground_plane_and_added_circulation',
 'source_ground_plane_and_added_circulation_2',
];
const region=[[-101.7,-88.6,-5.3,17.5],[-111.2,-96.65,32.05,36.12]];
const zoneFns=`
varying vec3 stitchWorld;
float stRand(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1042,.0988,.1142));
 q+=dot(q,q.yzx+29.43);return fract((q.x+q.y)*q.z);
}
float stNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(stRand(i),stRand(i+vec2(1.,0.)),f.x),
  mix(stRand(i+vec2(0.,1.)),stRand(i+1.),f.x),f.y);
}
vec3 stSeam(vec2 p,vec2 size){
 vec2 v=p/size+vec2(.26,.21)*(vec2(stNoise(p*1.7),stNoise(p*1.62+3.0))-.5);
 float row=floor(v.y);
 v.x+=.5*mod(row,2.)+.37*(stRand(vec2(row,4.0))-.5);
 vec2 edge=abs(fract(v)-.5);
 float mortar=min(.50-max(edge.x,edge.y),(.88-edge.x-edge.y)*.71);
 float aa=min(.092,.44*length(fwidth(v)));
 return vec3(smoothstep(.025-aa,.078+aa,mortar),
   smoothstep(.036,.13,mortar),stRand(floor(v)+11.0));
}
`;

const fragment=`
float stitchRelief=0.;
float stitchWet=0.;
{
 vec2 p=stitchWorld.xz;
 float x=p.x,z=p.y;
 float cloud=stNoise(p*vec2(.47,.60)), grit=stNoise(p*20.0),grain=stNoise(p*vec2(3.3,2.1)+1.52);

 // Flare into Main Street, then taper along the original Cross Lane
 // spine. Break the transition across several rows, not on a ruler edge.
 float center=-95.36+.80*tanh((z-4.8)/7.2)+.16*sin((z+8.)*.21);
 float turn=(1.-smoothstep(1.8,8.8,z))*smoothstep(-5.3,-2.35,z);
 float crossX=x-center+.29*(cloud-.5);
 float halfWidth=4.14+2.20*turn;
 float cross=(1.-smoothstep(halfWidth-1.03,halfWidth,abs(crossX+.21)))*
   smoothstep(-5.25,-3.15,z+.88*(cloud-.5))*(1.-smoothstep(11.45,17.42,z+.7*(cloud-.5)));
 vec3 crossBed=stSeam(vec2(z+.25*sin(crossX*.45),x+.32*sin(z*.22)),vec2(.57,.43));
 float crossChannel=(1.-smoothstep(.08,.23,abs(crossX+.04-.17*sin(z*.31))));
 float crossOuter=1.-smoothstep(.15,.71,abs(abs(crossX)-3.20-.26*sin(z*.25)));
 float crossWear=(1.-smoothstep(.21,.90,abs(abs(crossX)-1.10-(cloud-.5)*.25)));

 // The south work lane stays dark at the walls, with pale bearing stones
 // showing through the worn middle and a bent wet edge near the turn.
 float curve=33.83+.14*sin((x+108.)*.39)+.25*smoothstep(-102.6,-97.1,x);
 float side=z-curve;
 float alley=smoothstep(-111.18,-108.53,x+.37*(cloud-.52))*
   (1.-smoothstep(-99.05,-96.67,x+.43*(cloud-.5)))*
   smoothstep(32.06,32.64,z+.23*(cloud-.5))*
   (1.-smoothstep(35.50,36.10,z+.24*(cloud-.5)));
 vec3 alleyBed=stSeam(vec2(x+.24*sin(z*.67),z+.28*sin(x*.26)),vec2(.53,.37));
 float alleyChannel=(1.-smoothstep(.072,.28,abs(side+.87+.10*sin(x*.61))));
 float alleyEdge=smoothstep(.68,1.72,abs(side+.08));
 float worn=(1.-smoothstep(.27,.59,abs(side-.21+.20*(cloud-.5))));
 float moisture=stNoise(p*vec2(1.37,.89)+8.0);

 vec3 crossMortar=mix(vec3(.136,.126,.103),vec3(.231,.214,.180),cloud);
 vec3 crossRock=mix(vec3(.237,.232,.205),vec3(.354,.329,.280),crossBed.z*.59+cloud*.28+grain*.13);
 crossRock*=.93+.14*grit+.09*crossWear;
 vec3 crossColor=mix(crossMortar,crossRock,crossBed.x);
 crossColor*=1.-.26*crossChannel-.18*crossOuter;
 crossColor=mix(crossColor,crossColor*vec3(1.08,.94,.75),smoothstep(2.9,4.85,abs(crossX))*.76);
 vec3 alleyMortar=mix(vec3(.110,.094,.071),vec3(.209,.172,.124),cloud);
 vec3 alleyRock=mix(vec3(.175,.164,.142),vec3(.320,.282,.222),alleyBed.z*.45+cloud*.33+grain*.22);
 alleyRock*=.91+.22*grit+.21*worn;
 vec3 alleyColor=mix(alleyMortar,alleyRock,alleyBed.x);
 alleyColor*=1.-.25*alleyChannel-.30*alleyEdge*(.53+.47*moisture);
 #if ST_DRESSED == 1
 // Stitch the already-cut paving into the texture transition without
 // replacing the contour or adding an offset layer on top.
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*
   mix(vec3(.72,.83,.86),vec3(1.15,1.09,.94),crossWear*.66+.14*cloud)*
    (1.03+.15*cloud-.24*crossChannel-.19*crossOuter),cross*.91);
 #else
 diffuseColor.rgb=mix(diffuseColor.rgb,crossColor,cross*.96);
 stitchRelief=cross*(.0063*crossBed.y-.0024*crossChannel)+
   alley*(.0060*alleyBed.y-.0025*alleyChannel);
 #endif
 #if ST_DRESSED == 1
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*
   (mix(vec3(.66,.73,.72),vec3(1.27,1.17,.91),worn*.71+.16*grain)*
    (1.04+.19*cloud-.24*alleyEdge-.24*alleyChannel)),alley*.88);
 #else
 diffuseColor.rgb=mix(diffuseColor.rgb,alleyColor,alley*.94);
 #endif
 stitchWet=.14*cross*crossChannel+.22*alley*alleyChannel*(.68+.32*moisture);
}
`;
const normal=`
 if(abs(stitchRelief)>0.){
  vec3 stDx=dFdx(-vViewPosition),stDy=dFdy(-vViewPosition);
  vec3 stU=cross(stDy,normal),stV=cross(normal,stDx);
  float stDet=dot(stDx,stU);
  vec3 stGrad=sign(stDet)*(stU*dFdx(stitchRelief)+stV*dFdy(stitchRelief));
  if(abs(stDet)>1e-8)normal=normalize(abs(stDet)*normal-stGrad);
 }
`;

function patchMaterial(prior,dressed){
 const material=prior.clone(),flag=Number(dressed);
 material.name=prior.name+' · town street stitching';
 material.customProgramCacheKey=()=>prior.customProgramCacheKey()+'|town-street-stitches-v2/'+flag;
 material.onBeforeCompile=(s,r)=>{
  prior.onBeforeCompile.call(prior,s,r);
  s.vertexShader='varying vec3 stitchWorld;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n stitchWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='#define ST_DRESSED '+flag+'\n'+zoneFns+s.fragmentShader
   .replace('#include <alphamap_fragment>',fragment+'\n#include <alphamap_fragment>')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor-=min(max(roughnessFactor-.49,0.),stitchWet);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+normal);
 };
 return material;
}

export function fitTownStreetStitches({base,scene,floorY}){
 const targets=[];
 base.traverse(o=>{if(o.isMesh&&nativeNames.includes(o.name))targets.push([o,false]);});
 if(targets.length!==nativeNames.length)throw Error('Missing original junction or alley ground');
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.name!=='Rebuilt block road'||!o.material?.isMeshStandardMaterial)return;
  if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
  const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  if(b.max.y<.17&&b.min.y>-.18&&region.some(([l,r,n,s])=>b.max.x>=l&&b.min.x<=r&&b.max.z>=n&&b.min.z<=s))targets.push([o,true]);
 });
 const seats=[];
 for(const [i,[left,right,near,far]] of region.entries()){
  const rows=i===0?[-4.1,-1,2.1,5.4,8.6,12.0,16.1]:[32.62,33.07,33.55,34.17,34.86,35.46];
  for(const z of rows)for(let j=0;j<11;j++){
   const x=T.MathUtils.lerp(left+.21,right-.28,j*.10);
   const y=floorY(x,z);
   if(y===null||y<-.08||y>.22)throw Error('Street join lost native support '+[i,x,y,z]);
   seats.push(y);
  }
 }
 const dressed=targets.filter(([,d])=>d).length;
 if(!dressed)throw Error('No dressed masonry in street stitch regions');
 const maps=[new Map(),new Map()];
 const changed=targets.map(([o,d])=>{
  const prior=o.material, map=maps[Number(d)];
  if(!prior?.isMeshStandardMaterial)throw Error('Expected standard material on '+o.name);
  if(!map.has(prior))map.set(prior,patchMaterial(prior,d));
  o.material=map.get(prior);return {name:o.name,parent:o.parent?.name,dressed:d};
 });
 return {regions:region,materialOnly:true,nativeGeometryChanged:false,
  routeSupportSamples:seats.length,minGround:Math.min(...seats),maxGround:Math.max(...seats),dressed,changed};
}
