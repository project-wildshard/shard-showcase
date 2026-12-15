import {NACRE,NACRE_BAR,nacreIslets} from './nacre-sound-field.mjs';
const f=n=>n.toFixed(9),C=f(Math.cos(NACRE.yaw)),S=f(Math.sin(NACRE.yaw));
const local=`
 vec2 delta=p.xz-vec2(${f(NACRE.x)},${f(NACRE.z)});
 vec2 q=vec2(dot(delta,vec2(${C},-${S})),dot(delta,vec2(${S},${C})));
 float zone=(1.-smoothstep(4300.,5380.,abs(q.x)))*(1.-smoothstep(2400.,3480.,abs(q.y)));
 float bend=285.*cos((q.x-450.)*.00086)-185.*sin(q.x*.00142+.68)+84.*sin(q.x*.00213-.42);
 float r=q.y-bend;`
 .replaceAll('--','+');
export const nacreWaterColours=`{
 vec3 nacreWorld=vec3(p.x,0.,p.y);
 ${local.replace("p.xz","nacreWorld.xz")}
 if(zone>.001){
  float depth=-r*.033;
  ${nacreIslets.map(v=>`{
   vec2 xy=q-vec2(${f(v.s)},${f(v.v)});
   vec2 loc=vec2(dot(xy,vec2(${f(v.c)},${f(-v.m)})),dot(xy,vec2(${f(v.m)},${f(v.c)})))/vec2(${f(v.a)},${f(v.b)});
   float direction=atan(loc.y,loc.x);
   float rr=length(loc)/(1.+.112*cos(direction*3.+${f(v.roll)})+.069*sin(direction*5.));
   depth=min(depth,18.*(rr-1.02));
  }`).join('')}
  float t=(q.y-${f(NACRE_BAR.mainland)})/(${f(NACRE_BAR.islet-NACRE_BAR.mainland)});
  if(t>.03&&t<1.048){
   float barS=${f(NACRE_BAR.s)}+63.*sin(3.141592654*t)-38.*sin(6.283185307*t);
   float off=q.x-barS,line=1.-smoothstep(7.,66.,abs(off));
   float trough=smoothstep(.503,.558,t)*(1.-smoothstep(.652,.708,t));
   float bank=9.21+4.33*(1.-smoothstep(.03,.185,t))+30.*smoothstep(.798,.971,t)-6.51*trough+.83*cos(t*26.)-.0071*off*off;
   depth=mix(depth,7.-bank,line*.94);
  }
  float surfLine=1.-smoothstep(.01,4.3,max(0.,depth));
  float shelf=exp(-max(0.,depth)/10.3);
  vec3 sea=mix(vec3(.009,.079,.115),vec3(.052,.314,.260),shelf*.87);
  float lane=q.x*.044+q.y*.025+1.7*sin(q.x*.00531)-clock*1.28;
  float curl=sin(lane+.65*sin(q.y*.092+sin(lane*.62)))*(.53+.47*sin(q.y*.124-q.x*.034));
  float white=smoothstep(.34,.82,curl)*shelf;
  // Wave crests approach shore along the local depth contours. The foam
  // breaks in alternating stretches and trails behind a narrower white lip.
  float featureDepth=max(0.,depth);
  float phase=.96*featureDepth+clock*1.19+.65*sin(q.x*.0069+.69)+.23*sin(q.x*.038+featureDepth*.73);
  float foamWave=.5+.5*sin(phase);
  float compression=1.-smoothstep(10.8,23.5,featureDepth);
  float thread=.5+.5*sin(q.x*.31+1.43*sin(q.x*.117-featureDepth*.49)+featureDepth*.77);
  float breakPoint=.64+.36*sin(q.x*.067+1.29*cos(q.y*.048));
  float fracture=smoothstep(.21,.67,thread*.5+breakPoint*.50);
  float fade=1.-smoothstep(.31,1.76,fwidth(phase));
  float lip=smoothstep(.86,.992,foamWave)*(1.-smoothstep(4.5,20.5,featureDepth))*fracture*fade;
  float apron=smoothstep(.64,.95,foamWave)*(1.-smoothstep(2.5,11.3,featureDepth))*(.32+.68*thread)*fade;
  float underflow=smoothstep(.18,.77,foamWave)*.18*compression*(.48+.52*breakPoint);
  sea*=1.-underflow;
  sea+=vec3(.47,.61,.58)*white*.12+vec3(.39,.58,.55)*surfLine*.19+vec3(.51,.64,.58)*sun*.55;
  sea=mix(sea,vec3(.641,.771,.731),clamp(lip*.57+apron*.24,0.,.81));

  // Near-water reflected ribbons remain visible between the deep-water tint and
  // the sky at grazing angles. Derivative filtering prevents horizon moiré.
  float broad=q.x*.067+q.y*.107-clock*1.7+.78*sin(q.x*.012-q.y*.026+clock*.38);
  float chop=q.x*.211-q.y*.172+clock*2.39+.54*sin(broad*.81);
  float broadAA=1.-smoothstep(.31,2.31,fwidth(broad));
  float chopAA=1.-smoothstep(.26,2.13,fwidth(chop));
  float ramps=cos(broad)*broadAA;
  float textureW=sin(chop)*chopAA;
  float passingGlints=smoothstep(.66,.97,ramps)*(.54+.46*textureW);
  float vistaFade=1.-smoothstep(235.,1050.,distance(cameraPosition,surf));
  sea*=1.+(.22*ramps+.12*textureW)*vistaFade;
  vec3 lightStrip=mix(vec3(.175,.322,.325),vec3(.382,.530,.538),sun);
  sea=mix(sea,lightStrip,passingGlints*(.10+.20*f)*vistaFade*(.66+.34*shelf));
  float reflection=clamp(f*(.61-.20*ramps*vistaFade),0.,1.);
  rgb=mix(rgb,mix(sea,vec3(.24,.42,.46),reflection),zone);
 }
}`;
export function coatNacreRock(material){
 const previous=material.onBeforeCompile.bind(material),cache=material.customProgramCacheKey.bind(material);
 material.onBeforeCompile=sh=>{
  previous(sh);const key='#include <normal_fragment_maps>';
  sh.fragmentShader=sh.fragmentShader.replace(key,key+`
   {
    vec3 p=pFrontier;
    ${local}
    if(zone>.001){
     vec3 dx=dFdx(frontierDerivativePosition()),dy=dFdy(frontierDerivativePosition());
     vec3 face=normalize(cross(dx,dy)+vec3(0.,1e-12,0.));
     float steep=1.-smoothstep(.32,.89,abs(face.y)),pix=max(length(dx),length(dy));
     float growth=fBm(q*.0124+31.),washing=fBm(q*vec2(.081,.039)-58.);
     float grit=mix(lsN(q*.63+27.),.5,smoothstep(.12,1.8,pix));
     float lime=.5+.5*sin(.28*p.y+.041*q.x+.038*q.y+4.8*growth);
     float scour=fBm(vec2(.044*q.x+.022*q.y,.009*p.y-.011*q.y)+17.);
     float chips=smoothstep(.58,.86,fBm(q*.095-11.)*.65+grit*.35);
     float grainMix=mix(lsN(q*1.92-7.),.51,smoothstep(.083,.48,pix));
     vec3 calcite=mix(vec3(.244,.255,.232),vec3(.634,.595,.477),washing*.44+.38*lime+.18*scour);
     calcite*=.78+.38*scour+.13*grainMix;
     vec3 sand=mix(vec3(.39,.323,.198),vec3(.648,.585,.400),grit*.27+growth*.45+washing*.28);
     sand*=.84+.21*grit+.20*washing+.13*grainMix-.19*chips;
     vec3 coastal=mix(vec3(.086,.14,.060),vec3(.252,.33,.116),growth*.75+.25*grit);
     float turf=smoothstep(34.,53.,p.y)*(1.-smoothstep(137.,210.,p.y));
     float tide=min(smoothstep(7.0,9.16,p.y)+.10,1.);
     vec3 colour=mix(sand,coastal,turf*(1.-steep*.91));
     colour=mix(colour,calcite,max(steep*.91,(1.-turf)*smoothstep(65.,120.,p.y)*.51));
     float chalkPath=abs(q.y-(bend+158.+25.*sin(q.x*.00189+.42)));
     colour=mix(colour,sand*.88,(1.-smoothstep(2.4,8.2,chalkPath))*.92);
     float bt=(q.y-${f(NACRE_BAR.mainland)})/(${f(NACRE_BAR.islet-NACRE_BAR.mainland)});
     float barOff=abs(q.x-(${f(NACRE_BAR.s)}+63.*sin(3.141592654*bt)-38.*sin(6.283185307*bt)));
     float skerry=(1.-smoothstep(6.,16.,barOff))*smoothstep(-.025,.035,bt)*(1.-smoothstep(.94,1.03,bt));
     colour=mix(colour,mix(sand,calcite,.18+.19*grit),skerry*.84);
     diffuseColor.rgb=mix(diffuseColor.rgb,colour*tide*(.90+.19*grit),zone*.98);
     roughnessFactor=mix(roughnessFactor,.91-.25*(1.-tide),zone);
    }
   }
  `);
 };
 material.customProgramCacheKey=()=>cache()+':nacre-salt-carved-cliffs-and-shingle';
}
