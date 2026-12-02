import * as T from 'three';
import {seed} from '../bracken-deck/kit.mjs';

// Natural banks hide the ends of the field. Translucent sheets stack low in the
// ravine, and the moving noise is sampled in world space instead of on sprites.
export function creekAtmosphere(creek,waterY){
 const group=new T.Group();group.name='WSC-VFX-002 Aldersill dawn drift';
 const time={value:0};
 const pivot=-193.5, width=38, maxWind=.44;
 for(let j=0;j<6;j++){
  const geometry=new T.PlaneGeometry(width,6.1,32,8).rotateX(-Math.PI/2);
  const p=geometry.attributes.position;
  for(let i=0;i<p.count;i++){
   const x=p.getX(i)+pivot,z=creek(x)+p.getZ(i);
   p.setXYZ(i,x,waterY+.19+j*.175+.053*Math.sin(x*.221+j),z);
  }
  const material=new T.ShaderMaterial({uniforms:{time,layer:{value:j}},side:T.DoubleSide,transparent:true,depthWrite:false,
   vertexShader:`varying vec2 q;varying vec3 v;void main(){q=uv;v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float time;uniform float layer;varying vec2 q;varying vec3 v;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 p){vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(a),h(a+vec2(1,0)),f.x),mix(h(a+vec2(0,1)),h(a+1.),f.x),f.y);}
   void main(){
    vec2 p=vec2((v.x- time*.44)*.36,(v.z+time*.105)*.71)+vec2(layer*.193,layer*.112);
    float f=n(p)*.51+n(p*2.16)*.30+n(p*4.71)*.19;
    float edge=smoothstep(0.,.185,q.x)*smoothstep(0.,.168,1.-q.x)*smoothstep(0.,.27,q.y)*smoothstep(0.,.27,1.-q.y);
    float band=smoothstep(.35,.71,f)*(.165-layer*.014);
    vec3 c=mix(vec3(.57,.65,.57),vec3(.95,.783,.55),smoothstep(.33,.81,q.x));
    gl_FragColor=vec4(c,band*edge);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
  });
  const o=new T.Mesh(geometry,material);o.name='Dawn fog layer '+(j+1);o.renderOrder=4+j;group.add(o);
 }
 const g=new T.BufferGeometry(),p=[],params=[];
 for(let i=0;i<100;i++){
  const x=-176.3-seed(i*311+8)*31,z=creek(x)+(seed(i*29+71)-.5)*7.38;
  p.push(x,waterY+.52+seed(i*137+9)*2.49,z);
  params.push(seed(i*93)*6.283,seed(i*71+7),seed(i*41+30));
 }
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('phase',new T.Float32BufferAttribute(params,3));
 const material=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{time},
  vertexShader:`uniform float time;attribute vec3 phase;varying float lum;
  void main(){
   float t=time*(.58+phase.y*.62)+phase.x;
   vec3 p=position+vec3(sin(t*.74)*.48+sin(t*1.81)*.12,sin(t*1.34)*.32,cos(t*.83+phase.z*6.283)*.43);
   vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
   gl_PointSize=clamp((25.+35.*phase.z)/-v.z,1.45,5.75);
   lum=(.14+pow(.5+.5*sin(t*3.36),5.)*.86)*smoothstep(0.8,3.5,-v.z)*(1.-smoothstep(23.,37.,-v.z));
  }`,
  fragmentShader:`varying float lum;void main(){
   float d=length(gl_PointCoord-.5)*2.;
   float a=1.-smoothstep(0.,.94,d);
   gl_FragColor=vec4(vec3(1.,.83,.43),a*a*lum*.60);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 });
 const motes=new T.Points(g,material);motes.name='Backlit seed motes';motes.renderOrder=12;group.add(motes);
 return {group,layerCount:6,moteCount:100,maxWind_m_s:maxWind,at(t){if(!Number.isFinite(t))throw Error('Expected a finite time');time.value=t;},time:()=>time.value};
}
