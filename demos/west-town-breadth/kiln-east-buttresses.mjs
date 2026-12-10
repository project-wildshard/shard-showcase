import * as T from 'three';
const C=s=>new T.Color(s),v=p=>new T.Vector2(...p);
const rect=(l,b,r,h)=>[[l,b],[r,b],[r,h],[l,h]];
const R=k=>{const x=Math.sin(k*27.53+.714)*37929.41;return x-Math.floor(x);};
const head=(x,r,y,s,up)=>[[x-r,y],[x+r,y],[x+r,s],...Array.from({length:18},(_,i)=>{const a=(i+1)*Math.PI/18;return [x+r*Math.cos(a),s+up*Math.sin(a)];})];

// Side wall is secondary to the glazed gable. Build two kiln pressure bays
// and retain the continuous clay roof and entrance in the orthogonal wall.
export function sculptKilnEastButtresses({d,t,w,h,prism}){
 const stone=C('#9e8d73'),clay=C('#8b705b'),chalk=C('#aea08a'),oak=C('#554c3e'),iron=C('#504f43'),soot=C('#383933');
 const b=(m,x,y,z,W,H,L,c)=>d.box(m,W,H,L,x,y,z,c,t);
 const p=(m,q,a,b,c)=>d.add(m,prism(q,a,b),c,t,.020);
 const cast=(left,right,start,top,z,slots,m,tone)=>{
  const s=new T.Shape(rect(left,start,right,top).map(v));
  for(const q of slots)s.holes.push(new T.Path(head(q.x,q.r,q.y,q.s,q.up).map(v)));
  d.add(m,new T.ExtrudeGeometry(s,{depth:.44,bevelEnabled:false}).translate(0,0,z-.44),tone,t,.016);
 };
 const zones=[{lo:-w*.5,hi:-w*.2,z:-.113},{lo:-w*.2,hi:w*.12,z:-.043},{lo:w*.12,hi:w*.5,z:.013}];
 const vents=[{x:-w*.355,r:.46,y:1.07,s:2.03,up:.22},{x:-w*.036,r:.74,y:3.71,s:5.16,up:.404},{x:w*.310,r:.71,y:3.91,s:5.23,up:.398},
 {x:-w*.349,r:.464,y:6.46,s:7.13,up:.305},{x:w*.310,r:.477,y:6.52,s:7.27,up:.332}];
 const band=Math.min(8.29,h-.21);
 if(w<8.3||h<8.25)throw Error('Kiln east compression bay outside original envelope');
 let rails=0;
 for(const [i,q] of zones.entries()){
  cast(q.lo,q.hi,.012,band,q.z,vents.filter(s=>s.x>q.lo&&s.x<q.hi),i===2?'limestone':'plaster',chalk.clone().lerp(stone,.18+.21*i));
  b('limestone',(q.lo+q.hi)*.5,.283,q.z+.046,q.hi-q.lo-.028,.501,.252,stone);
  b('limestone',(q.lo+q.hi)*.5,6.189,q.z+.038,q.hi-q.lo-.014,.103,.178,stone);
 }
 if(h>band)cast(-w*.5,w*.5,band-.001,h,-.058,[],'plaster',chalk);
 function rib(x,zz,s){
  const levels=[[0,.47,.269],[.32,.463,.265],[.57,.339,.233],[2.94,.271,.197],[3.31,.236,.161],[5.94,.201,.102],[7.65,.182,.067],[8.03,.166,.028]];
  const pts=[];
  for(const [y,r,g] of levels)pts.push(x-r,y,zz+g,x+r,y,zz+g,x+r,y,zz-.124,x-r,y,zz-.124);
  const idx=[0,2,1,0,3,2],k=pts.length/3-4;
  for(let j=0;j<levels.length-1;j++)for(let a=0;a<4;a++){
   const f=j*4+a,g=j*4+(a+1)%4;idx.push(f,g,g+4,f,g+4,f+4);
  }
  idx.push(k,k+1,k+2,k,k+2,k+3);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(idx);g.computeVertexNormals();
  d.add('limestone',g,stone.clone().lerp(clay,s),t,.029);
  b('limestone',x,.083,zz+.095,.976,.164,.403,stone.clone().multiplyScalar(.82));
 }
 for(const [i,x] of [[0,-w*.499+.488],[1,-w*.2],[2,w*.12],[3,w*.499-.47]])rib(x,i===0?-.061:-.013,.08+i*.137);
 for(const [i,q] of vents.entries()){
  const {x,y,r,s,up}=q,z=zones.find(q=>q.lo<x&&q.hi>x).z,fill=i===0?soot:oak;
  p('oak',head(x,r,y,s,up),z-.436,z-.401,fill.clone().multiplyScalar(.71));
  b('limestone',x,y-.055,z+.039,r*2+.314,.109,.257,stone);
  for(const f of [-1,1])for(let n=0;n<5;n++){
   const H=(s-y)/5;
   b('limestone',x+f*(r+.067),y+(n+.5)*H,z+.034,.146,H-.017,.224,stone.clone().multiplyScalar(.83+.27*R(n*97+f+i*73)));
  }
  for(let n=0;n<13;n++){
   const a=(n+.036)*Math.PI/13,b=(n+.966)*Math.PI/13,d=(a,j)=>[x+(r+j)*Math.cos(a),s+(up+j)*Math.sin(a)];
   p('limestone',[d(a,0),d(a,.132),d(b,.132),d(b,0)],z-.08,z+.127,stone.clone().lerp(clay,.25).multiplyScalar(.88+.24*R(i*31+n*79)));
  }
  const n=i===0?5:7;
  for(let k=0;k<n;k++){
   const cy=y+.062+(s-y-.10)*k/n;
   d.add(i===0?'iron':'oak',new T.BoxGeometry(r*2-.074,.048,.135).rotateX(-.47).translate(x,cy,z-.148),(i===0?iron:oak).clone().multiplyScalar(.83+.24*R(k*41+i*97)),t,.014);
   rails++;
  }
 }
 return {replacedPlainFace:true,pressureRibs:4,splayedVents:5,baffleSlats:rails,maxProjection:.284,noDoorAdded:true,nativeRoofAndCollisionKept:true};
}
