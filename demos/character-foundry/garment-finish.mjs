import * as T from 'three';

export function finish(color,kind){
 const metal=kind==='steel'?.64:kind==='pearl'?.24:0;
 const matte=kind==='steel'?.43:kind==='pearl'?.35:kind==='hide'?.79:kind==='fur'?.92:.86;
 const common={color,roughness:matte,metalness:metal,side:T.DoubleSide};
 const m=kind==='fur'?new T.MeshPhysicalMaterial({...common,sheen:.60,sheenRoughness:.79,sheenColor:0x85776d}):new T.MeshStandardMaterial(common);
 m.customProgramCacheKey=()=> 'wardrobe-detail-v2:'+kind;
 m.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 kitRest;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nkitRest=position;');
  shader.fragmentShader=`varying vec3 kitRest;
  float wfHash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
  float wfNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   float a=mix(mix(wfHash(i),wfHash(i+vec3(1,0,0)),f.x),mix(wfHash(i+vec3(0,1,0)),wfHash(i+vec3(1,1,0)),f.x),f.y);
   float b=mix(mix(wfHash(i+vec3(0,0,1)),wfHash(i+vec3(1,0,1)),f.x),mix(wfHash(i+vec3(0,1,1)),wfHash(i+vec3(1,1,1)),f.x),f.y);
   return mix(a,b,f.z);}
  `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=kitRest;
   float draw=wfNoise(p*vec3(18.,14.,23.));
   float grain=wfNoise(p*vec3(71.,62.,53.));
   float anti=1.-smoothstep(.20,1.03,length(fwidth(p))*366.);
   float localGloss=.0,heightMicro=.0;
   ${kind==='steel'?`
    float oxide=smoothstep(.42,.77,.66*draw+.34*grain);
    float hammer=wfNoise(p*vec3(96.,78.,103.));
    float facets=smoothstep(.34,.73,.53*hammer+.47*draw);
    float drawCut=wfNoise(p*vec3(208.,18.,181.));
    float scratch=smoothstep(.62,.85,drawCut)*anti;
    diffuseColor.rgb*=.79+.29*facets+.10*scratch-.17*oxide;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.056,.063,.069),oxide*.16);
    localGloss=.15*oxide-.11*facets;
    heightMicro=.00096*(hammer-.5)+.00027*scratch;
   `:kind==='pearl'?`
    float tide=.5+.5*sin(58.*p.y+21.*p.x+36.*p.z+4.*draw);
    diffuseColor.rgb*=.81+.19*draw+.16*tide;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.47,.64,.65),.16*tide);
    localGloss=-.08*tide+.05*grain;heightMicro=.00059*tide;
   `:kind==='fur'?`
    vec3 fleece=p*vec3(234.,72.,206.);
    float tuft=wfNoise(fleece);
    float fleck=mix(.5,wfNoise(fleece*2.18),anti);
    float under=wfNoise(p*vec3(51.,38.,48.));
    float grainShear=wfNoise(vec3(326.*p.x+17.*p.y,112.*p.y,238.*p.z));
    diffuseColor.rgb*=.70+.19*tuft+.14*under+.10*fleck;
    localGloss=.043*(grainShear-.5);
    heightMicro=.00095*(tuft-.5)+.00029*(fleck-.5);
   `:kind==='hide'?`
    float folds=wfNoise(p*vec3(37.,13.,42.));
    float pores=mix(.5,wfNoise(p*263.),anti);
    diffuseColor.rgb*=.71+.34*folds+.13*grain+.14*pores;
    localGloss=.08*pores-.115*folds;heightMicro=.0010*folds+.00033*pores;
   `:`
    float warp=.5+.5*sin(475.*(p.x+.25*p.y)+5.*draw);
    float weft=.5+.5*sin(503.*(p.y-.38*p.z)+4.*grain);
    float yarn=mix(.5,.57*warp+.43*weft,anti);
    float dye=wfNoise(p*vec3(28.,9.,33.));
    diffuseColor.rgb*=.76+.23*dye+.14*grain+.16*yarn;
    localGloss=.065*yarn-.079*dye;heightMicro=.00058*yarn+.00055*dye;
   `}
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor+localGloss,.25,.98);
  `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec3 wx=dFdx(-vViewPosition),wy=dFdy(-vViewPosition);
   vec3 tx=cross(wy,normal),ty=cross(normal,wx);
   float dh=dot(wx,tx);
   vec3 wave=sign(dh)*(dFdx(heightMicro)*tx+dFdy(heightMicro)*ty)/max(1e-9,abs(dh));
   normal=normalize(normal-wave*min(.42,.16/max(.00002,length(wave))));
  `);
 };
 return m;
}
