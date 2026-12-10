import * as T from 'three';
const LIMESTONE=new T.Color('#a99c84'),COURSE=new T.Color('#b6a58b'),DAMP=new T.Color('#696b53');
const fn=`
float townWallHash(vec2 p){p=fract(p*vec2(.1031,.1231));p+=dot(p,p.yx+19.81);return fract((p.x+p.y)*p.x);}
float townWallNoise(vec2 p){
 vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
 return mix(mix(townWallHash(i),townWallHash(i+vec2(1,0)),u.x),mix(townWallHash(i+vec2(0,1)),townWallHash(i+vec2(1,1)),u.x),u.y);
}
`;
function coat(source,kind){
 const v=source.clone(),p=source.onBeforeCompile.bind(source);
 v.roughness=.92;
 v.customProgramCacheKey=()=> 'w0b-curtain-wall-v2-'+kind+'-'+source.customProgramCacheKey();
 v.onBeforeCompile=(s,r)=>{
  p(s,r);
  s.uniforms.wallLimestone={value:LIMESTONE};
  s.uniforms.wallCoping={value:COURSE};
  s.uniforms.wallDamp={value:DAMP};
  s.vertexShader='varying vec3 vTownCurtain;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vTownCurtain=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vTownCurtain;uniform vec3 wallLimestone,wallCoping,wallDamp;\n'+fn+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float curtainRelief = 0.0;
   {
    vec3 wallP=vTownCurtain;
    vec3 aa=dFdx(wallP),bb=dFdy(wallP);
    vec3 wn=abs(normalize(cross(aa,bb)));
    vec2 ff=vec2(wn.x>wn.z?wallP.z:wallP.x,wallP.y);
    float scale=max(length(aa),length(bb));
    float dry=townWallNoise(ff*1.03);
    float rub=townWallNoise(ff*7.8);
    ${kind==='coping'?`
    vec2 top2=wn.y>.42?wallP.xz:ff;
    float cut=townWallNoise(top2*3.71);
    float ends=smoothstep(.012,.045,abs(fract((top2.x+top2.y*.32)/.89)-.5));
    vec3 stone=wallCoping*(.76+.19*cut+.10*dry)*(0.81+.19*ends);
    diffuseColor.rgb=mix(diffuseColor.rgb,stone,.86);
    `:`
    // The lower course and ashlar have independent pitches tied to fixed
    // elevations. Never divide absolute world Y by a changing tile height.
    float y=ff.y,x=ff.x;
    float plinth=step(y,.864);
    float course=plinth>.5?floor(y/.288):floor((y-.864)/.416)+3.;
    float low=plinth>.5?course*.288:.864+(course-3.)*.416;
    float top=plinth>.5?min(.864,low+.288):low+.416;
    float stagger=fract(course*.519)+.16*(townWallHash(vec2(course,31.))-.5);
    float wid=plinth>.5?.655:.911;
    // Keep the course itself straight; vary only the stone ends and chips.
    float row=x/wid+stagger;
    float n=floor(row);
    float l=(n-stagger)*wid,r=l+wid;
    float ends=(townWallHash(vec2(course,n))-.5)*.17;
    float next=(townWallHash(vec2(course,n+1.))-.5)*.17;
    if(x<l+ends){n-=1.;r=l;l-=wid;next=ends;ends=(townWallHash(vec2(course,n))-.5)*.17;}
    if(x>r+next){n+=1.;l=r;r+=wid;ends=next;next=(townWallHash(vec2(course,n+1.))-.5)*.17;}
    float sid=min(x-l-ends,r+next-x);
    float local=townWallNoise(ff*25.7);
    float chip=(local-.5)*.024;
    float lip=min(y-low,top-y);
    float e=min(sid+chip,lip+chip*.35);
    float aa0=clamp(scale*.48,.004,.034);
    float joint=smoothstep(.014-aa0,.048+aa0,e);
    float cut=smoothstep(.013-aa0,.079+aa0,e);
    float block=townWallHash(vec2(n+17.,course+29.));
    float calc=townWallNoise(ff*vec2(.71,2.89)+13.);
    float damp=(1.-smoothstep(.45,2.15,y+.31*dry))*(.26+.74*townWallNoise(ff*vec2(1.4,.63)));
    vec3 pale=wallLimestone*(.81+.27*block+.099*dry+.099*calc+.07*rub);
    vec3 face=mix(pale*mix(vec3(.91,.93,.90),vec3(1.),1.-plinth),wallDamp*(.70+.26*dry),damp*.40);
    vec3 mortar=wallLimestone*(.59+.065*calc+.045*local);
    vec3 body=mix(mortar,face,joint)*(.84+.16*cut);
    float usable=1.-smoothstep(.29,.72,wn.y);
    float detail=1.-smoothstep(.040,.146,scale);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(face*.91,body,max(detail,.77)),usable);
    curtainRelief=usable*detail*(.016*cut+.008*joint+.004*local*joint+.003*calc);
    `}
   }`).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   vec3 wbDx=dFdx(-vViewPosition),wbDy=dFdy(-vViewPosition);
   vec3 wbA=cross(wbDy,normal),wbB=cross(normal,wbDx);
   float wbJ=dot(wbDx,wbA);
   if(abs(wbJ)>1e-8){
    vec3 wbGradient=sign(wbJ)*(dFdx(curtainRelief)*wbA+dFdy(curtainRelief)*wbB);
    normal=normalize(abs(wbJ)*normal-wbGradient);
   }`);
 };
 return v;
}
export function finishCurtains({base}){
 const ids={north:[],west:[],joined:[],coping:[]},cache=new Map();
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material))return;
  const n=o.name.replaceAll('_',' '),m=o.material,label=m.name.toLowerCase();
  let k=null;
  if(/^Town north wall/i.test(n)&&label.startsWith('limestone'))k='north';
  else if(/^ZIP\s*\|?\s*West curtain wall/i.test(n)&&label.startsWith('zip limestone'))k='west';
  else if(/^Wall coping/i.test(n)&&label==='capstone')k='coping';
  else{
   let p=o;let tagged=false;
   while(p&&p!==base){if(/east south walls and three gates/i.test(p.name.replaceAll('_',' '))){tagged=true;break;}p=p.parent;}
   if(tagged&&label.startsWith('w0b lime'))k='joined';
   if(tagged&&label.startsWith('w0b trim'))k='coping';
  }
  if(!k)return;
  const mode=k==='coping'?'coping':'wall',key=mode+':'+m.id;
  if(!cache.has(key))cache.set(key,coat(m,mode));
  o.material=cache.get(key);ids[k].push(o.name);
 });
 if(ids.north.length!==3||ids.west.length!==2||ids.joined.length!==1||ids.coping.length!==4)
  throw Error('Curtain-wall donor scope changed: '+JSON.stringify(ids));
 return {originalMeshes:ids,visualOnly:true,addedMeshes:0};
}
