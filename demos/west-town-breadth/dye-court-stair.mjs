import * as T from 'three';

const C=h=>new T.Color(h),V=([a,b])=>new T.Vector2(a,b);
const rnd=k=>{const a=Math.sin(k*71.613+12.9)*35157.76;return a-Math.floor(a);};
const rect=(a,b,l,h)=>[[a,l],[b,l],[b,h],[a,h]];
function chapel({x,w,y,h}){
 return [[x-w,y],[x+w,y],[x+w,y+h-.27],[x+w*.61,y+h],[x-w*.61,y+h],[x-w,y+h-.27]];
}
function wall(d,t,x0,x1,y0,y1,z,slots,c,mat){
 const p=new T.Shape(rect(x0,x1,y0,y1).map(V));
 for(const slot of slots)p.holes.push(new T.Path(chapel(slot).map(V)));
 d.add(mat,new T.ExtrudeGeometry(p,{depth:.454,bevelEnabled:false}).translate(0,0,z-.454),c,t,.013);
}
export function buildDyeCourtStair({d,t,w,h,s,frontWall,prism,surf}){
 const start=3.28,offset=-.17;
 frontWall(d,w,start,t,{...s,sets:[]},{doors:true});
 const rock=C('#a19479'),lime=C('#a69a83'),warm=C('#b09c7f'),timber=C('#615443'),glaze=C('#586963'),dark=C('#44483e'),lead=C('#6b6e5f');
 const slots=[
  {x:-w*.338,y:4.32,w:.70,h:1.40},
  {x:-w*.334,y:6.97,w:.53,h:1.26},
  {x:offset,y:3.96,w:1.11,h:3.03,tall:true},
  {x:w*.309,y:4.60,w:.83,h:1.48},
  {x:w*.300,y:7.18,w:.56,h:1.03},
 ];
 const p=(m,poly,a,b,k)=>d.add(m,prism(poly,a,b),k,t,.021);
 const bx=(m,u,y,z,a,b,c,k)=>d.box(m,a,b,c,u,y,z,k,t);
 const lo=-w*.5,hi=w*.5,edges=[lo,-1.79,1.58,hi],faces=[-.072,.174,-.045];
 for(let i=0;i<3;i++){
  const a=edges[i],b=edges[i+1],z=faces[i],selected=slots.filter(q=>q.x>a&&q.x<b);
  if(selected.some(q=>q.x-q.w<a+.084||q.x+q.w>b-.084))throw Error('Dye court aperture straddles stepped wall');
  wall(d,t,a,b,start,h,z,selected,i===1?warm:lime,i===1?'limestone':'plaster');
  for(const y of [3.41,7.89,h-.14])bx(i===1?'limestone':'oak',(a+b)*.5,y,z+.036,b-a+.027,.146+(y===3.41?.041:0),.196,i===1?rock:timber);
 }
 let glazing=0,louvres=0;
 for(const [i,q] of slots.entries()){
  const {x,y,w,h,tall}=q,j=edges.findIndex(a=>a>x)-1,z=faces[j];
  bx('oak',x,y+h*.49,z-.454,w*2+.21,h+.143,.129,dark);
  p(tall?'glass':'oak',chapel(q),z-.398,z-.353,tall?glaze.clone().multiplyScalar(.75):dark);
  for(const s0 of [-1,1]){
   for(let row=0;row<7;row++){
    const c=(h-.27)/7;
    bx('limestone',x+s0*(w+.064),y+(row+.5)*c,z+.025,.147+(row%2)*.022,c-.016,.19,
     rock.clone().lerp(warm,.19+.40*rnd(i*113+row+s0)));
   }
   d.bar('limestone',[x+s0*(w+.059),y+h-.251,z+.038],[x+s0*(w*.60),y+h+.048,z+.035],.14,.17,rock,t);
  }
  bx('limestone',x,y-.061,z+.076,2*w+.292,.133,.243,rock);
  bx('limestone',x,y+h+.064,z+.049,1.31*w+.188,.141,.212,rock);
  if(tall){
   // A large stair lantern makes the vertical circulation leg distinct
   // from the neighbouring broad, horizontal drying gallery.
   for(let r=0;r<5;r++)for(let c=0;c<4;c++){
    const wide=(r===4?.92:1)*w*.46,u=x+(c-1.5)*wide;
    const tint=glaze.clone().lerp(warm,.12+.38*rnd(r*93+c*117)).multiplyScalar(.78+.27*rnd(r*227+c));
    bx('glazedLoft',u,y+.24+(r+.5)*.49,z-.224,wide-.049,.418,.037,tint);glazing++;
   }
   for(const u of [-.52,0,.52])bx('oak',x+u*w,y+h*.474,z-.176,.067,h*.889,.084,timber);
   for(const f of [.21,.41,.61,.81])bx('oak',x,y+f*h,z-.166,w*1.90,.044,.077,timber);
  }else{
   for(let k=0;k<8;k++){
    d.add('oak',new T.BoxGeometry(2*w-.093,.045,.124).rotateX(-.46)
      .translate(x,y+.065+(h-.36)*k/8,z-.197),timber.clone().multiplyScalar(.76+.30*rnd(i*19+k*41)),t,.023);
    louvres++;
   }
  }
 }
 // A shaped drip above the central bay joins the rough rendered shell
 // instead of another grid of trim pieces.
 d.add('tile',surf([-1.84,8.18,.160,1.61,8.17,.160,-1.84,7.93,.301,1.61,7.918,.301],[0,2,1,1,2,3]),lead,t,.02);
 for(const x of [-1.67,1.47])d.bar('limestone',[x,3.31,.050],[x,3.73,.220],.184,.183,rock,t);
 return {lot:35,face:'south',steppedFaces:3,lanternPanes:glazing,louvres,originalLowerDoor:true,roofKept:true,maxProjection:.36};
}
