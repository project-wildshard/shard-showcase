// Coordinates use the original supported streets. This camera rail is an
// art comparison, not an automatic player, collision bypass or navmesh.
const nodes={
  moversPark:[[-95,-68],[-95,0],[-95,33],[-95,74]],
  stableRange:[[-36,-54],[-36,0],[-36,32],[-36,63]],
  civic:[[-122,0],[-95,0],[-36,0],[-16,0]],
  cloth:[[-95,34],[-99,34],[-125,34]],
};
export const townWalkStops=[
 {key:'town-movers',eye:[-95,1.77,-53.5],aim:[-95,2.41,-37.5],f:61},
 {key:'town-stable',eye:[-36,1.77,-57],aim:[-35.4,2.79,-39],f:62},
 {key:'main-street-north',eye:[-86,1.77,3.6],aim:[-82,2.22,-11],f:64},
 {key:'main-street-south',eye:[-77,1.77,-3.65],aim:[-81,2.23,11],f:63},
 {key:'main-street-weigh-house',eye:[-116,1.77,-1.96],aim:[-109,2.30,10],f:61},
 {key:'main-street-rook-approach',eye:[-94,1.77,-2.6],aim:[-69,2.35,-6.0],f:65},
 {key:'main-street-west-return',eye:[-65,1.77,2.6],aim:[-92,2.2,7],f:66},
 {key:'town-civic-west',eye:[-107,1.77,.42],aim:[-75,2.42,0],f:61},
 {key:'civic-twin-wide',eye:[-48,1.77,5.4],aim:[-13,3.1,1.2],f:64},
 {key:'civic-north-tower',eye:[-25,1.77,-3.03],aim:[-13.31,3.75,-11.6],f:65},
 {key:'civic-south-tower',eye:[-25,1.77,3.63],aim:[-13.1,3.72,11.55],f:65},
 {key:'civic-gate-return',eye:[-4,1.77,.25],aim:[-23,3.61,.44],f:66},
 {key:'town-civic-east',eye:[-57.5,1.77,-.1],aim:[-31,2.47,.1],f:61},
 {key:'town-range',eye:[-36.25,1.77,32.7],aim:[-36.23,2.58,49.25],f:61},
 {key:'town-park',eye:[-95.12,1.77,46.55],aim:[-95.05,4.13,60],f:61},
 {key:'town-cloth',eye:[-99.6,1.77,34.2],aim:[-111.87,2.53,34.32],f:63},
];
const measure=points=>{
 const legs=[];
 let m=0;
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
  legs.push({a,b,len,starts:m});m+=len;
 }
 return {legs,m};
};
const shapes=Object.fromEntries(Object.entries(nodes).map(([k,v])=>[k,measure(v)]));
function at(shape,meters){
 const {legs,m}=shape,idx=Math.max(0,legs.findLastIndex(q=>meters>=q.starts)),g=legs[idx];
 const s=Math.max(0,Math.min(1,(meters-g.starts)/g.len));
 const dx=(g.b[0]-g.a[0])/g.len,dz=(g.b[1]-g.a[1])/g.len;
 return {x:g.a[0]+dx*s*g.len,z:g.a[1]+dz*s*g.len,dx,dz};
}
export function checkTownWalk(floorY){
 const routes=[];
 for(const [key,shape] of Object.entries(shapes)){
  const probeCount=Math.ceil(shape.m/.62),widthOffsets=key==='cloth'?[-.53,0,.53]:[-.71,0,.71];
  let min=Infinity,max=-Infinity,missing=0;const dry=[];
  for(let i=0;i<=probeCount;i++){
   const {x,z,dx,dz}=at(shape,shape.m*i/probeCount);
   for(const w of widthOffsets){
    const h=floorY(x-dz*w,z+dx*w);
    if(h===null||h<-.082||h>.27){missing++;dry.push([x-dz*w,h,z+dx*w]);continue;}
    min=Math.min(min,h);max=Math.max(max,h);
   }
  }
  if(missing)throw Error('Original floor lost in '+key+': '+JSON.stringify(dry.slice(0,8)));
  routes.push({key,length:shape.m,samples:(probeCount+1)*3,supportRange:[min,max],missing});
 }
 return {routes,totalSamples:routes.reduce((n,x)=>n+x.samples,0),missing:0,navigationCertified:false};
}
export function townWalkSeat(key,u,floorY){
 const shape=shapes[key];if(!shape)throw Error('Unknown town route '+key);
 if(!Number.isFinite(u))throw Error('A town route needs a finite elapsed fraction');
 const m=shape.m*Math.max(0,Math.min(1,u)),a=at(shape,m),look=at(shape,Math.min(shape.m,m+9));
 const y=floorY(a.x,a.z);
 if(y===null||y<-.082||y>.27)throw Error('Town rail missing source footing');
 const end=look.x===a.x&&look.z===a.z;
 return {eye:[a.x,y+1.7,a.z],aim:[end?a.x+9*a.dx:look.x,2.53,end?a.z+9*a.dz:look.z],ground:y};
}

export function mountTownWalkReview({reviewAt,walkTown,joined}){
 const ui=document.createElement('aside');
 ui.setAttribute('aria-label','Town art review');
 ui.style.cssText='position:fixed;left:12px;bottom:12px;max-width:calc(100vw - 24px);width:360px;box-sizing:border-box;padding:12px 14px;border:1px solid #c3c7af80;border-radius:8px;background:#232720eb;color:#f3efe2;font:14px system-ui;z-index:5;display:grid;gap:8px;';
 const row=(text,child)=>{
  const label=document.createElement('label');label.style.cssText='display:grid;grid-template-columns:82px minmax(0,1fr);gap:6px;align-items:center';
  const name=document.createElement('span');name.textContent=text;
  label.append(name,child);return label;
 };
 const element=(name,values)=>{
  const select=document.createElement('select');select.ariaLabel=name;select.style.cssText='box-sizing:border-box;width:100%;min-height:30px';
  for(const [value,text] of values){const o=document.createElement('option');o.value=value;o.textContent=text;select.append(o);}
  return select;
 };
 const nav=element('Fixed camera',[
  ['town-movers','Movers Gate'],['town-stable','Stable Gate'],['town-civic-west','West Main Street'],['town-civic-east','Civic square'],
  ['town-range','Range Gate'],['town-park','Park Gate'],['town-cloth','Clothworkers’ Court']
 ]);
 const rail=element('Camera rail',[['moversPark','Movers to Park'],['stableRange','Stable to Range'],['civic','Main Street'],['cloth','Clothworkers’ Court']]);
 const slider=document.createElement('input');slider.type='range';slider.min='0';slider.max='1000';slider.value='0';slider.ariaLabel='Rail progress';
 const key=new URLSearchParams(location.search).get('review-view');
 const fit=x=>/^([a-zA-Z-]+):([0-9]{1,4})$/.exec(x??'');
 const replace=value=>{
  const u=new URL(location.href);u.searchParams.set('review-view',value);
  history.replaceState(null,'',u);link.href=switchUrl(value);
 };
 const switchUrl=value=>{
  const u=new URL(location.href);u.searchParams.set('batch',joined?'west-perimeter-setts':'west-envelopes');
  u.searchParams.set('block-study',joined?'current':'town-walk');
  u.searchParams.set('town-walk-views','');u.searchParams.set('ward-morning','');
  u.searchParams.set('review-view',value);return u.href;
 };
 const link=document.createElement('a');link.textContent=joined?'Same camera · previous art':'Same camera · rebuilt town';link.style.color='#d8ddaa';
 const mode=document.createElement('div');mode.textContent='Camera review only · not player controls';mode.style.cssText='font-size:12px;color:#d0d4c3';
 const camera=()=>{
  const text=nav.value;
  reviewAt(text);replace(text);
 };
 const scrub=()=>{
  const q=Math.max(0,Math.min(1000,Number(slider.value)));
  walkTown(rail.value,q/1000);replace(rail.value+':'+q);
 };
 let raf=0;
 slider.addEventListener('input',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;scrub();});});
 nav.addEventListener('change',camera);
 rail.addEventListener('change',()=>{slider.value='0';scrub();});
 ui.append(row('View',nav),row('Rail',rail),row('Distance',slider),link,mode);
 document.body.append(ui);
 const saved=fit(key);
 if(saved&&shapes[saved[1]]&&Number(saved[2])<=1000){rail.value=saved[1];slider.value=saved[2];scrub();}
 else{if(townWalkStops.some(s=>s.key===key))nav.value=key;camera();}
 return ui;
}
