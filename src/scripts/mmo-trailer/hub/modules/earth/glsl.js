// The street's light, shared by everything on it: headlamps, street lamps and
// shop fronts as real lights that fall off with distance, and the people and
// umbrellas that stand in their way.
export const LIGHTS = 24, FOLK = 16, CAPS = 5;

export const LIGHT_GLSL = /* glsl */ `
uniform vec4 uLP[${LIGHTS}]; // where, and how big
uniform vec3 uLC[${LIGHTS}];
uniform vec4 uLD[${LIGHTS}]; // which way it points, cosine of its edge (-1 all round)
uniform int uLN;
// light arriving at p from lamp i; l points at the lamp
vec3 lamp(int i,vec3 p,out vec3 l,out float d){
  vec3 v=uLP[i].xyz-p; float d2=dot(v,v); d=sqrt(d2); l=v/d;
  float k=1./(d2+uLP[i].w*uLP[i].w), c=uLD[i].w;
  if(c>-.99){ float a=dot(-l,uLD[i].xyz); k*=.005+smoothstep(c,mix(c,1.,.72),a); }
  return uLC[i]*k;
}
// what a shiny thing on this street sees: dark above, a band of windows and
// signs at eye height, the bright haze down the road
vec3 streetEnv(vec3 d){
  float y=d.y; vec3 c=mix(vec3(.030,.034,.048),vec3(.010,.015,.028),smoothstep(0.,.6,y));
  float down=pow(max(-d.z,0.),3.);
  c+=vec3(.16,.13,.10)*exp(-pow(abs(y-.06)*5.,1.5))*(.35+.65*down);
  vec2 g=vec2(atan(d.x,-d.z)*9.,y*13.); vec2 id=floor(g),f=fract(g); float h=hubHash(id+3.7);
  float w=step(.7,h)*smoothstep(0.,.15,f.x)*smoothstep(1.,.85,f.x)*smoothstep(0.,.2,f.y)*smoothstep(1.,.7,f.y)*step(.0,y)*step(y,.75);
  c+=w*mix(vec3(1.,.72,.42),vec3(.6,.8,1.),step(.9,h))*.45*(1.-.6*down);
  if(y<0.) c=mix(c,vec3(.012,.013,.016),smoothstep(0.,-.25,y));
  return c;
}
float ggx(float nh,float a){ float a2=a*a, q=nh*nh*(a2-1.)+1.; return a2/(3.14159*q*q); }
float smithV(float nv,float nl,float a){ float k=a*.5; return .25/((nv*(1.-k)+k)*(nl*(1.-k)+k)); }
float schlick(float f0,float c){ return f0+(1.-f0)*pow(1.-clamp(c,0.,1.),5.); }
`;

export const SHADOW_GLSL = /* glsl */ `
uniform vec4 uBound[${FOLK}]; uniform vec4 uCapA[${FOLK * CAPS}], uCapB[${FOLK * CAPS}];
uniform vec4 uUmb[${FOLK}], uUmbN[${FOLK}]; uniform int uFolk;
bool hitCapsule(vec3 ro,vec3 rd,vec3 pa,vec3 pb,float r,float tm){
  vec3 ba=pb-pa, oa=ro-pa; float baba=dot(ba,ba), bard=dot(ba,rd), baoa=dot(ba,oa), rdoa=dot(rd,oa), oaoa=dot(oa,oa);
  float a=baba-bard*bard, b=baba*rdoa-baoa*bard, c=baba*oaoa-baoa*baoa-r*r*baba, h=b*b-a*c;
  if(h<0.) return false;
  float t=(-b-sqrt(h))/a, y=baoa+t*bard;
  if(y>0.&&y<baba) return t>0.&&t<tm;
  vec3 oc=y<=0.?oa:ro-pb; b=dot(rd,oc); c=dot(oc,oc)-r*r; h=b*b-c;
  if(h<=0.) return false; t=-b-sqrt(h); return t>0.&&t<tm;
}
// 1 if nothing stands between p and a lamp tm metres along l
float clearTo(vec3 p,vec3 l,float tm){
  for(int i=0;i<${FOLK};i++){ if(i>=uFolk) break;
    vec3 c=uBound[i].xyz-p; float b=dot(c,l); if(b<-uBound[i].w||b>tm+uBound[i].w) continue;
    if(dot(c,c)-b*b>uBound[i].w*uBound[i].w) continue;
    if(uUmb[i].w>0.){ float dn=dot(l,uUmbN[i].xyz); float t=dot(uUmb[i].xyz-p,uUmbN[i].xyz)/dn; if(t>0.&&t<tm){ vec3 q=p+l*t-uUmb[i].xyz; if(dot(q,q)<uUmb[i].w*uUmb[i].w) return uUmbN[i].w; } }
    for(int k=0;k<${CAPS};k++){ vec4 a=uCapA[i*${CAPS}+k]; if(a.w<=0.) break; if(hitCapsule(p,l,a.xyz,uCapB[i*${CAPS}+k].xyz,a.w,tm)) return 0.; }
  }
  return 1.;
}
`;

/** people, umbrellas, cars, poles: cloth, skin, paint and glass lit by every lamp */
export const SOLID_VERT = /* glsl */ `
attribute vec4 paint; varying vec4 vPaint; varying vec3 vP,vN;
#ifdef GLOW
attribute vec3 glow; varying vec3 vGlow;
#endif
#include <skinning_pars_vertex>
void main(){
  vec3 objectNormal=normal.xyz; vec3 transformed=position;
  #ifdef USE_SKINNING
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  #endif
  vec4 w=modelMatrix*vec4(transformed,1.); vP=w.xyz; vN=mat3(modelMatrix)*objectNormal; vPaint=paint;
  #ifdef GLOW
  vGlow=glow;
  #endif
  gl_Position=projectionMatrix*viewMatrix*w;
}`;

export const SOLID_FRAG = /* glsl */ `
#include <common>
varying vec4 vPaint; varying vec3 vP,vN; uniform vec3 uEye; uniform vec3 uTint; uniform float uWet,uThrough,uFlip;
#ifdef GLOW
varying vec3 vGlow;
#endif
${LIGHT_GLSL}
void main(){
  vec3 v=normalize(uEye-vP), n=normalize(vN); if(dot(n,v)<0.) n=-n;
  vec3 base=pow(vPaint.rgb,vec3(2.2))*uTint; float rough=vPaint.a;
  #ifdef CLOTH
  { // wet cloth: darker and glossier where the rain lands, uneven
    float up=clamp(n.y*.7+.45,0.,1.), m=smoothstep(.35,.7,hubNoise3(vP*vec3(9.,5.,9.)))*.6+.4; float w=uWet*up*m;
    base*=1.-.45*w; rough=mix(rough,.28,w*.75);
    vec3 g=vec3(hubNoise3(vP*46.),hubNoise3(vP*46.+9.),hubNoise3(vP*46.+19.))-.5; n=normalize(n+g*.16); }
  #endif
  #ifdef CLOTH
  if(!gl_FrontFacing) base*=.12; // the inside of a coat is dark
  #endif
  float a=max(rough*rough,.02), nv=max(dot(n,v),.03), f=schlick(.04,nv);
  vec3 col=base*(vec3(.009,.017,.028)*(.6+.4*n.y)+vec3(.010,.009,.008)*(1.-abs(n.y)));
  vec3 r=reflect(-v,n);
  #ifdef GLASSY
  col+=streetEnv(r)*f*1.4;
  #else
  col+=mix(streetEnv(normalize(mix(r,n,rough*.6))),vec3(.012,.016,.024),rough)*f*(1.-.6*rough);
  #endif
  for(int i=0;i<${LIGHTS};i++){ if(i>=uLN) break;
    vec3 l; float d; vec3 e=lamp(i,vP,l,d); float nl=dot(n,l);
    if(uThrough>0.) col+=base*e*uThrough*max(-nl,0.)*.318;
    float wrap=max((nl+.18)/1.18,0.); col+=base*e*wrap*.318;
    if(nl>0.){ vec3 h=normalize(l+v); col+=e*nl*min(ggx(max(dot(n,h),0.),a)*smithV(nv,nl,a),40.)*schlick(.04,max(dot(v,h),0.)); }
    #ifdef CLOTH
    // light caught in the nap and the wet at the very edge of a body, when the lamp is behind it
    { float back=max(dot(-l,v),0.); col+=e*pow(1.-nv,3.)*back*back*(.10+.35*base)*smoothstep(-.5,.1,nl); }
    #endif
  }
  #ifdef GLOW
  col+=vGlow;
  #endif
  gl_FragColor=vec4(col,1.);
}`;

/** whole house fronts from one quad: walls, sills, rooms with depth behind the glass, shops below */
export const FRONT_VERT = /* glsl */ `
attribute vec2 size; attribute vec3 seed; varying vec2 vU,vSize; varying vec3 vSeed,vP,vT,vN;
void main(){ vU=uv*size; vSize=size; vSeed=seed; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normal; vT=normalize(cross(vec3(0.,1.,0.),normal)); gl_Position=projectionMatrix*viewMatrix*w; }`;

export const FRONT_FRAG = /* glsl */ `
#include <common>
varying vec2 vU,vSize; varying vec3 vSeed,vP,vT,vN; uniform vec3 uEye; uniform sampler2D uWords;
${LIGHT_GLSL}
// a lit room seen through its window: r is the ray in the room's own box (0..1 wide and high, z into the house)
vec3 room(vec2 p,vec3 r,vec2 sz,float deep,float id,vec3 tone){
  vec3 q=vec3(p*sz,0.), b=vec3(sz,deep); vec3 t=((step(0.,r))*b-q)/r; float k=min(t.x,min(t.y,t.z)); vec3 h=q+r*k;
  float fall=1./(1.+dot(h-vec3(sz.x*.5,sz.y*.9,deep*.5),h-vec3(sz.x*.5,sz.y*.9,deep*.5))*.22);
  vec3 c=tone*fall;
  if(k==t.z){ // the back wall: a door, a shelf, a picture
    vec2 u=h.xy/sz; float a=hubHash(vec2(id,1.)); c*=.75;
    c*=1.-.6*step(a*.7,u.x)*step(u.x,a*.7+.22)*step(u.y,.72);
    c*=.7+.5*step(.5,hubHash(floor(vec2(u.x*7.,u.y*5.)+id)));
  } else if(k==t.y&&r.y>0.) c*=1.35+2.*smoothstep(.12,.0,abs(h.x/sz.x-.5))*step(abs(h.z/deep-.5),.3); // a lamp on the ceiling
  else if(k==t.y) c*=.35; else c*=.6;
  return c;
}
void main(){
  vec3 rd=normalize(vP-uEye); vec3 r=vec3(dot(rd,vT),rd.y,-dot(rd,vN)); r.z=max(r.z,.02); r=mix(r,r,1.);
  float s1=vSeed.x,s2=vSeed.y,s3=vSeed.z; vec2 u=vU; vec3 col; float far=length(vP-uEye);
  float shop=mix(4.2,5.,s2); vec3 wall=mix(mix(vec3(.10,.095,.09),vec3(.13,.075,.055),step(.55,s1)),vec3(.055,.065,.08),step(.8,s1));
  float grain=hubFbm(u*vec2(1.3,.6)+s1*40.); wall*=.5+grain; wall*=.8+.2*hubFbm(u*vec2(6.,.35)+s2*9.); // streaks of wet
  vec3 n=vN; float glass=0.; vec3 emit=vec3(0.);
  if(u.y>shop){
    float fh=mix(3.1,3.6,s2), cw=mix(1.7,3.4,s3); if(s1>.8) cw=1.5;
    vec2 c=vec2(u.x/cw,(u.y-shop)/fh), id=floor(c), f=fract(c); float h=hubHash(id+s1*97.), h2=hubHash(id*1.7+s2*51.);
    vec2 m=s1>.8?vec2(.04,.10):vec2(mix(.16,.27,s2),.2); // the wall round each window
    vec2 w=(f-m)/(1.-2.*m); bool in_=w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.;
    if(in_){ glass=1.;
      float floorLit=step(.8,hubHash(vec2(id.y,s1*31.))); float lit=step(mix(.66,.4,floorLit),h); if(s1>.8) lit=step(.45,hubHash(vec2(floor(id.x/3.),id.y)+s2*9.));
      vec3 tone=h2<.62?vec3(1.,.62,.30):h2<.86?vec3(1.,.80,.56):vec3(.62,.82,1.);
      if(s1>.8) tone=mix(vec3(.75,.88,1.),vec3(1.,.86,.66),step(.6,s2));
      vec3 in3=room(w,r,vec2(cw,fh)*(1.-2.*m),3.5,h*91.,tone*mix(.2,1.0,h2*h2+.1));
      float cur=step(.35,hubHash(id+s3*13.)); // curtains and blinds
      float side=smoothstep(.36,.30,abs(w.x-.5)+.06*sin(w.y*3.+h*9.)*.3); in3*=mix(1.,mix(.22,1.,side)*(.85+.15*sin(w.x*90.)),cur);
      float blind=step(.75,h2)*step(1.-h*.8,w.y); in3=mix(in3,tone*.16*(.7+.3*step(.5,fract(w.y*14.))),blind);
      emit=in3*lit+vec3(.006,.008,.012)*(1.-lit);
      float bar=step(abs(w.x-.5),.018)+step(abs(w.y-.62),.012); emit*=1.-.85*min(bar,1.)*step(s1,.8);
      wall=vec3(.01);
    } else { float lip=smoothstep(.03,.0,abs(f.y-m.y+.02))*step(abs(f.x-.5),.5-m.x+.03); wall*=1.+1.2*lip; wall*=1.-.5*smoothstep(0.,.03,w.x)*smoothstep(1.,.97,w.x)*smoothstep(1.1,1.,w.y)*step(1.,w.y); }
  } else { // shops
    float cw=mix(4.5,7.5,s3), x=u.x/cw, id=floor(x), f=fract(x); float h=hubHash(vec2(id,s1*77.)), h2=hubHash(vec2(id*3.1,s2*33.));
    float top=shop-1.15; vec3 tone=h<.45?vec3(1.,.74,.46):h<.75?vec3(1.,.90,.74):vec3(.70,.90,1.);
    if(u.y>.45&&u.y<top&&f>.04&&f<.96&&h2>.14){ glass=1.;
      vec2 w=vec2((f-.04)/.92,(u.y-.45)/(top-.45)); vec3 in3=room(w,r,vec2(cw*.92,top-.45),5.,h*57.,tone*mix(.45,1.35,h2));
      vec2 g=vec2(w.x*cw*7.,w.y*8.5); vec2 gi=floor(g), gf=fract(g); float sh=hubHash(gi+id*7.), tallg=.35+.5*hubHash(gi*1.7+3.); // shelves and things on them
      float stock=step(w.y,.72)*step(.3,h2); vec3 hue=.5+.5*cos(6.28*(hubHash(floor(g*vec2(.34,1.))+9.)+vec3(0.,.33,.62))); vec3 thing=mix(vec3(1.,.92,.8),hue,.34)*(.35+2.6*sh*sh)*step(gf.y,tallg)*step(.08,gf.x)+vec3(.07);
      in3*=mix(vec3(1.),thing*(1.-.6*smoothstep(.06,.0,gf.y)),stock); in3*=.35+.9*w.y*w.y; in3+=tone*1.6*smoothstep(.02,.0,abs(w.y-.93))*step(abs(fract(w.x*3.)-.5),.36); float who=smoothstep(.02,.0,length((w-vec2(.3+.4*h,.44))*vec2(cw,3.))-.14)+step(abs(w.x-.3-.4*h),.22/cw)*step(w.y,.40); in3*=1.-.93*min(who,1.)*step(.4,fract(h*7.));
      in3*=1.-.8*step(abs(fract(w.x*2.+h)-.5),.012); emit=in3; wall=vec3(.01);
      float poster=step(abs(w.x-.22),.1)*step(abs(w.y-.5),.24)*step(.5,h); emit=mix(emit,tone.zyx*.5*(.5+sh),poster);
    } else if(u.y>=top+.1&&u.y<shop-.15&&f>.06&&f<.94){ // the sign over the door
      float k=floor(h*6.99); vec2 w=vec2((f-.06)/.88,(u.y-top-.1)/(shop-.25-top)); float asp=cw*.88/(shop-.25-top)/8.; float wx=(w.x-.5)*asp+.5;
      float t=(wx>0.&&wx<1.)?texture2D(uWords,vec2(wx*.5,1.-(k+1.-w.y)/8.)).r:0.;
      vec3 bg=h2<.35?vec3(.75,.13,.07):h2<.6?vec3(.05,.22,.30):h2<.66?vec3(.9,.82,.7):vec3(.03); vec3 ink=h2<.6?vec3(1.):h2<.66?vec3(.05):vec3(1.,.55,.2);
      emit=mix(bg*.22,ink*1.1,t); wall=vec3(.02);
    } else wall*=.6;
  }
  vec3 v=-rd; float nv=max(dot(n,v),.03);
  col=wall*vec3(.010,.016,.028)*(.6+.8*exp(-u.y*.08));
  col+=wall*(vec3(1.,.70,.42)*.13*exp(-max(u.y-2.,0.)*.22))*(.6+.4*grain); // the street's own light going up the wall
  for(int i=0;i<${LIGHTS};i++){ if(i>=uLN) break; vec3 l; float d; vec3 e=lamp(i,vP,l,d); col+=wall*e*max(dot(n,l),0.)*.318; }
  col+=emit*mix(1.,.88,glass); if(glass>0.) col+=streetEnv(reflect(rd,n))*schlick(.05,nv)*.9;
  gl_FragColor=vec4(col,1.);
}`;

export const SIGN_VERT = /* glsl */ `
attribute vec3 ink; attribute vec4 back; varying vec2 vU; varying vec3 vInk; varying vec4 vBack;
void main(){ vU=uv; vInk=ink; vBack=back; gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.); }`;
export const SIGN_FRAG = /* glsl */ `
varying vec2 vU; varying vec3 vInk; varying vec4 vBack; uniform sampler2D uWords;
void main(){ float t=vU.x<0.?0.:texture2D(uWords,vU).r; gl_FragColor=vec4(mix(vBack.rgb,vInk,t),1.); }`;

/** rain: each drop is a short bright line; frozen, it is a bead */
export const RAIN_VERT = /* glsl */ `
attribute vec4 drop; uniform vec3 uEye,uFall; uniform float uRainT,uRate,uDt,uNear; uniform vec2 uPix; varying vec3 vC; varying vec2 vQ; varying float vStill;
uniform vec4 uPud; uniform vec3 uPudC;
#include <common>
${LIGHT_GLSL}
void main(){
  vec3 B=mix(vec3(12.,7.,17.),vec3(6.,4.2,7.),uNear); vec3 o=uEye+mix(vec3(0.,.6,-6.5),vec3(0.,.2,-2.),uNear);
  vec3 p=fract(drop.xyz+uFall*uRainT/B-o/B+.5)*B+o-B*.5;
  vec3 v=uFall*uRate; float size=(.0016+.0016*drop.w)*mix(.95,1.,smoothstep(0.,.3,uRate)); float len=max(size*(uRate<.05?1.6:1.),length(v)*uDt*1.4);
  vec3 ax=uRate<.02?vec3(0.,1.,0.):normalize(v); vec3 a=p-ax*len*.5, b=p+ax*len*.5;
  vec4 ca=viewMatrix*vec4(a,1.), cb=viewMatrix*vec4(b,1.); float z=-cb.z;
  vec4 A=projectionMatrix*ca, C=projectionMatrix*cb; vec2 d=(C.xy/C.w-A.xy/A.w)/uPix; float dl=length(d); d=dl>1e-4?d/dl:vec2(0.,1.);
  float w=size/z*projectionMatrix[1][1]/uPix.y; float w2=max(w,.75); // half-width in pixels, never thinner than it can be drawn
  vec2 sd=vec2(-d.y,d.x); vec4 e=mix(A,C,position.y+.5); e.xy+=(sd*position.x*2.*w2+d*(position.y*2.)*w2)*uPix*e.w;
  gl_Position=(z<.25||ca.z>-.2||p.y<.02)?vec4(2.,2.,2.,1.):e; vQ=position.xy*2.;
  vec3 view=normalize(p-uEye), c=vec3(.016,.022,.030);
  for(int i=0;i<${LIGHTS};i++){ if(i>=uLN) break; vec3 l; float dd; vec3 q=lamp(i,p,l,dd); float f=max(dot(l,view),0.); c+=q*(.035+1.1*pow(f,6.)+3.*pow(f,40.)); }
  vec3 g=uPud.xyz-p; float gd=dot(g,g); c+=uPudC*(.5+2.*pow(max(dot(normalize(g),view),0.),5.))/(gd+.15)*max(p.y,0.);
  vC=c*min(w/w2,1.)*.30; if(uRate<.3) vC*=mix(1.,5.5,1.-uRate/.3)*(.35+1.3*drop.y*drop.y); vStill=1.-smoothstep(.0,.25,uRate);
}`;
export const RAIN_FRAG = /* glsl */ `varying vec3 vC; varying vec2 vQ; varying float vStill; void main(){ float a=1.-vQ.x*vQ.x, r=dot(vQ,vQ); float bead=smoothstep(1.,.75,r)*(.25+1.1*smoothstep(.25,.9,r)*smoothstep(-.3,1.,-vQ.y)+2.2*exp(-dot(vQ-vec2(-.25,.35),vQ-vec2(-.25,.35))*14.)); gl_FragColor=vec4(vC*mix(a,bead,vStill),1.); }`;
