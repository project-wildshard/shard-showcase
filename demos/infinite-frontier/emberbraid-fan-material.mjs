import {EMBERBRAID,EMBER_DESCENT,EMBER_TOWPATH,EMBER_QUARRY} from './emberbraid-fan-field.mjs';
const f=v=>v.toFixed(8),c=f(Math.cos(EMBERBRAID.yaw)),s=f(Math.sin(EMBERBRAID.yaw));
const geometry=`
 vec2 d0=worldP-vec2(${f(EMBERBRAID.x)},${f(EMBERBRAID.z)});
 vec2 q=vec2(dot(d0,vec2(${c},-${s})),dot(d0,vec2(${s},${c})));
 float terrace=207.*sin(q.x*.000716+.33)+121.*sin(q.x*.00169-1.24)+46.*sin(q.x*.00398+.10);
 float b0=q.y-terrace, bank=abs(b0);
 float province=(1.-smoothstep(10100.,12320.,abs(q.x)))*(1.-smoothstep(2328.,4310.,bank));
`;
const road=EMBER_DESCENT.slice(1).map((b,i)=>{
 const a=EMBER_DESCENT[i],ds=b.s-a.s,dv=b.v-a.v;
 return `{vec2 r=q-vec2(${f(a.s)},${f(a.v)}),e=vec2(${f(ds)},${f(dv)});
  vec2 m=r-e*clamp(dot(r,e)/${f(ds*ds+dv*dv)},0.,1.);line=min(line,dot(m,m));}`;
}).join('');
const towRoad=EMBER_TOWPATH.slice(1).map((b,i)=>{
 const a=EMBER_TOWPATH[i],ds=b.s-a.s,dv=b.v-a.v;
 return `{vec2 r=q-vec2(${f(a.s)},${f(a.v)}),e=vec2(${f(ds)},${f(dv)});
  vec2 m=r-e*clamp(dot(r,e)/${f(ds*ds+dv*dv)},0.,1.);track=min(track,dot(m,m));}`;
}).join('');
const quarryRoad=EMBER_QUARRY.slice(1).map((b,i)=>{
 const a=EMBER_QUARRY[i],ds=b.s-a.s,dv=b.v-a.v;
 return `{vec2 r=q-vec2(${f(a.s)},${f(a.v)}),e=vec2(${f(ds)},${f(dv)});
  vec2 m=r-e*clamp(dot(r,e)/${f(ds*ds+dv*dv)},0.,1.);road=min(road,dot(m,m));}`;
}).join('');
export const emberFanWater=`{
 vec2 worldP=p;${geometry}
 if(province>.001){
  float bars=.5+.5*sin(q.x*.032+q.y*.057-clock*.42+.62*sin(q.x*.086-q.y*.014));
  float turbid=.5+.5*sin(q.x*.00383-q.y*.011+clock*.135);
  vec3 flow=mix(vec3(.029,.124,.139),vec3(.178,.206,.143),turbid*.55);
  flow*=.95+.10*bars;
  flow=mix(flow,vec3(.30,.405,.430),f*.79);
  flow+=vec3(.69,.412,.26)*sun*.71;
  rgb=mix(rgb,flow,province);
 }
}`;
export function coatEmberFan(material){
 const prior=material.onBeforeCompile.bind(material),cache=material.customProgramCacheKey.bind(material);
 material.onBeforeCompile=shader=>{
  prior(shader);const key='#include <normal_fragment_maps>';
  shader.fragmentShader=shader.fragmentShader.replace(key,key+`
   {
    vec2 worldP=pFrontier.xz;
    if(abs(worldP.x-(${f(EMBERBRAID.x)}))<13520.&&abs(worldP.y-(${f(EMBERBRAID.z)}))<11420.){
     ${geometry}
     if(province>.001){
      vec3 x0=dFdx(frontierDerivativePosition()),y0=dFdy(frontierDerivativePosition());
      vec3 normal=normalize(cross(x0,y0)+vec3(0.,1.e-11,0.));
      float face=1.-smoothstep(.24,.79,abs(normal.y));
      float breadth=max(length(x0),length(y0)),pY=pFrontier.y;
      float macro=fBm(q*vec2(.0057,.011)+vec2(17.,67.));
      float cut=fBm(q*vec2(.044,.027)+vec2(3.,15.));
      float grain=mix(lsN(q*.83-49.),.5,smoothstep(.22,1.6,breadth));
      float tilt=pY+.063*q.y-.047*q.x+macro*11.9;
      float pack=(.25+.03*macro)*tilt+.65*sin(tilt*.185);
      float bands=.5+.5*sin(pack),thin=.5+.5*sin(pack*2.68+.84*cut);
      float plaster=mix(bands,.51,smoothstep(.3,2.18,fwidth(pack)));
      float oxidation=.47*macro+.26*plaster+.27*cut;
      vec3 oxide=mix(vec3(.179,.066,.043),vec3(.612,.300,.155),oxidation);
      vec3 ash=mix(vec3(.302,.236,.178),vec3(.647,.465,.289),.62*macro+.38*grain);
      vec3 clay=mix(ash,oxide,smoothstep(14.,64.,pY)*(.42+.56*face));
      float canyon=(1.-smoothstep(1350.,2040.,abs(q.x)))*smoothstep(455.,610.,-b0)*(1.-smoothstep(951.,1280.,-b0));
      float shaleBand=pY*.178+.14*q.y+.05*q.x+4.6*macro;
      float iron=.5+.5*sin(shaleBand+.59*sin(shaleBand*1.91));
      float incision=1.-abs(2.*fBm(q*vec2(.022,.039)+vec2(88.,16.))-1.);
      float mask=(.44+.56*face)*(.66+.34*smoothstep(60.,175.,pY));
      vec3 pillars=mix(vec3(.201,.071,.053),vec3(.621,.294,.164),.26+.44*iron+.30*macro);
      pillars*=1.-.44*smoothstep(.57,.92,incision)*mask;
      float ledge=smoothstep(.76,.97,iron)*(.24+.76*smoothstep(74.,233.,pY));
      pillars=mix(pillars,vec3(.643,.449,.289),ledge*.65);
      clay=mix(clay,pillars,canyon*.91);
      float shingle=lsN(q*vec2(1.92,2.13)+vec2(19.9,88.7));
      float fractures=smoothstep(.43,.84,fBm(q*vec2(.089,.118)+vec2(92.,29.)));
      float bankRock=(1.-smoothstep(.13,1.28,breadth))*smoothstep(440.,585.,-b0)*(1.-smoothstep(840.,995.,-b0));
      float chip=smoothstep(.70,.94,shingle)*(.27+.73*fractures)*(1.-face*.48);
      clay=mix(clay,mix(ash,oxide*.72,shingle*.62),bankRock*chip*.62);
      clay*=1.-bankRock*.32*fractures*(.31+.69*face);
      float slips=smoothstep(.77,.98,thin)*(.23+.77*face);
      clay=mix(clay,ash*.91,slips*.26);
      clay*=.84+.22*grain-.29*face*smoothstep(.59,.86,cut);
      vec3 sedge=mix(vec3(.142,.181,.086),vec3(.357,.334,.147),macro);
      clay=mix(clay,sedge,.56*smoothstep(15.,30.,pY)*(1.-smoothstep(38.,58.,pY))*smoothstep(.45,.75,cut)*(1.-face));
      float path=abs(q.y-(terrace+721.+73.*sin(q.x*.0014-.3)));
      clay=mix(clay,ash*.94,(1.-smoothstep(3.2,6.4,path))*smoothstep(-4700.,-4440.,q.x)*(1.-smoothstep(4300.,4570.,q.x)));
      if(q.x>-827.&&q.x<32.&&q.y>-106.&&q.y<905.){
       float line=777.;
       ${road}
       float dust=(1.-smoothstep(8.,33.,line))*(.84+.16*grain);
       clay=mix(clay,mix(ash,vec3(.660,.464,.277),.28+.15*grain),dust);
      }
      if(q.x> -1040.&&q.x< -745.&&q.y> -28.&&q.y<98.){
       float track=525.;${towRoad}
       float tread=1.-smoothstep(4.6,16.6,track);
       clay=mix(clay,mix(vec3(.248,.164,.102),vec3(.502,.344,.210),grain*.63+macro*.30),tread*.84);
      }
      if(q.x> -1274.&&q.x<652.&&q.y> -1050.&&q.y< -130.){
       float road=799.;${quarryRoad}
       float pathStone=(1.-smoothstep(14.,38.,road))*(.84+.16*grain);
       clay=mix(clay,mix(vec3(.277,.177,.121),vec3(.616,.426,.264),macro*.47+grain*.38),pathStone*.92);
      }
      float crowns=(1.-smoothstep(179.,525.,abs(q.x-7295.)))*smoothstep(744.,886.,b0)*(1.-smoothstep(1090.,1280.,b0));
      if(crowns>.001){
       float bedClock=(pY+.049*q.x-.116*b0)*.185;
       float seams=.5+.5*sin(bedClock+.56*sin(bedClock*2.5)+cut*.63);
       float rims=smoothstep(.81,.98,seams);
       float sip=smoothstep(.47,.90,1.-abs(2.*fBm(q*vec2(.096,.022)+vec2(114.,89.))-1.));
       vec3 sediment=mix(vec3(.252,.142,.105),vec3(.553,.345,.228),.35+.32*seams+.22*macro);
       vec3 chalkCap=mix(vec3(.387,.362,.301),vec3(.672,.620,.483),.45+.29*cut+.22*grain);
       float cap=smoothstep(172.,206.,pY+rims*8.+macro*12.);
       sediment=mix(sediment,chalkCap,cap*.95+rims*.045);
       sediment*=1.-.29*sip*face;
       clay=mix(clay,sediment,crowns*.95);
      }
      float gypsumV=mix(721.+73.*sin(q.x*.0014-.3),580.+28.*sin((q.x-9100.)*.0036)+11.*sin((q.x-9100.)*.011),
         smoothstep(4260.,8870.,q.x))+smoothstep(4680.,5150.,q.x)*(1.-smoothstep(8200.,8700.,q.x))*(23.*sin(q.x*.00321)+11.*sin(q.x*.0079));
      float gypsumD=abs(b0-gypsumV+.27*sin(q.x*.79)+.43*sin(q.x*.10));
      float gypsumRun=smoothstep(4255.,4410.,q.x)*(1.-smoothstep(8760.,8890.,q.x));
      float gypsumPaint=(1.-smoothstep(2.1,6.3,gypsumD))*gypsumRun;
      clay=mix(clay,mix(ash*.85,vec3(.497,.385,.255),.71+.19*cut),gypsumPaint*.94);
      float chalk=(1.-smoothstep(1250.,1840.,abs(q.x-9100.)))*smoothstep(342.,511.,b0)*(1.-smoothstep(1360.,1680.,b0));
      if(chalk>.001){
       float sediment=.48+.52*sin((pY+.077*q.x-.123*b0)*.29+4.4*macro);
       float sockets=1.-abs(2.*fBm(q*vec2(.088,.17)+vec2(59.,81.))-1.);
       vec3 white=mix(vec3(.282,.277,.233),vec3(.610,.562,.422),.62*sediment+.38*cut);
       white*=.89+.17*grain-.34*face*smoothstep(.48,.93,sockets);
       float lip=1.-smoothstep(3.9,8.4,abs(q.y-terrace-580.-28.*sin((q.x-9100.)*.0036)-11.*sin((q.x-9100.)*.011)));
       white=mix(white,ash*.88,lip*.76);
       clay=mix(clay,white,chalk*.94);
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,clay,province*.985);
      roughnessFactor=mix(roughnessFactor,.93-.14*(1.-smoothstep(8.7,14.,pY)),province);
     }
    }
   }
  `);
 };
 material.customProgramCacheKey=()=>cache()+':emberbraid-banded-oxide-gypsum-crowns';
}
