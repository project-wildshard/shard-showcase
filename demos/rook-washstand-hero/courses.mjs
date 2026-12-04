import * as T from 'three';
const W=1536,H=1024, cache=new Map();
const mod=(n,m)=>(n%m+m)%m;
const seed=n=>{const u=Math.sin(n*17.192+38.761)*79521.773;return u-Math.floor(u)};
const stretch=(a,b,s)=>a+(b-a)*s;
const col=(r,g,b)=>`rgb(${r|0},${g|0},${b|0})`;
const canvas=()=>Object.assign(document.createElement('canvas'),{width:W,height:H});
const texture=(c,cs)=>{
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=cs;t.anisotropy=8;return t;
};
function define(g,p,arc=.11){
 g.beginPath();
 p.forEach((v,i)=>{
  const u=p[mod(i-1,p.length)],w=p[mod(i+1,p.length)];
  const a=[stretch(v[0],u[0],arc),stretch(v[1],u[1],arc)],b=[stretch(v[0],w[0],arc),stretch(v[1],w[1],arc)];
  g[i?'lineTo':'moveTo'](...a);g.quadraticCurveTo(...v,...b);
 });
 g.closePath();
}
export function courseMaps(kind){
 if(cache.has(kind))return cache.get(kind);
 const walk=kind==='walk',rows=walk?18:15,cols=walk?26:22,cellW=W/cols,cellH=H/rows;
 const c=canvas(),h=canvas(),a=c.getContext('2d'),b=h.getContext('2d');
 a.fillStyle=walk?'#45433a':'#41403a';a.fillRect(0,0,W,H);b.fillStyle='#535353';b.fillRect(0,0,W,H);
 const bob=(x,j)=>Math.sin((x/W)*Math.PI*2+j*.49)*cellH*.107+Math.sin(x/W*Math.PI*6-j*.37)*cellH*.052+Math.sin(x/W*Math.PI*14+j*.64)*cellH*.022;
 const xof=(i,j)=>{
  const v=mod(j,rows),u=mod(i,cols),phase=.18*Math.sin(v*2.38)+.40*(v%2);
  return (i+phase+.48*(seed(u+v*cols+17)-.50)+.12*Math.sin(u/cols*2*Math.PI+v*.31))*cellW;
 };
 const yy=(j)=>j*cellH+(seed(mod(j,rows)*15+21)-.50)*cellH*.20;
 const bend=(x,j)=>yy(j)+bob(x,mod(j,rows));
 for(let j=-1;j<=rows;j++)for(let i=-2;i<=cols;i++){
  const id=mod(j,rows)*cols+mod(i,cols)+(walk?731:1967);
  const left=xof(i,j),right=xof(i+1,j);
  const slope=(seed(id+45)-.5)*cellW*.12,m=1.33+.65*seed(id+9);
  const l=left+m,r=right-m, t0=bend(l,j)+m,t1=bend(r,j)+m;
  const u0=bend(l+slope,j+1)-m,u1=bend(r+slope,j+1)-m;
  const corners=[[l,t0],[r,t1],[r+slope,u1],[l+slope,u0]];
  const p=corners.flatMap(([x,y],q)=>{
   const [ux,uy]=corners[(q+1)%4], dx=ux-x,dy=uy-y;
   const cut=(seed(id*6+q)-.44)*.088,gap=seed(id*9+q+73)>.74?.125:.048;
   return [[x+dx*gap,y+dy*gap],[x+dx*.44-dy*cut,y+dy*.44+dx*cut],[ux-dx*.085,uy-dy*.085]];
  });
  const xc=(l+r+slope)*.5,yc=(t0+t1+u0+u1)*.25;
  const inset=(d)=>p.map(v=>[stretch(v[0],xc,d),stretch(v[1],yc,d)]);
  const hue=seed(id*17+44),q=seed(id+19),g=(seed(id*8+31)-.52)*33+(q<.07?-12:q>.94?4:0)+5*Math.sin((xc/W)*Math.PI*4+.21*mod(j,rows));
  const base=walk?[123+g,117+g,103+g]:[99+g,98+g,92+g];
  if(hue>.81){base[1]+=3;base[2]+=11;}else if(hue<.19){base[0]+=10;base[1]+=5;}
  const cc=(scale)=>col(...base.map(v=>v*scale));
  define(a,p,.14);a.fillStyle=cc(.79);a.fill();
  define(a,inset(.072),.16);a.fillStyle=cc(1);a.fill();
  for(let r=0;r<8;r++){
   const x=r/7, gray=111+78*Math.sin(x*Math.PI*.5)+21*seed(id+32);
   define(b,inset(x*.145),.15);b.fillStyle=col(gray,gray,gray);b.fill();
  }
  a.save();b.save();define(a,p,.14);a.clip();define(b,inset(.09),.15);b.clip();
  const hl=a.createRadialGradient(l+6,t0+8,0,xc,yc,cellW*.93);
  hl.addColorStop(0,'rgba(194,180,149,.10)');hl.addColorStop(1,'rgba(25,26,23,.14)');
  a.fillStyle=hl;a.fillRect(l-cellW,t0-cellH,cellW*3,cellH*3);
  for(let k=0;k<89;k++){
   const n=id*173+k*13,u=l+seed(n)*(r-l)+slope*.5,v=t0+seed(n+9)*(u0-t0);
   const radius=.36+2.1*seed(n+12)**2;
   a.fillStyle=k%3?'rgba(27,27,24,.15)':'rgba(233,228,207,.17)';
   a.beginPath();a.ellipse(u,v,radius,radius*(.42+.46*seed(n+3)),seed(n+37)*Math.PI,0,2*Math.PI);a.fill();
   b.fillStyle=k%3?'rgba(30,30,30,.11)':'rgba(240,240,240,.13)';b.fillRect(u,v,radius,.8);
  }
  // Partial mineral flecks, not mortar or deep cracks in every perfectly repeated paver.
  if(seed(id+173)<.28){
   a.strokeStyle='rgba(178,169,145,.21)';a.lineWidth=.8;
   a.beginPath();a.moveTo(l+8,t0+9);
   a.bezierCurveTo(l+cellW*.34,t0+cellH*.41,l+cellW*.49,t0+cellH*.31,r-7,u1-11);a.stroke();
  }
  a.restore();b.restore();
 }
 // Old feet and wheels wear down the surface; the texture represents shape, not deep displaced paving.
 for(let j=0;j<224;j++){
  const n=j*7181+25,x=seed(n)*W,y=seed(n+2)*H,s=4+seed(n+15)*36;
  for(const dx of [-W,0,W])for(const dy of [-H,0,H]){
   const u=x+dx,v=y+dy;if(u<-s||u>W+s||v<-s||v>H+s)continue;
   const g=a.createRadialGradient(u,v,0,u,v,s);g.addColorStop(0,j%3?'rgba(29,30,23,.09)':'rgba(175,151,113,.10)');g.addColorStop(1,'rgba(31,26,20,0)');
   a.fillStyle=g;a.fillRect(u-s,v-s,s*2,s*2);
  }
 }
 const m={color:texture(c,T.SRGBColorSpace),height:texture(h,T.NoColorSpace),repeat:walk?[4.32,2.70]:[4.46,2.91]};
 cache.set(kind,m);return m;
}
