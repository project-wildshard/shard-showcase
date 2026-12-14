// Shared sky, haze and water-reflection colours. Travel does not reset
// the atmosphere: cloud x/z positions stay in absolute world space.
import * as T from 'three';

const regimes={
  ochre:{sky:'#37698c',horizon:'#c9b8ab',sunrise:'#f0a166',cloud:'#e1d7cc',under:'#8a859b',fog:'#9c9ba8',water:'#789990',cover:.39,heat:.25},
  skyreach:{sky:'#45678d',horizon:'#c2bfd0',sunrise:'#f6b37d',cloud:'#d8d7e4',under:'#81839d',fog:'#a4abc3',water:'#9ba8bc',cover:.49,heat:.18},
 valley:{sky:'#426d97',horizon:'#b3c5cf',sunrise:'#dfaf78',cloud:'#d5dbe0',under:'#8d9cac',fog:'#a0b7bf',water:'#8aaab8',cover:.44,heat:.08},
 rainwood:{sky:'#426575',horizon:'#9db6ad',sunrise:'#d2ad72',cloud:'#bdccbe',under:'#6b8583',fog:'#88a49f',water:'#7eaaa0',cover:.67,heat:.06},
 mountains:{sky:'#325784',horizon:'#b2c4ce',sunrise:'#edd7b4',cloud:'#e1e7eb',under:'#7c93a7',fog:'#a5bbc7',water:'#8cb1be',cover:.52,heat:.05},
 dunes:{sky:'#4f7698',horizon:'#dac4a4',sunrise:'#f0bc75',cloud:'#e6d7bd',under:'#a89e8b',fog:'#bfae90',water:'#aeb397',cover:.24,heat:.18},
 oasis:{sky:'#457c9c',horizon:'#bacfca',sunrise:'#e5ba80',cloud:'#dce6d4',under:'#909e88',fog:'#abc4b7',water:'#9bb7ac',cover:.31,heat:.13},
 fen:{sky:'#4f7b8d',horizon:'#c1cfc4',sunrise:'#ddba8c',cloud:'#d5e0cc',under:'#8faba1',fog:'#9ab5ab',water:'#91b1a4',cover:.53,heat:.10},
 rift:{sky:'#4d658b',horizon:'#b7afad',sunrise:'#e1aa6e',cloud:'#d3cbba',under:'#8f8fa4',fog:'#a6a6b2',water:'#8b94a9',cover:.44,heat:.13},
 coast:{sky:'#2c5076',horizon:'#beaaa3',sunrise:'#f2a36c',cloud:'#d3b9ae',under:'#776e85',fog:'#9d92a6',water:'#8e97ac',cover:.55,heat:.29},
 seaDay:{sky:'#366e98',horizon:'#b8cbd2',sunrise:'#e1c094',cloud:'#dfebec',under:'#8eaab5',fog:'#a3bdc1',water:'#97b8c9',cover:.37,heat:.08},
};

export function weatherFor(region,{coast=false,lateCoast=true,oasis=false,fold=false,rift=false,fen=false,desert=false}={}){
 let k='valley';
 if(region==='Skyshard Reach')k='skyreach';
 else if(region==='Ochre Fold')k='ochre';
 else if(coast||region==='Blackglass Coast')k=lateCoast?'coast':'seaDay';
 else if(oasis||region==='Brasswater Oasis')k='oasis';
 else if(fold||region==='Highfold Peaks'||region==='Whitecrown uplands')k='mountains';
 else if(fen||region==='Reedwater Fens')k='fen';
 else if(rift||region==='Sable Rift')k='rift';
 else if(desert||region==='Coralglass Dunes'||region==='Ochre waste')k='dunes';
 else if(region==='Rainwood watershed')k='rainwood';
 return {id:k,...regimes[k]};
}

export function makeFrontierWeatherSky(origin){
 const palette=weatherFor('Amber Vale');
 const uniforms={
  worldOrigin:{value:origin},wdClock:{value:0},surfaceSun:{value:new T.Vector3(-.5,.55,-.4).normalize()},
  worldEye:{value:new T.Vector3()},zenith:{value:new T.Color(palette.sky)},horizon:{value:new T.Color(palette.horizon)},
  sunlit:{value:new T.Color(palette.sunrise)},cloudLit:{value:new T.Color(palette.cloud)},cloudDark:{value:new T.Color(palette.under)},
  cover:{value:palette.cover},thermal:{value:palette.heat},cheap:{value:0}
 };
 const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms,vertexShader:`
  varying vec3 castDirection;
  void main(){castDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`
  varying vec3 castDirection;uniform vec3 surfaceSun,worldEye,zenith,horizon,sunlit,cloudLit,cloudDark;
  uniform vec2 worldOrigin;uniform float wdClock,cover,thermal,cheap;
  float skHash(vec2 q){vec3 p=fract(q.xyx*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
  float skN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(skHash(i),skHash(i+vec2(1.,0.)),f.x),mix(skHash(i+vec2(0.,1.)),skHash(i+1.),f.x),f.y);}
  float billow(vec2 p){
   vec2 a=vec2(skN(p*.38-28.1),skN(p*.38+72.3));
   return skN(p+a*.49)*.57+skN(p*2.23+5.23)*.25+skN(p*4.63-11.1)*.12+skN(p*9.2+39.5)*.06*(1.-cheap);
  }
  void main(){
   vec3 r=normalize(castDirection);float high=max(r.y,0.);
   float mu=max(dot(r,surfaceSun),0.),disc=smoothstep(.99962,.99992,mu);
   float haze=exp(-high*(2.6+thermal*2.2));
   float aureole=(.07+.12*thermal)*pow(mu,9.5)+.17*pow(mu,43.);
   vec3 ambient=mix(zenith*.77,horizon*1.38,haze);
   ambient+=sunlit*aureole*(.48+.62*haze)+sunlit*disc*2.47;
   vec2 g=worldEye.xz+worldOrigin;
   if(high>.009){
    vec2 drift=vec2(wdClock*.0056,-wdClock*.0028);
    vec2 base=(r.xz/(high+.132))*.77+g*.000285+drift;
    float coverage=.68-(cover*.33);
    float through=1.;
    vec3 accum=vec3(0.);
    for(int i=0;i<3;i++){
     if(i==2&&cheap>.5)continue;
     float layer=float(i);
     vec2 p=base*(1.0+layer*.27)+vec2(layer*58.73,layer*34.17);
     float thick=billow(p*1.215);
     float density=smoothstep(coverage+.025*layer,coverage+.183+.026*layer,thick);
     float sh=billow(p*1.215+surfaceSun.xz*.10);
     float edge=smoothstep(.017,.156,thick-sh)*(.40+.60*mu);
     float hazeAlpha=smoothstep(.016,.102,high)/(1.+.21*layer);
     float alpha=density*hazeAlpha*.84;
     vec3 bill=mix(cloudDark*.76,cloudLit*1.24,smoothstep(coverage,coverage+.22,thick));
     bill+=sunlit*.33*edge+sunlit*.21*pow(mu,3.0)*(1.-density);
     bill=mix(bill,horizon*1.21,haze*.47);
     accum+=through*bill*alpha;through*=1.-alpha;
    }
    ambient=ambient*(.24+.76*through)+accum*.86;
   }
   gl_FragColor=vec4(ambient,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 });
 const root=new T.Mesh(new T.SphereGeometry(3130,52,27),m);root.renderOrder=-10;
 let current=palette,last=0,initialized=false;
 const propertySlots={zenith:'sky',horizon:'horizon',sunlit:'sunrise',cloudLit:'cloud',cloudDark:'under'};
 const goals={};
 for(const [prop,key] of Object.entries(propertySlots))goals[prop]=new T.Color(palette[key]);
 const fog=new T.Color(palette.fog),fogTarget=new T.Color(palette.fog),reflection=new T.Color(palette.water),reflectionTarget=new T.Color(palette.water);
 const goalDirection=new T.Vector3();
 return {
  root,
  setLook(regime,direction) {
   current=regime;goalDirection.copy(direction).normalize();
   for(const [prop,key] of Object.entries(propertySlots))goals[prop].set(regime[key]);
   fogTarget.set(regime.fog);reflectionTarget.set(regime.water);
   if(!initialized){
    for(const p of Object.keys(goals))uniforms[p].value.copy(goals[p]);
    uniforms.surfaceSun.value.copy(goalDirection);
    fog.copy(fogTarget);reflection.copy(reflectionTarget);
    uniforms.cover.value=regime.cover;uniforms.thermal.value=regime.heat;initialized=true;
   }
  },
  frame(t,camera,light) {
   const dt=Math.max(0,Math.min(.3,t-last)),f=1.-Math.exp(-dt*.95);last=t;
   root.position.copy(camera.position);uniforms.worldEye.value.copy(camera.position);
   uniforms.wdClock.value=t;uniforms.cheap.value=+light;
   if(initialized){
    for(const p of Object.keys(goals))uniforms[p].value.lerp(goals[p],f);
    uniforms.surfaceSun.value.lerp(goalDirection,f).normalize();
    uniforms.cover.value=T.MathUtils.lerp(uniforms.cover.value,current.cover,f);
    uniforms.thermal.value=T.MathUtils.lerp(uniforms.thermal.value,current.heat,f);
    fog.lerp(fogTarget,f);reflection.lerp(reflectionTarget,f);
   }
  },
  current:()=>current,
  fog:()=>fog,
  reflection:()=>reflection
 };
}
