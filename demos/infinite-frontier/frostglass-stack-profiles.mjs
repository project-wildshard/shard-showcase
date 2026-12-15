// Stack shape is geometry, not a cone plus a painted stripe. The profiles
// distinguish flat storm-cut mesas, skewed blades and split double crowns.
const clip=x=>Math.max(0,Math.min(1,x)),smooth=(a,b,x)=>{const t=clip((x-a)/(b-a));return t*t*(3-2*t);};
const forms=[
 {lip:.82,wall:1.04,plate:39,tilt:-.15,scarp:.3,notch:-.22,crown:8,cut:11,edge:5},
 {lip:.53,wall:.88,plate:29,tilt:.22,scarp:1.4,notch:.19,crown:20,cut:15,edge:4},
 {lip:.69,wall:.94,plate:33,tilt:-.11,scarp:2.1,notch:.01,crown:26,cut:36,edge:7},
 {lip:.75,wall:1.03,plate:40,tilt:.15,scarp:1.8,notch:-.13,crown:19,cut:30,edge:6},
 {lip:.62,wall:.94,plate:31,tilt:.23,scarp:2.9,notch:.29,crown:29,cut:19,edge:5},
 null,
 {lip:.66,wall:.89,plate:31,tilt:-.27,scarp:.96,notch:-.24,crown:25,cut:26,edge:4},
 {lip:.81,wall:1.07,plate:44,tilt:.13,scarp:1.7,notch:.07,crown:4,cut:21,edge:7},
 {lip:.64,wall:.92,plate:35,tilt:.18,scarp:2.8,notch:-.09,crown:14,cut:19,edge:6}
];
export function frostStackRelief(i,u,v,height,N){
 const f=forms[i];if(!f)return null;
 if(Math.abs(u)>1.40||Math.abs(v)>1.40)return 0;
 const p=u+f.tilt*v,q=v+.09*Math.sin(u*4.7+f.scarp),theta=Math.atan2(q,p);
 const d10=1+.115*Math.cos(f.edge*theta+f.scarp)+.070*Math.sin(3*theta+.75*f.scarp);
 const r=(Math.abs(p)**2.7+Math.abs(q)**2.7)**(1/2.7)/d10;
 if(r>1.24)return 0;
 const strata=N(14.8*p+41+f.scarp,9.9*q+23),hatch=1-Math.abs(2*N(18*p+17.2,5.9*q+10.7*f.scarp)-1);
 const ledge=1-smooth(.91,1.20,r+.042*Math.cos(theta*4.2));
 const foot=f.plate*ledge;
 const shelf=(1-smooth(f.wall-.205,f.wall+.13,r))*12;
 // Broad vertical fractures displace the actual rock face. Bias these to
 // its shoulders so changes read in profile, rather than texturing a cone.
 const crownWarp=N(p*5.1+71.8,q*1.75+f.scarp*5.7);
 const gully=1-Math.abs(2*N(p*5.7-27.2+.65*q,q*1.71+39.3+f.scarp)-1);
 const channel=smooth(.54,.87,gully)*(.32+.68*smooth(.26,.76,crownWarp));
 const split=(channel-.34)*(.066+.039*Math.abs(f.tilt));
 const brow=(1-smooth(f.lip-.054,f.wall,r+.049*Math.sin(theta*11.)+split));
 const face=height*.85*brow;
 const rim=(1-smooth(.22,f.lip-.03,r))*f.crown;
 const shear=(1-smooth(.050,.154,Math.abs(p-f.notch-.12*Math.sin(q*4.4+f.scarp))))*smooth(-.75,.09,q);
 const fracture=(hatch**4)*10+(strata-.52)*8;
 const cleft=channel*10.2*smooth(.39,.79,r)*(1-smooth(.81,1.08,r));
 return Math.max(0,foot+shelf+face+rim-brow*(shear*f.cut+fracture)-cleft+brow*p*(f.tilt*64));
}
