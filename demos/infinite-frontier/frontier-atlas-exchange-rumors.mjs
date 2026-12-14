import {MARKET_CELL,fieldMarket} from './frontier-market-field.mjs';
// Seeded market surveys are resolved in the atlas worker, never during
// a walking frame. A five-by-five shortlist covers close and wide views
// without enumerating distant unloaded world cells.
export function chartExchangeRumors(layout,known=[],cap=8){
 const {x,z,span,width,height}=layout;
 if(![x,z,span,width,height].every(Number.isFinite)||width<=0||height<=0||span<=0)return [];
 const B=span*.487,H=span*.499*height/width,c=MARKET_CELL,out=[],used=new Set(),pending=[],K=new Set(known);
 const put=(a,b,rank)=>{
  const k=a+':'+b;if(used.has(k)||K.has('market:'+k))return;
  if(c*a> x+B||c*(a+1)<x-B||c*b>z+H||c*(b+1)<z-H)return;
  used.add(k);pending.push({a,b,rank});
 };
 // These are four genuine named starting references, not overlay-only props.
 for(const [a,b] of [[11,7],[12,17],[-7,-9],[5,-11]])put(a,b,-1);
 const X=Math.floor(x/c),Z=Math.floor(z/c),D=span>30000?Math.min(2,Math.floor(span/21000)):1;
 for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)if(Math.abs(a)+Math.abs(b)<=3)
  put(X+D*a,Z+D*b,Math.hypot(a,b));
 if(span>38000)for(const a of [-.65,0,.65])for(const b of [-.65,0,.65])
  put(Math.floor((x+B*a)/c),Math.floor((z+H*b)/c),2.36+Math.hypot(a,b));
 for(const q of pending.sort((a,b)=>a.rank-b.rank).slice(0,24)){
  const m=fieldMarket(q.a,q.b);
  if(!m||Math.abs(m.x-x)>B||Math.abs(m.z-z)>H)continue;
  out.push({id:m.id,x:m.x,z:m.z,name:m.name,rumor:true,kind:m.kind,keyDistance:Math.hypot(m.x-x,m.z-z),priority:q.rank<0});
 }
 return out.sort((a,b)=>Number(b.priority)-Number(a.priority)||a.keyDistance-b.keyDistance||a.id.localeCompare(b.id)).slice(0,Math.max(0,Math.min(9,cap)));
}
