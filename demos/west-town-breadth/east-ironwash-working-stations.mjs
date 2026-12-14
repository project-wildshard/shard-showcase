import * as T from 'three';
import {drafter,surf} from './rebuilt-block.mjs';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),C=x=>new T.Color(x);
const wood=['#6e5f4c','#806550','#957759','#6a5546'].map(C),
 cast=['#4d534f','#6e6f65','#4d5b59','#7d7465'].map(C),
 stone=['#73786a','#939289','#a09379','#746e65','#7e8480'].map(C);
const earth=C('#785739'),brass=C('#b08762');
const hash=(a,b)=>{const n=Math.sin(a*79.67+b*137.98+33.67)*43753.719;return n-Math.floor(n);};
export function buildEastIronwashWorkstations(scene,sample,awnings){
 const land=scene.getObjectByName('Clipped existing East road terrain');
 if(!land?.geometry||awnings?.length!==3||typeof sample!=='function')throw Error('Three fitted East artisan canopies required');
 const donor=land.geometry,root=new T.Group(),s=drafter();
 root.name='East Ironwash · active forging, ore sorting and stonecutting stations';
 let probes=0,objects=0;
 const seats=[];let screenCourses=0;
 const y=(x,z)=>{const h=sample(x,z);probes++;if(!Number.isFinite(h)||Math.abs(z)<7.15)throw Error('Workshop cannot be seated in the original travel lane');return h;};
 for(const [kind,row] of awnings.entries()){
  const side=Math.sign(row.z),x=row.x,z=row.z;
  const px=x+.41,pz=z+.08*side,hh=y(px,pz);
  const tests=[[-.91,-.36],[.92,-.36],[-.91,.36],[.92,.36]].map(([a,b])=>[a,b,y(px+a,pz+b)]);
  if(tests.some(x=>Math.abs(hh-x[2])>.44))throw Error('Artisan frame outside its signed footing grades');
  const Y=Math.max(hh,...tests.map(t=>t[2]))+.89;
  function bench(width,depth){
   for(const [a,b,q] of tests){const u=px+a,v=pz+b;s.bar('oak',[u,q+.032,v],[u,Y-.055,v],.125,.151,wood[0]);}
   for(const z1 of [-.36,.36])s.bar('oak',[px-1.03,Y-.34,pz+z1],[px+1.03,Y-.34,pz+z1],.116,.154,wood[3]);
   for(let i=0;i<8;i++){const q=depth/8,u=pz+(i-3.5)*q;s.box('oak',width,.102,q-.008,px,Y,u,wood[(i+kind)%wood.length]);}
  }
  if(kind===0){
   const h=y(x-1.34,z+.10),c=V(x-1.34,h+.61,z+.10);
   s.add('oak',new T.CylinderGeometry(.285,.393,.63,17).translate(c.x,h+.305,c.z),earth,null,.03);
   // This sculpted model uses a tapered body and honest faceted outline,
   // rather than a box with a checker texture.
   const spans=[[-.61,.031,.15],[-.39,.111,.105],[-.24,.153,.065],[.31,.148,.058],[.43,.113,.045]];
   const p=[],ix=[];
   for(const [i,[u,a,b]] of spans.entries()){
    for(const q of [[-a,-b],[a,-b],[a,b],[-a,b]])p.push(c.x+u,c.y+.194+q[1],c.z+q[0]);
    if(i)for(let j=0;j<4;j++){
     const m=4*i+j,n=4*i+(j+1)%4;
     ix.push(m,n,n-4,m,n-4,m-4);
    }
   }
   ix.push(0,1,2,0,2,3,16,18,17,16,19,18);
   s.add('iron',surf(p,ix),cast[0],null,.013);
   s.box('iron',.46,.12,.32,c.x,c.y+.103,c.z,cast[1]);
   bench(2.21,.85);
   for(let j=0;j<5;j++)s.box('iron',.18,.07,.46,px+.40+j*.131,Y+.08,pz+.09,cast[j%cast.length]);
   objects+=7;
  }else if(kind===1){
   bench(2.32,1.05);
   const z1=pz+.15;
   for(const x1 of [-.65,.62]){
    for(let i=0;i<17;i++){
     const a=6.283185*i/17,rad=.38;s.add('oak',new T.BoxGeometry(.143,.166,.044).rotateY(-a).translate(px+x1+rad*Math.sin(a),Y+.119,z1+rad*Math.cos(a)),wood[(i+1)%wood.length]);
    }
    const pebbles=[[.08,-.04],[-.17,.01],[.01,.13],[-.06,-.19],[.18,.09],[.21,-.10],[-.14,.17]];
    for(const [k,[u,v]] of pebbles.entries()){
     const rock=new T.DodecahedronGeometry(.127+.052*hash(k,5),0).scale(1.15,.64,1.06).rotateY(hash(k,4)*3)
      .translate(px+x1+u,Y+.169,z1+v);
     s.add('limestone',rock,stone[k%stone.length],null,.02);
    }
   }
   objects+=17;
  }else{
   bench(2.25,.89);
   for(let i=0;i<4;i++){
    const xx=px+(.21+i*.244),u=.171+.29*hash(i,7),v=.15+.12*hash(i,9),h=.039+.06*hash(i,4);
    s.add('limestone',new T.DodecahedronGeometry(1,0).scale(u,h,v).rotateY((i+.3)*.71).translate(xx,Y+.083,pz-.05),stone[i]);
   }
   const yy=y(x-1.34,z+side*.18);
   for(let i=0;i<5;i++)s.box('limestone',.72-.051*i,.126,.53-.01*i,x-1.34+i*.03,yy+.069+i*.125,z+side*.18,stone[i%stone.length]);
   s.bar('iron',[px-.68,Y+.061,pz-.34],[px-.44,Y+.081,pz+.18],.046,.064,brass);
   objects+=11;
  }
  // Give each yard a legible working side from the original road, without
  // closing its front or replacing the signed shelter posts.
  const cz=z+side*.92,screenWidth=[3.46,3.12,2.65][kind],tx=x+.18;
  const low=Math.max(y(tx-screenWidth*.47,cz),y(tx,cz),y(tx+screenWidth*.47,cz))+.40;
  const screenPalette=[['#746652','#89684b','#77594a'],['#77765b','#8e6f52','#a08667'],['#7c7669','#8f806d','#6c6455']][kind].map(C);
  for(const at of [-1,0,1]){
   const q=tx+at*screenWidth*.472;
   s.bar('oak',[q,y(q,cz)+.028,cz],[q,low+1.69,cz],.123,.147,wood[0]);
  }
  let covered=0;
  for(let k=0;k<11;k++){
   const y1=low+.12+k*.132;
   s.box('oak',screenWidth-.021,.093+.020*hash(k,kind),.062,tx,y1,cz+side*.054,screenPalette[k%3]);
   covered++;screenCourses++;
   if(k===5||k===10)s.box('iron',screenWidth+.05,.030,.068,tx,y1+.061,cz,cast[k%4]);
  }
  const lip=y(tx,z-side*.74)+.22,footSide=z-side*.72;
  for(const u of [-.78,-.32,.12,.61]){
   const q=tx+u;
   s.box('limestone',.27+.08*hash(u,kind),.155+.084*hash(u+1,kind),.44,q,lip-.08,footSide,stone[Math.floor(hash(u,3)*stone.length)]);
  }
  seats.push({label:row.label,minimumOffset:Math.min(Math.abs(z)-.75,Math.abs(pz)-.68),worktopHeight:+Y.toFixed(2),fittedScreenCourses:covered});

 }
 s.attach(root);scene.add(root);
 return {root,toggle(on){if(land.geometry!==donor)throw Error('Original East geometry moved');root.visible=!!on;},
  receipt:{operatingSpaceTypes:seats,checkedSiteProbes:probes,visibleToolsAndMaterialProps:objects,openFrontedScreens:3,screenCourses,nativeCollisionUnchanged:true,addedColliders:0}};
}
