import * as T from 'three';
const target='zone_paving_precise_footprint_and_Park_Gate_route';
const bounds=[-234,0,112,-100,0,234];
const srcNames=/^HOVER_\|_(run-up|ramp)_/;
const noise=`
float hweH(vec2 p){vec3 q=fract(p.xyx*vec3(.1131,.1247,.1073));q+=dot(q,q.yxz+23.3);return fract((q.x+q.y)*q.z);}
float hweN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hweH(i),hweH(i+vec2(1,0)),f.x),mix(hweH(i+vec2(0,1)),hweH(i+1.),f.x),f.y);}
`;
function grade(source,role,weathered=false){
 const m=source.clone();
 m.customProgramCacheKey=()=>source.customProgramCacheKey()+'|hover-east-works-v2/'+role+'/'+Number(weathered);
 m.onBeforeCompile=(s,r)=>{
  source.onBeforeCompile(s,r);
  const s0=`
  {
   vec3 v=-vViewPosition;
   vec3 p=cameraPosition+vec3(dot(viewMatrix[0].xyz,v),dot(viewMatrix[1].xyz,v),dot(viewMatrix[2].xyz,v));
   vec2 u=p.xz;
   float d=max(length(dFdx(u)),length(dFdy(u)));
   `;
  const zone=role==='surface'?`
   float gross=hweN(u*vec2(.098,.119));
   float medium=hweN(u*vec2(.47,.52));
   float nearEdge=smoothstep(0.,11.,u.y-112.+(gross-.5)*2.4);
   float work=smoothstep(-182.,-169.,u.x)*(1.-smoothstep(178.,194.,u.y));
   float q=work*(.87+.12*gross);
   if(q>.001){
    float passes=smoothstep(.19,.69,gross*.6+medium*.46);
    float wear=(1.-smoothstep(1.8,4.5,abs(u.y-132.)))*(1.-smoothstep(-111.3,-103.,u.x));
    wear=max(wear,(1.-smoothstep(1.8,4.35,abs(u.y-143.)))*(1.-smoothstep(-112.,-102.,u.x)));
    float fine=hweN(u*29.6)*(1.-smoothstep(.027,.125,d));
    vec3 verge=mix(vec3(.141,.178,.099),vec3(.261,.268,.146),passes);
    vec3 base=mix(vec3(.253,.225,.171),vec3(.368,.324,.235),passes);
    vec3 dark=mix(vec3(.152,.167,.139),vec3(.256,.254,.204),medium);
    float craft=smoothstep(.205,.86,hweN(u*vec2(.069,.107)+vec2(7.3,14.1)));
    vec2 cell=(u+vec2(.041*sin(u.y*4.31),.028*cos(u.x*9.9)))/vec2(.93,.67);
    cell.x+=.5*mod(floor(cell.y),2.);
    vec2 f=fract(cell);f=min(f,1.-f)*vec2(.93,.67);
    float joint=(1.-smoothstep(.016,.049+min(d*.23,.073),min(f.x,f.y)));
    vec3 setts=mix(vec3(.183,.191,.167),vec3(.340,.312,.245),hweH(floor(cell))*.63+.25);
    setts=mix(setts,setts*.65,joint*.70);
    float flanks=max(1.-smoothstep(1.10,4.39,abs(u.y-126.3)),1.-smoothstep(1.6,5.0,abs(u.y-149.7)));
    float ox=smoothstep(-164.1,-151.2,u.x)*(1.-smoothstep(-110.,-101.,u.x));
    vec3 tone=mix(verge,base,nearEdge*.94);
    tone=mix(tone,setts,.74*flanks*ox*(.62+.38*craft));
    tone=mix(tone,dark,wear*.59);
    tone*=.84+.27*medium+.15*fine;
    diffuseColor.rgb=mix(diffuseColor.rgb,tone,q);
    roughnessFactor=mix(roughnessFactor,.91-.16*flanks-.09*wear,q);
   }`:role==='track'?`
   float flavor=hweN(u*vec2(.51,.88)),pebble=hweN(u*33.0)*(1.-smoothstep(.019,.11,d));
   float edges=abs(fract((u.x+.25)/1.78)-.5);
   float runners=1.-smoothstep(.45,.495,edges);
   vec3 ink=mix(vec3(.149,.218,.211),vec3(.283,.351,.314),.20+.65*flavor);
   ink*=.84+.26*flavor+.11*pebble;
   diffuseColor.rgb=mix(diffuseColor.rgb,ink,mix(.77,.86,runners));
   roughnessFactor=.69+.16*flavor;
  `:role==='mark'?`
   float grit=hweN(u*15.57);
   vec3 oxide=mix(vec3(.306,.345,.266),vec3(.506,.461,.328),grit*.62+.12);
   diffuseColor.rgb=mix(diffuseColor.rgb,oxide,.69);
   roughnessFactor=.89;
  `:weathered&&role==='wall'?`
   float tone=hweN(u*.14+p.y*.28),grit=hweN(vec2(u.x+p.y*.69,u.y)*7.23);
   float joint=1.-smoothstep(.011,.036+min(d*.31,.05),abs(fract(p.y/.31)-.5));
   vec3 weatherStone=mix(vec3(.207,.174,.133),vec3(.43,.368,.268),.18+.67*tone);
   diffuseColor.rgb=mix(diffuseColor.rgb,weatherStone*(.86+.22*grit-joint*.21),.95);
   roughnessFactor=.83+.09*grit;
  `:weathered?`
   float course=floor((u.y+.07)/.322);
   float xJ=fract((u.y+.07)/.322);
   float seam=smoothstep(.016,.065+min(d*.31,.035),min(xJ,1.-xJ));
   float board=hweH(vec2(course,17.1));
   float broad=hweN(vec2(u.x*.41,u.y*2.16)+7.);
   float woodline=hweN(vec2(u.x*.69,u.y*38.7))*(1.-smoothstep(.024,.113,d));
   float fiber=sin(u.y*179.+hweN(u*vec2(.29,29.2))*8.1+board*5.0)*.033;
   vec3 timber=mix(vec3(.127,.104,.082),vec3(.314,.250,.174),.19+.56*board+.15*broad);
   timber*=.84+.14*woodline+.16*broad+fiber;
   timber=mix(timber,timber*.63,1.-seam);
   float soot=hweN(vec2(u.x*.13,u.y*1.22)+12.31);
   timber=mix(timber,timber*vec3(.76,.80,.79),smoothstep(.61,.83,soot)*.42);
   // Keep a faint height band in each original riding lane, not a neon face.
   float marker=1.-smoothstep(.032,.073,abs(mod(u.y-132.+.16,11.)-.16));
   timber=mix(timber,vec3(.331,.243,.139),marker*.56);
   diffuseColor.rgb=mix(diffuseColor.rgb,timber,.94);
   roughnessFactor=.80+.12*board;
  `:`
   float patina=hweN(vec2(u.y*.69,p.y*.77)+u.x*.117);
   float brush=hweN(vec2(u.x*1.4,p.y*19.3));
   vec3 warm=mix(vec3(.269,.108,.056),vec3(.463,.268,.156),patina*.74+.117);
   vec3 trace=mix(warm,warm*.51,smoothstep(.49,.84,brush)*.52);
   diffuseColor.rgb=mix(diffuseColor.rgb,trace,.86);
   roughnessFactor=.72+.12*patina;
  `;
  s.fragmentShader=noise+s.fragmentShader.replace('#include <metalnessmap_fragment>',s0+zone+'\n}\n#include <metalnessmap_fragment>');
 };
 return m;
}
export function buildHoverYardEastWorklanes(base){
 const g=base.getObjectByName(target);
 if(!g?.isMesh||!g.material?.isMeshStandardMaterial)throw Error('Need the native 134 × 122 m activity-yard floor');
 base.updateMatrixWorld(true);
 const b=new T.Box3().setFromObject(g,true);
 if([...b.min.toArray(),...b.max.toArray()].some((n,i)=>Math.abs(n-bounds[i])>.021))throw Error('Native HOVER yard bounds changed');
 const plans=[],cache=new Map(),roles={surface:0,track:0,mark:0,enamel:0,birch:0,wall:0};let selected=false;
 function tag(o,role){
  const old=o.material,key=old.uuid+'/'+role;
  if(!cache.has(key))cache.set(key,(role==='birch'||role==='wall')?old:grade(old,role));
  const special=key+'/weathered';
  if(['enamel','birch','wall'].includes(role)&&!cache.has(special))cache.set(special,grade(old,role,true));
  plans.push([o,o.geometry,old,cache.get(key),cache.get(special)??null]);roles[role]++;
 }
 tag(g,'surface');
 const protectedRampParts=[];
 base.traverse(o=>{
  if(!o.isMesh)return;
  const label=o.name+' '+o.parent?.name;
  if(/HOVER_\|_(?:launch_wall|launch_channel|quarter_pipe|four-ramp_funbox)/.test(label)&&
    /^HOVER (?:orange|lightorange|darkorange)$/.test(o.material?.name??'')){tag(o,'wall');return;}
  if(!srcNames.test(o.name))return;
  if(!o.material?.isMeshStandardMaterial)throw Error('Unexpected native ramp material');
  const m=o.material.name;
  if(/^HOVER_\|_run-up_/.test(o.name)){
   if(/pale cyan.*tile|cyan surface tile|satin blue seam|light turquoise/i.test(m))tag(o,'track');
   else if(/chevron|warm ivory mark/i.test(m))tag(o,'mark');
  }else{
   if(/fired orange|worn enamel/i.test(m))tag(o,'enamel');
   else if(/laminated birch riding panels/i.test(m)){tag(o,'birch');protectedRampParts.push([o,o.geometry]);}
   else protectedRampParts.push([o,o.geometry]);
  }
 });
 if(roles.track<12||roles.mark<6||roles.enamel<6||protectedRampParts.length<14)throw Error('Native Hover run-up and ramp surfaces are incomplete '+JSON.stringify(roles));
 const toggle=on=>{
  if(protectedRampParts.some(([a,b])=>a.geometry!==b))throw Error('A protected ramp source changed');
  for(const [m,g,a,b,c] of plans){if(m.geometry!==g)throw Error('Activity route geometry cannot change');m.material=on?(selected&&c?c:b):a;}
 };
 toggle(true);
 const selectWeathered=on=>{selected=!!on;toggle(true);};
 return {toggle,selectWeathered,receipt:{sceneryOnly:true,nativeTravelGeometryUnchanged:true,originalYardWidth:134,
  originalYardDepth:122,finishedRoles:roles,protectedRampParts:protectedRampParts.length,
  threeNativeRideRunups:true,addedColliders:0,addedDraws:0}};
}
