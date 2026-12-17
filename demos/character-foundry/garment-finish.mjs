import * as T from 'three';

export function finish(color,kind){
 const metal=kind==='steel'?.64:kind==='bronze'?.58:kind==='forged'?.57:kind==='mail'?.46:kind==='pearl'?.24:0;
 const matte=kind==='steel'?.43:kind==='bronze'?.53:kind==='forged'?.51:kind==='mail'?.68:kind==='pearl'?.35:kind==='bone'?.66:kind==='silk'?.59:kind==='hide'?.79:kind==='waxed'?.73:kind==='wool'?.89:kind==='fur'?.92:kind==='velvet'?.91:.86;
 const common={color,roughness:matte,metalness:metal,side:T.DoubleSide};
 const soft=kind==='fur'||kind==='linen'||kind==='wool'||kind==='velvet';
 const m=kind==='silk'?new T.MeshPhysicalMaterial({...common,ior:1.44,specularIntensity:.44,sheen:.25,sheenRoughness:.66,sheenColor:0x967b9f}):kind==='waxed'?new T.MeshPhysicalMaterial({...common,clearcoat:.16,clearcoatRoughness:.62,sheen:.12,sheenRoughness:.84,sheenColor:0xa6aa94}):soft?new T.MeshPhysicalMaterial({...common,sheen:kind==='fur'?.60:kind==='velvet'?.39:kind==='wool'?.42:.31,sheenRoughness:kind==='velvet'?.77:.79,sheenColor:kind==='fur'?0x85776d:kind==='velvet'?0x997589:0xbeb3a0}):new T.MeshStandardMaterial(common);
 m.userData.wardrobeKind=kind;
 setWeaveProgram(m,kind,false);
 return m;
}

const stationaryWeaves=new WeakMap();

// Animated garments update their position buffer on the CPU. Attach the
// original cloth coordinates to the same vertices so their dye and twill
// move with the garment instead of moving through it as the wearer walks.
export function anchorWeave(mesh,positions){
 const material=mesh.material,kind=material?.userData?.wardrobeKind;
 if(!kind||mesh.geometry.hasAttribute('wardrobeRest'))return;
 if(!stationaryWeaves.has(material)){
  const clone=material.clone();
  setWeaveProgram(clone,kind,true);
  stationaryWeaves.set(material,clone);
 }
 mesh.material=stationaryWeaves.get(material);
 mesh.geometry.setAttribute('wardrobeRest',new T.BufferAttribute(positions,3));
}

function setWeaveProgram(m,kind,deforming){
 m.customProgramCacheKey=()=> 'wardrobe-detail-v13:'+kind+(deforming?':anchored':':static');
 m.onBeforeCompile=shader=>{
  shader.vertexShader=(deforming?'attribute vec3 wardrobeRest;\n':'')+'varying vec3 kitRest;\n'+
    shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nkitRest='+(deforming?'wardrobeRest':'position')+';');
  shader.fragmentShader=`varying vec3 kitRest;
  float wfHash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
  float wfNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   float a=mix(mix(wfHash(i),wfHash(i+vec3(1,0,0)),f.x),mix(wfHash(i+vec3(0,1,0)),wfHash(i+vec3(1,1,0)),f.x),f.y);
   float b=mix(mix(wfHash(i+vec3(0,0,1)),wfHash(i+vec3(1,0,1)),f.x),mix(wfHash(i+vec3(0,1,1)),wfHash(i+vec3(1,1,1)),f.x),f.y);
   return mix(a,b,f.z);}
  ${kind==='linen'||kind==='waxed'?`
  float linenTwill(vec2 cloth,vec2 distortion){
   vec2 t=cloth*vec2(534.,649.)+distortion;
   vec2 footprint=fwidth(t), wave=.5+.5*cos(t*6.283185);
   vec2 threadSharp=1.-smoothstep(vec2(.27),vec2(.91),footprint);
   vec2 rib=mix(vec2(.5),wave*wave,threadSharp);
   float over=mix(.5,step(.85,mod(floor(t.x)-floor(t.y),3.)),1.-smoothstep(.22,.82,max(footprint.x,footprint.y)));
   return mix(rib.y,rib.x,over);
  }`:''}
  ${kind==='mail'?`
  float linkPattern(vec2 p){
   vec2 s=p*vec2(215.,237.);
   float t=mod(floor(s.y),2.);
   vec2 q=fract(s-vec2(.46*t,0.))-.5;
   vec2 a=vec2(q.x+mix(-.32,.32,t)*q.y,q.y);
   float r=length(a*vec2(1.,1.17));
   float footprint=max(fwidth(s.x),fwidth(s.y));
   float ring=1.-smoothstep(.052,.094+clamp(footprint,.012,.30),abs(r-.359));
   return mix(.37,ring,1.-smoothstep(.27,.86,footprint));
  }
`:''}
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
   `:kind==='forged'?`
    float forgedBend=.37*wfNoise(p*vec3(82.,21.,63.))+.63*wfNoise(p*vec3(16.,10.,17.));
    float brushed=wfNoise(vec3(p.x*191.+p.y*67.,p.y*19.,p.z*91.));
    float oxidation=smoothstep(.38,.76,.60*draw+.40*grain);
    float stria=smoothstep(.63,.85,brushed)*anti;
    diffuseColor.rgb*=.87+.160*forgedBend+.040*stria-.077*oxidation;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.048,.061,.061),oxidation*.092);
    localGloss=.128*oxidation-.064*forgedBend;
    heightMicro=.00025*(forgedBend-.5)+.00010*stria;
   `:kind==='bronze'?`
    float worked=wfNoise(p*vec3(81.,37.,75.));
    float tarnish=smoothstep(.43,.78,.58*draw+.42*worked);
    float polish=smoothstep(.41,.85,.67*grain+.33*worked);
    diffuseColor.rgb*=.82+.19*polish-.12*tarnish;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.061,.118,.089),tarnish*.31);
    localGloss=.151*tarnish-.070*polish;
    heightMicro=.00022*(worked-.5)+.00010*(grain-.5);
   `:kind==='mail'?`
    vec3 proj=normalize(cross(dFdx(p),dFdy(p))+vec3(.0000001));
    vec3 axis=pow(abs(proj),vec3(6.));axis/=max(.001,dot(axis,vec3(1.)));
    float rows=dot(axis,vec3(linkPattern(p.zy),linkPattern(p.xz),linkPattern(p.xy)));
    diffuseColor.rgb*=.70+.24*rows+.073*draw;
    localGloss=.078*(.5-rows);heightMicro=.00025*rows;
   `:kind==='bone'?`
    // Matted mineral grain and faint longitudinal tool marks.
    float chalk=wfNoise(p*vec3(49.,24.,59.));
    float striation=mix(.5,wfNoise(p*vec3(187.,24.,171.)),anti);
    float deposit=smoothstep(.45,.82,.55*draw+.45*chalk);
    diffuseColor.rgb*=.88+.19*chalk+.044*striation-.065*deposit;
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.04,.93,.82),deposit*.23);
    localGloss=.074*(deposit-.35)+.028*(striation-.5);
    heightMicro=.00014*(chalk-.5)+.00010*(striation-.5);
   `:kind==='pearl'?`
    float tide=.5+.5*sin(58.*p.y+21.*p.x+36.*p.z+4.*draw);
    diffuseColor.rgb*=.81+.19*draw+.16*tide;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.47,.64,.65),.16*tide);
    localGloss=-.08*tide+.05*grain;heightMicro=.00059*tide;
   `:kind==='wool'?`
    // Dense woolen fibers give a soft surface without the clumpy
    // scales of waxed canvas or the orderly crosshatch of flax.
    float heather=wfNoise(p*vec3(37.,23.,44.));
    float nap=mix(.51,wfNoise(p*vec3(203.,88.,196.)),anti);
    float furrow=wfNoise(p*vec3(121.,25.,117.));
    diffuseColor.rgb*=.86+.141*heather+.092*nap+.063*furrow;
    localGloss=.065*(.52-heather)+.040*(nap-.5);
    heightMicro=.00018*(nap-.5)+.00023*(furrow-.5);
   `:kind==='fur'?`
    vec3 fleece=p*vec3(234.,72.,206.);
    float tuft=wfNoise(fleece);
    float fleck=mix(.5,wfNoise(fleece*2.18),anti);
    float under=wfNoise(p*vec3(51.,38.,48.));
    float grainShear=wfNoise(vec3(326.*p.x+17.*p.y,112.*p.y,238.*p.z));
    diffuseColor.rgb*=.70+.19*tuft+.14*under+.10*fleck;
    localGloss=.043*(grainShear-.5);
    heightMicro=.00095*(tuft-.5)+.00029*(fleck-.5);
   `:kind==='silk'?`
    // Sparse slubs and large tonal changes follow the vertical yarn.
    // Fine filaments are filtered away before they can crawl at distance.
    float satinWarp=wfNoise(p*vec3(94.,18.,91.));
    float silkDye=wfNoise(p*vec3(19.,7.,20.));
    float filament=mix(.5,wfNoise(p*vec3(410.,65.,340.)),anti);
    diffuseColor.rgb*=.87+.18*silkDye+.075*satinWarp+.045*filament;
    // Inset and trim meshes have no common tangent basis. Modulate
    // roughness in rest-space along the yarn rather than feeding an
    // undefined tangent to the anisotropic lighting path.
    localGloss=.121*(.52-satinWarp)+.039*(filament-.5);
    heightMicro=.00017*(satinWarp-.5)+.000073*(filament-.5);
   `:kind==='velvet'?`
    float slub=wfNoise(p*vec3(117.,26.,127.));
    float nap=mix(.5,wfNoise(p*vec3(290.,102.,295.)),anti);
    float rubbed=wfNoise(p*vec3(21.,13.,20.));
    float pile=smoothstep(.29,.72,.56*rubbed+.44*slub);
    diffuseColor.rgb*=.823+.157*pile+.055*nap;
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.17,.96,1.06),pile*.18);
    localGloss=.052*(.70-pile);
    heightMicro=.00014*(slub-.5)+.00010*(nap-.5);
   `:kind==='waxed'?`
    // Mottled wax stays in the low channels of the cloth. Fine threads
    // fade independently in projection, and broken-in areas show matte
    // fibers rather than a glossy uniform coating.
    vec3 waxN=normalize(cross(dFdx(p),dFdy(p))+vec3(.0000001));
    vec3 axis=pow(abs(waxN),vec3(6.));axis/=max(.001,dot(axis,vec3(1.)));
    vec2 offset=vec2(.25*grain,.17*draw);
    float thread=dot(axis,vec3(linenTwill(p.zy,offset),linenTwill(p.xz,offset),linenTwill(p.xy,offset)));
    float rubbing=.65*wfNoise(p*vec3(18.,5.,21.))+.35*wfNoise(p*vec3(38.,25.,44.));
    float coating=smoothstep(.26,.75,rubbing);
    float brokenFiber=wfNoise(p*vec3(63.,31.,69.));
    diffuseColor.rgb*=.83+.159*coating+.089*brokenFiber+.075*thread;
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.10,1.02,.88),coating*.29);
    localGloss=.14*(.56-coating)+.025*(thread-.5);
    heightMicro=.00022*(thread-.5)+.00023*(brokenFiber-.5)+.00041*(coating-.5);
   `:kind==='linen'?`
    // Project the twill separately on each plane before weighting the
    // samples. Blending the coordinates would flatten and shear yarn
    // around a curved elbow or below a turning collar.
    vec3 rp=normalize(cross(dFdx(p),dFdy(p))+vec3(.0000001));
    vec3 weights=pow(abs(rp),vec3(6.));
    weights/=max(.001,dot(weights,vec3(1.)));
    vec2 distortion=vec2(.32*grain,.28*draw);
    float yarn=dot(weights,vec3(
      linenTwill(p.zy,distortion),linenTwill(p.xz,distortion),linenTwill(p.xy,distortion)));
    float flax=wfNoise(p*vec3(51.,31.,60.)),dye=wfNoise(p*vec3(6.,15.,9.));
    float broad=wfNoise(p*vec3(34.,9.,39.));
    diffuseColor.rgb*=.78+.27*dye+.16*flax+.16*yarn;
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.12,1.02,.86),broad*.30);
    localGloss=.073*(yarn-.5)+.081*(.5-flax);
    heightMicro=.00021*yarn+.00020*flax+.00047*broad;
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
}
