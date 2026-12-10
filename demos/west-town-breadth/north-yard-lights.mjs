import * as T from 'three';

const C=s=>new T.Color(s),noise=n=>{const v=Math.sin(n*57.81+2.12)*13573.15;return v-Math.floor(v);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const arch=(q,t,k=0)=>[q.u+(q.a+k)*Math.cos(t),q.spring+(q.r+k*.66)*Math.sin(t)];
const silhouette=q=>q.r?
 [[q.u-q.a,q.low],[q.u+q.a,q.low],...Array.from({length:25},(_,i)=>arch(q,i*Math.PI/24))]:
 rect(q.u-q.a,q.low,q.u+q.a,q.spring);
export function northYardLights(s,w){
 const wood=s.id===17;
 if(!wood&&s.id!==21||Math.abs(w-(wood?10.62:9.12))>.001)throw Error('Unexpected North Yard façade dimensions');
 const b=wood?[{u:-.24,a:3.46,low:4.28,spring:6.15,r:0}]:[-2.77,-.92,.92,2.77].map((u,i)=>({u,a:.73,low:4.80,spring:6.02+(i===1||i===2?.10:0),r:.47}));
 return {cuts:b.map(silhouette),replaceY:wood?4.4:5.12,folds:b};
}

export function installNorthYardLights({d,t,s,prism,surf,form}){
 const stone=C('#a99a7d'),edge=C('#b9aa8e'),darkStone=C('#786f5a'),oak=C('#584636'),dark=C('#332e26'),
 pane=C('#7c8a80');
 const p=(m,geo,a,b,c,i)=>d.add(m,prism(geo,a,b),c,t,.024,i);
 const box=(m,u,y,z,w,h,k,c,i)=>p(m,rect(u-w/2,y-h/2,u+w/2,y+h/2),z-k/2,z+k/2,c,i);
 const plane=(m,pts,c,i)=>d.add(m,surf(pts.flat(),[0,1,2,0,2,3,2,1,0,3,2,0]),c,t,.024,i);
 if(s.id===17){
  const q=form.folds[0],left=q.u-q.a,right=q.u+q.a;
  p('oak',form.cuts[0],-.489,-.438,dark,31);
  // The gallery is built into the opened wall, not painted on it. Battered
  // cheeks and folded planks leave the original low shutters untouched.
  const face=[left+.68,left+1.91,right-1.66,right-.57];
  const sill=4.215,top=6.07;
  plane('oak',[[left,sill,-.345],[right,sill,-.345],[right-.42,sill,.176],[left+.51,sill,.176]],oak,971);
  for(const [sg,x] of [[-1,left],[1,right]]){
   const shift=sg<0?.51:-.42;
   plane('oak',[[x,sill,-.385],[x+shift,sill,.19],[x+shift,top,.19],[x,top,-.385]],oak,278);
  }
  box('oak',q.u,sill,.064,right-left+.24,.196,.37,oak,475);
  box('oak',q.u,top,.029,right-left+.32,.215,.31,oak,476);
  for(const [i,x] of face.entries()){
   box('oak',x,(sill+top)*.5,.105,.124,top-sill+.035,.176,oak.clone().multiplyScalar(.87+.14*noise(i*29)),477+i);
   d.bar('oak',[x,sill-.56,-.045],[x,sill-.044,.197],.145,.139,oak,t);
  }
  for(let j=0;j<19;j++){
   const x=left+.29+(right-left-.57)*j/18,y=4.87+.045*Math.sin(j*1.23);
   box('oak',x,(sill+y)*.5,.121,.234,y-sill,.06,oak.clone().multiplyScalar(.75+.36*noise(j*51)),614+j);
  }
  // Recessed lead-light panes behind the loading rail. Leave one opening
  // dark so the interior and front rail don't read as one flat rectangle.
  for(let j=0;j<5;j++){
   const x=left+1.07+1.20*j;if(j===2)continue;
   box('glass',x,5.521,-.188,1.085,1.047,.049,pane.clone().multiplyScalar(.71+.13*noise(j*36)),419+j);
   box('oak',x,5.521,-.143,.064,1.10,.051,oak,424+j);
   box('oak',x,5.521,-.144,1.11,.053,.053,oak,430+j);
  }
  plane('tile',[[left-.13,6.116,.321],[right+.13,6.116,.321],[right+.13,6.57,-.057],[left-.13,6.57,-.057]],C('#62675b'),311);
  for(let j=0;j<20;j++){
   const z=(right-left+.25)/20,x=left-.124+z*j;
   plane('tile',[[x,6.143,.325],[x+z-.019,6.143,.325],[x+z-.019,6.59,-.052],[x,6.59,-.052]],C('#6c7062').multiplyScalar(.82+.32*noise(j)),312+j);
  }
  box('oak',q.u,6.115,.282,right-left+.28,.128,.127,oak,343);
  return {lot:s.id,newForm:'splayed timber loading gallery',apertures:1,retainsLowerOpenings:true,maxProjection:.35};
 }
 let voussoirs=0;
 for(const [i,q] of form.folds.entries()){
  p('glass',form.cuts[i],-.472,-.411,pane.clone().multiplyScalar(.66+.17*noise(i*41)),521+i);
  for(let j=0;j<15;j++){
   const a=(j+.035)*Math.PI/15,b=(j+.965)*Math.PI/15,k=.181+(j===7?.023:0);
   p('limestone',[arch(q,a,-.014),arch(q,a,k),arch(q,b,k),arch(q,b,-.014)],-.314,.063+.048*noise(i*103+j),stone.clone().lerp(edge,.12+.49*noise(j*73+i)),715+j);
   voussoirs++;
  }
  for(const sign of [-1,1])for(let j=0;j<4;j++){
   const h=(q.spring-q.low)/4;
   box('limestone',q.u+sign*(q.a+.071),q.low+(j+.5)*h,-.102,.163,h-.012,.389,stone.clone().lerp(darkStone,.23*noise(i*71+j)),231+j);
  }
  for(const x of [-.299,.299])box('iron',q.u+x,(q.low+q.spring)*.5,-.336,.046,q.spring-q.low+.18,.053,darkStone,80+i);
  box('iron',q.u,q.low+.62,-.339,q.a*1.98,.042,.054,darkStone,92+i);
 }
 const x0=-3.82,x1=3.82;
 p('limestone',[[x0,4.516],[x1,4.516],[x1-.142,4.736],[x1-.174,4.799],[x0+.15,4.799],[x0+.114,4.741]],-.096,.153,stone,900);
 for(const x of [-3.49,-1.85,0,1.85,3.49]){
  p('limestone',[[x-.170,4.29],[x+.17,4.29],[x+.215,4.55],[x-.215,4.55]],-.051,.132,darkStone,950+x*3);
 }
 return {lot:s.id,newForm:'four recessed limestone archive lights',apertures:4, voussoirs,retainsLowerOpenings:true,maxProjection:.153};
}
