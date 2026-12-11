import {mainStreetCorner,closeMainStreetCorner} from './main-street-corner-cuts.mjs';
import * as T from 'three';
import {drafter,prism,tag,surf} from './rebuilt-block.mjs';

const R=k=>{const p=Math.sin(k*81.327+.82)*49217.817;return p-Math.floor(p);};
const C=x=>new T.Color(x);
const V=(x,y,z)=>new T.Vector3(x,y,z);
const width=13.20,height=8.96;
const files=[
 {id:1,name:'Tinker Rook',plaster:'#ad9577',stone:'#9d8d72',dark:'#736758',trim:'#ae9a7b',timber:'#654937',shutter:'#646954',sill:'#9f8b71',
  lower:[[-3.37,1.061,1.79],[2.42,.91,1.67]],upper:[[-4.04,4.30,1.34],[-.55,4.3,1.24],[3.41,4.31,1.0],[-3.96,6.72,1.04],[2.94,6.68,1.13]],band:2.97},
 {id:2,name:'Arms shop',plaster:'#98917c',stone:'#848276',dark:'#6d6b5e',trim:'#9d9a84',timber:'#4f4940',shutter:'#414e49',sill:'#888a7e',
  lower:[[-3.39,.81,1.82],[.27,.88,1.67],[3.65,.64,1.88]],upper:[[-3.64,4.17,1.19],[.3,4.13,.82],[3.66,4.31,.98],[-3.64,6.66,1.0],[3.66,6.73,1.0]],band:3.06},
];
const rect=(u,y,w,h)=>[[u-w/2,y-h/2],[u+w/2,y-h/2],[u+w/2,y+h/2],[u-w/2,y+h/2]];
function windowShape({u,low,high,w,arch}){
 if(!arch)return rect(u,(high+low)/2,w,high-low);
 const r=w/2,s=high-r;const p=[[u-r,low],[u+r,low],[u+r,s]];
 for(let j=1;j<=12;j++){const a=j*Math.PI/12;p.push([u+r*Math.cos(a),s+r*Math.sin(a)]);}
 return p;
}
const block=(a,b,y,dy,k)=>{
 const b1=Math.min(.043,(b-a)*.20),a1=.019+.025*R(k);
 return [[a+b1,y],[b-b1,y+.007],[b,y+.074],[b-.011,y+dy-a1],[b-b1,y+dy],[a+b1,y+dy-.007],[a,y+dy-.044],[a+.006,y+.073]];
};
export function renovateMarketLaneReturns({scene,base,lots,floorY,cornerCuts=false,rookBay=false}){
 const d=drafter(),root=new T.Group(),report=[],corners=[];
 root.name='Tinker Rook and Arms west service frontage rooms';
 const solids=[];base.traverse(o=>{if(o.isMesh)solids.push(o);});
 const ray=new T.Raycaster();
 for(const spec of files){
  const data=lots[spec.id-1],{x0,z0,z1}=data,cz=(z0+z1)/2;
  if(data.kind!=='shop'||x0!==-72||Math.abs(cz)!==13)throw Error('Original Market lot shifted');
  const toward=V(1,0,0),samples=[];
  const plane=x0+.400;
  const meshes=solids.filter(o=>tag(o,base)===spec.id),mL=meshes.find(o=>{
   const g=o.geometry;g.computeBoundingBox();const b=g.boundingBox;
   return g.attributes.position.count===24&&b.min.y<.01&&b.max.y>8.95&&b.max.y<9.05;
  });
  if(!mL)throw Error('Missing market face base: '+spec.id+' '+meshes.map(o=>o.name+':'+o.material?.name+':'+o.geometry.attributes.position.count));
  for(const u of [-4.93,-2.01,0,2.32,5.28])for(const y of [.97,2.64,8.21]){
   ray.set(V(plane-1.9,y,cz+u),toward);ray.far=2.4;
   const h=ray.intersectObject(mL,false)[0];
   if(!h||Math.abs(h.point.x-plane)>.021)throw Error('Market west backing no longer matches');
   samples.push([h.point.x,y,cz+u]);
  }
  const floors=[];
  for(const u of [-5.76,-3.84,-1.73,0,1.77,3.85,5.76])for(const x of [plane-.58,plane-1.12]){
   const y=floorY(x,cz+u);
   if(y===null||y<-.121||y>.22)throw Error('Market west aisle floor moved');
   floors.push([x,y,cz+u]);
  }
  let hidden=0,walls=0;
  for(const o of meshes){
   if(o!==mL&&![408,720,600,504].includes(o.geometry.attributes.position.count))continue;
   const g=o.geometry,p=g.attributes.position,ix=g.index,kept=[];let cut=0;
   for(let j=0;j<(ix?.count??p.count);j+=3){
    const ids=[0,1,2].map(a=>ix?ix.getX(j+a):j+a);
    const v=ids.map(idx=>V(0,0,0).fromBufferAttribute(p,idx).applyMatrix4(o.matrixWorld));
    const x=v.reduce((n,q)=>n+q.x,0)/3,z=v.reduce((n,q)=>n+q.z,0)/3,y=v.reduce((n,q)=>n+q.y,0)/3;
    const plain=o===mL&&v.every(q=>Math.abs(q.x-plane)<.018);
    const detail=o!==mL&&x<plane+.036&&Math.abs(z-cz)<6.22&&y<8.875;
    if(plain||detail){cut++;if(plain)walls++;}
    else kept.push(...ids);
   }
   if(cut){o.geometry=g.clone();o.geometry.setIndex(kept);hidden+=cut;}
  }
  if(walls!==2||hidden<55)throw Error('Unexpected original Market west face slots: '+[spec.id,walls,hidden]);
  const t=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(plane-.106,0,cz);
  const corner=cornerCuts&&spec.id===2?mainStreetCorner(2,data):null;
  d.setCornerClip(corner?.signed??null);
  const masonry=C(spec.stone),plaster=C(spec.plaster),trim=C(spec.trim), timber=C(spec.timber),shutter=C(spec.shutter),mortar=C(spec.dark);
  let projection=.106;
  const panel=(m,p,a,z,c)=>{
   projection=Math.max(projection,.106+Math.max(a,z));
   d.add(m,prism(p,a,z),c,t,.020);
  };
  const box=(m,w,h,k,x,y,z,c)=>{
   projection=Math.max(projection,.106+z+k*.5);
   d.box(m,w,h,k,x,y,z,c,t);
  };
  const bays=spec.lower.map(([u,w,h])=>({u,w,low:spec.id===1?.88:1.01,high:h+.88,arch:spec.id===1})).concat(
   rookBay&&spec.id===1?[
    {u:-2.64,w:4.92,low:3.73,high:6.70,arch:true,service:true},
    {u:2.79,w:3.04,low:5.38,high:7.94,arch:true,service:true},
   ]:spec.upper.map(([u,y,w],j)=>({u,w,low:y-.62,high:y+.67,arch:spec.id===2&&j===0})));
  const shape=new T.Shape(rect(0,height/2,width,height).map(([x,y])=>new T.Vector2(x,y)));
  for(const q of bays)shape.holes.push(new T.Path(windowShape(q).map(([x,y])=>new T.Vector2(x,y))));
  d.add('plaster',new T.ExtrudeGeometry(shape,{depth:.37,bevelEnabled:false,steps:1}).translate(0,0,-.37),plaster,t,.016);
  const stoneHeight=spec.id===1?2.76:2.88;
  let stones=0,opened=0;
  for(let j=0;j<11;j++){
   const y=j*stoneHeight/11,h=stoneHeight/11;
   let x=-width/2+.022;
   for(let k=0;x<width/2-.085;k++){
    const seq=spec.id*613+j*417+k*977,rr=Math.min(width/2-.013,x+.33+.58*R(seq)+(k===0&&j%2?.23:0));
    const overlaps=bays.filter(q=>y+h>q.low-.071&&y<q.high+.143).flatMap(q=>{
     const radius=q.w*.5;
     const extra=q.arch ? Math.max(0,y-(q.high-radius)) : 0;
     const edge=q.arch ? Math.sqrt(Math.max(0,(radius+.06)**2-extra**2))+.105 : radius+.152;
     return [[q.u-edge,q.u+edge]];
    }).sort((a,b)=>a[0]-b[0]);
    let a=x;
    const spans=[];
    for(const [l,r] of overlaps){
     if(r<=a||l>=rr)continue;
     if(a<l)spans.push([a,Math.min(rr,l-.011)]);
     a=Math.max(a,r+.011);
    }
    if(a<rr)spans.push([a,rr]);
    for(const [l,r] of spans)if(r-l>.076){
     const tone=masonry.clone().lerp(trim,.13+.21*R(seq+.1)).lerp(mortar,.10+.35*R(seq+7)).multiplyScalar(.87+.24*R(seq+51));
     panel('limestone',block(l,r,y+.016,h-.03,seq),-.008,.064+(j<2?.024:0),tone);stones++;
    }
    x=rr+.018;
   }
  }
  for(const s of [-1,1])for(let j=0;j<18;j++){
   const y=.13+j*.477,w=j%2?.313:.468,u=s*(width/2-w*.51);
   panel('limestone',block(u-w*.5,u+w*.5,y,.452,j*29+s),-.03,.079,trim.clone().multiplyScalar(.85+.20*R(j+spec.id*61)));
  }
  for(const [i,q] of bays.entries()){
   const {u,low,high,w,arch}=q,yp=(low+high)/2,wh=high-low;
   panel('oak',windowShape(q),-.367,-.31,timber.clone().multiplyScalar(.56));
   // Precisely cut reveal, not a painted window laid on top of the wall.
   const a=arch?high-w/2:high;
   for(const s of [-1,1]){
    box('limestone',.157,a-low+.019,.301,u+s*(w*.5+.069),(low+a)/2,-.049,trim.clone().multiplyScalar(.95-.09*(s<0)));
    if(i<spec.lower.length){
     const folded=w*.32,xx=u+s*(w*.5+folded*.48+.11);
     for(let j=0;j<5;j++){
      const k=i*511+j*19+s*69;
      box('oak',folded*.215,wh*.77,.074,xx+(j-2)*folded*.196,low+wh*.415,.080+.012*R(k),shutter.clone().multiplyScalar(.77+.28*R(k+14)));
     }
     for(const yy of [.23,.65])box('iron',folded+.016,.038,.044,xx,low+wh*yy,.137,C('#565b54'));
    }
   }
   if(arch){
    for(let j=0;j<11;j++){
     const a1=j*Math.PI/11+.012,a2=(j+1)*Math.PI/11-.012,r=w*.5,o=r+.142;
     const at=(a,r)=>[u+r*Math.cos(a),high-w/2+r*Math.sin(a)];
     panel('limestone',[at(a1,r),at(a2,r),at(a2,o),at(a1,o)],-.21,.103,trim.clone().multiplyScalar(.86+.20*R(j*31+i)));
    }
   }else {
    panel('limestone',block(u-w*.5-.155,u+w*.5+.155,high,.172,i+761),-.238,.109,trim);
   }
   box('limestone',w+.35,.095,.342,u,low-.045,.045,C(spec.sill));
   if(i<spec.lower.length){
    // Lower shutters are closed service hatches, not navigable doors.
    const ns=Math.ceil(w/.119),fw=w/ns;
    for(let j=0;j<ns;j++)box('oak',fw-.011,wh*(arch?.58:.91),.047,u+(j+.5-ns/2)*fw,low+wh*(arch?.318:.49),-.274,shutter.clone().multiplyScalar(.76+.26*R(j*81+i)));
    for(const yy of [.27,.54])box('iron',w*.93,.041,.034,u,low+wh*yy,-.235,C('#5a5c50'));
   }else if(q.service){
    const y0=high-w/2;
    box('limestone',w+.41,.153,.285,u,low-.108,.054,C(spec.sill));
    const n=w>4?6:4,div=w/n;
    for(let j=0;j<n;j++){
     const a=u+(j+.5-n/2)*div,top=y0+Math.sqrt(Math.max(0,(w/2)**2-(Math.abs(a-u)+div*.46)**2));
     box('glazedLoft',div-.084,top-low-.13,.043,a,(top+low)/2,-.278,C('#6b8278').multiplyScalar(.78+.19*R(j+i*25)));
     if(j!==0)box('oak',.09,top-low,.15,a-div*.47,(top+low)/2,-.166,timber);
    }
    for(const f of [.23,.44,.66]){
     const h=low+(high-low)*f,r=w/2,p=Math.max(0,h-y0);
     const span=2*Math.sqrt(Math.max(0,r*r-p*p));
     box('oak',span-.12,.094,.165,u,h,-.147,timber);
    }
   }else{
    box('glass',w*.86,wh*(arch?.65:.90),.026,u,yp-(arch?.13:0),-.277,C('#363a35'));
    box('oak',.055,wh*.91,.034,u,yp,-.237,timber);
    box('oak',w*.89,.046,.041,u,low+wh*.45,-.237,timber);
   }
   opened++;
  }
  for(const [y,h] of [[spec.band,.115],[8.73,.13]]){
   const b=spec.id===1?'#705646':'#5d5950',tone=C(b);
   for(let i=0;i<4;i++)box('oak',width/4-.012,h,.15,(i-1.5)*width/4,y,.063,tone.clone().multiplyScalar(.87+.17*R(i+spec.id)));
  }
  d.setCornerClip(null);
  if(corner)corners.push(d.preserveShading(()=>{},()=>closeMainStreetCorner({d,shape:corner,surf,floorY})));
  if(projection>.325)throw Error('Market trim crossed the west work-lane envelope');
  report.push({lot:spec.id,name:spec.name,face:'west',hidden,stones,opened,wallSamples:samples,groundSamples:floors,maxWestProjection:projection,changedCollider:false,...(rookBay&&spec.id===1?{deepWorkrooms:bays.filter(q=>q.service).map(q=>({width:q.w,top:q.high,bottom:q.low}))}:{})});
 }
 const batches=d.attach(root);scene.add(root);
 return {...(corners.length?{corners}:{}),sections:report,batches,visualOnly:true,preservesNativeFloor:true};
}
