import {CATALOG,SLOTS,equip} from './catalog.mjs';
import {BODIES,FACES,HAIR,SKIN,FACIAL_HAIR,EYE_TONES} from './appearance.mjs';
export const LOADOUT_VERSION=1;
export const DEFAULT_LOADOUT={body:'Orin',face:'Oval',hair:'Crop',facialHair:FACIAL_HAIR[0],eyes:'Natural',tone:3,hue:0,kit:{}};
const byId=new Map(CATALOG.filter(i=>i.status==='prototype').map(i=>[i.id,i]));
const shapes={body:Object.keys(BODIES),face:Object.keys(FACES),hair:HAIR,facialHair:FACIAL_HAIR,eyes:Object.keys(EYE_TONES)};
export function normalizeLoadout(raw){
 const next={...DEFAULT_LOADOUT,kit:{}};
 if(!raw||typeof raw!=='object')return next;
 for(const [k,valid] of Object.entries(shapes))if(valid.includes(raw[k]))next[k]=raw[k];
 for(const [k,max] of [['tone',SKIN.length-1],['hue',4]])if(Number.isInteger(raw[k])&&raw[k]>=0&&raw[k]<=max)next[k]=raw[k];
 for(const slot of SLOTS){const i=byId.get(raw.kit?.[slot]);if(i?.slot===slot)next.kit=equip(next.kit,i);}
 return next;
}
export function encodeLoadout(value){return JSON.stringify({version:LOADOUT_VERSION,...normalizeLoadout(value)});}
export function decodeLoadout(text){
 if(typeof text!=='string'||text.length>4500)return null;
 try{const raw=JSON.parse(text);return raw?.version===LOADOUT_VERSION?normalizeLoadout(raw):null;}catch{return null;}
}
