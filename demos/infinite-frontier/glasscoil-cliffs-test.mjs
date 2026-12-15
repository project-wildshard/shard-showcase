import assert from 'node:assert/strict';
import {glassCoilCliffSurvey,buildGlassCoilOrganCliffs} from './glasscoil-organ-cliffs.mjs';
const sites=glassCoilCliffSurvey(),form=buildGlassCoilOrganCliffs();
assert(sites.length>400&&sites.every(a=>a.height>4&&a.h>9.3&&(Math.abs(a.U+550)>=51||a.V<=67)));
assert(form.receipt.groups<=12&&form.receipt.columns===sites.length);
console.log(JSON.stringify({...form.receipt,peakColumn:Math.max(...sites.map(x=>x.height)),lakeApproachClear:true}));
form.dispose();
