import * as T from 'three';
import {drafter} from './rebuilt-block.mjs';

const C=x=>new T.Color(x),V=(...args)=>new T.Vector3(...args);
const {lerp}=T.MathUtils;
const parse=x=>+x.toFixed(3);
const rm=i=>{const x=Math.sin(i*49.41+1.01)*49139.17;return x-Math.floor(x);};
const span=[-43,-30,-17,-9.30,9.30,20,32,43];
const deckHeight=z=>10.65-.025*z+.0012*z*z;
const formX=z=>63.8+.105*z+.0052*z*z;
const nominalHalf=6.25;
const light=new T.SphereGeometry(.16,14,8);

// High flume with real 3-D voussoirs, drip course and stepped piers.
// The East path stays untouched: even the broad glyph span is overhead.
export function buildEastWaterArch({scene,sampleEast}){
 const root=new T.Group();root.name='East verge · Braided Weir aqueduct';
 const st=C('#a69478'),wet=C('#6b6a58'),iron=C('#4c6763'),gold=C('#b49356');
 const d=drafter(),legs=[],spans=[];
 const floor=(x,z)=>{const y=sampleEast(x,z);if(!Number.isFinite(y))throw Error('Missing East footing '+[x,z]);return y;};
 for(const [i,z] of span.entries()){
  const x=formX(z),w=Math.abs(z)<12?1.75:1.45;
  const ground=Math.min(...[-1,1].flatMap(k=>[-1,1].map(j=>floor(x+k*1.5,z+j*w*1.38))));
  const up=deckHeight(z)-.76,h=up-ground;
  legs.push({z,x:parse(x),bearing:parse(ground),insideEdge:parse(Math.abs(z)-w*1.38)});
  for(const layers of [[.00,.13,1.38],[.13,.33,1.17],[.33,.88,1],[.88,1,1.21]]){
   const [a,b,s]=layers,bottom=ground+a*h-.12,top=ground+b*h;
   const bricks=Math.ceil((top-bottom)/.57);
   for(let j=0;j<bricks;j++){
    const t0=lerp(bottom,top,j/bricks),t1=lerp(bottom,top,(j+1)/bricks);
    d.box('limestone',2.58*s,t1-t0-.014,2*w*s,x,(t0+t1)/2,z,st.clone().lerp(wet,rm(j+i*21)*.50));
   }
  }
 }
 let lowest=Infinity;
 for(let k=1;k<span.length;k++){
  const a=span[k-1],b=span[k],half=(b-a)/2,mid=(a+b)/2;
  const monumental=a<0&&b>0,ring=monumental?.85:.65,rise=monumental?4.72:2.06+.06*(b-a);
  const spring=monumental?5.14:6.42+.018*Math.abs(mid);
  const segments=monumental?31:21;
  function on(theta,radial){
   const z=mid+(half+(radial?ring*.31:0))*Math.cos(theta);
   return [formX(z),spring+(rise+(radial?ring:0))*Math.sin(theta),z];
  }
  for(let i=0;i<segments;i++){
   const a0=(i+.035)*Math.PI/segments,a1=(i+.965)*Math.PI/segments,p=[];
   for(const x of [-1.23,1.23]){
    for(const [t,r] of [[a0,false],[a1,false],[a1,true],[a0,true]]){
     const v=on(t,r);p.push(v[0]+x,v[1],v[2]);
    }
   }
   const index=[1,0,2,2,0,3,4,5,6,7,4,6,4,0,5,5,0,1,2,3,6,6,3,7,5,1,6,6,1,2,0,4,7,0,7,3];
   const stone=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(index);
   stone.computeVertexNormals();d.add('limestone',stone,(i===Math.floor(segments/2)?gold:st).clone().lerp(wet,rm(i+k*29)*.35),null,.075,i+k*64);
  }
  for(let j=0;j<=38;j++){
   const z=lerp(a,b,j/38),x=formX(z),y=deckHeight(z);
   const c=(z-mid)/half,lower=spring+(rise+ring*.81)*Math.sqrt(Math.max(0,1-c*c));
   const top=y-.14;
   if(top-lower>.045)d.box('limestone',2.43,top-lower,(b-a)/38+.028,x,(top+lower)/2,z,st.clone().multiplyScalar(.79+rm(j+k*43)*.21));
   const y0=spring+rise*Math.sqrt(Math.max(0,1-c*c));
   if(Math.abs(z)<=nominalHalf)lowest=Math.min(lowest,y0-floor(x,z));
  }
  spans.push({start:a,end:b,segments,monumental});
 }
 const stream=[];
 for(let j=0;j<=176;j++){
  const z=lerp(span[0],span.at(-1),j/176),x=formX(z),y=deckHeight(z);
  stream.push([x,y,z]);
  if(!j)continue;
  const a=stream[j-1],b=stream[j],denser=st.clone().multiplyScalar(.86+.24*rm(j));
  d.bar('limestone',[a[0],a[1]-.30,a[2]],[b[0],b[1]-.30,b[2]],3.05,.37,denser);
  for(const s of [-1,1]){
   d.bar('limestone',[a[0]+s*1.22,a[1]+.18,a[2]],[b[0]+s*1.22,b[1]+.18,b[2]],.54,.34,denser);
   if(j%6===0)d.box('iron',.18,.63,.37,x+s*1.37,y+.06,z,iron);
  }
 }
 const ribbon=[],ix=[],colors=[];
 for(const [i,[x,y,z]] of stream.entries())for(let j=0;j<=8;j++){
  const t=j/8,side=lerp(-.93,.93,t);
  ribbon.push(x+side,y+.048+.021*Math.cos(z*3.4+t*17),z);
  colors.push(...C('#7daca1').multiplyScalar(.79+.31*rm(i*7+j)).toArray());
  if(i&&j){const k=i*9+j,a=k-9;ix.push(a-1,k-1,a,a,k-1,k);}
 }
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(ribbon,3))
  .setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(ix);
 geo.computeVertexNormals();
 const channel=new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.30,metalness:.21,side:T.DoubleSide}));
 channel.name='Elevated stone channel';root.add(channel);
 // Flute-shaped signal hoods and curved cage vanes silhouette against the sky.
 const fire=new T.MeshStandardMaterial({color:'#ffbe70',emissive:'#f58649',emissiveIntensity:1.6});
 for(const [i,z] of [-38.2,-17,-9.3,9.3,20,38.2].entries()){
  const x=formX(z),y=deckHeight(z);
  const h=Math.abs(z)<12?3.9:1.8,a=x-1.23;
  d.add('iron',new T.LatheGeometry([new T.Vector2(.39,0),new T.Vector2(.34,h*.15),new T.Vector2(.25,h*.74),new T.Vector2(.36,h*.86),new T.Vector2(.31,h)],10).translate(a,y,z),iron);
  const bulb=new T.Mesh(light,fire);bulb.position.set(a,y+h*.86,z);root.add(bulb);
  const p=[];
  for(let j=0;j<=18;j++){
   const t=(j/18)*Math.PI;
   p.push([a-.79*Math.sin(t),y+h+1.19*Math.cos(t),z+.16*Math.sin(t*2)]);
   if(j)d.bar('iron',p[j-1],p[j],.065,.082,gold);
  }
  d.add('iron',new T.ConeGeometry(.22,.77,8).translate(a,y+h+.46,z),iron,null,.05,i+44);
 }
 if(lowest<8.55||legs.some(p=>p.insideEdge<nominalHalf+.60))throw Error('Braided Weir geometry intrudes on East traversal envelope');
 const polys=d.attach(root);scene.add(root);
 return {spans,supports:legs,clearance:parse(lowest),extent:[86,parse(deckHeight(-43)+2.9),parse(formX(43)-formX(-12))],meshCount:Object.keys(polys).length+7,visualOnly:true};
}
