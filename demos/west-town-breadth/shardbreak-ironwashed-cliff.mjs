import * as T from 'three';
const glsl=`
float iwH(vec2 p){vec3 n=fract(p.xyx*vec3(.1069,.1163,.1323));n+=dot(n,n.yzx+23.71);return fract((n.x+n.z)*n.y);}
float iwN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(iwH(i),iwH(i+vec2(1,0)),f.x),mix(iwH(i+vec2(0,1)),iwH(i+vec2(1,1)),f.x),f.y);}
`;
function wash(old,name){
 const mat=old.clone();
 mat.customProgramCacheKey=()=>old.customProgramCacheKey()+'|whole-shardbreak-ironwash-'+name;
 mat.onBeforeCompile=(s,r)=>{
  old.onBeforeCompile(s,r);
  const varLine='varying vec3 ironwashedP;\n';
  s.vertexShader=varLine+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nironwashedP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=varLine+glsl+s.fragmentShader.replace('#include <lights_physical_fragment>',`
   {
    vec3 p=ironwashedP;
    vec3 n=normalize(cross(dFdy(p),dFdx(p)));
    vec2 s=vec2(p.z+.41*p.x,p.y);
    float vertical=1.-smoothstep(.38,.81,abs(n.y));
    float rocky=smoothstep(7.8,17.2,p.y);
    float broad=iwN(s*vec2(.061,.094)), channel=iwN(s*vec2(.33,.090));
    float green=iwN(p.xz*vec2(.084,.082)+p.yy*.077);
    float iron=iwN(s*vec2(.122,.251)+vec2(4.17,9.41));
    float den=sin(s.y*2.82+s.x*.21+4.9*broad+2.06*channel);
    float bed=smoothstep(-.19,.56,den)*.59+.41*iron;
    float cuts=smoothstep(.38,.78,iwN(vec2(s.x*.695,s.y*.28)));
    float pz=p.z+.71*sin(p.y*.146)+.52*sin(p.y*.69);
    float falls=max(exp(-pow(abs(pz+38.1)*.18,1.43)),exp(-pow(abs(pz-20.9)*.20,1.43)));
    float bleed=max(falls*.87,channel*.51*iron)*vertical*rocky;
    float streak=smoothstep(.47,.88,.46*bed+.38*iron+.12*vertical+.12*channel);
    float moss=smoothstep(.32,.81,green*.63+bleed*.24+.19*(1.-vertical));
    vec3 bright=mix(vec3(.196,.194,.152),vec3(.355,.334,.272),broad*.67+.19*cuts);
    vec3 damp=mix(vec3(.091,.116,.113),vec3(.164,.177,.152),cuts*.61+.24*bed);
    vec3 ironwash=mix(vec3(.205,.137,.090),vec3(.362,.230,.143),bed*.74+.15*channel);
    vec3 carpet=mix(vec3(.050,.101,.058),vec3(.115,.168,.090),green*.78+.17*bed);
    vec3 shade=mix(bright,ironwash,streak*vertical*rocky*.58);
    shade=mix(shade,damp,bleed*.74);shade=mix(shade,carpet,moss*(.31+.33*bleed));
    float pixel=max(length(dFdx(s)),length(dFdy(s)));
    float m=1.-smoothstep(.042,.22,pixel);
    float grain=iwN(s*14.3),porosity=iwN(s*2.6);
    shade*=.78+.27*porosity+.15*m*grain;
    diffuseColor.rgb=mix(diffuseColor.rgb,shade,.88*rocky);
    roughnessFactor=mix(roughnessFactor,.93-.32*bleed+.08*porosity,rocky*.87);
    float lip=.10*m*(grain-.45)+.21*cuts+.078*den;
    vec3 dx=dFdx(p),dy=dFdy(p);
    vec3 k=dFdx(lip)*cross(dy,n)+dFdy(lip)*cross(n,dx);
    float det=max(abs(dot(dx,cross(dy,n))),.000017);
    vec3 nc=normalize(n-.027*k/det);
    normal=normalize(normal+mat3(viewMatrix)*(nc-n)*rocky*m*.34);
   }
   #include <lights_physical_fragment>`);
 };
 return mat;
}
export function ironwashShardbreakCliff(scene){
 const rock=scene.getObjectByName('Stratified rock and vegetated cap'),ledge=scene.getObjectByName('Faceted sediment split above the throat');
 if(!rock?.isMesh||rock.geometry.attributes.position.count!==26264)throw Error('Verified original Shardbreak rock required');
 const pieces=[rock,ledge].filter(Boolean).map(x=>({x,g:x.geometry,m:x.material,w:wash(x.material,x.name)}));
 const toggle=on=>{
  for(const {x,g,m,w} of pieces){if(x.geometry!==g)throw Error('Ironwash cannot edit the original cliff');x.material=on?w:m;}
 };
 toggle(true);
 return {toggle,receipt:{originalCliffVertices:26264,materialMeshes:pieces.length,styledWatercourseSeams:2,
  originalCliffGeometryRetained:true,addedDraws:0,addedColliders:0}};
}
