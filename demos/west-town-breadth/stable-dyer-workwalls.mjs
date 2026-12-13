import * as T from 'three';
const C=s=>new T.Color(s);
const V=([x,y])=>new T.Vector2(x,y);
const rect=(a,y,b,h)=>[[a,y],[b,y],[b,h],[a,h]];
const rnd=i=>{const q=Math.sin(i*117.8+.89)*52649.15;return q-Math.floor(q);};
const tint=(s,i)=>C(s).multiplyScalar(.87+.25*rnd(i));
function tools({d,t,prism}){
 const p=(m,xy,a,b,c,k)=>d.add(m,prism(xy,a,b),tint(c,k),t,.016,k);
 const b=(m,u,y,z,w,h,l,c,k)=>p(m,rect(u-w/2,y-h/2,u+w/2,y+h/2),z-l/2,z+l/2,c,k);
 const bar=(m,a,b,h,v,c,i)=>d.bar(m,a,b,h,v,tint(c,i),t);
 const sheet=(mode,v,n,c,id)=>{
  const count=v.length/3,idx=[...n,...n.flatMap((_,i)=>i%3===0?[n[i]+count,n[i+2]+count,n[i+1]+count]:[])];
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([...v,...v],3)).setIndex(idx);
  g.computeVertexNormals();d.add(mode,g,tint(c,id),t,.019,id);
 };
 const shell=(bounds,holes,depth,front,c,m,id)=>{
  const s=new T.Shape(bounds.map(V));for(const h of holes)s.holes.push(new T.Path(h.map(V)));
  d.add(m,new T.ExtrudeGeometry(s,{depth,bevelEnabled:false}).translate(0,0,front-depth),tint(c,id),t,.017,id);
 };
 return {p,b,bar,sheet,shell};
}

// Structural head plate and framed through-cuts replace the plain boarded
// ribbon. Inward-facing louvers keep the visible exterior below +.17 m.
export function refitStableLoft({d,t,prism,left,right,beam}){
 const {p,b,bar,shell}=tools({d,t,prism});
 const slots=[[-6.15,-3.58],[-1.72,1.24],[3.42,6.93]];
 const low=4.185,top=4.907,oak='#584b3b',trim='#76674c';
 const cuts=slots.map(([a,c])=>rect(a,low,c,top));
 shell(rect(left,beam,right,5.25),cuts,.29,-.009,oak,'oak',701);
 const ranges=[[left,slots[0][0]],[slots[0][1],slots[1][0]],[slots[1][1],slots[2][0]],[slots[2][1],right]];
 for(const [j,[a,c]] of ranges.entries()){
  const n=Math.ceil((c-a)/.21);
  for(let i=0;i<n;i++){
   const A=a+(c-a)*i/n,B=a+(c-a)*(i+1)/n;
   p('oak',[[A+.013,4.055],[B-.009,4.061],[B-.012,5.143],[A+.009,5.143]],-.017,.027,tint('#8b7457',i+j*31).getHex(),701+j*40+i);
  }
 }
 for(const [i,[a,c]] of slots.entries()){
  const w=c-a,u=(c+a)*.5;
  b('oak',u,(low+top)/2,-.505,w+.10,top-low+.11,.064,'#363128',410+i);
  b('limestone',u,low-.055,.015,w+.23,.107,.288,'#9d9077',421+i);
  b('oak',u,top+.034,.008,w+.25,.124,.229,trim,619+i);
  for(const x of [a,c])b('oak',x,(top+low)/2,-.051,.169,top-low+.073,.261,oak,677+x);
  for(let j=0;j<5;j++)d.add('oak',new T.BoxGeometry(w-.165,.055,.181).rotateX(-.43)
   .translate(u,low+.089+j*.132,-.239),tint('#6d7262',i*79+j*411),t,.018,7001+i*50+j);
 }
 for(const y of [4.025,5.132])b('oak',0,y,.046,right-left,.191,.232,oak,137+y);
 for(const u of [-7.93,-2.66,2.32,7.58]){
  b('oak',u,4.59,.047,.197,1.19,.192,trim,311+u);
  bar('oak',[u,4.16,.057],[u+.57,4.99,.057],.103,.128,trim,351+u);
 }
 return {framedLoftVents:slots.length,minBackingDepth:.473,maxProjection:.163};
}

// Keep the lower trade portals and the top gallery
// line. Replace the single east opening with three splayed rack rooms.
export function dyeEastRackRooms({d,t,prism,w,h,face,split}){
 if(face!=='east'||Math.abs(w-9.7)>.001||h!==9||split!==3.39)throw Error('Dyer east envelope changed');
 const {p,b,bar,sheet,shell}=tools({d,t,prism});
 const plans=[{x:-2.84,a:1.14,r:.56,t:'#466e67'},{x:-.01,a:1.31,r:.49,t:'#9b5f41'},{x:2.86,a:1.09,r:.62,t:'#627881'}];
 const y0=3.78,y1=5.77,ash='#b0a089',oak='#5c4b3b',lime='#a89983';
 const shape=({x,a,r})=>[[x-a,y0],[x+a,y0],...Array.from({length:21},(_,i)=>[x+a*Math.cos(i*Math.PI/20),y1+r*Math.sin(i*Math.PI/20)])];
 const top=plans.map(({x})=>rect(x-.42,7.52,x+.42,8.26));
 shell(rect(-w/2,split,w/2,h),[...plans.map(shape),...top],.43,-.018,lime,'plaster',1509);
 for(const [i,q] of plans.entries()){
  const {x,a,r}=q,Z=-.541;
  p('oak',shape(q),Z-.081,Z-.031,'#353730',110+i);
  for(const side of [-1,1]){
   const u=x+side*a;
   sheet('limestone',[u,y0,.044,u,y1,.044,u-side*.125,y1+.043,Z,u-side*.125,y0-.005,Z],
    [0,1,2,0,2,3],ash,208+i*17+side);
   for(let j=0;j<6;j++){
    const lo=y0+j*(y1-y0)/6+.013,hi=y0+(j+1)*(y1-y0)/6-.014;
    b('limestone',u+side*.088,(lo+hi)/2,.012,.167+(j%2)*.073,hi-lo,.192,ash,680+i*97+j+side);
   }
  }
  const edge=(a0,b)=>[x+(a+b)*Math.cos(a0),y1+(r+b)*Math.sin(a0)];
  for(let j=0;j<13;j++){
   const g=(j+.022)*Math.PI/13,k=(j+.978)*Math.PI/13;
   p('limestone',[edge(g,0),edge(g,.146),edge(k,.146),edge(k,0)],-.125,.126,ash,900+i*21+j);
   const [l,e]=[edge(j*Math.PI/13,0),edge((j+1)*Math.PI/13,0)];
   sheet('limestone',[...l,-.127,...e,-.127,...e,Z,...l,Z],[0,1,2,0,2,3],'#897c68',1100+i*17+j);
  }
  b('limestone',x,y0-.085,.022,a*2+.35,.168,.336,ash,410+i);
  b('oak',x,y1-.102,-.267,a*1.88,.115,.147,oak,487+i);
  for(const dx of [-.76,.77])bar('oak',[x+dx*a,y0-.008,-.382],[x+dx*a,y1-.14,-.287],.106,.104,oak,518+i+dx);
  const bands=i===1?3:2;
  for(let j=0;j<bands;j++){
   const u=x+a*((j+.5)/bands-.50)*1.79,c=a*.81/bands;
   const P=[],I=[],nx=14,ny=12;
   for(let v=0;v<=ny;v++)for(let k=0;k<=nx;k++){
    const s=k/nx,f=v/ny;
    P.push(u+c*(s*2-1)+.03*f*Math.sin(j+s*7),y1-.153-f*(1.42+.15*rnd(j+217*i))-.069*Math.sin(s*Math.PI)*f,
     -.202+.069*Math.sin(s*5*Math.PI+j*.8)*(.32+.68*f)-.043*f*f);
    if(v&&k){const n=v*(nx+1)+k;I.push(n,n-nx-1,n-nx-2,n,n-nx-2,n-1);}
   }
   sheet('linen',P,I,j===1&&i===1?'#c5ab7d':q.t,603+i*47+j);
  }
  b('oak',x,y0+.201,-.352,a*1.66,.083,.186,oak,710+i);
  p('oak',top[i],-.52,-.449,'#333a34',241+i);
  for(let j=0;j<5;j++)b('oak',x,7.6+j*.117,-.21,.76,.048,.117,'#736451',231+i*17+j);
 }
 for(const y of [split+.051,7.18,h-.121])b(y===7.18?'limestone':'oak',0,y,.033,w,.143,.228,y===7.18?'#988771':oak,512+y);
 return {face,upperRackRooms:3,shapedArchStones:39,linenLengths:7,upperVents:3,depth:.541,maxProjection:.190,stockLowerPortals:true};
}

const eastReturn={u:5.034,w:.70,sill:3.71,shoulder:7.27,rise:.49};
const retPoint=(a,b=0)=>[eastReturn.u+(eastReturn.w+b)*Math.cos(a),eastReturn.shoulder+(eastReturn.rise+b)*Math.sin(a)];
export const dyeSouthReturnCut=[[eastReturn.u-eastReturn.w,eastReturn.sill],[eastReturn.u+eastReturn.w,eastReturn.sill],
 ...Array.from({length:21},(_,i)=>retPoint(i*Math.PI/20))];

export function fitDyeSouthReturn({d,t,prism}){
 const {p,b,bar,sheet}=tools({d,t,prism});
 const {u,w,sill,shoulder}=eastReturn,oak='#6f533f',ash='#b09c80',depth=-.582;
 p('oak',dyeSouthReturnCut,depth-.064,depth,'#393a31',4277);
 for(let j=0;j<13;j++){
  const a=(j+.025)*Math.PI/13,c=(j+.978)*Math.PI/13;
  p('limestone',[retPoint(a),retPoint(a,.164),retPoint(c,.164),retPoint(c)],-.15,.106,ash,701+j);
 }
 for(const side of [-1,1]){
  const near=u+side*w,back=u+side*(w-.138);
  sheet('limestone',[near,sill,-.093,near,shoulder,-.093,back,shoulder,depth,back,sill,depth],
   [0,1,2,0,2,3],'#978872',817+side);
  for(let i=0;i<12;i++){
   const a=sill+(shoulder-sill)*i/12,c=sill+(shoulder-sill)*(i+1)/12;
   const n=i%2===0?.138:.222;
   p('limestone',[[near,a+.009],[near+side*n,a+.014],[near+side*(n-.026),c-.016],[near,c-.013]],-.144,.076,ash,901+i+side*19);
  }
 }
 b('limestone',u,sill-.077,-.005,1.71,.156,.300,ash,719);
 // The street sees shifting diagonals at an oblique angle. A dark interior
 // backing remains inside the shell; this is not a new traversable opening.
 for(let i=0;i<3;i++){
  const a=sill+.109+i*1.098,c=a+1.063,Z=-.228;
  b('oak',u,a-.028,Z,1.25,.116,.182,oak,632+i);
  b('oak',u,(a+c)*.5,-.337,.085,c-a,.099,oak,433+i);
  for(const [k,dx] of [-.49,-.30,-.102,.095,.299,.492].entries()){
   bar('oak',[u+dx,a+.021,Z],[u+dx,c-.040,Z],.052,.063,i%2?'#75604c':'#695441',742+i*41+k);
  }
  bar('oak',[u-.53,a+.088,Z+.026],[u+.52,c-.124,Z+.026],.087,.087,oak,48+i*37);
  bar('oak',[u+.52,a+.088,Z+.030],[u-.53,c-.124,Z+.030],.074,.081,oak,91+i*17);
 }
 for(let i=0;i<4;i++){
  const a=-.45+i*.30;
  const hi=shoulder+.36*Math.sqrt(1-(a/.64)**2);
  bar('oak',[u+a,shoulder-.162,-.20],[u+a,hi,-.20],.062,.080,oak,103+i);
 }
 return {eastStairVent:true,sill,depth:Math.abs(depth),clearWidth:2*w};
}
