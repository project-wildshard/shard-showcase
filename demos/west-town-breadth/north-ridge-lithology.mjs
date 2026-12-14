import * as T from 'three';
const shade=`
float nlh(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float nln(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(nlh(i),nlh(i+vec2(1.,0.)),a.x),mix(nlh(i+vec2(0.,1.)),nlh(i+1.),a.x),a.y);}
`;
const lithology=`
 vec3 wp=nSaw;
 vec2 p=vec2(wp.x+wp.z*.27,wp.y+wp.z*.13);
 float dp=max(length(dFdx(p)),length(dFdy(p))),sl=1.-max(0.,normalize(shoreRockNormal).y);
 float w1=nln(p*vec2(.030,.047));
 float w2=nln(p*vec2(.14,.085)+vec2(7.7,w1*2.3));
 vec2 pa=vec2(p.x*.26+w1*3.3,p.y*.073+w2*.56);
 float groove=nln(pa);
 float fracture=1.-smoothstep(.066,.171,abs(groove-.51));
 float narrow=1.-smoothstep(.025,.088,abs(groove-.51));
 float narrowCore=nln(p*vec2(.465,.135)+7.39);
 float broad=nln(wp.xz*.058);
 float shell=wp.y*.29+wp.x*.046+wp.z*.022+w1*2.05+w2*.32;
 float bedding=abs(fract(shell+.31)-.5),dev=abs(fract(shell*.466+.27)-.5);
 float darkBed=(1.-smoothstep(.050,.145,bedding))*(.62+.38*nln(vec2(p.x*.10,p.y*.56)));
 float seat=(1.-smoothstep(.032,.132,dev))*(.67+.33*w2);
 float rocky=smoothstep(.055,.24,sl)*smoothstep(1.6,7.2,wp.y)*(.63+.37*broad);
 float lichen=smoothstep(.44,.82,nln(wp.xz*.13+w1*2.)*.68+w2*.32)*(1.-.85*rocky);
 float chips=nln(p*vec2(3.3,7.1))*(1.-smoothstep(.052,.61,dp));
 vec3 basalt=mix(vec3(.205,.221,.191),vec3(.370,.381,.337),w1*.49+w2*.36);
 vec3 limestone=mix(vec3(.335,.332,.268),vec3(.525,.502,.411),.33+.39*w2+.14*chips);
 vec3 mineral=mix(limestone,basalt,.24+.37*fracture+.18*darkBed);
 mineral*=.92+.23*chips-.19*narrow*(.56+.44*narrowCore)-.155*seat;
 vec3 grass=mix(vec3(.152,.211,.124),vec3(.345,.355,.225),broad);
 vec3 soil=mix(vec3(.278,.265,.185),grass,.28+.63*lichen);
 soil*=.93+.14*broad-.14*fracture+.17*chips;
 vec3 f=mix(soil,mineral,.20+.77*rocky);
 float n=(1.-smoothstep(-252.,-245.,wp.z))*smoothstep(-349.,-335.,wp.z);
 diffuseColor.rgb=mix(diffuseColor.rgb,f,.87*n);
`;
export function buildNorthRidgeLithology(scene){
 const root=scene.getObjectByName('North course sawtooth ridge and scree');
 const rock=root?.getObjectByName('Northern limestone fold extending only beyond native z=-245');
 if(!rock?.isMesh)throw Error('Northern ridge setup must be present');
 const g=rock.geometry;g.computeBoundingBox();
 if(g.boundingBox.max.z> -244.98)throw Error('The native northern terrain must not be recolored');
 const old=rock.material;if(Array.isArray(old))throw Error('Expected one rock material');
 const mat=old.clone();mat.name='Weathered layered limestone and vegetation';
 mat.customProgramCacheKey=()=>old.customProgramCacheKey()+'/north-ridge-lithology-r1';
 mat.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  if(!s.fragmentShader.includes('vec3 nSaw')||!s.vertexShader.includes('#include <beginnormal_vertex>'))throw Error('Missing signed northern shader interface');
  s.vertexShader='varying vec3 shoreRockNormal;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n shoreRockNormal=objectNormal;');
  s.fragmentShader='varying vec3 shoreRockNormal;\n'+shade+s.fragmentShader.replace('#include <metalnessmap_fragment>','{'+lithology+'}\n#include <metalnessmap_fragment>');
 };
 function toggle(on){if(rock.geometry!==g)throw Error('Original ridge geometry changed');rock.material=on?mat:old;}
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,nativeGroundUntouched:true,existingRidgePreserved:true,oldRidgeTriangles:g.index.count/3,maxZ:g.boundingBox.max.z,addedMeshes:0}};
}
