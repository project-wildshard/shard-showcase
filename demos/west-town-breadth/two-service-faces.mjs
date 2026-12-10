import * as T from 'three';
const C=c=>new T.Color(c);
const rnd=k=>{const v=Math.sin(k*58.793+1.715)*28310.723;return v-Math.floor(v);};

const plans={
 26:{width:20.2, opening:1.775, plinth:2.79, stone:'#998b71', cap:'#b6a086', oak:'#6b4c32',
  paint:'#5a5f48', bays:[{x:-5.62,w:2.44,b:1.10,y:2.48,r:.05},{x:5.83,w:2.63,b:1.16,y:2.46,r:.075}]},
 30:{width:14.2, opening:.90, plinth:3.14, stone:'#858b77', cap:'#a7aa90', oak:'#5a5949',
  paint:'#54635a', bays:[{x:-4.20,w:1.73,b:1.12,y:2.36,r:.36},{x:4.18,w:1.79,b:1.11,y:2.32,r:.43}]}
};
function arc({x,w,b,y,r}){
 const a=w*.5,ps=[[x-a,b],[x+a,b]];
 for(let i=0;i<=20;i++){const f=Math.PI*i/20;ps.push([x+a*Math.cos(f),y+r*Math.sin(f)]);}
 return ps;
}
export function lowerServiceFaces(id,w,d,t,prism){
 const q=plans[id];
 if(!q||Math.abs(w-q.width)>1e-7)throw Error('Service face differs from original parcel '+id);
 const walls=C(q.stone),trim=C(q.cap),oak=C(q.oak),readers=C(q.paint);
 const cuts=q.bays.map(arc);
 const p=(m,shape,b,f,c)=>d.add(m,prism(shape,b,f),c,t,.019);
 const box=(m,x,y,z,w,h,a,c)=>d.box(m,w,h,a,x,y,z,c,t);
 const fit=()=>{
  let stones=0,backs=0;
  for(let row=0;row<(id===26?8:10);row++){
   const n=id===26?8:10,h=q.plinth/n,y=row*h;
   const gaps=[[-q.opening-(id===26?.23:.23),q.opening+(id===26?.23:.23)]];
   for(const a of q.bays)if(y+h+.036>=a.b&&y<=a.y+a.r+.048)gaps.push([a.x-a.w*.5-.13,a.x+a.w*.5+.13]);
   const e=[-w/2+.021,...gaps.flat().sort((a,b)=>a-b),w/2-.021];
   for(let s=0;s<e.length-1;s+=2){
    const lo=e[s],hi=e[s+1];
    box('limestone',(lo+hi)*.5,y+h*.50,-.009,hi-lo,h-.002,.043,walls.clone().multiplyScalar(.73));backs++;
    for(let x=lo,j=0;x<hi-.075;j++){
     const a=rnd(id*97+row*331+s*49+j*71),z=Math.min(x+(j===0&&row%2?.33:.45)+.56*a,hi),v=y+h;
     const k=.022+.019*a;
     if(z-x>.054){
      p('limestone',[[x+k,y+.016],[z-k,y+.011],[z-.007,y+.048],[z-.028,v-.023],[x+.025,v-.018],[x+.006,y+.067]],-.037,.037+.053*a,walls.clone().multiplyScalar(.82+.26*a));stones++;
     }
     x=z+.004;
    }
   }
  }
  // The stable's broad timber coping ends at its cart door. The house
  // opposite the arcade gets a quiet, continuous stone water table.
  for(const s of id===26?[-1,1]:[0]){
   const isDoor=s!==0,half=w*.5,e=isDoor?q.opening+.31:0,len=isDoor?half-e:w,
    x=isDoor?s*(half+e)*.5:0,y=q.plinth+.027;
   box(id===26?'oak':'limestone',x,y,.06,len,.14,.212,id===26?oak:trim);
   box('limestone',x,y-.111,.035,len,.071,.158,walls);
  }
  for(const [i,a] of q.bays.entries()){
   const {x,w,b,y,r}=a,v=w*.5;
   p('oak',cuts[i],-.406,-.338,oak.clone().multiplyScalar(.61));
   for(const s of [-1,1])for(let j=0;j<5;j++)
    box('limestone',x+s*(v+.069),b+(y-b)*(j+.5)/5,.024,.148,(y-b)/5-.013,.174,trim.clone().multiplyScalar(.85+.19*rnd(i*321+j*65+s)));
   box('limestone',x,b-.063,.058,w+.37,.106,.26,trim);
   if(id===26){
    p('oak',[[x-v-.21,y+.036],[x+v+.21,y+.036],[x+v+.147,y+.223],[x-v-.143,y+.233]],-.094,.193,oak);
    for(const e of [-1,1])d.bar('oak',[x+e*(v+.08),y-.321,.077],[x+e*(v-.166),y+.096,.113],.098,.106,oak,t);
   }else{
    for(let j=0;j<11;j++){
     const f=j*Math.PI/11+.011,g=(j+1)*Math.PI/11-.012,k=.152+(j===5?.022:0);
     const pt=(a,b)=>[x+(v+b)*Math.cos(a),y+(r+b)*Math.sin(a)];
     p('limestone',[pt(g,0),pt(f,0),pt(f,k),pt(g,k)],-.044,.108+(j===5?.024:0),trim.clone().multiplyScalar(.83+.21*rnd(j*322+i*65)));
    }
   }
   const n=id===26?18:11;
   for(let j=0;j<n;j++){
    const z=((j+.5)/n*2-1)*v,top=y+r*Math.sqrt(1-(z/v)**2)-.034;
    box('oak',x+z,(b+.031+top)*.5,-.221,w/n-.012,top-b-.031,.072,readers.clone().lerp(oak,rnd(i*81+j*96)*.38).multiplyScalar(.82+.25*rnd(j*131)));
   }
   for(const k of [.23,.76])box('iron',x,b+(y-b)*k,-.177,w*.92,.053,.038,C('#4a4a3d'));
  }
  if(stones<120)throw Error('Incomplete service-wall stone bond '+id);
  return {lot:id,stones,backs,cutOpenings:cuts.length,entryKept:true,entryWidth:q.opening*2,visualOnly:true};
 };
 return {cuts,fit};
}
