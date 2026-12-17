import test from 'node:test';
import assert from 'node:assert/strict';
import {buildTorsoPattern,wrappedJacket} from './pattern-fit.mjs';

function torso(rx,rz){
 const samples=[],triangles=[],rows=14,n=64;
 for(let j=0;j<rows;j++)for(let k=0;k<n;k++){
  const y=.01+j*.031,t=k/n*Math.PI*2;
  samples.push([rx(y)*Math.sin(t),y,.015+rz(y)*Math.cos(t)]);
 }
 for(let j=0;j<rows-1;j++)for(let k=0;k<n;k++){
  const a=j*n+k,b=j*n+(k+1)%n;triangles.push(a,b,a+n,a+n,b,b+n);
 }
 return buildTorsoPattern(samples,triangles,1,()=>[.22,.18]);
}
test('tailored profile follows independent chest and waist widths',()=>{
 const pattern=torso(y=>.14+.08*y,y=>.09+.05*y);
 const y=.16;
 assert(Math.abs(pattern(Math.PI/2,y)-(.14+.08*y))<.002);
 assert(Math.abs(pattern(0,y)-(.09+.05*y))<.002);
 assert(Math.abs(pattern(.02,y)-pattern(Math.PI*2+.02,y))<1e-12);
});
test('panel eases out instead of flattening or scaling the underlying figure',()=>{
 const thin=torso(()=>.119,()=>.087),broad=torso(()=>.171,()=>.114),section=.51,angle=Math.PI/2;
 const a=wrappedJacket(angle,section,1,thin),b=wrappedJacket(angle,section,1,broad);
 assert(a[0]>.125&&b[0]>.177);
 assert(Math.abs((b[0]-a[0])-(.171-.119))<.002);
 assert.equal(a[1],b[1]);assert(Math.abs(a[2]-b[2])<1e-12);
});

test('woven bridging fills a local recess without making the whole jacket larger',()=>{
 const flat=()=>.135;
 const hollow=(t,h)=>Math.abs(t)<.08&&h>.106&&h<.139?.118:.135;
 const a=wrappedJacket(0,.55,1,flat)[2],b=wrappedJacket(0,.55,1,hollow)[2];
 assert(b<a&&b>a-.016);
 assert.equal(wrappedJacket(1,.55,1,hollow)[0],wrappedJacket(1,.55,1,flat)[0]);
});
