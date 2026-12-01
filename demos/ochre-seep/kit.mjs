import * as T from 'three';
import {batch,mat,mesh,rod,extrude,seed} from '../bracken-deck/kit.mjs';
const rock=['#434c49','#4a514a','#54534b','#393f3f','#564e43','#646457'].map(x=>mat(x,.92));
const iron=['#976746','#9d774e','#806241','#ac7547'].map(x=>mat(x,.96));
const leafColors=['#79805a','#a8975e','#756944','#8d7b4d','#6b7454','#867b46'];
const bladeMats=leafColors.map(x=>{const m=mat(x,.94);m.side=T.DoubleSide;return m});
const stem=mat('#6b7454',.94);
const V=(...a)=>new T.Vector3(...a);
function shard(g,p,h,r,k,oxidized=false){
 const v=[],ix=[],n=6+k%3;
 for(let i=0;i<4;i++)for(let j=0;j<n;j++){
  const a=j/n*Math.PI*2, f=r*[1.02,1,.94,.59][i]*(.80+seed(k*43+j*119)*.32);
  const y=h*[0,.30,.83,1][i] + (i>1?(seed(k*227+j*31)-.5)*h*.21:0);
  v.push(Math.cos(a)*f+y*(seed(k*31)-.5)*.50,y,Math.sin(a)*f*(.73+seed(k*37)*.38));
  if(i){const a=(i-1)*n+j,b=(i-1)*n+(j+1)%n;ix.push(a,a+n,b,b,a+n,b+n)}
 }
 for(let j=1;j<n-1;j++){const t=3*n;ix.push(t,t+j+1,t+j);}
 const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(ix);geo.computeVertexNormals();
 const o=mesh(g,geo,oxidized?iron[k%4]:rock[k%6],...p);o.rotation.y=seed(k*17+114)*Math.PI*2;
}
export function terrace(){
 const g=new T.Group();g.name='WSC-MODULE-070 Slag seep basalt bank';
 for(let j=0;j<3;j++)for(let i=0;i<16;i++){
  const x=-2.49+i*.323+(j%2?.11:0),k=i+41*j;
  const z=-.58+j*.426+.15*Math.sin(i*.43)+.082*(seed(k+28)-.5);
  const peak=(.18+.88*Math.pow(Math.sin((i+1)/17*Math.PI),.62))*(1-j*.25);
  shard(g,[x,-.025,z],peak*(.465+seed(k*72)*.59),.215+seed(k*92)*.21,k,i%7===3&&j>=1);
 }
 for(let i=0;i<36;i++){
  const x=-2.56+seed(i*83+9)*5.12,z=.53+seed(i*17+5)*.34+.13*Math.sin(x*2);
  shard(g,[x,-.012,z],.055+seed(i*77+3)*.115,.052+seed(i*78+3)*.135,257+i,i%4!==0);
 }
 return batch(g);
}
export function rush(){
 const g=new T.Group();g.name='WSC-PROP-120 Ironlace rush clump';
 for(let i=0;i<33;i++){
  const a=seed(i*41)*6.283,dx=Math.cos(a),dz=Math.sin(a),r=.05+.17*seed(i*39);
  const h=.35+seed(i*37+2)*.635,l=.15+seed(i*82+5)*.36,w=.019+seed(i*23)*.036;
  const xs=dx*r,zs=dz*r,p=[],ix=[];
  for(let j=0;j<=7;j++){
   const t=j/7,side=w*(.21+.82*Math.sin(Math.PI*t*.92))*Math.pow(1-t,.56),bend=l*t*t;
   const curl=.035*Math.sin(t*3+i),y=h*(t-.24*t*t*t),x=xs+dx*bend-dz*curl,z=zs+dz*bend+dx*curl;
   p.push(x+dz*side,y,z-dx*side,x,y+.007*Math.sin(t*Math.PI),z,x-dz*side,y,z+dx*side);
   if(j)for(let k=0;k<2;k++){const a=(j-1)*3+k;ix.push(a,a+1,a+3,a+1,a+4,a+3)}
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals();mesh(g,geo,bladeMats[i%6]);
  if(i%6===0){
   const y=h*.99+.12,x=xs+dx*l*.49,z=zs+dz*l*.49;
   rod(g,stem,[xs,0,zs],[x,y,z],.008,.004,5);
   rod(g,iron[i%4],[x,y-.14,z],[x+.016,y+.006,z],.028,.013,7);
  }
 }
 return batch(g);
}
