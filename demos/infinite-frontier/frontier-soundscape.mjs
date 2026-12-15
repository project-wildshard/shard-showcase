// A small procedural sound engine with no downloads, licensing or render
// dependency. Descriptors and gait are deterministic; playing audio is opt-in.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function soundscapeProfile({altitude=0,speed=0,nearWater=0,shelter=0,mode='walking',yaw=0}){
 const pace=clamp(speed,0,145),water=clamp(nearWater,0,1),cover=clamp(shelter,0,1);
 const air=clamp((altitude-160)/575,0,1),flight=mode==='sail';
 return {
  wind:clamp((.043+.050*air+.0017*pace+(flight?.07:0))*(1-cover*.70)*(mode==='swim'?.35:1),0,.28),
  windCut:mode==='swim'?285:410+485*air+12*pace,
  surf:.079*water+(mode==='swim'?.075+pace*.007:mode==='skiff'?.038+pace*.005:0),
  surfCut:mode==='swim'?585:1020+pace*8,
  pan:Math.sin(yaw+.75)*.32,
  stride:mode==='swim'?1.11:pace>5?.91:.67,
  strike:mode==='swim'?'water':water>.7?'shore':cover>.56?'leaf':'stone',
 };
}
export function advanceSoundGait(b,travel,{stride,grounded,mode}){
 if(mode!=='walking'&&mode!=='swim'||!grounded&&mode==='walking'||!Number.isFinite(travel)||travel<0||travel>3.1)
  return {carry:0,kicks:0};
 const sum=b+travel;
 return {carry:sum%stride,kicks:Math.min(2,Math.floor(sum/stride))};
}
export function makeFrontierSoundscape({Audio=globalThis.AudioContext??globalThis.webkitAudioContext}={}){
 let ctx,nodes,enabled=false,hidden=false,carry=0,beats=0,steps=0,strokes=0,tilt=0,profile=null;
 const loop=(c,buffer,filter,level,pan)=>{
  const player=c.createBufferSource(),tone=c.createBiquadFilter(),g=c.createGain(),side=c.createStereoPanner();
  player.buffer=buffer;player.loop=true;tone.type=filter;tone.Q.value=.63;
  g.gain.value=level;side.pan.value=pan;player.connect(tone).connect(g).connect(side);
  player.start();return {player,tone,g,side};
 };
 function init(){
  ctx=new Audio();const master=ctx.createGain();master.gain.value=0;
  const buffer=ctx.createBuffer(2,ctx.sampleRate*4,ctx.sampleRate);
  // Pink-ish noise from two correlated walk filters; the short wrap is
  // cross-faded so listening at an idle stop has no repeating click.
  for(let k=0;k<2;k++){
   const d=buffer.getChannelData(k);let n=1941764+k*5873,a=0,b=0;
   for(let i=0;i<d.length;i++){
    n=(Math.imul(n,1664525)+1013904223)>>>0;const z=n/2147483648-1;
    a=.978*a+.075*z;b=.73*b+.27*z;d[i]=.49*a+.35*b+.15*z;
   }
   for(let i=0;i<512;i++){const at=d.length-512+i,t=i/511;d[at]=d[at]*(1-t)+d[0]*t;}
  }
  const w=loop(ctx,buffer,'lowpass',0,-.15),s=loop(ctx,buffer,'bandpass',0,.16);
  w.side.connect(master);s.side.connect(master);master.connect(ctx.destination);
  nodes={w,s,master,buffer};
 }
 function master(){
  if(!ctx)return;
  nodes.master.gain.setTargetAtTime(enabled&&!hidden?.50:0,ctx.currentTime,.045);
 }
 async function set(on){
  if(!Audio)return false;
  if(on){
   try{if(!ctx)init();await ctx.resume();enabled=ctx.state==='running';}
   catch{enabled=false;}
  }else enabled=false;
  if(!enabled)carry=0;
  master();return enabled;
 }
 function kick(ink,wet,running){
  const a=ctx.currentTime+.010,d=wet?.28:ink==='leaf'?.182:.116,pan=(beats%2?1:-1)*.29;
  const b=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),vol=ctx.createGain(),side=ctx.createStereoPanner();
  b.buffer=nodes.buffer;b.playbackRate.value=.87+.057*(beats%7);side.pan.value=pan;
  filter.type='bandpass';filter.Q.value=wet?.42:.78;
  filter.frequency.value=wet?550:ink==='leaf'?1310:ink==='shore'?930:313;
  filter.frequency.exponentialRampToValueAtTime(wet?195:ink==='leaf'?670:168,a+d);
  vol.gain.setValueAtTime(.001,a);
  vol.gain.exponentialRampToValueAtTime(wet?.34:running?.56:.42,a+.019);
  vol.gain.exponentialRampToValueAtTime(.001,a+d);
  b.connect(filter).connect(vol).connect(side).connect(nodes.master);
  b.start(a,(beats*.417)%3.2,d+.025);b.onended=()=>{b.disconnect();filter.disconnect();vol.disconnect();side.disconnect()};
  beats++;if(wet)strokes++;else steps++;
 }
 return {
  set,isEnabled:()=>enabled,hidden(v){hidden=v;master();if(v)carry=0;},
  tick(dt,data){
   if(!enabled||hidden||!ctx||ctx.state!=='running')return;
   const p=soundscapeProfile(data),now=ctx.currentTime;
   if(now>=tilt){
    tilt=now+.12;profile=p;
    nodes.w.g.gain.setTargetAtTime(p.wind,now,.21);nodes.w.tone.frequency.setTargetAtTime(p.windCut,now,.20);
    nodes.w.side.pan.setTargetAtTime(p.pan,now,.20);nodes.s.g.gain.setTargetAtTime(p.surf,now,.27);
    nodes.s.tone.frequency.setTargetAtTime(p.surfCut,now,.27);nodes.s.side.pan.setTargetAtTime(-p.pan*.64,now,.24);
   }
   const q=advanceSoundGait(carry,data.speed*dt,{...p,mode:data.mode,grounded:data.grounded});
   carry=q.carry;for(let i=0;i<q.kicks;i++)kick(p.strike,data.mode==='swim',data.speed>5);
  },
  state(){return {supported:!!Audio,enabled,running:ctx?.state==='running',hidden,steps,strokes,profile};},
 };
}
