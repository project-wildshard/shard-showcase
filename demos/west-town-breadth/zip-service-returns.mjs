import * as T from 'three';

const C=s=>new T.Color(s);
const hash=x=>{const v=Math.sin(x*79.221+.61)*43758.545;return v-Math.floor(v);};
const tile=(a,b,y,h,k)=>[[a+k,y+.011],[b-k,y+.019],[b,y+.057],[b-.013,h-.064],[b-k,h-.016],[a+k,h-.025],[a,h-.060],[a+.006,y+.063]];

export function buildZipServiceReturn({d,w,t,edge,low,prism,cornerNiche=null}){
 const rear=edge==='north';
 if(!rear&&edge!=='east')throw Error('Only the two Zip service faces are supported');
 if(Math.abs(w-(rear?17.99:18.94))>.02||low.length!==2)throw Error('Zip service envelope drifted');
 const salt=rear?187:201;
 const stone=C(rear?'#93846d':'#9d9584'),lime=C(rear?'#ae9c80':'#aaa38e'),timber=C('#5d4c3b'),heart=C('#78634c');
 const foot=-w*.5+.017,end=w*.5-.016,cap=rear?3.57:3.68;
 const openings=low.map(({x,foot,width,height,door})=>({a:x-width*.5,b:x+width*.5,y:foot,h:foot+height,door}));
 const spans=(a,b,y,h,pad=.11,includeCorner=true)=>{
  let s=[[a,b]];
  const limits=includeCorner&&cornerNiche&&h>cornerNiche.y-.10&&y<cornerNiche.h+.13?[...openings,cornerNiche]:openings;
  for(const q of limits){
   if(y>=q.h+.099||h<=q.y-.08)continue;
   s=s.flatMap(([u,v])=>v<=q.a-pad||u>=q.b+pad?[[u,v]]:[[u,Math.min(v,q.a-pad)],[Math.max(u,q.b+pad),v]].filter(([l,r])=>r-l>.095));
  }
  return s;
 };
 const poly=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.023);
 const box=(m,a,y,z,ww,h,k,c)=>d.box(m,ww,h,k,a,y,z,c,t);
 let courses=0,boards=0,piers=0,braceCount=0;
 const ySteps=rear?[.011,.267,.526,.791,1.031,1.247]:[.011,.243,.461,.704,.922,1.16,1.41,1.68,1.91,2.13,2.35,2.62,2.88,3.16,3.40,3.58];
 for(let j=0;j<ySteps.length-1;j++){
  const y=ySteps[j],h=ySteps[j+1];
  for(let x=foot,i=0;x<end-.088;i++){
   const k=salt+j*977+i*113;
   const b=Math.min(end,x+.42+.53*hash(k)+(i===0&&j%2===0?.19:0));
   for(const [a,u] of spans(x,b,y,h)){
    const tone=stone.clone().lerp(lime,.15+.47*hash(k+31)).multiplyScalar(.90+.22*hash(k+41));
    poly('limestone',tile(a,u,y,h,.025+.020*hash(k+43)),-.033,.054+.045*hash(k+17),tone);courses++;
   }
   x=b+.010;
  }
 }
 if(rear){
  const cuts=[1.25,cap-.212,...openings.flatMap(q=>[q.y-.08,q.h+.099]).filter(y=>y>1.25&&y<cap-.212)].sort((a,b)=>a-b);
  for(let x=foot,i=0;x<end-.081;i++){
   const b=Math.min(end,x+.15+.106*hash(salt+i*191));
   for(let j=0;j<cuts.length-1;j++){
    const y=cuts[j],h=cuts[j+1];
    if(h-y<.06||!spans(x,b,y+.006,h-.006).some(([a,u])=>a<=x+1e-4&&u>=b-1e-4))continue;
    const color=timber.clone().lerp(heart,.29+.53*hash(salt+i*191+37)).multiplyScalar(.84+.21*hash(i*773));
    poly('oak',[[x+.006,y+.014],[b-.008,y+.009],[b-.013,h-.009],[x+.009,h-.013]],-.029,.028+.022*hash(i*991),color);boards++;
   }
   x=b+.008;
  }
  for(const [a,b] of spans(foot,end,1.17,1.34,.14))box('oak',(a+b)*.5,1.24,.068,b-a,.134,.162,timber);
  for(const [x,tip] of [[-8.25,-5.69],[.09,2.91],[8.21,6.18]]){
   const a=Math.min(x,tip)-.14,b=Math.max(x,tip)+.14;
   if(!spans(a,b,1.55,3.23,.19).some(([l,r])=>l<=a+1e-4&&r>=b-1e-4))continue;
   d.bar('oak',[x,1.72,.076],[tip,3.17,.076],.124,.13,timber,t);braceCount++;
  }
 }
 for(const x of rear?[-8.35,-5.15,-.23,7.87]:[-8.81,-2.18,1.13,7.92]){
  if(!spans(x-.22,x+.22,.03,cap,.155,false).some(([l,r])=>l<=x-.22+1e-4&&r>=x+.22-1e-4))continue;
  if(rear){
   box('oak',x,2.34,.065,.224,2.15,.205,timber);
   poly('limestone',[[x-.22,.015],[x+.22,.015],[x+.146,1.33],[x-.145,1.33]],-.041,.143,stone);
  }else{
   poly('limestone',[[x-.22,.014],[x+.22,.014],[x+.136,3.56],[x-.135,3.56]],-.046,.138,stone);
   for(let j=0;j<9;j++){const hw=.19-j*.008,y=.05+j*.37;
    poly('limestone',tile(x-hw,x+hw,y,y+.331,.019),.088,.173+.028*hash(j*71+x*43),lime.clone().lerp(stone,.51).multiplyScalar(.92+.17*hash(j*37+x*5)));
   }
  }
  piers++;
 }
 box(rear?'oak':'limestone',0,cap-.052,.098,w-.031,.145,.231,rear?timber:stone);
 poly(rear?'oak':'limestone',[[foot,cap+.086],[end,cap+.091],[end-.028,cap+.151],[foot+.032,cap+.156]],-.052,.169,rear?heart:lime);
 return {edge,courses,boards,piers,braceCount,capY:cap,maximumProjection:.214,originalOpenings:openings,...(cornerNiche?{cornerNiche}:{})};
}
