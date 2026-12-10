import * as T from 'three';

const C=x=>new T.Color(x);
const V=p=>new T.Vector2(...p);
const rect=(l,b,r,h)=>[[l,b],[r,b],[r,h],[l,h]];
const rnd=n=>{const u=Math.sin(n*41.799+.83)*49047.214;return u-Math.floor(u);};

// The limestone lower trade arcade is unchanged. The upper work floor
// forms a single shallow cantilever with a deep glazed ribbon; solid end
// returns carry it out of the plaster rather than drawing a border on it.
export function buildExchangeSouthWorkfloor({d,t,w,h,face,prism,split}){
 if(w<8.6||h<7.45||face!=='south'||split!==3.39)throw Error('Exchange workfloor outside original fabric');
 const stone=C('#a9a38d'),clay=C('#969283'),oak=C('#544d40'),lead=C('#6d7166'),glass=C('#5a635a');
 const p=(m,path,b,f,c,seed)=>d.add(m,prism(path,b,f),c,t,.018,seed);
 const box=(m,w,h,l,x,y,z,c)=>d.box(m,w,h,l,x,y,z,c,t);
 const left=-w*.412,right=w*.410,out=.157,base=4.25,top=6.17;
 const openings=[[-w*.335,-w*.115],[-w*.087,w*.107],[w*.133,w*.344]];
 const shell=(l,b,r,h,z,cut=[])=>{
  const shape=new T.Shape(rect(l,b,r,h).map(V));
  for(const q of cut)shape.holes.push(new T.Path(q.map(V)));
  d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.43,bevelEnabled:false}).translate(0,0,z-.43),clay.clone().lerp(stone,cut.length?.36:.16),t,.017);
 };
 shell(-w/2,split,left,h,-.034);shell(right,split,w/2,h,-.034);
 shell(left,split,right,base-.19,-.03);
 shell(left,base-.19,right,top+.19,out,openings.map(([a,b])=>rect(a,base,b,top)));
 shell(left,top+.19,right,h,-.034);
 for(const [i,[a,b]] of openings.entries()){
  const x=(a+b)/2,span=b-a,body=top-base,n=i===1?4:3;
  for(let col=0;col<n;col++)for(let row=0;row<2;row++){
   const tone=glass.clone().lerp(clay,.12+.31*rnd(i*73+row*14+col)).multiplyScalar(.76+.26*rnd(i*43+col*7+row));
   box('glass',span/n-.041,body/2-.045,.063,a+(col+.5)*span/n,base+(row+.5)*body/2,-.186,tone);
  }
  box('oak',span,.078,.109,x,(top+base)/2,-.109,oak);
  for(let j=0;j<=n;j++)box('oak',j===0||j===n?.099:.064,body,.154,a+j*span/n,(top+base)/2,-.081,oak.clone().multiplyScalar(.85+.17*rnd(j+29*i)));
  for(const u of [base,top])box('oak',span+.098,.108,.234,x,u,-.013,oak);
  p('limestone',rect(a-.085,base-.09,b+.085,base-.007),-.103,.252,stone,200+i);
 }
 for(const [i,x] of [left+.16,-w*.104,w*.118,right-.16].entries()){
  p('limestone',[[x-.136,base-.69],[x+.136,base-.68],[x+.168,base+.007],[x-.149,base+.002]],-.083,.171,stone.clone().multiplyScalar(.86+.23*rnd(i+526)),300+i);
  box('limestone',.33,.079,.39,x,base-.133,.039,stone);
 }
 // A shallow hood, with a continuous lead edge that visually closes the
 // projecting floor against the wall above.
 const roofY=top+.221;
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([left-.04,roofY+.107,-.075,left-.04,roofY-.037,.295,right+.04,roofY-.037,.295,right+.04,roofY+.107,-.075],3)).setIndex([0,1,2,0,2,3]);g.computeVertexNormals();
 d.add('iron',g,lead,t,.018);
 for(const x of [left-.04,right+.04])box('oak',.103,top-base+.41,.172,x,(top+base)/2,.055,oak);
 box('iron',right-left+.083,.065,.092,(right+left)/2,roofY-.054,.27,lead);
 box('oak',w+.010,.166,.184,0,h-.106,.046,oak);
 return {face,projectingRibbon:true,glassPanes:20,apertures:3,bearingStones:4,maxProjection:.316,originalLowerArcadeKept:true};
}

export function closeExchangeGableVerges({d,t,s,y,radius,lo,hi,ridgeY,ridgeZ}){
 if(s.id!==33||s.hips!==0||lo>=ridgeZ||hi<=ridgeZ)throw Error('Exchange verge outside original gable');
 const fascia=C('#58594d'),lead=C('#757774');
 let segments=0;
 // Close the horizontal gable heel too. The earlier roof-bearing ring
 // steps inboard at its top and otherwise leaves a bright edge when a
 // player looks up from below at the outside of this triangle.
 for(const side of [-1,1]){
  const width=.170;
  d.box('oak',width,.191,hi-lo+.053,side*(radius-.040),y-.043,(lo+hi)/2,fascia,t);
  d.box('tile',.071,.060,hi-lo+.045,side*(radius+.003),y+.030,(lo+hi)/2,lead.clone().multiplyScalar(.80),t);
 }
 for(const side of [-1,1])for(const end of [lo,hi]){
  const spanZ=ridgeZ-end,rise=ridgeY-y;
  const faceOuter=side*(radius+.021),faceInner=side*(radius-.146);
  d.bar('oak',[faceOuter,y-.020,end],[faceOuter,ridgeY-.020,ridgeZ],.124,.116,fascia,t);
  const n=Math.ceil(Math.abs(spanZ)/.318);
  for(let j=0;j<n;j++){
   const a=j/n,b=Math.min(1,(j+1.13)/n),f=(x,k,drop)=>[x,y+rise*k+drop,end+spanZ*k];
   const q=[f(faceInner,a,.047),f(faceOuter,a,.041),f(faceOuter,b,.036),f(faceInner,b,.043),f(faceOuter,a,-.080),f(faceOuter,b,-.083)];
   const winding=side*Math.sign(spanZ)>0?[0,2,1,0,3,2,1,2,5,1,5,4]:[0,1,2,0,2,3,1,5,2,1,4,5];
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(q.flat(),3)).setIndex(winding);
   g.computeVertexNormals();d.add('tile',g,lead.clone().multiplyScalar(.73+.28*rnd(j*47+side*63+end)),t,.018);segments++;
  }
 }
 return {vergeRuns:4,closedGableHeels:2,dressedSegments:segments,roofRidge:[ridgeY,ridgeZ],ridgeUnmoved:true,collisionUntouched:true};
}
