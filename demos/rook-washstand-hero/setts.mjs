import * as T from 'three';
// Tileable, independently shaded hewn stone. Both height and color layers share the
// same perturbed Voronoi edges, but never derive normal relief from the albedo.
const rand=i=>{const f=Math.sin(i*161.318+63.91)*43758.5453;return f-Math.floor(f)};
const mod=(x,m)=>((x%m)+m)%m;
function slice(p,nx,ny,k){
 const cut=[];
 for(let j=0;j<p.length;j++){
  const a=p[j],b=p[(j+1)%p.length],h=a[0]*nx+a[1]*ny-k,g=b[0]*nx+b[1]*ny-k;
  if(h<=0)cut.push(a);
  if((g<0)!==(h<0)){const t=h/(h-g);cut.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);}
 }
 return cut;
}
const cache=new Map();
export function settMaps(kind){
 if(cache.has(kind))return cache.get(kind);
 const arcade=kind==='walk',Y=1024,X=1536,cols=arcade?17:16,rows=arcade?11:12;
 const cw=X/cols,ch=Y/rows;
 const c=document.createElement('canvas'),h=c.cloneNode();
 c.width=h.width=X;c.height=h.height=Y;
 const a=c.getContext('2d'),b=h.getContext('2d');
 a.fillStyle=arcade?'#37382e':'#2b2b27';a.fillRect(0,0,X,Y);
 b.fillStyle='#1d1d1d';b.fillRect(0,0,X,Y);
 const point=(i,j)=>{
  const id=mod(i,cols)+mod(j,rows)*cols+(arcade?3101:2907);
  return [(i+.5+.58*(rand(id)-.5))*cw,(j+.5+.61*(rand(id*13)-.5))*ch,id];
 };
 const scalePoly=(poly,x,y,t)=>poly.map(([px,py])=>[x+(px-x)*t,y+(py-y)*t]);
 const trace=(ctx,poly)=>{
  ctx.beginPath();
  for(let k=0;k<poly.length;k++){
   const n=poly[k],p=poly[(k+poly.length-1)%poly.length],q=poly[(k+1)%poly.length];
   const u=n[0]+(p[0]-n[0])*.093,v=n[1]+(p[1]-n[1])*.093;
   if(k===0)ctx.moveTo(u,v);else ctx.lineTo(u,v);
   ctx.quadraticCurveTo(n[0],n[1],n[0]+(q[0]-n[0])*.109,n[1]+(q[1]-n[1])*.109);
  }
  ctx.closePath();
 };
 const rgb=(base,g)=>'rgb('+base.map(n=>Math.floor(n*g)).join(',')+')';
 const fill=(ctx,p,col)=>{trace(ctx,p);ctx.fillStyle=col;ctx.fill();};
 for(let j=-1;j<=rows;j++)for(let i=-1;i<=cols;i++){
  const [x,y,id]=point(i,j);
  let poly=[[x-cw*1.4,y-ch*1.4],[x+cw*1.4,y-ch*1.4],[x+cw*1.4,y+ch*1.4],[x-cw*1.4,y+ch*1.4]];
  for(let k=-2;k<=2;k++)for(let l=-2;l<=2;l++){
   if(!k&&!l)continue;
   const [u,v]=point(i+k,j+l),nx=u-x,ny=v-y;
   poly=slice(poly,nx,ny,nx*(u+x)*.5+ny*(v+y)*.5);
  }
  const tint=rand(id+218)*.38+.79;
  const base=arcade?[111,101,84]:[91,86,74];
  if(rand(id+91)>.76){base[0]-=4;base[2]+=8;}
  else if(rand(id+89)>.69){base[0]+=11;base[1]+=6;}
  // Add small tool breaks between some corners, with the lower contour still nearly joining its neighbor.
  const edged=poly.flatMap((v,k)=>{
    const n=poly[(k+1)%poly.length],dx=n[0]-v[0],dy=n[1]-v[1],j=(rand(id*24+k)-.38)*.046;
    return [v,[v[0]+dx*.32-dy*j,v[1]+dy*.32+dx*j],[v[0]+dx*.69+dy*j*.75,v[1]+dy*.69-dx*j*.75]];
  });
  const wall=scalePoly(edged,x,y,.972),cap=scalePoly(edged,x,y,.935);
  fill(a,wall,rgb(base,tint*.86));fill(a,cap,rgb(base,tint));
  for(let z=0;z<9;z++){
    const n=z/8,h=109+n*(69+39*rand(id+322));
    fill(b,scalePoly(edged,x,y,.973-n*.060),rgb([h,h,h],1));
  }
  a.save();trace(a,wall);a.clip();
  b.save();trace(b,cap);b.clip();
  for(let k=0;k<96;k++){
    const r=id*777+k*11, u=x+(rand(r)-.50)*cw*1.5,v=y+(rand(r+1)-.5)*ch*1.5;
    const wide=1.1+(rand(r+2)**3)*7.9;
    a.fillStyle=k%3?'rgba(225,223,206,.1)':'rgba(21,23,21,.19)';
    a.beginPath();a.ellipse(u,v,wide,.35+rand(r+27)*1.7,rand(r+79)*3.,0,Math.PI*2);a.fill();
    b.fillStyle=k%4?'rgba(8,8,8,.12)':'rgba(231,231,231,.15)';b.fillRect(u,v,wide,1.2);
  }
  const gx=(x-15),gy=(y-21);
  const g=a.createRadialGradient(gx,gy,0,gx,gy,cw*.94);
  g.addColorStop(0,'rgba(222,200,174,.19)');g.addColorStop(1,'rgba(8,9,7,.24)');
  a.fillStyle=g;a.fillRect(x-cw*1.7,y-ch*1.7,cw*3.4,ch*3.4);
  if(rand(id+151)>.91){
   a.beginPath();b.beginPath();
   for(let l=0;l<6;l++){
    const u=x-cw*.62+l*cw*.20,v=y+.2*ch+Math.sin(l*1.29+id)*.13*ch+l*.91;
    if(l){a.lineTo(u,v);b.lineTo(u,v);}else{a.moveTo(u,v);b.moveTo(u,v);}
   }
   a.strokeStyle='rgba(28,26,21,.51)';a.lineWidth=1.7;a.stroke();
   b.strokeStyle='rgba(21,21,21,.38)';b.lineWidth=2.2;b.stroke();
  }
  a.restore();b.restore();
 }
 const tex=(c,color)=>{const t=new T.CanvasTexture(c);t.colorSpace=color;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const maps={color:tex(c,T.SRGBColorSpace),height:tex(h,T.NoColorSpace),repeat:[arcade?7.1:7.8,arcade?3.85:4.55]};
 cache.set(kind,maps);return maps;
}

// Offset dressed courses run along the drain. Match the original verge UV spans
// so existing breaks for grilles remain exposed. Materials are the only change.
export function copingMaps(){
 if(cache.has('coping'))return cache.get('coping');
 const c=document.createElement('canvas'),b=c.cloneNode(),W=1536,H=256;
 c.width=b.width=W;c.height=b.height=H;
 const a=c.getContext('2d'),h=b.getContext('2d');
 a.fillStyle='#3d3b32';a.fillRect(0,0,W,H);h.fillStyle='#747474';h.fillRect(0,0,W,H);
 const breaks=[[-1,71,17],[72,151,14],[152,230,19],[231,257,31]];
 for(let row=0;row<breaks.length;row++){
  const [t,e,n]=breaks[row];
  const u=(i)=>W*(i/n+(row===1?.5/n:0))+18*(rand(row*170+mod(i,n))-.5);
  for(let i=-1;i<=n;i++){
   const id=row*170+mod(i,n),left=u(i)+1.7,right=u(i+1)-1.8;
   const tone=83+21*rand(id*11+8)+(row===2?-13:0);const width=right-left;
   const paint=(g,d,y,col)=>{g.beginPath();g.roundRect(left+d,t+y,width-d*2,e-t-y*2,[2.8,1.7,2.3,4.2]);g.fillStyle=col;g.fill();};
   paint(a,0,.85,`rgb(${tone-12},${tone-18},${tone-26})`);
   paint(a,.72,1.52,`rgb(${tone+15},${tone+7},${tone-4})`);
   paint(h,0,.90,'#989898');paint(h,1.14,2.1,'#cacaca');
   for(let j=0;j<76;j++){
    const q=id*129+j*16,x=left+3+(width-6)*rand(q),y=t+3+(e-t-6)*rand(q+43),s=.63+3.9*rand(q+48);
    const shade=(row===2?.27:.13)*rand(q+21);
    a.fillStyle=j%5===1?`rgba(212,203,172,${shade})`:`rgba(31,34,26,${shade})`;
    a.fillRect(x,y,s,.45+rand(q+45)*2.4);h.fillStyle='rgba(70,70,70,.08)';h.fillRect(x,y,s,1.1);
   }
  }
 }
 // Damp and soft-edged mineral streaks gather along the lower inside course.
 for(let i=0;i<121;i++){
  const p=rand(i*36)*W,w=3+5*rand(i*3+8),y=158+73*rand(i*8+917),l=7+25*rand(i*87);
  const grad=a.createLinearGradient(p-w,y,p+w,y);
  grad.addColorStop(0,'rgba(51,59,38,0)');grad.addColorStop(.52,'rgba(51,59,38,.15)');grad.addColorStop(1,'rgba(51,59,38,0)');
  a.fillStyle=grad;a.fillRect(p-w,y,w*2,l);
 }
 const tex=(canvas,color)=>{const t=new T.CanvasTexture(canvas);t.colorSpace=color;t.wrapS=T.RepeatWrapping;t.wrapT=T.ClampToEdgeWrapping;t.anisotropy=8;return t};
 const out={color:tex(c,T.SRGBColorSpace),height:tex(b,T.NoColorSpace)};
 cache.set('coping',out);return out;
}
