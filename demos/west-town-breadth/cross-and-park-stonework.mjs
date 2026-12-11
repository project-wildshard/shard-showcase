import * as T from 'three';
import {drafter,prism,surf} from './rebuilt-block.mjs';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';

const C=s=>new T.Color(s), V=(...p)=>new T.Vector3(...p), mix=T.MathUtils.lerp;
const R=k=>{const a=Math.sin(k*87.917+.785)*39746.33;return a-Math.floor(a);};
const smooth=T.MathUtils.smoothstep;
const floor=(f,x,z)=>{const y=f(x,z);return y!=null&&y>=-.087&&y<=.222?y:null;};

// Broad flagstone spines are traced as two different plans. Cross Lane
// follows the old traffic line; at the gate the courses widen into a landing fan.
const cross=z=>-95.36+.80*Math.tanh((z-4.8)/7.2)+.16*Math.sin((z+8)*.21);
const park=z=>-95+.30*smooth(z,60,70)+.91*smooth(z,67,76);
const plans=[
 {id:'Cross Lane north/south stormwater spine',z:[-20.2,18.9],x:cross,b:[-3.18,2.66],salt:43,tones:['#8a806d','#a29a83','#6b6456'],maxLift:.057,rows:[.38,.69]},
 {id:'Park Gate footway landing fan',z:[52.86,69.72],x:park,b:[-4.42,4.44],salt:73,tones:['#948975','#afa385','#6f6652'],maxLift:.066,rows:[.42,.80]}
];
function street(d,p,ground){
 const [lo,hi]=p.z,[left,right]=p.b,[base,pale,grout]=p.tones.map(C);
 const y=(x,z)=>floor(ground,x,z);
 let count=0,drain=0,bed=0,n=0,missing=0,samples=0,max=0;
 const all=[];
 for(let z=lo;z<hi-.13;n++){
  const k=p.salt*31+n*113, end=Math.min(hi,z+mix(...p.rows,R(k))),m=(z+end)*.5;
  const flare=smooth(m,lo,lo+2.50)*(1-smooth(m,hi-3.7,hi));
  const mid=p.x(m);
  const L=left*(.29+.71*flare),H=right*(.33+.67*flare);
  const lanes=p.salt===43?[[L,-.155,false],[-.155,.135,true],[.135,H,false]]:
    [[L,-2.12,false],[-2.12,2.07,false],[2.07,H,false]];
  for(const [j,[start,stop,channel]] of lanes.entries()){
   if(stop-start<.16)continue;
   for(let x=start,i=0;x<stop-.085;i++){
    const t=k*11+j*797+i*37;
    const b=Math.min(stop,x+(channel?stop-start:.32+.65*R(t)+((n%2&&i===0)?.20:0)));
    const translate=(u,v)=>[p.x(v)+u,v];
    const q=[translate(x,z),translate(b,z),translate(x,end),translate(b,end)];
    const ys=q.map(([a,b_])=>y(a,b_));samples+=4;
    if(ys.some(a=>a===null)||Math.max(...ys)-Math.min(...ys)>.079){missing++;x=b;continue;}
    const [X0,X1,X2,X3]=q.map(v=>v[0]);
    const sink=(channel?.021:p.maxLift-.027)*(.58+.42*flare);
    if(flare>.23){
     d.add('road',surf(q.flatMap(([x,z],i)=>[x,ys[i]+sink,z]),[0,2,1,1,2,3]),
      grout.clone().lerp(base,.31+.16*R(t+15)).multiplyScalar(.93+.18*R(t+66)),null,.017);bed++;
    }
    const rise=(channel?.037:p.maxLift-.003)*(.67+.33*flare);
    const a=Math.max(Math.min(X0,X2),mid+x-.042)+.012,
      zf=z+.010, u=Math.min(Math.max(X1,X3),mid+b+.038)-.011, ze=end-.011;
    const color=base.clone().lerp(pale,(p.salt===73?.22:.14)+.35*R(t+2))
      .lerp(grout,channel?.64:.15+.16*R(t+52)).multiplyScalar(.87+.24*R(t+7));
    if(u-a>.093&&ze-zf>.09&&fitStoneToGround(d,chippedCorners(a,u,zf,ze,t),y,rise,color,t,'road')){
     if(channel)drain++;else count++; max=Math.max(max,rise);
    }else missing++;
    x=b;
   }
  }
  if(n%5===2)for(const u of [-.65,0,.65]){
   const x=mid+(u<0?Math.abs(L):H)*u,h=y(x,m);
   if(h!==null)all.push([x,h,m]);
  }
  z=end;
 }
 if(count<125||all.length<12||p.salt===43&&drain<30)throw Error('Street bedding not supported '+[p.id,count,drain,all.length]);
 return {id:p.id,flags:count,drain,bed,samples,missing,maximumRenderLift:+max.toFixed(4),support:all};
}

function gateButtresses(d,ground){
 const ash=C('#978d78'),warm=C('#aaa187'),shadow=C('#716857'),proof=[];
 // Each buttress is bonded back into the existing curtain and retracts at
 // every higher bed. Never enter the original 12.2 m arch mouth.
 for(const side of [-1,1])for(const end of [-1,1]){
  const sign=side*end, x=-95+side*6.12,front=60+end*.803,
   m=new T.Matrix4().makeRotationY(end>0?0:Math.PI).setPosition(x,0,front);
  const wx=u=>x+side*u,wz=v=>front+end*v;
  const points=[[.25,.12],[1.15,.22],[1.89,.27],[.21,.61],[1.63,.66]].map(([u,v])=>[wx(u),ground(wx(u),wz(v)),wz(v)]);
  const supporting=points.filter(([,y])=>y!==null&&y>=-.09&&y<=.25);
  if(supporting.length<3)throw Error('Park pier footing unsupported '+JSON.stringify(points));
  const h=Math.min(...supporting.map(v=>v[1]))-.028;
  // The town-side stones seat beside existing raised house plinths.
  const outwardScale=end>0?1:.64;
  const cut=(lo,hi,y,k,d0,d1,stone)=>{
   const p=[[lo+.019,y+.012],[hi-.024,y+.006],[hi,y+.074],[hi-.022,k-.021],[lo+.026,k-.016],[lo,k-.057]].map(([x,y])=>[x*sign,y]);
   if(sign<0)p.reverse();
   d.add('limestone',prism(p,d0,d1*outwardScale),stone,m,.022);
  };
  const tiers=[[-.012,2.07,h,.285,.18,.79],[.012,1.97,.276,.533,.10,.68],[.042,1.76,.523,.804,-.16,.53],
   [.061,1.58,.794,1.108,-.18,.45],[.075,1.44,1.098,1.425,-.18,.37],[.080,1.26,1.415,1.737,-.21,.29],
   [.090,1.10,1.727,2.052,-.21,.22],[.102,.96,2.040,2.374,-.24,.16],[.118,.83,2.366,2.635,-.24,.105]];
  let stones=0;
  for(const [j,[a,b,y,t,d0,d1]] of tiers.entries()){
   const at=a+(b-a)*(.47+.20*R(j*717+end*67+side*311));
   const edges=b-a>.92?[[a,at-.008],[at+.008,b]]:[[a,b]];
   for(const [i,[lo,hi]] of edges.entries()){
    cut(lo,hi,y,t,d0,d1-.024*R(j*15+end+i),ash.clone().lerp(j<2?shadow:warm,.13+.44*R(j*721+end+side*211+i)).multiplyScalar(.91+.18*R(j*23+i)));
    stones++;
   }
  }
  proof.push({side,end,stones,footing:supporting,raisedOriginalSamples:points.length-supporting.length,innerOffset:6.108,maximumProjection:.79*outwardScale});
 }
 return proof;
}

export function fitCrossAndParkStonework({scene,floorY}){
 const road=drafter(),wall=drafter(),root=new T.Group(),piers=new T.Group();
 root.name='Cross Lane and Park Gate fitted street and drain courses';
 piers.name='Park Gate bonded batter at the four curtain faces';
 const streets=plans.map(p=>street(road,p,floorY));
 const buttresses=gateButtresses(wall,floorY);
 const batches=road.attach(root),wingBatches=wall.attach(piers);
 scene.add(root,piers);
 return {streets,buttresses,batches,wingBatches,nativeGeometryChanged:false,nativeCollisionChanged:false,clearGateWidth:12.2,renderOnly:true};
}
