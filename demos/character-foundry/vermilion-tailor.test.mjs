import test from 'node:test';
import assert from 'node:assert/strict';
import {splitCut,wrapSeam} from './vermilion-tailor.mjs';

test('Vermilion waist seams turn into continuous tapered split panels',()=>{
 let t=-Infinity;
 for(let j=0;j<=100;j++){
  const v=j/100,[a,h]=wrapSeam(.5,v);
  assert(a>t);assert(h>.1&&h<.99);t=a;
  for(const rear of [true,false])for(const side of [-1,1]){
   let prev=-Infinity;
   for(let i=0;i<=100;i++){
    const u=i/100,[arc,fold,hem]=splitCut(u,v,side,rear);
    assert(arc>prev&&arc>=0&&arc<=1);prev=arc;
    assert(Math.abs(fold)<.014&&Math.abs(hem)<.152);
    if(v===0){assert(fold===0);assert(hem===0);}
   }
  }
 }
 assert(splitCut(1,1,-1,true)[0]>splitCut(1,1,-1,false)[0]);
});
