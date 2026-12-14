export function buildStablePaddockGroundcloth(scene,base){
 const ground=base.getObjectByName('WIP_precinct_ground'),road=base.getObjectByName('Stable_to_paddock_approach');
 if(!ground?.isMesh||!road?.isMesh||!ground.material?.isMeshStandardMaterial)throw Error('Original paddock and approach are required');
 const native=ground.geometry,track=road.geometry,source=ground.material,mat=source.clone(),on={value:1};
 mat.customProgramCacheKey=()=>source.customProgramCacheKey()+'|paddock-groundcloth-final-03';
 mat.onBeforeCompile=function(shader,r){
  source.onBeforeCompile.call(source,shader,r);
  shader.uniforms.usePastoralGroundcloth=on;
  shader.vertexShader='varying vec3 pastoralRead;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n pastoralRead=(modelMatrix*vec4(position,1.)).xyz;');
  shader.fragmentShader=`varying vec3 pastoralRead;uniform float usePastoralGroundcloth;
   float pastoralHash(vec2 p){vec3 s=fract(p.xyx*vec3(.1031,.1213,.1073));s+=dot(s,s.yzx+19.15);return fract((s.x+s.y)*s.z);}
   float pastoralNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(pastoralHash(i),pastoralHash(i+vec2(1.,0.)),f.x),mix(pastoralHash(i+vec2(0.,1.)),pastoralHash(i+1.),f.x),f.y);
   }
   float pastoralApproach(vec2 p,vec2 a,vec2 b,float width){
    vec2 j=b-a;float t=clamp(dot(p-a,j)/dot(j,j),0.,1.);
    return 1.-smoothstep(width*.31,width,length(p-a-j*t));
   }
  `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   if(usePastoralGroundcloth>.0){
    vec2 p=pastoralRead.xz;
    float main=mix(-36.,-38.,smoothstep(71.,82.,-p.y));
    float rag=4.95*(pastoralNoise(vec2(p.x*.166,7.13))-.50);
    float fan=4.4*(pastoralNoise(vec2(p.y*.133,16.11))-.50);
    float approach=-p.y+rag+1.15*sin(p.x*.56);
    float paint=smoothstep(-67.,-59.,p.x+fan)*(1.-smoothstep(-19.,-10.,p.x-fan))*
      smoothstep(58.58,67.4,approach)*(1.-smoothstep(96.,115.,approach))*smoothstep(6.77,9.1,abs(p.x-main));
    if(paint>.001){
     float tufts=pastoralNoise(p*vec2(.48,.61)),bank=pastoralNoise(p*vec2(.092,.133)+vec2(15.6,9.1));
     float grit=pastoralNoise(p*vec2(4.9,5.8)),grain=pastoralNoise(p*41.8);
     float band=.5+.5*sin(p.y*.82+p.x*.22+2.1*bank);
     float pasture=smoothstep(.14,.86,.37*bank+.42*tufts+.23*band);
     vec3 soil=mix(vec3(.112,.139,.079),vec3(.217,.239,.139),pasture);
     float work=max(pastoralApproach(p,vec2(-43.7,-69.8),vec2(-48.2,-70.2),1.88),
                      pastoralApproach(p,vec2(-30.5,-72.5),vec2(-25.2,-74.0),1.76));
     float wet=pastoralApproach(p,vec2(-50.2,-63.2),vec2(-53.2,-88.5),2.7)*
        (.30+.67*bank)*(1.-smoothstep(.61,.93,tufts));
     float cut=smoothstep(.19,.74,.74*work+.26*grit);
     soil=mix(soil,vec3(.262,.231,.168)*(.89+.26*grit),cut*.88);
     soil*=1.-wet*.34;
     soil*=.86+.23*grit+.077*grain*(1.-smoothstep(.019,.082,length(fwidth(p))));
     diffuseColor.rgb=mix(diffuseColor.rgb,soil,paint*.97);
    }
   }
  `);
 };
 ground.material=mat;
 const toggle=enabled=>{
  if(ground.geometry!==native||road.geometry!==track||ground.material!==mat)throw Error('Original field or road altered');
  on.value=enabled?1:0;
 };
 return {toggle,receipt:{sceneryOnly:true,nativeStableTrackAndFieldGeometryUnchanged:true,originalMeshControlsFooting:true,
  decoratedWorkingApproaches:2,paddockSpanMeters:53,addedDrawCalls:0,addedColliders:0}};
}
