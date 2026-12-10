import * as T from 'three';

const col=x=>new T.Color(x);
const rng=i=>{const v=Math.sin(i*123.371+4.703)*45751.26;return v-Math.floor(v);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const vec=a=>a.map(p=>new T.Vector2(...p));
const arch=(u,a,y,s,r,n=16)=>[[u-a,y],[u+a,y],...Array.from({length:n+1},(_,i)=>{
 const t=i*Math.PI/n;return [u+a*Math.cos(t),s+r*Math.sin(t)];
})];

export const rangeWorkfrontDoors=w=>[
 {u:-w*.23,w:1.95,lo:1.277-1.92/2,hi:1.277+1.92/2},
 {u:w*.241,w:1.68,lo:1.28-1.72/2,hi:1.28+1.72/2},
];

export function rebuildRangeWorkfront({d,t,w,h,id,surf,prism}){
 const hall=id===42;
 if((!hall&&id!==43)||Math.abs(w-(hall?14.2:13.2))>.001||h!==(hall?10.5:9))throw Error('Unexpected Range workfront envelope');
 const doors=rangeWorkfrontDoors(w);
 const bays=hall?
  [-4.62,0,4.62].map((u,i)=>({u,a:i===1?1.31:1.04,y:4.01,s:7.61,r:i===1?1.04:.75,d:.46})):
  [-4.11,0,4.11].map((u,i)=>({u,a:i===1?1.27:1.41,y:4.06,s:5.96,r:.57,d:.49}));
 const palette=hall?
  {stone:'#918678',dress:'#b4a388',grout:'#675c4d',lime:'#a99b7f',oak:'#554334',old:'#675749',glass:'#465e59'}:
  {stone:'#7d8575',dress:'#a1a58d',grout:'#555c50',lime:'#a6a68b',oak:'#434d40',old:'#5d6b5d',glass:'#374943'};
 const shade=(k,i,s=.20)=>col(palette[k]).multiplyScalar(1+(rng(i+id*61)-.5)*s);
 const solid=(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.019);
 const bar=(m,p,q,w0,h0,c)=>d.bar(m,p,q,w0,h0,c,t);
 const box=(m,x,y,z,w0,h0,d0,c)=>d.box(m,w0,h0,d0,x,y,z,c,t);
 const panel=(shape,holes,a,b,m,c)=>{
  const p=new T.Shape(vec(shape));
  for(const hole of holes)p.holes.push(new T.Path(vec(hole)));
  d.add(m,new T.ExtrudeGeometry(p,{depth:b-a,bevelEnabled:false}).translate(0,0,a),c,t,.023);
 };
 const path=(q,inset=0)=>arch(q.u,q.a-inset,q.y+inset,q.s-inset*.25,q.r-inset*.56);
 const doorCut=q=>rect(q.u-q.w/2,q.lo,q.u+q.w/2,q.hi);
 const datum=hall?3.49:3.57;
 panel(rect(-w/2,-.13,w/2,datum),doors.map(doorCut),-.52,-.045,'limestone',shade('grout',40,0));
 panel(rect(-w/2,datum,w/2,h),bays.map(b=>path(b)), -.50,0,'plaster',shade('lime',3,0));

 // Real fitted basement stones: no stone crosses a doorway. The course
 // heights alternate and edge blocks stop on the actual host-wall plane.
 let courses=0, voussoirs=0;
 for(let row=0,a=-.13;a<datum-.025;row++){
  const b=Math.min(datum,a+(row%3===0?.40:.313+.09*rng(row+8)));
  const active=doors.filter(q=>a<q.hi+.043&&b>q.lo-.04);
  const edges=[-w/2,...active.flatMap(q=>[q.u-q.w/2-.036,q.u+q.w/2+.036]),w/2];
  for(let v=0;v<edges.length-1;v+=2){
   const limit=edges[v+1];
   for(let x=edges[v],i=0;x<limit-.039;i++){
    const seed=row*97+v*19+i*71, gap=.013, q=Math.min(limit,x+.38+.60*rng(seed));
    if(q-x>gap*4&&b-a>.045){
     const x0=x+gap,x1=q-gap,c=.023+.025*rng(seed+3);
     solid('limestone',[[x0+c,a+.011],[x1-c,a+.019],[x1,a+.051],[x1-.009,b-.016],[x0+.024,b-.014],[x0,a+.053]],
      -.061,.028+.076*rng(seed+7),shade('stone',seed,.32));courses++;
    }
    x=q;
   }
  }
  a=b;
 }
 for(const [j,q] of doors.entries()){
  solid('oak',doorCut(q),-.569,-.515,shade('oak',j+211,.10));
  const y=(q.lo+q.hi)/2,hh=q.hi-q.lo;
  for(let i=0;i<11;i++){
   const u=q.u+(i/10-.5)*(q.w-.145);
   box('oak',u,y,-.487,(q.w-.061)/11,hh-.055,.044,shade('old',3+j*27+i,.26));
  }
  for(const s of [-1,1])for(let i=0;i<5;i++){
   const y1=q.lo+i*hh/5,y2=q.lo+(i+1)*hh/5;
   const x=q.u+s*(q.w*.5+.087);
   solid('limestone',rect(x-.084,y1+.011,x+.084,y2-.010),-.183,.142,shade('dress',39+i+j*21,.22));
  }
  solid('limestone',[[q.u-q.w*.59,q.hi],[q.u+q.w*.59,q.hi],[q.u+q.w*.57,q.hi+.185],[q.u-q.w*.57,q.hi+.185]],
    -.208,.161,shade('dress',231+j));
  solid('limestone',rect(q.u-q.w*.58,q.lo-.067,q.u+q.w*.58,q.lo),-.238,.193,shade('stone',119+j));
  for(const y0 of [q.lo+.39,q.hi-.38])box('iron',q.u,y0,-.447,q.w-.17,.045,.025,shade('oak',12+j));
 }

 // The upper transition is an actual sloped sill course, not an extra
 // flat tint. Vertical piers tie it into the opening surrounds.
 for(let x=-w/2,i=0;x<w/2-.003;i++){
  const next=Math.min(w/2,x+.62+.46*rng(i*17+id));
  solid('limestone',rect(x+.008,datum-.075,next-.008,datum+.104),-.078,.177,shade('dress',51+i,.20));
  d.add('limestone',surf([x+.008,datum+.104,.177,next-.008,datum+.104,.177,next-.008,datum+.205,.027,x+.008,datum+.205,.027],[0,1,2,0,2,3]),shade('dress',59+i),t,.021);
  x=next;
 }
 const piers=[-w/2+.347,-w*.162,w*.162,w/2-.347];
 for(const [j,x] of piers.entries()){
  const width=hall?.279:.322, foot=datum+.17,top=h-.24;
  solid('limestone',[[x-width,foot],[x+width,foot],[x+width*.64,top],[x-width*.64,top]],
    -.038,.071,shade('stone',45+j,.12));
  for(let a=foot,i=0;a<top-.04;i++){
   const b=Math.min(top,a+.39+.26*rng(j*37+i*18));
   const k=width*(1-.32*(a-foot)/(top-foot));
   solid('limestone',[[x-k+.017,a+.024],[x+k-.012,a+.017],[x+k*.93,b-.013],[x-k*.93,b-.019]],
    .053,.139+.047*rng(j*331+i*23),shade('dress',i*37+j,.17));a=b;
  }
 }
 for(const [i,q] of bays.entries()){
  const a=path(q),b=path(q,.153),frame=.198;
  solid(hall?'glass':'oak',b,-q.d-.048,-q.d,shade(hall?'glass':'oak',30+i,.16));
  const sheet=(p0,p1,p2,p3,c)=>d.add('limestone',surf([...p0,...p1,...p2,...p3],[0,1,2,0,2,3,0,2,1,0,3,2]),c,t,.021);
  for(let j=0;j<a.length;j++){
   const k=(j+1)%a.length;
   sheet([...a[j],.018],[...a[k],.018],[...b[k],-q.d],[...b[j],-q.d],shade('stone',41+j*29+i,.24));
  }
  const P=(angle,delta)=>[q.u+(q.a+delta)*Math.cos(angle),q.s+(q.r+delta)*Math.sin(angle)];
  for(let j=0;j<15;j++){
   const x=(j+.04)*Math.PI/15,y=(j+.96)*Math.PI/15;
   solid('limestone',[P(x,0),P(x,frame),P(y,frame),P(y,0)],-.061,.139+(j===7?.039:.007),shade('dress',7+i*33+j*19));voussoirs++;
  }
  for(const k of [-1,1])for(let j=0;j<(hall?7:4);j++){
   const n=hall?7:4,a0=q.y+(q.s-q.y)*j/n,b0=q.y+(q.s-q.y)*(j+1)/n;
   const x=q.u+k*(q.a+frame/2-.003);
   solid('limestone',rect(x-frame/2,a0+.012,x+frame/2,b0-.008),-.065,.131+.015*rng(j+3*i),shade('dress',19+j+i*27));
  }
  solid('limestone',rect(q.u-q.a-.22,q.y-.112,q.u+q.a+.22,q.y+.024),-.189,.162,shade('dress',i+83));
  if(hall){
   for(const x of [q.u-.34*q.a,q.u+.34*q.a]){
    const y=q.s+q.r*.78;
    bar('oak',[x,q.y+.14,-q.d+.047],[x,y,-q.d+.047],.068,.084,shade('oak',i+49));
   }
   for(const y of [q.y+.98,q.s-.48])bar('oak',[q.u-q.a+.17,y,-q.d+.07],[q.u+q.a-.17,y,-q.d+.07],.076,.073,shade('oak',i+17));
   for(const k of [-1,1])bar('oak',[q.u,q.s-.4,-q.d+.062],[q.u+k*q.a*.70,q.s+.20,-q.d+.063],.048,.05,shade('oak',i+5));
  }else{
   for(let j=0;j<12;j++){
    const y=q.y+.195+j*.138;
    bar('oak',[q.u-q.a+.155,y-.036,-q.d+.074],[q.u+q.a-.155,y+.026,-q.d+.076],.10,.074,shade('old',j+61*i,.28));
   }
   bar('oak',[q.u,q.y+.13,-q.d+.135],[q.u,q.s+q.r*.77,-q.d+.135],.10,.093,shade('oak',i));
  }
 }
 return {lot:id,face:'west',use:hall?'measuring hall':'reservoir rooms',stoneCount:courses,voussoirs,bays:bays.map(q=>({u:q.u,bottom:q.y,spring:q.s,crown:q.s+q.r,recess:q.d})),doorAxesPreserved:doors,maxProjection:.205,originalRoofAndStreetUnchanged:true};
}
