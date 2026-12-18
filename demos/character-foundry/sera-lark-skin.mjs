import * as T from 'three';
// Pigment follows the new sculpt in local millimetres. There is no sampled
// face photograph, baked shadow, baked highlight, or old preset makeup.
export function larkSkin(tone){
 const m=new T.MeshPhysicalMaterial({color:tone,roughness:.59,metalness:0,specularIntensity:.34,ior:1.40,clearcoat:.04,clearcoatRoughness:.53,side:T.DoubleSide});
 m.customProgramCacheKey=()=>'sera-lark-skin-5';
 m.onBeforeCompile=sh=>{
  sh.vertexShader='attribute vec4 larkPlane;varying vec3 larkP;\n'+sh.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=normalize(mix(objectNormal,larkPlane.xyz,larkPlane.w));').replace('#include <begin_vertex>','#include <begin_vertex>\nlarkP=position*1000.;');
  sh.fragmentShader='varying vec3 larkP;float sb(vec2 p,vec2 c,vec2 r){vec2 t=(p-c)/r;return exp(-dot(t,t));}\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=larkP;float x=abs(p.x),f=smoothstep(28.,57.,p.z);vec2 q=vec2(x,p.y);
   float cheek=sb(q,vec2(47.,-13.),vec2(17.,14.)),nose=sb(q,vec2(0.,-15.),vec2(12.,10.));
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.08,.83,.85),f*(.40*cheek+.27*nose));
   float u=x/22., seam=-48.8+2.3*u*u-.6*exp(-pow(abs(x-7.)/4.,2.));
   float t=clamp(u,0.,1.);float taper=sqrt(max(0.,1.-t*t));
   float top=seam+taper*(4.05+1.6*exp(-pow(abs(x-6.4)/3.8,2.))-.9*exp(-pow(x/3.,2.)));
   float bot=seam-(5.7+.9*exp(-pow(abs(x-5.)/5.,2.))) * taper;
   float lip=f*(1.-smoothstep(20.5,23.,x))*smoothstep(bot-1.,bot+.8,p.y)*(1.-smoothstep(top-.7,top+1.,p.y));
   float upper=smoothstep(seam-1.1,seam+1.1,p.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(vec3(1.025,.66,.67),vec3(.89,.53,.55),upper),lip*.75);
   float mouthLine=exp(-pow(abs(p.y-seam)/(.51+.44*taper),2.))*(1.-smoothstep(16.,23.,x))*f;
   diffuseColor.rgb*=1.-.22*mouthLine;
   float nares=sb(q,vec2(8.3,-24.7),vec2(3.1,1.39))*f;
   diffuseColor.rgb*=1.-.49*nares;
   float bU=clamp((x-16.)/38.,0.,1.),browY=35.8+4.0*sin(3.14159*bU)-4.3*bU;
   float browW=(.6+1.29*pow(max(0.,sin(3.14159*bU)),.63))*(1.16-.42*bU);
   float brow=f*(1.-smoothstep(browW*.36,browW+1.,abs(p.y-browY)))*smoothstep(15.8,20.,x)*(1.-smoothstep(49.,55.,x));
   // Angled, irregular individual shafts with a diffuse follicle base.
   // Fade the strands at distance rather than shimmer on smaller previews.
   float grainX=x-p.y*mix(.25,.96,bU);
   float brows=grainX*1.64+.36*sin(grainX*2.8)+.19*sin(grainX*4.2);
   float strands=pow(.5+.5*cos(6.28318*brows),3.4);
   strands=mix(strands,.29,smoothstep(.19,.72,fwidth(brows)));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.070,.043,.030),brow*(.52+.26*strands));
   float et=clamp((x-17.)/30.6,0.,1.),es=pow(max(0.,sin(3.14159*et)),.64);
   float ey=8.7+4.35*et+5.62*es+.55*smoothstep(45.,50.,x)*(x-45.);
   float eg=smoothstep(16.5,19.5,x)*(1.-smoothstep(47.,51.,x))*f;
   float line=exp(-pow(abs(p.y-ey)/(.62+.57*et),2.))*eg;
   float smoke=exp(-pow(abs(p.y-ey-1.6)/2.8,2.))*eg;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.091,.052,.049),.19*smoke);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.024,.023),.84*line);
   float fold=exp(-pow(abs(p.y-ey-3.8)/.74,2.))*eg*es;
   diffuseColor.rgb*=1.-.085*fold;
   float under=sb(q,vec2(32.,.4),vec2(16.,4.5))*f;
   float upperEye=sb(q,vec2(35.,24.),vec2(18.,5.5))*f;
   diffuseColor.rgb*=mix(vec3(1.),vec3(.87,.73,.77),under*.23+upperEye*.48);
   float flux=sin(p.x*.15+p.y*.24)*sin(p.y*.19-p.x*.11)+.46*sin(p.x*.54+p.y*.39);
   // Tone is distributed in asymmetric forehead, cheek and ear zones
   // rather than painted as one uniform complexion over the entire head.
   float warmCheek=sb(p.xy,vec2(37.,-16.),vec2(26.,19.))*.64+sb(p.xy,vec2(-42.,-17.),vec2(21.,15.))*.74;
   float temple=sb(q,vec2(64.,14.),vec2(13.,27.))*f;
   float warmEar=sb(q,vec2(81.,-1.),vec2(14.,23.))*(1.-f*.30);
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.05,.87,.89),.24*warmCheek+.36*warmEar);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.92,.95,1.03),.29*temple);
   diffuseColor.rgb*=1.+.013*flux*f;
   float gr=fract(sin(dot(floor(p.xy*2.),vec2(127.1,311.7)))*43758.5453);
   diffuseColor.rgb*=1.+.009*(gr-.5)*(1.-smoothstep(.3,1.1,length(fwidth(p.xy))*2.))*f;
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    float lipThread=.5+.5*sin(larkP.x*5.2+.38*sin(larkP.y*1.3));
    lipThread=mix(lipThread,.5,smoothstep(.13,.62,fwidth(larkP.x)));
    float cheekRough=sb(vec2(abs(larkP.x),larkP.y),vec2(38.,-11.),vec2(22.,16.));
    roughnessFactor+=cheekRough*.050;
    float lipMoist=sb(larkP.xy,vec2(0.,-51.),vec2(18.,4.6))*smoothstep(55.,71.,larkP.z);
    roughnessFactor-=(.14+.035*lipThread)*lipMoist+.07*sb(larkP.xy,vec2(0.,-19.),vec2(10.,6.5))*smoothstep(65.,80.,larkP.z);
   `).replace('#include <opaque_fragment>',`
   #if NUM_DIR_LIGHTS > 0
   float noseWrap=sb(vec2(abs(larkP.x),larkP.y),vec2(0.,-20.),vec2(19.,15.));
   for(int li=0;li<NUM_DIR_LIGHTS;li++){float nl=dot(normal,directionalLights[li].direction);
    float wrap=.19*max(0.,.66-abs(nl+.05));outgoingLight+=wrap*directionalLights[li].color*diffuseColor.rgb*vec3(.53,.42,.39)*(.48+.52*noseWrap);}
   #endif
   #include <opaque_fragment>
  `);
 };
 return m;
}
