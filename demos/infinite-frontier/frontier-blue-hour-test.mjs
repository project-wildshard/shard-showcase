import assert from 'node:assert/strict';
import {weatherFor} from './frontier-weather.mjs';
for(const name of ['Highfold Peaks','Whitecrown uplands','Skyshard Reach','Rainwood watershed','Ochre Fold']){
 const a=weatherFor(name),b=weatherFor(name,{blueHour:true});
 assert(a.blue===0&&a.aurora===0&&b.blue===1&&b.sky!==a.sky&&b.id===a.id+'-blue');
 const cold=/Highfold|Whitecrown|Skyshard/.test(name);
 assert((b.aurora>.9)===cold);
}
console.log(JSON.stringify({weatherRegimes:5,auroraColdRegimes:3,defaultDayUnchanged:true}));
