import * as T from 'three';

// Visual only. All durations, center and radius come from the real Bellows
// state. The neutral ring at the game boundary stays in the base encounter.
export function createBellowsHeat(scene,radius){
 const group=new T.Group();group.name='Bellows pressure and cooling front';scene.add(group);
 const uniforms={
  charge:{value:0},stamp:{value:0},age:{value:1},after:{value:0},
 };
 const heat=new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  vertexShader:`varying vec2 vHeat;
   void main(){vHeat=(uv*2.-1.)*1.06;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 vHeat;
   uniform float charge,stamp,age,after;
   void main(){
    vec2 p=vHeat;
    float r=length(p),a=atan(p.y,p.x);
    float px=max(.001,length(fwidth(p))*.7);
    float bounds=1.-smoothstep(.975,1.0+px,r);
    float waves=.5+.5*sin(15.*r+3.*sin(5.*a)-stamp*4.1);
    float grain=.5+.5*sin(29.*p.x-23.*p.y+2.7*sin(17.*p.y)+stamp*1.4);
    float edge=smoothstep(.54+px,.90,r)*bounds;
    float tick=(1.-smoothstep(.17,.44,abs(fract(a*3.8197186+.5)-.5)))*edge;
    float ribbon=smoothstep(.03,.20,r)*(1.-smoothstep(.08,.31,abs(r-(.44+charge*.22))));
    float warning=bounds*(.055+.067*charge+.096*ribbon*waves+.068*grain*edge)+tick*(.11+.12*charge);
    float head=.11+.88*smoothstep(0.,.24,age);
    float crest=exp(-pow((r-head)/max(px,.034+age*.11),2.));
    float behind=exp(-pow((r-head*.68)/(.084+age*.17),2.));
    float motion=(crest*(.77+grain*.23)+behind*.27*waves)*bounds*pow(max(0.,1.-age/.42),1.37);
    float pulse=after*motion+(1.-after)*warning;
    vec3 fire=mix(vec3(.95,.115,.022),vec3(1.,.81,.38),clamp(.55*crest*after+.23*tick+.24*waves,0.,1.));
    gl_FragColor=vec4(fire,pulse*.83);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 const plane=new T.Mesh(new T.PlaneGeometry(radius*2.12,radius*2.12),heat);
 plane.rotation.x=-Math.PI*.5;plane.position.y=.034;plane.renderOrder=4;group.add(plane);
 const seeds=Array.from({length:40},(_,i)=>{
  const q=(i*73%97)/97;
  return [i*2.39996323,.4+q*.58,.038+q*.21,.78+(i*37%31)/70];
 });
 const geometry=new T.BufferGeometry(),positions=new Float32Array(seeds.length*3);
 const opacity=new Float32Array(seeds.length);
 const position=new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage);
 const alive=new T.BufferAttribute(opacity,1).setUsage(T.DynamicDrawUsage);
 geometry.setAttribute('position',position);geometry.setAttribute('alpha',alive);
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute float alpha;varying float vAlpha;
   void main(){
    vAlpha=alpha;
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(13./-p.z,1.2,5.5);
   }`,
  fragmentShader:`varying float vAlpha;
   void main(){
    float r=length(gl_PointCoord-.5), rim=1.-smoothstep(.09,.50,r);
    gl_FragColor=vec4(mix(vec3(1.,.24,.055),vec3(1.,.84,.49),rim),rim*vAlpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`
 });
 const scale=new T.Points(geometry,material);scale.frustumCulled=false;scale.renderOrder=5;group.add(scale);
 group.visible=false;
 return {
  group,
  update({origin,casting,time,progress=0,releaseAge=Infinity}){
   const release=!casting&&releaseAge>=0&&releaseAge<.42;
   group.visible=!!origin&&(casting||release);
   if(!group.visible){scale.visible=false;return;}
   group.position.set(origin.x,0,origin.z);
   uniforms.charge.value=T.MathUtils.clamp(progress,0,1);
   uniforms.stamp.value=time;
   uniforms.age.value=release?releaseAge:0;
   uniforms.after.value=release?1:0;
   scale.visible=release;
   if(release){
    for(let i=0;i<seeds.length;i++){
     const [a,reach,lift,life]=seeds[i],u=T.MathUtils.clamp(releaseAge/.38*life,0,1);
     const r=radius*reach*Math.min(1,.13+u*1.19),q=i*3;
     positions[q]=Math.cos(a)*r;
     positions[q+1]=.035+lift*4*u*(1-u);
     positions[q+2]=Math.sin(a)*r;
     opacity[i]=Math.max(0,(1-u)*(.25+.46*reach));
    }
    position.needsUpdate=true;alive.needsUpdate=true;
   }
  },
 };
}
