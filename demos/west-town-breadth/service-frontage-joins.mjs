import * as T from 'three';

const rand=n=>{const k=Math.sin(n*73.791+.031)*41278.341;return k-Math.floor(k);};
const tone=(color,n,range=.24)=>new T.Color(color).multiplyScalar(.95+range*(rand(n)-.5));
const vector=([x,y])=>new T.Vector2(x,y);
const rect=(a,y,b,h)=>[[a,y],[b,y],[b,h],[a,h]];
const writer=(d,t,prism,surf)=>({
  solid:(m,p,a,b,c)=>d.add(m,prism(p,a,b),c,t,.018),
  box:(m,x,y,z,w,h,l,c)=>d.box(m,w,h,l,x,y,z,c,t),
  sheet:(m,a,b,c,e,color)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],
    [0,1,2,0,2,3,4,6,5,4,7,6]),color,t,.018),
});

export function zipStairStack(w,h,high){
  if(Math.abs(w-18.94)>.02||Math.abs(h-11.7)>.02)throw Error('Zip stair envelope moved');
  const openings=high.filter(q=>Math.abs(q.x+2.08)<.14);
  if(openings.length!==2)throw Error('Zip stair light positions moved');
  return {cut:[[-3.14,3.92],[-.76,3.92],[-.76,10.11],[-1.09,10.51],[-2.76,10.51],[-3.14,10.08]],openings};
}

export function buildZipStairStack({d,t,w,h,high,prism,surf}){
  const {cut,openings}=zipStairStack(w,h,high);
  const {solid,box,sheet}=writer(d,t,prism,surf);
  const stone='#a29780',weather='#837964',wood='#60523d',slate='#5c635b';
  const a=-3.14,b=-.76,Y=3.92,H=10.19,back=.492;
  const shell=new T.Shape(cut.map(vector));
  for(const q of openings)shell.holes.push(new T.Path(rect(q.x-q.width/2,q.foot,q.x+q.width/2,q.foot+q.height).map(vector)));
  d.add('limestone',new T.ExtrudeGeometry(shell,{depth:.36,bevelEnabled:false}).translate(0,0,back-.36),tone(weather,7),t,.012);
  for(const [i,p] of cut.entries()){
    const q=cut[(i+1)%cut.length];
    sheet('limestone',[...p,-.034],[...q,-.034],[...q,back],[...p,back],tone(stone,771+i*71));
  }

  let courses=0;
  for(let y=Y,i=0;y<H-.085;i++){
    const top=Math.min(H,y+.26+.12*rand(i*15)),across=top>10.09?[a+.15,b-.09]:[a,b];
    for(let u=across[0],j=0;u<across[1]-.07;j++){
      const v=Math.min(across[1],u+.39+.43*rand(i*83+j*31));
      let runs=[[u,v]];
      for(const q of openings){
        if(top<=q.foot-.045||y>=q.foot+q.height+.044)continue;
        const l=q.x-q.width/2-.055,r=q.x+q.width/2+.055;
        runs=runs.flatMap(([l0,r0])=>r0<=l||l0>=r?[[l0,r0]]:[[l0,Math.min(r0,l)],[Math.max(r,l0),r0]]);
      }
      const seed=27+i*271+j*55;
      for(const [l,r] of runs)if(r-l>.085){
        const p=[[l+.020,y+.010],[r-.019,y+.014],[r,y+.057],[r-.014,top-.020],[l+.016,top-.013],[l,top-.057]];
        solid('limestone',p,back-.061,back+.026+.020*rand(seed),tone(stone,seed));courses++;
      }
      u=v+.012;
    }
    y=top+.011;
  }
  for(const [i,q] of openings.entries()){
    const l=q.x-q.width/2,r=q.x+q.width/2,head=q.foot+q.height;
    solid('oak',rect(l,q.foot,r,head),-.553,-.49,tone('#373731',i*97));
    for(const x of [l,r])box('limestone',x,(q.foot+head)*.5,.21,.118,q.height+.045,.66,tone(stone,x*71+i));
    for(let row=0;row<7;row++){
      const y=q.foot+(row+.55)*q.height/7;
      d.add('oak',new T.BoxGeometry(q.width-.095,.058,.146).rotateX(-.40).translate(q.x,y,.020),tone(wood,row*211+i*13),t);
    }
    solid('limestone',[[l-.149,q.foot-.129],[r+.139,q.foot-.129],[r+.085,q.foot+.021],[l-.096,q.foot+.021]],-.044,.638,tone(stone,i+67));
    solid('limestone',[[l-.11,head],[r+.11,head],[r+.065,head+.156],[l-.071,head+.156]],-.052,.553,tone(stone,i+26));
  }
  // Three corbel blocks raise the stair stack off the alley. Its bronze-grey
  // tiled cap sheds water into the gutter side, not onto the service door.
  for(const x of [-2.81,-1.96,-1.12]){
    const A=[x-.195,x+.195];
    const p=z=>[[A[0],z],[A[1],z],[A[1]-.026,z+.139],[A[0]+.026,z+.139]];
    for(let j=0;j<4;j++)solid('limestone',p(3.39+j*.143),-.055,.146+.109*j,tone(stone,j*43+x*79));
  }
  const x0=-3.31,x1=-.57;
  for(let i=0;i<13;i++){
    const l=T.MathUtils.lerp(x0,x1,i/13),r=T.MathUtils.lerp(x0,x1,(i+1)/13),y=10.35+.03*rand(i*61);
    sheet('tile',[l,y,.641],[r-.008,y,.641],[r-.003,10.72,-.057],[l+.003,10.72,-.057],tone(slate,i*67));
  }
  box('oak',(x0+x1)/2,10.318,.602,x1-x0,.11,.096,tone(wood,211));
  return {openings:openings.length,courses,projection:.641,lowestAddedY:3.39,unchangedServiceDoor:true};
}

export function buildStableFootwall({d,t,w,prism,surf,side='rear'}){
  if(!((side==='rear'&&Math.abs(w-17.2)<.39)||(side==='west'&&(Math.abs(w-8.2)<.04||Math.abs(w-5)<.04))))throw Error('Stable footing donor moved');
  const {solid,box,sheet}=writer(d,t,prism,surf);
  let blocks=0;
  // This low ledge is tied into the stall jambs, not a free-standing curb.
  // The door into the stable is on the west; the rear has fixed shutters.
  const edge=w/2-.019;
  // The native wall immediately below the windows stands further forward.
  // Fit within the existing window ledge, never onto the lane.
  for(let i=0;i<5;i++){
    const y=.034+i*.177,top=y+.166;
    for(let x=-edge,j=0;x<edge-.072;j++){
      const s=i*545+j*31+187,end=Math.min(edge,x+.39+.58*rand(s));
      const v=.015+.011*rand(s+73);
      const p=[[x+v,y+.004],[end-v,y+.006],[end,y+.043],[end-.013,top-.014],[x+.018,top-.004],[x,y+.058]];
      solid('limestone',p,.129,.214+.022*rand(s+29),tone(i<2?'#827b68':'#a49a82',s,.34));blocks++;x=end+.013;
    }
  }
  const x0=-edge,x1=edge;
  for(let i=0;i<23;i++){
    const a=T.MathUtils.lerp(x0,x1,i/23),b=T.MathUtils.lerp(x0,x1,(i+1)/23)-.011;
    sheet('limestone',[a,.920,.257],[b,.920,.257],[b,.974,.139],[a,.974,.139],tone('#a49b83',i*41));
  }
  box('limestone',0,.897,.196,edge*2,.069,.108,tone('#948b74',71));
  return {side,span:w,courses:5,blocks,projection:.257,lowestY:.034,originalRearAperturesRetained:true};
}
