import * as T from 'three';
import {drafter,prism} from './rebuilt-block.mjs';

const C=s=>new T.Color(s);
const rnd=n=>{const v=Math.sin(n*97.781+.13)*43589.174;return v-Math.floor(v);};
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];

// A blind hoist bay and an outer kiln bank are independent of the walk mesh.
// Everything here is drawable from the editable generator.
export function buildTradeRouteLandmarks({scene,lots,floorY}) {
 const trade=new T.Group();trade.name='Trade route: loading bay and kiln bank';scene.add(trade);
 const stone=C('#8e8977'),jamb=C('#a29a81'),oak=C('#47392b'),soot=C('#34322c'),clay=C('#85604b');
 const L=lots[32];
 if(L.x0!==-91||L.z0!==21)throw Error('Exchange footprint moved');
 const stages=[];
 const prepare=(name,x,z,yaw,samples,width,depth)=>{
  const d=drafter(),g=new T.Group();g.name=name;trade.add(g);
  const t=new T.Matrix4().makeRotationY(yaw).setPosition(x,0,z);
  const ground=samples.map(([u,v])=>{
   const q=new T.Vector3(u,0,v).applyMatrix4(t),h=floorY(q.x,q.z);
   if(!Number.isFinite(h)||h<-.14||h>.24)throw Error('Unsupported '+name+' at '+[q.x,q.z,h]);
   return Math.round(h*1e5)/1e5;
  });
  const P=(slot,path,back,front,tone,i)=>d.add(slot,prism(path,back,front),tone,t,.023,i);
  const B=(slot,u,v,w,a,b,c,tone)=>d.box(slot,a,b,c,u,v,w,tone,t);
  const bar=(slot,a,b,w,h,tone)=>d.bar(slot,a,b,w,h,tone,t);
  return {d,g,t,P,B,bar,y:Math.min(...ground),done:()=>stages.push({name,x,z,yaw,width,depth,support:ground,draw:d.attach(g)})};
 };
 {
  // The north elevation's three recessed bays and door stay visible.
  // Hoist head occupies the high west pier instead of walling off the route.
  const a=prepare('Exchange lifting bay',-89.75,21.31,Math.PI,[[-.52,.48],[0,.48],[.52,.48]],1.56,1.20);
  const {P,B,bar}=a, base=a.y;
  for(const i of [-1,1]){
   const u=i*.60;
   P('limestone',[[u-.18,base],[u-.14,base+2.60],[u+.14,base+2.65],[u+.18,base]].reverse(),.02,.42,stone,22+i);
   for(let j=0;j<8;j++){
    const yy=base+j*.325, w=.34-j*.009;
    P('limestone',rect(u-w*.5,yy+.008,u+w*.5,yy+.303),.413,.501,jamb.clone().multiplyScalar(.80+.22*rnd(j+i*42)),70+j+21*i);
   }
   bar('oak',[u,2.48,.27],[u,3.60,.94],.18,.19,oak);
   bar('oak',[u,3.58,.27],[u,3.58,1.08],.17,.16,oak);
   bar('oak',[u,3.58,1.07],[u,4.11,.22],.14,.15,oak);
  }
  B('oak',0,3.57,1.03,1.50,.19,.22,oak);
  for(const side of [-1,1]){
   B('oak',side*.59,2.58,.39,.266,.215,.31,oak);
   B('iron',side*.59,2.60,.548,.129,.076,.027,soot);
  }
  const wheel=new T.CylinderGeometry(.158,.158,.100,20).rotateZ(Math.PI/2).translate(0,3.28,.976);
  a.d.add('oak',wheel,oak.clone().lerp(jamb,.30),a.t,.022,428);
  for(const v of [.818,1.127])bar('iron',[0,3.279,v],[0,2.60,v],.026,.026,C('#8c7758'));
  B('iron',0,2.58,1.127,.13,.12,.073,soot);
  // Wool bundles and a shallow skid make the bay legible from the street.
  for(const [i,u,v,s] of [[0,-.33,.39,.67],[1,.28,.38,.54],[2,-.33,.41,.57]]){
   const pack=new T.CylinderGeometry(s*.32,s*.35,s,12,3).rotateZ(Math.PI/2).scale(1,.78,1)
    .translate(u,base+(i===2?.48:.236),v);
   a.d.add('linen',pack,C(i===1?'#867b63':'#a39b7b'),a.t,.039,701+i);
   for(const off of [-.21,.21]){
    const strap=new T.CylinderGeometry(s*.335,s*.335,.024,12).rotateZ(Math.PI/2).scale(1,.79,1)
     .translate(u+off*s,base+(i===2?.48:.236),v);
    a.d.add('linen',strap,C('#6b593e'),a.t,.029,742+i);
   }
  }
  B('limestone',0,base+.047,.29,1.40,.10,.63,stone);
  for(let i=0;i<7;i++){
   const u=(i-3)*.216;
   bar('tile',[u,4.13,.03],[u,3.98,1.18],.232,.069,clay.clone().multiplyScalar(.80+.21*rnd(i)));
  }
  a.done();
 }
 {
  // Along the outside of the visible cart bend, two barrel-vaulted work cells
  // establish a destination. A smaller flue and stepped mass break the skyline.
  const w=8.2,p=3.10;
  const a=prepare('Movers kiln bank',-79.0,-95.8,-.11,
    [-3.88,-2.32,0,2.38,3.88].flatMap(u=>[[-.2,u],[.95,u],[2.80,u]].map(([v,x])=>[x,v])),w,p);
  const {d,t,P,B,y}=a;
  const at=(u,rx,ry,h,ang)=>[u+rx*Math.cos(ang),y+h+ry*Math.sin(ang)];
  const cells=[[-2.16,1.27,1.02,1.61],[1.57,1.10,.75,1.50]];
  const shell=new T.Shape([[-w/2,y-.04],[w/2,y-.04],[w/2,y+2.91],[.13,y+2.91],[.13,y+3.40],[-w/2,y+3.4]].map(q=>new T.Vector2(...q)));
  for(const [u,rx,ry,h] of cells){
   const poly=[[u-rx,y+.052],[u+rx,y+.052],...Array.from({length:23},(_,j)=>at(u,rx,ry,h,Math.PI*j/22))];
   shell.holes.push(new T.Path(poly.map(q=>new T.Vector2(...q))));
   P('limestone',poly,-.05,.02,soot,12+u);
   // Continuous splayed barrel liner, behind the separate stone voussoirs.
   // Multiple depth rings carry dark soot near the back without stair-stepping the vault.
   const profile=[[-.03,1.05],[1.13,1.02],[2.24,1.008],[2.46,1.0]];
   for(let j=0;j<profile.length-1;j++){
    const [z0,a0]=profile[j],[z1,a1]=profile[j+1],positions=[],ix=[];
    for(let k=0;k<=28;k++){
     const angle=Math.PI*k/28;
     for(const [z,sc] of [[z0,a0],[z1,a1]]){
      const [qx,qy]=at(u,sc*rx,sc*ry,h,angle);
      positions.push(qx,qy,z);
     }
     if(k){const t=k*2;ix.push(t-2,t,t-1,t-1,t,t+1);}
    }
    const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(positions,3)).setIndex(ix);
    g.computeVertexNormals();
    d.add('limestone',g,soot.clone().lerp(clay,.15+.065*j),t,.019,811+j);
   }
   for(const s of [-1,1]) P('limestone',rect(u+s*rx-.061,y+.039,u+s*rx+.046,y+h+.023),.027,2.50,soot.clone().lerp(clay,.20),20+s);
   for(let j=0;j<18;j++){
    const l=(j+.031)*Math.PI/18,r=(j+.969)*Math.PI/18;
    const rim=.215+.034*rnd(j+u),stone0=jamb.clone().lerp(clay,.14+.15*rnd(j*14+u)).multiplyScalar(.71+.27*rnd(j+u));
    P('limestone',[at(u,rx,ry,h,l),at(u,rx+rim,ry+rim,h,l),at(u,rx+rim,ry+rim,h,r),at(u,rx,ry,h,r)],2.37,2.99,stone0,209+j+u*9);
   }
   for(const s of [-1,1])for(let j=0;j<6;j++){
    const x=u+s*(rx+.087),lo=y+j*h/6+.006,hi=y+(j+1)*h/6-.011;
    P('limestone',rect(x-.102,lo,x+.102,hi),2.37,3.029,jamb.clone().multiplyScalar(.66+.27*rnd(j+u*71+s)),710+j+s*17);
   }
  }
  d.add('limestone',new T.ExtrudeGeometry(shell,{depth:2.89,bevelEnabled:false}),stone,t,.036,69);
  // Local rubble courses continue around the openings, without crossing their silhouette.
  for(let row=0;row<11;row++)for(let j=0;j<15;j++){
   const lo=-4.04+(j+.46*(row%2))*.535,hi=Math.min(4.05,lo+.517),bot=y+.084+row*.284,top=bot+.258;
   if(lo>=hi-.028||top>y+(hi>.13?2.87:3.37))continue;
   if(cells.some(([u,rx,ry,h])=>bot<y+h+(ry+.27)*Math.sqrt(Math.max(0,1-(Math.max(0,lo-u,u-hi)/(rx+.28))**2)) && hi>u-rx-.30 && lo<u+rx+.30))continue;
   P('limestone',[[lo+.01,bot],[hi,bot+.011],[hi-.02,top],[lo,top-.013]],2.87,2.955+.028*rnd(j+row*21),stone.clone().multiplyScalar(.78+.22*rnd(j*4+row*61)),118+row*19+j);
  }
  for(const [u,cap,width] of [[-2.02,3.4,4.19],[2.12,2.91,3.98]]){
   B('limestone',u,y+cap+.023,1.425,width,.11,3.11,jamb.clone().multiplyScalar(.79));
  }
  for(const [u,v,h,rad] of [[-2.20,3.40,2.64,.64],[1.58,2.91,1.63,.51]]){
   const chimney=new T.CylinderGeometry(rad*.71,rad,h,10,8).translate(u,y+v+h/2,1.19);
   d.add('limestone',chimney,clay.clone().lerp(soot,.21),t,.11,998+u);
   d.add('limestone',new T.CylinderGeometry(rad*.92,rad*.80,.18,10).translate(u,y+v+h,1.19),stone,t,.037,999+u);
   d.add('oak',new T.CylinderGeometry(rad*.56,rad*.56,.011,10).translate(u,y+v+h+.093,1.19),soot,t,.013,1000+u);
  }
  a.done();
 }
 return {landmarks:stages,nativeWalkMeshUnchanged:true};
}
