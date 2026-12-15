// Continuous metre-space wood and plaster. Bump and roughness derive from the
// same physical grain as colour; detail attenuates before it goes subpixel.
const decl=[
 'varying vec3 marketSurface;', 'varying float marketKind;',
 'float marketHash(vec2 p){ vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+31.32);return fract((v.x+v.y)*v.z); }',
 'float marketNoise(vec2 p){ vec2 i=floor(p),f=fract(p);vec2 g=f*f*(3.-2.*f);return mix(mix(marketHash(i),marketHash(i+vec2(1.,0.)),g.x),mix(marketHash(i+vec2(0.,1.)),marketHash(i+vec2(1.,1.)),g.x),g.y); }',
 'vec4 marketTexture(){',
 ' vec3 p=marketSurface,dx=dFdx(p),dy=dFdy(p),fn=normalize(cross(dx,dy)+vec3(0.,1.e-9,0.));',
 ' float m=max(length(dx),length(dy)),floorW=smoothstep(.57,.84,abs(fn.y));',
 ' vec2 a=mix(vec2(abs(fn.x)>abs(fn.z)?p.z:p.x,p.y),vec2(p.z,p.x),floorW);',
 ' float v=marketNoise(a*vec2(2.4,.57)+12.),w=marketNoise(a*vec2(23.1,1.8)+vec2(3.2,6.54));',
 ' float bend=.52*marketNoise(a*vec2(1.8,.94)+vec2(41.,19.)),grain=.5+.5*sin(119.*a.x+6.2*bend+2.3*w);',
 ' float fine=1.-smoothstep(.008,.047,m);float medium=1.-smoothstep(.028,.14,m);',
 ' vec2 k=a*vec2(2.7,1.13),cell=floor(k),t=fract(k)-.5;',
 ' vec2 centre=vec2(marketHash(cell+17.12),marketHash(cell+48.7))*.36-.18;',
 ' float dist=length((t-centre)*vec2(1.67,.98));',
 ' float knot=(1.-smoothstep(.09,.27,dist))*(marketHash(cell+66.1)>.76?1.:0.);',
 ' float knots=knot*(.56+.44*cos(55.*dist+4.1*v));',
 ' float woodColor=.77+.24*v+.17*w+.115*grain*fine-.20*knots*medium;',
 ' float woodHeight=(w-.5)*.0045*medium+(grain-.5)*.00215*fine-.0072*knots*medium;',
 ' float limeMottle=marketNoise(a*vec2(1.6,2.7)+vec2(20.15,8.5)),pore=marketNoise(a*vec2(58.3,51.8)+4.5);',
 ' float lime=.82+.26*limeMottle+.13*pore*fine;',
 ' float limeH=(limeMottle-.5)*.0078*medium+(pore-.5)*.0032*fine;',
 ' return vec4(mix(woodColor,lime,marketKind),mix(woodHeight,limeH,marketKind),mix(.75+.21*w,.89+.08*pore,marketKind),mix(knots,limeMottle,marketKind));',
 '}'
].join('\n');
export function coatFrostglassMarketWood(material){
 const old=material.onBeforeCompile.bind(material);
 material.onBeforeCompile=shader=>{
  old(shader);
  shader.vertexShader='varying vec3 marketSurface;\nvarying float marketKind;\nattribute float aMarketSurface;\n'+shader.vertexShader.replace('#include <begin_vertex>',[
   '#include <begin_vertex>', 'marketSurface=position;', 'marketKind=aMarketSurface;',
   '#ifdef USE_INSTANCING', 'marketSurface=(instanceMatrix*vec4(position,1.)).xyz;', '#endif'
  ].join('\n'));
  shader.fragmentShader=decl+'\n'+shader.fragmentShader.replace('#include <color_fragment>',[
   '#include <color_fragment>', 'vec4 marketGrain=marketTexture();',
   'diffuseColor.rgb*=marketGrain.x;'
  ].join('\n')).replace('#include <normal_fragment_maps>',[
   '#include <normal_fragment_maps>',
   '{vec3 ax=dFdx(-vViewPosition),ay=dFdy(-vViewPosition);',
   'vec3 xu=cross(ay,normal),yu=cross(normal,ax);',
   'float det=dot(ax,xu);',
   'if(abs(det)>1.e-10)normal=normalize(abs(det)*normal-sign(det)*(dFdx(marketGrain.y)*xu+dFdy(marketGrain.y)*yu)*.77);',
   'roughnessFactor=mix(roughnessFactor,marketGrain.z,.63);}'
  ].join('\n'));
 };
 material.customProgramCacheKey=()=> 'coldwater-timber-plaster-physical-surface-v3';
}
export const FROSTGLASS_MARKET_SURFACE=Object.freeze({color:true,normal:true,roughness:true,metreSpace:true});
