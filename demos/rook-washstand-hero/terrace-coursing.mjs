import * as T from 'three';

// Measured in terrace-local metres. Keep the original four legs and stepped
// heights; bisect the return normals so the coping meets across corners.
const n=k=>{const v=Math.sin(k*13.761+.117)*17291.3403;return v-Math.floor(v);};
const stone=['#787064','#827668','#8b7e6e','#796e62','#8e8575','#746d61','#8a806d'];
const cap=['#8d8374','#938574','#877b6d','#998d7d'];
const unit=v=>v.map(x=>x/Math.hypot(...v));
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const lerp=(a,b,t)=>a+(b-a)*t;

export function fitTerraceWall(path,heights,add){
 const spans=heights.map((_,i)=>path[i+1].map((c,j)=>c-path[i][j]));
 const lengths=spans.map(v=>Math.hypot(...v));
 const normals=spans.map(v=>unit([-v[1],v[0]]));
 const joins=path.map((_,i)=>{
  const a=normals[Math.max(0,i-1)],b=normals[Math.min(i,normals.length-1)];
  const m=unit(a.map((v,j)=>v+b[j]));return m.map(v=>v/dot(m,b));
 });
 const proof={straightRuns:lengths.length,copingPieces:0,fieldStones:0,joints:[],visualOnly:true};
 for(const [i,L] of lengths.entries()){
  const [ax,az]=path[i],[dx,dz]=spans[i],high=heights[i];
  const point=(u,y,d)=>{
   const t=u/L;
   // Within 20 cm of a corner the straight bed becomes a true miter.
   const side=u<L/2?0:1;
   const blend=Math.max(0,1-Math.min(u,L-u)/.22);
   const [nx,nz]=normals[i].map((v,j)=>lerp(v,joins[i+side][j],blend));
   return [ax+dx*t+d*nx,y,az+dz*t+d*nz];
  };
  function dryStone(x0,x1,y0,y1,depth,k,coping=false,backing=false){
   const w=x1-x0,h=y1-y0;
   const e=backing?0:Math.min(w*.15,h*.19,coping?.022:.028);
   const d=depth*.5;
   const left=(n(k+14)-.5)*e,right=(n(k+22)-.5)*e;
   const face=backing?[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]:[
    [x0+e,y0+left],[x1-e,y0+right],[x1,y0+e],[x1,y1-e],
    [x1-e,y1+right],[x0+e,y1+left],[x0,y1-e],[x0,y0+e]
   ];
   const p=[]; const tri=(a,b,c)=>p.push(...a,...b,...c);
   const rings=(backing?[-d,d]:[-d,d-e,d]).map((z,ring)=>face.map(([x,y],j)=>{
    const inset=ring===2&&!backing?e*(.49+.44*n(k*13+j)):0;
    const u=lerp(x,(x0+x1)/2,inset/w*2),v=lerp(y,(y0+y1)/2,inset/h*2);
    const drift=ring===2&&!backing?(n(k*31+j)-.5)*e*.48:0;
    return point(u,v,z+drift);
   }));
   const hi=rings.length-1,len=face.length;
   for(let j=1;j<len-1;j++){tri(rings[0][0],rings[0][j+1],rings[0][j]);tri(rings[hi][0],rings[hi][j],rings[hi][j+1]);}
   for(let r=0;r<hi;r++)for(let j=0;j<len;j++){
    const q=(j+1)%len,a=rings[r][j],b=rings[r][q],c=rings[r+1][q],d=rings[r+1][j];
    tri(a,b,c);tri(a,c,d);
   }
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
   // x tangent, y vertical, +d road-facing. Face triangle winding follows +d.
   g.computeVertexNormals();
   const colors=coping?cap:stone;
   add(g,backing?'mortar':'stone',k,backing?'#585449':colors[Math.floor(n(k*121)*colors.length)]);
  }
  dryStone(i===0?.032:0,i===lengths.length-1?L-.032:L,-.012,high+.05,.36,300+i,false,true);
  const rows=Math.round((high+.025)/.19), joints=[];
  for(let j=0;j<rows;j++){
   const y0=.009+(high+.047)*j/rows;
   const y1=.009+(high+.047)*(j+1)/rows;
   let u=0,number=0;
   const breaks=[];
   while(u<L-1e-8){
    const k=31+i*257+j*71+number*11;
    let w=number===0?(j%2===0?.54:.29)+n(k)*.05:.39+.37*n(k);
    if(L-u-w<.25)w=L-u;
    const v=u+w, yOffset=(n(k+2)-.5)*.027;
    dryStone(u+(u>0?.006:0),v-(v<L?.006:0),y0+.005+yOffset,y1-.005+yOffset,.448+.03*n(k+3),k);
    u=v;number++;if(u<L-1e-8)breaks.push(+u.toFixed(3));proof.fieldStones++;
   }
   joints.push(breaks);
  }
  const count=Math.round(L/.83);
  for(let j=0;j<count;j++){
   const at=k=>L*k/count+(k&&k<count?(n(1441+i*41+k)-.5)*.12:0);
   dryStone(at(j)+(j?.004:0),at(j+1)-(j<count-1?.004:0),high+.054,high+.139,.574,1901+i*37+j,true);
   proof.copingPieces++;
  }
  proof.joints.push({rows,joints,length:+L.toFixed(4),capPieces:count});
 }
 return proof;
}
