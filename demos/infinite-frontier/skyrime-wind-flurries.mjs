import * as T from 'three';
import {hash} from './world.mjs';
const SEED=867315,N=1250;
export const skyrimeFlurryCount=N;
export function buildSkyrimeWindFlurries(){
 const positions=[],salt=[];
 for(let i=0;i<N;i++){
  positions.push((hash(i,1,SEED)-.5)*118,(hash(i,2,SEED)-.5)*35,(hash(i,3,SEED)-.5)*118);
  salt.push(hash(i,7,SEED));
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setAttribute('dustSeed',new T.Float32BufferAttribute(salt,1));
 const uniforms={clock:{value:0},amount:{value:0},shoreDpr:{value:1}};
 const shader=new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,
  vertexShader:`
   attribute float dustSeed;uniform float clock,shoreDpr;varying float vFlake;
   void main(){
    vec3 p=position;
    float pulse=.61+.39*sin(clock*.19+position.z*.066+dustSeed*5.9);
    p.x=mod(p.x+59.+clock*(2.9+3.2*dustSeed)+7.2*sin(clock*.47+position.y*.22),118.)-59.;
    p.z=mod(p.z+59.-clock*(.87+1.12*dustSeed)+4.9*sin(clock*.31+position.x*.13),118.)-59.;
    p.y=mod(p.y+17.5-clock*(.34+.78*dustSeed)+pulse*2.1,35.)-17.5;
    vec4 view=modelViewMatrix*vec4(p,1.);
    float d=length(view.xyz);
    vFlake=(1.-smoothstep(29.,64.,d))*smoothstep(.88,2.4,d)*(.29+.45*dustSeed)*(.61+.39*pulse);
    gl_PointSize=clamp((23.+14.*dustSeed)*shoreDpr/max(1.,d),.57,4.7*shoreDpr);
    gl_Position=projectionMatrix*view;
   }`,
  fragmentShader:`
   uniform float amount;varying float vFlake;
   void main(){
    vec2 q=(gl_PointCoord-.5)*2.;q.y*=1.62;q.x+=q.y*.33;
    float core=1.-smoothstep(.12,.94,length(q));
    gl_FragColor=vec4(vec3(.74,.82,.89),core*vFlake*amount*.68);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 const mesh=new T.Points(g,shader);mesh.name='Wind-carried snow around Skyrime';mesh.frustumCulled=false;mesh.renderOrder=16;
 return {root:mesh,update(player,t,amount,dpr){mesh.position.set(player.x,player.y+7.2,player.z);uniforms.clock.value=t;uniforms.amount.value=amount;uniforms.shoreDpr.value=dpr;},
  status:()=>({particles:N,density:uniforms.amount.value,clock:uniforms.clock.value}),dispose(){g.dispose();shader.dispose();}};
}
