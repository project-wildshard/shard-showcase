// Shared sky, haze and water-reflection colours. Travel does not reset
// the atmosphere: cloud x/z positions stay in absolute world space.
import * as T from 'three';

const regimes={
 frostglass:{sky:'#275c87',horizon:'#b9c0bf',sunrise:'#ffb577',cloud:'#f3e6d7',under:'#5a7798',fog:'#91aab9',water:'#427d86',cover:.23,heat:.020},
 frostLast:{sky:"#334969",horizon:"#d3a989",sunrise:"#ffc17c",cloud:"#efc5a6",under:"#716587",fog:"#8d8caa",water:"#687780",cover:.36,heat:.076},
 thunderglass:{sky:'#26486e',horizon:'#a8bac4',sunrise:'#ffdda4',cloud:'#e2e9e5',under:'#597182',fog:'#9eafbd',water:'#7ca3b5',cover:.53,heat:.023},
 morrow:{sky:'#244b67',horizon:'#acb7a8',sunrise:'#ffce94',cloud:'#e5d8bf',under:'#52697b',fog:'#889d9d',water:'#608890',cover:.39,heat:.061},
 ember:{sky:'#2b5571',horizon:'#d8bbaa',sunrise:'#ffad74',cloud:'#e6c8af',under:'#7f8c9e',fog:'#aa9e9a',water:'#789598',cover:.31,heat:.19},
 outerNacre:{sky:'#28587b',horizon:'#d1beb1',sunrise:'#ffbf86',cloud:'#e8d9c6',under:'#5a7189',fog:'#afadb1',water:'#779ba8',cover:.37,heat:.07},
 nacre:{sky:'#3676a0',horizon:'#bfd4d2',sunrise:'#fff1ba',cloud:'#f7eee3',under:'#879fa8',fog:'#a9c1c5',water:'#82afae',cover:.29,heat:.034},
 veilbreak:{sky:'#3e6890',horizon:'#c1bfbd',sunrise:'#ffe1ad',cloud:'#eedacc',under:'#8790aa',fog:'#afa4a3',water:'#947d78',cover:.19,heat:.083},
 opalSun:{sky:'#2879a5',horizon:'#b6d9e1',sunrise:'#ffe7af',cloud:'#f9f5dc',under:'#a6bbcf',fog:'#b8d4d4',water:'#a9d7d3',cover:.26,heat:.038},
 kestrelDawn:{sky:'#255b88',horizon:'#e9b98b',sunrise:'#ffd391',cloud:'#f2d6be',under:'#8093b5',fog:'#a3b2c0',water:'#85a4b3',cover:.31,heat:.046},
 cloudroot:{sky:'#3c6d87',horizon:'#bccec5',sunrise:'#f1d4a1',cloud:'#d9e7dd',under:'#84999a',fog:'#a8c2b1',water:'#8eaeb0',cover:.57,heat:.025},
 ashwind:{sky:'#326386',horizon:'#c0c9c3',sunrise:'#ffd090',cloud:'#e8e5d3',under:'#8b97a1',fog:'#adc0c1',water:'#9db4b0',cover:.31,heat:.08},
 glassrise:{sky:'#28587d',horizon:'#afc8cf',sunrise:'#ffcca0',cloud:'#f0ded0',under:'#848fa8',fog:'#8da9ba',water:'#6d9caf',cover:.23,heat:.085},
 fernbreak:{sky:'#285c88',horizon:'#b6ccc4',sunrise:'#ffd19b',cloud:'#eef0df',under:'#738e9f',fog:'#94b1ad',water:'#86b2ae',cover:.39,heat:.07},
  windward:{sky:'#326d9c',horizon:'#adc9cb',sunrise:'#ffc58f',cloud:'#e1e7dc',under:'#8ea4ac',fog:'#90b5b8',water:'#7cabb5',cover:.27,heat:.09},
  dolomite:{sky:'#3a6693',horizon:'#bcc6d2',sunrise:'#ffd4a0',cloud:'#e9e4db',under:'#8b91a8',fog:'#a5adbe',water:'#9bb7c4',cover:.32,heat:.13},
  ochre:{sky:'#37698c',horizon:'#c9b8ab',sunrise:'#f0a166',cloud:'#e1d7cc',under:'#8a859b',fog:'#9c9ba8',water:'#789990',cover:.39,heat:.25},
  skyreach:{sky:'#45678d',horizon:'#c2bfd0',sunrise:'#f6b37d',cloud:'#d8d7e4',under:'#81839d',fog:'#a4abc3',water:'#9ba8bc',cover:.49,heat:.18},
 valley:{sky:'#426d97',horizon:'#b3c5cf',sunrise:'#dfaf78',cloud:'#d5dbe0',under:'#8d9cac',fog:'#a0b7bf',water:'#8aaab8',cover:.44,heat:.08},
 rainwood:{sky:'#426575',horizon:'#9db6ad',sunrise:'#d2ad72',cloud:'#bdccbe',under:'#6b8583',fog:'#88a49f',water:'#7eaaa0',cover:.67,heat:.06},
 mountains:{sky:'#325784',horizon:'#b2c4ce',sunrise:'#edd7b4',cloud:'#e1e7eb',under:'#7c93a7',fog:'#a5bbc7',water:'#8cb1be',cover:.52,heat:.05},
 russet:{sky:'#396d99',horizon:'#d9c4a9',sunrise:'#ffc783',cloud:'#eadfd2',under:'#90869c',fog:'#b7a6a1',water:'#b1a499',cover:.35,heat:.23},
 dunes:{sky:'#4f7698',horizon:'#dac4a4',sunrise:'#f0bc75',cloud:'#e6d7bd',under:'#a89e8b',fog:'#bfae90',water:'#aeb397',cover:.24,heat:.18},
 oasis:{sky:'#457c9c',horizon:'#bacfca',sunrise:'#e5ba80',cloud:'#dce6d4',under:'#909e88',fog:'#abc4b7',water:'#9bb7ac',cover:.31,heat:.13},
 ashlight:{sky:'#4e577b',horizon:'#c6a795',sunrise:'#ffc080',cloud:'#d3c2bf',under:'#7c7089',fog:'#a39298',water:'#91808f',cover:.48,heat:.25},
 fenbreak:{sky:'#4f7488',horizon:'#b6c6b9',sunrise:'#ffcd91',cloud:'#d5decf',under:'#70838a',fog:'#a2b9ad',water:'#829d9b',cover:.67,heat:.11},
 fen:{sky:'#4f7b8d',horizon:'#c1cfc4',sunrise:'#ddba8c',cloud:'#d5e0cc',under:'#8faba1',fog:'#9ab5ab',water:'#91b1a4',cover:.53,heat:.10},
 rift:{sky:'#4d658b',horizon:'#b7afad',sunrise:'#e1aa6e',cloud:'#d3cbba',under:'#8f8fa4',fog:'#a6a6b2',water:'#8b94a9',cover:.44,heat:.13},
 coast:{sky:'#2c5076',horizon:'#beaaa3',sunrise:'#f2a36c',cloud:'#d3b9ae',under:'#776e85',fog:'#9d92a6',water:'#8e97ac',cover:.55,heat:.29},
 seaDay:{sky:'#366e98',horizon:'#b8cbd2',sunrise:'#e1c094',cloud:'#dfebec',under:'#8eaab5',fog:'#a3bdc1',water:'#97b8c9',cover:.37,heat:.08},
};

export function weatherFor(region,{coast=false,lateCoast=true,oasis=false,fold=false,rift=false,fen=false,desert=false,blueHour=false,russet=false,fenbreak=false,ashlight=false,dolomite=false,windward=false,fernbreak=false,glassrise=false,ashwind=false,cloudroot=false,kestrelDawn=false,opalSun=false,veilbreak=false,nacre=false,outerCopper=0,morrow=false,ember=false,thunderglass=false,frostglass=false,frostCopper=false}={}){
 let k='valley';
 if(frostglass||region==='Frostglass Inlet')k='frostglass';
 else if(thunderglass||region==='Thunderglass Basin')k='thunderglass';
 else if(ember||region==='Emberbraid Fan')k='ember';
 else if(morrow||region==='Morrowpine Basin')k='morrow';
 else if(nacre||region==='Nacre Sound')k='nacre';
 else if(veilbreak||region==='Veilbreak Escarpment')k='veilbreak';
 else if(opalSun)k='opalSun';
 else if(kestrelDawn)k='kestrelDawn';
 else if(cloudroot)k='cloudroot';
 else if(ashwind)k='ashwind';
 else if(glassrise)k='glassrise';
 else if(fernbreak)k='fernbreak';
 else if(windward)k='windward';
 else if(dolomite)k='dolomite';
 else if(ashlight)k='ashlight';
 else if(fenbreak)k='fenbreak';
 else if(russet)k='russet';
 else if(region==='Skyshard Reach')k='skyreach';
 else if(region==='Ochre Fold')k='ochre';
 else if(coast||region==='Blackglass Coast')k=lateCoast?'coast':'seaDay';
 else if(oasis||region==='Brasswater Oasis')k='oasis';
 else if(fold||region==='Highfold Peaks'||region==='Whitecrown uplands')k='mountains';
 else if(fen||region==='Reedwater Fens')k='fen';
 else if(rift||region==='Sable Rift')k='rift';
 else if(desert||region==='Coralglass Dunes'||region==='Ochre waste')k='dunes';
 else if(region==='Rainwood watershed')k='rainwood';
 const base={id:k,foldClouds:k==="frostglass"&&frostCopper,...(k==="frostglass"&&frostCopper?regimes.frostLast:regimes[k]),blue:0,aurora:0};
 if(!blueHour){
  if(k!=='nacre'||outerCopper<=.001)return base;
  const distance=Math.min(1,Math.max(0,outerCopper)),far=regimes.outerNacre;
  const blend={...base,id:distance>.49?'outer-nacre':'nacre'};
  for(const x of ['sky','horizon','sunrise','cloud','under','fog','water'])
   blend[x]=new T.Color(base[x]).lerp(new T.Color(far[x]),distance).getHexString();
  for(const x of ['sky','horizon','sunrise','cloud','under','fog','water'])blend[x]='#'+blend[x];
  blend.cover=base.cover+(far.cover-base.cover)*distance;
  blend.heat=base.heat+(far.heat-base.heat)*distance;
  return blend;
 }
 const cold=k==='mountains'||k==='skyreach'||k==='thunderglass';
 return {...base,id:k+'-blue',sky:cold?'#1d3456':'#203551',horizon:cold?'#5a6e9e':'#65788b',
  sunrise:'#94a9d0',cloud:'#778dac',under:'#374d72',fog:cold?'#4d6281':'#52657c',
  water:cold?'#506682':'#596d84',cover:base.cover*.64,heat:base.heat*.19,blue:1,aurora:cold?.94:0};
}

export function makeFrontierWeatherSky(origin,{frostVolume=true}={}){
 const palette=weatherFor('Amber Vale');
 const uniforms={
  worldOrigin:{value:origin},wdClock:{value:0},surfaceSun:{value:new T.Vector3(-.5,.55,-.4).normalize()},
  worldEye:{value:new T.Vector3()},zenith:{value:new T.Color(palette.sky)},horizon:{value:new T.Color(palette.horizon)},
  sunlit:{value:new T.Color(palette.sunrise)},cloudLit:{value:new T.Color(palette.cloud)},cloudDark:{value:new T.Color(palette.under)},
  cover:{value:palette.cover},thermal:{value:palette.heat},frostSky:{value:0},frostVolume:{value:frostVolume?1:0},foldClouds:{value:0},cheap:{value:0},blue:{value:0},aurora:{value:0}
 };
 const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms,vertexShader:`
  varying vec3 castDirection;
  void main(){castDirection=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`
  varying vec3 castDirection;uniform vec3 surfaceSun,worldEye,zenith,horizon,sunlit,cloudLit,cloudDark;
  uniform vec2 worldOrigin;uniform float wdClock,cover,thermal,cheap,blue,aurora,frostSky,frostVolume,foldClouds;
  float skHash(vec2 q){vec3 p=fract(q.xyx*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
  float skN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(skHash(i),skHash(i+vec2(1.,0.)),f.x),mix(skHash(i+vec2(0.,1.)),skHash(i+1.),f.x),f.y);}
  float billow(vec2 p){
   vec2 a=vec2(skN(p*.38-28.1),skN(p*.38+72.3));
   return skN(p+a*.49)*.57+skN(p*2.23+5.23)*.25+skN(p*4.63-11.1)*.12+skN(p*9.2+39.5)*.06*(1.-cheap);
  }
  float frostCloudDensity(vec3 p,float coarse){
   vec2 drift=vec2(wdClock*.0044,-wdClock*.0026);
   vec2 uv=p.xz*.00128+drift;
   vec2 warp=vec2(skN(uv*.84+13.1),skN(uv*.72-8.7))-.5;
   uv+=warp*.33;
   float wet=skN(uv*.44+34.3),packet=skN(uv+vec2(41.3,-12.4)+vec2(p.y*.0014,-p.y*.00034));
   float cell=skN(uv*2.36+vec2(14.*coarse,-12.7)+vec2(p.y*.0039,-p.y*.0021));
   float rib=skN(uv*5.05+vec2(-8.3,15.7)-vec2(p.y*.0049,p.y*.0056));
   float room=(.59*packet+.29*cell+.10*rib+.17*wet)-.038;
   float foot=439.+177.*(wet-.5),cap=818.+151.*(packet-.48);
   float edge=smoothstep(foot,foot+78.,p.y)*(1.-smoothstep(cap-93.,cap,p.y));
   return smoothstep(.54,.78,room)*edge;
  }
  void main(){
   vec3 r=normalize(castDirection);float high=max(r.y,0.);
   float mu=max(dot(r,surfaceSun),0.),disc=smoothstep(.99962,.99992,mu);
   float haze=exp(-high*(2.6+thermal*2.2));
   float aureole=(.07+.12*thermal)*pow(mu,9.5)+.17*pow(mu,43.);
   vec3 ambient=mix(zenith*.77,horizon*1.38,haze);
   ambient+=sunlit*aureole*(.48+.62*haze)+sunlit*disc*2.47;
   vec2 g=worldEye.xz+worldOrigin;float clearAir=1.;
   if(high>.009&&(frostVolume<.5||frostSky<.99)){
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
    ambient=ambient*(.24+.76*through)+accum*.86;clearAir=through;
   }
   if(frostSky>.002&&high>.006&&frostVolume<.5){
    // A separate moving sea-cloud deck: elongated streets, dark lower
    // roll and sunlight on the broken upwind lip.
    vec2 axis=vec2(dot(r.xz,vec2(.736,-.677)),dot(r.xz,vec2(.677,.736)));
    float deckThrough=1.;
    vec3 deckSum=vec3(0.);
    for(int level=0;level<2;level++){
     if(level==1&&cheap>.5)continue;
     float z=float(level);
     vec2 gP=axis/max(.055,high+.031)*vec2(.91,2.48)*(1.+.28*z)+
      g*.000205+vec2(wdClock*.0062+z*27.38,-wdClock*.0045+z*18.36);
     float warp=skN(gP*vec2(.44,1.42)+25.1)-.47;
     gP.y+=.73*warp;
     float body=billow(gP+vec2(-.81,0.))+skN(gP*vec2(2.47,1.90)+31.)*.083;
     float toward=billow(gP+vec2(.11,-.18));
     float edge=clamp((body-toward)*3.23+.09,0.,1.);
     float density=smoothstep(.566+.04*z,.725+.04*z,body);
     float band=1.-smoothstep(.15+.10*z,.58+.036*z,high);
     float low=smoothstep(.010,.058,high);
     float f=density*band*low*(.67-.19*z);
     vec3 shadow=mix(vec3(.085,.147,.193), cloudDark*.75,.44);
     vec3 lit=mix(cloudLit*1.33,sunlit*1.03,.13+.36*mu);
     vec3 vapor=mix(shadow,lit,smoothstep(.57,.81,body)*.66+edge*.30);
     vapor=mix(vapor,horizon*1.29,exp(-high*10.2)*.70);
     deckSum+=deckThrough*vapor*f;
     deckThrough*=1.-f;
    }
    vec3 bias=mix(vec3(.102,.230,.359),vec3(.312,.479,.566),exp(-high*16.));
    vec3 cold=mix(ambient,bias,.29*clearAir);
    ambient=mix(ambient,cold*(.15+.85*deckThrough)+deckSum,clamp(frostSky,0.,1.)*.91);
    clearAir*=deckThrough;
   }
   if(frostVolume>.5&&frostSky>.002&&high>.009){
    // Mid-altitude lobes have parallax, finite depth, a lit upper flank and
    // cool bases; a separate low haze sheet keeps the waterline continuous.
    float start=max(0.,(355.-worldEye.y)/max(.009,high));
    float end=min(13500.,(866.-worldEye.y)/max(.009,high));
    float mn=mix(mix(9.,5.,step(.5,cheap)),mix(13.,6.,step(.5,cheap)),foldClouds),stride=max(0.,end-start)/mn;
    float shift=mix(.535,.20+.60*skN(r.xz*22.+18.7),foldClouds);
    float transmission=1.;vec3 incoming=vec3(0.);
    if(end>start)for(int k=0;k<13;k++){
     if(float(k)>=mn||transmission<.031)break;
     float s=start+(float(k)+shift)*stride;
     vec3 sampleP=vec3(g.x,worldEye.y,g.y)+r*s;
     float d=frostCloudDensity(sampleP,0.);
     if(d>.016){
      float sunFog=frostCloudDensity(sampleP+surfaceSun*108.,0.);
      float floor=smoothstep(432.,754.,sampleP.y);
      float scatter=exp(-2.9*sunFog)*(.57+.43*floor);
      float a=1.-exp(-d*min(stride,490.)*mix(.0068,.0063,foldClouds));
      vec3 cool=cloudDark*.83,white=cloudLit*1.32+sunlit*.20*pow(mu,5.);
      vec3 sampleLight=mix(cool,white,.27+.68*scatter);
      sampleLight=mix(sampleLight,horizon*1.29,.49*(1.-exp(-s*.000158)));
      incoming+=transmission*sampleLight*a;
      transmission*=1.-a;
     }
    }
    float low=1.-smoothstep(.025,.231,high);
    vec3 seaAir=mix(ambient*vec3(.92,.99,1.05),horizon*1.31,low*.30);
    vec3 slab=seaAir*transmission+incoming;
    ambient=mix(ambient,slab,frostSky*(.80+.20*smoothstep(.022,.115,high)));
    clearAir*=transmission;
   }
   if(blue>.003&&high>.026){
    float az=atan(r.x,r.z);
    float moon=smoothstep(.99965,.99989,dot(r,normalize(vec3(-.255,.425,.863))));
    float halo=pow(max(0.,dot(r,normalize(vec3(-.255,.425,.863)))),34.);
    ambient+=blue*clearAir*vec3(.62,.74,1.)*(.14*halo+moon*.72);
    vec2 cel=vec2(az,asin(high))*vec2(284.,218.);
    vec2 ci=floor(cel),ctr=fract(cel)-.5;
    float seed=skHash(ci),stars=(1.-smoothstep(.048,.192,length(ctr)))*smoothstep(.982,.9995,seed);
    ambient+=vec3(.35,.57,.81)*stars*smoothstep(.075,.29,high)*clearAir*blue;
    if(aurora>.002){
     float wave=.295+.066*sin(az*2.73+wdClock*.075)+.043*sin(az*6.04-wdClock*.050);
     float hemi=smoothstep(.04,.42,.78+.69*cos(az-2.12));
     float curtain=high-wave;
     float filaments=.56+.27*sin(az*91.+4.1*sin(az*5.1+wdClock*.18))+.14*sin(az*238.+high*26.);
     float light=exp(-max(curtain,0.)*7.9)*smoothstep(-.017,.021,curtain)*(1.-smoothstep(.22,.38,curtain));
     float second=exp(-max(curtain-.072,0.)*15.2)*smoothstep(.064,.097,curtain)*smoothstep(.30,.64,skN(vec2(az*10.8,wdClock*.06)));
     vec3 ribbon=mix(vec3(.038,.34,.232),vec3(.103,.209,.356),smoothstep(.018,.252,curtain));
     ambient+=(ribbon*light*filaments+vec3(.082,.20,.28)*second*.62)*hemi*aurora*clearAir*.84;
    }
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
   uniforms.foldClouds.value=regime.foldClouds?1:0;
   for(const [prop,key] of Object.entries(propertySlots))goals[prop].set(regime[key]);
   fogTarget.set(regime.fog);reflectionTarget.set(regime.water);
   if(!initialized){
    for(const p of Object.keys(goals))uniforms[p].value.copy(goals[p]);
    uniforms.surfaceSun.value.copy(goalDirection);
    fog.copy(fogTarget);reflection.copy(reflectionTarget);
    uniforms.cover.value=regime.cover;uniforms.thermal.value=regime.heat;uniforms.frostSky.value=regime.id==='frostglass'?1:0;uniforms.blue.value=regime.blue??0;uniforms.aurora.value=regime.aurora??0;initialized=true;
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
    uniforms.frostSky.value=T.MathUtils.lerp(uniforms.frostSky.value,current.id==='frostglass'?1:0,f);
    uniforms.blue.value=T.MathUtils.lerp(uniforms.blue.value,current.blue??0,f);
    uniforms.aurora.value=T.MathUtils.lerp(uniforms.aurora.value,current.aurora??0,f);
    fog.lerp(fogTarget,f);reflection.lerp(reflectionTarget,f);
   }
  },
  current:()=>current,
  coastalSky:()=>uniforms.frostSky.value,
  coastalVolume:()=>!!uniforms.frostVolume.value&&uniforms.frostSky.value>.5,
  fog:()=>fog,
  reflection:()=>reflection
 };
}
