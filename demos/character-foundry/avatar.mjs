import {shortSleeveField,splitSleeveEdges} from './sewn-sleeve-edge.mjs';
import {sewnSleeveOwnsVertex} from './tailored-sleeve.mjs';
import {hangPanel} from './panel-hang.mjs';
import {buildTorsoPattern} from './pattern-fit.mjs';
import {fitEclipsedSun} from './eclipsed-sun-masterwork.mjs';
import {addLowTie} from './low-tie-groom.mjs';
import {fitWhitepass} from './whitepass-masterwork.mjs';
import {armForm} from './arm-form.mjs';
import {fitCarillon} from './carillon-masterwork.mjs';
import {nasalCartilage,restMouth} from './hero-portrait.mjs';
import {rearVerticalMorph,shoulderShape} from './shoulder-shape.mjs';
import {fitGreenbriar} from './thorn-masterwork.mjs';
import {shapeLowerLeg} from './leg-shape.mjs';
import {sculptBareFoot} from './foot-shape.mjs';
import {fitObservatory} from './star-masterwork.mjs';
import {curlDigit,nailPlate} from './hand-shape.mjs';
import {aimIris} from './eye-aim.mjs';
import {fitTideMasterwork} from './tide-masterwork.mjs';
import {bindExpression} from './face-expression.mjs';
import {sculptVeteran} from './veteran-face.mjs';
import {fitBastion} from './ironward-masterwork.mjs';
import {fitStorm} from './storm-kit.mjs';
import {fitMirror,fitMirrorCourt} from './mirror-kit.mjs';
import {fitBone,fitRootwarden} from './bone-kit.mjs';
import {fitCinder,fitAshRegent,fitSilkPortrait} from './cinder-kit.mjs';
import {fitMire} from './mire-kit.mjs';
import {fitInk} from './ink-kit.mjs';
import {fitReefCoast,fitMorrowtide,REEF_TAILORED} from './reef-tailor.mjs';
import {fitStar} from './star-kit.mjs';
import {addCrest} from './crest-groom.mjs';
import {fitTide} from './tide-kit.mjs';
import {bindJointSurface} from './joint-surface.mjs';
import {fitBell} from './bell-kit.mjs';
import {addTopknot} from './knot-groom.mjs';
import {fitIvory,fitTribunal} from './ivory-kit.mjs';
import {fitMonk,fitPilgrimLaurel} from './monk-kit.mjs';
import {fitMoon,fitNocturne} from './moon-kit.mjs';
import {fitEmber,fitKilnmaster} from './ember-kit.mjs';
import {fitOracle,fitDawnPrism} from './oracle-kit.mjs';
import {fitMarshal,fitBreakwater} from './marshal-kit.mjs';
import {fitThornField} from './thorn-field.mjs';
import {fitIronwardField} from './ironward-field.mjs';
import {fitFrost} from './frost-kit.mjs';
import {addLocs} from './loc-groom.mjs';
import {addWaves} from './wave-groom.mjs';
import {matchNeckBoundary,joinNeck} from './neck-join.mjs';
import {fitSunExile} from './sun-exile-kit.mjs';
import {SUN_EXILE_READY,FROST_READY,IVORY_READY,BELL_READY,TIDE_READY,STAR_READY,INK_READY,MIRE_READY,CINDER_READY,BONE_READY,MIRROR_READY,STORM_READY} from './catalog.mjs';
import {bindLashes} from './lash-groom.mjs';
import {fitLids} from './eye-motion.mjs';
import {addFacialStrands} from './facial-groom.mjs';
import {addBraids} from './braid-groom.mjs';
import {gaitTransfer,solvePlantedLeg,strideTarget,soleHeight,standHeight} from './gait.mjs';
import * as T from 'three';
import {finish} from './garment-finish.mjs';
import {faceUv,detailMap,faceMorphs} from './reference-face.mjs';
import {positions as referenceHead,indices as referenceIndices,upper as upperReference,male as maleMorph,female as femaleMorph,leg as legReference,bodyLower} from './reference-head.mjs';

import {BODIES,FACES,HAIR,SKIN,FACIAL_HAIR,EYE_TONES} from './appearance.mjs';
export {BODIES,FACES,HAIR,SKIN,FACIAL_HAIR,EYE_TONES};
const cropCache=new Map(),cropLocks=new Map(),browCache=new Map();
const hairPalette=[0x211914,0x3f281a,0x692e21,0xac8351,0xa8a6a4];
const material=(color,roughness=.72,metalness=.0)=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide});
function skinSurface(color,region,brow=0x211914,facialHair='Clean-shaven',hero=false,mouthWidth=.027,browShape=[.017,.0362,.0041,0],veteran=false,styling=''){
 const m=new T.MeshPhysicalMaterial({color,roughness:.65,metalness:0,side:T.DoubleSide,ior:1.39,specularIntensity:.57,clearcoat:.12,clearcoatRoughness:.43});
 m.envMapIntensity=region==='face'?.79:.92;
 m.customProgramCacheKey=()=>'foundry-skin-grain-v20:'+region+':'+hero+':'+veteran+':'+styling;
 m.onBeforeCompile=sh=>{
  const faceMap=region==='face',nailMap=region==='torso';
  if(faceMap){sh.uniforms.browShape={value:new T.Vector4(...browShape)};sh.uniforms.mouthWidth={value:mouthWidth};sh.uniforms.faceDetail={value:detailMap};sh.uniforms.browTint={value:new T.Color(brow)};sh.uniforms.beardStrength={value:facialHair==='Short beard'?1:facialHair==='Stubble'?.54:0};}
  sh.vertexShader='varying vec3 headRest;\n'+(faceMap?'attribute vec3 headAtlas; varying vec3 faceCoord;\n':'')+(nailMap?'attribute float nailBed; varying float handNail;\n':'')+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nheadRest=position;'+(faceMap?'faceCoord=headAtlas;':'')+(nailMap?'handNail=nailBed;':''));
  sh.fragmentShader=(faceMap?'varying vec3 faceCoord;uniform sampler2D faceDetail; uniform vec3 browTint; uniform float beardStrength; uniform float mouthWidth; uniform vec4 browShape;\n':'')+ (nailMap?'varying float handNail;\n':'')+`varying vec3 headRest;
  float flHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+31.32);return fract((p.x+p.y)*p.z);}
  float flNoise(vec3 p){vec3 i=floor(p), f=fract(p);f=f*f*(3.-2.*f);
   float lo=mix(mix(flHash(i),flHash(i+vec3(1,0,0)),f.x),mix(flHash(i+vec3(0,1,0)),flHash(i+vec3(1,1,0)),f.x),f.y);
   float hi=mix(mix(flHash(i+vec3(0,0,1)),flHash(i+vec3(1,0,1)),f.x),mix(flHash(i+vec3(0,1,1)),flHash(i+vec3(1,1,1)),f.x),f.y);
   return mix(lo,hi,f.z);}
  float flZone(vec2 p,vec2 mid,vec2 sigma){vec2 q=(p-mid)/sigma;return exp(-dot(q,q));}
  `+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 h=headRest;
   float nose=flZone(h.xy,vec2(0.,-.012),vec2(.018,.024));
   float cheek=flZone(vec2(abs(h.x),h.y),vec2(.053,-.022),vec2(.028,.034));
   float lip=flZone(h.xy,vec2(0.,-.051),vec2(.027,.009));
   float ear=flZone(vec2(abs(h.x),h.y),vec2(.091,.004),vec2(.017,.033));
   float lowerOrbital=flZone(vec2(abs(h.x),h.y),vec2(.036,.000),vec2(.020,.006));
   float upperOrbital=flZone(vec2(abs(h.x),h.y),vec2(.036,.020),vec2(.021,.006));
   float frontal=smoothstep(.012,.057,h.z);
   float pattern=flNoise(h*61.);
   float aa=1.-smoothstep(.24,.90,length(fwidth(h))*580.);
   float grain=mix(.5,flNoise(h*580.),aa);
   float warm=${region==='face'?'frontal*(.057*cheek+.073*nose+.12*lip)+ear*.10':'.0'};
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.105,.79,.81),warm);
   diffuseColor.rgb*=.91+.14*pattern+.038*grain;
   ${region==='torso'?`
    float bareChest=smoothstep(.042,.085,h.z)*smoothstep(.125,.22,h.y)*(1.-smoothstep(.295,.370,h.y));
    float shoulder=smoothstep(.121,.200,abs(h.x))*smoothstep(.195,.298,h.y);
    float warmSkin=clamp(.17*bareChest+.16*shoulder,0.,.33);
    float smallMottles=flNoise(h*vec3(104.,93.,97.));
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.055,.914,.903),warmSkin);
    diffuseColor.rgb*=.985+.036*smallMottles;
    float nailCenter=smoothstep(.22,.84,handNail);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.13,1.025,1.048)+vec3(.007,.001,0.),.74*nailCenter);

   `:''}
   ${faceMap?`
    // Use the CC0 material as a calibrated face detail map rather
    // than forcing every user-selectable skin tone to one complexion.
    // Preserve photographic pore detail, not baked lighting or the
    // donor's hairline. A low-frequency sample cancels uneven exposure.
    vec3 texel=texture2D(faceDetail,faceCoord.xy).rgb;
    vec3 low=texture2D(faceDetail,faceCoord.xy,4.0).rgb;
    vec3 ratio=clamp((texel+.026)/(low+.026),vec3(.70),vec3(1.32));
    float photo=dot(ratio,vec3(.2126,.7152,.0722));
    float valid=smoothstep(.18,.86,faceCoord.z);
    float interior=(1.-smoothstep(.037,.062,h.y))*smoothstep(.033,.062,h.z);
    float blend=valid*interior*${styling?'.38':'.56'};
    // Separate broad complexion variation from pores. Olive temples,
    // pink cheeks, and blue-violet beard zones have different hue shifts.
    float temple=flZone(vec2(abs(h.x),h.y),vec2(.061,.036),vec2(.024,.026));
    float noseAndBrowShade=flZone(h.xy,vec2(.007,.039),vec2(.040,.022))*frontal;
    float chinZone=flZone(h.xy,vec2(0.,-.077),vec2(.053,.023))*frontal;
    float nasolabial=flZone(vec2(abs(h.x),h.y),vec2(.026,-.037),vec2(.012,.022))*frontal;
    float sun=flNoise(h*vec3(48.,68.,41.));
    vec3 complexion=mix(vec3(1.),vec3(.94,1.01,1.025),.38*temple+.36*chinZone);
    complexion=mix(complexion,vec3(1.05,.93,.95),frontal*(.23+.20*sun)*cheek+.13*nasolabial);
    diffuseColor.rgb*=complexion*mix(vec3(1.),mix(vec3(photo),ratio,.24),blend);
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.014,1.007,.987),noseAndBrowShade*.61);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.91,.78,.77),frontal*(.31*lowerOrbital+.22*upperOrbital));
    // Independently model washed warmth and underlying pigment. Canvas
    // detail is not used as a substitute for the cheek and nose mesh.
    float chinEdge=flZone(vec2(abs(h.x),h.y),vec2(.044,-.059),vec2(.032,.019))*frontal;
    float nostril=flZone(vec2(abs(h.x),h.y),vec2(.014,-.025),vec2(.009,.006))*frontal;
    float zygomatic=flZone(vec2(abs(h.x),h.y),vec2(.054,-.010),vec2(.024,.014))*frontal;
    float barrier=flNoise(h*vec3(131.,109.,116.));
    float uneven=flNoise(h*vec3(74.,82.,65.));
    float capillary=(.112+.26*uneven)*zygomatic+.29*nostril+.16*temple*barrier;
    vec3 localSkin=mix(vec3(1.),vec3(1.10,.870,.899),capillary);
    localSkin=mix(localSkin,vec3(.917,1.027,1.049),chinEdge*(.21+.19*barrier));
    diffuseColor.rgb*=localSkin;
    float sunPatch=(.48*cheek+.52*nose)*frontal;
    float spot=smoothstep(.69,.91,flNoise(h*vec3(405.,486.,424.)))*sunPatch;
    float spotAA=1.-smoothstep(.30,1.25,length(fwidth(h))*440.);
    diffuseColor.rgb*=1.-.15*spot*spotAA;
    ${hero?`
    // A narrow, already healed cheek mark. The profile break and subtle
    // color gradient stay with the actual skin, even under moving light.
    float traceX=.049+.45*(h.y+.019)+.0008*sin(h.y*373.);
    float traceFall=smoothstep(-.048,-.041,h.y)*(1.-smoothstep(-.004,.003,h.y))*smoothstep(.037,.059,h.z);
    float trace=exp(-pow((h.x-traceX)/.00122,2.))*traceFall;
    float borderMark=exp(-pow((h.x-traceX+.00135)/.0023,2.))*traceFall;
    diffuseColor.rgb*=mix(vec3(1.),vec3(.95,.76,.78),.27*borderMark);
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.10,1.02,1.035),.46*trace);
    vec3 freckles=fract(h*vec3(530.,480.,371.))-.5;
    float freckle=smoothstep(.70,.95,flHash(floor(h*vec3(530.,480.,371.))));
    freckle*=1.-smoothstep(.085,.21,length(freckles));
    diffuseColor.rgb*=1.-.23*freckle*spotAA*sunPatch;
    `:''}
    ${veteran?`
    float templeT=clamp((abs(h.x)-.043)/.031,0.,1.);
    float outerEye=smoothstep(.12,.35,templeT)*(1.-smoothstep(.72,1.,templeT));
    float underFold=.005-.011*templeT+.004*templeT*templeT;
    float fan=flZone(vec2(h.y-underFold,templeT),vec2(0.,.59),vec2(.00138,.30))
      +.52*flZone(vec2(h.y+underFold*.62-.016,templeT),vec2(0.,.66),vec2(.00116,.24));
    float smileArc=.019+.31*(-h.y-.020);
    float fold=flZone(vec2(abs(h.x)-smileArc,h.y),vec2(0.,-.038),vec2(.00172,.016));
    float browLine=flZone(h.xy,vec2(.007,.061),vec2(.040,.0016));
    float freckles=(.54*cheek+.45*temple)*smoothstep(.54,.83,flNoise(h*vec3(192.,224.,202.)));
    diffuseColor.rgb*=1.-(.151*fan*outerEye+.127*fold+.066*browLine)*frontal-.185*freckles;
    `:''}
    ${styling?`
    float xWing=abs(h.x),wingGate=smoothstep(.010,.031,xWing)*(1.-smoothstep(.056,.065,xWing));
    float linerY=.0168+.18*(xWing-.032)+.0016*sin(97.*(xWing-.018));
    float lineAlpha=exp(-pow((h.y-linerY)/(.00138+.00078*flZone(vec2(xWing,0.),vec2(.042,0.),vec2(.014,1.))),2.))*wingGate;
    float outerLid=flZone(vec2(xWing,h.y),vec2(.044,.022),vec2(.014,.006))*frontal;
    float blush=flZone(vec2(xWing,h.y),vec2(.052,-.024),vec2(.020,.014))*frontal;
    diffuseColor.rgb*=mix(vec3(1.),vec3(.59,.40,.44),lineAlpha*.72*smoothstep(.046,.069,h.z));
    diffuseColor.rgb*=mix(vec3(1.),vec3(.97,.68,.72),outerLid*.39);
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.16,.82,.89),blush*${styling==='Ember'?'.36':'.30'});
    `:''}
    float lipFront=smoothstep(${styling?'.070,.085':'.077,.093'},h.z);
    float lipCrest=-.043+.0019*flZone(vec2(abs(h.x),0.),vec2(.007,0.),vec2(.005,1.))-.004*smoothstep(.014,.030,abs(h.x));
    float upperLip=exp(-pow((h.y-lipCrest)/.0049,2.));
    float lowerLip=exp(-pow((h.y+.0568-.004*smoothstep(.013,mouthWidth,abs(h.x)))/.0044,2.));
    float lipWidth=1.-smoothstep(mouthWidth*.55,mouthWidth,abs(h.x));
    float lipLines=sin(h.x*1900.+flNoise(h*317.)*4.)*.029*spotAA;
    diffuseColor.rgb*=mix(vec3(1.),vec3(${styling==='Ember'?'.94,.48,.61':styling==='Jade'?'1.01,.62,.65':'.92,.65,.70'})*(1.+lipLines),upperLip*lipWidth*lipFront*${styling?'.74':'.39'});
    diffuseColor.rgb*=mix(vec3(1.),vec3(${styling==='Ember'?'1.05,.61,.64':styling==='Jade'?'1.09,.70,.69':'1.04,.76,.75'})*(1.+lipLines),lowerLip*lipWidth*lipFront*${styling?'.76':'.45'});
    float outerEar=ear*(1.-frontal);
    diffuseColor.rgb*=mix(vec3(1.),vec3(1.04,.86,.88),outerEar*.38);
    float browU=(abs(h.x)-browShape.x)/browShape.y;
    float eyebrowT=2.*browU-1.;
    float browArc=.0328+browShape.z*(1.-eyebrowT*eyebrowT)
       -.0034*eyebrowT+browShape.w;
    float browWidth=.00261*sqrt(max(.0,1.-eyebrowT*eyebrowT))+.00045;
    float browFade=exp(-pow((h.y-browArc)/browWidth,2.))*
       smoothstep(0.,.13,browU)*(1.-smoothstep(.82,1.,browU));
    float browGrain=.91+.17*flNoise(vec3(h.x*458.,h.y*226.,h.z*93.));
    diffuseColor.rgb=mix(diffuseColor.rgb,browTint,browFade*frontal*${styling?'.69':'.57'}*browGrain);
    float ax=abs(h.x),jawEdge=-.033+.52*(ax-.062)+.004*sin(34.*h.x);
    float beardL=smoothstep(-.112,-.088,h.y)*(1.-smoothstep(jawEdge-.013,jawEdge+.003,h.y))*smoothstep(.010,.042,h.z)*(.58+.42*(1.-smoothstep(.026,.073,ax)));
    float mouth=(1.-smoothstep(.023,.033,ax))*(1.-smoothstep(.008,.014,abs(h.y+.050)));
    float moustache=(1.-smoothstep(.024,.032,ax))*smoothstep(-.043,-.038,h.y)*(1.-smoothstep(-.032,-.026,h.y))*smoothstep(.080,.094,h.z);
    float sideburn=smoothstep(.067,.085,ax)*(1.-smoothstep(.095,.108,ax))*smoothstep(-.070,-.049,h.y)*(1.-smoothstep(.013,.031,h.y))*smoothstep(.004,.023,h.z);
    float beardArea=max(max(moustache*.89,beardL),sideburn*.59)*(1.-mouth);
    float hairGrain=smoothstep(.24,.78,flNoise(h*vec3(1140.,420.,1100.)));
    float detail=mix(.52,hairGrain,1.-smoothstep(.24,1.1,length(fwidth(h))*1063.));
    diffuseColor.rgb=mix(diffuseColor.rgb,browTint,beardStrength*beardArea*(.42+.23*detail));

   `:''}

  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   // Oil sits around the bridge, forehead and vermilion, not across
   // the entire face. Filter pore variation before deriving highlights.
   float forehead=flZone(h.xy,vec2(0.,.056),vec2(.046,.032))*frontal;
   roughnessFactor=clamp(roughnessFactor+.13*(pattern-.5)+.12*(grain-.5)-${nailMap?'smoothstep(.26,.86,handNail)*.17':'0.'}
    -${region==='face'?'(.083*nose*frontal+.062*lip*frontal+.088*forehead)+.042*cheek':'.0'},.37,.82);
  `).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   vec3 dpdx=dFdx(-vViewPosition),dpdy=dFdy(-vViewPosition);
   float detailMask=${region==='face'?'(.18+.79*max(cheek,nose))*frontal*(1.-.70*lip)':'0.21'};
   float detailHeight=detailMask*((grain-.50)*.00011
    +.00010*(flNoise(h*208.)-.5)*(1.-smoothstep(.40,1.4,length(fwidth(h))*208.)));
   vec3 tx=cross(dpdy,normal),ty=cross(normal,dpdx);
   float det=dot(dpdx,tx);
   vec3 dSurface=sign(det)*(dFdx(detailHeight)*tx+dFdy(detailHeight)*ty)*1.14;
   normal=normalize(max(abs(det),1.e-9)*normal-dSurface);
  `).replace('#include <opaque_fragment>',`
   #if NUM_DIR_LIGHTS > 0
    // Thin cartilage passes warm light even on the shadow side. Keep
    // thicker flesh opaque; strength comes from the device's live lights.
    float earShell=${faceMap?'ear*smoothstep(.071,.092,abs(h.x))':'0.0'};
    float noseWing=${faceMap?'flZone(vec2(abs(h.x),h.y),vec2(.015,-.024),vec2(.008,.011))*frontal':'0.0'};
    float tissueWear=.72+.25*pattern;
    vec3 lightThrough=vec3(0.);
    vec3 softSkin=vec3(0.);
    // A short subsurface lobe softens grazing light on the cheeks
    // and chin without baking a gradient into the albedo. The
    // response declines in deep shadow and under frontal lighting.
    float skinThickness=${faceMap?'(.031+.072*cheek+.038*noseWing+.027*chinEdge)*frontal*(1.-.68*lip)':'0.022'};
    for(int lightIndex=0;lightIndex<NUM_DIR_LIGHTS;lightIndex++){
     vec3 facing=directionalLights[lightIndex].direction;
     float cosLight=dot(normal,facing);
     float nearEdge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),1.6);
     float backScatter=pow(max(0.,-cosLight),1.9);
     float edgeScatter=smoothstep(.19,.81,dot(-normalize(vViewPosition),facing));
     float held=(.027*earShell+.011*noseWing)*tissueWear;
     lightThrough+=directionalLights[lightIndex].color*held*(.68*backScatter+.32*edgeScatter)*(.41+.59*nearEdge);
     float fall=smoothstep(-.44,-.06,cosLight)*(1.-smoothstep(.04,.61,cosLight));
     softSkin+=directionalLights[lightIndex].color*(skinThickness*fall);
    }
    vec3 skinTint=sqrt(clamp(diffuseColor.rgb,0.,1.));
    outgoingLight+=lightThrough*vec3(1.0,.27,.18)*mix(vec3(.48),vec3(1.0),skinTint);
    outgoingLight+=softSkin*vec3(.48,.42,.37)*diffuseColor.rgb*(.54+.18*tissueWear);
   #endif
   #include <opaque_fragment>
  `);
 };
 return m;
}
function mesh(p,g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}
function ball(p,m,x,y,z,sx,sy,sz){const o=mesh(p,new T.SphereGeometry(1,24,16),m,x,y,z);o.scale.set(sx,sy,sz);return o;}
function smoothTubeSeam(g,stride) {
 const n=g.getAttribute('normal'),a=new T.Vector3(),b=new T.Vector3();
 for(let i=0;i<n.count;i+=stride){
  const j=i+stride-1;
  a.fromBufferAttribute(n,i).add(b.fromBufferAttribute(n,j)).normalize();
  n.setXYZ(i,a.x,a.y,a.z);n.setXYZ(j,a.x,a.y,a.z);
 }
 n.needsUpdate=true;
}
function loft(p,m,rows,{sections=40,angle=Math.PI,start=-Math.PI,samples=3}={}){
 const vertices=[],ix=[],dims=5;
 const smooth=(i,k,f)=>T.MathUtils.catmullRom?T.MathUtils.catmullRom(rows[Math.max(0,i-1)][k],rows[i][k],rows[i+1][k],rows[Math.min(rows.length-1,i+2)][k],f):((a,b,c,d)=>.5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f*f+(-a+3*b-3*c+d)*f*f*f))(rows[Math.max(0,i-1)][k],rows[i][k],rows[i+1][k],rows[Math.min(rows.length-1,i+2)][k]);
 const segments=(rows.length-1)*samples;
 for(let j=0;j<=segments;j++){
  const t=j/samples,i=Math.min(rows.length-2,Math.floor(t)),f=t-i;
  const row=Array.from({length:dims},(_,k)=>smooth(i,k,f));
  const [y,rx,rz,dz,cx]=row;
  for(let k=0;k<=sections;k++){const a=start+2*angle*k/sections;vertices.push(cx+Math.max(.0005,rx)*Math.sin(a),y,dz+Math.max(.0005,rz)*Math.cos(a));}
 }
 for(let j=0;j<segments;j++)for(let k=0;k<sections;k++){const a=j*(sections+1)+k,b=a+sections+1;ix.push(a,a+1,b,b,a+1,b+1);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(ix);g.computeVertexNormals();if(Math.abs(angle-Math.PI)<.001)smoothTubeSeam(g,sections+1);return mesh(p,g,m);
}
const row=(y,x,z,d=0,c=0)=>[y,x,z,d,c];
function anatomicalLeg(parent,lower,foot,mat,underwear,b,L,side,booted,covered){
 const src=legReference.positions,vertex=new Float32Array(src.length),loc=[],weights=[];
 const cv=(x,y,z)=>new T.Vector3(side*x*.1,(y-7.15)*.084,(z-.61)*.092);
 const hip=cv(1.104,.486,.123),knee=cv(1.581,-3.695,.320),ankle=cv(2.196,-7.448,-.009);
 const femur=knee.clone().sub(hip),tibia=ankle.clone().sub(knee),fl=femur.length(),tl=tibia.length();
 femur.normalize();tibia.normalize();
 const down=new T.Vector3(0,-1,0),rot0=new T.Quaternion().setFromUnitVectors(femur,down),rot1=new T.Quaternion().setFromUnitVectors(tibia,down);
 const remap=(p,anchor,axis,q,len,nextLen)=>{
  const off=p.clone().sub(anchor),d=off.dot(axis);
  off.addScaledVector(axis,-d).multiplyScalar(.93*b.leg/.091).applyQuaternion(q);off.y-=d*nextLen/len;return off.toArray();
 };
 for(let i=0;i<src.length;i+=3){
  const p=new T.Vector3(side*src[i],src[i+1],src[i+2]),mix=1-T.MathUtils.smoothstep(p.y,knee.y-.055,knee.y+.055);
  const shoe=1-T.MathUtils.smoothstep(p.y,ankle.y-.024,ankle.y+.035);
  loc.push([remap(p,hip,femur,rot0,fl,.393*L),remap(p,knee,tibia,rot1,tl,.394*L),[(p.x-ankle.x)*.99,(p.y-ankle.y)*1.17,(p.z-ankle.z)*.79]]);
  weights.push([1-mix,mix*(1-shoe),mix*shoe]);
 }
 const index=[];
 for(let i=0;i<legReference.indices.length;i+=3){
  const a=legReference.indices[i],d=legReference.indices[i+1],c=legReference.indices[i+2];
  const ys=[a,d,c].map(k=>src[3*k+1]);
  // Mark underwear on the fitted skin surface instead of drawing
  // hollow tubes across the inner thighs. Pants still leave toes.
  if(ys.some(y=>y>-.548))continue;
  if(booted&&ys.some(y=>y<ankle.y+.115))continue;
  if(covered&&(booted||ys.some(y=>y>ankle.y+.034)))continue;
  index.push(a,side<0?c:d,side<0?d:c);
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(vertex,3)).setIndex(index);
 let fittedMat=mat;
 if(!covered){
  const altitude=new Float32Array(src.length/3);
  for(let i=0;i<altitude.length;i++)altitude[i]=src[3*i+1];
  g.setAttribute('shortsRestY',new T.BufferAttribute(altitude,1));
  fittedMat=mat.clone();fittedMat.customProgramCacheKey=()=> 'foundry-skin-fitted-briefs1';
  fittedMat.onBeforeCompile=program=>{
   mat.onBeforeCompile.call(fittedMat,program);
   program.uniforms.shortsDye={value:underwear.color};
   program.vertexShader='attribute float shortsRestY; varying float foundryShorts;\n'+program.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfoundryShorts=shortsRestY;');
   program.fragmentShader='uniform vec3 shortsDye; varying float foundryShorts;\n'+program.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
    float hemCoverage=smoothstep(-.660,-.656,foundryShorts);
    float welt=smoothstep(-.658,-.656,foundryShorts)*(1.-smoothstep(-.648,-.644,foundryShorts));
    diffuseColor.rgb=mix(diffuseColor.rgb,shortsDye*(.92+.24*welt+.11*pattern),hemCoverage);
    roughnessFactor=mix(roughnessFactor,.90,hemCoverage);
   `);
  };
 }
 const surface=mesh(parent,g,fittedMat),p=new T.Vector3(),sum=new T.Vector3(),shoeMatrix=new T.Matrix4();
 let prior='';
 return {surface,frame(){
  const key=lower.rotation.x+'/'+foot.rotation.x+'/'+foot.rotation.z;
  if(key===prior||!surface.visible)return;prior=key;
  lower.updateMatrix();foot.updateMatrix();shoeMatrix.copy(lower.matrix).multiply(foot.matrix);
  for(let i=0;i<loc.length;i++){
   const w=weights[i],a=loc[i];sum.fromArray(a[0]).multiplyScalar(w[0]);
   sum.addScaledVector(p.fromArray(a[1]).applyMatrix4(lower.matrix),w[1]);
   sum.addScaledVector(p.fromArray(a[2]).applyMatrix4(shoeMatrix),w[2]);sum.toArray(vertex,i*3);
  }
  g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
 }};
}
function anatomicalLower(pelvis,spine,legs,skin,underwear,b,L,booted){
 const xyz=bodyLower.positions,index=bodyLower.indices,count=xyz.length/3;
 const dst=new Float32Array(xyz.length),restAlt=new Float32Array(count),restX=new Float32Array(count),footDetail=new Float32Array(count*2);
 const bind=[],sources=[];
 const cv=(x,y,z)=>new T.Vector3(x*.1,(y-7.15)*.084,(z-.61)*.092);
 for(const side of [-1,1]){
  const hip=cv(side*1.104,.486,.123),knee=cv(side*1.581,-3.695,.320),ankle=cv(side*2.196,-7.448,-.009);
  const a=knee.clone().sub(hip),c=ankle.clone().sub(knee),la=a.length(),lc=c.length();
  a.normalize();c.normalize();
  const down=new T.Vector3(0,-1,0);
  const remapper=(anchor,axis,len,newLen)=>{
   const q=new T.Quaternion().setFromUnitVectors(axis,down);
   return point=>{const local=point.clone().sub(anchor),along=local.dot(axis);
    local.addScaledVector(axis,-along).multiplyScalar(.93*b.leg/.091).applyQuaternion(q);
    local.y-=along*newLen/len;return local;
   };
  };
  sources.push({hip,knee,ankle,thigh:remapper(hip,a,la,.393*L),shin:remapper(knee,c,lc,.394*L)});
 }
 const pos=new T.Vector3();
 for(let i=0;i<count;i++){
  pos.fromArray(xyz,3*i);const {x,y,z}=pos,h=x<0?0:1,{knee,ankle,thigh,shin}=sources[h];
  const torsoLocal=new T.Vector3(x*b.hip/.155,.489*L+y*L,.012+z*(1+b.depth-.985));
  const upperBlend=T.MathUtils.smoothstep(y,-.619,-.484);
  const pelvisBlend=upperBlend+(1-upperBlend)*(1-T.MathUtils.smoothstep(Math.abs(x),.002,.039))*T.MathUtils.smoothstep(y,-.666,-.580);
  const atKnee=1-T.MathUtils.smoothstep(y,knee.y-.055,knee.y+.055);
  const atShoe=1-T.MathUtils.smoothstep(y,ankle.y-.024,ankle.y+.035);
  const foot=new T.Vector3((x-ankle.x)*.99,(y-ankle.y)*1.17,(z-ankle.z)*.79);
  if(!booted&&atShoe>.97){
   const {plate,flush}=sculptBareFoot(foot,h?1:-1,L);
   footDetail[2*i]=plate;footDetail[2*i+1]=flush;
  }
  const shaped=shapeLowerLeg(shin(pos),h?1:-1,L,b.feminine?.83:b.leg>.098?1.1:1.);
  bind.push({h,points:[torsoLocal,thigh(pos),shaped,foot],weights:[pelvisBlend,(1-pelvisBlend)*(1-atKnee),(1-pelvisBlend)*atKnee*(1-atShoe),(1-pelvisBlend)*atKnee*atShoe]});
  restAlt[i]=y;restX[i]=x;
 }
 const skinIndices=[];
 for(let i=0;i<index.length;i+=3){
  const tr=[index[i],index[i+1],index[i+2]];
  if(booted&&tr.some(j=>restAlt[j]<sources[0].ankle.y+.115))continue;
  skinIndices.push(...tr);
 }
 const g=new T.BufferGeometry().setIndex(skinIndices)
  .setAttribute('position',new T.BufferAttribute(dst,3))
  .setAttribute('shortRest',new T.BufferAttribute(restAlt,1))
  .setAttribute('shortAcross',new T.BufferAttribute(restX,1))
  .setAttribute('footDetail',new T.BufferAttribute(footDetail,2));
 const garment=skin.clone();garment.customProgramCacheKey=()=>'foundry-lower-fitted-underwear-v4';
 garment.onBeforeCompile=shader=>{
  skin.onBeforeCompile.call(garment,shader);shader.uniforms.shortDye={value:underwear.color};
  shader.vertexShader='attribute float shortAcross; attribute float shortRest; attribute vec2 footDetail; varying vec2 shortLocal; varying vec2 footSurface;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nshortLocal=vec2(shortAcross,shortRest);footSurface=footDetail;');
  shader.fragmentShader='uniform vec3 shortDye; varying vec2 shortLocal; varying vec2 footSurface;\n'+shader.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   float hem=-.656+.010*pow(abs(shortLocal.x)/.18,2.);
   float top=-.495+.009*smoothstep(.03,.16,abs(shortLocal.x));
   float coverage=smoothstep(hem-.002,hem+.002,shortLocal.y)*(1.-smoothstep(top-.002,top+.002,shortLocal.y));
   float waistBand=smoothstep(top-.018,top-.016,shortLocal.y);
   float hemWidth=abs(shortLocal.y-hem-.006);
   float seamA=exp(-hemWidth*760.);
   float seamB=exp(-abs(shortLocal.y-hem-.009)*900.);
   float sideSeam=exp(-abs(abs(shortLocal.x)-.143)*690.)*
    (1.-smoothstep(top-.033,top-.021,shortLocal.y));
   float warp=.5+.5*sin((shortLocal.y*.91+shortLocal.x)*3500.);
   float weft=.5+.5*cos((shortLocal.x*.74-shortLocal.y*.47)*4220.);
   float directionalWeave=mix(.52,.62*warp+.38*weft,aa)*.075;
   float waistbandSeam=exp(-abs(shortLocal.y-top+.017)*1200.);
   float rib=mix(.52,.5+.5*cos(shortLocal.x*1950.),aa);
   float frontPanel=smoothstep(.029,.087,headRest.z);
   float sidePath=.133+.014*smoothstep(hem,top,shortLocal.y)-.008*frontPanel;
   float piping=exp(-abs(abs(shortLocal.x)-sidePath)*920.);
   float stitchPhase=shortLocal.y*380.;
   float stitchPulse=mix(.53,smoothstep(.38,.66,.5+.5*sin(stitchPhase*6.28318)),1.-smoothstep(.22,.93,fwidth(stitchPhase)));
   float gusset=exp(-pow((abs(shortLocal.x)-(.023+.060*smoothstep(hem,top,shortLocal.y)))/.008,2.))*frontPanel;
   float seamTension=exp(-pow((shortLocal.y-top+.029)/.010,2.))*.5;
   float flyFront=smoothstep(.037,.079,headRest.z)*(1.-smoothstep(top-.027,top-.016,shortLocal.y));
   float flyCurve=exp(-abs(shortLocal.x-.015+.017*smoothstep(hem,top,shortLocal.y))*585.)*flyFront;
   vec3 fabric=shortDye*(.81+.18*pattern+directionalWeave+seamA*.12+seamB*.055+
    sideSeam*.051+waistbandSeam*.16+waistBand*(.12+rib*.09)+flyCurve*.060+
    piping*(.076+.066*stitchPulse)-.096*gusset+.032*seamTension);
   diffuseColor.rgb=mix(diffuseColor.rgb,fabric,coverage);
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.079,.91,.936),.63*footSurface.y);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.18,1.10,1.11),.79*smoothstep(.18,.78,footSurface.x));
   roughnessFactor=mix(roughnessFactor,.92,coverage)-.15*smoothstep(.25,.82,footSurface.x);
  `);
 };
 mesh(pelvis,g,garment);
 const tmp=new T.Vector3(),acc=new T.Vector3();
 let previous='';
 return {frame(){
  const key=[spine.rotation.y,spine.rotation.z,...legs.flatMap(l=>[l.upper.rotation.x,l.upper.rotation.z,l.lower.rotation.x,l.foot.rotation.x,l.foot.rotation.z])].join('/');
  if(key===previous)return;previous=key;spine.updateMatrix();
  const matrices=legs.map(({upper,lower,foot})=>{
   upper.updateMatrix();lower.updateMatrix();foot.updateMatrix();
   const b=upper.matrix.clone().multiply(lower.matrix);
   return [spine.matrix,upper.matrix,b,b.clone().multiply(foot.matrix)];
  });
  for(let i=0;i<count;i++){
   const {h,points,weights}=bind[i];acc.set(0,0,0);
   for(let j=0;j<4;j++)if(weights[j]>.0001)acc.addScaledVector(tmp.copy(points[j]).applyMatrix4(matrices[h][j]),weights[j]);
   acc.toArray(dst,3*i);
  }
  g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
 }};
}
function surface(p,m,fn,cols=48,rows=22){
 const v=[],f=[],uv=m.userData.surfaceUV?[]:null;
 for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){v.push(...fn(j/cols,i/rows));uv?.push(j/cols,i/rows);}
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const a=i*(cols+1)+j,b=a+cols+1;f.push(a,a+1,b,b,a+1,b+1);}
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3)).setIndex(f);
 if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.computeVertexNormals();return mesh(p,g,m);
}
function ironwardPlate(p,b,L,steel,edge,black,cloth){
 const panel=(u,v)=>{
  const q=2*u-1,a=q*1.33,d=Math.abs(q),chest=Math.sin(v*Math.PI*.91);
  const width=T.MathUtils.lerp(b.waist+.021,b.chest+.025,T.MathUtils.smoothstep(v,.11,.88));
  const ribField=Math.sin(Math.PI*v)**1.36*(1-T.MathUtils.smoothstep(d,.83,1.));
  const crest=Math.max(0,1-d*4.9)*.013;
  const flute=.0028*Math.cos((q+.13*Math.sin(v*Math.PI))*Math.PI*15);
  const ridge=ribField*(crest+flute);
  const lower=.064+(.036*d)-.013*Math.exp(-((q/.23)**2));
  const upper=.318-.043*Math.exp(-((q/.306)**2))-.032*Math.pow(d,3);
  return [width*Math.sin(a),L*T.MathUtils.lerp(lower,upper,v),.020+(.113+.027*chest)*Math.cos(a)+.031*Math.pow(d,1.6)+ridge];
 };
 surface(p,steel,panel);
 for(const v of [0,1])surface(p,black,(u,t)=>{
  const [x,y,z]=panel(u,v);return [x*(1-.022*t),y+(.005*(v===0?1:-1))*t,z-.021*t];
 },48,5);
 for(const v of [.027,.970])strip(p,edge,Array.from({length:22},(_,i)=>panel(i/21,v)),.0038);
 for(const u of [0,.999])strip(p,black,Array.from({length:17},(_,i)=>panel(u,i/16)),.0045);
 for(const u of [.08,.20,.80,.92])for(const v of [.10,.90]){
  const [x,y,z]=panel(u,v);ball(p,edge,x,y,z+.002,.0041,.0041,.0041);
 }
 for(let i=0;i<3;i++){
  const wing=(u,v)=>{
   const q=2*u-1,a=q*1.486,d=Math.abs(q);
   const y=.013+i*.030+.043*v+.014*d*d;
   return [(b.waist+.026+.006*i)*Math.sin(a),y*L,.006+(.107+.007*i)*Math.cos(a)+.004*Math.sin(Math.PI*v)];
  };
  surface(p,steel,wing,40,9);
  strip(p,black,Array.from({length:19},(_,k)=>wing(k/18,.055)),.0031);
 }
 // The inset merchant-militia badge and flexible oxblood gorget
 // interrupt a full torso of blackened steel from the gameplay view.
 const badge=(u,v)=>{
  const t=(u*2-1)*Math.PI,w=Math.sin(t),[x,y,z]=panel(.5+w*.105,.63+Math.cos(t)*.20*v);
  return [x*v,y,z+.006];
 };
 surface(p,cloth,badge,48,14);
 strip(p,edge,Array.from({length:30},(_,k)=>badge(k/29,.98)),.0024);
 for(const s of [-1,1])strip(p,edge,[[0,.169*L,.172],[s*.019,.202*L,.171],[s*.034,.214*L,.166],[s*.026,.246*L,.165]],.0027);
 strip(p,edge,[[0,.172*L,.173],[0,.239*L,.173],[0,.262*L,.167]],.0029);
 loft(p,cloth,[row(.278*L,.099,.100,.007),row(.329*L,.078,.077,.011),row(.366*L,.065,.060,.009)]);
 loft(p,edge,[row(.361*L,.066,.061,.009),row(.369*L,.064,.059,.009)]);

}
function strip(p,m,pts,r=.005){
 const c=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));
 return mesh(p,new T.TubeGeometry(c,Math.max(8,pts.length*4),r,6,false),m);
}
function group(p,name,x,y,z){const g=new T.Group();g.name=name;g.position.set(x,y,z);p.add(g);return g;}
function shade(color,f){return new T.Color(color).multiplyScalar(f);}
const sculptMixes={
 Oval:[.15,.09,.10,.23,.23,.20],Square:[.27,.25,.30,.05,.06,.07],Heart:[.02,.04,.06,.15,.44,.29],
 Long:[.41,.07,.32,.11,.03,.06],Broad:[.14,.55,.09,.04,.16,.02],
 Fine:[.03,.03,.08,.15,.31,.40],Angular:[.29,.06,.41,.11,.03,.10],Rounded:[.08,.11,.05,.43,.23,.10],Veteran:[.40,.14,.26,.06,.09,.05],Jade:[.025,.07,.065,.29,.43,.12],Ember:[.05,.015,.20,.16,.35,.225],
};
function formFace(p,s,f,hair,hue,preset,facialHair,eyes,bodyKind){
 const browRigKey=preset+':'+bodyKind;
 const frameMorph=({Orin:[0,0,0],Bram:[.0042,.0029,.0033],Mira:[-.0047,-.0023,-.0021],Sera:[-.0024,.0016,-.0015]})[bodyKind]??[0,0,0];
 const widthByPreset={Square:.030,Heart:.025,Long:.026,Broad:.031,Fine:.024,Angular:.027,Rounded:.029,Veteran:.026,Jade:.0249,Ember:.0271};
 const mw=widthByPreset[preset]??.027;
 const browShape=({
  Oval:[.0168,.0371,.0042,0],Square:[.0158,.0389,.00265,-.0005],Heart:[.0184,.0368,.0058,.0010],
  Long:[.0174,.0349,.0033,.0013],Broad:[.0154,.0401,.0031,-.0008],Fine:[.0198,.0344,.00495,.0015],
  Angular:[.0160,.0374,.00355,-.0009],Rounded:[.0187,.038,.0046,.0010],Veteran:[.0157,.0387,.0031,-.0004],Jade:[.0188,.0349,.0039,.0009],Ember:[.0187,.036,.0044,.0016]
 })[preset]??[.017,.0362,.0041,0];
 const styled=preset==='Jade'||preset==='Ember';
 const eyeFit=styled?(preset==='Ember'?[1.075,1.039]:[1.058,1.063]):[1,1];
 const [w,jaw,len,nose]=f,k=len/.08,B=skinSurface(s,'face',hairPalette[hue]??hairPalette[0],facialHair,preset==='Angular',mw,browShape,preset==='Veteran',styled?preset:''),H=material(hairPalette[hue]??hairPalette[0],.87);
 // The CC0 head-only topology has sculpted lids, jawline, nose and
 // ears. The template supplies connectivity, not the appearance:
 // our preset deltas remain intentionally subtle and continuous.
 const mix=sculptMixes[preset]??sculptMixes.Oval;
 // Each head uses different bone landmarks, not the same face uniformly
 // widened. Values are metres: cheek crest, jaw angle, chin, nose tip.
 const form={
  Oval:[.001,.0012,-.0008,.0022,-.0017,0,.0014,0],
  Square:[.0027,.0009,.0060,.0048,.0020,-.0035,.0018,.0022],
  Heart:[.0045,.0029,-.0023,-.0034,.0012,.0015,-.0018,-.0014],
  Long:[-.002,.0005,-.0018,-.0012,.0008,-.0051,.0030,.0012],
  Broad:[.0065,.0012,.0042,.0026,-.0019,.0008,-.0012,.0033],
  Fine:[-.0022,.0022,-.0035,-.0014,-.0016,.0013,.0010,-.0027],
  Angular:[.0026,.0031,.0015,-.0005,.0030,-.0018,.0014,.0012],
  Rounded:[.0068,-.0016,.0033,.0033,-.0023,.0034,-.0016,.0025],
  Veteran:[.0043,.0027,.0041,.0014,.0020,-.0026,.0021,.0013],
  Jade:[.0036,.0045,-.0049,-.0026,.0011,.0017,-.0015,-.0017],Ember:[.0045,.0041,-.0037,-.0021,.0024,.0004,.0014,-.0010]
 }[preset]??[0,0,0,0,0,0,0,0];
 const points=new Float32Array(referenceHead.length),smooth=(x,a,b)=>T.MathUtils.smoothstep(x,a,b);
 for(let i=0;i<referenceHead.length;i+=3){
  const x=referenceHead[i],y=referenceHead[i+1],z=referenceHead[i+2];
  const head=smooth(y,-.090,-.052),lower=head*(1-smooth(y,-.054,-.022));
  const cheek=head*smooth(y,-.044,-.015)*(1-smooth(y,.008,.056));
  const jawDelta=(jaw-.065)/.065,wDelta=(w-.079)/.079;
  const nasal=Math.exp(-((x/.017)**2)-(((y+.010)/.025)**2))*smooth(z,.044,.085);
  points[i]=x*(1+lower*.36*jawDelta+cheek*.41*wDelta+.28*head*wDelta);
  points[i+1]=y*(1+.21*(k-1)*head)+.003*(k-1)*lower;
  points[i+2]=z+(nose-.014)*.58*nasal+.005*wDelta*cheek;
  // Keep eyelid contact and the shoulder seam predictable while allowing
  // the jaw, cheek, nose, skull and ear shape to change independently.
  const orbital=(1-smooth(Math.abs(Math.abs(x)-.0308),.024,.046))*(1-smooth(Math.abs(y-.012),.023,.048))*smooth(z,.030,.051);
  const lips=(1-smooth(Math.abs(x),.045,.055))*(1-smooth(Math.abs(y+.049),.011,.028))*smooth(z,.065,.086);
  const blend=.72*smooth(y,-.075,-.035)*(1-orbital)*(1-.85*lips);
  for(let c=0;c<3;c++){
   let d=0;
   for(let j=0;j<mix.length;j++)d+=faceMorphs[j][i+c]*mix[j];
   points[i+c]+=.009*Math.tanh(d/.009)*blend;
  }
  const local=(v,c,r)=>Math.exp(-(((v-c)/r)**2));
  const mirrored=Math.sign(x),xa=Math.abs(x);
  const cheekBow=local(xa,.057,.023)*local(y,-.023,.028)*smooth(z,.019,.071);
  const jawHinge=local(xa,.062,.024)*local(y,-.062,.025)*smooth(z,.009,.057);
  const chinForm=local(x,0,.031)*local(y,-.074,.014)*smooth(z,.043,.078);
  const tipForm=local(x,0,.017)*local(y,-.015,.012)*smooth(z,.085,.105);
  const alar=local(xa,.013,.010)*local(y,-.024,.013)*smooth(z,.083,.104);
  points[i]+=mirrored*(form[0]*cheekBow+form[2]*jawHinge+form[3]*chinForm*smooth(xa,0,.018)+form[7]*alar);
  points[i+1]+=form[1]*cheekBow+form[5]*chinForm;
  points[i+2]+=form[4]*chinForm+form[6]*tipForm+.60*form[1]*cheekBow;
  // Family resemblance across presets, distinct craniofacial proportions
  // per body. The brow/hair are refit to this surface; the eyeball seat,
  // mouth aperture and matched neck boundary do not move.
  const zygoma=local(xa,.065,.031)*local(y,-.026,.025)*smooth(z,.019,.065);
  const mandible=local(xa,.063,.025)*local(y,-.062,.029)*smooth(z,.014,.059);
  const mental=local(xa,.014,.031)*local(y,-.077,.014)*smooth(z,.045,.080);
  const cheekSlope=local(xa,.062,.031)*local(y,-.045,.022)*smooth(z,.023,.066);
  const chinFade=smooth(y,-.096,-.074);
  points[i]+=mirrored*chinFade*(frameMorph[0]*mandible+.66*frameMorph[1]*zygoma);
  points[i+1]+=chinFade*(.40*frameMorph[2]*mental+.62*frameMorph[1]*zygoma);
  points[i+2]+=chinFade*(frameMorph[2]*mental+.60*frameMorph[1]*zygoma-.48*frameMorph[0]*cheekSlope);

  // Shape the bony orbital rim and the underlying fat pads separately.
  // Keep vertices on the cornea aperture fixed so the lids and tear
  // line still seal, even after changing head preset or blinking.
  const orbitalX=xa-.0308*(1+.10*wDelta);
  const orbitalY=y-.01126*(1+.10*(k-1));
  const orbitRad=Math.hypot(orbitalX/.0140,orbitalY/.0082);
  const exposed=smooth(z,.043,.063)*smooth(orbitRad,1.02,1.85);
  const orbitalRidge=local(orbitalX,.001,.021)*local(orbitalY,.019,.008);
  const templeDrop=local(orbitalX,.025,.014)*local(orbitalY,.008,.018);
  const socket=local(orbitalX,.004,.016)*local(orbitalY,.0095,.0047);
  const malar=local(orbitalX,.011,.019)*local(orbitalY,-.015,.008);
  const tearT=local(orbitalX+.007+.45*orbitalY,0,.0046)*local(orbitalY,-.011,.007);
  const strong=styled?.64:preset==='Angular'?1.29:preset==='Heart'?.75:1.;
  points[i+2]+=exposed*strong*(.0061*orbitalRidge-.0047*socket-.0041*templeDrop+.0044*malar-.0021*tearT);
  points[i+1]+=exposed*(.0010*orbitalRidge+.0015*malar);
  // Calm the neutral expression by dropping the upper lid into the
  // visible globe, not by shrinking or darkening the whole eyeball.
  const pupilAxis=orbitalX/.01382;
  const limbalCross=Math.sqrt(Math.max(0,1-pupilAxis*pupilAxis));
  if(limbalCross>0&&z>.059&&z<.083){
   const upperLid=orbitalY>=0;
   const neutralRim=(upperLid?.0052:-.0044)*limbalCross;
   const cornealZ=.05845+.01349*Math.sqrt(Math.max(0,1-pupilAxis*pupilAxis-(orbitalY/.0116)**2));
   const stick=(1-smooth(Math.abs(z-cornealZ),.0026,.0067))*local(orbitalY,neutralRim,upperLid?.0064:.0041)*limbalCross;
   const gazeShape=preset==='Ember'?.00126:preset==='Jade'?.00049:preset==='Angular'?.00150:preset==='Fine'?.00118:preset==='Rounded'?.00034:.00088;
   const quiet=bodyKind==='Bram';
   const adjustment=upperLid?-gazeShape*(x>0?1.06:.89)-(quiet?.00040:0):quiet?.00068:.00025;
   points[i+1]+=stick*adjustment;
   points[i+2]+=.00021*stick;
  }

  // Paired neck tendons run from the lateral jaw towards the lower
  // throat. Lift only the front plane, fade before entering the chin,
  // and leave the vertex count (including the neck bind) unchanged.
  const neckT=smooth(y,-.152,-.083),tendonX=.019+.038*neckT;
  const throat=smooth(z,.010,.046)*smooth(y,-.151,-.129)*(1-smooth(y,-.094,-.069));
  const leftBand=local(xa,tendonX,.008)*throat;
  const chain=local(xa,(tendonX+.011),.0085)*throat;
  points[i+2]+=(.0034*leftBand-.0009*chain)*(x>0?1.00:.93);
  // Reconstruct lip landmarks without breaking the atlas or changing the
  // closed mouth topology. The paired philtral columns taper into the nose.
  const faceFall=(d,r)=>Math.exp(-((d/r)**2));
  const frontM=smooth(z,.072,.087);
  const ax=Math.abs(x), cupidY=-.042+.0019*faceFall(ax-.007,.005)-.004*smooth(ax,.014,.030);
  // Blend vermilion into the muzzle; avoid a second protruding ledge
  // under the mouth. The natural seam follows the original topology.
  const facialLipHeight=styled?1.42:(preset==='Heart'||preset==='Rounded')?1.16:preset==='Fine'?.76:1.;
  const center=faceFall(x,mw*.76);
  const joinFat=faceFall(ax-mw*.54,.014)*faceFall(y+.046,.016);
  const deltaLip=facialLipHeight*(.00068*faceFall(y-cupidY,.0047)*center
   +.00087*faceFall(y+.0569,.0053)*center)
   -.00160*faceFall(y+.0617,.005)*center+.00115*joinFat;
  const mouthRegion=faceFall(y+.050,.016)*frontM*(1.-smooth(ax,mw,mw+.015));
  points[i]+=(mw/.027-1)*x*mouthRegion*.61;
  const taper=smooth(y,-.043,-.038)*(1-smooth(y,-.030,-.025));
  const philtrum=taper*(.0013*faceFall(ax-.0067,.0033)-.00115*faceFall(x,.0044));
  const corner=-.00086*faceFall(ax-mw,.0043)*faceFall(y+.050,.0054);
  points[i+2]+=(deltaLip+philtrum+corner)*frontM;
  if(styled){
   const edgeGate=local(xa,.048,.025)*local(y,-.062,.027)*smooth(z,.026,.075);
   const cheekLift=local(xa,.050,.025)*local(y,-.020,.026)*smooth(z,.030,.076);
   const cornerLift=local(xa,mw*.96,.0096)*local(y,-.051,.012)*frontM;
   const orbitalPad=local(xa,.038,.024)*local(y,.033,.011)*smooth(z,.023,.062);
   const jade=preset==='Jade';
   points[i]-=mirrored*(jade?.0036:.0024)*edgeGate;
   points[i+1]+=.0039*cheekLift+(jade?.0061:.0048)*cornerLift+.0017*orbitalPad;
   points[i+2]+=(jade?.0021:.0018)*cheekLift+.00105*orbitalPad-.00175*local(x,0,.018)*local(y,-.050,.010)*frontM;
   const eyeX=Math.sign(x)*.0308*(1+.10*wDelta),eyeY=.01126*(1+.10*(k-1));
   const rx=x-eyeX,ry=y-eyeY;
   const blend=(1-smooth(Math.abs(rx),.013,.026))*(1-smooth(Math.abs(ry),.009,.023))*smooth(z,.043,.061);
   points[i]+=rx*(eyeFit[0]-1)*blend;
   points[i+1]+=ry*(eyeFit[1]-1)*blend;

  }
  if(bodyKind==='Bram'){
   const [dy,dz]=restMouth(x,y,z);
   points[i+1]+=dy;points[i+2]+=dz;
  }
  if(bodyKind==='Bram'&&preset==='Veteran'){
   const [dx,dy,dz]=nasalCartilage(x,y,z);
   points[i]+=dx;points[i+1]+=dy;points[i+2]+=dz;
  }
  if(preset==='Veteran')sculptVeteran(points,i,x,y,z);
  if(preset==='Angular'){
   // A hand-directed hero sculpt, constrained away from the lids/lip seam.
   // Maintain real asymmetry without changing the head or gear pivots.
   const bell=(v,c,r)=>Math.exp(-(((v-c)/r)**2));
   const front=smooth(z,.030,.078),bridge=bell(x,0,.020)*bell(y,.003,.027)*front;
   const chin=bell(x,.003,.033)*bell(y,-.071,.018)*front;
   const edge=bell(Math.abs(x),.056,.024)*bell(y,-.054,.029)*front;
   const cheek=bell(Math.abs(x),.053,.023)*bell(y,-.017,.020)*front;
   const cheekBase=bell(Math.abs(x),.045,.020)*bell(y,-.038,.019)*front;
   const smileRoot=bell(Math.abs(x),.023,.0094)*bell(y,-.030,.017)*front;
   const browArch=bell(Math.abs(x),.038,.024)*bell(y,.040,.017)*front;
   const trace=bell(x,.049+.45*(y+.019),.0028)*bell(y,-.023,.016)*front;
   points[i]+=.0026*bridge-.0018*chin+Math.sign(x)*.0022*edge+(x>0?.0016:-.0009)*cheekBase;
   points[i+1]+=.0018*chin+.0029*cheek*(x<0?.69:1.)+.0019*browArch*(x>0?.83:-.30);
   points[i+2]+=.0041*bridge+.0038*chin+.0028*cheek-.0027*edge-.002*cheekBase-.0012*smileRoot-.00091*trace;
  }

 }
 if(faceUv.length!==points.length)throw new Error('Face topology does not match material coordinates');
 const referenceGeo=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(points,3)).setAttribute('headAtlas',new T.BufferAttribute(faceUv,3)).setIndex(new T.BufferAttribute(referenceIndices,1));referenceGeo.computeVertexNormals();
 mesh(p,referenceGeo,B);
 p.userData.neckSurface=referenceGeo;
 const eyeWidth=1+.10*(w-.079)/.079,eyeLength=1+.10*(k-1);
 const animateLids=fitLids(referenceGeo,eyeWidth,eyeLength,eyeFit);
 const expressionBrows=[];
 const animateExpression=bindExpression(referenceGeo,expressionBrows,styled?(preset==='Jade'?.44:.34):0);
 p.userData.fitExpression=animateExpression;
 const lashes=bindLashes(p,referenceGeo,H,.0308*eyeWidth,.01126*eyeLength,browRigKey);
 let lastLashPositionVersion=-1;
 p.userData.fitLids=(phase)=>{
  animateLids(phase);
  const revision=referenceGeo.attributes.position.version;
  if(lashes&&revision!==lastLashPositionVersion){lastLashPositionVersion=revision;lashes();}
 };
 if(facialHair==='Short beard')addFacialStrands(p,H,referenceGeo,browRigKey);
 const neckBind=[],restHead=Float32Array.from(points),restNormals=Float32Array.from(referenceGeo.getAttribute('normal').array);
 for(let i=0;i<points.length;i+=3){
  const weight=1-T.MathUtils.smoothstep(points[i+1],-.109,-.067);
  if(weight>0)neckBind.push([i,weight]);
 }
 const inv=new T.Quaternion(),prior=new T.Quaternion(),weighted=new T.Quaternion(),identity=new T.Quaternion(),vNeck=new T.Vector3();
 p.userData.fitNeck=()=>{
  if(1-Math.abs(prior.dot(p.quaternion))<.00000058)return;
  prior.copy(p.quaternion);inv.copy(prior).invert();
  const normals=referenceGeo.getAttribute('normal');
  for(const [i,weight] of neckBind){
   weighted.copy(identity).slerp(inv,weight);
   vNeck.fromArray(restHead,i).applyQuaternion(weighted).toArray(points,i);
   vNeck.fromArray(restNormals,i).applyQuaternion(weighted).toArray(normals.array,i);
  }
  referenceGeo.getAttribute('position').needsUpdate=true;normals.needsUpdate=true;
 };
 const makeCornea=()=>{
  return new T.MeshPhysicalMaterial({color:0xffffff,roughness:.35,clearcoat:bodyKind==='Bram'?.45:.69,
    clearcoatRoughness:.21,ior:1.37,specularIntensity:.72,metalness:0});
 };
 const irisColor=shade(EYE_TONES[eyes]??({Square:0x795638,Heart:0x647980,Fine:0x756b44,Long:0x70817a,Jade:0x795031,Ember:0x815536})[preset]??0x56624a,1);
 const gaze=new T.Vector2(.056,.023),leftGaze=new T.Vector2(),rightGaze=new T.Vector2();
 p.userData.gaze=gaze;
 p.userData.focusBothEyes=(distance)=>{
  // Each iris aims at the same point in space while still following the
  // shared glance. The normalized offset is small enough to avoid a
  // painted cross-eye on the near-facing iris.
  const focus=T.MathUtils.clamp(.047/distance,.014,.064);
  leftGaze.set(gaze.x+focus,gaze.y+.002);
  rightGaze.set(gaze.x-focus,gaze.y-.002);
 };
 p.userData.focusBothEyes(2.2);
 const viewTarget=new T.Vector3();
 p.userData.focusViewer=world=>{
  viewTarget.copy(world);p.worldToLocal(viewTarget);
  const x=.0308*(1+.10*(w-.079)/.079),y=.01126*(1+.10*(k-1));
  aimIris(viewTarget.x,viewTarget.y,viewTarget.z,-x,y,leftGaze.x,leftGaze.y,leftGaze);
  aimIris(viewTarget.x,viewTarget.y,viewTarget.z,x,y,rightGaze.x,rightGaze.y,rightGaze);
 };

 const litCornea=(localGaze)=>{
  const globe=makeCornea();
  globe.customProgramCacheKey=()=>'foundry-binocular-cornea-v7:'+bodyKind+':'+styled;
  globe.onBeforeCompile=shader=>{
   shader.uniforms.irisTone={value:irisColor};shader.uniforms.ocularGaze={value:localGaze};
  shader.vertexShader='varying vec3 ocularRest;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nocularRest=position;');
  shader.fragmentShader='varying vec3 ocularRest; uniform vec3 irisTone; uniform vec2 ocularGaze;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 lens=(ocularRest.xy-ocularGaze)*vec2(1.09,1.);
   float radius=length(lens),angle=atan(lens.y,lens.x),w=max(.006,fwidth(radius));
   float spokes=angle+.044*sin(angle*7.+17.*radius)+.016*cos(angle*31.-21.*radius);
   float fibers=.57+.19*sin(37.*spokes+15.*radius)+.13*cos(69.*spokes-9.*radius)+.09*sin(111.*spokes+21.*radius);
   float fiber=mix(.54,fibers,1.-smoothstep(.025,.16,fwidth(spokes)));
   float collarette=exp(-pow((radius-.278-.015*sin(8.*angle))/.043,2.));
   fiber+=.12*collarette;
   float cornealDepth=smoothstep(.15,.31,radius);
   vec3 stroma=mix(irisTone*.43,irisTone*1.24+vec3(.043,.028,.012),clamp(fiber,0.,1.));
   vec3 limbus=mix(stroma,irisTone*.25,smoothstep(.321,.416,radius)*.89);
   stroma=mix(limbus,mix(vec3(.009,.008,.007),stroma,cornealDepth),1.-smoothstep(.18,.29,radius));
   float pupil=1.-smoothstep(.172-w,.172+w,radius);
   stroma=mix(stroma,vec3(.009,.008,.007),pupil);
   float vein=smoothstep(.972,.997,sin(angle*11.+radius*17.+sin(angle*9.)))*smoothstep(.71,.91,radius);
   // Tint and shade the exposed globe from the actual eye-rest point.
   // Keep upper lid occlusion separate from the pupil and iris pattern.
   float horizon=smoothstep(.06,.61,ocularRest.y);
   float lowerRim=smoothstep(.11,.52,-ocularRest.y);
   float sides=smoothstep(.44,.97,abs(ocularRest.x));
   vec3 sclera=mix(vec3(.54,.52,.49),vec3(.42,.25,.25),.31*sides+.12*vein+.07*lowerRim);
   sclera*=.97-.34*horizon-.075*lowerRim;
   float iris=1.-smoothstep(${styled?'.423':bodyKind==='Bram'?'.428':'.391'}-w,${styled?'.453':bodyKind==='Bram'?'.458':'.421'}+w,radius);
   diffuseColor.rgb=mix(sclera,stroma*(1.-.19*horizon),iris*step(0.,ocularRest.z));
  `);
  };
  return globe;
 };
 const sample=new T.Mesh(referenceGeo,B),ray=new T.Raycaster(),rayDirection=new T.Vector3(0,0,-1);
 const surfaceZ=(x,y)=>{ray.set(new T.Vector3(x,y,.26),rayDirection);return ray.intersectObject(sample,false)[0]?.point.z??.066;};
 for(const side of [-1,1]){
  const x=side*.0308*(1+.10*(w-.079)/.079),y=.01126*(1+.10*(k-1)),z=.05845;
  const eye=ball(p,litCornea(side<0?leftGaze:rightGaze),x,y,z,.01382*eyeFit[0],.01160*eyeFit[1],.01349);
  eye.name=side<0?'left-cornea':'right-cornea';
  eye.castShadow=false;eye.receiveShadow=false;
  // Project hair centers and both edges to this precise head, rather
  // than laying a black arc on top. Hair turns from vertical at the
  // nose to nearly horizontal at each temple, with softer ends.
  const browId=browRigKey+':'+side;
  let browGeo=browCache.get(browId);
  if(!browGeo){
   const [browStart,browSpan,peak,browRaise]=browShape;
   const brow=(u,v)=>{
    const t=2*u-1,w=(styled?.00139:.0017)+(styled?.00172:.0020)*Math.sin(Math.PI*u)**.57,delta=side*.00045*Math.sin(2.4*u);
    return [side*(browStart+browSpan*u),.0328+peak*(1-t*t)-.0034*t+browRaise+v*w+delta];
   };
   const rnd=(i)=>((Math.sin(i*127.1+side*17.1)*43758.5453)%1+1)%1;
   const verts=[],indices=[],colors=[];
   for(let i=0;i<310;i++){
    const slot=i%62,row=Math.floor(i/62);
    const u=.011+.973*(slot+.2+.62*rnd(9*i+1))/62;
    const archTaper=.32+.68*Math.pow(Math.sin(Math.PI*u),.48);
    const spread=archTaper*((row-2)*.32+.24*(rnd(9*i+2)-.5)+.08*Math.sin(slot*2.4));
    const thin=(styled?.000051:.000067)+.000052*rnd(9*i+6);
    const [x,y]=brow(u,spread*.95-.19);
    const length=(.0024+.0034*rnd(9*i+5))*(1-.47*u)*(.68+.32*T.MathUtils.smoothstep(u,.0,.18));
    const moveX=side*length*(.23+.77*T.MathUtils.smoothstep(u,.12,.81));
    const moveY=length*(.83*(1-u)**1.53-.21*u);
    const dye=.70+.30*rnd(9*i+7),index=verts.length/3;
    for(let n=0;n<=5;n++){
     const t=n/5,xx=x+moveX*t**1.21,yy=y+moveY*t-.0012*t*t*(.3+.7*u);
     const tx=1.21*moveX*Math.max(.03,t)**.21,ty=moveY-.0024*t*(.3+.7*u),span=Math.max(1e-7,Math.hypot(tx,ty));
     const r=thin*(1-.88*t),dx=-ty*r/span,dy=tx*r/span;
     for(const d of [-1,1]){
      const px=xx+d*dx,py=yy+d*dy,zz=surfaceZ(px,py)+.00038+.00026*Math.sin(t*Math.PI);
      verts.push(px,py,zz);
      const z=dye*(.84+.19*Math.sin(.2+2.4*t));colors.push(z,z,z);
     }
     if(n){const j=index+2*n;indices.push(j-2,j-1,j,j,j-1,j+1);}
    }
   }
   browGeo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3))
    .setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(indices);
   browGeo.computeVertexNormals();browCache.set(browId,browGeo);
  }
  const matteBrow=H.clone();matteBrow.vertexColors=true;matteBrow.roughness=.77;
  const hairs=mesh(p,browGeo.clone(),matteBrow);hairs.name='surface-fit eyebrows';expressionBrows.push(hairs.geometry);hairs.castShadow=false;hairs.receiveShadow=false;

 }
 if(hair==='Shaved')return;
 if(hair==='Crop'||hair==='Braids'||hair==='Side sweep'||hair==='Waves'||hair==='Locs'||hair==='Bob'||hair==='Quiff'||hair==='Topknot'||hair==='Half-up'||hair==='Twin buns'||hair==='High crest'||hair==='Low tie'||hair==='Silk curtain'||hair==='Ribbon half-up'){
  const greying=preset==='Veteran'&&hue<4, silkGroom=hair==='Silk curtain'||hair==='Ribbon half-up';
  const crop=hair==='Crop',braided=hair==='Braids',swept=hair==='Side sweep',waves=hair==='Waves'||hair==='Silk curtain',locs=hair==='Locs',bob=hair==='Bob',quiff=hair==='Quiff',knot=hair==='Topknot',half=hair==='Half-up'||hair==='Ribbon half-up',lowTie=hair==='Low tie',twin=hair==='Twin buns',crest=hair==='High crest',id=browRigKey+':'+hair;let cap=cropCache.get(id);
  if(!cap){
   const L=40,A=64,verts=[],uv=[],tris=[],origin=new T.Vector3(0,.041,-.011),look=new T.Vector3(),start=new T.Vector3();
   for(let j=0;j<=L;j++)for(let i=0;i<=A;i++){
    const u=i/A,v=j/L,a=2*Math.PI*u,face=Math.max(0,Math.cos(a)),back=Math.max(0,-Math.cos(a));
    const center=Math.exp(-((Math.atan2(Math.sin(a),Math.cos(a))/.13)**2));
    const quiffLift=quiff?Math.exp(-((Math.atan2(Math.sin(a-.24),Math.cos(a-.24))/.71)**2))*Math.exp(-(((v-.42)/.255)**2))*T.MathUtils.smoothstep(v,0,.22):0;
    const fringe=swept?Math.exp(-((Math.atan2(Math.sin(a+.48),Math.cos(a+.48))/.58)**2)):0;
    const sideAngle=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));
    const sideburn=Math.exp(-(((sideAngle-1.12)/.104)**2));
    const partAngle=Math.atan2(Math.sin(a+.29),Math.cos(a+.29));
    const distinctive=silkGroom?(.162*Math.exp(-((partAngle/.38)**2))+.112*Math.exp(-((partAngle/.78)**2))-.066*face*Math.sin(a+.47)):0;
    const breakLine=(.004+.006*face)*Math.sin(29*a+.35*Math.sin(9*a))+.003*Math.sin(47*a);
    const edge=distinctive-.20+.54*face-.38*back+.026*Math.sin(a*3)+.010*Math.sin(a*5)+.008*face*Math.sin(a*17)
     +(braided?.095*center-.030*face+.15*back:0)-.36*fringe-(braided?.042:.168)*sideburn+breakLine*(silkGroom?.40:1)+(waves?-.15*face-.08*back:bob?-.226*face-.12*back:locs?-.047*face-.015*back:knot?.039*face+.10*back:half?-.085*face-.085*back:lowTie?.022*face-.080*back:twin?-.045*face- .06*back:crest?.099*face+.066*back:0);
    const parted=Math.exp(-((Math.atan2(Math.sin(a-.73),Math.cos(a-.73))/.110)**2))*Math.sin(Math.PI*v);
    const sweep=.0102*Math.exp(-((Math.atan2(Math.sin(a-.70),Math.cos(a-.70))/.74)**2))*Math.sin(Math.PI*v)**.74;
    const el=T.MathUtils.lerp(edge,Math.PI*.499,v);
    look.set(Math.sin(a)*Math.cos(el),Math.sin(el),Math.cos(a)*Math.cos(el));
    start.copy(origin).addScaledVector(look,.23);ray.set(start,look.clone().negate());
    const hit=ray.intersectObject(sample,false)[0];
    const swell=.0044*Math.exp(-((a-.91)**2)/.46)*Math.sin(Math.PI*v)*face;
    const fibers=.0012*Math.sin(13*a+8*v)*Math.sin(Math.PI*v);
    const crownLift=crop?.006*Math.exp(-(((v-.48)/.32)**2))*Math.exp(-((Math.atan2(Math.sin(a+.30),Math.cos(a+.30))/.86)**2)):0;
    const clipped=crop?T.MathUtils.smoothstep(sideAngle,.54,1.27)*(1-T.MathUtils.smoothstep(v,.12,.72)):0;
    const lift=Math.max(swept||waves||bob||half?.0039:.0012,.0009+.0046*Math.sin(Math.PI*.5*v)+.0016*face*v+swell+fibers+(braided?.002*Math.sin(12*a-9*v)*Math.sin(Math.PI*v)-.0035*center*Math.sin(Math.PI*v):bob?.0028*Math.sin(6*a+5*v)*Math.sin(Math.PI*v):sweep)
     +(quiff?.023*quiffLift:0)+(swept?(.019*fringe+.003*Math.cos(a-.35))*Math.sin(Math.PI*v)**.84-.0035*parted:0));
    const clippedLift=T.MathUtils.lerp(lift+crownLift,.00055+.0012*v,clipped);
    const pt=(hit?hit.point:origin.clone().addScaledVector(look,.078)).addScaledVector(look,clippedLift);
    verts.push(pt.x,pt.y,pt.z);uv.push(u,v);
   }
   for(let j=0;j<L;j++)for(let i=0;i<A;i++){const a=j*(A+1)+i,b=a+A+1;tris.push(a,a+1,b,b,a+1,b+1);}
   cap=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));cap.setIndex(tris);cap.computeVertexNormals();
   const norm=cap.getAttribute('normal'),m=new T.Vector3(),edgeN=new T.Vector3();
   for(let j=0;j<=L;j++){
    const i=j*(A+1),k=i+A;m.fromBufferAttribute(norm,i).add(edgeN.fromBufferAttribute(norm,k)).normalize();
    norm.setXYZ(i,m.x,m.y,m.z);norm.setXYZ(k,m.x,m.y,m.z);
   }
   cropCache.set(id,cap);
  }
  const groom=new T.MeshPhysicalMaterial({
   color:H.color,side:T.DoubleSide,roughness:locs?.83:braided||waves?.68:bob?.72:quiff?.64:knot?.69:swept?.66:.74,
   ior:1.44,specularIntensity:.39,specularColor:new T.Color(0xd3c2b0).lerp(H.color,.26),
   anisotropy:locs?.12:.34,anisotropyRotation:Math.PI*.5,envMapIntensity:.56,
   sheen:.23,sheenColor:shade(H.color.getHex(),1.36),sheenRoughness:.83
  });
  groom.alphaTest=silkGroom?.43:(crop||lowTie)?.003:.5;groom.alphaToCoverage=!crop&&!lowTie;
  if(crop||lowTie){groom.transparent=true;groom.side=T.FrontSide;groom.depthWrite=false;}
  groom.customProgramCacheKey=()=>'character-foundry-crop-weft12:'+hair+':'+greying;
  groom.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec2 foundryScalp;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfoundryScalp=uv;');
   shader.fragmentShader='varying vec2 foundryScalp;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float drift=sin(foundryScalp.y*9.)*.019+sin(foundryScalp.x*31.+foundryScalp.y*7.)*.011;
    float strand=(foundryScalp.x+drift)*452.;
    float antialias=1.-smoothstep(.26,1.8,fwidth(strand));
    float comb=.5+.5*cos(6.283185*strand);
    float rootShade=smoothstep(.02,.70,foundryScalp.y);
    float slowly=.5+.5*sin(foundryScalp.x*221.294+sin(foundryScalp.x*47.)*.4);
    float fineBoundary=mix(.5,comb,antialias);
    float edge=.004+.022*slowly+.013*fineBoundary;
    float rootPx=max(${silkGroom?'.028':'.0039'},.64*fwidth(foundryScalp.y));
    diffuseColor.a*=smoothstep(edge-rootPx,edge+rootPx,foundryScalp.y);
    ${lowTie?`
    float fringeBand=smoothstep(.035,.145,foundryScalp.y);
    float rootDither=.86+.14*mix(.5,comb,antialias);
    diffuseColor.a*=fringeBand*rootDither;
    `:''}
    ${crest?`
    float clippedSide=abs(sin(6.283185*foundryScalp.x));
    float fadeHeight=.62*smoothstep(.42,.98,clippedSide);
    diffuseColor.a*=smoothstep(fadeHeight-rootPx,fadeHeight+rootPx,foundryScalp.y);
    `:''}
    float bundlePhase=foundryScalp.x*177.+1.9*sin(foundryScalp.y*6.1)+.46*sin(foundryScalp.x*45.);
    float strandMix=mix(.5,.5+.5*cos(bundlePhase*6.283185),1.-smoothstep(.23,.98,fwidth(bundlePhase)));
    float density=.73+.24*rootShade+.17*mix(.5,comb,antialias)+.13*strandMix;
    float work=.5+.5*sin(foundryScalp.x*194.78+foundryScalp.y*21.);
    diffuseColor.rgb*=density*(.97+.07*work);
    ${greying?`
    float around=6.283185*foundryScalp.x;
    float temple=smoothstep(.39,.96,abs(sin(around)))*smoothstep(-.62,.26,cos(around));
    float nape=smoothstep(.14,.72,-cos(around));
    float roots=(.11+.36*temple+.13*nape)*(1.-smoothstep(.31,.86,foundryScalp.y))+.066;
    float lane=floor((foundryScalp.x+drift)*1117.);
    float salt=fract(sin(lane*24.81+1.247)*43758.54);
    float bundle=smoothstep(.61,.91,salt);
    float densityAA=1.-smoothstep(.36,1.7,fwidth((foundryScalp.x+drift)*1117.));
    float support=mix(.36,bundle,densityAA);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.084,.077,.068)*(.90+.14*density),clamp(roots*support,.0,.34));
    `:''}

    ${crop?`
    // Clipper fade is anatomical: the low side and nape show scalp,
    // while the longer front retains a dark leading edge.
    float direction=6.283185*foundryScalp.x;
    float sideBand=smoothstep(.15,.85,1.-cos(direction));
    float cutStart=.055+.167*sideBand+.014*sin(7.*direction);
    float grow=smoothstep(cutStart,cutStart+.237,foundryScalp.y);
    // Each shaved follicle has a staggered root and a short clipper
    // stroke. Use a cell coverage average at distance, rather than
    // repeating dark vertical stripes around the scalp.
    vec2 graph=vec2(foundryScalp.x*438.,foundryScalp.y*100.);
    vec2 cell=floor(graph),d=fract(graph)-.5;
    cell.x=mod(cell.x,438.);
    float key=dot(cell,vec2(21.71,147.89));
    vec2 jitter=vec2(fract(sin(key*.82+2.1)*43758.5),fract(sin(key*1.29+4.2)*24758.2))-.5;
    d-=.52*jitter;
    d.x+=d.y*(.34+.48*sin(4.*direction+5.*foundryScalp.y));
    float capsule=length(vec2(d.x,1.25*(d.y-clamp(d.y,-.16,.16))));
    float deriv=max(length(fwidth(graph)),.001);
    float fleck=1.-smoothstep(.112-.22*deriv,.112+.22*deriv,capsule);
    fleck=mix(fleck,.105,smoothstep(.47,1.23,deriv));
    float clipRoots=1.-smoothstep(.06,.43,foundryScalp.y-cutStart);
    float thinCoverage=.046+.30*fleck;
    float fineFade=mix(thinCoverage,1.0,grow);
    // Blend stripes out of the short growth, preserve directional
    // comb highlights within the longer part of the groom.
    diffuseColor.rgb*=mix(.94/(max(density,.25)*(.97+.07*work)),1.,1.-clipRoots*.80);
    diffuseColor.a*=fineFade*smoothstep(0.,.074+.058*sideBand,foundryScalp.y);
    `:''}

   `);
  };
  mesh(p,cap.clone(),groom);
  if(hair==='Ribbon half-up'){
   const metal=new T.MeshPhysicalMaterial({color:0xc69b5b,metalness:.73,roughness:.34});
   const jewel=new T.MeshPhysicalMaterial({color:0xc2a0a3,roughness:.29,clearcoat:.46,metalness:.07});
   const x=.0695,y=.064,z=.0547;
   for(const side of [-1,1]){
    const arc=new T.Mesh(new T.TorusGeometry(.0082,.00078,8,34,.85*Math.PI),metal);
    arc.position.set(-x+.0043*side,y+.0049*side,z-.0022*side);arc.rotation.set(.16,.39,-.74+.21*side);p.add(arc);
   }
   const pin=new T.Mesh(new T.SphereGeometry(.0034,14,10),jewel);
   pin.position.set(-x+.0011,y-.0025,z+.0015);pin.scale.set(1,.76,.59);p.add(pin);
  }

  if(braided){addBraids(p,H,w);return;}
  if(waves||bob||half){addWaves(p,H,w,cap,{short:bob,halfUp:half,curtain:hair==='Silk curtain',ribbon:hair==='Ribbon half-up',fringeSurface:surfaceZ});return;}
  if(locs){addLocs(p,H,cap,w);return;}
  if(knot){addTopknot(p,H,cap);return;}
  if(lowTie){addLowTie(p,H,cap);return;}
  if(twin||crest){addCrest(p,H,cap,twin);return;}
  let locks=cropLocks.get(id);
  if(!locks){
   const P=cap.getAttribute('position'),N=cap.getAttribute('normal'),verts=[],indices=[],color=[];
   const pt=new T.Vector3(),n=new T.Vector3(),v0=new T.Vector3(),v1=new T.Vector3();
   const locate=(u,v)=>{
    const x=((u%1+1)%1)*64,y=T.MathUtils.clamp(v,0,.99999)*40,i=Math.floor(x),j=Math.floor(y),a=j*65+i;
    pt.copy(v0.fromBufferAttribute(P,a).lerp(v1.fromBufferAttribute(P,a+1),x-i)).lerp(v0.fromBufferAttribute(P,a+65).lerp(v1.fromBufferAttribute(P,a+66),x-i),y-j);
    n.copy(v0.fromBufferAttribute(N,a).lerp(v1.fromBufferAttribute(N,a+1),x-i)).lerp(v0.fromBufferAttribute(N,a+65).lerp(v1.fromBufferAttribute(N,a+66),x-i),y-j).normalize();
   };
   for(let k=0;k<(quiff?155:swept?120:crop?249:156);k++){
    const rand=x=>((Math.sin(x*21.83)*18841.521)%1+1)%1;
    const key=k*7.191,origin=(rand(key)-.5)*(crop?.40:.65),root=(crop?.07:.036)+rand(key+1)*(crop?.59:.62);
    const reach=(quiff?.26:swept?.19:crop?.085:.12)+(crop?.16:.22)*rand(key+2),curl=(quiff?-.096:swept?-.10:crop?-.048:.040)+.040*rand(key+3),width=.00135+(crop?.00175:.0031)*rand(key+4);
    const lift=.00075+(quiff?.0027:.0019)*rand(key+5),base=verts.length/3,tint=.71+.41*rand(key+6);
    for(let j=0;j<=9;j++){
     const t=j/9,center=origin+curl*t**1.34,v=root+reach*t,w=width*3.1*t*(1-t)+width*.12;
     for(let i=-1;i<=1;i++){
      locate(center+i*w,v);
      const loft=(.00021+lift*(1-i*i*.47)*Math.sin(t*Math.PI)**1.12);
      pt.addScaledVector(n,loft);verts.push(...pt.toArray());
      const c=tint*(1-i*i*.22);color.push(c,c,c);
     }
     if(j)for(let i=0;i<2;i++){const a=base+3*(j-1)+i,b=a+3;indices.push(a,a+1,b,b,a+1,b+1);}
    }
   }
   locks=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3)).setAttribute('color',new T.Float32BufferAttribute(color,3)).setIndex(indices);
   locks.computeVertexNormals();cropLocks.set(id,locks);
  }
  const dye=H.clone();dye.vertexColors=true;dye.roughness=.61;
  if(greying){
   dye.color=H.color.clone().lerp(new T.Color(0x685f56),hue>2?.12:.08);
  }
  const locksMesh=mesh(p,locks.clone(),dye);locksMesh.castShadow=false;return;

 }

}
// Bind the contiguous clavicle, deltoid, elbow and wrist skin to
// our common equipment pivots. Segment remapping brings the source
// A-pose onto the same sockets as the original wardrobe rig.
let neckPairs;
const patternCache=new WeakMap();
function anatomicalUpper(spine,mat,b,L,arms,gloveMat,covered,sleeveMat,shortSleeve,head,fullShoulder=false,openCollar=false,explicitSleeve=false,underarmGusset=false){
 const data=upperReference.positions,index=upperReference.indices,sculpt=(b.feminine?femaleMorph:maleMorph).positions;
 const count=data.length/3,vertex=new Float32Array(data.length),nails=new Float32Array(count),weights=[],locals=[];
 const names=['shaft','hinge','palm'];
 const torsoPoint=(x,y,z)=>{
  const hy=.489+y,f=1-T.MathUtils.smoothstep(hy,.282,.345);
  const hips=1-T.MathUtils.smoothstep(hy,.031,.13),chest=T.MathUtils.smoothstep(hy,.12,.22);
  const ratio=hips*(b.hip/.155)+(1-hips)*(b.waist/.137)*(.86-.44*chest)+(1-hips)*(b.chest/.202)*(.14+.44*chest);
  const ax=Math.abs(x);
  // Blend the waist into the side of the rib cage. The widest-to-
  // narrowest transition is distributed up the torso instead of
  // pinching it in one band, and returns to zero at the pelvis seam.
  const waistCrest=T.MathUtils.smoothstep(hy,.047,.098)*(1-T.MathUtils.smoothstep(hy,.139,.226));
  const flankGate=T.MathUtils.smoothstep(ax,.048,.140);
  const feminineMass=b.arm>.054?.0115:.0086;
  const torsoMass=waistCrest*flankGate*(b.feminine?feminineMass*(covered?.63:1):b.arm>.063?.0108:.0062);
  const sideDepth=b.feminine?.0032*waistCrest*flankGate:0;

  const bell=(v,c,w)=>Math.exp(-(((v-c)/w)**2));
  const upperChest=bell(hy,.219,.06)*bell(ax,.084,.079);
  const lowChest=bell(hy,.180,.047)*bell(ax,.088,.059);
  const sternum=bell(ax,.0,.027)*bell(hy,.248,.079);
  const flank=bell(hy,.101,.052)*bell(ax,.128,.051);
  const front=T.MathUtils.smoothstep(z,.023,.072),deltoid=bell(ax,.159,.042)*bell(hy,.318,.052);
  const clavicle=bell(ax,.083,.073)*bell(hy,.308+.035*ax,.024)*front;
  const shoulderSlope=(b.feminine?.004:.008)*deltoid;
  const teresRise=bell(ax,.136,.043)*bell(hy,.249,.060);
  const serratusLine=bell(ax,.132,.043)*bell(hy,.178+.18*(ax-.105),.046);
  const tendonAt=.027+.055*T.MathUtils.smoothstep(hy,.318,.399);
  const tendon=bell(ax,tendonAt,.009)*bell(hy,.346,.047)*front;
  const clavDip=bell(ax,.071,.062)*bell(hy,.322+.16*ax,.015)*front;
  const pectoralShelf=bell(ax,.092,.073)*bell(hy,.168+.12*ax,.019)*front;
  const lowerSternum=bell(ax,.0,.017)*bell(hy,.210,.052)*front;
  // The rib cage, obliques and abdomen share a continuous contour;
  // never put discrete spheres or grooves on top of the base surface.
  const torsoFade=T.MathUtils.smoothstep(hy,.064,.108)*(1-T.MathUtils.smoothstep(hy,.204,.249));
  const archAt=.108+.28*ax;
  const costalArch=bell(hy,archAt,.021)*bell(ax,.074,.063);
  const flankSweep=bell(ax,.121-.24*(hy-.12),.040)*bell(hy,.151,.051);
  const lowerBelly=bell(hy,.091,.044)*bell(ax,.037,.034);
  const absAt=.035+.12*(hy-.116);
  const innerAbs=bell(ax,absAt,.032)*bell(hy,.134,.057);
  const linea=bell(ax,0,.0095)*bell(hy,.134,.044);
  const tone=(b.feminine?.59:1.00)*(b.depth>1.06?1.12:.90);
  const absSculpt=front*torsoFade*tone*(.0043*costalArch+.0041*flankSweep+.0035*lowerBelly+.0032*innerAbs-.0028*linea);
  const oblique=torsoFade*bell(ax,.150,.029)*bell(hy,.152,.056);

  const relief=(b.feminine?.003*upperChest:.015*upperChest-.018*lowChest+.005*sternum)*front
   -.0031*flank*front+sideDepth*front+.0028*serratusLine*front+.0037*clavicle+.0028*tendon-.0018*clavDip
   +(b.feminine?.0019:.0045)*pectoralShelf-.0015*lowerSternum+absSculpt;
  const back=1-T.MathUtils.smoothstep(z,-.067,-.032);
  const medialBlade=bell(ax,.087,.051)*bell(hy,.267-.31*(ax-.07),.067);
  const lumbar=bell(ax,.056,.041)*bell(hy,.119,.052);
  const spineWay=bell(ax,0,.014)*bell(hy,.211,.102);
  const lowerTrap=bell(ax,.044+.16*(hy-.169),.033)*bell(hy,.251,.076);
  const lat=bell(ax,.129,.071)*bell(hy,.181,.057);
  const dorsal=back*((b.feminine?.0045:.0075)*medialBlade+.0035*lumbar-.0026*spineWay+.0034*lowerTrap+.0048*lat*tone+.0029*teresRise);

  const [shoulderX,shoulderY,shoulderZ]=shoulderShape(x,hy,z,(b.feminine?.78:1.0)*(covered?.80:1));
  return new T.Vector3(x*(1+f*(ratio-1))*(1-deltoid*.019)+Math.sign(x)*(.0029*oblique*tone+torsoMass)+shoulderX,
   .489*L+y*(1+f*(L-1))-shoulderSlope+shoulderY,.012+z*(1+f*(b.depth-.985))+relief-dorsal+shoulderZ);
 };
 const convert=(x,y,z)=>new T.Vector3(x*.100,(y-7.15)*.084,(z-.61)*.092);
 const rigs=arms.map(({s,arm,fore,hand})=>{
  const a=convert(s*1.677,5.246,.146),e=convert(s*3.129,3.493,.132),w=convert(s*4.312,2.452,1.757);
  const axis0=e.clone().sub(a),len0=axis0.length(),axis1=w.clone().sub(e),len1=axis1.length();
  axis0.normalize();axis1.normalize();
  const down=new T.Vector3(0,-1,0);
  return {a,e,w,segments:names.map((name,i)=>{
   const axis=i===0?axis0:axis1,realLength=i===0?len0:len1;
   return {name,origin:[a,e,w][i],axis,q:new T.Quaternion().setFromUnitVectors(axis,down),length:i===0?.237*L:i===1?.213*L:realLength*.87,realLength,node:[arm,fore,hand][i]};
  })};
 });
 const rest=new T.Vector3();
 for(let i=0;i<count;i++){
  rest.fromArray(data,i*3);const h=rest.x<0?0:1;
  const torsoMask=(1-T.MathUtils.smoothstep(Math.abs(rest.x),.100,.160))*
   T.MathUtils.smoothstep(rest.y,-.41,-.31)*(1-T.MathUtils.smoothstep(rest.y,-.205,-.155));
  const form=torsoMask*(b.feminine?.55:.84);
  const off=(n,limit)=>T.MathUtils.clamp(sculpt[i*3+n]*form,-limit,limit);
  const verticalMorph=rearVerticalMorph(rest.z,off(1,.050));
  const anatomicalCore=torsoPoint(rest.x+off(0,.019),rest.y+verticalMorph,rest.z+off(2,.028));

  const x=Math.abs(rest.x);
  const shoulderSkin=T.MathUtils.smoothstep(rest.y,-.32,-.17)*(1-T.MathUtils.smoothstep(x,.209,.244));
  const armWeight=T.MathUtils.smoothstep(x,.131+.017*shoulderSkin,.221+.015*shoulderSkin)*
   Math.max(T.MathUtils.smoothstep(rest.y,-.42,-.27),T.MathUtils.smoothstep(x,.220,.285));
  const elbow=T.MathUtils.smoothstep(x,.263,.354);
  const wrist=T.MathUtils.smoothstep(x,.399,.458);
  const rw=[1-armWeight,armWeight*(1-elbow),armWeight*elbow*(1-wrist),armWeight*elbow*wrist];
  const local=rigs[h].segments.map((s,k)=>{
   const off=rest.clone().sub(s.origin),along=off.dot(s.axis);
   // The hand is not the same proportion as upper-arm muscle mass.
   // Keep wrists on their anchors, ease into the hand's own proportion.
   const bodyWidth=.96*b.arm/.058;
   const palmWidth=.96*(1+.40*(b.arm/.058-1));
   const palmMix=k===2?T.MathUtils.smoothstep(along,.017,.066):0;
   const width=T.MathUtils.lerp(bodyWidth,palmWidth,palmMix);
   off.addScaledVector(s.axis,-along).multiplyScalar(width).applyQuaternion(s.q);
   off.y-=along*s.length/s.realLength;
   if(k<2){
    // Rounded deltoid and triceps at the sleeve break; preserve elbow
    // and wrist size when garments use the same geometric sockets.
    const band=Math.exp(-(((along-(k===0?.065:.082))/(k===0?.042:.045))**2));
    const strength=covered?.35:1.;
    const profile=k===0?(.045-.13*Math.max(0,b.arm/.058-1)):.037;
    off.x*=1-strength*band*(k===0?.033:.016);
    off.z*=1+strength*profile*band;
    const [shapedX,shapedZ]=armForm(off.x,off.z,k,along/s.realLength,h?1:-1,b.arm/.058,covered);
    off.x=shapedX;off.z=shapedZ;
   }
   return off.toArray();
  });
  const hand=local[2],side=h?1:-1,handWidth=1+.40*(b.arm/.058-1);
  if(rw[3]>.92){
   const n=nailPlate(hand[0],hand[1],hand[2],side,1,handWidth);
   nails[i]=n;hand[0]+=side*.00033*n;
  }
  locals.push([anatomicalCore.toArray(),...local]);
  weights.push({h,rw});
 }
 const skinIndex=[],gloveIndex=[],sleeveIndex=[];
 const sleeveField=shortSleeve&&sleeveMat?weights.map(({rw},i)=>
  shortSleeveField(rw[1],rw[1]+rw[2],data[i*3],.489+data[i*3+1],locals[i][1][1],L,fullShoulder)
 ):null;
 const sleeveSeam=sleeveField?splitSleeveEdges(sleeveField,count):null;
 const cutPoints=sleeveSeam?.points??[];
 for(let j=0;j<index.length;j+=3){
  const tri=[index[j],index[j+1],index[j+2]];
  const behindTorso=tri.every(i=>{const y=.489+data[3*i+1];return weights[i].rw[0]>.94&&y>.032&&y<(openCollar?.216:.273);});
  if(covered&&behindTorso)continue;
  if(explicitSleeve&&tri.every(i=>sewnSleeveOwnsVertex(weights[i].rw,locals[i][2][1],L)))continue;
  const palm=tri.reduce((n,i)=>{
   const x=Math.abs(data[i*3]),y=data[i*3+1],z=data[i*3+2];
   // The thumb angles inward in the source pose; it mustn't fall
   // outside the glove because it is closer to the forearm in X.
   const grip=T.MathUtils.smoothstep(x,.365,.407)*Math.max(T.MathUtils.smoothstep(z,.077,.125),1-T.MathUtils.smoothstep(y,-.412,-.379));
   return n+Math.max(weights[i].rw[3],grip);
  },0)/3;
  const sleeve=tri.reduce((sum,i)=>sum+weights[i].rw[1]+weights[i].rw[2],0)/3;
  if(gloveMat&&palm>.28)gloveIndex.push(...tri);
  else if(sleeveSeam&&palm<.52){sleeveSeam.triangle(tri,sleeveIndex,skinIndex);}
  else if(sleeveMat&&palm<.52){
   const shoulderClosure=fullShoulder&&tri.every(i=>{
    const y=.489+data[i*3+1],x=Math.abs(data[i*3]);
    return x>.066&&y>.257&&y<.382;
   });
   const gusset=underarmGusset&&sleeve>.19&&tri.every(i=>{
    const y=.489+data[i*3+1],x=Math.abs(data[i*3]);
    return x>.109&&y>.174&&y<.305;
   });
   if(sleeve>.54||shoulderClosure||gusset)sleeveIndex.push(...tri);else skinIndex.push(...tri);
  }
  else skinIndex.push(...tri);
 }
 const positions=cutPoints.length?new Float32Array(3*(count+cutPoints.length)):vertex;
 const nailBed=cutPoints.length?new Float32Array(count+cutPoints.length):nails;
 if(cutPoints.length)nailBed.set(nails);
 const g=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(positions,3)).setAttribute('nailBed',new T.BufferAttribute(nailBed,1));
 const sections=[[mat,skinIndex]];
 if(gloveMat)sections.push([gloveMat,gloveIndex]);
 if(sleeveMat)sections.push([sleeveMat,sleeveIndex]);
 g.setIndex(new T.BufferAttribute(new Uint16Array(sections.flatMap(([,idx])=>idx)),1));
 let start=0;
 for(const [i,[,idx]] of sections.entries()){g.addGroup(start,idx.length,i);start+=idx.length;}
 mesh(spine,g,sections.map(([material])=>material));
 neckPairs??=matchNeckBoundary(referenceHead,referenceIndices,upperReference.positions,upperReference.indices);
 const neckJoin=joinNeck(head,g,neckPairs);
 const softenJointSurface=bindJointSurface(data,index);
 const tmp=new T.Vector3(),blend=new T.Vector3(),mats=[[],[]];
 let poseKey='';
 return {tailor(){
  let shape=patternCache.get(b);
  if(!shape){
   const samples=locals.map(([core],i)=>weights[i].rw[0]>.81?core:null);
   shape=buildTorsoPattern(samples,index,L,(_t,y)=>{
    const chest=T.MathUtils.smoothstep(y,.082*L,.23*L);
    return [T.MathUtils.lerp(b.waist,b.chest*.96,chest),T.MathUtils.lerp(.088,.114*b.depth,chest)];
   });
   patternCache.set(b,shape);
  }
  return shape;
 },frame(){
  const key=arms.map(({arm,fore,hand})=>[arm.rotation.x,arm.rotation.y,arm.rotation.z,fore.rotation.x,fore.rotation.y,fore.rotation.z,hand.rotation.x,hand.rotation.y,hand.rotation.z].join('/')).join(':');
  if(key===poseKey)return;poseKey=key;
  for(let h=0;h<2;h++){
   const [a,b,c]=rigs[h].segments.map(x=>x.node);a.updateMatrix();b.updateMatrix();c.updateMatrix();
   mats[h]=[a.matrix,a.matrix.clone().multiply(b.matrix),a.matrix.clone().multiply(b.matrix).multiply(c.matrix)];
  }
  for(let i=0;i<count;i++){
   const {h,rw}=weights[i],v=locals[i];blend.fromArray(v[0]).multiplyScalar(rw[0]);
   for(let k=1;k<4;k++)if(rw[k]>.00001){
    tmp.fromArray(v[k]);
    if(k===3)curlDigit(tmp,L,h?1:-1,arms[h].hand.rotation.x);
    tmp.applyMatrix4(mats[h][k-1]);blend.addScaledVector(tmp,rw[k]);
   }
   blend.toArray(vertex,i*3);
  }
  softenJointSurface(vertex);
  if(cutPoints.length){
   positions.set(vertex);
   for(let i=0;i<cutPoints.length;i++){
    const [a,b,f]=cutPoints[i],to=3*(count+i);
    for(let j=0;j<3;j++)positions[to+j]=vertex[3*a+j]*(1-f)+vertex[3*b+j]*f;
   }
  }
  neckJoin?.seal();g.attributes.position.needsUpdate=true;g.computeVertexNormals();neckJoin?.shade();g.computeBoundingSphere();
 }};
}
function fittedBaseTop(spine,b,L,fabric){
 // A soft, opaque arming layer with a separate underband, cut from
 // two fabric panels. Leave the side/overarm coverage on the fitted
 // volume while easing the front neckline into the shoulder straps.
 const body=finish(0x424b4f,'linen'),welt=finish(0x363d42,'hide'),thread=finish(0x6f7777,'linen');
 const band=(u,v)=>{
  const theta=(u-.5)*Math.PI*2,c=Math.cos(theta),x=Math.sin(theta);
  const front=Math.max(0,c),back=Math.max(0,-c),side=Math.abs(x);
  const neckline=.039*front**3+.015*back**2-.016*front*Math.exp(-((side-.59)**2)/.036);
  const y=(.151+.019*side+v*(.126-neckline+.006*side))*L;
  const flex=(.0023*Math.sin(11*theta+3*v)+.0014*Math.cos(21*theta-v*7))*Math.sin(Math.PI*v)**1.46;
  const silhouette=b.chest*(.901+.098*Math.sin(v*2.19))+.009;
  const gather=.0049*Math.max(0,front)**2*Math.sin(Math.PI*v)**1.51;
  const cup=.120*b.depth+.006+.009*Math.sin(v*Math.PI*.88)+gather;
  return [x*(silhouette+flex),y,.010+(cup+flex)*c];
 };
 surface(spine,body,band,73,30);
 const under=(u,v)=>{
  const [x,y,z]=band(u,.015+.17*v);
  const puff=1+.011*Math.sin(Math.PI*v);
  return [x*puff,y-.005*(1-v),.010+(z-.010)*puff];
 };
 surface(spine,fabric,under,73,9);
 const edge=(f,v)=>Array.from({length:65},(_,j)=>f(j/64,v));
 for(const v of [.09,.86])strip(spine,welt,edge(under,v),.0019);
 strip(spine,welt,edge(band,.987),.0022);
 for(const side of [-1,1]){
  // Converging seams carry tension from the band to each strap.
  for(const back of [false,true]){
   const seam=Array.from({length:23},(_,i)=>{
    const v=.17+.79*i/22,t=(back?Math.PI-(.91-.26*v):.89-.32*v)*side;
    const [x,y,z]=band(.5+t/(2*Math.PI),v);
    return [x*1.003,y,z+(back?-.0028:.0028)];
   });
   strip(spine,welt,seam,.00145);
  }
  const theta=.58*side,front=band(.5+theta/(2*Math.PI),.985);
  const back=band(.5+(side*Math.PI-theta)/(2*Math.PI),.976);
  const strap=(u,v)=>{
   const d=2*u-1,hump=Math.sin(v*Math.PI),w=.010*(.80+.20*hump);
   const x=T.MathUtils.lerp(front[0],back[0],v)+side*.024*hump;
   const y=T.MathUtils.lerp(front[1],back[1],v)+.070*L*hump**.84;
   const z=T.MathUtils.lerp(front[2],back[2],v)+.009*hump;
   return [x+d*w,y+.0018*(1-d*d),z+.0014*hump*(1-d*d)];
  };
  surface(spine,body,strap,14,29);
  for(const u of [.08,.92])strip(spine,thread,Array.from({length:24},(_,k)=>strap(u,k/23)),.00085);
 }
}
export function buildAvatar(options,catalog,classes){
 const {body='Orin',face='Oval',hair='Crop',facialHair='Clean-shaven',eyes='Natural',tone=3,hue=0,kit={}}=options,b=BODIES[body]??BODIES.Orin,L=b.height/1.8;
 const root=new T.Group(), pelvis=group(root,'pelvis',0,.93*L,0), spine=group(pelvis,'spine',0,.015*L,0);
 const skinColor=SKIN[tone]??SKIN[3],SK=skinSurface(skinColor,'body'),upperSkin=skinSurface(skinColor,'torso'),linen=finish(0x454846,'cloth'),binding=finish(0x655b4e,'cloth');
 const trunk=[row(-.035*L,b.hip,.099),row(.068*L,b.waist,.091),row(.184*L,b.chest,.116*b.depth,.009),row(.269*L,b.chest*.97,.110*b.depth,.003),row(.326*L,b.shoulder*.78,.091),row(.349*L,.082,.064),row(.361*L,.049,.045),row(.367*L,.035,.038)];
 const lowerCovered=Boolean(kit.pants||kit.robe),guardcoat=kit.robe==='glass-oracle-robe-2'||kit.robe==='cinder-witch-robe-2'||kit.robe==='moon-cantor-robe-1'||kit.pants==='moon-cantor-pants-1'||kit.robe==='reef-weaver-robe-1'||kit.pants==='reef-weaver-pants-1'||kit.robe==='ivory-arbiter-robe-1'||kit.pants==='ivory-arbiter-pants-1'||kit.robe==='bone-gardener-robe-1'||kit.pants==='bone-gardener-pants-1'||kit.pants==='cinder-witch-pants-1'||kit.robe==='cinder-witch-robe-1'||(kit.body==='hollow-monk-body-1'&&kit.pants==='hollow-monk-pants-0')||kit.robe==='hollow-monk-robe-1'||kit.pants==='hollow-monk-pants-1'||kit.robe==='glass-oracle-robe-1'||kit.pants==='glass-oracle-pants-1'||kit.robe==='mirror-duelist-robe-1'||kit.pants==='mirror-duelist-pants-1'||kit.pants==='ember-smith-pants-1'||kit.robe==='ember-smith-robe-1'||(kit.pants==='mirror-duelist-pants-0'&&['mirror-duelist-body-0','mirror-duelist-body-1'].includes(kit.body))||(kit.pants==='tide-physician-pants-0'&&kit.body==='tide-physician-body-0')||(kit.pants==='star-archivist-pants-0'&&kit.body==='star-archivist-body-0')||kit.robe==='reef-weaver-robe-0'||kit.robe==='glass-oracle-robe-0'||kit.robe==='ember-smith-robe-0'||kit.robe==='ironward-robe-0'||kit.robe==='sun-exile-robe-0'||kit.robe==='frost-shepherd-robe-0'||kit.robe==='thornrunner-robe-0'||kit.robe==='hollow-monk-robe-0'||kit.robe==='ivory-arbiter-robe-0'||kit.robe==='bell-keeper-robe-0'||kit.robe==='tide-physician-robe-0'||kit.robe==='star-archivist-robe-0'||kit.robe==='reef-weaver-robe-0'||kit.robe==='ink-cartographer-robe-0'||kit.robe==='mire-stalker-robe-0'||kit.robe==='cinder-witch-robe-0'||kit.robe==='bone-gardener-robe-0'||kit.robe==='mirror-duelist-robe-0'||kit.robe==='storm-lancer-robe-0'||kit.robe==='ironward-robe-1'||kit.robe==='tide-physician-robe-1'||kit.robe==='star-archivist-robe-1'||kit.robe==='thornrunner-robe-1';
 if(lowerCovered&&!guardcoat)loft(spine,linen,[row(-.083*L,b.hip*.91,.084),row(-.051*L,b.hip*1.068,.105),row(-.004*L,b.hip*1.079,.110),row(.045*L,b.waist*1.045,.101)]);
 if(lowerCovered&&!guardcoat)loft(spine,binding,[row(.022*L,b.hip*1.032,.113),row(.040*L,b.hip*.987,.108),row(.053*L,b.waist*1.109,.103)]);
 if(b.feminine&&kit.robe!=='glass-oracle-robe-2'&&kit.robe!=='cinder-witch-robe-2'&&kit.robe!=='moon-cantor-robe-1'&&kit.body!=='moon-cantor-body-1'&&kit.robe!=='reef-weaver-robe-1'&&kit.body!=='reef-weaver-body-1'&&kit.robe!=='ivory-arbiter-robe-1'&&kit.body!=='ivory-arbiter-body-1'&&kit.robe!=='bone-gardener-robe-1'&&kit.body!=='bone-gardener-body-1'&&kit.body!=='cinder-witch-body-1'&&kit.robe!=='cinder-witch-robe-1'&&kit.robe!=='salt-marshal-robe-1'&&kit.body!=='salt-marshal-body-1'&&kit.robe!=='hollow-monk-robe-1'&&kit.body!=='hollow-monk-body-1'&&kit.robe!=='glass-oracle-robe-1'&&kit.body!=='glass-oracle-body-1'&&kit.robe!=='mirror-duelist-robe-1'&&kit.body!=='mirror-duelist-body-1'&&kit.robe!=='ember-smith-robe-1'&&kit.body!=='ember-smith-body-1'&&kit.body!=='hollow-monk-body-0'&&kit.body!=='frost-shepherd-body-1'&&kit.robe!=='frost-shepherd-robe-1'&&kit.body!=='sun-exile-body-1'&&kit.robe!=='sun-exile-robe-1'&&kit.body!=='bell-keeper-body-1'&&kit.robe!=='bell-keeper-robe-1'&&kit.body!=='thornrunner-body-1'&&kit.robe!=='thornrunner-robe-1'&&kit.body!=='star-archivist-body-1'&&kit.robe!=='star-archivist-robe-1'&&kit.body!=='tide-physician-body-1'&&kit.robe!=='tide-physician-robe-1'&&kit.robe!=='ironward-robe-1'&&kit.body!=='ironward-body-1'&&kit.body!=='cinder-witch-body-0'&&kit.robe!=='cinder-witch-robe-0'&&kit.body!=='mirror-duelist-body-0'&&kit.robe!=='mirror-duelist-robe-0'&&kit.body!=='storm-lancer-body-0'&&kit.robe!=='storm-lancer-robe-0'&&kit.body!=='tide-physician-body-0'&&kit.robe!=='tide-physician-robe-0'&&kit.body!=='ivory-arbiter-body-0'&&kit.robe!=='ivory-arbiter-robe-0'&&kit.body!=='ink-cartographer-body-0'&&kit.robe!=='ink-cartographer-robe-0'&&kit.body!=='star-archivist-body-0'&&kit.robe!=='star-archivist-robe-0'&&kit.robe!=='hollow-monk-robe-0'&&kit.body!=='bone-gardener-body-0'&&kit.robe!=='bone-gardener-robe-0'&&kit.body!=='moon-cantor-body-0'&&kit.robe!=='moon-cantor-robe-0'&&kit.body!=='ember-smith-body-0'&&kit.robe!=='ember-smith-robe-0'&&kit.body!=='glass-oracle-body-0'&&kit.robe!=='glass-oracle-robe-0'&&kit.body!=='salt-marshal-body-0'&&kit.robe!=='salt-marshal-robe-0'&&kit.body!=='thornrunner-body-0'&&kit.robe!=='thornrunner-robe-0'&&kit.body!=='reef-weaver-body-0'&&kit.robe!=='reef-weaver-robe-0'&&kit.body!=='mire-stalker-body-0'&&kit.robe!=='mire-stalker-robe-0'&&kit.body!=='bell-keeper-body-0'&&kit.robe!=='bell-keeper-robe-0'&&kit.body!=='frost-shepherd-body-0'&&kit.robe!=='frost-shepherd-robe-0'&&kit.body!=='sun-exile-body-0'&&kit.robe!=='sun-exile-robe-0'&&kit.body!=='ironward-body-0'&&kit.robe!=='ironward-robe-0')fittedBaseTop(spine,b,L,linen);
 const head=group(spine,'head',0,.489*L,.012);
 head.scale.setScalar(({Bram:1.027,Mira:.972,Sera:.991})[body]??1.);
 
 formFace(head,SKIN[tone]??SKIN[3],FACES[face]??FACES.Oval,hair,hue,face,facialHair,eyes,body);
 const legs=[],arms=[];
 for(const s of [-1,1]){
  const upper=group(pelvis,'thigh'+s,s*b.hip*.51,-.047*L,0);
  const lower=group(upper,'shin'+s,0,-.393*L,.009);
  const foot=group(lower,'foot'+s,0,-.394*L,.004);
  const thigh=[row(-.407*L,b.leg*.53,.056,.008),row(-.306*L,b.leg*.73,.071,.007),row(-.120*L,b.leg*.93,.088),row(.020*L,b.leg,.089,-.014)];
  const shin=[row(-.394*L,.033,.042,.004),row(-.272*L,.038,.053,0),row(-.126*L,.054,.071,-.003),row(.014*L,b.leg*.57,.055,.012)];
  const legSkin=lowerCovered?anatomicalLeg(upper,lower,foot,SK,linen,b,L,s,Boolean(kit.boots),true):null;

  const arm=group(spine,'arm'+s,b.shoulder*s,.286*L,0);
  const fore=group(arm,'forearm'+s,0,-.237*L,.007);
  const hand=group(fore,'hand'+s,0,-.213*L,0);
  const bicep=[row(-.247*L,b.arm*.58,.034),row(-.201*L,b.arm*.68,.040),row(-.139*L,b.arm*.91,.043,-.002),row(-.047*L,b.arm*.99,.054),row(.014*L,b.arm*.93,.047),row(.043*L,b.arm*.45,.028)];
  const forearm=[row(-.226*L,b.arm*.44,.026),row(-.171*L,b.arm*.54,.032),row(-.085*L,b.arm*.75,.044,.003),row(-.033*L,b.arm*.73,.043,.002),row(.013*L,b.arm*.56,.033)];
  arm.rotation.z=s*.14;
  legs.push({upper,lower,foot,thigh,shin,legSkin,boot:kit.boots});
  arms.push({arm,fore,hand,bicep,forearm,s});
 }
 const naturalLower=lowerCovered?null:anatomicalLower(pelvis,spine,legs,SK,linen,b,L,Boolean(kit.boots));
 const byId=new Map(catalog.map(c=>[c.id,c]));
 const byClass=new Map(classes.map(c=>[c.id,c]));
 const gloveStyle=byClass.get(byId.get(kit.gloves)?.classId);
 const whitepassBody=kit.body==='frost-shepherd-body-1'||kit.robe==='frost-shepherd-robe-1';
 const carillonBody=kit.body==='bell-keeper-body-1'||kit.robe==='bell-keeper-robe-1';
 const observatoryBody=kit.body==='star-archivist-body-1'||kit.robe==='star-archivist-robe-1';
 const greenbriarBody=kit.body==='thornrunner-body-1'||kit.robe==='thornrunner-robe-1';
 const stormBody=kit.body==='storm-lancer-body-0'||kit.robe==='storm-lancer-robe-0';
 const inkBody=kit.body==='ink-cartographer-body-0'||kit.robe==='ink-cartographer-robe-0';
 const moonBody=kit.body==='moon-cantor-body-0'||kit.robe==='moon-cantor-robe-0';
 const oracleBody=kit.body==='glass-oracle-body-0'||kit.robe==='glass-oracle-robe-0';
 const frostFieldBody=kit.body==='frost-shepherd-body-0'||kit.robe==='frost-shepherd-robe-0';
 const thornFieldBody=kit.body==='thornrunner-body-0'||kit.robe==='thornrunner-robe-0';
 const marshalFieldBody=kit.body==='salt-marshal-body-0'||kit.robe==='salt-marshal-robe-0';
 const emberRobeSleeve=kit.robe==='ember-smith-robe-0';
 const reefRobeSleeve=kit.robe==='reef-weaver-robe-0';
 const tideFieldRobeSleeve=kit.robe==='tide-physician-robe-0';
 const cinderRobeSleeve=kit.robe==='cinder-witch-robe-0';
 const bastionSleeves=kit.body==='ironward-body-1'||kit.robe==='ironward-robe-1';
 const eclipsedSleeve=kit.robe==='sun-exile-robe-1';
 const kilnmaster=kit.body==='ember-smith-body-1'||kit.robe==='ember-smith-robe-1';
 const courtMirror=kit.body==='mirror-duelist-body-1'||kit.robe==='mirror-duelist-robe-1';
 const dawnPrism=kit.body==='glass-oracle-body-1'||kit.robe==='glass-oracle-robe-1';
 const laurelPilgrim=kit.body==='hollow-monk-body-1'||kit.robe==='hollow-monk-robe-1';
 const breakwater=kit.body==='salt-marshal-body-1'||kit.robe==='salt-marshal-robe-1';
 const rootwarden=kit.body==='bone-gardener-body-1'||kit.robe==='bone-gardener-robe-1';
 const tribunal=kit.body==='ivory-arbiter-body-1'||kit.robe==='ivory-arbiter-robe-1';
 const morrowtide=kit.body==='reef-weaver-body-1'||kit.robe==='reef-weaver-robe-1';
 const nocturne=kit.body==='moon-cantor-body-1'||kit.robe==='moon-cantor-robe-1';
 const silkPortrait=kit.robe==='glass-oracle-robe-2'||kit.robe==='cinder-witch-robe-2';
 const ashRegent=kit.body==='cinder-witch-body-1'||kit.robe==='cinder-witch-robe-1';
 const cutSleeve=silkPortrait||nocturne||morrowtide||tribunal||rootwarden||ashRegent||breakwater||laurelPilgrim||dawnPrism||courtMirror||kilnmaster||eclipsedSleeve||kit.robe==='tide-physician-robe-1'||kit.body==='mirror-duelist-body-0'||kit.robe==='mirror-duelist-robe-0'||bastionSleeves||frostFieldBody||cinderRobeSleeve||tideFieldRobeSleeve||reefRobeSleeve||emberRobeSleeve||marshalFieldBody||thornFieldBody||whitepassBody||carillonBody||observatoryBody||greenbriarBody||stormBody||inkBody||moonBody||oracleBody||kit.robe==='mire-stalker-robe-0';
 // These deep cuts need the underlying chest triangles across the
 // opening; the default hidden cloth region is above their cut edge.
 const openTailoredNeck=silkPortrait||nocturne||morrowtide||tribunal||rootwarden||ashRegent||breakwater||laurelPilgrim||dawnPrism||courtMirror||kilnmaster||marshalFieldBody||[kit.body,kit.robe].some(id=>['tide-physician-body-0','tide-physician-robe-0','frost-shepherd-body-0','frost-shepherd-robe-0','star-archivist-body-0','star-archivist-robe-0','reef-weaver-body-0','reef-weaver-robe-0','ivory-arbiter-body-0','ivory-arbiter-robe-0','storm-lancer-body-0','storm-lancer-robe-0','ink-cartographer-body-0','ink-cartographer-robe-0','ember-smith-body-0','ember-smith-robe-0','moon-cantor-body-0','moon-cantor-robe-0','hollow-monk-body-0','hollow-monk-robe-0','glass-oracle-body-0','glass-oracle-robe-0','bell-keeper-body-0','bell-keeper-robe-0','mire-stalker-body-0','mire-stalker-robe-0','bone-gardener-body-0','bone-gardener-robe-0','sun-exile-body-0','sun-exile-robe-0'].includes(id));
 const gloveMat=kit.gloves==='moon-cantor-gloves-1'?finish(0x383542,'hide'):kit.gloves==='reef-weaver-gloves-1'?finish(0x344e51,'hide'):kit.gloves==='ivory-arbiter-gloves-1'?finish(0x4b3540,'hide'):kit.gloves==='bone-gardener-gloves-1'?finish(0x4e4240,'hide'):kit.gloves==='cinder-witch-gloves-1'?finish(0x322732,'hide'):kit.gloves==='salt-marshal-gloves-1'?finish(0x28363d,'hide'):kit.gloves==='hollow-monk-gloves-1'?finish(0x575349,'linen'):kit.gloves==='glass-oracle-gloves-1'?finish(0x233b3b,'hide'):kit.gloves==='mirror-duelist-gloves-1'?finish(0x382e3e,'hide'):kit.gloves==='ember-smith-gloves-1'?finish(0x37282a,'hide'):kit.gloves==='ironward-gloves-0'?finish(0x47382e,'hide'):kit.gloves==='sun-exile-gloves-0'?finish(0x775640,'hide'):kit.gloves==='frost-shepherd-gloves-0'?finish(0x594a42,'hide'):kit.gloves==='bell-keeper-gloves-0'?finish(0x4b3931,'hide'):kit.gloves==='mire-stalker-gloves-0'?finish(0x454637,'hide'):kit.gloves==='reef-weaver-gloves-0'?finish(0x34524d,'hide'):kit.gloves==='thornrunner-gloves-0'?finish(0x5c4d3c,'hide'):kit.gloves==='glass-oracle-gloves-0'?finish(0x465163,'hide'):kit.gloves==='ember-smith-gloves-0'?finish(0x584036,'hide'):kit.gloves==='moon-cantor-gloves-0'?finish(0x36323c,'hide'):kit.gloves==='bone-gardener-gloves-0'?finish(0x3e3832,'hide'):kit.gloves==='hollow-monk-gloves-0'?finish(0x9b876e,'linen'):kit.gloves==='star-archivist-gloves-0'?finish(0x4a3c47,'hide'):kit.gloves==='ink-cartographer-gloves-0'?finish(0x39362f,'hide'):kit.gloves==='ivory-arbiter-gloves-0'?finish(0x56373b,'hide'):kit.gloves==='tide-physician-gloves-0'?finish(0x2e4246,'hide'):kit.gloves==='storm-lancer-gloves-0'?finish(0x303641,'hide'):kit.gloves==='cinder-witch-gloves-0'?finish(0x322b33,'hide'):kit.gloves==='mirror-duelist-gloves-0'?finish(0x303538,'hide'):kit.gloves==='sun-exile-gloves-1'?finish(0x443736,'hide'):kit.gloves==='frost-shepherd-gloves-1'?finish(0x483f37,'hide'):kit.gloves==='bell-keeper-gloves-1'?finish(0x492537,'linen'):gloveStyle?(gloveStyle.id==='salt-marshal'?finish(0x344049,'hide'):material(gloveStyle.family==='plate'?0x434b4c:gloveStyle.cloth,.83,gloveStyle.family==='plate'?.17:0)):null;
 const monkTunic=kit.body==='hollow-monk-body-0'||kit.robe==='hollow-monk-robe-0';
 const mireTunic=kit.body==='mire-stalker-body-0',mireCoat=kit.robe==='mire-stalker-robe-0';
 const boneVest=kit.body==='bone-gardener-body-0';
 const shortSleeve=boneVest||mireTunic||kit.body==='ember-smith-body-0'||kit.body==='sun-exile-body-0'||kit.robe==='sun-exile-robe-0'||kit.body==='tide-physician-body-1'||monkTunic;
 const sleeveMat=silkPortrait?finish(kit.robe==='glass-oracle-robe-2'?0x426c62:0x846450,'silk'):nocturne?finish(0x3b344e,'velvet'):morrowtide?finish(0x456b73,'waxed'):tribunal?finish(0x9c9386,'linen'):rootwarden?finish(0x536d62,'waxed'):ashRegent?finish(0x462a35,'velvet'):breakwater?finish(0x273b52,'wool'):laurelPilgrim?finish(0x6c8a83,'linen'):dawnPrism?finish(0x34444a,'linen'):courtMirror?finish(0x362a43,'velvet'):kilnmaster?finish(0x554247,'wool'):(kit.body==='ironward-body-0'||kit.robe==='ironward-robe-0')?finish(0x414b52,'mail'):eclipsedSleeve?finish(0x535467,'linen'):(kit.body==='sun-exile-body-0'||kit.robe==='sun-exile-robe-0')?finish(0x7a4a37,'linen'):(kit.body==='frost-shepherd-body-0'||kit.robe==='frost-shepherd-robe-0')?finish(0x435761,'linen'):kit.body==='bell-keeper-body-0'?finish(0x544642,'linen'):(kit.body==='thornrunner-body-0'||kit.robe==='thornrunner-robe-0')?finish(0x333e34,'linen'):(oracleBody)?finish(0x3c506b,'linen'):(kit.body==='ember-smith-body-0'||kit.robe==='ember-smith-robe-0')?finish(emberRobeSleeve?0x5d4c49:0x575254,'linen'):(kit.body==='moon-cantor-body-0'||kit.robe==='moon-cantor-robe-0')?finish(0x3c3754,'velvet'):whitepassBody?(kit.robe==='frost-shepherd-robe-1'?finish(0x505d53,'waxed'):finish(0x69776f,'wool')):carillonBody?finish(0x573249,'velvet'):greenbriarBody?finish(kit.robe?0x485b4c:0x435444,kit.robe?'waxed':'linen'):observatoryBody?finish(0x3e334e,'velvet'):(kit.body==='tide-physician-body-1'||kit.robe==='tide-physician-robe-1')?finish(0x3f645d,'linen'):bastionSleeves?finish(0x54392f,'linen'):stormBody?finish(kit.robe?0x304761:0x354962,'waxed'):(kit.body==='mirror-duelist-body-0'||kit.robe==='mirror-duelist-robe-0')?finish(0x304450,'linen'):(boneVest||kit.robe==='bone-gardener-robe-0')?finish(0x64604e,'linen'):(kit.body==='cinder-witch-body-0'||kit.robe==='cinder-witch-robe-0')?finish(kit.robe?0x402733:0x412d39,kit.robe?'velvet':'linen'):mireCoat?finish(0x535943,'waxed'):mireTunic?finish(0x3f4434,'hide'):inkBody?finish(kit.robe?0x3d5157:0x585b4c,kit.robe?'waxed':'linen'):(kit.body==='reef-weaver-body-0'||kit.robe==='reef-weaver-robe-0')?finish(reefRobeSleeve?0x426864:0x304e51,'linen'):(kit.body==='star-archivist-body-0'||kit.robe==='star-archivist-robe-0')?finish(0x282b47,'linen'):(kit.body==='tide-physician-body-0'||kit.robe==='tide-physician-robe-0')?finish(tideFieldRobeSleeve?0xa7afa1:0xa7a697,'linen'):kit.robe==='bell-keeper-robe-0'?finish(0x654338,'linen'):(kit.body==='ivory-arbiter-body-0'||kit.robe==='ivory-arbiter-robe-0')?finish(0x32303b,'linen'):shortSleeve?finish(monkTunic?0x938572:0x6a3e31,'cloth'):marshalFieldBody?(kit.robe==='salt-marshal-robe-0'?finish(0x2e404d,'waxed'):finish(0x435564,'wool')):(kit.body==='frost-shepherd-body-0'||kit.robe==='frost-shepherd-robe-0')?finish(0x394d58,'cloth'):kit.robe==='thornrunner-robe-0'?finish(0x475942,'cloth'):null;
 const naturalUpper=anatomicalUpper(spine,upperSkin,b,L,arms,gloveMat,Boolean(kit.body||kit.robe),sleeveMat,shortSleeve,head,silkPortrait||nocturne||morrowtide||tribunal||rootwarden||ashRegent||breakwater||laurelPilgrim||dawnPrism||courtMirror||kilnmaster||eclipsedSleeve||bastionSleeves||whitepassBody||carillonBody||kit.body==='thornrunner-body-1'||kit.robe==='thornrunner-robe-1'||kit.body==='star-archivist-body-1'||kit.robe==='star-archivist-robe-1'||kit.body==='tide-physician-body-1'||kit.robe==='tide-physician-robe-1'||kit.robe==='ironward-robe-1'||kit.body==='storm-lancer-body-0'||kit.robe==='storm-lancer-robe-0'||kit.body==='mirror-duelist-body-0'||kit.robe==='mirror-duelist-robe-0'||kit.body==='ironward-body-0'||kit.robe==='ironward-robe-0'||kit.body==='sun-exile-body-0'||kit.robe==='sun-exile-robe-0'||kit.body==='frost-shepherd-body-0'||kit.robe==='frost-shepherd-robe-0'||kit.body==='bell-keeper-body-0'||kit.robe==='bell-keeper-robe-0'||kit.body==='thornrunner-body-0'||kit.robe==='thornrunner-robe-0'||kit.body==='salt-marshal-body-0'||kit.robe==='salt-marshal-robe-0'||kit.body==='glass-oracle-body-0'||kit.robe==='glass-oracle-robe-0'||kit.body==='ember-smith-body-0'||kit.robe==='ember-smith-robe-0'||kit.body==='moon-cantor-body-0'||kit.robe==='moon-cantor-robe-0'||boneVest||kit.robe==='bone-gardener-robe-0'||kit.body==='cinder-witch-body-0'||kit.robe==='cinder-witch-robe-0'||mireTunic||mireCoat||monkTunic||kit.body==='tide-physician-body-0'||kit.robe==='tide-physician-robe-0'||kit.body==='star-archivist-body-0'||kit.robe==='star-archivist-robe-0'||kit.body==='ivory-arbiter-body-0'||kit.robe==='ivory-arbiter-robe-0'||kit.body==='reef-weaver-body-0'||kit.robe==='reef-weaver-robe-0'||kit.body==='ink-cartographer-body-0'||kit.robe==='ink-cartographer-robe-0',
  openTailoredNeck||whitepassBody||carillonBody||kit.body==='sun-exile-body-1'||kit.robe==='sun-exile-robe-1'||kit.body==='thornrunner-body-1'||kit.robe==='thornrunner-robe-1'||kit.body==='star-archivist-body-1'||kit.robe==='star-archivist-robe-1'||kit.body==='tide-physician-body-1'||kit.robe==='tide-physician-robe-1'||kit.robe==='ironward-robe-1'||kit.body==='ironward-body-1'||kit.body==='cinder-witch-body-0'||kit.robe==='cinder-witch-robe-0'||kit.body==='mirror-duelist-body-0'||kit.robe==='mirror-duelist-robe-0',cutSleeve,silkPortrait||nocturne||morrowtide||tribunal||rootwarden||ashRegent||breakwater||laurelPilgrim||dawnPrism||courtMirror||kilnmaster||eclipsedSleeve||kit.robe==='tide-physician-robe-1'||bastionSleeves||carillonBody||whitepassBody||greenbriarBody||emberRobeSleeve||reefRobeSleeve||inkBody||mireCoat||moonBody||tideFieldRobeSleeve||observatoryBody||cinderRobeSleeve||frostFieldBody||kit.body==='mirror-duelist-body-0'||kit.robe==='mirror-duelist-robe-0');
 const fit=(rows,dx,dz)=>rows.map(([y,x,z,d,c])=>row(y,x+dx,z+dz,d,c));
 const drapes=[],bells=[],clothFrames=[];
 const swing=(bell,angle,strength,offset)=>bells.push({bell,angle,strength,offset});
 const follow=(parent,side,back=false)=>{
  const cloth=group(parent,'cloth-panel',0,0,0);
  drapes.push({cloth,side,back});return cloth;
 };
 const tailoredHang=(parent,side,back=false,carry=.63,rings=null,weighted=false)=>{
  const cloth=group(parent.parent,'hip-sewn-cloth-panel',...parent.position.toArray());
  clothFrames.push(hangPanel(cloth,parent,L,side,back,carry,rings,weighted));return cloth;
 };
 for(const [slot,id] of Object.entries(kit)){
  if(slot==='robe'&&(id==='glass-oracle-robe-2'||id==='cinder-witch-robe-2')){
   fitSilkPortrait(id==='cinder-witch-robe-2',{spine,b,L,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{surface,strip,ball,material,loft,row,fit,follow});continue;
  }

  const c=byId.get(id);if(!c||c.status!=='prototype')continue;
  if(c.classId==='ironward'&&c.tier===0){
   fitIronwardField(slot,{spine,b,L,arms,legs,pattern:naturalUpper.tailor(),clothFrames,kit},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='thornrunner'&&c.tier===0){
   fitThornField(slot,{spine,b,L,arms,legs,pattern:naturalUpper.tailor(),clothFrames,kit},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='salt-marshal'&&c.tier===1){
   fitBreakwater(slot,{spine,b,L,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{surface,strip,ball,material,loft,row,fit,follow:tailoredHang});continue;
  }
  if(c.classId==='salt-marshal'&&c.tier===0){
   fitMarshal(slot,{spine,b,L,arms,legs,pattern:naturalUpper.tailor(),clothFrames,kit},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='glass-oracle'&&c.tier===1){
   fitDawnPrism(slot,{spine,b,L,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{surface,strip,ball,material,loft,row,fit,follow:tailoredHang});continue;
  }
  if(c.classId==='glass-oracle'&&c.tier===0){
   fitOracle(slot,{spine,b,L,arms,legs,pattern:naturalUpper.tailor(),clothFrames,kit},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='ember-smith'&&c.tier===1){
   fitKilnmaster(slot,{spine,b,L,arms,legs,pattern:naturalUpper.tailor(),clothFrames,kit},{surface,strip,ball,material,fit,loft,row,follow:tailoredHang});continue;
  }
  if(c.classId==='ember-smith'&&c.tier===0){
   fitEmber(slot,{spine,b,L,arms,legs,pattern:naturalUpper.tailor(),clothFrames,kit},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='moon-cantor'&&c.tier===1){
   fitNocturne(slot,{spine,b,L,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='moon-cantor'&&c.tier===0){
   fitMoon(slot,{spine,b,L,arms,legs,pattern:naturalUpper.tailor(),clothFrames,kit},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='hollow-monk'&&c.tier===1){
   fitPilgrimLaurel(slot,{spine,b,L,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{surface,strip,ball,material,loft,row,fit,follow:tailoredHang});continue;
  }
  if(c.classId==='hollow-monk'&&c.tier===0){
   fitMonk(slot,{spine,b,L,arms,legs,pattern:naturalUpper.tailor(),clothFrames,kit},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='reef-weaver'&&c.tier===1){
   fitMorrowtide(slot,{spine,b,L,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='reef-weaver'&&REEF_TAILORED.includes(slot)){
   fitReefCoast(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.tier===1&&c.classId==='bell-keeper'){
   fitCarillon(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='thornrunner'&&c.tier===1){
   fitGreenbriar(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='star-archivist'&&c.tier===1){
   fitObservatory(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='tide-physician'&&c.tier===1){
   fitTideMasterwork(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='ironward'&&c.tier===1){
   fitBastion(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='storm-lancer'&&STORM_READY.includes(slot)){
   fitStorm(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='mirror-duelist'&&c.tier===1){
   fitMirrorCourt(slot,{spine,b,L,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{surface,strip,ball,material,fit,loft,row,follow:tailoredHang});continue;
  }
  if(c.classId==='mirror-duelist'&&MIRROR_READY.includes(slot)){
   fitMirror(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='bone-gardener'&&c.tier===1){
   fitRootwarden(slot,{spine,b,L,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='bone-gardener'&&BONE_READY.includes(slot)){
   fitBone(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='cinder-witch'&&c.tier===1){
   fitAshRegent(slot,{spine,b,L,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{surface,strip,ball,material,loft,row,fit,follow:tailoredHang});continue;
  }
  if(c.classId==='cinder-witch'&&CINDER_READY.includes(slot)){
   fitCinder(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='mire-stalker'&&MIRE_READY.includes(slot)){
   fitMire(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='ink-cartographer'&&INK_READY.includes(slot)){
   fitInk(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='star-archivist'&&STAR_READY.includes(slot)){
   fitStar(slot,{spine,b,L,trunk,arms,legs,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='tide-physician'&&TIDE_READY.includes(slot)){
   fitTide(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='bell-keeper'&&BELL_READY.includes(slot)){
   fitBell(slot,{spine,b,L,trunk,arms,legs,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang,swing});continue;
  }
  if(c.classId==='ivory-arbiter'&&c.tier===1){
   fitTribunal(slot,{spine,b,L,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='ivory-arbiter'&&IVORY_READY.includes(slot)){
   fitIvory(slot,{spine,b,L,trunk,arms,legs,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='frost-shepherd'&&c.tier===1){
   fitWhitepass(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='frost-shepherd'&&FROST_READY.includes(slot)){
   fitFrost(slot,{spine,b,L,arms,legs,pattern:naturalUpper.tailor(),clothFrames,kit},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='sun-exile'&&c.tier===1){
   fitEclipsedSun(slot,{spine,b,L,trunk,arms,legs,kit,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  if(c.classId==='sun-exile'&&SUN_EXILE_READY.includes(slot)){
   fitSunExile(slot,{spine,b,L,arms,legs,pattern:naturalUpper.tailor(),clothFrames},{loft,row,fit,surface,strip,ball,material,follow:tailoredHang});continue;
  }
  const style=byClass.get(c.classId),plate=style.family==='plate',thorn=style.id==='thornrunner',oracle=style.id==='glass-oracle',marshal=style.id==='salt-marshal',smith=style.id==='ember-smith',monk=style.id==='hollow-monk',reef=style.id==='reef-weaver',moon=style.id==='moon-cantor';
  const C=finish(style.cloth,'cloth'),P=finish(plate?0x57656b:style.cloth,plate?'steel':reef?'pearl':smith?'hide':'cloth'),Tg=material(style.metal,.53,plate?.58:reef?.35:.08),D=finish(plate?0x323b40:moon?0x302738:reef?0x274e49:0x492e25,plate?'steel':'hide');
  const scalelet=(p,x,y,z,sx,sy)=>{const v=ball(p,Tg,x,y,z,sx,sy,.007);v.rotation.z=-x*.8;return v;};
  const crescent=(p,x,y,z,r)=>strip(p,Tg,Array.from({length:13},(_,j)=>{const a=-.42+j*3.98/12;return [x+r*Math.cos(a),y+r*Math.sin(a),z+.002*Math.sin(a)];}),r*.105);
  if(slot==='body'){
   if(plate){
    // Real padding between the wearing body and the dished plate
    // closes the waist without using a fake skin-colored seam.
    loft(spine,D,fit(trunk.slice(0,-1),.009,.010));
    loft(spine,D,[row(-.054*L,b.hip+.014,.117),row(-.019*L,b.hip+.016,.120),row(.042*L,b.waist+.026,.114)]);
   }
   if(plate){
    loft(spine,P,fit(trunk.slice(0,-1),.018,.013),{angle:1.92,start:1.22});
    const quilt=finish(0x51312d,'cloth'),stitch=material(0x7e5340,.85);
    ironwardPlate(spine,b,L,P,Tg,D,quilt);
    for(const a of arms){
     const tube=fit(a.bicep.slice(0,-1),.014,.013);
     // Fit a rolled cuff above the elbow instead of intersecting the joint.
     tube[0]=row(-.207*L,b.arm*.94,.053,.002);
     tube[1]=row(-.190*L,b.arm*.96,.057,.002);
     loft(a.arm,quilt,tube);
     for(const x of [-1,1])strip(a.arm,stitch,[[x*.033,-.197*L,.051],[x*.046,-.147*L,.056],[x*.036,-.044*L,.062]],.0021);
     loft(a.arm,stitch,[row(-.212*L,b.arm*.96,.055,.003),row(-.200*L,b.arm*.97,.056,.003)]);
     loft(a.arm,quilt,[row(-.213*L,b.arm*.76,.037,.003),row(-.211*L,b.arm*.96,.055,.003)]);
    }
   }else if(oracle){
    const indigo=finish(0x313752,'cloth'),perm=finish(0x516f88,'cloth'),piping=finish(0x9bafad,'pearl');
    loft(spine,indigo,fit(trunk.slice(0,-1),.022,.019));
    const vest=(u,v)=>{
     const q=2*u-1,a=q*1.44;
     const rx=T.MathUtils.lerp(b.waist+.027,b.chest+.044,Math.sin(Math.PI*v*.69));
     const rise=.017*Math.sin(3.14*q)+.018*q;
     return [rx*Math.sin(a),(-.021+.339*v+rise*v)*L,.011+(.143+.011*Math.sin(Math.PI*v)+.003*Math.cos(9*a-6*v))*Math.cos(a)];
    };
    surface(spine,perm,vest,42,18);
    for(const v of [.06,.94])strip(spine,piping,Array.from({length:19},(_,j)=>vest(j/18,v)),.0027);
    const ribbon=(u,v)=>{
     const mid=.19+.62*v,r=T.MathUtils.clamp(mid+(u-.5)*.235,.015,.985);
     const [x,y,z]=vest(r,v);
     return [x,y,z+.009+.005*Math.sin(u*Math.PI)];
    };
    surface(spine,indigo,ribbon,22,24);
    for(const u of [.04,.96])strip(spine,piping,Array.from({length:25},(_,j)=>ribbon(u,j/24)),.0031);
    const badge=mesh(spine,new T.OctahedronGeometry(.026),piping,.057,.200*L,.178);
    badge.scale.set(.70,1,.22);badge.rotation.z=.28;
   }else if(marshal){
    const wool=finish(0x28394a,'cloth'),lining=finish(0x51505b,'cloth'),facing=finish(0x55687a,'cloth'),metal=material(0xbfa777,.52,.39);
    loft(spine,wool,fit(trunk.slice(0,-1),.023,.016));
    const cut=(u,v)=>{
     const q=2*u-1,a=q*1.42;
     const width=T.MathUtils.lerp(b.waist+.040,b.chest+.041,Math.sin(Math.PI*.65*v));
     const dart=.007*Math.cos(7*a+5*v)*Math.sin(v*Math.PI);
     const y=(-.050+.407*v-.048*v*q*q)*L;
     return [width*Math.sin(a),y,.013+(.151+dart)*Math.cos(a)];
    };
    surface(spine,wool,cut,46,24);
    for(const side of [-1,1]){
     const lapel=(u,v)=>{
      const ctr=.50+side*(.035+.22*v),w=.098*Math.sin(Math.PI*v*.84);
      const [x,y,z]=cut(ctr+side*(u-.5)*w,.25+.73*v);
      return [x,y,z+.008+.011*Math.sin(Math.PI*u)];
     };
     surface(spine,facing,lapel,14,23);
     strip(spine,lining,Array.from({length:18},(_,j)=>lapel(.12,j/17)),.0030);
     for(const [fireY,fireX] of [[.25,.105],[.39,.101],[.53,.096]]){
      const [x,y,z]=cut(.5+side*fireX,fireY);
      ball(spine,metal,x,y,z+.005,.0060,.0069,.0044);
     }
     for(const a of arms){
      if(a.s!==side)continue;
      loft(a.arm,wool,fit(a.bicep.slice(0,-1),.010,.013));
      loft(a.fore,wool,fit(a.forearm.slice(0,-1),.011,.011));
      loft(a.fore,facing,[row(-.218*L,b.arm*.57,.031),row(-.172*L,b.arm*.78,.043)]);
     }
    }
    loft(spine,lining,[row(.269*L,.119,.111),row(.332*L,.086,.080,.010),row(.363*L,.067,.061,.012)]);
    const chain=Array.from({length:14},(_,j)=>{
     const [x,y,z]=cut(.62+.20*j/13,.75-.070*Math.sin(j/13*Math.PI));return [x,y,z+.006];
    });
    strip(spine,metal,chain,.0023);
   }else if(thorn){
    const bark=finish(0x304133,'hide'),felt=finish(0x514934,'cloth'),welt=finish(0x80623e,'hide');
    loft(spine,felt,fit(trunk.slice(0,-1),.011,.013));
    for(const side of [-1,1]){
     const fold=(u,v)=>{
      const bearing=side*(.014+u*1.42+.28*v);
      return [(b.waist+.024+.049*v)*Math.sin(bearing),(-.026+.337*v-.022*u*u)*L,.135*Math.cos(bearing)+.012*Math.sin(Math.PI*v)*(1-u)];
     };
     surface(spine,bark,fold,25,15);
     strip(spine,welt,Array.from({length:20},(_,j)=>fold(.04,j/19)),.0037);
     strip(spine,Tg,Array.from({length:20},(_,j)=>fold(.94,j/19)),.0020);
     for(let n=0;n<6;n++){
      const x=side*(.014+.014*n),y=(.079+.032*n)*L;
      strip(spine,welt,[[x,y,.136],[x+side*.013,y-.006,.139],[x+side*.024,y-.013,.132]],.0027);
     }
    }
    const belt=loft(spine,welt,[row(-.033*L,b.hip+.025,.115),row(.006*L,b.hip+.024,.122),row(.030*L,b.waist+.036,.121)]);
    belt.rotation.z=-.042;
    const pouch=group(spine,'Thornrunner travel pouch',b.hip*.84,-.014*L,.075);pouch.rotation.z=.12;pouch.rotation.y=.24;
    loft(pouch,welt,[row(-.066,.034,.023),row(-.047,.042,.032),row(-.011,.043,.034),row(.018,.039,.023)]);
    loft(pouch,bark,[row(.009,.043,.027),row(.020,.041,.024)]);
    ball(pouch,Tg,0,-.009,.032,.005,.006,.0028);
    for(const side of [-1,1])strip(pouch,Tg,[[side*.031,-.058,.016],[side*.035,-.039,.024],[side*.034,-.019,.028]],.0017);
   }else if(monk){
    const linen=finish(0x9b8972,'linen'),backstitch=finish(0xa8967e,'linen'),binding=finish(0x696250,'cloth'),sash=finish(0x594747,'cloth'),cord=material(0xc8a985,.91);
    loft(spine,linen,fit(trunk.slice(0,-1),.017,.018));
    const wrap=(u,v)=>{
     const a=-1.48+2.97*u;
     const depth=.151+.004*Math.cos(21*a+4*v)*Math.sin(Math.PI*v);
     const hemShape=.018*Math.cos(5*a+.54);
     return [(b.waist+.037+.039*Math.sin(Math.PI*v*.77))*Math.sin(a),(-.071+(.401+hemShape)*v)*L,.016+depth*Math.cos(a)];
    };
    surface(spine,backstitch,wrap,44,25);
    for(const side of [-1,1]){
     const border=(u,v)=>{
      const x=.50+side*(.32*v-.23)+(u-.5)*(.097+.024*Math.sin(Math.PI*v));
      const [a,y,z]=wrap(x,.27+.72*v);
      return [a,y,z+.006+.007*Math.sin(Math.PI*u)];
     };
     surface(spine,side<0?linen:binding,border,16,25);
     strip(spine,cord,Array.from({length:24},(_,j)=>border(.85,j/23)),.00155);
     const sleeve=arms.find(a=>a.s===side);
     loft(sleeve.arm,linen,fit(sleeve.bicep.slice(1),.010,.010));
     loft(sleeve.arm,binding,[row(-.204*L,b.arm*.91,.051),row(-.181*L,b.arm*.96,.055)]);
    }
    loft(spine,sash,[row(-.049*L,b.hip+.037,.168),row(-.028*L,b.hip+.035,.178),row(.023*L,b.waist+.051,.175),row(.039*L,b.waist+.046,.169)]);
    for(const y of [-.032,-.011,.009,.029])strip(spine,binding,[[-b.hip*.75,y*L,.126],[-.062,(y+.003)*L,.179],[.043,(y-.007)*L,.180],[b.hip*.71,y*L,.135]],.00225);
    const knot=group(spine,'Wrapped sash knot',.075,-.009*L,.163);
    const knotPath=[[-.037,.012,.001],[-.020,.021,.023],[.017,.019,.030],[.026,-.006,.025],[-.000,-.018,.019],[-.023,-.040,.010]];
    strip(knot,linen,knotPath,.006);
    strip(knot,sash,[[-.010,.009,.023],[.006,-.020,.027],[.024,-.072,.020],[.018,-.096,.014]],.008);
   }else loft(spine,P,fit(trunk.slice(0,-1),oracle?.024:.019,oracle?.020:.015));
   if(!monk)loft(spine,D,[row(-.009*L,b.hip+.017,.119),row(.035*L,b.waist+.032,.116)]);
   if(!plate&&!oracle&&!marshal&&!monk)strip(spine,Tg,[[-b.chest*.68,.253*L,.100],[0,.214*L,.143],[b.chest*.73,.252*L,.098]],.005);
   if(!monk)for(const side of [-1,1])strip(spine,D,[[side*b.chest*.63,.084*L,.091],[side*b.chest*.72,.177*L,.117],[side*b.chest*.72,.283*L,.101]],plate?.003:.009);
   if(smith){
    loft(spine,D,[row(-.042*L,.164,.137),row(.075*L,.155,.142),row(.274*L,.117,.161)],{start:-.71,angle:.71,sections:30});
    for(const x of [-.057,.057])for(const y of [.1,.14,.18])ball(spine,Tg,x,y*L,.143,.006,.006,.004);
   }
   if(reef)for(let i=0;i<5;i++)for(let j=-2;j<=2;j++)scalelet(spine,j*.038+(i%2?.012:0),(.075+i*.036)*L,.135+.013*Math.cos(j*.65),.019,.022);
   if(moon){crescent(spine,-.023,.208*L,.151,.046);for(const i of [-1,1])strip(spine,Tg,[[i*.135,.054*L,.116],[i*.112,.151*L,.137],[i*.076,.277*L,.111]],.0038);}

  }else if(slot==='pants'){
   for(const l of legs){
    loft(l.upper,plate?D:C,fit(l.thigh,oracle?.027:.013,.011));loft(l.lower,C,fit(l.shin,oracle?.019:.009,.008));
    if(plate){
     const padded=finish(0x482d28,'cloth');
     // Recessed mail gaps and overlapping articulated thigh plates.
     // The fitted trousers still exist under the plates for mixed kits.
     for(let n=0;n<3;n++){
      const cuisse=(u,v)=>{
       const q=2*u-1,a=q*1.02,c=1-q*q;
       const w=b.leg*(.86-.08*n)+.018;
       const y=(-.067-.082*n-.096*v+.022*q*q)*L;
       return [w*Math.sin(a),y,.011+(.087-.010*n)*Math.cos(a)+.008*c*Math.sin(v*Math.PI)];
      };
      surface(l.upper,n===1?D:P,cuisse,28,12);
      strip(l.upper,Tg,Array.from({length:18},(_,j)=>cuisse(j/17,.95)),.0022);
     }
     const poleyn=(u,v)=>{
      const theta=2*Math.PI*u,r=Math.sin(v*Math.PI*.5),c=Math.cos(theta);
      const z=.073+.014*(1-r*r)+.008*(1-Math.abs(Math.sin(theta))*r);
      return [.061*r*Math.sin(theta)*(.90+.10*c),(.018+.055*r*c-.014*Math.pow(Math.max(0,-c),7)*r)*L,z];
     };
     loft(l.lower,padded,[row(-.080*L,.065,.061),row(.057*L,.065,.065)]);
     surface(l.lower,P,poleyn,36,11);
     strip(l.lower,Tg,Array.from({length:22},(_,j)=>poleyn(j/21,.96)),.0029);
    }
    else if(marshal){
     const canvas=finish(0x334457,'cloth'),thread=material(0x6d797d,.86),seam=finish(0x273643,'hide');
     const sidePanel=(u,v)=>{
      const a=(u-.5)*.99+1.05,wrink=.006*Math.cos(15.*v+2.*u)*Math.sin(Math.PI*v);
      return [(b.leg*(.94-.32*v)+.022+wrink)*Math.sin(a),(.009-.352*v)*L,.092*Math.cos(a)+.031];
     };
     surface(l.upper,canvas,sidePanel,22,24);
     for(const pos of [.08,.91])strip(l.upper,thread,Array.from({length:17},(_,j)=>sidePanel(pos,j/16)),.0020);
     const kneePatch=(u,v)=>{
      const q=2*u-1,a=q*.94;
      return [(.049+.015*v)*Math.sin(a),(-.105+.188*v+.018*q*q*v)*L,.057*Math.cos(a)+.018+.006*Math.sin(v*Math.PI)];
     };
     surface(l.lower,seam,kneePatch,25,12);
     strip(l.lower,thread,Array.from({length:16},(_,j)=>kneePatch(j/15,.12)),.0024);
    }
    else if(oracle){
     const cloth=finish(0x485674,'cloth'),silver=finish(0x8c9ea6,'pearl');
     const pleat=(u,v)=>{
      const q=2*u-1,a=q*1.33,wrinkle=.0069*Math.cos(a*13.+v*4.1)*Math.sin(v*Math.PI*.91);
      const rx=(b.leg+.047)*(1-.39*v);
      return [(rx+wrinkle)*Math.sin(a),(.008-.311*v-.025*q*q*v)*L,.009+(.136-.044*v+wrinkle)*Math.cos(a)];
     };
     surface(l.upper,cloth,pleat,42,20);
     for(const rail of [.13,.87])strip(l.upper,silver,Array.from({length:23},(_,j)=>pleat(rail,j/22)),.0024);
     strip(l.upper,D,Array.from({length:18},(_,j)=>pleat(j/17,.91)),.0041);
     for(let j=0;j<3;j++)loft(l.lower,cloth,[row((-.255+.033*j)*L,.050+.009*j,.058+.008*j),row((-.239+.033*j)*L,.053+.009*j,.062+.008*j)]);
    }
    else if(thorn){
     const reinforced=finish(0x3f452e,'hide'),thread=material(0x835f3c,.89);
     const knee=(u,v)=>{
      const q=2*u-1,c=Math.cos(q*1.03);
      return [(.057+.009*v)*Math.sin(q*1.03),(-.063+.136*v-.018*q*q)*L,.071*c+.016*(1-q*q)*Math.sin(v*Math.PI)];
     };
     surface(l.lower,reinforced,knee,24,13);
     for(const edge of [.08,.92])strip(l.lower,thread,Array.from({length:16},(_,j)=>knee(j/15,edge)),.0025);
     for(const seam of [-1,1])strip(l.upper,thread,[[seam*.044,-.370*L,.048],[seam*.064,-.238*L,.075],[seam*.071,-.096*L,.086],[seam*.085,.012*L,.067]],.0023);
     for(const n of [.36,.60])strip(l.upper,reinforced,Array.from({length:19},(_,j)=>{
      const a=-1.44+j*2.88/18;return [.091*Math.sin(a),(-.28+n*.12+.016*Math.sin(a))*L,.089*Math.cos(a)+.017];
     }),.0060);
    }
    else for(const x of [-1,1])strip(l.upper,Tg,[[x*.053,-.359*L,.047],[x*.070,-.17*L,.068],[x*.075,-.02*L,.068]],oracle?.0058:.0036);
    if(smith)loft(l.upper,D,[row(-.372*L,.058,.085),row(-.308*L,.084,.096),row(-.243*L,.080,.090)],{angle:1.0,start:-1});
    if(monk)for(let j=0;j<5;j++)loft(l.lower,material(j%2?0xa38c70:0x8a755d,.94),[row((-.333+.028*j)*L,.051+.004*j,.059+.003*j),row((-.319+.028*j)*L,.052+.004*j,.060+.003*j)]);
    if(reef)for(let j=0;j<5;j++)for(const x of [-.025,.026])scalelet(l.upper,x,(-.285+.046*j)*L,.083+.003*j,.017,.026);
    if(moon)for(const x of [-1,1])strip(l.upper,Tg,[[x*.047,-.345*L,.050],[x*.067,-.194*L,.071],[x*.065,-.058*L,.090]],.0049);

   }
  }else if(slot==='robe'){
   if(plate){
    const cloth=finish(0x4c261f,'cloth'),leather=finish(0x4a3027,'hide'),facing=finish(0x704434,'cloth');
    loft(spine,cloth,fit(trunk.slice(0,-1),.020,.018));
    loft(spine,facing,[row(-.079*L,b.hip+.046,.125),row(-.040*L,b.hip+.042,.137),row(-.001*L,b.hip+.036,.136),row(.033*L,b.waist+.038,.127)]);
    loft(spine,leather,[row(-.032*L,b.hip+.045,.141),row(-.007*L,b.hip+.044,.142),row(.018*L,b.waist+.048,.137)]);
    const collar=[row(.268*L,.116,.111),row(.324*L,.084,.077,.011),row(.367*L,.066,.058,.010)];
    loft(spine,facing,collar);
    for(const s of [-1,1]){
     strip(spine,Tg,[[s*.090,.332*L,.081],[s*.086,.270*L,.121],[s*.052,.167*L,.143],[s*.036,.054*L,.132]],.003);
     strip(spine,leather,[[s*.124,.312*L,.081],[s*.116,.209*L,.131],[s*.079,.110*L,.138]],.0048);
    }
    for(const [i,l] of legs.entries()){
     loft(l.upper,cloth,fit(l.thigh,.005,.006));loft(l.lower,cloth,fit(l.shin,.006,.006));
     const s=i?1:-1;
     const panel=(u,v,back=false)=>{
      const a=(u-.5)*(back?1.69:1.26)+s*(back?-.23:.40);
      const d=Math.abs(u-.5)*2,r=b.leg*(1.08+.51*v),z=.118+.028*v;
      const pleat=.007*Math.sin(u*Math.PI*3.2)*Math.sin(.43+v*2.1);
      return [r*Math.sin(a),( .044-.401*v+.050*v*d*d)*L,(back?-1:1)*(z*Math.cos(a)+pleat)];
     };
     for(const back of [false,true]){
      surface(l.upper,back?cloth:facing,(u,v)=>panel(u,v,back),34,18);
      for(const pos of [.03,.97])strip(l.upper,leather,Array.from({length:18},(_,j)=>panel(pos,j/17,back)),.0035);
      strip(l.upper,Tg,Array.from({length:18},(_,j)=>panel(j/17,.94,back)),.0028);
     }
    }
    const buckle=mesh(spine,new T.TorusGeometry(.018,.0030,6,16),Tg,0,-.004*L,.146);buckle.scale.x=1.30;
   }else if(thorn){
    const olive=finish(0x475942,'cloth'),moss=finish(0x617252,'cloth'),underside=finish(0x343c2d,'cloth'),
     binding=finish(0x6c5034,'hide'),thread=material(0xa38b5b,.91);
    loft(spine,underside,fit(trunk.slice(0,-1),.021,.021));
    const mantle=(u,v)=>{
     const q=2*u-1,a=q*1.43,r=b.waist+.044+.048*Math.sin(.68*Math.PI*v);
     const bend=.019*q*v+.005*Math.cos(a*11+v*6)*Math.sin(Math.PI*v);
     const scoop=(q*q*.022+.052*Math.exp(-((q/.31)**2)))*v**4;
     return [(r+bend)*Math.sin(a),(-.058+.408*v-scoop)*L,.020+(.148+bend*.19)*Math.cos(a)];
    };
    surface(spine,olive,mantle,43,20);
    const overlap=(u,v)=>{
     const path=.23+.55*v+(u-.5)*.181;
     const [x,y,z]=mantle(path,.14+.78*v);
     return [x,y,z+.010+.006*Math.sin(u*Math.PI)];
    };
    surface(spine,moss,overlap,19,31);
    for(const edge of [.02,.95])strip(spine,thread,Array.from({length:22},(_,i)=>overlap(edge,i/21)),.0020);
    const lapel=(u,v)=>{
     const q=2*u-1,alpha=q*1.11;
     return [(b.chest*.59+.047*v)*Math.sin(alpha),(.325-.102*v-.029*q*q)*L,.020+(.112+.029*v)*Math.cos(alpha)];
    };
    surface(spine,moss,lapel,30,18);
    strip(spine,binding,Array.from({length:23},(_,i)=>lapel(i/22,.95)),.0041);
    for(const f of [0,1]){
     const [x,y,z]=lapel(f?.56:.46,.64);
     ball(spine,Tg,x,y,z+.007,.0065,.009,.0034);
    }
    // Rest a folded hood against the upper back instead of suspending it.
    const hood=(u,v)=>{
     const q=2*u-1,r=Math.sin(Math.PI*(.2+.8*v));
     return [(b.shoulder*.56+.025*r)*q,(.369-.171*v-.075*q*q*(1-v))*L,
      -.050-.104*r*(1-.56*q*q)-.036*v];
    };
    surface(spine,moss,hood,35,22);
    strip(spine,binding,Array.from({length:25},(_,i)=>hood(i/24,.96)),.0043);
    for(const a of arms){
     loft(a.arm,olive,fit(a.bicep.slice(0,-1),.015,.015));
     loft(a.fore,olive,fit(a.forearm.slice(0,-1),.014,.016));
    }
    loft(spine,binding,[row(-.072*L,b.hip+.048,.153),row(-.035*L,b.hip+.051,.175),row(.012*L,b.waist+.062,.172)]);
    for(const h of [-.04,-.009])strip(spine,thread,[[-.031,h*L,.173],[0,(h+.005)*L,.182],[.031,h*L,.173]],.0023);
    for(const [i,l] of legs.entries()){
     const side=i?1:-1;
     loft(l.upper,underside,fit(l.thigh,.007,.010));loft(l.lower,underside,fit(l.shin,.007,.008));
     for(const back of [false,true]){
      const panel=follow(l.upper,side,back);
      const leaf=(u,v)=>{
       const q=2*u-1,a=side*(.52+.14*v)+q*(.99-.19*v);
       const tuck=.005*Math.cos(a*13+2*v)*Math.sin(Math.PI*v);
       return [(b.leg*1.28+.036*v+tuck)*Math.sin(a),
        (.056-.438*v-.048*v*(1-q*q)+.062*v*Math.max(0,q*side))*L,
         (back?-1:1)*(.124+.041*v+tuck)*Math.cos(a)];
      };
      surface(panel,back?olive:moss,leaf,36,21);
      for(const v of [.87,.973])strip(panel,v>.9?binding:thread,Array.from({length:21},(_,j)=>leaf(j/20,v)),.0031);
     }
    }
   }else if(marshal){
    const bodyWool=finish(0x293b4b,'cloth'),roll=finish(0x526576,'cloth'),lining=finish(0x292f3b,'cloth'),gold=material(0xbba780,.55,.35);
    loft(spine,lining,fit(trunk.slice(0,-1),.023,.019));
    const coat=(u,v)=>{
     const q=2*u-1,a=q*1.39,c=1-q*q;
     const y=(-.082+.373*v+.027*v*c-.024*q*q)*L;
     const taper=Math.sin(v*Math.PI*.69);
     return [(b.waist+.036+.055*taper)*Math.sin(a),y,.018+(.145+.009*Math.sin(Math.PI*v)-.006*q*q)*Math.cos(a)];
    };
    surface(spine,bodyWool,coat,36,18);
    for(const side of [-1,1]){
     const lapel=(u,v)=>{
      const t=.50+side*(.014+.29*v+(u-.5)*.117*Math.sin(v*Math.PI*.71));
      const [x,y,z]=coat(t,.33+.65*v);
      return [x,y,z+.009+.009*Math.sin(Math.PI*u)];
     };
     surface(spine,roll,lapel,19,19);
     strip(spine,gold,Array.from({length:23},(_,j)=>lapel(.86,j/22)),.0019);
     for(const h of [.19,.32,.47,.64]){
      const [x,y,z]=coat(.50+side*(.075+.016*h),h);
      ball(spine,gold,x,y,z+.0035,.006,.0065,.0038);
     }
    }
    loft(spine,lining,[row(.284*L,.120,.098,.010),row(.322*L,.097,.089,.012),row(.377*L,.067,.063,.014)]);
    loft(spine,roll,[row(.359*L,.073,.066,.013),row(.376*L,.068,.063,.014)]);
    for(const [i,l] of legs.entries()){
     loft(l.upper,lining,fit(l.thigh,.009,.012));loft(l.lower,lining,fit(l.shin,.009,.009));
     const side=i?1:-1;
     const tail=(u,v,back=false)=>{
      const q=2*u-1,a=side*(back?.62:.51)+q*(.86+.22*v);
      const wrinkles=.0045*Math.cos(a*10+5*v)*Math.sin(.5+2*v);
      const radius=.123+.039*v+.012*q*q;
      return [(radius+wrinkles)*Math.sin(a)+side*.013*v,
       (.050-.444*v+.088*v**3*(q*side-.24))*L,(back?-1:1)*(.137+.031*v+wrinkles)*Math.cos(a)];
     };
     for(const back of [false,true]){
      const panel=follow(l.upper,side,back);
      surface(panel,bodyWool,(u,v)=>tail(u,v,back),34,22);
      strip(panel,roll,Array.from({length:22},(_,j)=>tail(j/21,.969,back)),.0041);
      strip(panel,lining,Array.from({length:22},(_,j)=>tail(back?.08:.94,j/21,back)),.0038);
     }
     for(const a of arms){
      if(a.s!==side)continue;
      loft(a.arm,bodyWool,fit(a.bicep.slice(0,-1),.016,.016));
      loft(a.fore,bodyWool,fit(a.forearm.slice(0,-1),.016,.015));
      loft(a.fore,roll,[row(-.216*L,b.arm*.61,.034),row(-.163*L,b.arm*.81,.046)]);
     }
    }
   }else if(monk){
    const muslin=finish(0x8b7760,'linen'),trim=finish(0x62564d,'cloth'),cotton=finish(0x9d8e78,'linen'),
     leather=finish(0x5d4540,'hide'),cord=material(0xbfa881,.89);
    loft(spine,trim,fit(trunk.slice(0,-1),.015,.018));
    const folds=(u,v)=>{
     const q=2*u-1,theta=q*1.55;
     const r=b.waist+.036+.044*Math.sin(v*Math.PI*.7);
     const pleat=.004*(Math.cos(23*theta-4*v)+.38*Math.sin(37*theta))*Math.sin(v*Math.PI);
     const cut=.053*Math.exp(-((theta/.39)**2))*v**4;
     return [(r+pleat)*Math.sin(theta),(-.095+.445*v-cut+.017*q*v)*L,.022+(.149+pleat)*Math.cos(theta)];
    };
    surface(spine,muslin,folds,49,21);
    for(const side of [-1,1]){
     const cross=(u,v)=>{
      const center=.50+side*(-.27+.56*v),k=center+(u-.5)*.204;
      const [x,y,z]=folds(k,.099+.822*v);
      return [x,y,z+.010+.007*Math.sin(u*Math.PI)+.002*side];
     };
     surface(spine,side<0?cotton:muslin,cross,29,21);
     for(const u of [.08,.92])strip(spine,cord,Array.from({length:22},(_,j)=>cross(u,j/21)),.0021);
     for(const a of arms){
      if(a.s!==side)continue;
      loft(a.arm,muslin,fit(a.bicep.slice(1,-1),.013,.014));
      loft(a.arm,trim,[row(-.193*L,b.arm*.89,.047),row(-.174*L,b.arm*.94,.053)]);
     }
    }
    loft(spine,leather,[row(-.076*L,b.hip+.043,.153),row(-.046*L,b.hip+.055,.176),row(.020*L,b.waist+.053,.171)]);
    const rope=(u)=>{const a=2*Math.PI*u;return [(b.hip+.055)*Math.sin(a),(-.025+.014*Math.cos(a-.6))*L,.019+.157*Math.cos(a)];};
    strip(spine,cord,Array.from({length:51},(_,j)=>rope(j/50)),.0050);
    for(const [i,l] of legs.entries()){
     const side=i?1:-1;
     loft(l.upper,trim,fit(l.thigh,.010,.010));loft(l.lower,trim,fit(l.shin,.009,.009));
     for(const back of [false,true]){
      const hanging=follow(l.upper,side,back);
      const hem=(u,v)=>{
       const q=2*u-1,a=q*1.04+side*(back?.46:.41);
       const fold=.008*Math.cos(12*a+v*4)*Math.sin(Math.PI*v)+.004*Math.sin(a*21-v*9)*Math.sin(Math.PI*v);
       return [(.126+.047*v+fold)*Math.sin(a),(.045-.423*v-.062*v*v*(.8-.26*q*side))*L,
        (back?-1:1)*(.131+.038*v+fold)*Math.cos(a)];
      };
      surface(hanging,back?trim:muslin,hem,35,23);
      for(const h of [.87,.956])strip(hanging,h<.90?trim:cord,Array.from({length:23},(_,j)=>hem(j/22,h)),.0028);
     }
    }
   }else if(oracle){
    const indigo=finish(0x263550,'cloth'),cerulean=finish(0x496889,'cloth'),
     pale=finish(0x8eaaac,'cloth'),oyster=finish(0x78898c,'pearl');
    loft(spine,indigo,fit(trunk.slice(0,-1),.027,.023));
    const drape=(u,v)=>{
     const q=u*2-1,a=q*1.29+.13*Math.sin(Math.PI*v);
     const waist=b.waist+.033,wide=b.chest+.032;
     const width=T.MathUtils.lerp(waist,wide,Math.sin(Math.PI*.63*v));
     const wrink=.0031*Math.sin(17*a+5*v)*Math.sin(v*Math.PI);
     const y=(-.048+v*.381-.047*Math.abs(q)**1.7)*L;
     return [width*Math.sin(a),y,.025+(.146+wrink)*Math.cos(a)];
    };
    surface(spine,cerulean,drape,42,22);
    const collar=[row(.271*L,.129,.107,.005),row(.327*L,.088,.085,.011),row(.363*L,.070,.067,.013)];
    loft(spine,indigo,collar);
    for(const h of [.01,.99])strip(spine,pale,Array.from({length:22},(_,j)=>drape(j/21,h)),.0026);
    for(const side of [-1,1]){
     strip(spine,pale,Array.from({length:20},(_,j)=>drape(side<0?.13:.87,j/19)),.0043);
     strip(spine,oyster,Array.from({length:20},(_,j)=>drape(side<0?.20:.80,j/19)),.0020);
    }
    const sash=loft(spine,indigo,[row(-.061*L,b.hip+.035,.133),row(-.022*L,b.hip+.044,.143),row(.033*L,b.waist+.044,.139),row(.061*L,b.waist+.037,.137)]);
    sash.rotation.z=.065;
    for(const y of [-.028,.030])loft(spine,oyster,[row(y*L,b.hip+.043,.144),row((y+.008)*L,b.hip+.037,.141)]);
    const clasp=mesh(spine,new T.OctahedronGeometry(.025,.0),oyster,.061,.000,.177);clasp.scale.set(.74,1,.22);clasp.rotation.z=.25;
    for(const [i,l] of legs.entries()){
     loft(l.upper,indigo,fit(l.thigh,.006,.007));loft(l.lower,indigo,fit(l.shin,.008,.008));
     const sign=i?1:-1;
     for(const back of [false,true]){
      const curtain=(u,v)=>{
       const q=2*u-1,p=.90*q+sign*(.36+.11*v);
       const fold=Math.cos(p*6.4+.9*v)-.45*Math.sin(p*12.+3.*v);
       const x=(.110+.045*v)*Math.sin(p)+sign*.010*v;
       const y=(.052-.422*v-.080*v*v*(.55+.45*q*sign))*L;
       const z=(.111+.036*v)*Math.cos(p)+fold*.010*v;
       return [x,y,(back?-1:1)*z];
      };
      surface(l.upper,back?indigo:cerulean,curtain,29,18);
      for(const width of [.05,.95])strip(l.upper,pale,Array.from({length:17},(_,k)=>curtain(width,k/16)),.0030);
      for(const band of [.88,.956])strip(l.upper,band>.9?oyster:pale,Array.from({length:18},(_,k)=>curtain(k/17,band)),.0027);
     }
    }
   }else{
    loft(spine,C,fit(trunk.slice(0,-1),.022,.020));
    loft(spine,D,[row(-.032*L,b.hip+.028,.125),row(.021*L,b.waist+.037,.127)]);
    for(const [i,l] of legs.entries()){
     loft(l.upper,D,fit(l.thigh,.005,.004));loft(l.lower,D,fit(l.shin,.005,.004));
     const skirt=moon?[row(-.471*L,.152,.146),row(-.25*L,.128,.130),row(.041*L,.105,.112)]:reef?[row(-.361*L,.131,.119),row(-.178*L,.122,.122),row(.041*L,.106,.114)]:monk?[row(-.490*L,.142,.143),row(-.285*L,.137,.135),row(.041*L,.105,.112)]:smith?[row(-.306*L,.102,.108),row(-.165*L,.110,.115),row(.041*L,.103,.112)]:oracle?[row(-.465*L,.139,.135),row(-.252*L,.121,.125),row(.041*L,.105,.112)]:marshal?[row(-.305*L,.111,.112),row(-.170*L,.116,.118),row(.041*L,.105,.112)]:[row(-.39*L,.112,.115),row(-.20*L,.115,.122),row(.041*L,.105,.112)];
     loft(l.upper,plate?D:C,skirt,{angle:oracle?1.52:1.32,start:i?-.19:-2.46});
     if(smith)strip(l.upper,Tg,[[.044,-.285*L,.098],[.065,-.155*L,.109],[.074,.020*L,.101]],.006);
     if(monk)loft(l.upper,Tg,[row(-.481*L,.142,.145),row(-.459*L,.140,.143)],{angle:1.30,start:i?-.19:-2.46});
     if(moon){loft(l.upper,Tg,[row(-.454*L,.149,.146),row(-.444*L,.148,.145)],{angle:1.3,start:i?-.19:-2.46});crescent(l.upper,0,-.30*L,.137,.033);}
     if(reef)for(let n=0;n<4;n++)scalelet(l.upper,-.052+.035*n,-.294*L,.113,.014,.022);
     if(oracle)for(let band=0;band<2;band++)loft(l.upper,Tg,[row((-.447+.023*band)*L,.139-.004*band,.137),row((-.436+.023*band)*L,.137-.003*band,.136)],{angle:1.48,start:i?-.19:-2.46});
    }
    loft(spine,C,[row(-.274*L,b.hip*.38,.132,.048),row(-.130*L,b.hip*.39,.130,.033),row(-.010*L,b.hip*.31,.119,.018)],{angle:.48,start:-.48,sections:24});
    strip(spine,Tg,[[-.04,.04*L,.126],[.015,.16*L,.142],[-.058,.273*L,.119]],.006);
   }
  }else if(slot==='gloves'){
   for(const a of arms){
    if(plate){
     const lining=finish(0x492f2e,'hide');
     loft(a.fore,lining,fit(a.forearm.slice(0,-1),.009,.010));
     const vambrace=(u,v)=>{
      const q=2*u-1,c=Math.cos(q*1.70),aR=b.arm*(.64+.22*v)+.018;
      return [aR*Math.sin(q*1.70),L*(-.224+v*.161+v*.022*(1-q*q)),(.041+.016*v)*c+.014*Math.sin(Math.PI*v)*(1-q*q)];
     };
     surface(a.fore,P,vambrace,32,18);
     for(const trim of [.02,.98])strip(a.fore,Tg,Array.from({length:24},(_,j)=>vambrace(j/23,trim)),.0021);
     for(const seam of [.09,.91])strip(a.fore,D,Array.from({length:18},(_,j)=>vambrace(seam,j/17)),.0029);
     for(let k=0;k<3;k++){
      const wristGuard=(u,v)=>{
       const q=2*u-1,y=(-.208-.018*k-.023*v)*L;
       return [(b.arm*.69+.006)*Math.sin(q*1.65),y,.045*Math.cos(q*1.65)+.005*Math.sin(v*Math.PI)];
      };
      surface(a.fore,k===2?D:P,wristGuard,23,8);
      strip(a.fore,Tg,Array.from({length:14},(_,j)=>wristGuard(j/13,.86)),.0018);
     }
    }else if(thorn){
     const hide=finish(0x614830,'hide'),felt=finish(0x373b2b,'cloth');
     loft(a.fore,felt,fit(a.forearm.slice(0,-1),.007,.007));
     const cuff=(u,v)=>{
      const q=2*u-1,a=q*1.47;
      return [(b.arm*.81+.015)*Math.sin(a),(-.208+.150*v+.019*v*(1-q*q))*L,.045*Math.cos(a)+.010*Math.sin(Math.PI*v)];
     };
     surface(a.fore,hide,cuff,30,12);
     for(const r of [.10,.72,.94])strip(a.fore,r===.72?Tg:D,Array.from({length:16},(_,j)=>cuff(j/15,r)),.0035);
     for(let n=0;n<5;n++){
      const x=(n%2?1:-1)*.021,y=(-.191+.022*n)*L;
      strip(a.fore,Tg,[[x,y,.049],[0,y-.012,.057],[-x,y-.021,.049]],.0018);
     }
    }else if(marshal){
     const leather=finish(0x344049,'hide'),band=finish(0x455d66,'hide'),thread=material(0x938c75,.90);
     loft(a.fore,leather,fit(a.forearm.slice(1,-1),.010,.010));
     const cuff=(u,v)=>{
      const q=2*u-1,theta=q*1.60;
      return [(b.arm*.72+.016+.007*v)*Math.sin(theta),(-.239+.127*v+.016*v*Math.cos(theta))*L,.050*Math.cos(theta)+.004*Math.sin(v*Math.PI)];
     };
     surface(a.fore,band,cuff,28,14);
     for(const pos of [.085,.857])strip(a.fore,thread,Array.from({length:18},(_,j)=>cuff(j/17,pos)),.0019);
     for(const t of [.43,.67]){
      const [x,y,z]=cuff(.76,t);ball(a.fore,Tg,x,y,z+.003,.0044,.0048,.0028);
     }
    }else if(oracle){
     const silk=finish(0x324762,'cloth'),silver=finish(0x9cafb6,'pearl');
     loft(a.fore,silk,fit(a.forearm.slice(0,-1),.008,.008));
     const cuff=(u,v)=>{
      const q=u*2-1,theta=q*1.50;
      return [(b.arm*.66+.014+.005*v)*Math.sin(theta),(-.222+.096*v+.031*v*(1-q*q))*L,.046*Math.cos(theta)+.007*v*(1-q*q)];
     };
     surface(a.fore,silver,cuff,25,12);
     strip(a.fore,Tg,Array.from({length:18},(_,j)=>cuff(j/17,.95)),.0021);
     const prism=mesh(a.fore,new T.OctahedronGeometry(.026),P,.003,-.146*L,.052);
     prism.scale.set(.55,1.0,.26);prism.rotation.z=.24;
     for(const p of [-1,1])strip(a.fore,D,[[p*.031,-.209*L,.039],[p*.026,-.152*L,.047],[p*.029,-.130*L,.041]],.0027);
    }else{
     loft(a.fore,D,fit(a.forearm.slice(0,3),.014,.012));
     loft(a.fore,Tg,[row(-.098*L,b.arm*.79,.049),row(-.084*L,b.arm*.79,.049)]);
    }
    if(smith)for(const i of [-1,1])strip(a.fore,Tg,[[i*.028,-.199*L,.032],[i*.040,-.145*L,.042],[i*.045,-.078*L,.045]],.006);
    if(monk)for(let j=0;j<4;j++)loft(a.fore,Tg,[row((-.195+.027*j)*L,b.arm*(.62+.055*j),.036+.003*j),row((-.185+.027*j)*L,b.arm*(.64+.055*j),.037+.003*j)]);
    if(moon)crescent(a.fore,0,-.163*L,.043,.023);

   }
  }else if(slot==='shoulders'){
   if(plate)for(const a of arms){
    const liner=finish(0x59352f,'hide');
    const side=a.s,full=side>0?1:.89;
    loft(a.arm,liner,[row(-.105*L,b.arm*1.10,.057),row(-.039*L,b.arm*1.27,.074),row(.027*L,b.arm*1.34,.079),row(.069*L,b.arm*.72,.051)]);
    for(let n=0;n<3;n++){
     const plateEdge=(u,v)=>{
      const q=2*u-1,g=q*(1.68-.11*n),round=Math.cos(g);
      const y=(.073-n*.042-.071*v-.026*q*q+.018*q*side*(1-v))*L;
      const r=b.arm*(1.43-.13*n)*(.95+.10*Math.sin(v*Math.PI))*full;
      const crown=.017*Math.sin(v*Math.PI)*(1-q*q);
      return [side*(.011-.004*n)+r*Math.sin(g),y,(.077-.009*n)*round+crown+.005*q*side];
     };
     surface(a.arm,n===1?D:P,plateEdge,36,14);
     strip(a.arm,Tg,Array.from({length:20},(_,j)=>plateEdge(j/19,.92)),.0027);
     for(const u of [.16,.84]){
      const [x,y,z]=plateEdge(u,.23);ball(a.arm,Tg,x,y,z+.003,.0037,.0041,.0037);
     }
     if(n===0){
      const relief=Array.from({length:13},(_,j)=>plateEdge(.31+.38*j/12,.4+.10*Math.sin(Math.PI*j/12)));
      strip(a.arm,D,relief.map(([x,y,z])=>[x,y,z+.002]),.0027);
     }
    }
   }else if(marshal)for(const a of arms){
    const felt=finish(0x46596e,'cloth'),edge=material(0xae9770,.46,.34);
    const board=(u,v)=>{
     const a0=(u-.5)*2.55,r=b.arm*(1.26+.29*Math.sin(Math.PI*v));
     return [a.s*.011+r*Math.sin(a0),(.058-.076*v+.013*Math.cos(a0))*L,(.059+.011*Math.sin(Math.PI*v))*Math.cos(a0)];
    };
    surface(a.arm,felt,board,29,13);
    for(const y of [.12,.88])strip(a.arm,edge,Array.from({length:19},(_,j)=>board(j/18,y)),.0037);
    for(let i=0;i<4;i++){
     const [x,y,z]=board(.29+i*.14,.52);ball(a.arm,edge,x,y,z+.004,.0045,.0080,.0034);
    }
   }else if(monk){
    const felt=finish(0x5a5346,'cloth'),dress=finish(0x887969,'cloth'),ceremony=finish(0x443933,'cloth'),thread=material(0xb49c7c,.88);
    for(const a of arms){
     for(let turn=0;turn<3;turn++){
      const drape=(u,v)=>{
       const q=2*u-1,t=q*1.72,div=Math.sin(Math.PI*v);
       const r=b.arm*(1.17+.28*div-.05*turn);
       return [(a.s*.008+r*Math.sin(t)),(.077-.032*turn-.092*v-.020*q*q+.023*a.s*q*div)*L,
        (.073-.010*turn+.011*div)*Math.cos(t)+.006*Math.cos(q*8+v*4)*div];
      };
      surface(a.arm,turn===0?dress:felt,drape,37,15);
      if(turn!==1)strip(a.arm,thread,Array.from({length:23},(_,j)=>drape(j/22,.96)),.0019);
     }
     const knot=ball(a.arm,ceremony,a.s*.031,-.012*L,.083,.021,.024,.014);
     knot.rotation.z=a.s*.34;
     for(let side=0;side<2;side++){
      const ribbon=(u,v)=>{
       const q=2*u-1,fold=Math.sin(v*Math.PI);
       const x=a.s*(.033+.047*v+(side?.009:-.023)*fold)+q*(.014-.005*v);
       return [x,(-.019-.145*v-.011*side)*L,.089-.039*v+.012*fold+.008*side];
      };
      surface(a.arm,side?ceremony:dress,ribbon,11,20);
      strip(a.arm,thread,Array.from({length:15},(_,j)=>ribbon(.94,j/14)),.0018);
     }
    }
   }else if(thorn)for(const a of arms){
    const hide=finish(0x4c422b,'hide'),green=finish(0x3a5137,'hide');
    for(let leaf=0;leaf<3;leaf++){
     const lamina=(u,v)=>{
      const q=2*u-1,fw=(.060+.011*(2-leaf))*Math.sin(Math.PI*v)**.66;
      const x=a.s*(.014+.027*v+leaf*.008)+q*fw;
      const y=(.081-v*.134-leaf*.022)*L;
      return [x,y,.025+.055*Math.sin(.26+v*Math.PI*.68)*(1-.75*q*q)-leaf*.009];
     };
     surface(a.arm,leaf===1?hide:green,lamina,27,17);
     strip(a.arm,Tg,Array.from({length:15},(_,j)=>lamina(.48,j/14)),.0024);
     for(const q of [.17,.85])strip(a.arm,D,Array.from({length:13},(_,j)=>lamina(q,j/12)),.0021);
    }
   }else if(oracle)for(const a of arms){
    const lapis=finish(0x375374,'cloth'),porcelain=finish(0xa1b5bd,'pearl'),rim=finish(0x233653,'hide');
    const crest=(u,v)=>{
     const q=2*u-1,theta=q*1.78,wing=1-Math.abs(q);
     const flare=a.s>0?.022:.010;
     return [a.s*(flare+.015*v)+(b.arm*(1.10+v*.37))*Math.sin(theta),
       (.092-v*.129+(.021+flare)*wing*Math.sin(Math.PI*v))*L,
       (.071+.009*Math.sin(Math.PI*v))*Math.cos(theta)-.010+a.s*q*.008];
    };
    surface(a.arm,lapis,crest,33,15);
    strip(a.arm,Tg,Array.from({length:18},(_,j)=>crest(j/17,.945)),.0031);
    for(const u of [.10,.90])strip(a.arm,rim,Array.from({length:17},(_,j)=>crest(u,j/16)),.0033);
    for(const [i,v] of [.28,.57].entries()){
     const [x,y,z]=crest(a.s>0?.61:.43,v);
     const badge=mesh(a.arm,new T.OctahedronGeometry(i?.020:.031),porcelain,x,y+.008,z+.009);
     badge.scale.set(.72,1,.39);badge.rotation.z=a.s*.36;
    }
   }else for(const a of arms)for(let k=0;k<3;k++){
    const z=k*.026;
    if(oracle){
     const prism=mesh(a.arm,new T.OctahedronGeometry(1,0),k===2?Tg:P,a.s*(.015+k*.027),.045-z,.007);
     prism.scale.set(.037,.064-.009*k,.041);prism.rotation.z=-a.s*.33;
    }else if(reef){
     const shell=ball(a.arm,Tg,a.s*(.017+k*.016),.042-z,.039,.052-.008*k,.025,.049-.006*k);
     shell.rotation.z=-a.s*(.22+.19*k);
     for(let n=0;n<3;n++)strip(a.arm,P,[[-.032+.025*n,.050-z,.073],[.002+.024*n,.064-z,.081],[.018+.021*n,.043-z,.072]],.002);
    }else if(moon){
     loft(a.arm,k===2?Tg:C,[row(.019-z,b.arm*1.46,.074),row(.054-z,b.arm*1.54,.077),row(.081-z,b.arm*.85,.051)],{angle:1.68,start:-1.68});
     if(k===0)crescent(a.arm,a.s*.016,.047,.079,.042);
    }else if(smith){
     loft(a.arm,k===0?Tg:D,[row(.011-z,b.arm*1.41,.073),row(.060-z,b.arm*1.48,.076),row(.081-z,b.arm*.62,.050)],{angle:.98,start:-.91});
     if(k===1)for(const x of [-.025,.025])ball(a.arm,Tg,x,.026,.074,.008,.008,.004);
    }else if(marshal){
     loft(a.arm,k===2?Tg:P,[row(.025-z,b.arm*(1.33-.08*k),.073),row(.049-z,b.arm*(1.38-.08*k),.075),row(.061-z,b.arm*.75,.049)],{angle:2.16,start:-2.16});
     if(k===1)for(const x of [-.026,0,.026])strip(a.arm,Tg,[[x,.016,.055],[x,-.027,.058],[x,-.060,.049]],.0043);
    }else loft(a.arm,k===2?Tg:P,[row(.025-z,b.arm*(1.24-.08*k),.071-.004*k),row(.056-z,b.arm*(1.45-.08*k),.075-.006*k),row(.086-z,b.arm*.55,.045)],{angle:plate?1.87:2.28,start:plate?-1.87:-2.28});
   }
  }else if(slot==='boots'){
   for(const l of legs){
    if(plate){
     const lining=finish(0x39342c,'hide'),sole=material(0x292623,.97);
     loft(l.foot,sole,[row(-.071,.051,.105,.052),row(-.058,.055,.108,.053),row(-.052,.054,.106,.055)]);
     loft(l.foot,lining,[row(-.059,.055,.108,.053),row(-.025,.051,.100,.054),row(.019,.045,.060,.020),row(.050,.039,.052,.004)]);
     loft(l.lower,lining,fit(l.shin.slice(0,3),.009,.009));
     const greave=(u,v)=>{
      const q=2*u-1,c=Math.cos(q*1.44);
      return [(.047+.023*v)*Math.sin(q*1.44),(-.379+.229*v+.023*v*(1-q*q))*L,(.064+.020*v)*c+.008*Math.max(0,1-Math.abs(q)*3.2)];
     };
     surface(l.lower,P,greave,36,18);
     for(const row of [.02,.98])strip(l.lower,Tg,Array.from({length:22},(_,j)=>greave(j/21,row)),.0024);
     for(let n=0;n<5;n++){
      const scale=(u,v)=>{
       const q=2*u-1,z=.145-n*.020-.027*v-.014*q*q;
       const width=(.038+.009*Math.sin(n*.53))*(1-.09*v);
       return [width*q,-.015+n*.008+.020*(1-q*q)-.003*v,z];
      };
      surface(l.foot,n===0||n===4?P:D,scale,26,10);
      strip(l.foot,n===4?Tg:P,Array.from({length:22},(_,j)=>scale(j/21,.90)),.0021);
     }
    }else if(thorn){
     const suede=finish(0x503a2b,'hide'),cuff=finish(0x3c4432,'hide'),sole=material(0x302921,.98);
     loft(l.foot,sole,[row(-.071,.052,.109,.049),row(-.057,.056,.110,.050),row(-.051,.054,.108,.053)]);
     loft(l.foot,suede,[row(-.058,.054,.108,.052),row(-.033,.051,.101,.052),row(.001,.047,.075,.037),row(.046,.038,.049,.005)]);
     loft(l.lower,suede,[row(-.394*L,.044,.052,.006),row(-.336*L,.049,.056,.004),row(-.232*L,.057,.066,.001),row(-.174*L,.064,.073)]);
     loft(l.lower,cuff,[row(-.213*L,.062,.073),row(-.184*L,.070,.076),row(-.171*L,.071,.077)]);
     for(let k=0;k<5;k++){
      const y=-.355+.029*k,z=.057+.002*k;
      strip(l.lower,Tg,[[-.023,y*L,z],[.002,(y+.012)*L,z+.009],[.026,(y+.019)*L,z]],.0023);
     }
    }else if(marshal){
     const nubuck=finish(0x3a4242,'hide'),oiled=finish(0x292f32,'hide'),edge=finish(0x72726a,'hide'),sole=material(0x272326,.94);
     loft(l.foot,sole,[row(-.071,.053,.109,.051),row(-.060,.056,.110,.052),row(-.050,.052,.110,.050)]);
     loft(l.foot,nubuck,[row(-.057,.054,.111,.050),row(-.029,.052,.103,.050),row(.003,.047,.072,.034),row(.046,.040,.049,.004)]);
     const toe=(u,v)=>{
      const q=2*u-1,c=Math.cos(q*.98),z=.051+(.109-.040*v)*c;
      return [(.041+.005*v)*Math.sin(q*1.09),-.048+.039*v+.010*(1-q*q)-.005*q*q,z];
     };
     surface(l.foot,oiled,toe,29,13);
     strip(l.foot,edge,Array.from({length:20},(_,j)=>toe(j/19,.94)),.0022);
     loft(l.lower,nubuck,[row(-.392*L,.042,.050,.003),row(-.329*L,.049,.058,.002),row(-.248*L,.055,.068,.002),row(-.167*L,.060,.075)]);
     loft(l.lower,oiled,[row(-.200*L,.060,.076),row(-.169*L,.063,.077),row(-.157*L,.064,.078)]);
     for(const side of [-1,1])strip(l.lower,edge,[[side*.029,-.379*L,.033],[side*.036,-.280*L,.046],[side*.042,-.194*L,.058]],.0021);
     for(let i=0;i<4;i++)strip(l.foot,edge,[[ -.028,-.017+.012*i,.112-.014*i],[0,-.009+.012*i,.118-.014*i],[.028,-.017+.012*i,.112-.014*i]],.0025);
    }else if(oracle){
     const silk=finish(0x445c78,'cloth'),hem=finish(0x8da3ab,'pearl'),sole=material(0x293544,.88);
     loft(l.foot,sole,[row(-.071,.051,.105,.050),row(-.056,.054,.106,.052),row(-.048,.052,.103,.054)]);
     loft(l.foot,silk,[row(-.057,.054,.109,.050),row(-.026,.049,.099,.049),row(.007,.040,.077,.033),row(.049,.035,.047,.009)]);
     loft(l.lower,silk,[row(-.394*L,.040,.046,.004),row(-.345*L,.043,.051,.004),row(-.273*L,.053,.064,.001),row(-.242*L,.056,.067,.002)]);
     loft(l.lower,hem,[row(-.247*L,.056,.067),row(-.235*L,.058,.068)]);
     for(let n=0;n<3;n++){
      const y=-.009+n*.016,z=.126-n*.019;
      strip(l.foot,hem,[[-.036,y-.012,z-.011],[0,y+.004,z],[.036,y-.012,z-.011]],.0034);
     }
    }else if(monk){
     const twill=finish(0x6b6051,'cloth'),hemp=finish(0x92816a,'cloth'),leather=finish(0x504139,'hide'),sole=material(0x342d28,.97),cord=material(0xba9d74,.89);
     const sign=legs.indexOf(l)?-1:1;
     loft(l.foot,sole,[row(-.071,.051,.104,.053),row(-.060,.055,.109,.053),row(-.050,.053,.106,.053)]);
     loft(l.foot,twill,[row(-.056,.052,.107,.053),row(-.022,.049,.099,.051),row(.014,.040,.076,.027),row(.042,.038,.052,.006)]);
     const vamp=(u,v)=>{
      const q=(2*u-1)*1.26,front=Math.cos(q);
      const split=.013*Math.exp(-(((u-(sign>0?.64:.36))/.047)**2))*(1-v)**2;
      return [( .045+.005*v)*Math.sin(q),-.044+(.042-.010*q*q)*v+.005*front-split*.40,
       .051+(.110-.046*v-split)*front];
     };
     surface(l.foot,leather,vamp,33,18);
     strip(l.foot,hemp,Array.from({length:26},(_,j)=>vamp(j/25,.93)),.0022);
     const toe=sign>0?.64:.36;
     strip(l.foot,sole,Array.from({length:11},(_,i)=>{const [x,y,z]=vamp(toe,i*.05);return [x,y+.002,z+.0015]}),.00165);
     loft(l.lower,twill,[row(-.394*L,.043,.052,.004),row(-.329*L,.046,.056,.006),row(-.266*L,.055,.066,.002),row(-.213*L,.058,.070)]);
     const spiral=(u,v)=>{
      const a=(u-.5)*2*Math.PI;
      const r=.045+.012*v;
      return [r*Math.sin(a),( -.390+.174*v+.017*Math.sin(a+v*6.8))*L,.004+(r+.014)*Math.cos(a)];
     };
     for(let k=0;k<5;k++){
      const v=.10+k*.179;
      const binding=(u,t)=>{const [x,y,z]=spiral(u,v+t*.123);return [x*1.045,y,z*1.073];};
      surface(l.lower,hemp,binding,36,6);
      strip(l.lower,leather,Array.from({length:30},(_,i)=>binding(i/29,.93)),.0017);
     }
     strip(l.lower,cord,[[-.035,-.269*L,.038],[.008,-.281*L,.067],[.033,-.306*L,.060],[-.012,-.349*L,.066],[-.027,-.375*L,.048]],.00275);
    }else{
     loft(l.lower,D,fit(l.shin.slice(0,3),.015,.013));
     loft(l.foot,D,[row(-.071,.056,.108,.055),row(-.057,.057,.109,.055),row(-.026,.052,.101,.054),row(.023,.044,.060,.022),row(.050,.036,.048,.002)]);
     loft(l.lower,Tg,oracle?[row(-.302*L,.053,.066),row(-.285*L,.055,.068)]:[row(-.161*L,.062,.075),row(-.145*L,.064,.076)]);
    }
    if(smith){
     loft(l.foot,P,[row(-.061,.055,.110,.057),row(-.038,.054,.105,.055),row(-.019,.046,.102,.050)],{angle:1.10,start:-1.10});
     for(const x of [-.032,.032])ball(l.foot,Tg,x,-.032,.124,.006,.006,.006);
    }
    if(reef)for(let j=0;j<4;j++)scalelet(l.lower,0,(-.305+.045*j)*L,.068+.003*j,.020,.023);
    if(moon){crescent(l.foot,0,-.014,.113,.025);loft(l.lower,Tg,[row(-.198*L,.059,.072),row(-.190*L,.061,.074)]);}

   }
  }
 }
 const pose=(phase,walk)=>{
  const a=walk?Math.sin(phase):0;
  const ankleFloor=soleHeight(Boolean(kit.boots));
  const transfer=walk?gaitTransfer(phase):0;
  const weight=walk?.026*transfer*L:(.026+.0042*Math.sin(phase*.22))*L;
  pelvis.position.x=weight;
  pelvis.position.y=walk?ankleFloor+(.803+.009*Math.cos(2*phase))*L:standHeight(L,Boolean(kit.boots))-(.010+.0018*Math.sin(phase*.23))*L;
  const breath=walk?0:Math.sin(phase*.28);
  spine.rotation.y=walk?.077*a:.022*Math.sin(phase*.16);
  spine.rotation.z=walk?.039*transfer:.040+.012*breath;
  head.rotation.y=walk?-.029*a:.13*Math.sin(phase*.12);
  head.rotation.x=(walk?.017*Math.cos(2*phase):.032*Math.sin(phase*.17+.8));
  head.rotation.z=walk?-.032*transfer:-.027-.012*Math.sin(phase*.28+.9);
  head.userData.fitNeck?.();
  head.userData.fitGroom?.(phase,walk);
  head.userData.fitLids?.(phase);
  head.userData.fitExpression?.(phase,walk);
  // Eyes lead the head during a glance, then settle in the same direction.
  const follow=head.userData.gaze;
  if(follow){
   const glance=Math.sin((phase+.74)*.12);
   const quick=.069*Math.tanh(3.8*Math.sin(.53*phase+.40));
   follow.set(walk?.031-.069*a:.027+.128*glance+quick,
    walk?.014+.035*Math.sin(2*phase):.016+.052*Math.sin(.21*phase+.6));
   head.userData.focusBothEyes?.(walk?3.4:1.45+.55*Math.sin(phase*.18)**2);
  }

  legs.forEach((l,i)=>{
   l.upper.rotation.order='ZXY';
   if(walk){
    const target=strideTarget(phase,i,L,ankleFloor);
    const {thigh,shin,roll}=solvePlantedLeg(target.lateral-weight,target.y-pelvis.position.y-l.upper.position.y,target.z,L);
    l.upper.rotation.x=thigh;l.upper.rotation.z=roll;l.lower.rotation.x=shin;
    l.foot.rotation.order='XYZ';
    // Cancel hip roll in world space relative to the pitched foot.
    // On support (pitch zero) the boot is level and laterally fixed.
    l.foot.rotation.x=target.pitch-thigh-shin;l.foot.rotation.z=-roll;
   }else{
    // A small lead foot and relaxed knees keep both soles planted
    // while the torso breathes. The stance uses the same solver as gait.
    const targetZ=(i?.056:-.043)*L;
    const lateral=(i?.018:-.017)*L-weight;
    const {thigh,shin,roll}=solvePlantedLeg(lateral,ankleFloor-pelvis.position.y-l.upper.position.y,targetZ,L);
    l.upper.rotation.x=thigh;l.upper.rotation.z=roll;l.lower.rotation.x=shin;
    l.foot.rotation.x=-thigh-shin;l.foot.rotation.z=-roll;
   }
   if(l.legSkin?.surface.visible)l.legSkin.frame();
  });
  for(const {bell,angle,strength,offset} of bells){
   bell.rotation.z=angle+strength*(walk?.14:.022)*Math.sin((walk?1.17:.46)*phase+offset);
   bell.rotation.x=strength*(walk?.12:.014)*Math.sin((walk?1.95:.37)*phase+offset*.84);
  }
  for(const {cloth,side,back} of drapes){
   const delay=phase-side*1.47+(back?.49:-.28);
   cloth.rotation.x=walk?.067*Math.sin(delay)+.018*(back?-1:1):.010*Math.sin(phase*.32+side*.67);
   cloth.rotation.z=walk?side*(.013+.014*Math.sin(delay*1.24)):.007*Math.sin(phase*.27+side);
  }
  arms.forEach((j,i)=>{
   const s=i?1:-1;
   // Arm swing travels across the torso very slightly. Let the
   // forearm turn and the hand follow with a delay instead of pinning
   // shoulder, elbow and fingers to one robotic plane.
   const counter=walk?Math.sin(phase-.28):0,drag=walk?Math.sin(phase-.47):0;
   j.arm.rotation.x=-s*.272*a+(walk?0:.032*breath+.017*s);
   j.arm.rotation.y=s*(.037+(walk?.058*Math.max(0,-s*counter):.018*Math.sin(phase*.31+s)));
   j.arm.rotation.z=s*(.117+(walk?.026*Math.max(0,s*a):.012*breath));
   j.fore.rotation.x=-.101-(walk?.157*Math.max(0,-s*counter):.036*(.58+.42*Math.sin(phase*.28+s)));
   j.fore.rotation.y=-s*(.037+(walk?.066*Math.max(0,-s*counter):.016*Math.sin(phase*.25)));
   j.hand.rotation.x=walk?.043*drag:.040*Math.sin(phase*.21+s);
   j.hand.rotation.y=s*(.043+(walk?.026*drag:.008*breath));
   j.hand.rotation.z=s*(.016+(walk?.023*drag:.012*Math.sin(phase*.28+s)));
  });naturalUpper.frame();naturalLower?.frame();
  for(const fitCloth of clothFrames)fitCloth(phase,walk);
 };
 pose(0,false);return {root,pose};
}
