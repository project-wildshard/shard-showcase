import * as T from 'three';

const ground='source_ground_plane_and_added_circulation';
const bounds=[-128,-8,-60,60];
const common=`
varying vec3 nwCourtWorld;
float ncHash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.1077,.0973));
  q+=dot(q,q.yzx+31.63);return fract((q.x+q.y)*q.z);
}
float ncNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(ncHash(i),ncHash(i+vec2(1.,0.)),f.x),
             mix(ncHash(i+vec2(0.,1.)),ncHash(i+vec2(1.,1.)),f.x),f.y);
}
vec3 ncFlag(vec2 p){
  vec2 q=p/vec2(.55,.46);
  q+=vec2(ncNoise(p*.88)-.5,ncNoise(p*1.02+2.2)-.5)*vec2(.32,.22);
  float row=floor(q.y);
  q.x+=.49*mod(row,2.)+.33*(ncHash(vec2(row,6.55))-.5);
  vec2 cell=floor(q),d=abs(fract(q)-.5);
  float e=min(.5-max(d.x,d.y),(.901-d.x-d.y)*.72);
  float aa=clamp(max(length(dFdx(q)),length(dFdy(q)))*.50,.008,.14);
  return vec3(smoothstep(.015-aa,.066+aa,e),smoothstep(.014,.105,e),ncHash(cell+83.11));
}
`;
const patch=`
 vec2 ncP=nwCourtWorld.xz;
 float ncX=ncP.x,ncZ=ncP.y;
 float ncCloud=ncNoise(ncP*vec2(.49,.58)),ncFleck=ncNoise(ncP*26.);
 float ncMid=ncNoise(ncP*3.7+8.1),ncCrushed=ncNoise(ncP*12.+9.3);
 float ncEnd=1.-smoothstep(-24.3,-20.4,ncZ+.66*(ncCloud-.5));
 float ncEdge=smoothstep(-36.25,-35.6,ncZ)*(1.-smoothstep(-98.95,-98.30,ncX));
 float ncMask=ncEnd*ncEdge*smoothstep(-128.,-127.50,ncX);
 // Flagstone at the join to the cross lane breaks into dirt where wheels pass.
 float ncWheel=-29.05+.46*sin((ncX+116.)*.26)+.18*(ncCloud-.5);
 float ncDelta=ncZ-ncWheel;
 float ncRuts=(1.-smoothstep(.13,.55,abs(abs(ncDelta)-.74)))*
      (.42+.54*ncNoise(ncP*vec2(.38,2.1)));
 float ncCenter=1.-smoothstep(1.0,2.85,abs(ncDelta));
 float ncFront=smoothstep(1.45,3.9,ncZ+32.+.68*(ncCloud-.5));
 float ncThroat=smoothstep(-108.25,-99.20,ncX+1.1*(ncCloud-.5))*
                (1.-smoothstep(2.15,5.55,abs(ncDelta)));
 float ncWeight=max(.96*ncThroat, (1.-ncFront)*(.79+.18*ncCloud));
 ncWeight=clamp(ncWeight+.38*(ncCrushed-.47)-.21*ncRuts,0.,1.);
 vec3 ncTile=ncFlag(ncP);
 float ncDamp=clamp(.54*ncRuts+.30*ncCloud+.22*(1.-ncFront),0.,1.);
 vec3 ncDirt=mix(vec3(.193,.156,.107),vec3(.327,.275,.195),.65*ncCloud+.35*ncMid);
 float ncPebble=smoothstep(.70,.91,ncCrushed)*smoothstep(.33,.64,ncMid)*(1.-ncRuts*.63);
 ncDirt=mix(ncDirt,mix(vec3(.254,.222,.163),vec3(.443,.398,.306),ncFleck),ncPebble*.88);
 ncDirt*=1.-ncDamp*.27+(.13*ncFleck-.067);
 ncDirt=mix(ncDirt,vec3(.156,.150,.095),(1.-ncCenter)*smoothstep(.53,.84,ncCloud)*.35);
 vec3 ncStone=mix(vec3(.171,.170,.148),vec3(.36,.343,.286),.52*ncTile.z+.29*ncCloud+.14*ncMid);
 vec3 ncJoint=mix(vec3(.122,.110,.079),vec3(.196,.174,.123),ncMid);
 vec3 ncPaving=mix(ncJoint,ncStone*(.96+.095*ncFleck),ncTile.x);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(ncDirt,ncPaving,ncWeight),.98*ncMask);
 float ncRelief=ncMask*(.010*ncTile.y*ncWeight+.0025*ncPebble-.0018*ncRuts);
`;
const relief=`
 vec3 ncDx=dFdx(-vViewPosition),ncDy=dFdy(-vViewPosition);
 vec3 ncU=cross(ncDy,normal),ncV=cross(normal,ncDx);
 float ncDet=dot(ncDx,ncU);
 if(abs(ncDet)>1e-7 && ncMask>0.)
  normal=normalize(abs(ncDet)*normal-sign(ncDet)*(dFdx(ncRelief)*ncU+dFdy(ncRelief)*ncV));
`;

export function paintNorthwestCourt({base,floorY}){
 const hits=[];
 base.traverse(o=>{if(o.isMesh&&o.name===ground)hits.push(o);});
 if(hits.length!==1||Array.isArray(hits[0].material))throw Error('Northwest court expects one native sand donor');
 const o=hits[0],box=new T.Box3().setFromObject(o,true);
 if([box.min.x,box.max.x,box.min.z,box.max.z].some((v,i)=>Math.abs(v-bounds[i])>.02))throw Error('Northwest court donor changed');
 const support=[];
 for(const z of [-35.5,-33.1,-31.6,-30.2,-28.8,-26.4,-24.1,-22.2])for(const x of [-126.8,-124.4,-121.1,-118.7,-115.6,-111.5,-108.4,-105.2,-102.6,-99.5,-98.0,-96.5]){
  const y=floorY(x,z);
  if(y===null||y<0||y>.095)throw Error('Northwest court lost native support '+[x,z,y]);
  support.push(y);
 }
 const prior=o.material,m=prior.clone();
 m.name=prior.name+' · Northwest cart court';
 m.customProgramCacheKey=()=>prior.customProgramCacheKey()+'|northwest-cart-court-v1';
 m.onBeforeCompile=(shader,renderer)=>{
  prior.onBeforeCompile.call(prior,shader,renderer);
  shader.vertexShader='varying vec3 nwCourtWorld;\n'+shader.vertexShader.replace('#include <worldpos_vertex>',
    '#include <worldpos_vertex>\n nwCourtWorld=(modelMatrix*vec4(transformed,1.)).xyz;');
  shader.fragmentShader=common+shader.fragmentShader.replace('#include <alphamap_fragment>',
    patch+'\n#include <alphamap_fragment>').replace('#include <normal_fragment_maps>',
    '#include <normal_fragment_maps>\n'+relief);
 };
 o.material=m;
 return {donor:ground,maskBounds:[-128,-98.30,-36.25,-20.07],supportSamples:support.length,heights:[Math.min(...support),Math.max(...support)],worldSpaceMaterialOnly:true};
}
