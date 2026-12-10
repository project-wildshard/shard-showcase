import * as T from 'three';
const C=(a,k=0)=>new T.Color(a).multiplyScalar(.93+.14*(.5+.5*Math.sin(k*13.917+.53)));
const skin=(d,m,q,col,t=null)=>d.add(m,surfQuad(q),col,t,.017);
function surfQuad(q){
 const p=q.flat(),g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute([...p,...p],3));
 g.setIndex([0,2,1,0,3,2,4,5,6,4,6,7]);g.computeVertexNormals();
 g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1,0,0,1,0,1,1,0,1],2));
 return g;
}

// The south workroom now has one low, clear-span weather roof carried on
// masonry seat blocks. Its bent cross-section and underside are solid view
// geometry, not a shadow card. The old loading and personnel doors remain.
export function buildParkSouthWeatherRoof({scene,lot,floorY,drafter,prism}){
 const d=drafter(),root=new T.Group();
 root.name='Park Drying House clear-span loading arcade';
 const x=(lot.x0+lot.x1)*.5,z=lot.z1-.4,t=new T.Matrix4().makeTranslation(x,0,z);
 const x0=-5.50,x1=5.34,cuts=[[-.111,4.427],[.186,4.303],[.49,4.142],[.80,3.940],[1.13,3.757]];
 const cedar='#5f4f40',stone='#a19379',metal='#666955',rib='#555642';
 const res=(u,k)=>[u,cuts[k][1]-.043*Math.cos(2*u/(x1-x0)*Math.PI),cuts[k][0]];
 const box=(m,x,y,z,a,b,c,col)=>d.box(m,a,b,c,x,y,z,C(col),t);
 const bar=(m,A,B,a,b,col,i)=>d.bar(m,A,B,a,b,C(col,i),t);
 let sheets=0;
 for(let k=0;k<cuts.length-1;k++){
  const A=res(x0,k),B=res(x1,k),E=res(x0,k+1),D=res(x1,k+1);
  skin(d,'tile',[A,B,D,E],C(metal,k*13),t);
  const down=q=>[q[0],q[1]-.083,q[2]-.027];
  skin(d,'oak',[down(A),down(B),down(D),down(E)],C(cedar,k*13),t);
  for(let j=0;j<21;j++){
   const a=T.MathUtils.lerp(x0,x1,j/21),b=T.MathUtils.lerp(x0,x1,(j+1)/21)-.009;
   const lift=(u,n)=>{const q=res(u,n);q[1]+=.015+(.008*Math.sin(j*1.74+k)**2);return q;};
   skin(d,'tile',[lift(a,k),lift(b,k),lift(b,k+1),lift(a,k+1)],C(metal,j*17+k*31),t);sheets++;
   if(k===0&&j>0)for(let p=0;p<4;p++)bar('iron',lift(a,p),lift(a,p+1),.032,.042,rib,j+p);
  }
  for(const u of [x0,x1])bar('oak',down(res(u,k)),down(res(u,k+1)),.125,.16,cedar,k);
 }
 const lipA=res(x0,4),lipB=res(x1,4);
 bar('iron',[lipA[0],lipA[1]-.065,lipA[2]+.026],[lipB[0],lipB[1]-.065,lipB[2]+.026],.154,.121,rib,47);
 for(const [i,u] of [-5.15,-3.20,-1.73,1.63,3.19,5.00].entries()){
  box('limestone',u,3.465,.061,.453,.402,.254,stone);
  d.add('oak',prism([[u-.11,3.25],[u+.103,3.24],[u+.138,4.02],[u-.14,4.038]],-.02,.27),C(cedar,i),t,.018);
  bar('oak',[u,3.45,.174],[u,3.755,.976],.153,.167,cedar,i+34);
  for(let j=0;j<4;j++)bar('oak',res(u,j).map((v,k)=>v+(k===1?-.099:0)),res(u,j+1).map((v,k)=>v+(k===1?-.099:0)),.138,.155,cedar,i*7+j);
 }
 const supports=[];
 for(const u of [-4.8,-3.9,-1.6,0,1.72,3.99,4.91])for(const a of [1.13,1.34]){
  const y=floorY(x+u,z+a);
  if(y===null||y<-.06||y>.24)throw Error('South drying lane lost original support');
  supports.push([x+u,y,z+a]);
 }
 const triangles=d.attach(root);scene.add(root);
 return {lot:30,face:'south',sheets,braceSeats:6,minimumAddedHeight:3.24,reach:1.23,supports,triangles,nativeCollisionChanged:false};
}

export function buildParkCornerBinder({d,shape,skinRoof=true}){
 const {point}=shape,slate='#676052',oak='#625042',masonry='#a3967b',stone='#8f8169';
 const P=(u,y,e)=>point(u,y,e);
 const band=(m,a,b,z,col,k)=>skin(d,m,[P(-.07,a,z),P(1.075,a,z),P(1.075,b,z),P(-.07,b,z)],C(col,k));
 // Deep stepped spring blocks and a raised connecting fascia link the low
 // workshop base and the cut upper wall. No overlay crosses its old vent.
 for(const [i,[lo,hi]] of [[.21,.62],[.62,.97],[3.04,3.38],[3.38,3.73]].entries()){
  band('limestone',lo,hi,i<2?.139:.081,masonry,i);
  skin(d,'limestone',[P(-.07,hi,.081),P(1.075,hi,.081),P(1.075,hi+.07,-.004),P(-.07,hi+.07,-.004)],C(stone,i));
 }
 // Build a single splayed pier that catches the roof eave, rather than
 // two skinny decorative rods pasted over the old chamfer.
 const Y=[3.39,3.78,4.29,4.83,5.34,5.88];
 const left=y=>-.055+(y-Y[0])*.036,right=y=>1.055-(y-Y[0])*.036;
 const front=y=>.09+.061*(y-Y[0]);
 for(let j=0;j<Y.length-1;j++){
  const a=Y[j],b=Y[j+1],A=P(left(a),a,front(a)),B=P(right(a),a,front(a)),
    D=P(left(b),b,front(b)),E=P(right(b),b,front(b));
  skin(d,'limestone',[A,B,E,D],C(masonry,j*71));
  skin(d,'limestone',[P(left(a),a,-.024),A,D,P(left(b),b,-.024)],C(stone,j*91));
  skin(d,'limestone',[B,P(right(a),a,-.024),P(right(b),b,-.024),E],C(stone,j*121));
  if(j<Y.length-2)d.bar('limestone',D,E,.055,.092,C(stone,j*113));
 }
 const top=P(.5,5.84,front(5.88));
 d.bar('oak',P(.5,5.35,.20),[top[0]+.13,5.67,top[2]-.13],.186,.205,C(oak,17));
 if(skinRoof){
  const ribs=[[5.995,-.095],[5.928,.177],[5.790,.365],[5.62,.511]];
  for(let j=0;j<ribs.length-1;j++){
   const [a,c]=ribs[j],[b,e]=ribs[j+1];
   skin(d,'tile',[P(-.21,a,c),P(1.21,a,c),P(1.21,b,e),P(-.21,b,e)],C(slate,j*91));
   d.bar('oak',P(-.21,b-.022,e),P(1.21,b-.022,e),.108,.136,C(oak,j));
  }
 }
 return {lot:30,face:'north-east',ledgeBands:4,stoneBearingCourses:5,coveredRecessKept:true};
}
