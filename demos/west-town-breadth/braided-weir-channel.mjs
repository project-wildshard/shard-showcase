import * as T from 'three';
const functions=`
float bwaH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yxz+19.19);return fract((q.x+q.y)*q.z);}
float bwaN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bwaH(i),bwaH(i+vec2(1.,0.)),f.x),mix(bwaH(i+vec2(0.,1.)),bwaH(i+1.),f.x),f.y);}
`;
const world=`
 vec3 e=-vViewPosition;
 vec3 wr=cameraPosition+vec3(dot(viewMatrix[0].xyz,e),dot(viewMatrix[1].xyz,e),dot(viewMatrix[2].xyz,e));
 float heading=63.8+.105*wr.z+.0052*wr.z*wr.z;
 float gutterY=10.65-.025*wr.z+.0012*wr.z*wr.z;
 float off=wr.x-heading;
`;
const stone=`
 vec3 n=abs(normalize(cross(dFdx(wr),dFdy(wr))));
 vec2 uv=n.y>.55?vec2(wr.z,off):vec2(wr.z*.84+.56*wr.x,wr.y);
 float texel=max(length(dFdx(uv)),length(dFdy(uv)));
 float grit=bwaN(uv*18.)*(1.-smoothstep(.031,.16,texel));
 float coarse=bwaN(uv*vec2(1.04,2.5)),local=bwaN(uv*.27);
 float stain=bwaN(vec2(wr.z*.84,wr.y*.19));
 float waterline=1.-smoothstep(.09,2.15,abs(gutterY-wr.y));
 float wet=waterline*(.38+.48*stain)*(1.-.43*n.y);
 wet+=.61*(1.-smoothstep(.21,1.43,wr.y))*(.36+.40*coarse);
 float salt=smoothstep(.58,.79,bwaN(vec2(wr.z*3.1,wr.y*.57)))*waterline;
 vec3 base=diffuseColor.rgb*mix(vec3(.72,.79,.72),vec3(1.02,.98,.88),.27+.62*local);
 base*=.86+.18*coarse+.15*grit;
 vec3 algae=mix(vec3(.118,.170,.125),vec3(.257,.273,.194),coarse);
 diffuseColor.rgb=mix(base,algae,min(.63,wet));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.539,.552,.482),salt*.18);
 roughnessFactor=mix(.92,.60,min(.9,wet));
`;
const flow=`
 float scale=max(length(dFdx(wr.xz)),length(dFdy(wr.xz)));
 float poolNoise=bwaN(vec2(off*11.7,wr.z*.81+weirTime*.39));
 float wide=bwaN(vec2(off*3.2+poolNoise*.20,wr.z*.193+weirTime*.24));
 float longwave=bwaN(vec2(off*28.+wide*.54,wr.z*1.51+weirTime*.76));
 float ripple=bwaN(vec2(off*21.9,wr.z*9.2+weirTime*1.31))*(1.-smoothstep(.075,.31,scale));
 float foam=smoothstep(.59,.85,(longwave*.47+ripple*.22+poolNoise*.39));
 float bank=smoothstep(.66,.94,abs(off));
 float meander=.044*sin(wr.z*.88+weirTime*.44)+.070*(wide-.5);
 float stream=smoothstep(.94,.977,1.-abs(off+meander));
 vec3 dark=mix(vec3(.054,.129,.125),vec3(.136,.263,.242),wide*.67+poolNoise*.29);
 vec3 bright=vec3(.354,.529,.499);
 diffuseColor.rgb=mix(dark,bright,min(.52,foam*.36+bank*foam*.25+stream*.062));
 roughnessFactor=.48+.24*foam+.07*bank;
 metalnessFactor=mix(metalnessFactor,.04,.92);
`;
function wrap(old,tag,body,time){
 const m=old.clone();m.name='Braided Weir · '+tag;
 m.customProgramCacheKey=()=>old.customProgramCacheKey()+'/braided-weir-v2/'+tag;
 m.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const a='#include <normal_fragment_begin>';
  if(!s.fragmentShader.includes(a))throw Error('Missing original aqueduct PBR stage');
  if(time)s.uniforms.weirTime=time;
  s.fragmentShader=(time?'uniform float weirTime;\n':'')+functions+s.fragmentShader.replace(a,'{'+world+body+'}\n'+a);
 };return m;
}
export function buildBraidedWeirChannel(scene){
 const arch=scene.getObjectByName('East verge · Braided Weir aqueduct');
 const limestone=arch?.getObjectByName('Rebuilt block limestone'),stream=arch?.getObjectByName('Elevated stone channel');
 if(!limestone?.isMesh||!stream?.isMesh)throw Error('Original Braided Weir aqueduct geometry is absent');
 const g=stream.geometry;g.computeBoundingBox();const n=g.attributes.position.count,extent=g.boundingBox.max.z-g.boundingBox.min.z;
 if(n!==1593||Math.abs(extent-86)>.002)throw Error('Original water flume extent changed');
 const clock={value:1.12},t=[[limestone,limestone.geometry,limestone.material,wrap(limestone.material,'wet limestone',stone)], [stream,g,stream.material,wrap(stream.material,'river sheen',flow,clock)]];
 const toggle=on=>{for(const [o,h,a,b] of t){if(o.geometry!==h)throw Error('Original arches or channel changed');o.material=on?b:a;}};
 toggle(true);
 return {toggle,setTime(seconds){if(Number.isFinite(seconds))clock.value=seconds;},receipt:{sceneryOnly:true,originalMeshLayoutUnchanged:true,changedSurfaces:2,waterChannelLength:extent,originalWaterVertices:n,addedMeshes:0}};
}
