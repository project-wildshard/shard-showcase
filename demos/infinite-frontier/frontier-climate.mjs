import {ochreFoldWeight} from './ochre-fold-field.mjs';
import {outerNames} from './continental-field.mjs';
import {blackglassRegion} from './blackglass-coast.mjs';
import {clip,noise,land,SEED} from './world.mjs';
const ease=(a,b,t)=>{t=clip((t-a)/(b-a));return t*t*(3-2*t);};
export function climate(x,z,p=land(x,z)){
 // Weather changes over kilometres, not at chunk boundaries. Elevation
 // and distance from the same river create distinct plant and soil belts.
 const wind=noise(x*.00017+16,z*.00017-41,SEED+263);
 const basin=noise(x*.00047+74,z*.00047+13,SEED+264);
 const reach=Math.exp(-p.d/330)*.16;
 const wet=clip(.16+.50*wind+.28*basin+reach);
 const heat=clip(.58+.19*Math.sin(z*.00045+.7)+.20*noise(x*.00019-51,z*.00019,SEED+269)-p.y*.0026);
 const high=ease(98,163,p.y)*(.54+.46*(1.-heat));
 const dry=(1.-ease(.32,.64,wet))*(.48+.52*heat)*(1.-high);
 const moss=ease(.49,.78,wet)*(1.-high);
 const grass=Math.max(.05,1.-(high+dry+moss)*.85),total=high+dry+moss+grass;
 const w=[high/total,dry/total,moss/total,grass/total];
 const name=ochreFoldWeight(x,z)>.52?'Ochre Fold':w[0]>.33?'Whitecrown uplands':w[1]>.29?'Ochre waste':w[2]>.30?'Rainwood watershed':'Amber Vale';
 const maritime=blackglassRegion(x,z);
 const outside=p.macro?.weight>.53;
 return {name:p.oasis>.36?'Brasswater Oasis':outside?outerNames[p.macro.kind]:maritime>.51?'Blackglass Coast':name,w,wet,heat,maritime,macro:p.macro,oasis:p.oasis,oasisShore:p.oasisShore};
}
