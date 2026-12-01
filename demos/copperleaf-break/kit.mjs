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
const splitWood=new T.MeshStandardMaterial({name:'Split heartwood endgrain',roughness:.99,vertexColors:true,side:T.DoubleSide});
function endgrain(g,x,y,z,side,R,k){
 const p=[],uv=[],ix=[],col=[],n=27;
 const rings=['#503b2c','#775332','#886342','#ad8858','#886746','#b6915f','#795938','#493e32'].map(a=>new T.Color(a));
 for(let i=0;i<rings.length;i++)for(let j=0;j<=n;j++){
  const a=j/n*Math.PI*2,q=j%n,t=.014+i/7*.986,r=R*t*(1+Math.cos(a*3+k)*.080+Math.sin(a*6+k)*.062),crimp=.44*seed(q*31+k)+.54*Math.sin(a*2.2+k)**2;
  p.push(x+side*(.020*t+.135*crimp*t*t),y+Math.sin(a)*r,z+Math.cos(a)*r);
  uv.push(.5+.5*Math.sin(a)*t,.5+.5*Math.cos(a)*t);
  C(col,rings[i].clone().multiplyScalar(.68+.39*seed(q*8+k)+.14*crimp));
  if(i<7&&j<n){const u=i*(n+1)+j;ix.push(u,u+1,u+n+1,u+1,u+n+2,u+n+1);}
 }
 mesh(g,verts(p,uv,ix,col),splitWood);
}
const leaf=new T.MeshStandardMaterial({name:'Willow leaves',vertexColors:true,side:T.DoubleSide,roughness:.83});
const fungi=new T.MeshStandardMaterial({name:'Concentric bronze polypores',vertexColors:true,side:T.DoubleSide,roughness:.83});
const moss=new T.MeshStandardMaterial({name:'Cushion moss',vertexColors:true,roughness:.96});
const C=(array,col)=>array.push(col.r,col.g,col.b);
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
 mesh(g,verts(pos,uv,ix,color),bark);return curve;
}
const leaves=['#a3b36d','#6c874c','#4d6935','#b6a958','#848943','#adbe7b'].map(c=>new T.Color(c));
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
  for(let j=0;j<7;j++){
   const u=.27+j*.113;const p=show.getPointAt(u),tang=show.getTangentAt(u);
   const l=range(j*517+i*61,.31,.68),a2=a+(j%2?-1:1)*(1.05+seed(i*17+j)*.46),axis=V(Math.cos(a2),.11+seed(i*64+j)*.26,Math.sin(a2));
   const end=p.clone().addScaledVector(axis,l);end.y-=.20+seed(i*j+61)*.17;
   const root=bough(roots,[p.toArray(),p.clone().addScaledVector(axis,l*.58).toArray(),end.toArray()],t=>.001+.008*(1-t),3,4,88+i*5+j);
   for(let k=0;k<10;k++){
    const q=(k+.6)/10,c=root.getPointAt(q),signed=k%2?-1:1,dir=V(Math.cos(a2+signed*.85),range(i*j+k*71,-.34,.12),Math.sin(a2+signed*.85)).normalize();
    const normal=V(-dir.z,range(i*99+k*12,-.34,.34),dir.x).normalize();
    sprays.push([c,dir,normal,range(i*151+j*61+k*9,.021,.038),range(i*31+j*15+k,.112,.207),Math.floor(seed(i*33+j*14+k*61)*leaves.length)]);
   }
  }
 }
 blades(g,sprays);return batch(g);
}
function polypore(g,params){
 const pos=[],uv=[],ix=[],col=[];
 for(const [x,y,z,a,rad,id] of params){
  const o=V(x,y,z),r=V(Math.cos(a),.10,Math.sin(a)).normalize(),s=V(-r.z,0,r.x).normalize();
  const bands=['#6e3c20','#624231','#a16c40','#79482d','#bd8c53','#dfa976','#e4c08f'].map(c=>new T.Color(c));
  const base=pos.length/3;
  for(let k=0;k<=bands.length;k++)for(let j=0;j<=13;j++){
   const b=(j/13-.5)*Math.PI*1.18,t=(Math.min(k,6)+.10)/6.1,h=rad*(1+.05*Math.sin(b*9+id)+.04*Math.cos(b*13+id));
   const p=o.clone().addScaledVector(r,Math.cos(b)*h*t).addScaledVector(s,Math.sin(b)*h*t*.88);
   p.y+=rad*(.075*Math.sin(b*4+id)*t*t+.10*Math.sin(t*2.1)-.07*t*t-(k===7?.105:0));
   pos.push(...p);uv.push(j/13,t);C(col,bands[Math.min(6,k)].clone().multiplyScalar((k===7?.65:1)*(.78+.30*Math.sin(b*2.4+id)**2+.13*seed(j*81+k*7+id))));
   if(k<7&&j<13){const n=base+k*14+j;ix.push(n,n+1,n+14,n+1,n+15,n+14);}
  }
 }
 mesh(g,verts(pos,uv,ix,col),fungi);
}
export function deadfall(){
 const g=new T.Group();g.name='WSC-PROP-134 | Coppercap deadfall';
 const rad=t=>.20+.085*Math.sin(t*Math.PI)-.046*t;
 const log=bough(g,[[-1.15,.18,-.055],[-.67,.25,.01],[.18,.291,.055],[.68,.292,.076],[1.24,.22,.10]],rad,24,33,176);
 const barkPoint=(t,a,inset)=>{
  const p=log.getPointAt(t),r=rad(t)+inset;
  return [p.x,p.y+r*Math.sin(a),p.z+r*Math.cos(a)];
 };
 for(let i=0;i<29;i++){
  const t=range(i*29+12,.11,.87),a=range(i*61+38,-.41,1.82),d=range(i*91+93,.053,.146);
  const ps=[barkPoint(t-d,a-.014,.005),barkPoint(t+d*.1,a-.046,.007),barkPoint(t+d,a+.015,.005),
   barkPoint(t+d*.21,a+.043,.003),barkPoint(t,a,.011)];
  const color=[],c=new T.Color(['#594638','#776349','#6a5541','#3b392e'][i%4]);
  for(let j=0;j<5;j++)C(color,c.clone().multiplyScalar(j===4?1.13:range(j*27+i*62,.69,1.08)));
  mesh(g,verts(ps.flat(),[0,0,.33,.2,1,0,.58,1,.49,.5],[0,1,4,1,2,4,2,3,4,3,0,4],color),splitWood);
 }
 endgrain(g,1.205,.228,.103,1,.162,110);endgrain(g,-1.111,.187,-.055,-1,.202,331);
 for(const sign of [-1,1])for(let i=0;i<8;i++){
  const a=i*2.39996,r=sign>0?.147:.189,x=sign>0?1.20:-1.12,z=sign>0?.10:-.052,y=sign>0?.226:.185;
  const dy=r*Math.sin(a),dz=r*Math.cos(a),l=range(i*51+122,.075,.22);
  bough(g,[[x-.14*sign,y+dy*.95,z+dz*.99],[x,y+dy,z+dz],[x+sign*l,y+dy*1.04,z+dz*.89]],t=>.006+.021*(1-t),5,7,395+i);
 }
 for(let i=0;i<7;i++){
  const tx=range(i*17+53,-.87,.86),a=i*2.1,r=.21;
  bough(g,[[tx,.25+Math.sin(a)*.11,r*Math.cos(a)*.62],[tx+range(i*5+3,-.12,.19),.25+Math.sin(a)*.22,r*Math.cos(a)],[tx+.26,.23+Math.sin(a)*.31,r*Math.cos(a)*1.25]],t=>.015+.062*(1-t),7,8,964+i);
 }
 const rows=[];
 for(let i=0;i<33;i++){
  const t=(i<19?.22:.69)+range(i*34+49,-.115,.115),b=range(i*82+5,-.30,.94);
  const at=barkPoint(t,b,.006);
  rows.push([...at,Math.PI*.5+range(i*31,.04,.81)*(i%2?-1:1),range(i*92+168,.047,.144),i]);
 }
 polypore(g,rows);
 for(let i=0;i<126;i++){
  const t=[.29,.49,.81][i%3]+range(i*27+271,-.09,.09),a=range(i*67+39,.66,2.05);
  const at=barkPoint(t,a,-.002);
  const geo=new T.IcosahedronGeometry(1,0);const c=new T.Color(['#747343','#8c8139','#4d5129','#99884c'][i%4]);
  const color=[];const count=geo.getAttribute('position').count;for(let j=0;j<count;j++)C(color,c.clone().multiplyScalar(range(j*75+i*8,.65,1.2)));geo.setAttribute('color',new T.Float32BufferAttribute(color,3));
  const o=mesh(g,geo,moss,...at);o.scale.set(range(i*80+4,.023,.073),range(i*72+4,.009,.026),range(i*83+4,.019,.062));
 }
 return batch(g);
}
