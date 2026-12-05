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
 v.customProgramCacheKey=()=> 'w0b-curtain-wall-v1-'+kind+'-'+source.customProgramCacheKey();
 v.onBeforeCompile=(s,r)=>{
  p(s,r);
  s.uniforms.wallLimestone={value:LIMESTONE};
  s.uniforms.wallCoping={value:COURSE};
  s.uniforms.wallDamp={value:DAMP};
  s.vertexShader='varying vec3 vTownCurtain;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vTownCurtain=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vTownCurtain;uniform vec3 wallLimestone,wallCoping,wallDamp;\n'+fn+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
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
    vec2 crooked=ff+.030*vec2(townWallNoise(ff*5.40),townWallNoise(ff*4.28+14.));
    float basal=1.-smoothstep(.57,1.53,wallP.y+dry*.29);
    vec2 pitch=mix(vec2(.91,.405),vec2(.68,.321),basal);
    vec2 grid=crooked/pitch;
    grid.x+=.46*mod(floor(grid.y),2.);
    vec2 seam=min(fract(grid),1.-fract(grid))*pitch;
    float edge=min(seam.x,seam.y);
    float joint=smoothstep(.013,.041+min(.023,scale*.36),edge);
    float block=townWallHash(floor(grid));
    vec3 stone=wallLimestone*(.72+.36*block+.13*dry+.09*rub);
    float damp=1.-smoothstep(.30,1.99,wallP.y+.47*dry);
    float streak=townWallNoise(vec2(ff.x*8.7,ff.y*.40));
    stone=mix(stone,wallDamp,damp*.40*(.37+.63*streak));
    stone*=1.-.12*smoothstep(.05,.24,fract(grid.y))*(1.-smoothstep(.35,.51,fract(grid.y)));
    vec3 body=mix(stone*.61,stone,joint);
    float softEdge=1.-smoothstep(.035,.075,scale);
    body=mix(stone*.91,body,max(softEdge,.64));
    diffuseColor.rgb=mix(diffuseColor.rgb,body,1.-smoothstep(.28,.78,wn.y));
    `}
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
