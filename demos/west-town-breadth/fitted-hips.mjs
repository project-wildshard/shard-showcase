// Fit shingle courses to the same roof planes used by the deck under them.
// Returns only counts and join lengths; it never touches ground or collision.
export function fitHips({d,t,s,x,y,z0,z1,ridgeZ,ridgeY,hip,colour,oak,hull,surf,rnd}) {
 if(!(hip>0&&x-hip>.1&&z0<ridgeZ&&ridgeZ<z1))throw Error('Invalid hipped roof planes');
 let tiles=0,caps=0;
 const slopeY=(u,lift)=>y+(ridgeY-y)*u+lift;
 function courses(edge,depth,lop,rise,rev,shade){
  const courseCount=Math.ceil(depth/.335);
  for(let row=0;row<courseCount;row++){
   const a=row/courseCount,b=Math.min(1,(row+1.11)/courseCount),n=Math.max(1,Math.ceil(edge(a)*2/.438));
   for(let j=0;j<n;j++){
    const offset=row%2?-.16:0;
    const span=edge(a)*2,margin=Math.min(.011/span,.018/n);
    const u=Math.max(0,(j+offset)/n)+margin/2,v=Math.min(1,(j+1+offset)/n)-margin/2;
    const first=lop(a,u,.025),second=lop(a,v,.025),third=lop(b,u,.021),fourth=lop(b,v,.021);
    const q=s.id*173+row*319+j*13+shade*617;
    d.add('tile',surf([...first,...second,...third,...fourth],rev?[0,2,1,1,2,3]:[0,1,2,1,3,2]),
     colour.clone().multiplyScalar(shade*(.861+.22*rnd(q))),t,.022);
    tiles++;
    // The last cut tile closes the staggered end, rather than leaving a
    // repeated wider seam on alternate courses along the flashing.
    if(j===n-1&&offset<0){
     d.add('tile',surf([...lop(a,v+margin,.022),...lop(a,1,.021),...lop(b,v+margin,.019),...lop(b,1,.019)],
      rev?[0,2,1,1,2,3]:[0,1,2,1,3,2]),colour.clone().multiplyScalar(shade*.91),t,.02);tiles++;
    }
   }
  }
 }
 for(const z of [z0,z1]){
  const edge=u=>x-hip*u;
  courses(edge,Math.abs(z-ridgeZ),(u,v,l)=>[(2*v-1)*edge(u),slopeY(u,l),z+u*(ridgeZ-z)],
   ridgeY-y,z===z0,z===z0?.985:1.03);
  d.box('oak',x*2,.133,.105,0,y-.037,z,oak,t);
 }
 const lineZ=(u,v)=>z0+u*(ridgeZ-z0)+v*(1-u)*(z1-z0);
 for(const side of [-1,1]){
  courses(u=>(z1-z0)*(1-u)/2,hip,(u,v,l)=>[side*(x-hip*u),slopeY(u,l),lineZ(u,v)],
   ridgeY-y,side===1,.978);
  d.box('oak',.105,.133,z1-z0,side*x,y-.037,(z0+z1)/2,oak,t);
  for(const z of [z0,z1]){
   const length=Math.hypot(hip,ridgeY-y,z-ridgeZ),n=Math.ceil(length/.39);
   for(let i=0;i<n;i++){
    const pt=u=>[side*(x-u*hip),slopeY(u,.068),z+u*(ridgeZ-z)];
    d.bar('tile',pt(i/n),pt(Math.min(1,(i+1.045)/n)),.185,.093,colour.clone().multiplyScalar(.93+.12*rnd(s.id+i*173+side)),t);caps++;
   }
  }
 }
 const ridgeSpan=2*(x-hip),n=Math.ceil(ridgeSpan/.34);
 for(let i=0;i<n;i++){
  d.box('tile',ridgeSpan/n+.016,.127,.182,(i+.5)*ridgeSpan/n-ridgeSpan/2,ridgeY+.047,ridgeZ,
   colour.clone().multiplyScalar(.94+.15*rnd(i*891+s.id)),t);caps++;
 }
 d.box('oak',x*2-.05,.114,z1-z0-.038,0,y-.054,(z0+z1)*.5,oak.clone().multiplyScalar(.76),t);
 return {tiles,caps,ridgeSpan,hipDepth:hip,roofPoints:hull};
}
