import * as T from 'three';
// Dress the original precinct slab around the oval without moving its boundary
// or overriding earlier paddock work on the adjacent approach.
const noise=`
float rmH(vec2 v){vec3 p=fract(v.xyx*vec3(.1031,.11369,.13787));p+=dot(p,p.yxz+19.19);return fract((p.x+p.y)*p.z);}
float rmN(vec2 p){vec2 i=floor(p),v=fract(p);v=v*v*(3.-2.*v);return mix(mix(rmH(i),rmH(i+vec2(1.,0.)),v.x),mix(rmH(i+vec2(0.,1.)),rmH(i+1.),v.x),v.y);}
`;
const dress=`
 vec3 e=-vViewPosition;
 vec3 w=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
 vec2 p=w.xz;
 float sc=max(length(dFdx(p)),length(dFdy(p))),f=1.-smoothstep(.019,.131,sc);
 float mask=1.-smoothstep(-157.,-128.,p.y);
 float edgeDist=min(min(p.x+247.,3.-p.x),p.y+245.);
 float edge=1.-smoothstep(0.,21.,edgeDist);
 float oval=length(vec2(p.x-clamp(p.x,-182.,-62.),p.y+186.))-38.;
 float margin=1.-smoothstep(.5,9.5,abs(abs(oval)-6.));
 float weather=rmN(p*vec2(.037,.041)),broad=rmN(p*vec2(.086,.064));
 float bent=rmN(vec2(.39*p.x+.17*p.y,.73*p.y));
 float patchFactor=rmN(p*.33),blade=rmN(p*vec2(21.3,11.2));
 float moisture=.56+(.44*rmN(p*vec2(.14,.26)));
 vec3 cropped=mix(vec3(.211,.253,.116),vec3(.338,.333,.184),.21+.63*weather);
 vec3 longer=mix(vec3(.190,.213,.098),vec3(.299,.300,.161),.25+.50*broad+.18*bent);
 vec3 edgeTint=mix(vec3(.227,.249,.134),vec3(.348,.333,.187),.34+.62*weather);
 float rough=smoothstep(.24,.72,.55*broad+.45*patchFactor);
 vec3 col=mix(cropped,longer,rough*.74);
 col=mix(col,edgeTint,edge*.56);
 col=mix(col,mix(vec3(.23,.221,.135),vec3(.369,.325,.190),patchFactor),margin*(.17+.55*moisture));
 col*=.82+.26*patchFactor+.13*weather+.16*blade*f;
 float straw=smoothstep(.61,.78,blade)*f*smoothstep(.44,.72,bent);
 col=mix(col,vec3(.424,.376,.235),straw*.49);
 diffuseColor.rgb=mix(diffuseColor.rgb,col,mask*.95);
 roughnessFactor=mix(roughnessFactor,.94-.08*margin*moisture,mask);
`;
export function buildNorthernRidingMeadow(base){
 base.updateMatrixWorld(true);
 const m=base.getObjectByName('WIP_precinct_ground');
 if(!m?.isMesh||!/^meadow(?: |$)/.test(m.material.name))throw Error('Signed riding meadow ground source changed');
 const b=new T.Box3().setFromObject(m,true);
 if(b.min.x!==-247||b.max.x!==3||b.min.z!==-245||b.max.z!==-15)throw Error('Original northern precinct rectangle changed');
 const old=m.material,geometry=m.geometry,shade=old.clone();
 shade.customProgramCacheKey=()=>old.customProgramCacheKey()+'/ridden-meadow-v1';
 shade.onBeforeCompile=(s,r)=>{old.onBeforeCompile(s,r);s.fragmentShader=noise+s.fragmentShader.replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>\n{${dress}}`);};
 const toggle=enabled=>{if(m.geometry!==geometry)throw Error('Northern ground geometry changed');m.material=enabled?shade:old;};
 toggle(true);
 return {toggle,receipt:{sceneryOnly:true,originalGeometry:true,wholePrecinctSlab:true,northEdge:-245,southFeather:-128,exactOvalBoundaryRetained:true}};
}
