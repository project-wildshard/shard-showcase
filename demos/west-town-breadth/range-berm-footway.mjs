import {restoreRangeShrubs} from './range-shrub-forms.mjs';

// Rounded outwards from the actual planted canopy bounds. The donor
// triangles are cut by site, not by material or by slab polygon.
const bermBeds=[
 [-87.0295,152.0880,1.0876,1.0564,.85],[-78.1134,152.0452,1.2484,1.1277,1.05],
 [-71.9426,152.9990,1.1682,.9720,1.10],[-54.9869,151.9515,1.4867,1.2022,1.20],
 [-43.0395,154.0249,1.2748,1.0939,1.27],[-38.0343,153.0210,1.1264,.9447,1.15],
 [-25.9891,152.0740,1.1558,1.1574,1.16],[-17.0592,153.9992,1.0179,.9861,1.06],
];
const re=/range.*land.*green.*footprint.*pedestrian.*square/i;
const key=m=>String(m.name).split(' · ')[0];
function rippledFinish(original,role){
 const m=original.clone();
 m.customProgramCacheKey=()=>original.customProgramCacheKey()+'/range-berm-walk/v1/'+role;
 m.onBeforeCompile=(s,r)=>{
  original.onBeforeCompile(s,r);
  s.vertexShader='varying vec3 bandAt;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n bandAt=(modelMatrix*vec4(transformed,1.0)).xyz;');
  s.fragmentShader=`varying vec3 bandAt;
   float bwH(vec2 p){p=fract(p*vec2(.1031,.11369));p+=dot(p,p.yx+31.47);return fract((p.x+p.y)*p.y);}
   float bwN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(bwH(i),bwH(i+vec2(1.,0.)),f.x),mix(bwH(i+vec2(0.,1.)),bwH(i+1.),f.x),f.y);}
  `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   {
    vec2 p=bandAt.xz;
    float region=smoothstep(143.4,145.0,p.y)*(1.-smoothstep(150.5,152.0,p.y));
    float tone=bwN(p*vec2(.63,1.9)),chips=bwN(p*vec2(17.2,13.7));
    float lod=max(length(dFdx(p)),length(dFdy(p))),dist=1.-smoothstep(.020,.091,lod);
    float wear=(1.-smoothstep(1.03,2.56,abs(p.y-147.05+tone*.42)));
    vec3 soil=mix(vec3(.262,.207,.135),vec3(.402,.337,.231),.27+.37*wear+.26*tone);
    soil=mix(soil,vec3(.430,.394,.314),smoothstep(.70,.93,chips)*dist*.72);
    vec3 curb=mix(vec3(.309,.273,.205),vec3(.441,.398,.310),.23+.56*tone+.21*chips*dist);
    vec3 result=${role===0?'soil':'curb'};
    float grain=(bwN(p*37.3)-.5)*(1.-smoothstep(.009,.026,lod));
    diffuseColor.rgb=mix(diffuseColor.rgb,result*(.91+.15*tone+.19*grain),region);
   }
  `);
 };
 return m;
}
export function finishRangeBermFootway(args){
 const {base,floorY}=args;
 const donor=[];
 base.traverse(o=>{if(o.isMesh&&re.test(o.parent?.name??'')&&/^RANGE LAND (sand|pathstone|light)$/.test(key(o.material)))donor.push(o);});
 if(donor.length!==3)throw Error('Three native Range walk and kerb surfaces required');
 const route=[];
 for(let x=-83;x<=-23;x+=3)for(const z of [145.45,146.15,147.65,148.75]){
  const y=floorY(x,z);
  if(y===null||y<-.02||y>.10)throw Error('Native south walk support changed: '+[x,z,y]);
  route.push([x,z,y]);
 }
 const shrubs=restoreRangeShrubs(args,bermBeds);
 for(const o of donor)o.material=rippledFinish(o.material,key(o.material)==='RANGE LAND sand'?0:1);
 return {originalWalkChecks:route.length,protectedWalk:[145.45,148.75],shrubs,
  sourceFloorChanged:false,sourceCollisionChanged:false,visualOnly:true};
}
