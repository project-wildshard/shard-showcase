import {needleClimbPoint} from './frostglass-needle-climb-field.mjs';
const clip=x=>Math.max(0,Math.min(1,x));
const s=(a,b,x)=>{const t=clip((x-a)/(b-a));return t*t*(3-2*t);};
export function needleExposure(w,u,z,N){
 if(w< -82||w>77||u> -21||u< -99||z<18||z>125)return z;
 const path=needleClimbPoint(w,u),protectedRoute=path?s(6.7,13.1,path.distance):1;
 const flank=s(18,31,Math.abs(w+.15*u))*(1-s(58,81,Math.abs(w)));
 const grade=s(-25,-44,u)*(1-s(-76,-98,u))*s(21,42,z)*(1-s(102,126,z));
 const strata=(z+.37*w-.185*u+2.6*N(.056*w-29.4,.045*u+18.7))*.291;
 const tuck=Math.cos(6.2831853*strata),shelf=s(.08,.89,tuck);
 const erosion=(1-s(.062,.31,Math.abs(Math.sin(w*.21+u*.15+.55*Math.sin(u*.07)))))*2.1;
 const ledge=3.2*(shelf-.32)-erosion;
 return z+ledge*grade*flank*protectedRoute;
}
