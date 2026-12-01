import * as T from 'three';
import {batch,box,mat,mesh,rod,seed} from '../bracken-deck/kit.mjs';
const V=(...p)=>new T.Vector3(...p),tau=2*Math.PI;
const bark=['#50412f','#6a5038','#7d6448'].map(c=>mat(c,.97));
const greens=['#3a582a','#4c6b31','#687935','#819047','#9c9e58'].map(c=>new T.Color(c));
const leafMat=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.79,side:T.DoubleSide});
const fruits=['#d9a33c','#e3bd53','#baa245'].map(c=>mat(c,.6));
const scars=mat('#958063',.94);
function wood(g,points,r,key){
 const c=new T.CatmullRomCurve3(points),count=points.length*4,geo=new T.TubeGeometry(c,count,1,8),f=c.computeFrenetFrames(count,false),p=geo.attributes.position;
 for(let i=0;i<=count;i++){
  const u=i/count,C=c.getPointAt(u),N=f.normals[i],B=f.binormals[i],rr=r*(.13+.87*(1-u)**.84);
  for(let j=0;j<=8;j++){
   const a=j/8*tau,P=C.clone().addScaledVector(N,Math.cos(a)*rr*(1+.14*Math.sin(a*3+u+key))).addScaledVector(B,Math.sin(a)*rr*(1+.1*Math.sin(a*5-key)));
   p.setXYZ(i*9+j,...P);
  }
 }
 geo.computeVertexNormals();mesh(g,geo,bark[key%3]);return c;
}
function leaf(builder,p,a,len,w,col,s){
 const f=V(Math.cos(a),.1+s*.4,Math.sin(a)).normalize(),n=V(-Math.sin(a),-.32*s,Math.cos(a)).normalize();
 const mid=p.clone().addScaledVector(f,len*.51),top=p.clone().addScaledVector(f,len);
 const L=mid.clone().addScaledVector(n,-w),R=mid.clone().addScaledVector(n,w);mid.y+=len*.11;top.y-=len*.12;
 const k=builder.p.length/3;
 for(const q of [p,L,mid,R,top])builder.p.push(...q);
 for(const m of [.82,.92,1.1,.85,1.04])builder.c.push(col.r*m,col.g*m,col.b*m);
 builder.i.push(k,k+1,k+2,k,k+2,k+3,k+1,k+4,k+2,k+2,k+4,k+3);
}
export function quince(){
 const g=new T.Group();g.name='WSC-PROP-125 Open-pruned quince';
 const leafData={p:[],c:[],i:[]};
 const trunk=wood(g,[V(0,-.085,0),V(.095,.51,.045),V(-.04,1.01,.112),V(.14,1.63,.01),V(.35,2.04,-.12)],.186,0);
 for(let arm=0;arm<6;arm++){
  const a=arm*2.39996+.69,base=trunk.getPointAt(.42+arm*.081),w=.93+seed(arm*97+31)*.56,h=.59+seed(arm*33+27)*.72;
  const rad=V(Math.cos(a),0,Math.sin(a)),side=V(-rad.z,0,rad.x);
  const tip=base.clone().addScaledVector(rad,w).add(V(.12,h,-.05));
  const branch=wood(g,[base,base.clone().lerp(tip,.46).add(V(0,.18,0)),tip],.103-arm*.008,arm+1);
  for(let twig=0;twig<6;twig++){
   const b=branch.getPointAt(.41+twig*.10),j=-1+(twig%2)*2,q=.21+seed(twig*31+arm*19)*.55;
   const e=b.clone().addScaledVector(rad,q*.78).addScaledVector(side,j*q*.69).add(V(0,.15+seed(twig*47+arm)*.41,0));
   const s=wood(g,[b,b.clone().lerp(e,.62).add(V(0,.045,0)),e],.019+q*.017,(arm+twig+1));
   for(let n=0;n<30;n++){
    const u=.25+seed(n*71+arm*71+twig*221)*.75;
    const x=s.getPoint(u).add(V((seed(n*99+twig*71+arm)-.5)*.51,(seed(n*79+arm*41+twig*91)-.48)*.33,(seed(n*31+arm*997+twig*23)-.50)*.48));
    const k=seed(n*13+arm*37+twig*671),size=.10+k*.155;
    leaf(leafData,x,n*2.4+a+.35*j,size,size*.31,greens[(n+arm*3+twig*4)%5],seed(n+twig*110+arm*17));
   }
   if((arm*3+twig)%4!==1){
    const origin=s.getPointAt(.67),p=origin.clone().add(V(-.05,-.116,.041));
    rod(g,bark[1],origin.toArray(),p.clone().add(V(0,.07,0)).toArray(),.009,.007,5);
    const o=mesh(g,new T.SphereGeometry(1,10,7),fruits[(arm+twig)%3],...p);
    o.scale.set(.058,.086,.057);o.rotation.z=.22*j;
    const end=mesh(g,new T.IcosahedronGeometry(.021,0),bark[1],p.x+.009*j,p.y-.079,p.z);end.scale.set(1,.25,1);
   }
  }
 }
 for(let k=0;k<7;k++){
  const t=.17+k*.09,a=1.2+k*1.45,v=trunk.getPointAt(t);v.x+=Math.cos(a)*.12;v.z+=Math.sin(a)*.12;
  const o=mesh(g,new T.SphereGeometry(.012,5,4),scars,...v);o.scale.set(1,3.6,1);
 }
 const geo=new T.BufferGeometry().setIndex(leafData.i).setAttribute('position',new T.Float32BufferAttribute(leafData.p,3)).setAttribute('color',new T.Float32BufferAttribute(leafData.c,3));
 geo.computeVertexNormals();mesh(g,geo,leafMat);return batch(g);
}
const stone=['#6f7165','#8b8871','#a19d84','#7c7b6c'].map(c=>mat(c,.94)),metal=mat('#726044',.65,.58);
const shade=mat('#333c34',.95),water=mat('#365b50',.21,.07);
function lathe(g,path,m){return mesh(g,new T.LatheGeometry(path.map(p=>new T.Vector2(...p)),48),m)}
export function cistern(){
 const g=new T.Group();g.name='WSC-MODULE-074 Quince court cistern';
 lathe(g,[[0,0],[.89,0],[.95,.045],[.95,.13],[.88,.19],[.79,.21],[.77,.44],[.76,.70],[.83,.74],[.84,.84],[.80,.89],[.69,.89],[.65,.84],[.66,.75],[.60,.28],[0,.28]],stone[1]);
 for(let j=0;j<24;j++){
  const a=j/24*tau;
  const o=box(g,stone[(j+3)%4],.785*Math.cos(a),.425+(j%3)*.014,.785*Math.sin(a),.133,.48,.191);o.rotation.y=-a;
 }
 const surface=mesh(g,new T.CircleGeometry(.639,50),water,0,.708,0);surface.rotation.x=-Math.PI/2;
 for(const rr of [.258,.439,.566]){const o=mesh(g,new T.TorusGeometry(rr,.007,5,36),metal,.015,.709,-.009);o.rotation.x=-Math.PI/2;o.scale.set(1,.92,.75);}
 for(const x of [-.59,.59])for(const z of [-.59,.59])box(g,stone[2],x,.071,z,.50,.142,.50);
 rod(g,metal,[-.62,.65,-.24],[-.62,1.16,-.24],.038,.038,10);
 const a=new T.CatmullRomCurve3([V(-.62,1.13,-.24),V(-.61,1.24,-.24),V(-.50,1.27,-.22),V(-.35,1.24,-.19),V(-.31,1.17,-.19)]);
 mesh(g,new T.TubeGeometry(a,18,.026,9),metal);
 for(let i=0;i<3;i++)rod(g,shade,[-.51+i*.042,.74,.38],[-.51+i*.042,.88,.45],.018,.015,7);
 return batch(g);
}
