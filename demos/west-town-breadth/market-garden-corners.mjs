import * as T from 'three';
import {drafter,surf,prism} from './rebuilt-block.mjs';
const C=x=>new T.Color(x),V=(...a)=>new T.Vector3(...a);
const R=k=>{const n=Math.sin(k*57.86+8.977)*49227.71;return n-Math.floor(n);};
const color=(c,k,v=.28)=>c.clone().multiplyScalar(1-v*.47+v*R(k));
const points=a=>a.map(p=>new T.Vector2(...p));

function produceCounter(d,t,u,n){
 const oak=C('#725743'),end=C('#4d4436'),cloth=C(n%2?'#9f5e46':'#98784b'),flax=C('#ae936a'),iron=C('#514b3e');
 const box=(m,w,h,p,x,y,z,c,k)=>d.add(m,new T.BoxGeometry(w,h,p).translate(x,y,z),color(c,k),t,.016,k);
 const H=1.218,lo=u-.80,hi=u+.80,z=-.408,front=.205;
 // The stall tops nest into the actual vaulted recesses. There is no
 // foot in the existing west pedestrian lane and no false entrance.
 for(let j=0;j<6;j++)box('oak',hi-lo,.083,.087,u,H,z+(j+.5)*(front-z)/6,oak,607+n*153+j*43);
 const poly=[[lo+.023,H-.05],[hi-.020,H-.05],[hi-.071,H-.193],[lo+.071,H-.193]];
 d.add('oak',prism(poly,front-.118,front+.028),end,t,.023,n*343);
 for(const a of [-1,1]){
  const x=u+a*.62;
  d.bar('oak',[x,.515,-.198],[x,H-.079,.128],.107,.102,end,t);
  box('iron',.15,.114,.085,x,1.097,.226,iron,157+n*29+a);
 }
 const w=n===1?.41:.53,x0=u+(n%2?.16:-.30)-w*.5;
 for(let m=0;m<9;m++){
  const x=x0+w*m/9,x2=x0+w*(m+1)/9,y=H+.051;
  d.add('linen',surf([x,y,-.397,x2,y,-.397,x,y,.210,x2,y,.210],[0,2,1,2,3,1]),m===1||m===7?flax:cloth,t,.012,m*117+n*617);
  const a=y-.26-.034*Math.sin(m*.84+n),b=y-.26-.034*Math.sin((m+1)*.84+n);
  d.add('linen',surf([x,y,.214,x2,y,.214,x,a,.239,x2,b,.239],[0,2,1,2,3,1]),color(m===1||m===7?flax:cloth,m+n*337),t,.013,m*53+n*771);
 }
 const crop=n===3?['#65744b','#798052','#ae9c5b']:n===2?['#a79b66','#ae8d57','#856b4a']:['#994d35','#b67744','#a8673d'];
 const bowl=[[-.43,.229],[-.018,.215],[.485,.258]];
 for(const [i,[x,r]] of bowl.entries()){
  const base=H+.047,n0=n*517+i*131,U=u+x,B=.136+.03*R(n0);
  const tray=new T.LatheGeometry(points([[.010,0],[r*.76,0],[r*.91,.021],[r,B*.82],[r+.008,B],[r-.012,B+.008],[r-.034,B-.013],[r*.74,.030]]),24).translate(U,base,-.115);
  d.add('linen',tray,color(C('#a6906a'),n0),t,.036,n0);
  for(let j=0;j<3;j++){
   const y=base+B*(.46+j*.26),rad=r*(.90+j*.027);
   d.add('linen',new T.TorusGeometry(rad,.010,5,22).rotateX(Math.PI/2).translate(U,y,-.115),color(C('#917b57'),n0+j),t,.023,n0+j*39);
  }
  for(let j=0;j<15;j++){
   const k=n0+j*179,a=j*2.39996,r0=(r-.050)*Math.sqrt(j/16),rad=.043+.023*R(k+167);
   const g=new T.SphereGeometry(rad,8,5).scale(1,.82+.52*R(k+81),.79+.31*R(k+1)).rotateZ((R(k+42)-.5)*.53)
    .translate(U+Math.cos(a)*r0,base+B+.011+R(k+7)*.074,-.115+Math.sin(a)*r0);
   d.add('bed',g,color(C(crop[(j+i)%3]),k,.35),t,.017,k);
  }
 }
 return {u,produce:45,projection:front+.028,feetInStreet:0};
}

function trellis(d,t,floorY,u,v,seed,height,mass){
 const p=V(u,.61,v).applyMatrix4(t),g=floorY(p.x,p.z);
 if(g===null||g<-.065||g>.16)throw Error('Trellis seat unsupported '+p.toArray());
 const clay=C('#a08268'),end=C('#6f644f'),stake=C('#554c3c'),bark=C('#60523a');
 const leaf=['#5b724c','#718157','#495d49','#8c8b55','#7e875f'].map(C);
 d.add('tile',new T.LatheGeometry(points([[.27,g+.014],[.31,g+.055],[.323,g+.187],[.41,g+.471],[.427,g+.519],[.39,g+.578],[.349,g+.579],[.337,g+.525],[.31,g+.479]]),26).translate(u,0,v),clay,t,.037,seed);
 d.add('bed',new T.CircleGeometry(.348,25).rotateX(-Math.PI/2).translate(u,g+.506,v),C('#534638'),t,.036,seed+11);
 for(let j=0;j<3;j++){
  const x=u+(j-1)*.25;
  d.bar('oak',[x,g+.42,v-.091],[x+(j-1)*.12,g+height,v-.190],.050,.046,stake,t);
 }
 for(let j=0;j<5;j++){
  const y=g+.86+(height-.82)*j/5,w=.39+.29*j/5;
  d.bar('oak',[u-w,y,v-.126],[u+w,y+.016,v-.144],.035,.045,end,t);
 }
 const tips=[];
 for(let j=0;j<7;j++){
  const k=seed+j*87,a=(j>=4?-1:1)*(.13+.43*R(k+6)),h=height*(.64+.38*R(k+13));
  const nodes=[[u+(j-3)*.046,g+.52,v],
   [u+a*.51,g+h*.40,v+.028],[u+a*.46+.078*Math.sin(k),g+h*.68,v-.037],[u+a*.83,g+h,v-.107]];
  const curve=new T.CatmullRomCurve3(nodes.map(a=>V(...a)));
  d.add('oak',new T.TubeGeometry(curve,12,.021-R(k)*.011,6,false),color(bark,k),t,.027,k);
  for(let z=0;z<31;z++){
   const v0=k+z*97,A=z*2.39996+.7*R(v0),P=curve.getPoint(.12+.86*R(v0+11));
   const r=mass*(.045+.245*R(v0+38)),x=P.x+r*Math.cos(A),y=P.y+(R(v0+111)-.48)*.23,z0=P.z+r*.49*Math.sin(A)+.114;
   if(z%4===1)d.bar('oak',P.toArray(),[x,y,z0],.011,.010,bark,t);
   tips.push([x,y,z0,A,v0]);
  }
 }
 for(const [x,y,z,A,k] of tips){
  const s=.091+.081*R(k+77),cs=Math.cos(A),sn=Math.sin(A),w=s*(.35+.22*R(k+137));
  const a=[x-s*cs,y-s*sn,z-.033],b=[x-w*sn,y+w*cs,z],c=[x+s*cs,y+s*sn,z+.063],e=[x+w*sn,y-w*cs,z],q=[x,y,z+.019];
  const idx=[0,3,4,3,2,4,2,1,4,1,0,4],p=[a,b,c,e,q].flat(),tone=color(leaf[Math.floor(R(k+451)*5)],k,.34);
  d.add('bed',surf(p,idx),tone,t,.018,k);
  d.add('bed',surf(p,idx.map((_,i)=>idx[i-i%3+2-i%3])),tone.clone().multiplyScalar(.77),t,.018,k+1);
  if(R(k+167)<.127){
   for(let j=0;j<5;j++){
    const a=j*Math.PI*2/5,r=.032;
    const geo=new T.SphereGeometry(.035,6,3).scale(1,.78,.55).translate(x+r*Math.cos(a),y+r*Math.sin(a),z+.014);
    d.add('bed',geo,color(C(seed%2?'#bfa581':'#b78f83'),k+j,.27),t,.022,k+j);
   }
  }
 }
 return {center:[p.x,g,p.z],leafCount:tips.length,upperHeight:height,keepsDoorsClear:true};
}

export function buildMarketGardenCorners({scene,lots,floorY}){
 const a=lots[34],b=lots[40];
 if(a.x0!==-91||a.z0!==36||b.x1!==-42||b.z0!==47.5)throw Error('Market or garden frontage drifted');
 const d=drafter(),g=new T.Group();g.name='Produce counters and tended Range garden corner';
 const m=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(-90.60,0,41.25);
 const n=new T.Matrix4().makeRotationY(Math.PI).setPosition(-51,0,47.90);
 const e=new T.Matrix4().makeRotationY(Math.PI/2).setPosition(-42.40,0,53.25);
 const counters=[-3.56,-1.19,1.19,3.56].map((x,i)=>produceCounter(d,m,x,i));
 // Asymmetric planters frame the blind corner, never the central north
 // door or the pair of doors through the east wall.
 const green=[
  trellis(d,n,floorY,-7.47,.455,771,3.11,1.0),
  trellis(d,n,floorY,-6.33,.515,912,2.46,.84),
  trellis(d,e,floorY,4.89,.535,661,2.96,.89),
  trellis(d,e,floorY,-4.82,.490,519,3.26,1.06),
 ];
 const meshes=d.attach(g);scene.add(g);
 return {lot35:{counters},lot41:{trellises:green},triangles:Object.values(meshes).reduce((a,b)=>a+b,0),nativeCollisionChanged:false};
}
