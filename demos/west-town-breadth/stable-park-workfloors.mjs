import {fitCoachAxleStores} from './back-lane-works.mjs';
import * as T from 'three';
import {buildHallNorthWorkbase} from './range-park-workends.mjs';

const C=s=>new T.Color(s);
const V=(a,b)=>new T.Vector2(a,b);
const config={
  22:{label:'Stable coach house south workfloor',wall:'#9d927a',grout:'#8b8170',oak:'#594532',bright:'#76604a',glass:'#333f37',
    rows:[{y:4.96,h:1.48,centers:[-.30,0,.30],w:.205},{y:7.86,h:1.44,centers:[-.30,.30],w:.177},{y:9.83,h:1.30,centers:[0],w:.265}]},
  39:{label:'Park Hall north workfloor',wall:'#959783',grout:'#71776b',oak:'#42483c',bright:'#636b57',glass:'#293a34',
    rows:[{y:5.04,h:1.77,centers:[-.293,0,.293],w:.187},{y:7.95,h:1.72,centers:[-.293,0,.293],w:.187},{y:10.36,h:1.25,centers:[-.19,.19],w:.153}]}
};
const jit=i=>{const x=Math.sin(i*111.451+.77)*12987.319;return x-Math.floor(x);};
const rectangle=(l,b,r,t)=>[V(l,b),V(l,t),V(r,t),V(r,b)];

export function buildStableParkWorkfloor({d,t,w,h,s,frontWall,prism,rangeParkWorkends=false,coachAxleStores=false}){
  const plan=config[s.id],coach=s.id===22;
  if(!plan||w<11.8||h!==12)throw Error('Workfloor requires original envelope');
  const split=3.28,depth=coach?.49:.61;
  const wall=C(plan.wall),bed=C(plan.grout),oak=C(plan.oak),edge=C(plan.bright),glass=C(plan.glass);
  const apertures=plan.rows.flatMap((r,i)=>r.centers.map((u,j)=>{
    const cx=u*w,span=r.w*w;
    return {left:cx-span*.5,right:cx+span*.5,cx,bot:r.y-r.h*.5,top:r.y+r.h*.5,i,j};
  }));
  // Keep the entire original ground entrance and stone foot. The upper wall
  // is a separate solid cut around the new full-depth work lights.
  const northWorkbase=!coach&&rangeParkWorkends?d.preserveShading(
    count=>frontWall(count,w,split,t,{...s,sets:[]},{doors:true,back:true}),
    ()=>buildHallNorthWorkbase({d,t,w,h:split,s:{...s,sets:[]},frontWall,prism})):null;
  const coachStores=coach&&coachAxleStores?d.preserveShading(q=>frontWall(q,w,split,t,{...s,sets:[]},{doors:true,back:false}),()=>fitCoachAxleStores({d,t,w,h:split,s,frontWall,prism})):null;
  if(!northWorkbase&&!coachStores)frontWall(d,w,split,t,{...s,sets:[]},{doors:true,back:!coach});
  const outline=new T.Shape(rectangle(-w*.5,split-.085,w*.5,h));
  for(const a of apertures){
    if(a.left<-w*.5+.75||a.right>w*.5-.75||a.bot<split+.45||a.top>h-.70)
      throw Error('Light interferes with original working envelope '+JSON.stringify(a));
    outline.holes.push(new T.Path(rectangle(a.left,a.bot,a.right,a.top)));
  }
  const shell=new T.ExtrudeGeometry(outline,{depth,bevelEnabled:false}).translate(0,0,-depth-.004);
  d.add(coach?'plaster':'limestone',shell,wall,t,.018);
  const box=(m,w,h,k,x,y,z,tone)=>d.box(m,w,h,k,x,y,z,tone,t);
  let panes=0,louvers=0;
  for(const a of apertures){
    const sx=a.right-a.left,sy=a.top-a.bot,y=(a.top+a.bot)*.5,arch=a.i===2;
    const backing=-depth+.014,tone=coach?oak:edge;
    for(const x of [a.left-.041,a.right+.041])box('limestone',.135,sy+.21,.33,x,y,.018,bed.clone().lerp(wall,.48));
    const chord=coach?.20:.215;
    d.add(coach?'oak':'limestone',prism([[a.left-.23,a.top-.008],[a.right+.23,a.top-.008],[a.right+.108,a.top+chord],[a.left-.116,a.top+chord]],-.13,.135),tone,t);
    box(coach?'oak':'limestone',sx+.36,.132,.51,a.cx,a.bot-.059,.019,edge);
    box('oak',sx+.023,sy+.025,.049,a.cx,y,backing,tone);
    if(coach&&(a.i>0||a.j===1)){
      const n=a.i===2?11:9;
      for(let j=0;j<n;j++){
        const rowY=a.bot+(j+.5)*sy/n;
        const l=new T.BoxGeometry(sx-.137,.076,.101).rotateX(-.32).translate(a.cx,rowY,backing+.146);
        d.add('oak',l,oak.clone().lerp(edge,.35+.48*jit(s.id+a.i*109+a.j*38+j)),t,.024);
        louvers++;
      }
      if(a.i===2)box('oak',.138,sy-.019,.169,a.cx,y,backing+.16,edge);
    }else{
      const n=arch?3:4,rows=arch?2:3,dx=(sx-.16)/n,dy=(sy-.153)/rows;
      for(let i=0;i<n;i++)for(let j=0;j<rows;j++){
        box('glass',dx-.044,dy-.042,.033,a.left+.08+(i+.5)*dx,a.bot+.076+(j+.5)*dy,backing+.059,
          glass.clone().lerp(C('#728178'),.05+.39*jit(s.id*80+i+j*533+a.j*83+a.i*19)));
        panes++;
      }
      for(let i=0;i<=n;i++)box('oak',i===0||i===n?.068:.050,sy-.08,.102,a.left+.08+i*dx,y,backing+.129,tone);
      for(let i=0;i<=rows;i++)box('oak',sx-.081,.052,.095,a.cx,a.bot+.076+i*dy,backing+.123,tone);
    }
  }
  // Two structural strategies: continuous coach-yard sill and uprights,
  // stepped masonry piers for the civic hall. Both seat into the wall.
  if(coach){
    for(const y of [3.33,6.40,9.05,11.82])box('oak',w-.012,y===3.33?.19:.142,.28,0,y,.027,edge);
    for(const u of [-.46,-.158,.158,.46])for(const span of [[3.44,6.35],[6.46,8.993],[9.10,11.78]])
      d.bar('oak',[w*u,span[0],.048],[w*u+.018,span[1],.036],.164,.258,oak,t);
  }else{
    for(const y of [3.37,6.18,9.02,11.81])box('limestone',w-.009,.145,.361,0,y,.043,bed.clone().lerp(wall,.60));
    for(const u of [-.459,-.148,.148,.459]){
      const x=w*u;
      d.add('limestone',prism([[x-.238,3.44],[x+.238,3.44],[x+.170,11.71],[x-.173,11.71]],-.135,.145),bed,t);
      for(let j=0;j<14;j++){
        const y=3.48+(j+.5)*.572,step=.38-(y-3.48)*.0108;
        box('limestone',step,.528,.34,x,y,.022,bed.clone().lerp(wall,.19+.33*jit(s.id+j+u*90)));
      }
    }
  }
  return {lot:s.id,face:coach?'south':'north',label:plan.label,width:w,originalHeight:h,upperFloorSplit:split,
    apertures:apertures.map(a=>[a.left,a.bot,a.right,a.top]),realRecess:depth,panes,louvers,
    ...(coachStores?{coachStores}:{}),...(northWorkbase?{northWorkbase}:{}),oldGroundDoor:true,originalGroundAndCollisionKept:true,roofDeckUnchanged:true};
}
