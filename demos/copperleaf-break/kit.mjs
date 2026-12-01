import * as T from 'three';
import {batch,mat,mesh,seed} from '../bracken-deck/kit.mjs';
const V=(...p)=>new T.Vector3(...p);
const mix=(a,b,t)=>a+(b-a)*t;
const barkTones=['#686051','#90806d','#3d3a32'].map(x=>new T.Color(x));
const range=(n,min,max)=>mix(min,max,seed(n));
const verts=(positions,uvs,ix,col)=>{
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
 if(col.length)g.setAttribute('color',new T.Float32BufferAttribute(col,3));
 g.setIndex(ix);g.computeVertexNormals();return g;
};
const bark=new T.MeshStandardMaterial({name:'Furrowed ashy bark',vertexColors:true,roughness:.98});
const cambium=mat('#937250',.97),core=mat('#56493b',.96);
const leaf=new T.MeshStandardMaterial({name:'Willow leaves',vertexColors:true,side:T.DoubleSide,roughness:.83});
const fungi=new T.MeshStandardMaterial({name:'Concentric bronze polypores',vertexColors:true,side:T.DoubleSide,roughness:.83});
const moss=new T.MeshStandardMaterial({name:'Cushion moss',vertexColors:true,roughness:.96});
const C=(array,col)=>array.push(col.r,col.g,col.b);
function xy(tang){
 const a=V(0,1,0);if(Math.abs(a.dot(tang))>.94)a.set(1,0,0);
 const x=V().crossVectors(a,tang).normalize(),y=V().crossVectors(tang,x).normalize();return [x,y];
}
function bough(g,p,radius,n,steps,key){
 const curve=new T.CatmullRomCurve3(p.map(a=>V(...a)),false,'catmullrom',.34);
 const f=curve.computeFrenetFrames(steps,false),pos=[],uv=[],ix=[],color=[];
 for(let i=0;i<=steps;i++){
  const t=i/steps,o=curve.getPointAt(t),r=radius(t);
  for(let j=0;j<=n;j++){
   const a=j/n*Math.PI*2,k=j%n,s=(i<3?1.24:1.0);
   const q=o.clone().addScaledVector(f.normals[i],Math.cos(a)*r*(1+.21*(seed(k*8+key)-.5)*s)).addScaledVector(f.binormals[i],Math.sin(a)*r*(1+.16*(seed(k*23+key)-.5)*s));
   pos.push(...q);uv.push(t,j/n);
   const c=barkTones[0].clone().lerp(barkTones[k%4===1?1:2],seed(k*31+key)*.69).multiplyScalar(.86+.39*seed((k+7)*12+i*.2+key));C(color,c);
   if(i<steps&&j<n){const a=i*(n+1)+j;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1);}
  }
 }
 // Wrap around ring winding so bark surfaces receive outward normals.
 for(let i=0;i<ix.length;i+=3)[ix[i+1],ix[i+2]]=[ix[i+2],ix[i+1]];
 mesh(g,verts(pos,uv,ix,color),bark);return curve;
}
const leaves=['#a7ad67','#7a8247','#666f39','#bfaf60','#9b8c51','#b7c393'].map(c=>new T.Color(c));
function blades(g,rows){
 const pos=[],uv=[],ix=[],col=[];
 for(const [o,a,b,w,h,k] of rows){
  const a0=pos.length/3;
  const spine=t=>o.clone().addScaledVector(a,h*t).add(V(0,-h*.52*t*t,0));
  const c=leaves[k%leaves.length],s=(t,x)=>spine(t).addScaledVector(b,x*w).add(V(0,(1-Math.abs(x))*.08*h*Math.sin(t*Math.PI),0));
  const list=[[0,0],[.32,-.72],[.32,0],[.32,.72],[.68,-.63],[.68,0],[.68,.63],[1,0]];
  for(const [t,x] of list){pos.push(...s(t,x));uv.push(x*.5+.5,t);C(col,c.clone().multiplyScalar(.8+.26*t+.18*(x===0)));}
  for(const i of [0,1,2,0,2,3,1,4,2,4,5,2,2,5,3,5,6,3,4,7,5,5,7,6])ix.push(a0+i);
 }
 mesh(g,verts(pos,uv,ix,col),leaf);
}
export function willow(){
 const g=new T.Group();g.name='WSC-PROP-133 | Grey Willow';
 const roots=new T.Group();g.add(roots);
 bough(roots,[[0,.004,0],[.02,.38,-.012],[.115,.82,-.044],[.065,1.26,-.08],[.26,1.79,-.02],[.40,2.20,.10],[.39,2.80,.18]],
  t=>.008+.14*(1-t)**1.29+.038*Math.exp(-14*t),14,24,841);
 for(let i=0;i<5;i++){
  const t=i*1.19+.14,x=Math.cos(t),z=Math.sin(t),w=range(i*99+34,.27,.47);
  bough(roots,[[0,.18,0],[x*.15,.095,z*.15],[x*w,.012,z*w]],u=>.004+.046*(1-u),7,6,739+i);
 }
 const sprays=[];
 for(let i=0;i<13;i++){
  const a=i*2.39996+.31,x=Math.cos(a),z=Math.sin(a);
  const y=1.06+i*.124+range(i*19+93,-.13,.10),dx=.07+y*.087,l=range(i*9+45,.77,1.44)*(1-.10*i/13);
  const rise=range(i*84+31,.29,1.13),ox=x*l,oz=z*l;
  const show=bough(roots,[[dx,y,-.057],[dx+ox*.27,y+rise*.37,oz*.26],[dx+ox*.72,y+rise*.91,oz*.77],[dx+ox,y+rise*.76,oz]],
    t=>.002+(i<5?.045:.030)*(1-t)**1.48,8,13,393+i);
  for(let j=0;j<5;j++){
   const u=.34+j*.143;const p=show.getPointAt(u),tang=show.getTangentAt(u);
   const l=range(j*517+i*61,.31,.68),a2=a+(j%2?-1:1)*(1.05+seed(i*17+j)*.46),axis=V(Math.cos(a2),.11+seed(i*64+j)*.26,Math.sin(a2));
   const end=p.clone().addScaledVector(axis,l);end.y-=.20+seed(i*j+61)*.17;
   const root=bough(roots,[p.toArray(),p.clone().addScaledVector(axis,l*.58).toArray(),end.toArray()],t=>.001+.008*(1-t),4,5,88+i*5+j);
   for(let k=0;k<9;k++){
    const q=(k+.6)/9,c=root.getPointAt(q),signed=k%2?-1:1,dir=V(Math.cos(a2+signed*.85),range(i*j+k*71,-.34,.12),Math.sin(a2+signed*.85)).normalize();
    const normal=V(-dir.z,range(i*99+k*12,-.34,.34),dir.x).normalize();
    sprays.push([c,dir,normal,range(i*151+j*61+k*9,.016,.031),range(i*31+j*15+k,.092,.194),Math.floor(seed(i*33+j*14+k*61)*leaves.length)]);
   }
  }
 }
 blades(g,sprays);return batch(g);
}
function polypore(g,params){
 const pos=[],uv=[],ix=[],col=[];
 for(const [x,y,z,a,rad,id] of params){
  const o=V(x,y,z),r=V(Math.cos(a),.38,Math.sin(a)).normalize(),s=V(-r.z,0,r.x).normalize();
  const bands=['#6e3c20','#624231','#a16c40','#79482d','#bd8c53','#dfa976','#e4c08f'].map(c=>new T.Color(c));
  const base=pos.length/3;
  for(let k=0;k<bands.length;k++)for(let j=0;j<=13;j++){
   const b=(j/13-.5)*Math.PI*1.18,t=(k+.10)/6.1,h=rad*(1+.05*Math.sin(b*9+id)+.04*Math.cos(b*13+id));
   const p=o.clone().addScaledVector(r,Math.cos(b)*h*t).addScaledVector(s,Math.sin(b)*h*t*.88);
   p.y+=rad*(.11*Math.sin(b*4+id)*t*t+.12*Math.sin(t*2.1)-.13*t*t);
   pos.push(...p);uv.push(j/13,t);C(col,bands[k].clone().multiplyScalar(.78+.30*Math.sin(b*2.4+id)**2+.13*seed(j*81+k*7+id)));
   if(k<6&&j<13){const n=base+k*14+j;ix.push(n,n+1,n+14,n+1,n+15,n+14);}
  }
 }
 mesh(g,verts(pos,uv,ix,col),fungi);
}
export function deadfall(){
 const g=new T.Group();g.name='WSC-PROP-134 | Coppercap deadfall';
 bough(g,[[-1.15,.18,-.055],[-.67,.25,.01],[.18,.291,.055],[.68,.292,.076],[1.24,.22,.10]],
  t=>.20+.085*Math.sin(t*Math.PI)-.046*t,18,30,176);
 const end=mesh(g,new T.CylinderGeometry(.145,.145,.024,19),cambium,1.245,.22,.10);end.rotation.z=Math.PI/2;
 const dark=mesh(g,new T.CylinderGeometry(.072,.071,.029,13),core,1.249,.22,.10);dark.rotation.z=Math.PI/2;
 const left=mesh(g,new T.CylinderGeometry(.166,.18,.023,16),core,-1.157,.18,-.055);left.rotation.z=Math.PI/2;
 for(let i=0;i<7;i++){
  const tx=range(i*17+53,-.87,.86),a=i*2.1,r=.21;
  bough(g,[[tx,.25+Math.sin(a)*.11,r*Math.cos(a)*.62],[tx+range(i*5+3,-.12,.19),.25+Math.sin(a)*.22,r*Math.cos(a)],[tx+.26,.23+Math.sin(a)*.31,r*Math.cos(a)*1.25]],t=>.015+.062*(1-t),7,8,964+i);
 }
 const rows=[];
 for(let i=0;i<33;i++){
  const x=(i<19?-.68:.55)+range(i*34+49,-.28,.28),b=range(i*82+5,-.52,.91),w=.23+seed(i*7+51)*.04;
  rows.push([x,.236+w*Math.sin(b),.071+w*Math.cos(b),Math.PI*.5+range(i*31,.04,1.23)*(i%2?-1:1),range(i*92+168,.041,.124),i]);
 }
 polypore(g,rows);
 for(let i=0;i<75;i++){
  const x=range(i*27+271,-1.0,1.08),a=range(i*67+39,.50,2.1),r=.236+Math.sin((x+1.1)*1.4)*.034;
  const geo=new T.IcosahedronGeometry(1,0);const c=new T.Color(['#747343','#8c8139','#4d5129','#99884c'][i%4]);
  const color=[];const count=geo.getAttribute('position').count;for(let j=0;j<count;j++)C(color,c.clone().multiplyScalar(range(j*75+i*8,.65,1.2)));geo.setAttribute('color',new T.Float32BufferAttribute(color,3));
  const o=mesh(g,geo,moss,x,.257+r*Math.sin(a),.055+r*Math.cos(a));o.scale.set(range(i*80+4,.03,.10),range(i*72+4,.015,.051),range(i*83+4,.03,.077));
 }
 return batch(g);
}
