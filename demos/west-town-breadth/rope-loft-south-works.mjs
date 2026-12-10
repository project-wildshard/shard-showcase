import * as T from 'three';
const C=x=>new T.Color(x);
const R=k=>{const u=Math.sin(31.91*k+.346)*38945.11;return u-Math.floor(u);};
const rect=(l,b,r,t)=>[[l,b],[r,b],[r,t],[l,t]];
const hood=(x,r,y,k,a)=>[[x-r,y],[x+r,y],[x+r,k],...Array.from({length:18},(_,i)=>{const o=Math.PI*(i+1)/18;return [x+r*Math.cos(o),k+a*Math.sin(o)];})];

// A stone bearing laid across the south wall, with one high inset working
// hatch and two smaller upper lights set deeper into the same wall. The
// trade's winding apparatus and stock sit behind the original wall line.
export function ropeLoftSouth({d,t,w,h,s,prism,frontWall}){
 if(w<6||h<10)throw Error('Rope loft works outside original envelope');
 const stone=C('#a89b83'),oak=C('#51483d'),hemp=C('#9c8458'),dark=C('#403e34'),trim=C('#897b67'),iron=C('#474940');
 const p=(m,q,l,r,tint,k)=>d.add(m,prism(q,l,r),tint,t,.022,k);
 const box=(m,w,h,l,x,y,z,tint)=>d.box(m,w,h,l,x,y,z,tint,t);
 const x=-.26,r=1.47,y=3.84,k=6.32,rise=.58;
 const openings=[hood(x,r,y,k,rise),rect(-2.23,8.13,-.65,9.40),rect(.40,8.13,1.98,9.40)];
 frontWall(d,w,h,t,{...s,sets:[]},{doors:true,back:true,serviceFace:{cuts:openings}});
 p('oak',hood(x,r+.006,y-.004,k,rise+.004),-.380,-.332,dark.clone().multiplyScalar(.71),71);
 for(const sgn of [-1,1]){
  for(let j=0;j<9;j++){
   const row=.276,w0=.25+.06*R(j*21+sgn),xx=x+sgn*(r+w0*.50);
   p('limestone',[[xx-w0*.47,y+j*row+.008],[xx+w0*.49,y+j*row],[xx+w0*.5,y+j*row+row-.022],[xx-w0*.49,y+j*row+row-.013]],-.06,.163,stone.clone().multiplyScalar(.76+.32*R(j*33+sgn)),108+sgn+j*9);
  }
 }
 for(let i=0;i<17;i++){
  const a=(i+.032)*Math.PI/17,b=(i+.955)*Math.PI/17;
  const g=(t,a)=>[x+(r+a)*Math.cos(t),k+(rise+a)*Math.sin(t)];
  const f=.29+.055*R(i*23);
  p('limestone',[g(a,0),g(a,f),g(b,f),g(b,0)],-.086,i===8?.204:.145,stone.clone().lerp(trim,.21).multiplyScalar(.81+.27*R(94+i*17)),514+i);
 }
 box('limestone',3.63,.20,.51,x,y-.101,-.016,trim);
 box('oak',2.89,.122,.245,x,6.04,-.083,oak);
 box('oak',2.87,.173,.201,x,4.23,-.141,oak);
 for(let i=0;i<9;i++){
  const xx=x+(i-4)*.302;
  box('oak',.045,1.80,.098,xx,5.10,-.101,oak.clone().multiplyScalar(.81+.22*R(i)));
 }
 // Curved hanging rope loops, not rectangular art props. All sit behind
 // the guard and old façade thickness, no geometry over the street.
 for(let j=0;j<5;j++){
  const xx=x+(j-2)*.44;
  for(let i=0;i<3;i++){
   const rr=.162+.012*R(j*49+i),hh=.367+.11*R(j*7+i),oy=5.33+.08*R(j*14+i);
   const path=new T.CatmullRomCurve3(Array.from({length:24},(_,k)=>{const a=k/24*2*Math.PI;return new T.Vector3(xx+rr*Math.cos(a)+.039*Math.sin(2*a),oy+hh*Math.sin(a),-.204-i*.029+.021*Math.cos(a));}),true);
   d.add('oak',new T.TubeGeometry(path,20,.015,5,true),hemp.clone().multiplyScalar(.74+.24*R(i*41+j)),t,.014);
  }
 }
 for(const q of openings.slice(1)){
  const l=q[0][0],rr=q[2][0];
  const cx=(l+rr)/2,w0=rr-l;
  box('glass',w0+.008,1.278,.043,cx,8.764,-.260,C('#545b50'));
  for(const f of [-1,1])box('limestone',.144,1.37,.179,cx+f*(w0/2+.03),8.78,.01,trim);
  box('limestone',w0+.33,.142,.262,cx,9.455,.051,stone);
  box('limestone',w0+.32,.117,.315,cx,8.071,.036,trim);
  for(let j=0;j<4;j++)box('iron',.046,1.28,.061,l+(j+.5)*w0/4,8.77,-.108,iron);
  box('oak',w0,.071,.076,cx,8.81,-.141,oak);
 }
 for(const side of [-1,1]){
  const xx=side*(w*.5-.244);
  for(let j=0;j<23;j++){
   const yy=.18+j*.431,ww=.23+.071*R(j+side*5);
   p('limestone',[[xx-ww,yy+.009],[xx+ww,yy+.027],[xx+ww*.93,yy+.381],[xx-ww*.85,yy+.392]],-.035,.065+.027*R(j*3+side),trim.clone().multiplyScalar(.81+.27*R(j*71+side)),901+j*7+side);
  }
 }
 return {originalDoor:[0,.048,1.8,2.64],workersHatch:1,atticLights:2,handedRopeLoops:15,recessedStock:true,maxProjection:.239,originalRoofAndFloor:true};
}
