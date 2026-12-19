import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {texture} from './materials.mjs';

const cx=-1.55, head=-2.04, foot=.64, top=.493;
const G=(x,d)=>Math.exp(-((x/d)**2));
const S=(a,b,x)=>{let t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t);};
const TENT=(x,w)=>Math.max(0,1-Math.abs(x)/w);
const UV=(u,v)=>[2*u-1,v];

// The four cut patterns have the same mattress and floor footprint. Each
// describes a different physical edge and fold construction, not a morph.
const drapes=[
 (u,v)=>{
  const [a,t]=UV(u,v),x=a*(.600+.045*t)+.020*Math.sin(5*t);
  const z=-1.55+2.20*t+.086*a+.035*TENT(a+.69,.48)*S(.72,1,t);
  const slope=S(.542,.649,Math.abs(x));
  const crease=TENT(a-(.65-.92*t),.35)*TENT(t-.62,.47);
  const counter=TENT(a+.57-.46*t,.29)*TENT(t-.42,.44);
  const tension=.033*TENT(t-.73-.19*a,.075)*TENT(a+.05,1)-.018*TENT(t-.75-.19*a,.039)*TENT(a+.05,1);
  return [cx+x,top+.041+.080*crease+.067*counter+tension+.036*TENT(t-(.12-.067*a),.078)-.188*slope-.17*S(.57,.75,z)*(1-.5*slope),z];
 },
 (u,v)=>{
  const [a,t]=UV(u,v),x=a*(.627+.034*Math.cos(t*6.2))+.012*Math.sin(7*t);
  const z=-1.60+2.31*t+.042*Math.sin(4*a+.9)*S(.66,1,t);
  const slope=S(.542,.655,Math.abs(x));
  const lobes=(.035+.034*Math.cos(2.8*a-7*t)+.028*G(t-.55,.19))*G(a+.05,.85);
  const waves=.019*Math.sin(25*t+5*a)*slope;
  const folds=.071*G(a-(-.22+.50*t+.11*Math.sin(7*t)),.16)*G(t-.53,.26)
    +.053*G(t-.59-.20*a,.072)*G(a+.24,.56)
    -.035*G(t-.63-.22*a,.054)*G(a+.18,.67)
    +.057*G(t-.27-.093*a,.037)*G(a-.24,.66);
  return [cx+x,top+.073+lobes+folds+.060*G(t-(.20+.05*a),.074)-.24*slope-.168*S(.57,.76,z)*(1-.5*slope)+waves,z];
 },
 (u,v)=>{
  const [a,t]=UV(u,v),x=a*(.558+.045*t)+.018*Math.sin(4*t);
  const z=-1.41+2.094*t+.047*Math.sin(3*a)*S(.50,1,t);
  const slope=S(.541,.612,Math.abs(x)), phase=(u*7+t*9),other=(u*7-t*9);
  const quilt=.013*(1-Math.pow(Math.abs(Math.cos(Math.PI*phase)*Math.cos(Math.PI*other)),3));
  const curl=.071*G(t-(.18+.08*a),.060)*G(a-.26,.87)+.041*G(t-.38+.16*a,.076)*G(a+.19,.61)-.020*G(t-.47+.16*a,.037)*G(a+.19,.61);
  return [cx+x,top+.040+quilt+curl+.037*G(t-.61-.17*a,.088)-.155*slope-.143*S(.58,.74,z)*(1-.4*slope),z];
 },
 (u,v)=>{
  const [a,t]=UV(u,v),x=a*(.58+.048*TENT(t-.86,.38))+.015*t;
  const z=-1.53+2.223*t+(.055*a-.048*TENT(a+.58,.38))*S(.64,1,t);
  const slope=S(.543,.618,Math.abs(x));const wide=TENT(a-.47+.74*t,.59)*TENT(t-.61,.42);
  const returnFold=TENT(t-.74-.10*a,.103)*TENT(a+.1,1.02);
  const tuck=TENT(a+.45-.39*t,.25)*TENT(t-.35,.295);
  return [cx+x,top+.028+.102*wide+.071*returnFold+.052*tuck+.036*TENT(t-.095,.057)-.19*slope-.186*S(.58,.725,z)*(1-.42*slope),z];
 }
];

export function buildStudyBed(T,room,i,p){
 const bed=new T.Group();bed.name=['Urban steel daybed','Crafted oak bed','Lavender bentwood bed','Cel timber bed'][i];room.add(bed);
 const mat=(color,roughness=.8,x={})=>new T.MeshStandardMaterial({color,roughness,...x});
 const mesh=(n,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.name=n;o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;bed.add(o);return o;};
 const b=(n,w,h,d,x,y,z,m,r=.006)=>mesh(n,new RoundedBoxGeometry(w,h,d,2,Math.min(w/3,h/3,d/3,r)),m,x,y,z);
 const draw=(n,list,r,m,loop=false)=>mesh(n,new T.TubeGeometry(new T.CatmullRomCurve3(list.map(a=>new T.Vector3(...a)),loop,'centripetal'),Math.max(8,list.length*2),r,6,loop),m);
 const clothMap=texture('cloth',128);clothMap.repeat.set(i===1?9:5,i===1?11:7);
 const cloth=mat(0xffffff,[.90,.94,.88,.99][i],{vertexColors:true,side:T.DoubleSide,map:i===3?null:clothMap,bumpMap:i===1?clothMap:null,bumpScale:.0011});
 const linen=mat(0xe9dbc5,.95,{map:i===3?null:clothMap});
 const coloredLinen=mat(new T.Color(p.duvet).lerp(new T.Color(0xb1a4c5),i===2?.50:.28),.91,{map:i===3?null:clothMap});
 const grain=texture('oak',128),oak=mat(p.wood,.74,{map:i===3?null:grain}),core=mat([0x29364e,0x865638,0xa88769,0x91613d][i],.72);
 const dark=mat([0x263342,0x514139,0x62536b,0x354261][i],.92);
 b('Seamed mattress with fitted cotton',1.105,.166,2.53,cx,top-.083,(head+foot)/2,linen,.056);
 b('Bed deck',1.124,.072,2.575,cx,.286,(head+foot)/2,core,.017);
 if(i===0){
  for(const z of [head+.03,foot-.09]){
   for(const x of [cx-.54,cx+.54])b('Square painted steel support',.052,.32,.056,x,.17,z,core,.004);
   b('Frame in open square tube',1.13,.032,.047,cx,.245,z,core,.004);
  }
  b('Upholstered dark padded headrest',1.118,.355,.084,cx,.628,head-.035,dark,.032);
  for(const x of [cx-.3,cx,cx+.3])b('Divided padded headrest panel',.288,.303,.030,x,.634,head+.006,core,.014);
 }else if(i===1){
  for(const x of [cx-.52,cx+.52])for(const z of [head+.07,foot-.04])b('Crafted heavy eased post',.092,z<0?.832:.449,.094,x,z<0?.416:.224,z,oak,.023);
  b('Inset oak head end panel',.999,.362,.074,cx,.588,head+.027,oak,.024);
  b('Curved handrail atop the oak head',1.155,.083,.091,cx,.791,head+.028,oak,.029);
  b('Full rail under the quilt foot',1.16,.152,.065,cx,.296,foot-.040,oak,.023);
 }else if(i===2){
  for(const x of [cx-.507,cx+.507])for(const z of [head+.09,foot-.09])b('Birch tapered-looking platform leg',.057,.28,.056,x,.138,z,oak,.016);
  const crown=x=>.648+.232*Math.sin(Math.PI*(x-(cx-.55))/1.1)**.83;
  draw('Continuous arch of bent birch',Array.from({length:20},(_,n)=>{const x=cx-.55+1.10*n/19;return [x,crown(x),head-.02];}),.027,oak);
  for(let j=0;j<9;j++){
   const x=cx-.52+j*.13;
   draw('Spindle under bentwood arch',[[x,.332,head-.02],[x+.013,(.332+crown(x))/2,head-.015],[x,crown(x),head-.02]],.012,oak);
  }
  b('Thin shaped wood side rail',.047,.085,2.59,cx+.55,.283,(head+foot)/2,oak,.01);
 }else{
  for(const x of [cx-.544,cx+.544])for(const z of [head+.086,foot-.03])b('Cel squared bed corner post',.063,z<0?.774:.286,.060,x,z<0?.387:.143,z,oak,.006);
  b('Graphic square top rail',1.143,.131,.062,cx,.714,head+.051,oak,.005);
  b('Cel foot-facing geometric rail',1.137,.127,.057,cx,.265,foot-.018,oak,.003);
 }
 const meshSurface=(name,cols,rows,pos,dye,m)=>{
  const points=[],uv=[],colors=[],idx=[];
  for(let y=0;y<=rows;y++)for(let x=0;x<=cols;x++){
   const u=x/cols,v=y/rows,q=pos(u,v);points.push(...q);uv.push(u,v);
   if(dye)colors.push(...dye(u,v).toArray());
   if(x<cols&&y<rows){const j=x+y*(cols+1);idx.push(j,j+cols+1,j+1,j+1,j+cols+1,j+cols+2);}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setIndex(idx);
  if(dye)g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();return mesh(name,g,m);
 };
 const blue=new T.Color(p.duvet),ivory=new T.Color(i===2?0xe1d6dc:0xf3e4bd),dr=drapes[i];
 const paint=(u,v)=>{
  const c=blue.clone(),edge=Math.min(u,1-u),a=2*u-1;
  if(i===0){
   const route=v+.27*Math.abs(a-.06)+.029*a;
   c.multiplyScalar(.87+.23*S(.43,.47,(route*6)%1));c.lerp(ivory,.82*(1-S(.017,.024,Math.abs(u-.90))));
  }else if(i===1){
   c.multiplyScalar(1.05+.065*Math.sin(u*55)+.043*Math.sin(v*80));
   c.lerp(ivory,.22*(1-S(.010,.026,Math.abs(v-.82))));
  }else if(i===2){
   const stitch=Math.min(Math.abs((u*7+v*9)%1-.5),Math.abs((u*7+17-v*9)%1-.5));
   c.lerp(ivory,.12+.24*(1-S(.023,.065,stitch)));
  }else{
   c.lerp(ivory,.91*(1-S(.018,.029,Math.abs(u-.895))));
   c.lerp(ivory,.96*(1-S(.010,.017,Math.abs(u-.951))));
   c.multiplyScalar(v>.759?.95:1.06);
  }
  const headTurn=[.102,.243,.151,.090][i]+.042*a;
  return c.lerp(ivory,(1-S(headTurn-.015,headTurn+.012,v))*.96).multiplyScalar(.94+.06*S(0,.028,edge));
 };
 const detail=[[30,45],[66,77],[64,73],[29,45]][i];
 meshSurface(['Origami diagonal-cut duvet','Spread down comforter','Tufted diamond hand quilt','Angular inked cotton blanket'][i],...detail,dr,paint,cloth);
 const border=[];
 for(let j=0;j<33;j++)border.push(dr(j/32,0));
 for(let j=1;j<40;j++)border.push(dr(1,j/40));
 for(let j=32;j>=0;j--)border.push(dr(j/32,1));
 for(let j=39;j>0;j--)border.push(dr(0,j/40));
 draw('Weight-bearing folded duvet hem',border,[.0035,.0065,.0042,.0038][i],dark,true);
 if(i===1||i===2){
  const tint=mat(i===1?0xc0b788:0xcbbdd0,.92,{map:clothMap,side:T.DoubleSide});
  const runner=(u,v)=>{const q=dr(.015+.973*u,(i===1?.775:.678)+v*(i===1?.175:.221)+.036*(u-.5));q[1]+=.012+.010*G(v-.19,.14)*Math.sin(13*u)**2;return q;};
  meshSurface(i===1?'Warm separate folded woven bed runner':'Lavender separate folded throw',40,26,runner,null,tint);
  for(const v of [0,1])draw('Outside seam of folded throw',Array.from({length:33},(_,u)=>runner(u/32,v)),.0045,tint);
 }
 const positions=[
 [[-.23,-1.796,.565,.331,.08,.035], [.204,-1.754,.454,.317,-.23,.061]],
 [[-.18,-1.791,.638,.357,-.085,.037],[.242,-1.753,.430,.365,.185,.082]],
 [[-.195,-1.737,.572,.410,-.165,.046],[.192,-1.784,.447,.311,.14,.069]],
 [[-.215,-1.775,.540,.351,.18,.033],[.201,-1.752,.479,.348,-.13,.063]]
 ][i];
 positions.forEach(([x,z,w,d,rot,loft],j)=>{
  const c=Math.cos(rot),s=Math.sin(rot),m=j?coloredLinen:linen;
  const xy=(u,t,sign)=>{
   const a=u*Math.PI*2,k=1-t;
   const square=x=>Math.sign(x)*Math.abs(x)**[.34,.48,.63,.31][i];
   const rx=k*square(Math.cos(a))*w/2,rz=k*square(Math.sin(a))*d/2;
   const puff=[.061,.078,.068,.053][i]*(1-k*k)**.49;
   return [cx+x+c*rx-s*rz,top+loft+sign*puff+(j?.006:-.004)*Math.sin(3*a)*k**4,z+s*rx+c*rz];
  };
  meshSurface('Filled and seamed pillow top',40,16,(u,v)=>xy(u,v,1),null,m);
  meshSurface('Filled and seamed pillow underside',40,16,(u,v)=>{const q=xy(1-u,v,-1);q[1]=Math.max(top+.001,q[1]);return q;},null,m);
  draw('Bound pillow seam',Array.from({length:40},(_,u)=>xy(u/40,0,1)),.0022,j?dark:linen,true);
 });
 return bed;
}
