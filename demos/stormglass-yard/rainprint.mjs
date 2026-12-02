import * as T from 'three';
import {Reflector} from 'three/addons/objects/Reflector.js';

export const footprint={center:[139,.008,26.3],halfAxes:[4.65,8.50],target:[384,384]};
export function rainprintWater(local){
 const defaults=Reflector.ReflectorShader;
 const p=new Reflector(new T.CircleGeometry(1,96).scale(...footprint.halfAxes,1),{
  color:0x70829a,textureWidth:384,textureHeight:384,clipBias:.002,
  shader:{
   name:'Rainprint · interrupted yard puddle',
   uniforms:{...defaults.uniforms,time:{value:.90}},
   vertexShader:defaults.vertexShader
    .replace('varying vec4 vUv;', 'varying vec4 vUv; varying vec2 rainXZ; varying vec3 rainView;')
    .replace('vUv = textureMatrix * vec4( position, 1.0 );','vUv = textureMatrix * vec4( position, 1.0 ); rainXZ=position.xy; rainView=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;'),
   fragmentShader:`
   uniform sampler2D tDiffuse;
   uniform float time;
   varying vec4 vUv; varying vec2 rainXZ; varying vec3 rainView;
   #include <common>
   #include <logdepthbuf_pars_fragment>
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
   vec3 impact(vec2 x,vec2 key,vec2 grid){
     vec2 c=key+vec2(.12)+.76*vec2(h(key+5.19),h(key+44.27));
     float age=fract(h(key+2.6)+time*(.77+.54*h(key+8.0))),d=length(x-c/grid);
     vec2 radial=(x-c/grid)/max(.01,d);
     float r=.014+age*(.12+.13*h(key+17.9)), s=(d-r);
     float ring=exp(-s*s/(.000047+.000036*age))*(1.-age)*smoothstep(0.,.055,age);
     float face=ring*sin(s*(158.-31.*age));
     return vec3(radial*face,ring);
   }
   void main(){
     #include <logdepthbuf_fragment>
     vec2 x=rainXZ;
     vec2 p=x/vec2(4.65,8.50);
     float d=length(p*vec2(.99,1.025)),theta=atan(p.y,p.x);
     float chips=n(x*3.37), body=n(x*.51), jag=sin(theta*9.+.68)*.039+sin(theta*17.-.74)*.024;
     float outline=d+.155-.16*body+jag+.046*chips;
     if(outline>1.002)discard;
     float wet=1.-smoothstep(.80,1.001,outline);
     wet*=.52+.48*smoothstep(.14,.72,body);
     vec2 grid=vec2(3.60,3.45);
     vec2 k=floor(x*grid);
     vec3 ring=vec3(0);
     for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
       ring+=impact(x,k+vec2(float(i),float(j)),grid);
     }
     float sheet=(sin(x.x*12.2+x.y*5.8-time*2.8)*.55+sin(x.y*19.5+x.x*3.1+time*3.2)*.24)*(1.-d*.45);
     vec2 uv=vUv.xy/vUv.w+(.00063+.00135*wet)*ring.xy+vec2(sheet*.0011,sheet*.00061);
     vec3 reflect=texture2D(tDiffuse,uv).rgb;
     float fres=pow(1.-clamp(abs(normalize(rainView).y),0.,1.),2.8);
     float stones=n(x*28.6)*.58+n(x*7.45)*.42;
     vec3 base=mix(vec3(.046,.049,.057),vec3(.090,.075,.068),stones);
     float focus=.29+.51*fres;
     vec3 c=mix(base,reflect*vec3(.72,.79,.89),focus*wet)+ring.z*vec3(.028,.040,.052)*wet*(.64+fres*.36);
     // Feather to reveal the exact archived paving at the lip.
     gl_FragColor=vec4(c,(.55+.43*wet)*(1.-smoothstep(.948,1.002,outline)));
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
   }
   `},
 });
 p.rotation.x=-Math.PI/2;p.position.set(...local(...footprint.center));
 p.material.transparent=true;p.material.depthWrite=false;p.renderOrder=2;
 p.name='WSC-VFX-003 · Rainprint puddle';
 return p;
}
