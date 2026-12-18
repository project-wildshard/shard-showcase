// Sera's alternate anatomical brief. Units: meters except the dimensionless
// leg multiplier. Art direction: poised dancer rather than capped deltoids.
export const seraAthlete = Object.freeze({
 height:1.78,shoulder:.186,chest:.185,hip:.188,waist:.121,arm:.050,leg:.095,
 depth:1.032,legReach:1.084,feminine:true,bodyStudy:'sera-dancer'
});
// Athletic long line with narrower shoulder armor contact, natural
// diagonal rib return, and a brighter continuous knee-to-boot silhouette.
export const seraLongRider=Object.freeze({...seraAthlete,label:'Sera · long rider',height:1.821,shoulder:.178,chest:.176,hip:.193,waist:.123,arm:.046,leg:.091,depth:1.021,legReach:1.123,longRider:true});
const gauss=(x,c,w)=>Math.exp(-(((x-c)/w)**2)); 
const ramp=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export function dancerTorso(x,h,z,covered,longRider=false){
 const side=Math.sign(x),a=Math.abs(x),front=ramp(z,.024,.084),back=1-ramp(z,-.071,-.022);
 // Ride the iliac crest up into a long waist; the rib return is shallower
 // than the pelvic flare and the abdominal planes remain relatively straight.
 const anchor=ramp(h,.027,.073)*(1-ramp(h,.277,.322)),sidewall=ramp(a,.042,.139);
 const contour=.0064*gauss(h,.060,.029)-.0117*gauss(h,.112,.047)+.0073*gauss(h,.183,.055);
 const rib=.0051*gauss(a,.086,.062)*gauss(h,.205,.048);
 const abdominal=.0040*gauss(a,.031,.045)*gauss(h,.109,.069);
 const lumbar=.0070*gauss(a,.054,.039)*gauss(h,.102,.059);
 const chest=.0101*gauss(a,.087,.052)*gauss(h,.211,.043);
 const amount=anchor*(covered?.64:1);
 // Lower the outer deltoid contour without changing the joint or moving the
 // neck edge. The anterior clavicle subtly catches up to the newer slope.
 const shoulderAnchor=ramp(h,.252,.286)*(1-ramp(h,.352,.375));
 const shoulder=shoulderAnchor*ramp(a,.097,.171)*(1-ramp(a,.172,.216))*gauss(h,.324,.042)*ramp(h,.273,.308);
 const clavicle=shoulderAnchor*ramp(a,.050,.108)*(1-ramp(a,.109,.172))*gauss(h,.347,.034)*front;
 const nearArm=shoulderAnchor*ramp(a,.119,.162)*(1-ramp(a,.17,.206))*gauss(h,.312,.039);
 const riderWaist=longRider?.0047*gauss(h,.122,.070)*sidewall*anchor:0;
 const ridge=gauss(a,.171,.047)*gauss(h,.346,.027)*shoulderAnchor*ramp(a,.091,.169);
 const riderShoulder=longRider?.0058*shoulder+.0023*nearArm+.0111*ridge:0;
 const ribEase=longRider?front*amount*(.003*gauss(h,.161,.062)-.0022*chest/.0101):0;
 return [side*riderWaist+amount*side*sidewall*contour-.0035*side*nearArm,amount*(front*(rib+abdominal+chest)-back*lumbar)-.0031*shoulder*front+ribEase,-.018*shoulder+.0017*clavicle-riderShoulder];
}
export function dancerPelvis(p,source,L){
 const h=.489+source.y,x=source.x,a=Math.abs(x),side=Math.sign(x),z=source.z;
 const fixed=ramp(h,-.170,-.138)*(1-ramp(h,-.048,-.009));
 const gluteal=gauss(h,-.100,.060)*gauss(a,.087,.046)*(1-ramp(z,-.093,-.031));
 const compass=gauss(h,-.052,.073)*gauss(a,.142,.044),branch=gauss(h,-.131,.043)*ramp(a,.059,.119);
 p.x+=side*L*fixed*(.0115*compass-.0025*branch);p.z-=.0134*L*fixed*gluteal;
 return p;
}
export function dancerThigh(p,side,L){
 const progress=-p.y/(.393*L),anchor=ramp(progress,.015,.108)*(1-ramp(progress,.77,.97));
 const lateral=p.x*side,front=ramp(p.z,.002,.061),rear=1-ramp(p.z,-.057,-.012),outer=ramp(lateral,.006,.066);
 // Gluteal fold yields into the hamstring; retain both endpoints for
 // shared equipment and keep the knee tangent away from the joint seam.
 p.x+=side*anchor*(.0079*outer*gauss(progress,.29,.24)-.0084*outer*gauss(progress,.69,.23)-.0038*(1-outer)*gauss(progress,.68,.17));
 p.z+=anchor*(front*(.0059*gauss(progress,.25,.29)+.0035*gauss(progress,.63,.19))-rear*.0063*gauss(progress,.35,.26));
 return p;
}
export function dancerCalf(p,side,L){
 const d=-p.y/L,near=ramp(d,.032,.098)*(1-ramp(d,.337,.386));
 const med=1-ramp(p.x*side,-.028,.031),back=1-ramp(p.z,-.052,-.007),front=ramp(p.z,.004,.045);
 const fullness=.0039*((1-med)*gauss(d,.124,.054)+med*gauss(d,.149,.065));
 const taper=.056*gauss(d,.156,.076)+.13*gauss(d,.280,.071)+.08*gauss(d,.331,.043);
 p.z+=L*near*(front*.0023*gauss(d,.185,.073)-back*fullness+back*.0062*gauss(d,.284,.057));
 p.x*=1-near*taper;
 return p;
}
export function dancerLegRings(thigh,shin,L){
 // Match the lower half of the trouser to the new sole-to-calf read.
 // Endpoints remain compatible with the fitted knee and standard boots.
 const [k,t0,t1,h]=thigh,[ankle,s0,s1,knee]=shin;
 return [[k,[-.330*L,t0[1]*.94,.063,.010,0],[-.241*L,t0[1]*1.076,.075,.011,0],
  [-.132*L,t1[1]*.980,.089,.006,0],[-.050*L,h[1]*.99,.094,-.006,0],h],
  [ankle,[-.332*L,s0[1]*.912,.044,.001,0],[-.274*L,s0[1]*.940,.048,-.003,0],
   [-.211*L,s1[1]*.845,.061,-.006,0],[-.146*L,s1[1]*.962,.067,-.005,0],[-.093*L,s1[1]*.908,.066,-.006,0],knee]];
}

export function riderLegRings(thigh,shin,L){
 const shaped=dancerLegRings(thigh,shin,L);
 return shaped.map((rows,k)=>rows.map(([y,x,z,c,q],i)=>{
  if(i===0||i===rows.length-1)return [y,x,z,c,q];
  const u=i/(rows.length-1),t=Math.sin(Math.PI*u),w=k?.053:.037,d=k?.028:.043;
  return [y,x*(1-t*w),z*(1-t*d),c+(k?-.0024:-.0046)*t,q+(k?-.0012:.0028)*t];
 }));
}
// The foundation layer follows the skinned surface, rather than hanging a
// rigid elliptical tube around a soft torso. The two facing panels and ribbed
// underband remain continuous in a stride; atlas coordinates are bind pose.
export function fitDancerBase(material) {
 const previous=material.onBeforeCompile;
 material.customProgramCacheKey=()=>'sera-dancer-panel-jersey-v1';
 material.onBeforeCompile=function(shader){
  previous.call(this,shader);
  shader.vertexShader='attribute vec3 dancerBind; varying vec3 dancerSurface;\n'+
    shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndancerSurface=dancerBind;');
  shader.fragmentShader='varying vec3 dancerSurface;\n'+shader.fragmentShader.replace('#include <metalnessmap_fragment>',`
#include <metalnessmap_fragment>
{
 vec3 q=dancerSurface;float ax=abs(q.x),y=.489+q.y;
 float front=smoothstep(-.025,.052,q.z);
 float collar=mix(.319,.274,front)+.054*smoothstep(.023,.094,ax);
 float armscye=.354-.166*smoothstep(.104,.175,ax);
 float neckline=min(collar,armscye);
 float hem=.124+.011*smoothstep(.061,.166,ax);
 float region=min(min(y-hem,neckline-y),.178-ax);
 float coverage=smoothstep(-.001,.001,region);
 float seam=1.-smoothstep(.00055,.0022,abs(region-.0027));
 float band=(1.-smoothstep(.014,.018,y-hem));
 float sidepanel=smoothstep(.001,.006,ax-(.079+.035*smoothstep(.13,.26,y)));
 float pip=1.-smoothstep(.0005,.0018,abs(ax-(.078+.035*smoothstep(.13,.26,y))));
 float rib=.5+.5*cos((y+q.x*.19)*1850.);
 float antialias=1.-smoothstep(.0004,.0025,length(fwidth(q)));
 vec3 main=mix(vec3(.028,.084,.091),vec3(.018,.042,.048),sidepanel);
 vec3 cloth=main*(.95+.08*antialias*rib)*(1.-.29*band);
 cloth=mix(cloth,vec3(.29,.17,.068),.8*seam+.50*pip*(1.-band));
 diffuseColor.rgb=mix(diffuseColor.rgb,cloth,coverage);
 roughnessFactor=mix(roughnessFactor,.84,coverage);
}`);
 };
}
