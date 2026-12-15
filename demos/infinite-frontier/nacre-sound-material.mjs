import {STAVEHAVEN,STAVE_COVE,STAVE_TRACE} from './nacre-stavehaven-field.mjs';
import {NACRE,NACRE_BAR,nacreIslets} from './nacre-sound-field.mjs';
import {NACRE_HARP,NACRE_HARP_LEGS,NACRE_HARP_STACKS} from './nacre-outer-harp-field.mjs';
const f=n=>n.toFixed(9),C=f(Math.cos(NACRE.yaw)),S=f(Math.sin(NACRE.yaw));
const local=`
 vec2 delta=p.xz-vec2(${f(NACRE.x)},${f(NACRE.z)});
 vec2 q=vec2(dot(delta,vec2(${C},-${S})),dot(delta,vec2(${S},${C})));
 float zone=(1.-smoothstep(4300.,5380.,abs(q.x)))*(1.-smoothstep(2400.,3480.,abs(q.y)));
 float bend=285.*cos((q.x-450.)*.00086)-185.*sin(q.x*.00142+.68)+84.*sin(q.x*.00213-.42);
 float r=q.y-bend;`
 .replaceAll('--','+');
const islandOrigin=`vec2(${f(STAVEHAVEN.s)},${f(STAVEHAVEN.v)})`;
const islandRound=`
 vec2 eb=(q-${islandOrigin})/vec2(${f(STAVEHAVEN.a)},${f(STAVEHAVEN.b)});
 float theta=atan(eb.y,eb.x);
 float era=length(vec2(eb.x+.165*eb.y,eb.y))/(1.+.112*sin(theta*3.+.8)+.076*cos(theta*5.-1.3));
`;
const stoveTrail=STAVE_TRACE.slice(1).map((b,i)=>{
 const a=STAVE_TRACE[i],ds=b.s-a.s,dv=b.v-a.v;
 return `{vec2 wa=q-vec2(${f(a.s)},${f(a.v)}),d=vec2(${f(ds)},${f(dv)});
  vec2 gap=wa-d*clamp(dot(wa,d)/${f(ds*ds+dv*dv)},0.,1.);
  d2=min(d2,dot(gap,gap));}`;
}).join('');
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
   depth=min(depth,max(0.,24.*smoothstep(.975,1.48,rr)-.6)+max(0.,rr-1.48)*32.);
  }`).join('')}
  float t=(q.y-${f(NACRE_BAR.mainland)})/(${f(NACRE_BAR.islet-NACRE_BAR.mainland)});
  if(t>.03&&t<1.048){
   float barS=${f(NACRE_BAR.s)}+63.*sin(3.141592654*t)-38.*sin(6.283185307*t);
   float off=q.x-barS,line=1.-smoothstep(7.,66.,abs(off));
   float trough=smoothstep(.503,.558,t)*(1.-smoothstep(.652,.708,t));
   float bank=9.21+4.33*(1.-smoothstep(.03,.185,t))+30.*smoothstep(.798,.971,t)-6.51*trough+.83*cos(t*26.)-.0071*off*off;
   depth=mix(depth,7.-bank,line*.94);
  }
  if(abs(q.x-(${f(NACRE_HARP.s)}))<245.&&abs(q.y-(${f(NACRE_HARP.v)}))<144.){
   ${[...NACRE_HARP_LEGS,...NACRE_HARP_STACKS].map(a=>`{
    vec2 footvec=(q-vec2(${f(NACRE_HARP.s+a.s)},${f(NACRE_HARP.v+a.v)}))*vec2(1.,1.18)/${f(a.r)};
    float foot=length(footvec);
    if(foot<1.18)depth=min(depth,-4.1+36.*smoothstep(.48,1.18,foot));
   }`).join('')}
  }
  if(length((q-${islandOrigin})/vec2(470.,345.))<1.18){
   ${islandRound}
   float bay=length((q-vec2(${f(STAVE_COVE.s)},${f(STAVE_COVE.v)}))/vec2(88.,105.));
   float endbed=max(0.,25.*smoothstep(.96,1.35,era)-.4)+max(0.,era-1.35)*43.;
   endbed=mix(endbed,max(endbed,12.5),1.-smoothstep(.55,1.13,bay));
   depth=min(depth,endbed);
  }
  float featureDepth=max(0.,depth);
  float surfaceAA=max(length(dFdx(q)),length(dFdy(q)));
  float shelf=exp(-featureDepth/11.8);
  vec3 sea=mix(vec3(.009,.076,.108),vec3(.029,.234,.198),shelf*.82);
  vec2 p0=q*vec2(.078,.131)+vec2(clock*.08,clock*-.108);
  // Tile-free turbulent cells break the surf across the entire vista, not just at whitecaps.
  vec2 cell=floor(p0),g=fract(p0);g=g*g*(3.-2.*g);
  vec4 ir=fract(sin(dot(cell,vec2(127.1,311.7))+vec4(0.,127.1,311.7,438.8))*43758.5453);
  float drift=mix(mix(ir.x,ir.y,g.x),mix(ir.z,ir.w,g.x),g.y);
  float puffs=.5+.5*sin(q.x*.179-q.y*.287+6.1*drift-clock*.61);
  float waterTangle=clamp(drift*.75+puffs*.25,0.,1.);
  float crisp=1.-smoothstep(.46,3.16,surfaceAA);
  // Tight, short, broken lines; nothing is painted as a bright full-width stripe offshore.
  float reach=1.-smoothstep(2.7,12.6,featureDepth);
  float run=.76*featureDepth+clock*1.79+2.45*drift+.34*sin(q.x*.085+q.y*.119);
  float pulse=.5+.5*sin(run);
  float fringe=smoothstep(.51,.91,waterTangle);
  float foam=smoothstep(.82,.997,pulse)*fringe*reach*(.39+.61*crisp);
  float lacy=smoothstep(.39,.72,waterTangle)*smoothstep(.72,.98,pulse)*(1.-smoothstep(.4,3.8,featureDepth));
  float seam=(1.-smoothstep(.38,1.61,featureDepth))*(.08+.14*waterTangle);
  float swell=q.x*.063+q.y*.095+clock*-.74+1.35*drift;
  float rip=cos(swell)*(1.-smoothstep(.35,2.05,fwidth(swell)));
  float blueW=.5+.5*sin(q.x*.019+q.y*.014+clock*.21+drift);
  sea*=.95+.13*blueW+.075*rip;
  sea+=vec3(.37,.46,.43)*sun*.42;
  sea=mix(sea,vec3(.518,.610,.555),clamp(foam*.42+lacy*.23+seam,0.,.52));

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
  sea*=1.+(.105*ramps+.062*textureW)*vistaFade;
  vec3 lightStrip=mix(vec3(.175,.322,.325),vec3(.382,.530,.538),sun);
  sea=mix(sea,lightStrip,passingGlints*(.06+.13*f)*vistaFade*(.66+.34*shelf));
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
     if(length((q-${islandOrigin})/vec2(460.,335.))<1.14){
      ${islandRound}
      float stave=1.-smoothstep(.98,1.24,era);
      float faults=fBm(q*.049+vec2(18.,67.)),dust=fBm(q*.165-31.);
      float strata=.5+.5*sin((p.y+.16*(q.x-(-1768.))-.19*(q.y-(-1758.)))*.29+4.9*faults);
      float cap=smoothstep(.39,.73,faults)*(.44+.56*(1.-steep));
      vec3 warm=mix(vec3(.150,.114,.101),vec3(.553,.365,.188),.43*strata+.40*faults+.17*dust);
      vec3 thin=mix(vec3(.091,.117,.071),vec3(.288,.315,.173),.56*growth+.44*dust);
      float ledge=stave*(.18+.82*max(steep,smoothstep(.65,.89,strata)));
      vec3 island=mix(thin,warm,clamp(ledge+.12*(1.-cap),0.,1.));
      island=mix(island,vec3(.61,.49,.37),smoothstep(.83,.98,strata)*steep*.29);
      if(p.y>9.&&p.y<121.){
       float d2=1600.;
       ${stoveTrail}
       float gritRoad=(1.-smoothstep(8.,21.5,d2))*(.85+.15*grit);
       island=mix(island,mix(vec3(.256,.185,.123),vec3(.481,.392,.279),.58*grit+.42*dust),gritRoad);
      }
      colour=mix(colour,island,stave);
     }
     diffuseColor.rgb=mix(diffuseColor.rgb,colour*tide*(.90+.19*grit),zone*.98);
     roughnessFactor=mix(roughnessFactor,.91-.25*(1.-tide),zone);
    }
   }
  `);
 };
 material.customProgramCacheKey=()=>cache()+':nacre-salt-carved-cliffs-and-stavehaven';
}
