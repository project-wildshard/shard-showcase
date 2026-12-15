import * as T from 'three';
import {TILE,SEED,hash,noise,renderedHeight,NEAR,WATER} from './world.mjs';
import {nacreZone,nacreLocal,nacreShore,nacreWalk,nacreBarLocal} from './nacre-sound-field.mjs';
import {nacreLanternLocal} from './nacre-lantern-field.mjs';
const stone=['#ada178','#d2c7a4','#7d826e','#d1c2a0','#8f886f'].map(s=>new T.Color(s));
const leaf=['#65743e','#8d9255','#5e7357','#b1a975'].map(s=>new T.Color(s));
const R=(a,b,c)=>hash(a,b,SEED+18213+c);
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.91,side:T.DoubleSide});
export function growNacreShingle(cx,cz,n=NEAR,sample=null){
 const X=cx*TILE,Z=cz*TILE;
 if(nacreZone(X+TILE/2,Z+TILE/2)<.46)return null;
 const P=[],C=[],I=[],ground=sample??((x,z)=>renderedHeight(cx,cz,x,z,n));
 let flake=0,grass=0;
 const v=(x,y,z,colour)=>{P.push(x-X,y,z-Z);C.push(...colour.toArray());return P.length/3-1;};
 for(let j=0;j<25;j++)for(let i=0;i<25;i++){
  const a=cx*25+i,b=cz*25+j,x=X+(i+.13+.75*R(a,b,1))*TILE/25,z=Z+(j+.13+.75*R(a,b,3))*TILE/25;
  const q=nacreLocal(x,z),seaward=q.v-nacreShore(q.s),bar=nacreBarLocal(x,z);
  if(seaward<-9||seaward>350||Math.abs(q.v-nacreWalk(q.s))<10.6||
    (bar.t>-.03&&bar.t<1.03&&Math.abs(bar.offset)<9.5)||nacreLanternLocal(x,z).r<8.6)continue;
  const h=ground(x,z),grade=Math.hypot(ground(x+2,z)-h,ground(x,z+2)-h)*.5;
  if(h<WATER+.16||grade>.67)continue;
  const deposition=noise(q.s*.019+37,q.v*.023-71,SEED+63687);
  if(R(a,b,5)<.84-deposition*.53)continue;
  if(R(a,b,107)>.47||seaward<25){
   const r=.24+2.25*R(a,b,11)**2,H=r*(.19+.36*R(a,b,12)),ang=.84+.84*R(a,b,13),u=Math.cos(ang),w=Math.sin(ang),
      hue=stone[Math.floor(R(a,b,14)*stone.length)],start=P.length/3,K=8;
   for(let row=0;row<3;row++)for(let k=0;k<K;k++){
    const t=2*Math.PI*k/K+.18*row,l=r*(row===2?.70:1)*(.65+.43*R(a+k,b,18)),dx=l*Math.cos(t),dz=l*.54*Math.sin(t);
    const xx=x+u*dx-w*dz+.1*row,zz=z+w*dx+u*dz,yy=row? h+row*.50*H+H*.265*Math.cos(t):ground(xx,zz)-.10;
    const id=v(xx,yy,zz,hue.clone().multiplyScalar(.75+row*.08+.23*R(a+k,b+row,26)));
    if(row){const b0=start+row*K+(k+1)%K;I.push(id-K,b0-K,id,id,b0-K,b0);}
   }
   const k=v(x+.22,h+1.07*H,z,hue.clone().multiplyScalar(1.03));
   for(let n=0;n<K;n++)I.push(start+2*K+n,start+2*K+(n+1)%K,k);
   flake++;
  }else{
   const spin=R(a,b,313)*6.28,base=leaf[Math.floor(R(a,b,14)*leaf.length)];
   for(let k=0;k<13;k++){
    const t=spin+k*2.39996,d=.45*R(a+k,b,17),xx=x+d*Math.cos(t),zz=z+d*Math.sin(t),floor=ground(xx,zz),
     H=.25+.95*R(a+k,b,15)**1.2,W=.033+.027*R(a+k,b,16),sx=Math.cos(t),sz=Math.sin(t);
    for(let j=0;j<6;j++){
     const s=j/5,AX=xx+(.43*sz+.23)*s*s,AZ=zz+(.43*sx+.15)*s*s,Y=floor+.99*H*Math.sin(s*1.57),w=W*(1.-s*s)*(.91-.24*s);
     const c=base.clone().lerp(leaf[3],.23+.49*s).multiplyScalar(.64+.36*s+.15*R(a+k,b,1));
     const n=v(AX+w*sx,Y,AZ+w*sz,c),b1=v(AX,Y+w*.28,AZ,c.clone().multiplyScalar(1.14)),n2=v(AX-w*sx,Y,AZ-w*sz,c);
     if(j)I.push(n-3,n,b1,n-3,b1,b1-3,b1-3,b1,n2,b1-3,n2,n2-3);
    }
   }
   grass++;
  }
 }
 if(!I.length)return null;
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(I);
 g.computeVertexNormals();g.computeBoundingSphere();
 const mesh=new T.Mesh(g,mat);mesh.receiveShadow=true;mesh.name='Nacre · shingle and salt grass';
 return {mesh,flake,grass};
}
