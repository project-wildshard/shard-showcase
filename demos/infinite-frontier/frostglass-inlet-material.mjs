import {FROSTGLASS,COLDWATER_WAY} from './frostglass-inlet-field.mjs';
const fmt=x=>x.toFixed(7),c=fmt(Math.cos(FROSTGLASS.yaw)),s=fmt(Math.sin(FROSTGLASS.yaw));
const coldWay=COLDWATER_WAY.filter((_,i)=>i%4===0||i===COLDWATER_WAY.length-1);
const coldSlip=coldWay.slice(1).map((b,i)=>{
 const a=coldWay[i],u=b[0]-a[0],v=b[1]-a[1],q=u*u+v*v;
 return `{vec2 dx=m-vec2(${fmt(a[0])},${fmt(a[1])}),ee=vec2(${fmt(u)},${fmt(v)});vec2 rr=dx-ee*clamp(dot(dx,ee)/${fmt(q)},0.,1.);lane=min(lane,dot(rr,rr));}`;
}).join('');
export function coatFrostglass(material){
 const old=material.onBeforeCompile.bind(material),cache=material.customProgramCacheKey.bind(material);
 material.onBeforeCompile=shader=>{
  old(shader);
  const q='#include <normal_fragment_maps>';
  shader.fragmentShader=shader.fragmentShader.replace(q,q+`
   {
    vec2 d=pFrontier.xz-vec2(${fmt(FROSTGLASS.x)},${fmt(FROSTGLASS.z)});
    if(abs(d.x)<6470.&&abs(d.y)<6170.){
     vec2 m=vec2(dot(d,vec2(${c},-${s})),dot(d,vec2(${s},${c})));
     float fade=(1.-smoothstep(2760.,5390.,abs(m.x)))*(1.-smoothstep(1780.,3460.,abs(m.y)));
     if(fade>.003){
      vec3 gX=dFdx(frontierDerivativePosition()),gY=dFdy(frontierDerivativePosition());
      float slope=1.-smoothstep(.23,.79,abs(normalize(cross(gX,gY)+vec3(0.,1.e-11,0.)).y));
      float y=pFrontier.y,rough=fBm(m*vec2(.053,.081)+vec2(13.,32.)),f=max(length(gX),length(gY));
      float backdrop=fBm(m*vec2(.0063,.0112)+vec2(42.,83.)),grit=mix(lsN(m*1.37+28.),.52,smoothstep(.16,1.4,f));
      float ribbon=y*.154+m.y*.141+m.x*.071+rough*1.65;
      float seams=.5+.5*cos(ribbon+.53*sin(ribbon*2.61));
      float str=1.-abs(2.*fBm(m*vec2(.071,.025)+vec2(82.,7.))-1.);
      vec3 iron=mix(vec3(.083,.157,.170),vec3(.398,.441,.444),.26+.31*backdrop+.27*seams);
      iron=mix(iron,vec3(.63,.549,.415),.51*smoothstep(.89,.988,seams)*slope);
      iron*=1.-.28*slope*smoothstep(.48,.95,str);
      float breakup=fBm(vec2(m.x*.026+m.y*.009,y*.070+m.y*.012));
      float broadJoint=1.-abs(2.*fBm(vec2(m.x*.062+m.y*.031+y*.009,m.y*.078+y*.016))-1.);
      float beds=y*.219+m.x*.071-m.y*.093+5.1*breakup+.94*sin(y*.058+m.x*.037);
      float terrace=mix(.49,.5+.5*cos(beds+.26*cos(beds*2.11)),1.-smoothstep(.31,1.37,fwidth(beds)));
      float fracture=1.-abs(2.*fBm(m*vec2(.064,.030)+vec2(y*.016,-y*.043))-1.);
      iron*=1.-.40*smoothstep(.55,.92,fracture)*slope;
      iron=mix(iron,mix(vec3(.096,.132,.154),vec3(.473,.465,.383),terrace*.36+.30*breakup+.26*backdrop),.64*slope);
      iron*=1.-.26*smoothstep(.57,.95,broadJoint)*slope;
      iron=mix(iron,vec3(.648,.569,.416),.33*smoothstep(.92,.99,terrace)*slope*smoothstep(.42,.69,breakup));
      vec3 tundra=mix(vec3(.118,.199,.160),vec3(.401,.435,.297),.36+.31*rough+.20*grit);
      vec3 rock=mix(tundra,iron,.28+.58*slope);
      float wet=1.-smoothstep(8.1,15.3,y);
      rock=mix(rock,vec3(.070,.150,.147)*(.79+.28*grit+.25*rough),wet*.83);
      float shell=exp(-pow((y-(13.2+4.2*backdrop))/3.5,2.));
      rock=mix(rock,vec3(.391,.419,.376)*(.85+.24*grit),shell*(1.-slope*.8)*.87);
      float shoulder=159.*sin(m.x*.00145)+112.*sin(m.x*.00381+.41)-1210.-125.*sin(m.x*.00196-2.1)-75.*cos(m.x*.00412);
      float tread=1.-smoothstep(2.7,7.,abs(m.y-shoulder+.48*sin(m.x*.077)));
      tread*=smoothstep(-1470.,-1210.,m.x)*(1.-smoothstep(750.,1000.,m.x));
      rock=mix(rock,vec3(.381,.402,.317)*(.73+.26*rough+.20*grit),tread*.95);
      if(m.x>269.&&m.x<706.&&m.y>-937.&&m.y<-647.){
       float lane=476.;${coldSlip}
       float mark=1.-smoothstep(3.8,43.,lane);
       rock=mix(rock,mix(vec3(.224,.276,.239),vec3(.452,.507,.426),.41*rough+.31*grit),mark*.94);
      }
      // A three-scale gravel and scrub mosaic belongs to the dry shore,
      // not a giant seamless neutral surface beneath the foreground.
      float bank=(smoothstep(375.,482.,m.x)*(1.-smoothstep(676.,764.,m.x))*
        smoothstep(-905.,-827.,m.y)*(1.-smoothstep(-658.,-611.,m.y)))*
        smoothstep(7.6,12.6,y)*(1.-smoothstep(41.,51.,y))*(1.-smoothstep(.46,.82,slope));
      if(bank>.001){
       float mottled=fBm(m*vec2(.215,.146)+vec2(8.1,6.4));
       float fresh=fBm(m*vec2(.583,.412)+vec2(41.,95.));
       float stone=mix(lsN(m*vec2(7.3,9.4)+vec2(12.,48.)),.53,smoothstep(.046,.24,f));
       float cluster=smoothstep(.34,.72,mottled+.15*rough);
       vec3 shingle=mix(vec3(.168,.189,.164),vec3(.429,.412,.312),.44*mottled+.24*fresh+.26*stone);
       vec3 moss=mix(vec3(.130,.209,.119),vec3(.412,.427,.237),.59*fresh+.26*stone);
       shingle=mix(shingle,moss,cluster*.76);
       rock=mix(rock,shingle,bank*.94);
      }
      // Needle sits on slanting marine shale. Slope, dampness and
      // small bedding breaks determine the map, not camera distance or tiles.
      vec2 nd=m-vec2(686.,-39.);
      float needle=(1.-smoothstep(.66,1.25,length(nd/vec2(128.,87.))))*smoothstep(8.9,12.7,y)*(1.-smoothstep(122.,157.,y));
      if(needle>.002){
       vec2 sk=vec2(m.x*.093+m.y*.082,y*.109+m.y*.071);
       float puzzle=fBm(sk+17.1),oxide=fBm(sk*.38+vec2(51.3,9.4));
       float slip=y*.62+m.x*.14+m.y*.30+(puzzle-.5)*3.;
       float layer=mix(.5,.5+.5*cos(slip+.33*cos(slip*1.975)),1.-smoothstep(.24,1.64,fwidth(slip)));
       float vertical=1.-abs(2.*fBm(vec2(m.x*.105+y*.062,m.y*.081-y*.012))-1.);
       float micro=mix(.5,lsN(sk*16.+33.),1.-smoothstep(.12,1.13,f));
       float angle=mix(.31,1.,slope),vein=smoothstep(.78,.96,layer)*smoothstep(.12,.62,puzzle);
       vec3 shale=mix(vec3(.084,.104,.105),vec3(.333,.304,.265),.42*puzzle+.25*oxide+.22*layer);
       shale=mix(shale,vec3(.415,.306,.192),vein*.62*angle);
       shale*=1.-smoothstep(.55,.92,vertical)*.28*angle;
       shale*=.84+.29*micro;
       vec3 lichen=mix(vec3(.137,.183,.094),vec3(.281,.324,.149),oxide*.72+puzzle*.26);
       shale=mix(shale,lichen,smoothstep(.48,.71,oxide*.46+puzzle*.51)*(1.-slope*.76)*.82);
       rock=mix(rock,shale,needle*.94);
      }
      float ridgeCut=smoothstep(70.,112.,y)*smoothstep(-1900.,-1518.,m.y)*(1.-smoothstep(-1213.,-1036.,m.y));
      ridgeCut*=smoothstep(-690.,-431.,m.x)*(1.-smoothstep(1075.,1435.,m.x));
      if(ridgeCut>.002){
       float rift=fBm(vec2(.023*m.x-.011*y,.029*m.y+.024*y)+24.);
       float oxide=fBm(vec2(.012*m.x+.003*m.y,.020*y)+37.);
       float angle=y*.164+m.x*.131+m.y*.048+rift*4.7;
       float beds=mix(.47,.5+.5*cos(angle),1.-smoothstep(.34,1.84,fwidth(angle)));
       float rinse=smoothstep(.51,.78,rift);
       vec3 newRock=mix(vec3(.105,.129,.155),vec3(.440,.391,.299),.40*oxide+.30*beds+.16*rough);
       newRock=mix(newRock,vec3(.562,.456,.313),smoothstep(.64,.87,oxide)*smoothstep(.59,.97,beds)*.72);
       newRock*=1.-.31*rinse*max(slope,.28);
       newRock=mix(newRock,vec3(.183,.228,.157),smoothstep(.68,.82,rift)*(1.-slope*.92)*.73);
       rock=mix(rock,newRock,ridgeCut*.94);
      }
      // Organic grazing land between the urban edge and the exposed fault.
      // Paint canopy soil, heather and wind-scoured gravel in metre units;
      // the ridge and the harbour streets are masked out of the treatment.
      float foothill=(smoothstep(100.,218.,m.x)*(1.-smoothstep(805.,1000.,m.x)))*
       smoothstep(-1260.,-1150.,m.y)*(1.-smoothstep(-822.,-768.,m.y))*
       smoothstep(20.,34.,y)*(1.-smoothstep(121.,152.,y));
      if(foothill>.002){
       vec2 q=vec2(m.x*.018,m.y*.023);
       float warp=fBm(q*.48+vec2(17.1,48.2));
       vec2 r=q+vec2(.82,-.71)*warp;
       float coverNoise=fBm(r+vec2(72.6,27.1));
       float seam=1.-abs(2.*fBm(vec2(.081*m.x-.017*m.y,.067*m.y+.024*m.x)+16.2)-1.);
       float backscatter=fBm(vec2(m.x*.0042,m.y*.0096)+vec2(52.7,15.4));
       float cedar=smoothstep(.40,.75,coverNoise*.68+backscatter*.32)*(1.-slope*.81);
       float heather=smoothstep(.47,.73,.73*fBm(r*1.97+vec2(7.2,-18.3))+.27*warp);
       float granules=mix(.50,lsN(r*23.+33.6),1.-smoothstep(.20,1.85,f));
       vec3 gravel=mix(vec3(.225,.241,.193),vec3(.388,.369,.280),.37*backscatter+.32*coverNoise+.20*granules);
       vec3 warm=mix(vec3(.217,.148,.110),vec3(.409,.274,.161),.41*coverNoise+.40*heather+.13*granules);
       vec3 shaded=mix(vec3(.096,.150,.093),vec3(.236,.302,.152),.42*coverNoise+.34*backscatter+.18*granules);
       gravel=mix(gravel,warm,heather*(1.-cedar)*.78);
       gravel=mix(gravel,shaded,cedar*.90);
       gravel*=1.-.22*smoothstep(.63,.91,seam)*smoothstep(.42,.70,backscatter);
       rock=mix(rock,gravel,foothill*(1.-slope*.32)*.93);
      }
      // Ferry-facing land: differentiate the horizontal storm wrack line,
      // salt-scoured shale, and green drainage seams between stone aprons.
      float waterfront=(smoothstep(247.,340.,m.x)*(1.-smoothstep(759.,897.,m.x)))*
       smoothstep(-836.,-778.,m.y)*(1.-smoothstep(-566.,-518.,m.y))*
       smoothstep(8.5,9.1,y)*(1.-smoothstep(29.5,42.,y));
      if(waterfront>.003){
       vec2 wv=vec2(m.x*.071+m.y*.029,m.y*.092-m.x*.036);
       float ribbons=fBm(wv+vec2(19.8,51.));
       float seep=fBm(vec2(.039*m.x-.018*m.y,.018*m.y-.030*y)+vec2(4.7,83.4));
       float wash=1.-smoothstep(9.7,15.1,y);
       float breakwater=smoothstep(.28,.83,.55*ribbons+.45*rough);
       float thinWrack=exp(-pow((y-(12.2+1.9*rough))/.83,2.))*(.41+.59*ribbons);
       vec3 silt=mix(vec3(.118,.163,.149),vec3(.329,.306,.231),breakwater*.73+.21*grit);
       silt=mix(silt,vec3(.073,.136,.125)*(.81+.26*ribbons),wash*.73);
       vec3 saltmoss=mix(vec3(.112,.206,.118),vec3(.264,.319,.153),.61*ribbons+.24*rough);
       silt=mix(silt,saltmoss,smoothstep(.39,.69,seep)*(1.-slope*.46)*(1.-wash*.89)*.85);
       silt=mix(silt,vec3(.339,.275,.189),thinWrack*.53);
       rock=mix(rock,silt,waterfront*.89);
      }
      // Salt joints and layered warm iron on the outer dry headlands.
      // Keep the wet shore and the slate waterfront course untouched.
      float promontory=smoothstep(801.,862.,m.x)*(1.-smoothstep(1318.,1425.,m.x));
      promontory*=smoothstep(-1225.,-1122.,m.y)*(1.-smoothstep(-812.,-737.,m.y));
      promontory*=smoothstep(26.,44.,y)*(1.-smoothstep(122.,179.,y));
      if(promontory>.001){
       float fold=fBm(vec2(m.x*.035+m.y*.061,y*.048-m.y*.021)+41.);
       float joint=1.-abs(2.*fBm(vec2(m.x*.047+y*.025,m.y*.013)-27.)-1.);
       float stripe=y*.248+m.y*.083+m.x*.117+(fold-.52)*4.8;
       float strata=mix(.50,.5+.5*cos(stripe+.56*sin(stripe*2.29)),1.-smoothstep(.35,1.6,fwidth(stripe)));
       vec3 cliff=mix(vec3(.112,.160,.157),vec3(.486,.380,.250),.39*strata+.32*fold+.18*grit);
       cliff*=1.-.33*smoothstep(.52,.88,joint)*slope;
       cliff=mix(cliff,vec3(.179,.258,.163),smoothstep(.48,.70,fold)*(1.-slope*.85)*.61);
       rock=mix(rock,cliff,promontory*.90);
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,rock,fade*.99);
      roughnessFactor=mix(roughnessFactor,.92-.21*wet,fade);
     }
    }
   }`);
 };
 material.customProgramCacheKey=()=>cache()+':frostglass-wet-slate-cold-slip-broken-cliff-stacks-shingle-bank-needle-shale-cathedral-ridge-foothill-cover-tide-coast-dry-battered-headlands';
}
