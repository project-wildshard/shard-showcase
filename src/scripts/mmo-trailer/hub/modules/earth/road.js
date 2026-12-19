// The last step of every quick picture: the wet road, what it mirrors, the
// puddle that shows another sky, the nine squares it breaks into, and the
// light hanging in the rain.
import { LIGHT_GLSL, SHADOW_GLSL } from './glsl.js';
import { SKY_WORLD } from '../fall/sky.js';

export const ROAD_VERT = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';

export const ROAD_FRAG = /* glsl */ `
#include <common>
#include <hub_pars>
varying vec2 vUv;
uniform sampler2D tWet,tSee,tSeeZ,tMir,tMirZ; uniform mat4 uInvP,uCamW,uWide; uniform vec3 uEye; uniform vec2 uNF,uRes; uniform float uSeed,uN;
uniform float uRainT,uRip,uTime; uniform vec4 uPud; uniform vec3 uPudC; uniform vec4 uStep;
uniform vec4 uLine; uniform float uFrame,uCrack,uBroken; uniform vec3 uTileP[9]; uniform mat3 uTileR[9];
uniform vec3 uUpEye,uDownEye; uniform float uTip,uNearWet; uniform vec3 uHead; uniform vec4 uDeckD; uniform vec3 uDriftD; uniform float uShow; uniform sampler2D tLand; uniform mat4 uPlate; uniform float uLand,uBlur,uWideSky; uniform vec4 uMe; uniform sampler2D tMe; // how far its picture is opened up; you in it: x, z, size, how much
${LIGHT_GLSL}
${SHADOW_GLSL}
${SKY_WORLD}
const float TILE=.5, HALF=.75;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
vec4 rnd(float k){ // four numbers for this pixel and this sub-sample, evenly spread over the sub-samples
  float i=floor(uSeed*uN); vec2 p=gl_FragCoord.xy+k*vec2(37.3,17.9);
  vec4 o=vec4(ign(p),hubHash(p+3.1),hubHash(p.yx+11.7),hubHash(p+71.3)); return fract(o+i*vec4(.754877666,.569840291,.8191725134,.6710436067)+k*.31); }
float farOf(float z){ float n=uNF.x,f=uNF.y; return z>=1.?1e5:2.*n*f/(f+n-(z*2.-1.)*(f-n)); }

// ---- water
// rings from drops: slope of the water at p
vec2 rings(vec2 p,float t){
  vec2 g=vec2(0.);
  for(int k=0;k<3;k++){ float s=k==0?.085:k==1?.14:.22; vec2 c=p/s+float(k)*17.3, id=floor(c), f=fract(c);
    for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ vec2 q=id+vec2(x,y); float h=hubHash(q+float(k)*5.1); float per=.75+h*.6, u=t/per+h*9.7, n=floor(u), age=(u-n)*per;
      vec2 o=vec2(x,y)+vec2(hubHash(q+n*1.7),hubHash(q.yx+n*2.3+9.))*.9+.05-f; vec2 v=-o*s; float d=length(v)+1e-5, R=.02+age*.24, w=.006+.010*age;
      float e=(d-R)/w; float a=exp(-e*e)*cos(e*2.6)*exp(-age*5.5)*(1.-smoothstep(s*.9,s*1.4,d)); g+=v/d*a; } }
  return g*.34; }
vec2 stepRings(vec2 p){ // the ring your own foot makes
  float age=uStep.w; if(age<=0.) return vec2(0.); vec2 v=p-uStep.xz; float d=length(v)+1e-4; float R=age*.62; float e=(d-R)/(.030+.03*age);
  return v/d*exp(-e*e*.35)*cos(e*2.2)*exp(-age*2.4)*.34*smoothstep(0.,.1,age); }
float height(vec2 p){ return hubFbm(p*.8)*.55+hubFbm(p*2.9+7.)*.30; }
// 1 in standing water, 0 on bare wet road
float pool(vec2 p){ float h=height(p); return smoothstep(.405,.375,h); }
float pudShape(vec2 p){ vec2 q=(p-uPud.xz); float a=atan(q.y,q.x); float r=length(q*vec2(1.,1.22)); float e=uPud.w*(1.+.10*sin(a*2.+.6)+.07*sin(a*3.+2.1)+.045*sin(a*5.+.4)+.02*sin(a*9.)); e+=.05*(hubNoise(p*7.)-.5)+.02*(hubNoise(p*23.)-.5); return e-r; }

struct Road{ vec3 alb; vec3 n; float a; float water; float wrong; };
Road roadAt(vec2 p,float far){
  Road r; float px=far*.0009+.0005; float g1=hubNoise(p*vec2(95.)), g2=hubNoise(p*210.+4.), det=clamp(.006/px,0.,1.);
  float tone=hubFbm(p*.45+3.), patch_=hubNoise(p*.23+9.);
  r.alb=vec3(.030,.031,.034)*(.65+.7*tone)*(1.+det*(g1-.5)*1.1+det*(g2-.5)*.6); r.alb*=1.+.5*det*smoothstep(.66,.82,hubNoise(p*150.+7.));
  // paint: bars we walk over, bars the far crowd walks over, a stop line
  float wear=smoothstep(.24,.50,hubFbm(p*3.1)+.10*g1*det+.22*hubFbm(p*19.+2.)+.08); float bar=0.; vec2 q=p;
  { float z=fract((p.y+.22)/1.05)*1.05; bar=smoothstep(0.,.012+px,z)*smoothstep(.5+px,.488,z)*step(abs(p.x-1.0),2.1)*step(-6.4,p.y)*step(p.y,9.); }
  { float x=fract(p.x/1.0+.25); bar=max(bar,smoothstep(0.,.012+px,x)*smoothstep(.5+px,.488,x)*step(p.y,-6.9)*step(-10.9,p.y)*step(abs(p.x),7.2)); }
  bar=max(bar,step(abs(p.y+12.2),.2)*step(abs(p.x),7.3)); bar*=wear;
  r.alb=mix(r.alb,vec3(.40,.40,.385)*(.8+.3*tone),bar*.9);
  // seams and old cuts
  float cut=smoothstep(.02,.0,abs(p.x+1.9+.06*sin(p.y*1.3)))+smoothstep(.02,0.,abs(p.y+3.2+.05*sin(p.x*2.1))); r.alb*=1.-.5*min(cut,1.);
  float w=pool(p); float e=.0026; vec2 gr=vec2(hubNoise((p+vec2(e,0.))*170.)-hubNoise((p-vec2(e,0.))*170.),hubNoise((p+vec2(0.,e))*170.)-hubNoise((p-vec2(0.,e))*170.));
  vec2 rough=(gr+.6*vec2(hubNoise(p*61.+3.)-.5,hubNoise(p*61.+31.)-.5))*.10*clamp(.03/px,0.,1.)*(1.-bar*.5);
  float pd=pudShape(p); r.wrong=smoothstep(-.012,.02,pd)*uShow; w=max(w*(1.-smoothstep(.22,.05,-pd)*step(pd,0.)),smoothstep(-.03,.03,pd));
  float ripFade=clamp(.035/px,0.,1.);
  vec2 rp=vec2(0.); if(w>.01||far<9.) rp=rings(p,uRainT)*ripFade*uRip*mix(1.,.5,r.wrong)+stepRings(p)*w;
  float w1=smoothstep(0.,.55,w), w2=smoothstep(.45,1.,w); r.n=normalize(vec3(-mix(rough*(1.+.4*rp.x),rp,w1).x-rp.x*.25*(1.-w1),1.,-mix(rough,rp,w1).y-rp.y*.25*(1.-w1)));
  r.a=mix(mix(.22,.30,patch_),.13,bar*.5); r.a=mix(r.a,.022+.05*(1.-ripFade)*uRip,w2); r.alb*=mix(1.,.55,w); r.water=w; return r; }

vec3 nightSky(vec3 d){ float y=max(d.y,0.); return mix(vec3(.021,.034,.046),vec3(.003,.008,.014),smoothstep(0.,.55,y)); }
vec3 mirrored(vec3 P,vec3 r,float t){ vec2 uv;
  for(int i=0;i<3;i++){ vec3 H=P+r*t; vec4 c=uWide*vec4(H.x,-H.y,H.z,1.); uv=c.xy/c.w*.5+.5; if(c.w<=0.||uv.x<.002||uv.x>.998||uv.y<.002||uv.y>.998) return streetEnv(r); float z=farOf(texture2D(tMirZ,uv).r); t=clamp(t+(z-c.w),.05,400.); }
  vec4 c=texture2D(tMir,uv); return min(c.rgb,vec3(60.)); }
// a surface of the road, seen along rd, with whatever its water shows
vec3 roadLight(vec2 p,vec3 P,mat3 turn,vec3 rd,float far,bool loose){
  Road s=roadAt(p,far); vec3 n=turn*s.n, v=-rd; vec4 x=rnd(1.); vec3 col=vec3(0.);
  // a facet of the rough surface for this sub-sample
  float th=atan(s.a*sqrt(x.x/(1.-min(x.x,.985)))), ph=6.28318*x.y; vec3 h=vec3(sin(th)*cos(ph),cos(th),sin(th)*sin(ph)); vec3 tx=normalize(cross(n,vec3(0.,0.,1.))), tz=cross(tx,n); h=normalize(tx*h.x+n*h.y+tz*h.z);
  if(dot(h,v)<0.) h=n; vec3 r=reflect(rd,h); if(r.y<.004&&!loose) r=normalize(vec3(r.x,.004+abs(r.y)*.3,r.z));
  float f=schlick(.022,dot(v,h)); float nl0=dot(n,r); if(nl0<0.) f=0.;
  vec3 seen=vec3(0.);
  if(s.wrong<.99){ float t0=max(far*.6,1.); seen=mirrored(P,r,t0)*exp(-far*.0); }
  col+=seen*f*(1.-s.wrong);
  vec3 dif=vec3(0.), spec=vec3(0.); float a=max(s.a,.045);
  for(int i=0;i<${12};i++){ if(i>=uLN) break; vec3 l; float d; vec3 e=lamp(i,P,l,d); float nl=dot(n,l); if(nl<=0.) continue;
    vec3 hh=normalize(l+v); float D=min(ggx(max(dot(n,hh),0.),a),900.)*smithV(max(dot(n,v),.02),nl,a)*schlick(.022,max(dot(v,hh),0.)); vec3 k=e*nl; float w=max(k.r*(.318*s.alb.r+D),0.); if(w<2e-4) continue;
    float c=clearTo(P+vec3(0.,.004,0.),l,d-.15); dif+=k*c; if(i<6||s.water<.5) spec+=min(k*D*c,vec3(30.)); }
  dif+=vec3(.030,.052,.080)+uPudC*4.5/(dot(P-uPud.xyz,P-uPud.xyz)*2.0+.22)*(1.-s.wrong)*step(uPud.w*.8,length(P.xz-uPud.xz)+.35);
  col+=s.alb*dif*.318*(1.-s.wrong)+spec*(1.-.75*s.wrong);
  if(s.wrong>.01){ vec3 wn=normalize(vec3(n.x/uWideSky,n.y,n.z/uWideSky)), rr=reflect(normalize(P-uHead),loose?n:wn); /* from the middle of the lens: that sky stays sharp */
    float ct=cos(uTip), st=sin(uTip); vec3 sk=vec3(rr.x,-st*rr.z-ct*rr.y,ct*rr.z-st*rr.y); // tipped and the right way up: the land drifts level in the middle of it
    sk=normalize(vec3(sk.xy*mix(uWideSky,1.,step(0.,sk.z)),sk.z)); vec3 q=skyWorld(uUpEye,sk,x.z,34);
    // you are in it too, looking down
    vec2 mp=vec2(p.x-uMe.x,uMe.y-p.y)/uMe.z+n.xz*vec2(.35,-.35); vec2 mu=vec2(mp.x+.5,mp.y); if(mu.x>0.&&mu.x<1.&&mu.y>-.2&&mu.y<1.){ vec4 k=texture2D(tMe,vec2(mu.x,max(mu.y,.002))); q=mix(q,k.rgb,clamp(k.a,0.,1.)*uMe.w); }
    float pd=pudShape(p), lip=exp(-pow((pd-.010)/.0055,2.))*smoothstep(.25,.8,hubNoise(p*5.+2.)+.35*smoothstep(.3,-.5,p.y-uPud.z)), shallow=smoothstep(.13,.0,pd); float fr=schlick(.30,abs(dot(v,n))); // the thin water at its edge lets the road through, and its lip catches the light
    q*=mix(1.,.45+.55*fr,shallow); q+=vec3(1.25,1.,.70)*lip*.42; col+=q*s.wrong*.46*mix(1.35,1.,smoothstep(1.4,1.,uWideSky)); }
  return col; }

// ---- the nine squares
vec2 jag(vec2 q){ return vec2(hubNoise(vec2(q.y*9.,1.))-.5+.5*(hubNoise(vec2(q.y*31.,4.))-.5),hubNoise(vec2(q.x*9.,7.))-.5+.5*(hubNoise(vec2(q.x*31.,11.))-.5))*.016; }
float crackAt(vec2 q){ // how near the light of a crack: 1 on it
  vec2 j=jag(q); float d=1.; float wob=.03*(hubNoise(q*14.)-.5);
  if(abs(q.x)<HALF&&abs(q.y)<HALF+.0){
    if(q.y+HALF<uLine.x*2.*HALF+wob) d=min(d,abs(q.x-TILE*.5+j.x)); if(HALF-q.x<uLine.y*2.*HALF+wob) d=min(d,abs(q.y+TILE*.5+j.y));
    if(HALF-q.y<uLine.z*2.*HALF+wob) d=min(d,abs(q.x+TILE*.5+j.x)); if(q.x+HALF<uLine.w*2.*HALF+wob) d=min(d,abs(q.y-TILE*.5+j.y)); }
  vec2 e=abs(q+j)-HALF; float box=abs(max(e.x,e.y)); if(max(abs(q.x),abs(q.y))<HALF+.02){ float a=atan(q.y,q.x)/6.28318+.5; if(fract(a*2.)<uFrame) d=min(d,box); }
  return d; }
vec3 crackLight(vec2 q){ float d=crackAt(q); return vec3(1.,.80,.50)*uCrack*(9.*exp(-d*d/1.6e-5)+1.1*exp(-d/.010)+.16*exp(-d/.05)); }
bool tileHit(int i,vec3 ro,vec3 rd,float tm,out float t,out vec3 lp,out vec3 ln){
  mat3 R=uTileR[i]; vec3 o=(ro-uTileP[i])*R, d=rd*R; vec3 b=vec3(TILE*.5-.004,.035,TILE*.5-.004); vec3 m=1./d, k=abs(m)*b, t1=-m*o-k, t2=-m*o+k; float a=max(max(t1.x,t1.y),t1.z), z=min(min(t2.x,t2.y),t2.z);
  if(a>z||z<0.||a<.02||a>tm) return false; t=a; lp=o+d*a; ln=-sign(d)*step(t1.yzx,t1.xyz)*step(t1.zxy,t1.xyz); return true; }

vec3 tileLight(int id,vec3 H,vec3 lp,vec3 ln,vec3 rd,float t){ vec3 col; vec2 cell=vec2(float(id%3)-1.,float(id/3)-1.)*TILE; vec2 rest=uPud.xz+cell+lp.xz; mat3 R=uTileR[id];
  if(ln.y>.5){ col=roadLight(rest,H,R,rd,t,true); vec2 e=TILE*.5-abs(lp.xz); float ed=min(e.x,e.y); return col+vec3(1.,.82,.55)*uCrack*(1.8*exp(-ed/.006)+.25*exp(-ed/.03)); }
  float g=hubNoise(vec2(lp.x+lp.z,lp.y)*90.); vec3 nn=R*ln; return vec3(.10,.09,.08)*(.5+g)*(1.+max(dot(nn,uSunD),0.)*6.)+vec3(1.,.8,.5)*uCrack*(.35+1.6*smoothstep(.0,-.035,lp.y)); }

void main(){
  if(uHubPass!=0){ gl_FragColor=hubPassOut(1.); return; }
  vec4 c=uInvP*vec4(vUv*2.-1.,1.,1.); vec3 vd=c.xyz/c.w; vd/=-vd.z; vec3 rd=mat3(uCamW)*vd; float vz=1./length(rd); rd*=vz; // vz: view depth per metre
  #ifdef TILES
  { vec4 z=rnd(5.); float w=z.x*6.28318, r=sqrt(z.y)*uBlur; vec3 eye=uEye+mat3(uCamW)*vec3(cos(w)*r,sin(w)*r,0.); // the puddle's lens, sharp on what is far below
    float best=1e5; int id=-1; vec3 lp,ln; for(int i=0;i<9;i++){ float k; vec3 a,b; if(tileHit(i,eye,rd,best,k,a,b)){ best=k; id=i; lp=a; ln=b; } }
    if(id<0){ gl_FragColor=vec4(0.); return; } gl_FragColor=vec4(tileLight(id,eye+rd*best,lp,ln,rd,best),1.); return; }
  #endif
  vec4 jr=rnd(0.); float zS=farOf(texture2D(tSeeZ,vUv).r)/vz; vec3 col=vec3(0.); float t=zS; bool under=uEye.y<0.;
  if(zS<9e4) col=texture2D(tSee,vUv).rgb; else if(!under) col=nightSky(rd);
  float tG=(rd.y<-1e-4&&!under)?-uEye.y/rd.y:1e6; bool sky=false; vec2 q=vec2(9.);
  if(tG<zS+.001||under){
    vec3 P=uEye+rd*min(tG,1e5); q=P.xz-uPud.xz; bool inside=under||(uBroken>0.&&max(abs(q.x),abs(q.y))<HALF);
    if(inside){ float best=zS; int id=-1; vec3 lp,ln; for(int i=0;i<9;i++){ float k; vec3 a,b; if(tileHit(i,uEye,rd,best,k,a,b)){ best=k; id=i; lp=a; ln=b; } }
      if(id>=0){ t=best; col=tileLight(id,uEye+rd*t,lp,ln,rd,t);
      } else if(zS<9e4){ t=zS; } else { // through the hole: the edge of the road, then the sky
        float tw=1e6; if(!under){ vec2 e=(sign(rd.xz)*HALF-q)/rd.xz; tw=min(e.x,e.y); } vec3 W=P+rd*tw;
        if(!under&&W.y>-.075){ t=tG+tw; float g=hubNoise(vec2(W.x+W.z,W.y)*70.); col=vec3(.12,.10,.085)*(.5+g)*(.6+uCrack*3.*smoothstep(-.0,-.075,W.y)); }
        else { sky=true; t=tG; vec3 de=uDownEye+uDriftD-uDrift; vec4 cl=clouds(uDeckD,de,rd,30000.,jr.z,46); vec3 down=DEEP;
          if(uLand>0.&&rd.y<-.05){ vec3 p=uDownEye-rd*uDownEye.y/rd.y; vec4 w=uPlate*vec4(p,1.); vec2 uv=w.xy/w.w*.5+.5; // the squares you are about to fall toward (the shot fall-land), through the air of the fall's first frame
            down=mix(down,texture2D(tLand,uv).rgb*DEEPLAND,DEEPSEE*squares(p.xz)); }
          col=(cl.rgb+cl.a*down)*DEEPDIM; }
      } }
    else { t=tG; col=roadLight(P.xz,P,mat3(1.),rd,tG,false); col+=crackLight(q); }
  } else if(zS<9e4&&uCrack>0.) col+=vec3(0.);
  // ---- the air: rain haze, and the lamps in it
  if(!under){ float L=min(t,160.), sg=.0105, tr=exp(-t*sg); vec3 air=mix(vec3(.018,.031,.044),vec3(.004,.010,.018),smoothstep(0.,.5,rd.y)); air*=sky?0.:1.;
    col=col*(sky?1.:tr)+air*(1.-tr);
    vec3 fog=vec3(0.); int n=min(uLN,16);
    for(int k=0;k<2;k++){ vec4 z=rnd(2.+float(k)); int i=int(z.x*float(n)); vec3 o=uLP[i].xyz; float b=dot(o-uEye,rd), D=max(length(uEye+rd*b-o),.06); // more samples where the lamp is near the ray
      float ta=atan(-b/D), tb=atan((L-b)/D), th=mix(ta,tb,z.y), s=b+D*tan(th); float pdf=D/((tb-ta)*(D*D+(s-b)*(s-b))); vec3 x=uEye+rd*s; if(x.y<.01) continue; vec3 l; float d; vec3 e=lamp(i,x,l,d);
      float mu=dot(-l,-rd); float ph=.10+1.2*pow(max(mu,0.),8.)+9.*pow(max(mu,0.),60.); float w=max(e.r,e.g)*ph/pdf; if(w<1e-4) continue; float c=clearTo(x,l,d-.12);
      fog+=min(e*ph*c*exp(-s*sg)/pdf,vec3(40.)); }
    col+=fog*float(n)*.5*.0015;
    // light standing up out of the cracks
    if(uCrack>0.&&rd.y<0.){ float a=(.75-uEye.y)/rd.y; a=max(a,0.); float b=min(t,tG); if(b>a) for(int k=0;k<3;k++){ float s=mix(a,b,(float(k)+jr.w)/3.); vec3 x=uEye+rd*s; vec2 p=x.xz-uPud.xz; float d=crackAt(p/(1.+x.y*.10)); col+=vec3(1.,.78,.46)*uCrack*exp(-d/(.012+x.y*.05))*exp(-x.y*3.2)*(b-a)/3.*1.5; } }
  }
  if(!under) col+=texture2D(tWet,vUv).rgb*(uNearWet);
  gl_FragColor=vec4(col,1.);
}`;
