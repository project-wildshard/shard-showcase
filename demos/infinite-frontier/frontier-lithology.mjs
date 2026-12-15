import {FROST_MARINE_LAYER_GLSL} from './frostglass-marine-layer.mjs';
import {HARBOR_STONE_GLSL} from './frostglass-harbor-stone.mjs';
// Terrain uses a world-space geological texture. Height variations decide
// the rock profile; this material supplies strata, fracture, soil grain and
// a localized wet-rock face beside the rainwood watercourses.
export function coatFrontierLithology(m,origin,useRebasedNormals=true,useMarineLayer=true){
 m.onBeforeCompile=s=>{
  s.uniforms.frontierOrigin={value:origin};
  s.uniforms.frostMarineLayerEnabled={value:useMarineLayer?1:0};
  s.uniforms.rebasedTerrainNormals={value:useRebasedNormals?1:0};
  s.vertexShader='uniform vec2 frontierOrigin; varying vec3 pFrontier; varying vec3 pFrontierFrame;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n pFrontierFrame=(modelMatrix*vec4(transformed,1.)).xyz;\n pFrontier=pFrontierFrame+vec3(frontierOrigin.x,0.,frontierOrigin.y);');
  s.fragmentShader=`varying vec3 pFrontier;
   varying vec3 pFrontierFrame;
   ${HARBOR_STONE_GLSL}
   ${FROST_MARINE_LAYER_GLSL}
   uniform vec2 frontierOrigin;
   uniform float frostMarineLayerEnabled;
   uniform float rebasedTerrainNormals;
   vec3 frontierDerivativePosition(){return rebasedTerrainNormals>.5?pFrontierFrame:pFrontier;}

   float lsH(vec2 q){vec3 p=fract(q.xyx*vec3(.1037,.1079,.11369));p+=dot(p,p.zxy+31.23);return fract((p.x+p.y)*p.z);}
   float lsN(vec2 q){vec2 i=floor(q),u=fract(q);u=u*u*(3.-2.*u);return mix(mix(lsH(i),lsH(i+vec2(1.,0.)),u.x),mix(lsH(i+vec2(0.,1.)),lsH(i+1.),u.x),u.y);}
   float fBm(vec2 p){return .54*lsN(p)+.27*lsN(p*2.13+vec2(17.2,-9.7))+.13*lsN(p*4.37+63.)+.06*lsN(p*9.14-3.1);}
   vec2 planeProj(vec3 p,vec3 n){
    vec2 a=p.zy,b=p.xy;
    return mix(a,b,abs(n.z)/(abs(n.x)+abs(n.z)+.0001));
   }
  `+s.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   {
    vec3 p=pFrontier;
    vec3 fp=frontierDerivativePosition();
    vec3 dx=dFdx(fp),dy=dFdy(fp),n=normalize(cross(dx,dy)+vec3(0.,1e-12,0.));
    float pw=max(length(dx),length(dy));
    float slope=1.-smoothstep(.49,.86,abs(n.y));
    vec2 xz=p.xz;
    vec2 slab=planeProj(p,n);
    vec2 warp=vec2(fBm(slab*.016+12.),fBm(slab*.022-37.));
    float stone=fBm(slab*vec2(.147,.083)+warp*2.7);
    float plate=fBm(slab*vec2(.045,.056)+warp*6.0);
    float streak=fBm(slab*vec2(.078,.28)+warp*.75);
    float layer=.5+.5*sin(p.y*.424+p.x*.043-p.z*.051+warp.x*6.8+plate*2.7);
    float fractured=smoothstep(.56,.87,layer)*smoothstep(.26,.69,stone)*(.20+.80*streak);
    float horizontal=fBm(xz*.040),grain=fBm(xz*vec2(.88,1.14));
    float powder=(lsN(xz*8.3)-.5)*(1.-smoothstep(.06,.51,pw));
    float pitting=(lsN(slab*1.63)-.5)*(1.-smoothstep(.25,2.75,pw));
    float damp=smoothstep(2540.,3150.,p.z)*(1.-smoothstep(3720.,4280.,p.z))*(1.-smoothstep(90.,155.,p.y));
    float coast=1.-smoothstep(.73,1.,length((xz-vec2(10080.,8160.))/vec2(4200.,3400.)));
    float mineral=slope*(.49+.36*plate+.15*fractured);
    vec3 dark=mix(vec3(.136,.127,.105),vec3(.116,.144,.123),damp);
    vec3 beige=mix(vec3(.341,.314,.271),vec3(.337,.366,.285),damp*.68);
    vec3 rock=mix(dark,beige,.26+.62*stone+.20*fractured);
    vec3 basalt=mix(vec3(.073,.070,.067),vec3(.196,.188,.159),stone);
    float flutes=sin(slab.x*1.86+warp.x*5.3+p.y*.016)*.5+.5;
    basalt*=.74+.26*smoothstep(.06,.28,flutes)+.17*plate;
    rock=mix(rock,basalt,coast);
    rock*=.83+.38*plate+.27*pitting;
    float moss=horizontal*smoothstep(.44,.75,abs(n.y))*(.42+.55*damp);
    vec3 soil=diffuseColor.rgb*(.79+.34*horizontal+.23*grain+.24*powder);
    soil=mix(soil,soil*vec3(.72,.94,.69),moss*.47);
    vec3 terrain=mix(soil,rock,mineral);
    vec2 needle=p.xz-vec2(-197898.7,23679.2);
    float needleAccent=(1.-smoothstep(.57,1.,length(needle/vec2(224.,208.))))*smoothstep(16.,47.,p.y)*slope;
    if(needleAccent>.005){
     // Wet faults cut across the real terraces rather than masking a round
     // shoulder; bed curves and warm caps read at a kilometre, fine grains
     // fade out with footprint to preserve calm distant edges.
     float layerY=(p.y+.096*needle.x-.061*needle.y+warp.x*4.1)*.132;
     float ledge=.5+.5*cos(layerY*6.283);
     float seam=smoothstep(.71,.96,ledge)*(.55+.45*stone);
     float weather=smoothstep(.23,.72,stone*.68+plate*.32);
     vec3 dusk=mix(vec3(.13,.141,.139),vec3(.313,.285,.235),weather);
     dusk*=1.-seam*.42;
     float hue=smoothstep(.27,.88,fract(layerY*.31))*.52+.16*fractured;
     dusk=mix(dusk,dusk*vec3(1.12,.95,.76),hue);
     terrain=mix(terrain,dusk,needleAccent*.77);
    }
    vec2 basaltFace=p.xz-vec2(-197605.7,23497.6);
    float basaltPatch=(1.-smoothstep(.61,1.,length(basaltFace/vec2(230.,218.))))*
      smoothstep(13.,39.,p.y)*slope;
    if(basaltPatch>.004){
     float path=basaltFace.x*.043-basaltFace.y*.029+p.y*.238;
     float lip=smoothstep(.68,.96,.5+.5*cos(path+warp.x*3.29));
     float glaze=clamp(.24+.66*plate+.16*fractured,0.,1.);
     vec3 cold=mix(vec3(.104,.134,.142),vec3(.292,.284,.241),glaze);
     cold*=1.-lip*.32;
     vec3 dry=mix(cold,cold*vec3(1.15,1.02,.83),smoothstep(68.,141.,p.y)*.66);
     terrain=mix(terrain,dry,basaltPatch*.79);
    }
    vec2 deltaF=xz-vec2(-198370.737,24114.011);
    vec2 breakF=vec2(dot(deltaF,vec2(.674876,-.737931)),dot(deltaF,vec2(.737931,.674876)));
    float ridgePatch=smoothstep(-755.,-488.,breakF.x)*(1.-smoothstep(1134.,1455.,breakF.x))*
      smoothstep(1116.,1253.,-breakF.y)*(1.-smoothstep(1697.,1838.,-breakF.y))*smoothstep(88.,125.,p.y)*slope;
    if(ridgePatch>.005){
     float buckle=(p.y*.115-breakF.x*.029+breakF.y*.018)+(warp.x-.5)*4.6;
     float shale=smoothstep(.45,.87,.5+.5*cos(buckle*2.73))*.40;
     float frostRim=clamp(.14+.65*stone+.18*fractured,0.,1.);
     vec3 ridgeStone=mix(vec3(.145,.17,.175),vec3(.347,.319,.27),frostRim)*(1.-shale);
     ridgeStone=mix(ridgeStone,ridgeStone*vec3(1.1,1.02,.89),.53*plate);
     terrain=mix(terrain,ridgeStone,ridgePatch*.80);
    }
    vec2 needleFace=vec2(breakF.x-690.,-breakF.y-62.);
    float limestoneBed=(1.-smoothstep(.72,1.,length(vec2(needleFace.x/100.,(needleFace.y+61.)/73.))))*
      smoothstep(17.,36.,p.y)*(1.-smoothstep(116.,154.,p.y))*slope;
    if(limestoneBed>.003){
     float aspect=sign(needleFace.x+.15*needleFace.y);
     float bands=(p.y+.34*needleFace.x-.174*needleFace.y+3.79*fBm(slab*.047+16.3))*.263;
     float fall=.5+.5*cos(6.2831853*bands);
     float plates=smoothstep(.47,.88,fall);
     float wet=exp(-max(0.,p.y-12.)*.019)*(.28+.72*fractured);
     float chip=lsN(slab*vec2(2.1,1.1)+warp*.8)*.7+lsN(slab*vec2(7.6,5.3))*.3;
     float edgeTint=smoothstep(.31,.74,stone+.16*plate+.04*aspect);
     vec3 honey=mix(vec3(.126,.147,.148),vec3(.435,.387,.295),edgeTint);
     float anti=1.-smoothstep(.045,.39,pw);
     honey*=.86+.19*plates+.096*chip*anti;
     honey=mix(honey,honey*vec3(.72,.87,.86),wet*.68);
     terrain=mix(terrain,honey,limestoneBed*.83);
    }
    float wood=1.-smoothstep(.66,1.,length((xz-vec2(1100.,3815.))/vec2(630.,915.)));
    float rainwest=(1.-smoothstep(.56,1.,length((xz-vec2(50.,3365.))/vec2(630.,565.))))*.72;
    float raineast=(1.-smoothstep(.54,1.,length((xz-vec2(516.,3710.))/vec2(550.,656.))))*.88;
    wood=max(wood,max(rainwest,raineast))*(1.-.62*slope);
    float turn=1116.+24.*sin((p.z-3570.)*.0081)+15.*sin((p.z-3495.)*.014);
    float walk=(1.-smoothstep(1.65,3.25,abs(p.x-turn+(stone-.44)*1.65)))*wood;
    vec3 humus=mix(vec3(.058,.038,.027),vec3(.153,.104,.062),grain*.78+horizontal*.22);
    float litter=smoothstep(.30,.62,horizontal+grain*.19)*(.40+.35*soil.g);
    vec3 duff=mix(humus,terrain*vec3(.73,.84,.68),litter);
    duff=mix(duff,mix(vec3(.102,.074,.047),vec3(.239,.180,.111),grain*.74+powder*.16),walk*.87);
    vec2 hw=xz-vec2(-198683.,23366.);
    float landing=(1.-smoothstep(.54,1.,length(hw/vec2(224.,155.))))*(1.-smoothstep(56.,71.,p.y))*smoothstep(8.,15.,p.y);
    if(landing>.004){
     vec4 surf=hsSurface(vec3(hw.x,p.y,hw.y),n,pw);
     float garden=smoothstep(.32,.70,.62*fBm(hw*.073+20.)+.31*fBm(hw*.26-11.)+.27*surf.w);
     float exposed=1.-smoothstep(.34,.73,garden);
     vec3 slate=mix(vec3(.102,.116,.105),vec3(.267,.252,.213),.19+.70*stone)*surf.x;
     vec3 herb=mix(vec3(.088,.115,.073),vec3(.236,.249,.128),.27+.66*grain);
     terrain=mix(terrain,mix(slate,herb,garden*.84*(1.-slope*.76)),landing*.93);
     normal=hsNormal(normal,surf.y*landing*(.72+.54*exposed),vViewPosition);
    }
    diffuseColor.rgb=mix(terrain,duff,wood*.93);
    roughnessFactor=mix(roughnessFactor,clamp(.94-.18*damp*slope+.12*pitting,.68,.99),.85);
   }
  `).replace('#include <fog_fragment>',`
   #include <fog_fragment>
   #ifdef USE_FOG
   if(frostMarineLayerEnabled>.5){
    vec3 wEye=cameraPosition+vec3(frontierOrigin.x,0.,frontierOrigin.y);
    float marine=frostMarineOpticalDepth(wEye,pFrontier);
    gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,marine*.76);
   }
   #endif
  `);
 };
 m.customProgramCacheKey=()=>'frontier-triplanar-lithology-12-needle-strata';
 return m;
}
