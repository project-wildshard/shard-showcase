// Local cartographic labels occupy small rectangles; other landmarks keep
// their pin and full name in the sidebar when the map is crowded.
export const atlasLabelOverlap=(a,b,gap=2)=>a.x<b.x+b.w+gap&&a.x+a.w+gap>b.x&&a.y<b.y+b.h+gap&&a.y+a.h+gap>b.y;
export function placeAtlasLabel(reserved,x,y,textWidth,canvasWidth,canvasHeight){
 if(![x,y,textWidth,canvasWidth,canvasHeight].every(Number.isFinite))return null;
 const w=Math.ceil(textWidth)+3,h=14;
 const options=[
  [x+8,y-13],[x-w-6,y-13],[x+8,y+4],[x-w-6,y+4],
  [x-w*.5,y-23],[x-w*.5,y+12],[x+23,y-29],[x-w-22,y-29],
  [x+21,y+24],[x-w-20,y+24],[x-w*.5,y-42],[x-w*.5,y+35]
 ];
 for(let i=0;i<options.length;i++){
  const [l,t]=options[i],r={x:l,y:t,w,h,anchorX:x,anchorY:y,leader:i>1};
  if(l<3||t<4||l+w>canvasWidth-4||t+h>canvasHeight-4)continue;
  if(reserved.some(a=>atlasLabelOverlap(a,r)))continue;
  reserved.push(r);return r;
 }
 return null;
}

// Largest round interval occupying no more than a quarter of the chart.
export function atlasScaleMetres(span){
 if(!Number.isFinite(span)||span<100)return null;
 const limit=span*.23,power=10**Math.floor(Math.log10(limit));
 return [5,2,1].map(x=>x*power).find(x=>x<=limit)??power;
}
