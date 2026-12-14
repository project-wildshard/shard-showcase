import {ochreFoldHeight} from './ochre-fold-field.mjs';
import {whitecrownThermalRelief} from './whitecrown-thermal-field.mjs';
import {blackglassHeight} from './blackglass-coast.mjs';
// Regional landform profiles blend into the surrounding seeded heightfield.
// None of the masks reaches the original Wayfarer play-test coordinates.
const limit=(t)=>Math.max(0,Math.min(1,t));
const sm=(a,b,t)=>{const q=limit((t-a)/(b-a));return q*q*(3-2*q);};
const local=(x,z,a,b,r)=>1.-sm(r*.54,r,Math.hypot(x-a,z-b));
export function regionalRelief(x,z,y,noise){
 const red=local(x,z,-1005,17770,4200);
 const ice=local(x,z,-400,-16680,4600);
 const wet=local(x,z,205,2930,2300);
 let next=y;
 if(red>0){
  const curve=-830+690*Math.sin(z*.00118)+220*(noise(41,z*.00086)-.5);
  const dist=Math.abs(x-curve),shelf=sm(180,355,dist),strata=1.-Math.abs(2*noise(x*.0029+8,z*.0028-11)-1.);
  const mesa=17+72*shelf+68*sm(.48,.71,noise(x*.00081-72,z*.00095+27))+5.1*strata;
  const cut=-19*Math.exp(-((dist-111)**2)/22500);
  const tier=(mesa+cut)/12,terrace=(Math.floor(tier)+sm(.35,.78,tier-Math.floor(tier))) * 12+3.7*strata;
  next+=red*(terrace-y)*.83;
 }
 if(ice>0){
  const x0=-522+340*Math.sin(z*.00153),trough=Math.abs(x-x0);
  const sharp=Math.pow(1.-Math.abs(2*noise(x*.00213+29,z*.00223+74)-1.),3.2);
  const relief=(1.-Math.exp(-(trough**2)/91000))*(76+134*sharp)-22;
  next+=ice*(relief+17*(noise(x*.0041,z*.0048)-.5));
 }
 if(wet>0){
  const karst=sm(.56,.83,noise(x*.00195+61,z*.00217-92));
  const wetland=1.-sm(60,255,Math.abs(x-240-145*Math.sin(z*.00167)));
  next+=wet*(130*karst**1.8-28*wetland);
 }
 return whitecrownThermalRelief(x,z,blackglassHeight(x,z,ochreFoldHeight(x,z,next,noise),noise));
}
