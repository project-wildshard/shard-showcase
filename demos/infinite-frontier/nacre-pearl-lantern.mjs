import * as T from 'three';
import {NACRE_LANTERN,nacreLanternSeat} from './nacre-lantern-field.mjs';
import {groundAtWalk,hash,noise} from './world.mjs';
const r=(a,b)=>hash(a,b,1827713);
const stone=['#a69a82','#b9ac92','#cabc9f','#bea989','#9b907b','#cdbea2'].map(c=>new T.Color(c));
const bronze=['#263f3d','#395454','#598079','#564e31','#ac8a52'].map(c=>new T.Color(c));
export function buildNacreLantern(initiallyLit=false){
 const O=NACRE_LANTERN,y0=groundAtWalk(O.x,O.z)-.15,root=new T.Group();root.name='Nacre · Pearl Lantern';root.position.set(O.x,y0,O.z);
 const P=[],C=[],F=[];
 const add=(a,h,b,c)=>{
  const q=nacreLanternSeat(a,b);P.push(q.x-O.x,h,q.z-O.z);C.push(...c.toArray());return P.length/3-1;
 };
 const rgba=(family,i,j,k=1)=>family[(Math.abs(i+j))%family.length].clone().multiplyScalar(k*(.85+.25*r(i,j)));
 function belt(y,radius,a,b,dark=false){
  const L=72,K=P.length/3;
  for(let i=0;i<a.length;i++)for(let j=0;j<=L;j++){
   const t=j/L*Math.PI*2,R=radius+b[i],X=R*Math.cos(t),Z=R*Math.sin(t),Y=y+a[i];
   const color=rgba(dark?bronze:stone,10+i,j/11|0);
   const k=add(X,Y,Z,color);
   if(i&&j)F.push(k-L-2,k-1,k,k-L-2,k,k-L-1);
  }
 }
 function shaft(){
  const rays=80;
  for(let i=0;i<26;i++){
   const low=i*.79,hi=(i+1)*.79-.022,rad=y=>5.35-.108*y+.15*Math.exp(-y*.29);
   for(let j=0;j<rays;j++){
    const a=j/rays*2*Math.PI,b=(j+1)/rays*2*Math.PI,angle=(a+b)*.5;
    const door=Math.abs(angle-Math.PI);
    const threshold=door<.245?3.4+1.62*Math.sqrt(Math.max(0,1-(door/.245)**2)):0;
    const min=Math.max(low,threshold);if(min>=hi)continue;
    const group=Math.floor((j+(i%2)*2.5)/5),stain=noise(i*.50,j*.18,35461);
    const col=stone[1].clone().lerp(stone[(group+i)%stone.length],.63).multiplyScalar(.92+.13*stain+.063*r(i,group));
    const back=col.clone().multiplyScalar(.69),rho=y=>rad(y)-.67,zlevel=(t,k,y)=>[k(y)*Math.cos(t),y,k(y)*Math.sin(t)];
    const face=(list,c)=>{const Q=list.map(p=>add(...p,c));F.push(Q[0],Q[1],Q[2],Q[0],Q[2],Q[3]);};
    face([zlevel(a,rad,min),zlevel(b,rad,min),zlevel(b,rad,hi),zlevel(a,rad,hi)],col);
    if(min<7.1){
     face([zlevel(a,rho,min),zlevel(a,rho,hi),zlevel(b,rho,hi),zlevel(b,rho,min)],back);
     if(threshold>low)face([zlevel(a,rad,min),zlevel(a,rho,min),zlevel(b,rho,min),zlevel(b,rad,min)],col.clone().multiplyScalar(.72));
    }
   }
  }
 }
 shaft();
 belt(0,5.30,[.015,.29,.52,.81],[.14,.17,.08,0]);
 belt(1.02,5.39,[0,.14,.24,.38],[0,.16,.12,0]);
 belt(12.34,4.05,[0,.12,.38,.54],[0,.13,.17,-.04]);
 belt(19.08,3.29,[0,.34,.73,1.14,1.44],[.08,.70,.92,.78,.28]);
 belt(20.55,3.77,[0,.23,.57,.71],[.12,.41,.34,.04],true);
 belt(24.30,3.83,[0,.18,.42,.67],[0,.47,.42,.20],true);
 belt(24.92,3.60,[0,.27,.67,1.27,1.96,2.63,3.18,3.41],[.22,.18,-.17,-.69,-1.36,-2.17,-3.01,-3.53],true);
 belt(28.24,.14,[0,.31,.69,.91],[.02,.013,.14,-.1],true);
 // An open lens cage: bronze ribs alternate clear panes and dark structure.
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6,d=.044,R=3.11,k=P.length/3,c=bronze[0];
  for(const Y of [21.20,24.34])for(const [t,rr] of [[a-d,R],[a+d,R],[a+d,R-.18],[a-d,R-.18]])add(Math.cos(t)*rr,Y,Math.sin(t)*rr,c);
  for(let j=0;j<4;j++){const n=k+j,m=k+(j+1)%4;F.push(n,m,m+4,n,m+4,n+4);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(P,3)).setAttribute('color',new T.Float32BufferAttribute(C,3)).setIndex(F);
 g.computeVertexNormals();g.computeBoundingSphere();
 const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.93,side:T.DoubleSide});
 m.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 pearlStone;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n pearlStone=position;');
  shader.fragmentShader=`varying vec3 pearlStone;
   float pearlH(vec2 a){vec3 q=fract(a.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
   float pearlN(vec2 q){vec2 p=floor(q),u=fract(q);u=u*u*(3.-2.*u);
    return mix(mix(pearlH(p),pearlH(p+vec2(1.,0.)),u.x),mix(pearlH(p+vec2(0.,1.)),pearlH(p+1.),u.x),u.y);}
  `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float side=atan(pearlStone.z,pearlStone.x)*4.4;
   vec2 tile=vec2(side,pearlStone.y);
   float grain=pearlN(tile*3.8+17.),wash=pearlN(tile*vec2(1.7,.13)-39.);
   float coarse=pearlN(tile*1.25+vec2(51.,10.));
   float scale=max(length(dFdx(tile)),length(dFdy(tile)));
   float pore=mix(pearlN(tile*9.5+41.),.5,smoothstep(.044,.44,scale));
   float weather=.86+.15*wash+.15*coarse+.10*grain+.10*pore;
   diffuseColor.rgb*=mix(weather,1.,smoothstep(18.85,21.5,pearlStone.y)*.78);
  `);
 };
 const wall=new T.Mesh(g,m);wall.castShadow=true;wall.receiveShadow=true;
 const lamp=new T.Mesh(new T.IcosahedronGeometry(1.04,3),new T.MeshBasicMaterial({color:'#ffb455'}));
 lamp.scale.set(1,1.24,1);lamp.position.y=22.38;
 const glass=new T.Mesh(new T.CylinderGeometry(3.04,3.05,2.94,12,1,true),
  new T.MeshPhysicalMaterial({color:'#8aa99a',roughness:.29,transparent:true,opacity:.23,metalness:.2,depthWrite:false,side:T.DoubleSide}));
 glass.position.y=22.77;
 const beam=new T.PointLight('#ffbe71',16,16,1.7);beam.position.y=21.95;
 const mantle=new T.Mesh(new T.CylinderGeometry(.47,1.02,.47,12),new T.MeshStandardMaterial({color:'#8c6a45',roughness:.73}));
 mantle.position.y=21.68;
 root.add(wall,glass,beam,lamp,mantle);
 let lit=!!initiallyLit;
 function illuminate(){lamp.visible=lit;beam.visible=lit;}
 illuminate();
 return {root,ground:y0,receipt:{height:29.15,stoneFaces:F.length/3,lensSupports:12},lit:()=>lit,ignite(){lit=true;illuminate();},
  update(t){if(lit){lamp.material.color.setRGB(1,.59+.075*Math.sin(2.5*t),.23+.042*Math.cos(3.2*t));beam.intensity=16+1.2*Math.sin(3.4*t);}},
  dispose(){[wall,lamp,glass,mantle].forEach(v=>{v.geometry.dispose();v.material.dispose();});}};
}
