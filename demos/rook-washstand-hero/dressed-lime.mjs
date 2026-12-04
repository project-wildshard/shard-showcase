import * as T from 'three';

// Only the upper Rook infill uses this finish. Broad color follows construction
// and drainage rather than a free-floating, repeating dirt noise.
export function dressedLime(){
 const m=new T.MeshStandardMaterial({name:'Troweled chalk lime, thin mineral dust and oak seams',roughness:.93,color:'#ffffff'});
 m.customProgramCacheKey=()=> 'rook-upper-lime-panel:1';
 m.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 plasterPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n plasterPos=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=`
   varying vec3 plasterPos;
   float chalkHash(vec2 p){p=fract(p*vec2(.1037,.1091));p+=dot(p,p.yx+22.3);return fract((p.x+p.y)*p.x);}
   float chalkNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(chalkHash(i),chalkHash(i+vec2(1,0)),f.x),mix(chalkHash(i+vec2(0,1)),chalkHash(i+1.),f.x),f.y);}
   vec3 chalkRelief(vec3 p,vec3 n,float h){
    vec3 x=dFdx(p),y=dFdy(p),a=cross(y,n),b=cross(n,x);
    float det=dot(x,a);return normalize(abs(det)*n-sign(det)*(dFdx(h)*a+dFdy(h)*b));}
   `+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec2 p=plasterPos.xy+vec2(.5,-.056);
   float xyz=chalkNoise(p*vec2(3.2,4.8));
   float panel=min(min(abs(p.x+7.42),abs(p.x+6.17)),min(abs(p.x+4.03),abs(p.x+2.31)));
   panel=min(panel,min(min(abs(p.x-2.23),abs(p.x-4.01)),min(abs(p.x-6.05),abs(p.x-7.40))));
   float oldEdge=exp(-panel*(13.+8.*xyz));
   oldEdge*=smoothstep(2.62,2.83,p.y)*(1.-smoothstep(4.10,4.25,p.y));
   float joint=exp(-min(abs(p.y-2.74),abs(p.y-4.13))*(15.+8.*xyz));
   float drip=pow(chalkNoise(vec2(18.1*p.x+1.19*xyz,p.y*.84)),5.);
   drip*=smoothstep(3.2,3.97,p.y)*(1.-smoothstep(4.67,5.23,p.y));
   float scuff=exp(-pow((p.y-2.82)/.17,2.))*.34*xyz;
   float patches=chalkNoise(p*vec2(2.7,5.9));
   float scrape=chalkNoise(vec2(p.x*19.0+.89*xyz,p.y*48.+p.x*9.2));
   float chalk=chalkNoise(p*117.),sand=chalkNoise(p*183.);
   float fine=1.-smoothstep(.0012,.017,max(length(dFdx(p)),length(dFdy(p))));
   float lifted=smoothstep(.78,.98,sand)*fine;
   float dryness=.82+.12*scrape+.095*chalk+.035*patches;
   vec3 white=mix(vec3(.358,.325,.258),vec3(.442,.407,.330),patches);
   diffuseColor.rgb*=white*dryness*(1.-.27*oldEdge-.15*joint-.24*drip-.12*scuff);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.70,.44*lifted);
   float h=((scrape-.5)*.00193+(chalk-.5)*.00088-lifted*.00041)*fine;
   `).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n normal=chalkRelief(-vViewPosition,normal,h);');
 };
 return m;
}
