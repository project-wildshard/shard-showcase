import test from 'node:test';import assert from 'node:assert/strict';
import {rearVerticalMorph,shoulderShape} from './shoulder-shape.mjs';
test('shoulder landmarks mirror and leave matched neck and arm pivots untouched',()=>{
 const a=shoulderShape(.178,.307,.064),b=shoulderShape(-.178,.307,.064);
 assert(a[0]>.002&&a[2]>.002);
 assert.equal(a[0],-b[0]);assert.equal(a[1],b[1]);assert.equal(a[2],b[2]);
 for(const point of [[.042,.38,.032],[.25,.205,.025],[.174,.425,.052],[.149,.119,.022]])assert.deepEqual(shoulderShape(...point),[0,0,0]);
 const back=shoulderShape(.127,.287,-.087);assert(back[2]<-.002);
});

test('dorsal morph maintains continuous upper-back row order',()=>{
 const smooth=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t);};
 const rows=[[-.1444,-.0977,.05687],[-.1554,-.1004,.05650],[-.1789,-.1023,.05695],
             [-.1894,-.1015,.05415],[-.1988,-.1001,.05247]];
 const unguarded=rows.map(([y,,dy])=>y+dy*.84*(1-smooth(y,-.205,-.155)));
 assert(unguarded.some((y,i)=>i>0&&y>unguarded[i-1]),'fixture reproduces the prior fold');
 const capped=rows.map(([y,z,dy])=>y+rearVerticalMorph(z,dy*.84*(1-smooth(y,-.205,-.155))));
 assert(capped.every((y,i)=>i===0||y<capped[i-1]-.004));
 assert.equal(rearVerticalMorph(.061,.036),.036);
});
