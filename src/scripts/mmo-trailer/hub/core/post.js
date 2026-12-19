// Screen shaders: adding sub-samples, bloom, and the finish (tone curve, sRGB).
export const SCREEN = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;

export const COPY = `varying vec2 vUv; uniform sampler2D tA,tM; uniform float uGain,uUseMask,uMaskOnly;
void main(){ vec4 c=texture2D(tA,vUv); float m=texture2D(tM,vUv).r;
  c.rgb=min(max(c.rgb,0.),vec3(24.)); c.a=clamp(c.a,0.,1.);
  if(uUseMask>.5) c*=m; if(uMaskOnly>.5) c=vec4(m,m,m,1.);
  gl_FragColor=c*uGain; }`;

export const DOWN = `varying vec2 vUv; uniform sampler2D tA; uniform vec2 uPx; uniform float uFirst;
void main(){ vec3 c=vec3(0.); for(int i=0;i<4;i++){ vec2 o=vec2(i%2==0?-.5:.5,i<2?-.5:.5);
  vec3 s=texture2D(tA,vUv+o*uPx*1.0).rgb; if(uFirst>.5) s/=1.+max(s.r,max(s.g,s.b))*.12; c+=s; } gl_FragColor=vec4(c*.25,1.); }`;

export const BLUR = `varying vec2 vUv; uniform sampler2D tA; uniform vec2 uDir;
void main(){ vec3 c=texture2D(tA,vUv).rgb*.2270270270;
  c+=(texture2D(tA,vUv+uDir*1.3846153846).rgb+texture2D(tA,vUv-uDir*1.3846153846).rgb)*.3162162162;
  c+=(texture2D(tA,vUv+uDir*3.2307692308).rgb+texture2D(tA,vUv-uDir*3.2307692308).rgb)*.0702702703;
  gl_FragColor=vec4(c,1.); }`;

export const UP = `varying vec2 vUv; uniform sampler2D tA,tB; uniform float uMix;
void main(){ gl_FragColor=vec4(mix(texture2D(tA,vUv).rgb,texture2D(tB,vUv).rgb,uMix),1.); }`;

export const FINISH = `varying vec2 vUv; uniform sampler2D tA,tBloom; uniform vec2 uPx;
uniform float uExposure,uBloom,uAlpha,uSharp,uMask,uContrast,uSat;
// a film curve on the brightest channel and on each channel, mixed: colours
// hold their hue, and only the very bright ones pale
vec3 curve(vec3 x){ return (x*(2.43*x+.06))/(x*(2.36*x+.62)+.12); }
vec3 tone(vec3 c){ c*=uExposure; float l=dot(c,vec3(.2126,.7152,.0722)); c=max(mix(vec3(l),c,uSat),0.);
  c=pow(c/.18,vec3(uContrast))*.18;
  float p=max(c.r,max(c.g,c.b)); vec3 a=curve(c); vec3 b=c/max(p,1e-5)*curve(vec3(p)).r;
  return clamp(mix(b,a,.62),0.,1.); }
vec3 srgb(vec3 c){ return mix(c*12.92,1.055*pow(max(c,vec3(1e-6)),vec3(1./2.4))-.055,step(.0031308,c)); }
vec4 get(vec2 uv){ vec4 c=texture2D(tA,uv); c.rgb=mix(c.rgb,texture2D(tBloom,uv).rgb,uBloom); return c; }
vec3 shade(vec2 uv){ vec4 c=get(uv); float a=uAlpha>.5?max(c.a,1e-4):1.; return srgb(tone(c.rgb/a)); }
void main(){ vec4 raw=texture2D(tA,vUv);
  if(uMask>.5){ gl_FragColor=vec4(raw.rrr,1.); return; }
  vec3 c=shade(vUv);
  if(uSharp>0.){ vec3 n=shade(vUv+vec2(0.,uPx.y)),s=shade(vUv-vec2(0.,uPx.y)),e=shade(vUv+vec2(uPx.x,0.)),w=shade(vUv-vec2(uPx.x,0.));
    vec3 lo=min(c,min(min(n,s),min(e,w))),hi=max(c,max(max(n,s),max(e,w)));
    vec3 k=sqrt(clamp(min(lo,1.-hi)/max(hi,1e-4),0.,1.))*(-.2*uSharp);
    c=clamp((c+(n+s+e+w)*k)/(1.+4.*k),0.,1.); }
  // half a step of fixed grain, so a clear sky has no bands
  float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  gl_FragColor=vec4(c+g/255.,uAlpha>.5?raw.a:1.); }`;
