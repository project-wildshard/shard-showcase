import * as T from 'three';
// Plaster over iron-rich render. It wears first over the damp low wall and under
// a covered drip edge. No reuse of the unrelated cloth noise on the washstand.
export function rookRender(base,faded,seed) {
 const m=new T.MeshStandardMaterial({name:'Rook storefront weathered limewash',color:'#fff',roughness:.87});
 m.customProgramCacheKey=()=>`rook-limewash-${seed}`;
 m.onBeforeCompile=s=>{
  s.uniforms.rookBase={value:new T.Color(base)};
  s.uniforms.rookFaded={value:new T.Color(faded)};
  s.vertexShader='varying vec3 vMasonry;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvMasonry=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader=`
    varying vec3 vMasonry;
    uniform vec3 rookBase,rookFaded;
    float hashL(vec2 p){p=fract(p*vec2(.0977,.111));p+=dot(p,p.yx+19.49);return fract((p.x+p.y)*p.y);}
    float noiseL(vec2 p){vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);return mix(mix(hashL(i),hashL(i+vec2(1,0)),a.x),mix(hashL(i+vec2(0,1)),hashL(i+1.),a.x),a.y);}
    `+s.fragmentShader;
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    vec2 p=vMasonry.xy;float macro=noiseL(p*vec2(1.21,2.8));
    float pock=noiseL(p*111.+21.3);
    float sand=noiseL(p*vec2(78.,102.));
    float detail=1.-smoothstep(.001,.021,max(length(dFdx(p)),length(dFdy(p))));
    float lapped=noiseL(vec2(p.x*4.+macro*.53,p.y*17.));
    float wash=smoothstep(.27,.69,macro*.55+noiseL(p*8.4)*.36+lapped*.09);
    float low=(1.-smoothstep(.67,1.55,p.y))*(.42+.58*noiseL(p*vec2(9.5,1.2)));
    float edge=smoothstep(.89,.985,sand)*detail;
    float chip=smoothstep(.55,.71,pock*.41+noiseL(p*8.7)*.59)*(1.-wash);
    vec3 tone=mix(rookBase,rookFaded,wash*.87);
    tone*=1.-.24*low-.13*chip+.10*(lapped-.5)-.25*edge;
    diffuseColor.rgb=tone;
    `);
   s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
     float bump=(sand*.00082+edge*-.00041)*detail;
     vec3 dp=dFdx(-vViewPosition), dq=dFdy(-vViewPosition);
     vec3 nx=cross(dq,normal),ny=cross(normal,dp);
     float nd=dot(dp,nx);
     normal=normalize(abs(nd)*normal-sign(nd)*(dFdx(bump)*nx+dFdy(bump)*ny));
   `);
 };
 return m;
}
