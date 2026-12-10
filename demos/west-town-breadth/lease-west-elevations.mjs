import * as T from 'three';
const C=x=>new T.Color(x);
const R=k=>{const n=Math.sin(k*79.752+1.42)*43715.632;return n-Math.floor(n);};
const P=p=>p.map(q=>new T.Vector2(...q));
const rect=(a,b,y,h)=>[[a,y],[b,y],[b,h],[a,h]];
function head(u,w,foot,shoulder,r){
 return [[u-w*.5,foot],[u+w*.5,foot],...Array.from({length:17},(_,i)=>{
  const a=Math.PI*i/16;return [u+w*.5*Math.cos(a),shoulder+r*Math.sin(a)];
 })];
}

export function leaseWestElevation({d,t,w,h,id,prism}){
 const join=id===4;
 if(!(join||id===5)||Math.abs(w-11.28)>.001||h!==7)throw Error('Lease west wall footprint moved');
 const lime=C(join?'#aba086':'#a99a83'),body=C(join?'#928774':'#998b75'),ash=C(join?'#ab9980':'#b9a58a');
 const oak=C(join?'#5e5040':'#645447'),dark=C('#454135'),rust=C('#66675b');
 const b=(m,a,y,z,x,p,q,c)=>d.box(m,a,y,z,x,p,q,c,t);
 const solid=(m,p,a,z,c)=>d.add(m,prism(p,a,z),c,t,.020);
 const deep=join?-.466:-.605;
 const door={u:-.75,w:1.44,a:.33,s:join?2.29:2.04,r:join?0:.31,kind:'door'};
 const wins=join?[
  {u:-3.86,w:1.28,a:1.04,s:2.29,r:0,kind:'shutter'},
  {u:2.70,w:2.38,a:.98,s:2.35,r:0,kind:'work'},
  {u:-3.84,w:1.30,a:4.49,s:5.86,r:0},{u:2.34,w:3.19,a:4.18,s:6.05,r:0},
 ]:[
  {u:-3.95,w:1.13,a:1.08,s:1.80,r:.27,kind:'shutter'},
  {u:2.81,w:1.55,a:1.04,s:1.93,r:.31,kind:'shutter'},
  {u:-3.44,w:1.33,a:4.31,s:5.41,r:.23},{u:-.17,w:1.16,a:4.48,s:5.70,r:.23},
  {u:3.14,w:1.30,a:4.29,s:5.39,r:.26},
 ];
 const cuts=[door,...wins],path=q=>q.r?head(q.u,q.w,q.a,q.s,q.r):rect(q.u-q.w/2,q.u+q.w/2,q.a,q.s);
 const shape=new T.Shape(P(rect(-w/2,w/2,0,h)));
 for(const q of cuts)shape.holes.push(new T.Path(P(path(q))));
 // All jambs are backed by an extruded wall; glancing side angles see
 // actual sandstone reveals, not the stock rectangular stickers.
 d.add('plaster',new T.ExtrudeGeometry(shape,{depth:-deep-.004,bevelEnabled:false}).translate(0,0,deep),lime,t,.012);
 let courses=0;
 for(let row=0,y=.018;y<(join?1.00:3.39)-.09;row++){
  const y1=Math.min(y+.20+.112*R(id*37+row),join?1.0:3.39);
  const blocks=cuts.filter(q=>y<q.s+q.r+.12&&y1>q.a-.10)
   .map(q=>[q.u-q.w/2-.114,q.u+q.w/2+.114]);
  for(let u=-w/2+.023,k=0;u<w/2-.08;k++){
   const seed=id*397+k*137+row*43, v=Math.min(w/2-.019,u+.36+.52*R(seed));
   const split=[u,v,...blocks.flat().filter(a=>a>u&&a<v)].sort((a,b)=>a-b);
   for(let j=1;j<split.length;j++){
    const a=split[j-1]+.008,e=split[j]-.007,m=(a+e)/2;
    if(e-a<.085||blocks.some(([l,r])=>l<m&&m<r))continue;
    const chip=.018+.023*R(seed+j*7);
    solid('limestone',[[a+chip,y+.013],[e-chip,y+.010],[e,y+.047],[e-.006,y1-.044],[e-chip,y1-.009],[a+chip,y1-.011],[a,y1-.050],[a,y+.048]],-.036,.034+.039*R(seed+3),
     body.clone().lerp(ash,.19+.28*R(seed+1)).multiplyScalar(.88+.21*R(seed+9)));courses++;
   }
   u=v+.012;
  }
  y=y1;
 }
 for(const [i,q] of cuts.entries()){
  const {u,w,a,s,r,kind}=q,top=s+r,base=kind==='door',work=kind==='work';
  const frame=join?oak:ash;
  solid(base||kind==='shutter'?'oak':'glass',path(q),deep+.020,deep+.049,dark.clone().multiplyScalar(base?.72:.89));
  if(!r){
   b('oak',w+.28,.138,.236,u,s+.055,.036,frame);
   for(const side of [-1,1])b('oak',.126,s-a,.211,u+side*(w/2+.026),(s+a)/2,-.038,frame);
  }else{
   for(let j=0;j<13;j++){
    const x=Math.PI*j/13+.013,e=Math.PI*(j+1)/13-.013;
    const p=(a,k)=>[u+(w/2+k)*Math.cos(a),s+(r+k)*Math.sin(a)];
    const k=.114+(j===6?.042:0);
    solid('limestone',[p(x,0),p(e,0),p(e,k),p(x,k)],-.118,.081,ash.clone().multiplyScalar(.87+.22*R(i*61+j)));
   }
   for(let j=0;j<5;j++)for(const side of [-1,1]){
    const hh=(s-a)/5;
    b('limestone',.130,hh-.013,.238,u+side*(w/2+.033),a+(j+.5)*hh,-.046,ash.clone().multiplyScalar(.84+.24*R(i*71+j*37+side)));
   }
  }
  b('limestone',w+.26,.098,.363,u,a-.040,.013,ash);
  if(base||kind==='shutter'){
   const n=base?11:8;
   for(let j=0;j<n;j++){
    const dx=(j+.5-n/2)*w/n,arc=r*Math.sqrt(1-Math.pow(2*dx/w,2));
    const y=s+arc-.045;
    b('oak',w/n-.012,y-a,.047,u+dx,(a+y)/2,deep+.126,oak.clone().multiplyScalar(.79+.32*R(j*51+id*77+i*83)));
   }
   for(const v of [.29,.66])b('iron',w*.91,.042,.051,u,a+(top-a)*v,deep+.170,rust);
  }else {
   const n=w>2?4:2;
   const glass=C(work?'#65716b':'#69756c');
   for(let j=0;j<n;j++){
    const p=u+(j+.5-n/2)*w/n;
    b('glass',w/n-.084,s-a-.118,.036,p,(s+a)/2,deep+.137,glass.clone().multiplyScalar(.83+.24*R(j*91+i*13)));
    if(j)b('oak',.073,s-a-.067,.072,p-w/2/n,(s+a)/2,deep+.172,oak);
   }
   b('oak',w-.02,.064,.081,u,a+(s-a)*.55,deep+.178,oak);
  }
 }
 if(join){
  // Stepped plate and a short jetty across the high joinery floor; the
  // lintels carry down toward the existing closed work bays.
  b('oak',w-.035,.179,.356,0,3.66,.119,oak);
  b('plaster',w-.045,.32,.248,0,3.90,.103,lime);
  for(const u of [-5.36,-2.646,.293,4.85,5.36]){
   d.bar('oak',[u,3.48,.050],[u,3.78,.293],.122,.142,oak,t);
   b('oak',.145,2.682,.142,u,5.32,.051,oak.clone().multiplyScalar(.83+.20*R(u)));
  }
  b('oak',w-.035,.117,.162,0,4.063,.071,oak);
  for(const [u,foot,high] of [[-2.646,-1.744,4.770],[.293,-.615,4.755],[5.36,4.856,4.498]]){
   d.bar('oak',[foot,4.086,.077],[u,high,.077],.141,.134,oak,t);
  }
  b('oak',w-.01,.155,.209,0,6.907,.053,oak);
 }else{
  for(const y of [3.46,6.70])for(let i=0;i<16;i++){
   const a=(i/16-.5)*w,e=a+w/16-.011;
   solid('limestone',rect(a,e,y-.067,y+.069),-.029,.121,ash.clone().multiplyScalar(.90+.18*R(i*29+y)));
  }
  for(const x of [-1.66,.17])for(let j=0;j<8;j++)
   b('limestone',.27+(j%2)*.13,.341,.19,x,.178+j*.389,.025,body.clone().lerp(ash,.34+.39*R(j*19+x)));
 }
 return {lot:id,west:true,closedDoorAxis:door.u,cuts,stoneBlocks:courses,revealDepth:-deep,projection:join?.365:.202,roofUnchanged:true};
}
