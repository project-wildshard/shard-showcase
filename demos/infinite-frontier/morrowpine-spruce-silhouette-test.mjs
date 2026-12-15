import assert from 'node:assert/strict';
import {makeMorrowSpruceSilhouettes,MORROW_TREE_VARIANTS} from './morrowpine-spruce-silhouette.mjs';
const a=makeMorrowSpruceSilhouettes(),b=makeMorrowSpruceSilhouettes();
assert.deepEqual(a,b);
assert.equal(a.width,a.side*MORROW_TREE_VARIANTS);
const windows=[];
for(let v=0;v<MORROW_TREE_VARIANTS;v++){
 const alpha=(x,y)=>a.pixels[4*(y*a.width+v*a.side+x)+3];
 let covered=0,spanned=0,rows=0;
 for(let y=Math.ceil(a.height*.25);y<a.height*.78;y++){
  let ai=0,lo=Infinity,hi=-1;
  for(let x=0;x<a.side;x++)if(alpha(x,y)>106){lo=Math.min(lo,x);hi=Math.max(hi,x);ai++;}
  covered+=ai;spanned+=hi-lo+1;rows++;
  assert(alpha(0,y)===0&&alpha(a.side-1,y)===0);
 }
 const span=spanned/(a.side*rows),fill=covered/spanned;
 assert(span>.30&&span<.63&&fill>.81);
 windows.push({span,fill});
}
assert(new Set(windows.map(x=>x.span)).size===3);
console.log(JSON.stringify({texture:[a.width,a.height],uniqueSilhouettes:windows.length,windows}));
