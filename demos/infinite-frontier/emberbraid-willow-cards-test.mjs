import assert from 'node:assert/strict';
import {makeWillowSprayRGBA} from './emberbraid-willow-cards.mjs';
import {buildEmberBraidBankLife} from './emberbraid-banklife.mjs';
const {width,height,pixels}=makeWillowSprayRGBA(),a=pixels.filter((_,i)=>i%4===3);
const coverage=a.filter(x=>x>76).length/a.length,clear=a.filter(x=>x===0).length/a.length;
assert(width===96&&height===160&&coverage>.16&&coverage<.27&&clear>.70);
const m=buildEmberBraidBankLife();assert(m.receipt.draws===3&&m.receipt.individualLeafMask&&m.receipt.willows>=60);
console.log(JSON.stringify({width,height,coverage,clear,draws:m.receipt.draws,sprays:m.receipt.leafSheets}));m.dispose();
