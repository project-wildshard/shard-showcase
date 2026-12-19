// The shaders of the border (border.js draws them). Pictures are laid out from
// the top left: uv 0,0 is the top left corner everywhere.
(() => {
  const BONES = 16; // limbs a change is timed by (FORM)
  const HEAD = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 uv;
`;
  const NOISE = `
float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float noise(vec2 p){ vec2 i=floor(p),f=p-i; f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*noise(p); p=mat2(1.6,1.2,-1.2,1.6)*p+7.3; a*=.5; } return s; }
`;

  // -------- the far world as the lens would have seen it with its shutter open
  // velocity (pixels) and distance of every pixel of a take
  const VEL = HEAD + `
uniform sampler2D tDepth; uniform mat3 uQ,uQ0,uQ1; uniform vec3 uMove0,uMove1; uniform vec2 uTan,uRes;
out vec4 o;
vec2 put(mat3 q,vec3 p){ vec3 v=transpose(q)*p; return vec2(v.x/-v.z/uTan.x,v.y/-v.z/uTan.y)*vec2(.5,-.5); }
void main(){ vec4 d=texelFetch(tDepth,ivec2(uv*uRes),0)*255.; float v=d.r*256.+d.g, z=v<.5?4000.:exp2(v/65535.*12.)-1.;
  vec3 D=uQ*vec3((uv.x*2.-1.)*uTan.x,(1.-uv.y*2.)*uTan.y,-1.), P=D*z;
  o=vec4((put(uQ1,P-uMove1)-put(uQ0,P-uMove0))*uRes,z,1.); }`;
  const TILE = HEAD + `
uniform sampler2D tA; uniform ivec2 uStep; uniform int uMode; out vec4 o;
void main(){ ivec2 at=ivec2(gl_FragCoord.xy), size=textureSize(tA,0); vec2 best=vec2(0.); float m=-1.;
  if(uMode==0){ for(int y=0;y<uStep.y;y+=2) for(int x=0;x<uStep.x;x+=2){ vec2 v=texelFetch(tA,min(at*uStep+ivec2(x,y),size-1),0).xy; float l=dot(v,v); if(l>m){ m=l; best=v; } } }
  else for(int y=-1;y<=1;y++) for(int x=-2;x<=2;x++){ vec2 v=texelFetch(tA,clamp(at+ivec2(x,y),ivec2(0),size-1),0).xy; float l=dot(v,v); if(l>m){ m=l; best=v; } }
  o=vec4(best,0.,1.); }`;
  // what stands behind the hero: the played picture, and under the hero the one played without
  const CLEAN = HEAD + `
uniform sampler2D tPlayed,tBare,tMask; uniform vec2 uRes; out vec4 o;
void main(){ float m=0.; for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++) m=max(m,texture(tMask,uv+vec2(x,y)*1.5/uRes).r);
  o=vec4(mix(texture(tPlayed,uv).rgb,texture(tBare,uv).rgb,step(.02,m)),1.); }`;
  const STREAK = HEAD + `
uniform sampler2D tA,tVel,tMost; uniform vec2 uRes; uniform float uSoft; out vec4 o; // uSoft: how wide a streak is, against its length; 0 is a hair
void main(){ vec2 most=texture(tMost,uv).xy; float L=length(most); vec3 c=texture(tA,uv).rgb; if(L<1.){ o=vec4(c,1.); return; }
  vec4 here=texture(tVel,uv); float l0=max(length(here.xy),.5), n=1.; vec3 sum=c; float w0=1./l0; sum=c*w0; n=w0;
  for(int i=0;i<40;i++){ float k=(float(i)+.5)/40.-.5; vec2 p=uv+(most*k+vec2(-most.y,most.x)*uSoft*(fract(float(i)*.61803)*2.-1.))/uRes; vec4 v=texture(tVel,p); float off=abs(k)*L, l=max(length(v.xy),.5);
    float front=clamp((here.z-v.z)/(.04*here.z)+.5,0.,1.), back=1.-front; // is the sample nearer than this pixel?
    float w=front*step(off,l*.5)/l+back*step(off,l0*.5)/l0; sum+=texture(tA,p).rgb*w; n+=w; }
  o=vec4(sum/n,1.); }`;
  // the hero in the game's colours, cut out, the edge freed of what was behind
  const CUT = HEAD + `
uniform sampler2D tPlayed,tMask; uniform vec2 uRes; out vec4 o;
void main(){ float a=texture(tMask,uv).r; if(a<.004){ o=vec4(0.); return; } vec3 c=texture(tPlayed,uv).rgb;
  if(a<.985){ vec3 s=vec3(0.); float n=0.; for(int y=-3;y<=3;y++) for(int x=-3;x<=3;x++){ vec2 p=uv+vec2(x,y)/uRes; float m=step(.985,texture(tMask,p).r)/(1.+float(x*x+y*y)); s+=texture(tPlayed,p).rgb*m; n+=m; } if(n>0.) c=mix(s/n,c,a*a*.5); }
  o=vec4(c,a); }`;
  const BLUR = HEAD + `
uniform sampler2D tA; uniform vec2 uDir; out vec4 o;
void main(){ vec4 c=texture(tA,uv)*.2270270270; c+=(texture(tA,uv+uDir*1.3846153846)+texture(tA,uv-uDir*1.3846153846))*.3162162162; c+=(texture(tA,uv+uDir*3.2307692308)+texture(tA,uv-uDir*3.2307692308))*.0702702703; o=c; }`;
  const COPY = HEAD + `uniform sampler2D tA; out vec4 o; void main(){ o=texture(tA,uv); }`;

  // -------- the worlds, one behind the other, and the walls between them
  const JOIN = (worlds, walls) => HEAD + NOISE + `
#define N ${worlds}
#define W ${walls}
uniform vec2 uRes,uTan; uniform mat3 uQ; uniform vec3 uEye[SUB]; // x: along the way in, y: up, z: to the lens's side
uniform sampler2D tBack[N],tBackZ[N],tBody[N],tBodyZ[N],tNormal,tSoft;
uniform float uBodyZ[N],uBodyOn[N],uSpirit[N],uSelf[N],uMix[N]; uniform int uZKind[N]; uniform vec3 uHaze[N]; uniform float uClear[N],uSunHere[N],uGround[N]; uniform vec3 uGain[N]; uniform float uLift[N];
uniform float uWall[W],uPower[W],uHeight[W],uTouch[W],uGlowing[W]; uniform vec3 uTint[W]; // where it stands, how bright, how tall, seconds since it was touched
uniform vec3 uHero,uSun,uSunCol; uniform float uTime,uHeroLit,uFall,uDim[W]; uniform vec2 uHeart,uHeartAt; uniform float uTall;
layout(location=0) out vec4 oBase; layout(location=1) out vec4 oGlow;

// worlds with no picture of their own, for the strip between two walls: 2 a causeway of stone in mist, 3 only air and light
float stripZ(int i,vec3 C,vec3 D){ return uZKind[i]==2&&D.y<-.001?-C.y/D.y:3000.; }
vec3 strip(int i,vec3 C,vec3 D){ vec3 d=normalize(D); vec3 c=mix(vec3(.05,.09,.17),vec3(.16,.26,.42),pow(1.-abs(d.y),3.))+vec3(.30,.42,.55)*pow(fbm(vec2(atan(d.z,d.x)*5.,d.y*4.-uTime*.6)),3.)*.9;
  if(uZKind[i]==2&&D.y<-.001){ vec3 P=C+D*(-C.y/D.y); vec2 s=P.xz; float far=length(P-C), crack=smoothstep(.05,.0,abs(fbm(s*.9+3.)-.5))*.6; vec3 g=vec3(.17,.165,.16)*(.55+.9*fbm(s*3.1)+.35*noise(s*17.))*(1.-crack); c=mix(g,c,1.-exp(-max(far-3.,0.)/9.)); }
  return c; }
float backZ(int i,vec2 p,vec3 C,vec3 D){ if(uZKind[i]>1) return stripZ(i,C,D);
  ${Array.from({ length: worlds }, (_, i) => `${i ? 'else ' : ''}if(i==${i}){ vec4 d=texelFetch(tBackZ[${i}],ivec2(p*vec2(textureSize(tBackZ[${i}],0))),0); if(uZKind[${i}]==0) return d.r>65534.?5000.:d.r/16.; d*=255.; float v=d.r*256.+d.g; return v<.5?4000.:exp2(v/65535.*12.)-1.; }`).join('\n  ')}
  return 5000.; }
vec3 back(int i,vec2 p,vec3 C,vec3 D){ if(uZKind[i]>1) return strip(i,C,D); ${Array.from({ length: worlds }, (_, i) => `if(i==${i}) return texture(tBack[${i}],p).rgb;`).join(' ')} return vec3(0.); }
vec4 body(int i,vec2 p){ ${Array.from({ length: worlds }, (_, i) => `if(i==${i}) return texture(tBody[${i}],p);`).join(' ')} return vec4(0.); }
float nearest(sampler2D t,vec2 p){ ivec2 at=ivec2(p*uRes); float b=texelFetch(t,at,0).b; if(b>0.) return b; for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++) b=max(b,texelFetch(t,at+ivec2(x,y),0).b); return b; }
float bodyZ(int i,vec2 p){ float b=0.; ${Array.from({ length: worlds }, (_, i) => `if(i==${i}) b=nearest(tBodyZ[${i}],p);`).join(' ')} return b>0.?uBodyZ[i]+(b*255.-1.)/254.*4.-2.:uBodyZ[i]; }

// ---- the skin of a wall. q: metres along it and up; n: how squarely it is seen
float edgeOf(int k,vec2 q){ return uHeight[k]*(.86+.22*fbm(vec2(q.x*.16+uTime*.05,uTime*.11+float(k)*9.))); }
float cover(int k,vec2 q){ float top=edgeOf(k,q); return smoothstep(top,top*.62,q.y+.9*fbm(vec2(q.x*.5,q.y*.35-uTime*.4))*min(1.,uHeight[k]*.5))*smoothstep(.02,.9,uHeight[k]); }
vec2 ring(int k,vec2 q,out float h){ h=0.; float t=uTouch[k]; if(t<=0.) return vec2(0.); vec2 d=q-uHeartAt; float r=length(d)+1e-4, s=0.;
  for(int i=0;i<3;i++){ float a=t-float(i)*.16; if(a<=0.) continue; float x=r-a*(3.4-.35*float(i)), w=.13+.16*a, e=exp(-x*x/(w*w))*exp(-a*1.5)*(1.-.22*float(i))/(1.+.22*r); h+=e; s+=-2.*x/w*e; }
  float tremble=exp(-t*2.6)*exp(-r*1.2); s+=sin(r*26.-t*38.)*tremble*.7; h+=tremble*.12*(1.+sin(r*26.-t*38.)); return d/r*s; }
vec3 skin(int k,vec2 q,float n,float h,float y){
  float up=(uGround[0]>.5?y:99.)+.4*noise(vec2(q.x*.4,uTime*.3)), slow=uTime*.23;
  float thread=pow(noise(vec2(q.x*2.3+.5*noise(vec2(q.y*.4,slow*2.)),q.y*.10-slow*2.6)),3.)*1.5+pow(noise(vec2(q.x*7.+q.y*.12,q.y*.22-slow*5.)),5.)*1.6;
  float veil=.16+.5*fbm(vec2(q.x*.32+slow,q.y*.16-slow*1.7)), foot=exp(-max(up,0.)/.13)*2.6+exp(-max(up,0.)/.75)*.55;
  float thin=min(1./max(n,.06),5.); // a thin sheet is brighter along its edge
  vec3 c=uTint[k]*(veil*.012+thread*.030)*thin+mix(uTint[k],vec3(.86,1.,1.),.6)*foot*min(thin,1.6)*.10;
  return c*uPower[k]*(1.+h*2.)+mix(uTint[k],vec3(1.,.93,.78),.55)*h*.46*uPower[k]; }

// ---- what the neighbours and the runner do to the light in a world. P: the place; sd: metres past the last wall
vec3 sunThrough(int k,vec3 P,float d){ // sun from the world before, in through the wall as through a window
  float at=P.y+uSun.y/max(-uSun.x,.05)*d, side=P.z+uSun.z/max(-uSun.x,.05)*d; float leaf=smoothstep(.30,.62,fbm(vec2(side*.55,at*.5)+3.7));
  return uSunCol*smoothstep(uHeight[k]*.95,uHeight[k]*.6,at)*mix(.35,1.,leaf)*smoothstep(-.05,.02,d); }
float shadeOf(vec3 P){ // the runner's shadow: from the place toward the sun, to the upright plane the runner is in
  vec3 to=uHero-P; vec3 f=normalize(vec3(uEye[0].x-uHero.x,0.,uEye[0].z-uHero.z)); float t=dot(to,f)/dot(uSun,f); if(t<=.02||t>6.) return 0.; vec3 X=P+uSun*t-uEye[0]; vec3 v=transpose(uQ)*X; if(v.z>-.1) return 0.;
  vec2 p=vec2(v.x/-v.z/uTan.x,v.y/-v.z/uTan.y)*vec2(.5,-.5)+.5; if(min(p.x,p.y)<0.||max(p.x,p.y)>1.) return 0.; return texture(tSoft,p).g*smoothstep(6.,1.5,t); }
vec3 relight(int i,vec3 c,vec3 P,bool ground){
  c*=uGain[i]; if(length(P)>900.) return c; vec3 add=vec3(0.), mul=vec3(1.);
  if(i<N-1&&i<W){ float d=uWall[i]-P.x; if(d>-.3){ d=max(d,0.); float dim=exp(-d/3.4)*.62+exp(-d/9.)*.16; mul*=mix(vec3(1.),vec3(.36,.42,.43),clamp(dim*uDim[i],0.,1.)); add+=mix(uTint[i],vec3(.7,.85,.9),.45)*(exp(-d/.07)*1.1+exp(-d/.5)*.26+exp(-d/2.4)*.05)*exp(-max(P.y,0.)/4.)*uPower[i]*(.8+.4*noise(vec2(P.z*1.3,uTime*1.3))); } } // the next world's dark and its cold light
  if(i>0){ float d=P.x-uWall[i-1]; if(d>-.3){ d=max(d,0.); add+=sunThrough(i-1,P,d)*uSunHere[i]; add+=uTint[i-1]*(exp(-d/.07)*1.6+exp(-d/.5)*.30+exp(-d/2.)*.06)*exp(-max(P.y,0.)/4.)*uPower[i-1]; } }
  if(ground){ float s=shadeOf(P)*(i==0||uSunHere[i]>0.?1.:0.); float on=uSpirit[i]>.5?.34:1.; if(i==0) mul*=mix(vec3(1.),vec3(.42,.5,.66),s*on*.8); else add*=1.-s*.9; }
  vec3 r=P-uHero; float near=dot(r.xz,r.xz); if(ground){ float pool=(exp(-near/.35)*.55+exp(-near/2.2)*.28)*exp(-max(r.y,0.)*1.2)*uHeroLit; add+=mix(vec3(.52,.8,1.),vec3(1.,.62,.28),.45)*pool*(uSpirit[i]>.5?1.:.4); }
  float l=dot(c,vec3(.3,.6,.1)); return c*mul+(c*.8+l*.2)*add*2.2; }

void main(){
  vec3 base=vec3(0.), glow=vec3(0.);
  vec3 D=uQ*vec3((uv.x*2.-1.)*uTan.x,(1.-uv.y*2.)*uTan.y,-1.); float Dx=abs(D.x)<1e-5?1e-5:D.x; int dir=Dx>0.?1:-1;
  for(int s=0;s<SUB;s++){
    vec3 C=uEye[s]; int i=0; for(int k=0;k<W;k++) if(C.x>uWall[k]) i=k+1;
    float T=1., z0=0.; vec2 bend=vec2(0.); vec3 c=vec3(0.), g=vec3(0.);
    for(int hop=0;hop<N;hop++){
      int k=dir>0?i:i-1; bool out1=k>=0&&k<W; float ze=out1?(uWall[k]-C.x)/Dx:1e9; if(ze<z0) ze=z0;
      vec2 p=clamp(uv+bend,vec2(.0005),vec2(.9995)); float zb=backZ(i,p,C,D);
      // the runner, in the shape this world gives
      vec4 b=body(i,uv); if(b.a>.003&&uBodyOn[i]>.5){ float zh=bodyZ(i,uv); if(zh>=z0&&zh<ze&&(uSelf[i]>.5||zh<zb+.25)){
          vec3 P=C+D*zh, bc=b.rgb; float a=b.a;
          if(uSpirit[i]<.5){ vec3 n=texture(tNormal,uv).xyz*2.-1.; n=uQ*n; float l=clamp(dot(normalize(n+1e-4),uSun)*.85+.15,0.,1.); vec3 add=vec3(0.); if(i>0){ float d=P.x-uWall[i-1]; add+=sunThrough(i-1,P*vec3(1.,1.,.3),max(d,.25))*uSunHere[i]*l; add+=uTint[i-1]*exp(-max(d,0.)/.35)*.9*(.4+.6*clamp(-n.x,0.,1.)); }
            float ember=length((uv-uHeart)*vec2(uRes.x/uRes.y,1.))/uTall; add+=vec3(1.,.5,.16)*exp(-ember*ember/.05)*uHeroLit*2.4; bc=bc*uGain[i]*uLift[i]+(bc*.85+dot(bc,vec3(.3,.6,.1))*.15)*add*2.4; }
          c+=T*a*bc; T*=1.-a; } }
      vec3 P=C+D*zb;
      if(zb<ze||!out1){ vec3 w=relight(i,back(i,p,C,D),P,uGround[i]>.5&&P.y<.6&&zb<60.); if(z0>0.){ float far=1.-exp(-max(z0-2.,0.)/uClear[i]); w=mix(w,uHaze[i],far*(zb<z0?1.:.8)); } c+=T*w; T=0.; break; }
      vec3 X=C+D*ze; vec2 q=X.zy; float cov=cover(k,q);
      if(cov<.999){ vec3 w=relight(i,back(i,p,C,D),P,false); if(z0>0.){ float far=1.-exp(-max(z0-2.,0.)/uClear[i]); w=mix(w,uHaze[i],far); } c+=T*(1.-cov)*w; T*=cov; }
      float h; vec2 r=ring(k,q,h); float n=abs(D.x)/length(D); vec3 sk=skin(k,q+vec2(0.,uFall),n,h,q.y); g+=T*sk*smoothstep(0.,.3,cov); T*=1.-.10*clamp(h,0.,1.);
      vec3 U=transpose(uQ)*vec3(0.,r.y,r.x); bend+=vec2(U.x,-U.y)*.016/(1.+ze*.12)+vec2(noise(q*vec2(1.7,.8)+uTime*.6)-.5,noise(q*vec2(1.5,.9)-uTime*.5)-.5)*.006;
      z0=ze; i+=dir; if(i<0||i>=N) break;
    }
    // where the body meets a wall: the skin catches on it
    for(int k=0;k<W;k++){ float zh=uBodyZ[min(k,N-1)], m=texture(tSoft,uv).r; vec4 q0=body(min(k,N-1),uv); if(q0.a>.2) zh=bodyZ(min(k,N-1),uv); float d=C.x+D.x*zh-uWall[k]; float on=uGlowing[k]; if(on<=0.) continue;
      float line=q0.a*(exp(-d*d/(.010*.010))*2.2+exp(-d*d/(.035*.035))*.38), halo=smoothstep(.02,.5,m)*(1.-q0.a*.8)*(exp(-abs(d)/.07)*.55+exp(-abs(d)/.3)*.05);
      g+=(mix(uTint[k],vec3(1.,.97,.9),.75)*line+mix(uTint[k],vec3(1.,.72,.36),.45)*halo)*on; }
    base+=c; glow+=g;
  }
  oBase=vec4(base/float(SUB),1.); oGlow=vec4(glow/float(SUB),1.); }`;

  const FINISH = HEAD + `
uniform sampler2D tBase,tGlow,tB0,tB1,tB2,tB3; uniform float uBloom,uFlash; uniform vec2 uRes; out vec4 o;
vec3 srgb(vec3 c){ return mix(c*12.92,1.055*pow(max(c,vec3(1e-6)),vec3(1./2.4))-.055,step(.0031308,c)); }
float hash(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){ vec3 b=texture(tBase,uv).rgb, g=texture(tGlow,uv).rgb; g+=uBloom*(texture(tB0,uv).rgb*.30+texture(tB1,uv).rgb*.28+texture(tB2,uv).rgb*.26+texture(tB3,uv).rgb*.22);
  b=b*(1.+uFlash*.25); b=b/(1.+max(b-.8,0.)*.55); vec3 c=1.-(1.-clamp(b,0.,1.))*exp(-g*1.15); o=vec4(clamp(srgb(c)+(hash(uv*uRes)-.5)/255.,0.,1.),1.); }`;

  // streaks of light: each from one place on the screen to another
  const STREAKS_V = `#version 300 es
in vec2 c; in vec4 ab; in vec4 look; in vec2 wide; uniform vec2 uRes; out vec2 vC; out vec4 vLook; out float vK;
void main(){ vec2 a=ab.xy*uRes,b=ab.zw*uRes,d=b-a; float l=length(d); vec2 t=l>.01?d/l:vec2(1.,0.), n=vec2(-t.y,t.x); float w=mix(wide.x,wide.y,c.y*.5+.5); vec2 p=mix(a,b,c.y*.5+.5)+n*c.x*w; if(look.a<0.) p+=t*c.y*w; vC=c; vK=look.a; vLook=look; gl_Position=vec4(p/uRes*2.-1.,0.,1.); }`;
  const STREAKS_F = `#version 300 es
precision highp float; in vec2 vC; in vec4 vLook; in float vK; out vec4 o;
void main(){ float d=vK<0.?dot(vC,vC):vC.x*vC.x; float a=exp(-d*4.5)*smoothstep(1.,.6,d); o=vec4(vLook.rgb*a*abs(vK),1.); }`;

  // one body of light becoming another: it comes apart from the feet up and is whole again as the next
  const MORPH = HEAD + NOISE + `
uniform sampler2D tA,tB; uniform float uT; out vec4 o;
void main(){ vec4 a=texture(tA,uv), b=texture(tB,uv); float n=.65*fbm(uv*vec2(26.,14.))+.35*(1.-uv.y), t=uT*1.3-.15, k=smoothstep(t-.10,t+.10,n), e=exp(-pow((n-t)/.07,2.))*step(.001,uT)*step(uT,.999);
  float A=a.a*k, B=b.a*(1.-k), al=A+B*(1.-A); vec3 c=(a.rgb*A+b.rgb*B*(1.-A))/max(al,1e-4); o=vec4(c+vec3(.55,.75,.8)*e,al); }`;

  // one body becoming another in mid-run (`before` in a sheet). Every limb has its own time, from its near end to its far
  // one: threads first, where the new shape will be, then the new light behind them. tA goes, tB comes.
  const FORM = HEAD + NOISE + `
#define SEG ${BONES}
uniform sampler2D tA,tB; uniform vec2 uRes,uHeart; uniform float uT,uTall,uOver; uniform vec2 uFrom[SEG],uTo[SEG],uWhen[SEG]; out vec4 o;
void main(){ vec4 a=texture(tA,uv), b=texture(tB,uv); if(max(a.a,b.a)<.002){ o=vec4(0.); return; }
  vec2 asp=vec2(uRes.x/uRes.y,1.), p=uv*asp; float sum=0., when=0.; vec2 along=vec2(0.), at=vec2(0.);
  for(int i=0;i<SEG;i++){ vec2 A=uFrom[i]*asp, d=uTo[i]*asp-A; float l=max(dot(d,d),1e-8), k=clamp(dot(p-A,d)/l,0.,1.); vec2 r=p-A-d*k; float w=1./pow(dot(r,r)/(uTall*uTall)+.0004,2.); vec2 n=d/sqrt(l);
    sum+=w; when+=w*mix(uWhen[i].x,uWhen[i].y,k); along+=w*n; at+=w*vec2(dot(p-A,vec2(-n.y,n.x)),dot(p-A,n))/uTall; } // across and along the limb, in heights of the body
  when/=sum; at/=sum; vec2 q=(p-uHeart*asp)/uTall; float grain=fbm(q*vec2(16.,16.)+3.), age=uT-when-(grain-.47)*uOver*.9; // frames since the change came by here
  float weave=pow(1.-abs(noise(vec2(at.x*95.,at.y*9.))*2.-1.),5.)+.7*pow(1.-abs(noise(vec2(at.x*60.+at.y*38.,at.y*30.+9.))*2.-1.),6.); // threads along the limb, and some that cross them
  float go=smoothstep(0.,uOver*.45,age), come=smoothstep(uOver*.10,uOver*.75,age), early=smoothstep(-uOver*.55,uOver*.15,age)*(1.-smoothstep(uOver*.35,uOver*1.1,age));
  float edge=exp(-pow((age-uOver*.2)/(uOver*.20),2.)), A=a.a*(1.-go), B=b.a*come, th=clamp(weave,0.,1.)*early*smoothstep(.02,.4,b.a), al=1.-(1.-A)*(1.-B); vec3 c=(a.rgb*A*(1.-B)+b.rgb*B)/max(al,1e-4);
  vec3 gold=vec3(1.,.74,.36), pale=vec3(.62,.93,1.), hot=mix(pale,gold,smoothstep(.35,.65,noise(at*vec2(30.,5.)+20.)));
  float lit=edge*max(a.a,b.a)*(.25+.75*grain); float all=1.-(1.-al)*(1.-th*.85)*(1.-lit*.35);
  o=vec4((c*al*(1.-th*.6)+hot*th*1.5+mix(hot,vec3(1.,.97,.9),.4)*lit*.8)/max(all,1e-4),all); }`;
  const ALPHA = HEAD + `uniform sampler2D tA; out vec4 o; void main(){ o=vec4(min(texture(tA,uv).a*1.5,1.)); }`;

  globalThis.LAP_GLSL = { FORM, ALPHA, MORPH, VEL, TILE, CLEAN, STREAK, CUT, BLUR, COPY, JOIN, FINISH, STREAKS_V, STREAKS_F };
})();
