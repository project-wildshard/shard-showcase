import * as T from 'three';
import {batch,box,mat,mesh,rod} from '../bracken-deck/kit.mjs';
const frame=mat('#344346',.64,.57), copper=mat('#a96747',.55,.62), seam=mat('#7a5948',.48,.62), zinc=mat('#869298',.51,.65);
const green=mat('#476e67',.74,.40), black=mat('#232a2a',.83,.15), ceramic=mat('#bea985',.45,.12), band=mat('#655848',.68,.55);
function loop(g,m,r,t,x,y,z){
 const o=mesh(g,new T.TorusGeometry(r,t,8,40),m,x,y,z);o.rotation.x=Math.PI/2;return o;
}
export function hood(){
 const g=new T.Group();g.name='WSC-MODULE-057 Copper condensate weather hood';
 box(g,frame,0,.054,0,2.04,.108,1.43);
 box(g,green,0,.45,0,1.79,.79,1.19);
 for(const x of [-.87,.87])for(const z of [-.57,.57]){
   box(g,frame,x,.47,z,.087,.84,.095);
   for(const a of [-1,1])rod(g,zinc,[x+a*.064,.105,z],[x+a*.064,.128,z],.026,.026,6);
 }
 for(const z of [-.606,.606]){
  box(g,black,0,.497,z,1.53,.59,.035);
  for(let k=0;k<7;k++){
   const y=.235+k*.078;
   for(const x of [-.402,.402]){
    const l=box(g,k%2?green:frame,x,y,z*1.015,.757,.037,.093);
    l.rotation.x=Math.sign(z)*.43;
   }
  }
  box(g,frame,0,.495,z*1.03,.023,.63,.051);
 }
 const xs=24,y=x=>.84+.435*Math.sqrt(Math.max(0,1-(x/1.10)**2));
 const v=[],ix=[];
 for(let i=0;i<=xs;i++){const x=-1.10+2.20*i/xs;v.push(x,y(x),-.75,x,y(x),.75);}
 for(let i=0;i<xs;i++){const a=2*i;ix.push(a,a+1,a+2,a+1,a+3,a+2);}
 const roof=new T.BufferGeometry();roof.setAttribute('position',new T.Float32BufferAttribute(v,3));roof.setIndex(ix);roof.computeVertexNormals();
 const skin=copper.clone();skin.side=T.DoubleSide;mesh(g,roof,skin);
 const path=z=>new T.CatmullRomCurve3(Array.from({length:25},(_,i)=>{const x=-1.10+2.20*i/24;return new T.Vector3(x,y(x)+.018,z);}));
 for(const z of [-.75,-.36,0,.36,.75])mesh(g,new T.TubeGeometry(path(z),28,z===.75||z===-.75?.027:.016,6),seam);
 const end=[new T.Vector2(-1.10,.826),...Array.from({length:25},(_,i)=>{const x=-1.10+2.20*i/24;return new T.Vector2(x,y(x));}),new T.Vector2(1.10,.826)];
 for(const z of [-.738,.738]){const o=mesh(g,new T.ShapeGeometry(new T.Shape(end)),green,0,0,z);o.material=green.clone();o.material.side=T.DoubleSide;}
 for(const x of [-1.09,1.09])rod(g,seam,[x,.844,-.76],[x,.844,.76],.025,.025,8);
 return batch(g);
}
export function trap(){
 const g=new T.Group();g.name='WSC-PROP-106 Ceramic drip separator';
 const y=0.49;
 const p=[[0,-.43],[.145,-.43],[.186,-.369],[.201,-.301],[.221,-.203],[.229,-.044],[.225,.097],[.204,.185],[.173,.248],[.128,.274],[.113,.319],[0,.319]];
 mesh(g,new T.LatheGeometry(p.map(([x,y])=>new T.Vector2(x,y)),40),ceramic,0,y,0);
 for(const [h,r] of [[.11,.153],[.22,.21],[.48,.229],[.66,.209],[.796,.133]])loop(g,band,r,.016,0,h,0);
 rod(g,zinc,[0,.79,0],[0,.902,0],.114,.109,16);
 rod(g,frame,[0,.895,0],[0,.967,0],.087,.089,12);
 for(const x of [-.251,.251]){
  box(g,frame,x,.036,.059,.14,.072,.52);
  rod(g,frame,[x,.06,-.127],[x,.62,-.127],.030,.024,8);
  rod(g,frame,[x,.58,-.127],[x*0.78,.655,0],.024,.022,8);
 }
 box(g,band,0,.07,.07,.37,.065,.23);
 const p2=new T.CatmullRomCurve3([[0,.955,0],[0,1.02,0],[0,1.046,.13],[0,1.014,.235],[0,.936,.272],[0,.913,.272]].map(p=>new T.Vector3(...p)));
 mesh(g,new T.TubeGeometry(p2,18,.045,10),copper);
 rod(g,zinc,[0,.887,.272],[0,.937,.272],.068,.067,12);
 for(let i=0;i<6;i++){
  const x=.11*Math.cos(i*Math.PI/3),z=.11*Math.sin(i*Math.PI/3);
  rod(g,frame,[x,.878,z],[x,.906,z],.013,.013,6);
 }
 return batch(g);
}
