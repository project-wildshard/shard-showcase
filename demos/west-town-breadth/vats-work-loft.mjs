import * as T from 'three';
const C=x=>new T.Color(x),V=([x,y])=>new T.Vector2(x,y);
const rnd=n=>{const u=Math.sin(n*81.209+.849)*35519.38;return u-Math.floor(u);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];

// Donor shop and door remain. This is the projection above them only;
// measured loft width respects the original shop. The continuous sloping
// roof goes back through the old main roof, instead of ending in the air.
export function seatVatsWorkLoft({d,frame,trade}){
 if(trade.lot!==29||trade.width!==5)throw Error('Vats loft requires the original shop envelope');
 const stone=C('#b6a382'),oak=C('#5b4f3c'),warm=C('#9b805d'),slate=C('#65817a'),zinc=C('#6a7c71'),shadow=C('#494b3f'),glass=C('#65766e');
 const box=(m,w,h,l,x,y,z,c)=>d.box(m,w,h,l,x,y,z,c,frame);
 const bar=(m,a,b,wide,deep,c)=>d.bar(m,a,b,wide,deep,c,frame);
 const mesh=(m,points,indices,c,seed)=>{
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points.flat(),3)).setIndex(indices);
  g.computeVertexNormals();d.add(m,g,c,frame,.02,seed);
 };
 const panel=(m,outline,cut,z,len,c)=>{
  const s=new T.Shape(outline.map(V));
  for(const q of cut)s.holes.push(new T.Path(q.map(V)));
  d.add(m,new T.ExtrudeGeometry(s,{depth:len,bevelEnabled:false}).translate(0,0,z-len),c,frame,.018);
 };
 const split=[[-2.05,-.93],[-.73,.70],[.92,2.03]],base=3.29,top=5.16,y0=3.47,y1=4.91;
 panel('oak',rect(-2.50,base,2.50,top),split.map(([a,b])=>rect(a,y0,b,y1)),.589,.316,warm);
 // Rear of window openings is shaded rather than looking through the
 // source upper wall; formed side returns from front panel to wall.
 box('oak',4.96,1.88,.076,0,(base+top)/2,.045,shadow);
 for(const side of [-1,1]){
  // An open side light means the first thing seen around either corner
  // is not the end of a box. These verticals actually bound its opening.
  for(const yy of [3.50,4.95])box('oak',.153,.42,.584,side*2.435,yy,.288,warm);
  for(const z of [.074,.542])box('oak',.173,top-base+.09,.136,side*2.459,(top+base)*.5,z,warm);
  box('glass',.048,1.05,.397,side*2.372,4.224,.304,glass);
  box('oak',.106,1.085,.058,side*2.411,4.234,.303,oak);
  box('oak',.106,.055,.424,side*2.411,4.273,.303,oak);
  box('limestone',.246,.094,.574,side*2.437,3.668,.306,stone);
 }
 let panes=0;
 for(const [i,[a,b]] of split.entries()){
  const n=i===1?4:3,w=(b-a)/n;
  for(let j=0;j<n;j++)for(let row=0;row<2;row++){
   box('glass',w-.034,(y1-y0)*.5-.037,.048,a+(j+.5)*w,y0+(row+.5)*(y1-y0)*.5,.30,
    glass.clone().lerp(stone,.11+.26*rnd(i*43+j*7+row)).multiplyScalar(.68+.30*rnd(i*71+j*41+row)));panes++;
  }
  for(let j=0;j<=n;j++)box('oak',j===0||j===n?.082:.050,y1-y0+.012,.121,a+j*w,(y0+y1)/2,.420,oak);
  box('oak',b-a+.044,.076,.135,(a+b)/2,(y0+y1)*.5,.414,oak);
  for(const y of [y0-.042,y1+.045])box('oak',b-a+.073,.084,.163,(a+b)*.5,y,.467,oak);
 }
 box('oak',5.14,.181,.630,0,base-.09,.301,oak);
 box('limestone',5.13,.075,.22,0,base-.162,.548,stone);
 for(const x of [-2.09,-.847,.80,2.05]){
  mesh('limestone',[[x-.115,2.69,.09],[x+.115,2.69,.09],[x+.161,3.26,.548],[x-.161,3.26,.548],[x-.115,3.18,-.04],[x+.115,3.18,-.04]], [0,1,2,0,2,3,0,3,4,1,5,2],stone,331+x);
  bar('oak',[x,2.94,.078],[x,3.23,.478],.126,.146,oak);
 }
 const rear=-1.92,nose=1.02,lo=5.16,hi=6.55;
 const yy=(z,x=0)=>lo+(hi-lo)*(nose-z)/(nose-rear)+.349*Math.max(0,1-Math.pow(Math.abs(x)/2.65,1.25))*Math.max(0,(z-rear)/(nose-rear));
 const hoodEdge=Math.ceil(5.36/.21);
 // The loft cap is a closed volume, not paired horizon-facing sheets.
 // Build a continuous solid behind the slates and eave so the upward
 // player view cannot see through the seam at the cheek.
 const cap=[],ix=[],nx=26,nz=9;
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const x=(i/nx-.5)*5.222,z=nose+(rear-nose)*j/nz;
  cap.push([x,yy(z,x)-.011,z]);
  if(i&&j){const k=j*(nx+1)+i;ix.push(k,k-1,k-nx-1,k-nx-1,k-1,k-nx-2);}
 }
 const topN=cap.length;
 for(let i=0;i<topN;i++){const [x,_,z]=cap[i];cap.push([x,5.076,z]);}
 const addSide=(a,b)=>ix.push(a,b,b+topN,a,b+topN,a+topN);
 for(let i=0;i<nx;i++){addSide(i+1,i);addSide(nz*(nx+1)+i,nz*(nx+1)+i+1);}
 for(let j=0;j<nz;j++){addSide(j*(nx+1),(j+1)*(nx+1));addSide((j+1)*(nx+1)+nx,j*(nx+1)+nx);}
 ix.push(topN,topN+nz*(nx+1),topN+nx,topN+nx,topN+nz*(nx+1),topN+topN-1);
 mesh('oak',cap,ix,oak,430);
  // Mesh soffit, and roof sheets bent over the nose and side edges.
 mesh('oak',[[-2.56,5.064,nose],[2.56,5.064,nose],[2.56,6.45,rear],[-2.56,6.45,rear]],[0,2,1,0,3,2],oak,413);
 let tiles=0;
 for(let row=0;row<9;row++){
  const a=T.MathUtils.lerp(nose,rear,row/9),b=T.MathUtils.lerp(nose,rear,Math.min(1,(row+1.12)/9));
  for(let col=0;col<13;col++){
   const a0=(col/13-.5)*5.24,b0=((col+.975)/13-.5)*5.24;
   mesh('tile',[[a0,yy(a,a0)+.031,a],[b0,yy(a,b0)+.025,a],[b0,yy(b,b0)+.009,b],[a0,yy(b,a0)+.009,b]],[0,1,2,0,2,3],
      slate.clone().lerp(zinc,.11+.33*rnd(row*89+col)).multiplyScalar(.81+.28*rnd(row*73+col*39)),623+row*29+col);
   tiles++;
  }
 }
 for(let i=0;i<hoodEdge;i++){
  const a=(i/hoodEdge-.5)*5.34,b=((i+1.03)/hoodEdge-.5)*5.34;
  const aY=yy(nose,a),bY=yy(nose,b);
  mesh('oak',[[a,5.133,nose+.013],[b,5.133,nose+.013],[b,bY+.011,nose+.013],[a,aY+.011,nose+.013]],[0,1,2,0,2,3],warm,819+i);
  bar('iron',[a,aY+.009,nose+.021],[b,bY+.009,nose+.021],.052,.078,zinc);
 }
 for(const sign of [-1,1]){
  const x=sign*2.584;
  bar('oak',[x,5.075,nose],[x,6.506,rear],.108,.124,oak);
  const end=[[x,5.038,nose+.018],[x,yy(nose,x)+.014,nose+.018],[x,yy(rear,x)+.014,rear],[x,5.24,-.91]];
  mesh('oak',end,sign>0?[0,2,1,0,3,2]:[0,1,2,0,2,3],oak,785+sign);
  mesh('plaster',[[x-sign*.009,5.091,.573],[x-sign*.009,yy(.573,x)-.038,.573],
    [x-sign*.009,yy(rear,x)-.025,rear],[x-sign*.009,5.26,-.94]],sign>0?[0,2,1,0,3,2]:[0,1,2,0,2,3],stone,885+sign);
 }
 return {lot:29,face:'north',hoodIntegrated:true,closedCap:true,roofTiles:tiles,glazedPanes:panes,sideLights:2,bowedEaveSegments:hoodEdge,recessDepth:.29,bearingStones:4,originalDoorAndShop:true,nativeRouteKept:true};
}
