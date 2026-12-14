export const PARK_GROUNDS_PRESET='park-grounds';
const query=new URL('./working-watercourt-query.txt',import.meta.url);
const flags=Object.freeze([
 'park-conservatory','park-conservatory-working-floor','park-propagation-yards','park-rain-glass',
 'park-orchard-procession','hover-yard-surface','hover-yard-east-worklanes','hover-yard-spectator-courts',
 'range-coppice-skyline','range-lantern-soffit','range-windbreak-elms','basin-wide-weather-sky','park-orchard-play'
]);
const incompatible=new Set(['watercourt-play','arrival-play','review-controls','stable-play']);
async function read(){const p=await fetch(query);if(!p.ok)throw Error('The native Park review parameters could not load');return p.text();}
export async function resolveParkGroundsPreset(search,readBase=read){
 const opt=new URLSearchParams(search);
 if(opt.get('preset')!==PARK_GROUNDS_PRESET)return opt;
 const base=new URLSearchParams((await readBase()).trim());
 if(base.get('batch')!=='west-envelopes'||base.get('block-study')!=='town-walk'||!base.has('park-meadow-verges')||!base.has('range-chalk-coppice'))
  throw Error('The validated native all-gates landscape is required');
 for(const name of ['batch','block-study'])if(opt.has(name)&&opt.get(name)!==base.get(name))
  throw Error('Cannot change native Park geometry within the route preview');
 for(const name of incompatible)opt.delete(name);
 for(const [a,b] of base)if(!incompatible.has(a)&&!opt.has(a))opt.set(a,b);
 for(const name of flags)if(!opt.has(name))opt.set(name,'');
 return opt;
}
