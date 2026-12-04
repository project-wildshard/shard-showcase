// Rook south frontage, wet stone on existing pavement. No overlapping polygons.
// Reflection is a proxy of openings in the pinned facade, not a second camera.
const functions = `
float rookHash(vec2 p){
 vec3 h=fract(vec3(p.xyx)*.1031);h+=dot(h,h.yzx+33.33);return fract((h.x+h.y)*h.z);
}
float rookNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);vec2 b=f*f*(3.-2.*f);
 return mix(mix(rookHash(i),rookHash(i+vec2(1.,0.)),b.x),
            mix(rookHash(i+vec2(0.,1.)),rookHash(i+vec2(1.)),b.x),b.y);
}
float rookPatch(vec2 p,vec2 center,vec2 radius,float angle,float edge){
 vec2 q=p-center;vec2 a=vec2(cos(angle),sin(angle));
 q=vec2(dot(q,a),dot(q,vec2(-a.y,a.x)));
 float s=length(q/radius)+.15*(rookNoise(p*14.3)-.5)+.08*(rookNoise(p*31.)-.5);
 return 1.-smoothstep(1.-edge,1.+edge,s);
}
float rookRect(vec2 p,vec2 c,vec2 r,vec2 edge){
 vec2 d=abs(p-c)-r;
 return (1.-smoothstep(-edge.x,edge.x,d.x))*(1.-smoothstep(-edge.y,edge.y,d.y));
}
`;
export function compileRunoff({layers,mirror=null}){
 const pavements=layers.children;
 if(pavements.length!==3||pavements[1].position.z>=0)throw new Error('Pinned Rook pavement changed');
 const south=pavements[1];
 const m=south.material;
 const prior=m.onBeforeCompile.bind(m);
 m.customProgramCacheKey=()=> mirror?'rook-south-court-runoff:planar-1':'rook-south-court-runoff:2';
 m.onBeforeCompile=(s,r)=>{
  prior(s,r);
  s.vertexShader='varying vec3 vRookRain;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
   '#include <worldpos_vertex>\n vRookRain=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader='varying vec3 vRookRain;\n'+functions+s.fragmentShader;
  if(mirror){
   Object.assign(s.uniforms,mirror.uniforms);
   s.fragmentShader='uniform sampler2D rookMirror; uniform mat4 rookMirrorMatrix; uniform float rookRippleTime;\n'+s.fragmentShader;
  }
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec2 pR=vRookRain.xz;
   float broad=max(rookPatch(pR,vec2(-3.82,-4.39),vec2(.92,.32),-.41,.28),
                   rookPatch(pR,vec2(-2.87,-3.97),vec2(.61,.24), .24,.30));
   broad=max(broad,rookPatch(pR,vec2(-1.03,-4.70),vec2(.79,.37),.13,.28));
   broad=max(broad,rookPatch(pR,vec2(-6.88,-4.77),vec2(.62,.23),.26,.29));
   vec2 seam=vec2((pR.x+4.2)*1.34,pR.y+3.18+.025*sin(pR.x*9.2)+.021*sin(pR.x*22.));
   float edgeWet=(1.-smoothstep(.035,.17,abs(seam.y)))*(1.-smoothstep(4.,6.0,abs(seam.x)));
   ${mirror?`
   // Worn stone rims hold irregular puddles and break the highlight at joins.
   float poolA=rookPatch(pR,vec2(-3.49,-4.07),vec2(1.23,.42),-.22,.17);
   float poolB=rookPatch(pR,vec2(-5.63,-4.23),vec2(.80,.24), .08,.22);
   float poolC=rookPatch(pR,vec2(-1.05,-4.08),vec2(1.08,.29),-.14,.22);
   float poolD=rookPatch(pR,vec2(-7.30,-4.06),vec2(.77,.25), .29,.23);
   float pooled=max(max(poolA,poolB),max(poolC,poolD));
   broad=max(pooled,broad*.62);
   `:''}
   float patchR=max(broad,edgeWet*.60);
   float stoneR=rookNoise(pR*33.);
   float coreR=smoothstep(.69,.987,patchR)*(.80+.20*stoneR);
   diffuseColor.rgb*=mix(1.,.70,patchR);
   ${mirror?`
   float crownR=smoothstep(.47,.72,rookNoise(pR*vec2(17.,22.)));
   float wetR=smoothstep(.13,.81,patchR);
   float floodR=smoothstep(.50,.83,pooled)*(1.-.23*crownR);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.72,.81,.86),wetR);
   diffuseColor.rgb*=mix(1.,.48,floodR);
   `:''}
  `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
   roughnessFactor=mix(roughnessFactor,.39,coreR);
   ${mirror?'roughnessFactor=mix(roughnessFactor,.16,floodR*.94);':''}
  `).replace('#include <opaque_fragment>',`
   vec3 viewR=normalize(cameraPosition-vRookRain);
   float graze=.025+.38*pow(1.-max(0.,viewR.y),4.);
   vec3 reflR=reflect(-viewR,normalize(vec3((stoneR-.5)*.024,1.,(rookNoise(pR*22.)-.5)*.028)));
   float tR=(-5.43-pR.y)/min(-.015,reflR.z);
   vec2 fR=(vRookRain+reflR*tR).xy;
   vec3 skyR=mix(vec3(.069,.09,.134),vec3(.17,.20,.27),max(0.,reflR.y));
   vec3 proxyR=vec3(.065,.055,.043);
   float coolR=rookRect(fR,vec2(-4.75,1.43),vec2(1.01,.61),vec2(.115,.09));
   float railR=1.-.70*rookRect(fR,vec2(-4.75,1.29),vec2(1.03,.024),vec2(.12,.04));
   coolR*=railR*(.65+.35*smoothstep(.08,.22,abs(sin(fR.x*7.8))));
   float lanternR=rookRect(fR,vec2(-3.70,2.24),vec2(.042,.13),vec2(.095,.095));
   float counterR=rookRect(fR,vec2(-.65,1.59),vec2(.51,.54),vec2(.19,.16));
   proxyR+=vec3(.065,.081,.096)*coolR+vec3(1.60,.69,.27)*lanternR+vec3(.49,.23,.086)*counterR;
   float facadeR=(1.-smoothstep(2.62,3.12,fR.y))*step(0.,fR.y)*(1.-smoothstep(8.,10.,abs(fR.x+4.)))*step(.02,-reflR.z);
   ${mirror?`
   vec4 planarR=rookMirrorMatrix*vec4(vRookRain,1.);
   vec2 uvR=planarR.xy/max(.0001,planarR.w);
   float ripR=sin(length(pR-vec2(-3.29,-4.38))*54.-rookRippleTime*11.);
   float rippleR=exp(-1.7*length(pR-vec2(-3.29,-4.38)));
   uvR+=vec2((stoneR-.5)*.005, ripR*rippleR*.003+(rookNoise(pR*14.)-.5)*.003);
   vec2 boundaryR=smoothstep(vec2(0.),vec2(.021),uvR)*smoothstep(vec2(0.),vec2(.021),1.-uvR);
   vec3 mirrorR=texture2D(rookMirror,clamp(uvR,.001,.999)).rgb;
   float holdR=floodR*boundaryR.x*boundaryR.y;
   float specR=(.23+.64*pow(1.-max(.0,viewR.y),2.1))*holdR;
   outgoingLight=mix(outgoingLight,mirrorR*vec3(.87,.97,1.02),specR);
   outgoingLight+=graze*.11*patchR*skyR;
   `:`outgoingLight+=graze*(coreR*.94+patchR*.14)*mix(skyR,proxyR,facadeR);`}
   #include <opaque_fragment>
  `);
 };
 m.needsUpdate=true;
 return {depressions:4,curbFilm:1,...(mirror?{additionalDecalDraws:0}:{additionalDraws:0}),reflection:mirror?'single clipped planar scene pass':'projected facade proxy',floorChanges:0};
}
