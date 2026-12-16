import * as T from 'three';

// Smoke is drawn as small crossed, softly shaded cards. Each puff starts
// at an actual flue, rises, expands in the breeze, and fades before reset.
export function makeHarborSmoke(vents,clock){
 const P=[],K=[],Q=[];
 const card=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];
 const bubbles=9;
 for(const [j,v] of vents.entries())for(let k=0;k<bubbles;k++){
  for(const cross of [0,1])for(const [x,y] of card){
   P.push(v.x,v.y,v.z);K.push(x,y,k/bubbles,cross);Q.push(j*.73+Math.sin(k*1.81)*.14,k);
  }
 }
 const g=new T.BufferGeometry()
  .setAttribute('position',new T.Float32BufferAttribute(P,3))
  .setAttribute('harborPuff',new T.Float32BufferAttribute(K,4))
  .setAttribute('harborVent',new T.Float32BufferAttribute(Q,2));
 const uniforms={...T.UniformsUtils.clone(T.UniformsLib.fog),time:clock};
 const m=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,fog:true,side:T.DoubleSide,
  vertexShader:`
   #include <fog_pars_vertex>
   attribute vec4 harborPuff;attribute vec2 harborVent;uniform float time;
   varying vec2 puv;varying float life;varying float lace;
   void main(){
    float u=fract(time*.26+harborPuff.z+harborVent.x);
    float random=.5+.5*sin(harborVent.x*11.3+harborVent.y*71.1);
    float sw=.24+u*(.84+.45*random);
    vec3 p=position+vec3(u*u*2.9+sin(u*3.82+harborVent.x)*u*.58,u*(5.0+random*.61),-.87*u*u+u*sin(u*5.73-time*.26+harborVent.x)*.56);
    p+=vec3(harborPuff.x*sw*(1.-harborPuff.w),harborPuff.y*sw*.69,harborPuff.x*sw*harborPuff.w);
    puv=harborPuff.xy;life=u;lace=harborVent.x+time*.23;
    vec4 mvPosition=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
   }
  `,fragmentShader:`
   #include <fog_pars_fragment>
   varying vec2 puv;varying float life;varying float lace;
   void main(){
    float profile=dot(puv,puv);
    float holes=.75+.25*sin(puv.x*5.+.7*cos(puv.y*5.2)+lace)*sin(puv.y*6.3-lace*.73);
    float hull=(1.-smoothstep(.10,.92,profile))*(1.-smoothstep(.54,1.,life));
    float width=smoothstep(0.,.09,life);
    vec3 pigment=mix(vec3(.34,.36,.35),vec3(.63,.64,.59),smoothstep(-.57,1.04,puv.y)*.49+life*.43);
    gl_FragColor=vec4(pigment,.20*hull*holes*width);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
   }
  `
 });
 const mesh=new T.Mesh(g,m);mesh.frustumCulled=false;mesh.renderOrder=11;
 return {mesh,count:vents.length,dispose(){g.dispose();m.dispose();}};
}
