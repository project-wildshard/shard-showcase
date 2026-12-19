// Procedural density fields inside depth-tested, world-space boxes. The camera
// traces the actual volume; no sky photo, sprite, or stack of visible spheres.
const presets=[
 {name:'Wind-sheared bright morning ribbons',shade:0x889abb,lit:0xfff3e2,span:[[-10,8.5,-54,16,3.5,7],[12,11.3,-64,20,4.8,8],[0,14,-73,23,5.2,9]]},
 {name:'Soft shaded cumulus towers',shade:0x9faab7,lit:0xfff7df,span:[[-10,10.7,-55,18,10.5,10],[12,14,-65,22,9,13],[-31,12,-71,16,8,10]]},
 {name:'Pearlescent morning wisps and high crowns',shade:0xaebce3,lit:0xffeadf,span:[[-8,13.5,-41,17,8.5,10],[12,15.6,-62,24,8.8,13],[2,20,-75,25,7.9,11]]},
 {name:'Hard ink-era scalloped light and shade',shade:0xb9b2c9,lit:0xfff6d9,span:[[-9,7.9,-43,11,5,6],[3,10,-56,15,6,8],[18,10.8,-56,13,5.2,7]]}
];
const fields=[
 `
  p.x-=p.y*.48;
  float core=ell(p,vec3(-.10,-.19,.04),vec3(.78,.33,.53));
  for(int i=0;i<6;i++){ float t=float(i)/5.;
   float cx=-.64+t*1.19;
   core=min(core,ell(p,vec3(cx,.04+.20*sin(t*3.1)+.07*sin(t*12.+seed), .12*sin(4.*t+seed)),vec3(.27+.13*t,.26+.19*t,.39)));
  }
  core=min(core,ell(p,vec3(.41,-.30,.20),vec3(.52,.13,.24)));
  return core+(noise(p*vec3(9.,17.,8.))-.5)*.29+(noise(p*vec3(16.,42.,16.))-.5)*.065;
 `,
 `
  float core=ell(p,vec3(0.,-.25,.02),vec3(.75,.30,.62));
  for(int i=0;i<8;i++){float t=float(i)/7.;
   float x=-.65+1.3*t;
   float lift=.38*sin(t*3.14)+.13*sin(t*9.+seed);
   float radius=.32+.18*sin(t*4.4+seed*.2);
   core=smin(core,ell(p,vec3(x,lift-.08,.19*sin(8.*t+seed)),vec3(radius,.28+.25*sin(t*3.14),radius+.16)),.34);
  }
  return max(-p.y-.55,core)+(noise(p*12.)-.50)*.38+(noise(p*25.)-.50)*.16;
 `,
 `
  p.x-=p.y*.23;
  float core=ell(p,vec3(0.,-.30,.02),vec3(.85,.13,.44));
  core=smin(core,ell(p,vec3(-.32,-.12,.05),vec3(.53,.22,.49)),.27);
  core=smin(core,ell(p,vec3(-.21,.04,.11),vec3(.33,.37,.50)),.28);
  core=smin(core,ell(p,vec3(.07,.30,.01),vec3(.29,.38,.41)),.24);
  core=smin(core,ell(p,vec3(.36,-.02,-.04),vec3(.45,.32,.46)),.30);
  return core+(noise(p*vec3(10.,19.,13.))-.50)*.28+(noise(p*29.)-.50)*.16;
 `,
 `
  float core=ell(p,vec3(0.,-.26,.03),vec3(.83,.25,.54));
  for(int i=0;i<6;i++){float t=float(i)/5.;
   float cx=-.66+t*1.28;
   float size=.29+.12*sin(t*3.14)+.09*sin(t*12.+seed);
   core=smin(core,ell(p,vec3(cx,.32*sin(t*3.14)-.10,.07*sin(t*11.)),vec3(size,size*.94,size*1.30)),.13);
  }
  return max(-p.y-.46,core)+(noise(p*11.)-.5)*.10;
 `
];
const vertexShader=`
 varying vec3 surface;
 void main(){
  surface=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(surface,1.);
 }`;
function fragmentShader(i){return `
 varying vec3 surface;
 uniform vec3 center, halfSpan, shade, lit;
 uniform float seed;
 float hash(vec3 p){p=fract(p*.3183099+vec3(.17,.53,.73));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float noise(vec3 p){
  vec3 k=floor(p), f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(k),hash(k+vec3(1,0,0)),f.x),mix(hash(k+vec3(0,1,0)),hash(k+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(k+vec3(0,0,1)),hash(k+vec3(1,0,1)),f.x),mix(hash(k+vec3(0,1,1)),hash(k+vec3(1,1,1)),f.x),f.y),f.z);
 }
 float smin(float a,float b,float k){
  float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;
 }
 float ell(vec3 p,vec3 c,vec3 r){return length((p-c)/r)-1.;}
 float shape(vec3 p){${fields[i]}}
 float density(vec3 p) {
  return (1.-smoothstep(${i===3?'-.07,.035':'-.3,.14'},shape(p)));
 }
 void main(){
  vec3 ray=normalize(surface-cameraPosition);
  vec3 dir=ray/halfSpan;
  vec3 from=(cameraPosition-center)/halfSpan;
  vec3 inv=sign(dir)/max(abs(dir),vec3(.00001));
  vec3 lo=(-vec3(1.)-from)*inv,hi=(vec3(1.)-from)*inv;
  vec3 mn=min(lo,hi), mx=max(lo,hi);
  float a=max(0.,max(mn.x,max(mn.y,mn.z))),b=min(mx.x,min(mx.y,mx.z));
  if(b<=a)discard;
  float stride=(b-a)/24.;
  vec4 sum=vec4(0.);
  for(int j=0;j<24;j++){
   vec3 q=from+dir*(a+(float(j)+.5)*stride);
   float d=density(q);
   if(d<.005)continue;
   float trans=1.-exp(-d*stride*${[1.08,.96,1.11,2.8][i]});
   float shadow=(density(q+vec3(-.14,.29,.19))*.73+density(q+vec3(-.31,.54,.39))*.27);
   float light=clamp(.30+.59*q.y+.52*(1.-shadow),0.,1.);
   ${i===3?'light=.20+.44*step(.49,light)+.36*step(.74,light);':i===0?'light=mix(light,floor(light*5.)/4.,.28);':''}
   vec3 c=mix(shade,lit,clamp(light,0.,1.));
   sum.rgb+=(1.-sum.a)*trans*c;
   sum.a+=(1.-sum.a)*trans;
   if(sum.a>.995)break;
  }
  if(sum.a<.003)discard;
  gl_FragColor=vec4(sum.rgb/sum.a,sum.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`;
}
export function addStudyClouds(T,scene,i){
 const p=presets[i],b=new T.BoxGeometry(1,1,1);
 for(const [k,[x,y,z,w,h,d]] of p.span.entries()){
  const c=new T.Vector3(x,y,z);
  const m=new T.ShaderMaterial({vertexShader,fragmentShader:fragmentShader(i),
    transparent:true,depthWrite:false,uniforms:{center:{value:c},halfSpan:{value:new T.Vector3(w*.5,h*.5,d*.5)},
    shade:{value:new T.Color(p.shade)},lit:{value:new T.Color(p.lit)},seed:{value:1.7+k*2.03}}});
  const o=new T.Mesh(b,m);o.position.copy(c);o.scale.set(w,h,d);
  o.name=p.name+' | world volume '+(k+1);scene.add(o);
 }
}
