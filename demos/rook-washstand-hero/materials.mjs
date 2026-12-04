import * as T from 'three';
const noise=`
varying vec3 vRookAsset;
float rookHash(vec3 p){
 p=fract(p*vec3(.1031,.103,.0973));p+=dot(p,p.yzx+31.32);
 return fract((p.x+p.y)*p.z);
}
float rookNoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(rookHash(i),rookHash(i+vec3(1,0,0)),f.x),mix(rookHash(i+vec3(0,1,0)),rookHash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(rookHash(i+vec3(0,0,1)),rookHash(i+vec3(1,0,1)),f.x),mix(rookHash(i+vec3(0,1,1)),rookHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
vec3 rookRelief(vec3 p,vec3 n,float h){
 vec3 x=dFdx(p),y=dFdy(p),a=cross(y,n),b=cross(n,x);
 float d=dot(x,a);return normalize(abs(d)*n-sign(d)*(dFdx(h)*a+dFdy(h)*b));
}
`;
export function finish(kind){
 const stone=kind==='stone'||kind==='bowl'||kind==='foot',bowl=kind==='bowl',base=kind==='foot';
 const metal=kind==='bronze'||kind==='iron';
 const m=new T.MeshStandardMaterial({name:kind,roughness:stone?.86:metal?.53:.38,
   metalness:stone?0:metal?.72:.11,side:T.FrontSide});
 m.customProgramCacheKey=()=>`rookhero-m9-${kind}`;
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 vRookAsset;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRookAsset=position;');
  s.fragmentShader=noise+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=vRookAsset;
   float cloud=rookNoise(p*6.7+1.37), rough=rookNoise(p*34.0+2.15);
   float px=max(length(dFdx(p)),length(dFdy(p)));
   float detail=1.-smoothstep(.0014,.012,px);
   float fine=rookNoise(p*258.0);
   float pore=smoothstep(.68,.91,fine)*detail;
   float cut=rookNoise(p*vec3(12.1,150.,29.2));
   float damp=0.,surfaceHeight=0.;
   ${stone?`
    float cutBed=(p.y+cloud*.115+p.x*.048)*13.+rough*.32;
    float chiselfield=rookNoise(p*vec3(7.8,15.5,9.2));
    float chisel=pow(max(0.,sin(p.x*83.+p.y*24.+cloud*19.)),9.)*smoothstep(.50,.70,chiselfield)*detail;
    float overflow=exp(-pow((p.x+.445+.39*(.73-p.y)+(cloud-.5)*.095)/.107,2.))*smoothstep(.23,.40,p.z);
    float calc=smoothstep(.34,.59,overflow)*smoothstep(.48,.75,rough);
    float fossils=smoothstep(.54,.78,rookNoise(p*vec3(49.,26.,51.)));
    float faceBand=1.-smoothstep(.06,.23,abs(fract(cutBed)-.51));
    float run=exp(-pow((p.x-.08+cloud*.06)*6.2,2.));
    damp=${bowl?`(1.-smoothstep(.693,.784,p.y+(rough-.5)*.024))*(.73+.27*cloud)+.25*run`:`run*smoothstep(.50,.78,p.y)*smoothstep(.232,.382,p.z)*(.16+.39*cloud)+${base?'.24*(1.-smoothstep(.03,.28,p.y))':'.0'}`};
    damp=clamp(damp+overflow*.52*(1.-smoothstep(.70,.79,p.y)),0.,1.);
    float baseEarth=rookNoise(p*vec3(3.8,1.6,3.7)+4.2);
    float mineralBand=rookNoise(vec3(p.x*7.+cloud*.63,p.y*43.+baseEarth*.8,p.z*6.9));
    vec3 tone=mix(vec3(.154,.137,.109),vec3(.350,.343,.282),.35*cloud+.22*rough+.43*baseEarth);
    tone=mix(tone,vec3(.210,.223,.176),smoothstep(.53,.79,mineralBand)*.26);
    float limestone=rookNoise(p*vec3(5.1,13.3,5.9)+vec3(4.,11.,5.));
    float bedding=(1.-smoothstep(.037,.13,abs(fract(p.y*6.+p.x*.36+limestone*.27)-.58)))*smoothstep(.41,.66,baseEarth);
    float seams=pow(max(0.,sin(p.y*218.+p.x*24.+cloud*6.)),10.)*smoothstep(.54,.73,limestone)*detail;
    tone=mix(tone,vec3(.370,.347,.281),smoothstep(.35,.71,limestone)*.56);
    float splash=(1.-smoothstep(.699,.768,p.y))*smoothstep(.217,.358,abs(p.z));
    float seep=rookNoise(p*vec3(17.3,4.0,22.7)+vec3(9.,2.,1.));
    float russet=smoothstep(.58,.81,seep*.69+rough*.31)*smoothstep(.40,.74,p.y);
    tone=mix(tone,vec3(.327,.235,.148),russet*.31);
    tone=mix(tone,tone*vec3(.68,.76,.67),splash*overflow*.56);
    tone*=1.-.17*bedding-.12*seams;
    tone=mix(tone,vec3(.243,.213,.163),fossils*.24);
    tone*=.91+.12*rough-.059*faceBand-.19*pore-.17*chisel;
    tone=mix(tone,vec3(.423,.392,.309),calc*.40);
    float fossilTide=smoothstep(.50,.68,cloud+.29*rough)*exp(-pow((p.y-.704+.022*(cloud-.5))/.022,2.));
    tone=mix(tone,vec3(.40,.38,.295),.50*fossilTide*(1.-smoothstep(.273,.367,abs(p.z))));
    tone=mix(tone,tone*vec3(.45,.51,.40),damp);
    diffuseColor.rgb=tone*vec3(${base?'.69,.70,.67':'1.,1.,1.'});
    surfaceHeight=(rough*.00065+pore*-.00045+cut*.00019*detail+faceBand*-.00045-chisel*.0008+calc*.0009-mineralBand*.00048+bedding*.00065-seams*.00045)*(1.-.37*damp);
   `:`
    float oxidation=smoothstep(.37,.77,cloud*.70+rough*.30);
    float scrape=smoothstep(.67,.92,cut)*detail;
    vec3 worn=${metal?(kind==='iron'?'vec3(.127,.121,.106)':'vec3(.49,.249,.094)'):'vec3(.117,.219,.181)'};
    vec3 patina=${metal?(kind==='iron'?'vec3(.050,.067,.069)':'vec3(.047,.104,.078)'):'vec3(.071,.101,.088)'};
    diffuseColor.rgb=mix(worn,patina,oxidation*.80)*(.86+.26*rough-.17*pore)+scrape*worn*.16;
    surfaceHeight=pore*-.0003+rough*.0007+scrape*.0004;
   `}`);
  s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=${stone?'mix(.86,.47,damp)':'mix(.34,.68,oxidation)'}+.05*(rough-.5);
  `);
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   normal=rookRelief(-vViewPosition,normal,surfaceHeight);
  `);
 };
 return m;
}
