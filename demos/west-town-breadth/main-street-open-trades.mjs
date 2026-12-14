import * as T from 'three';

const C=x=>new T.Color(x);
const TAU=Math.PI*2;
const colors={mercer:['#884935','#376660','#b99659','#695173'],joinery:['#8f623b','#aa814f','#625341','#b59360'],weigh:['#896048','#486460','#91815f','#a17951']};
const wiggle=n=>{const v=Math.sin(17.71+n*81.931)*14731.077;return v-Math.floor(v);};

function hang(w,h,x,y,z,n){
 const g=new T.BufferGeometry(),p=[],ix=[];
 const ny=19,nx=25;
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
  const u=i/nx,v=j/ny,k=u-.5;
  p.push(x+k*w*(1-.10*v)+.024*Math.sin(v*3+n)*v,
   y-v*h+v*v*(.086*Math.cos(k*4.5)+.042*Math.cos(u*TAU+n)),
   z+.071*Math.sin(TAU*(u*(3+n%3)-v*.20))*(.38+.62*v)+.069*v*v);
 }
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const a=j*(nx+1)+i,b=a+nx+1;
  ix.push(a,b,a+1,a+1,b,b+1);
 }
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return g;
}
const turned=(r,h,x,y,z,bottle=false)=>new T.LatheGeometry((bottle?[
 [0,0],[.63,0],[.87,.13],[1,.33],[.90,.60],[.61,.77],[.40,.83],[.37,.94],[.43,.974],[.42,1],[.25,1]
]:[[0,0],[.57,0],[.66,.08],[.91,.36],[1,.74],[.96,.92],[.88,1],[.80,1],[.79,.90]])
 .map(([a,b])=>new T.Vector2(r*a,h*b)),18).translate(x,y,z);

export function draftOpenTrade({d,t,q,id,i,prism}){
 if(q.door)throw Error('Trade display must never replace an entry door');
 const trade={3:'mercer',4:'joinery',5:'weigh'}[id],w=q.width,h=q.top-q.foot;
 if(!trade||w<2.4||h<1.2)throw Error('Signed lease opening changed');
 const x=q.x,y=q.foot,o=C(trade==='mercer'?'#624533':'#584433'),wa=C('#a18968'),dark=C('#4d3730'),stone=C('#88785e'),
  metal=C('#696a53'),palette=colors[trade].map(C);
 const box=(m,w,h,k,x,y,z,c)=>d.box(m,w,h,k,x,y,z,c,t);
 let pieces=0;
 // Shallow, physically recessed and deliberately closed behind the cabinets.
 d.add('plaster',prism(q.path,-1.28,-1.22),wa,t,.039);
 box('limestone',w+.080,.116,1.194,x,y-.056,-.61,stone);
 for(const s of [-1,1]){
  box('plaster',.086,h-.04,1.15,x+s*(w*.5-.005),y+h*.5,-.625,wa);
  box('oak',.076,h-.07,.12,x+s*(w*.46),y+h*.51,-1.17,o);
 }
 box('oak',w+.02,.083,.98,x,q.top-.021,-.632,o);
 // Timber mullions and the sill frame a new display, not a street obstacle.
 box('oak',w+.138,.106,.232,x,y+.021,-.092,o);
 box('oak',w+.14,.082,.217,x,y+h*.784,-.119,o);
 const shelf=(level,z,depth,width=w*.83)=>{
  box('oak',width,.087,depth,x,y+h*level,z,o);
  box('oak',width+.037,.031,.081,x,y+h*level+.028,z+depth*.5,wa);
 };
 if(trade==='mercer'){
  d.bar('iron',[x-w*.426,y+h*.85,-.37],[x+w*.426,y+h*.85,-.37],.035,.035,metal,t);
  for(let j=0;j<3;j++){
   const u=x+(j-1)*w*.27,hj=h*(.41+.085*wiggle(i*13+j)),g=hang(w*.21,hj,u,y+h*.824,-.37-(j%2)*.21,j+i);
   d.add('linen',g,palette[(i+j)%palette.length],t,.014,j+i*32);pieces++;
   for(const sign of [-1,1])box('iron',.026,.038,.064,u+sign*w*.08,y+h*.846,-.37-(j%2)*.21,metal);
  }
  shelf(.18,-.53,.64);
  for(let j=0;j<4;j++){
   const z=-.57-.095*(j%2),u=x+(j-1.5)*w*.203;
   const core=new T.CylinderGeometry(.100+.017*(j%2),.100+.017*(j%2),.399+.036*(j%3),18).rotateZ(Math.PI/2).translate(u,y+h*.18+.143,z);
   d.add('linen',core,palette[(j+i+1)%4],t,.028,j+17*i);pieces++;
   const end=new T.CylinderGeometry(.035,.034,.442+.036*(j%3),10).rotateZ(Math.PI/2).translate(u,y+h*.18+.143,z);
   d.add('oak',end,dark,t,.013,j+77*i);
  }
 }else if(trade==='joinery'){
  shelf(.22,-.59,.79);shelf(.56,-.971,.37,w*.79);
  for(let j=0;j<10;j++){
   const u=x+(j%5-2)*w*.137,dep=.20+.08*wiggle(j+i*19);
   const blank=new T.BoxGeometry(.166+wiggle(j*6)*.067,.057+j%3*.014,dep).rotateY((wiggle(j*91)-.5)*.43)
    .translate(u,y+h*.22+.088+Math.floor(j/5)*.072,-.555-(j%2)*.05);
   d.add('oak',blank,palette[j%4],t,.023,j+i*89);pieces++;
  }
  for(let j=0;j<5;j++){
   const u=x+(j-2)*w*.137,yy=y+h*.645;
   const g=new T.TorusGeometry(.072+.008*(j%3),.011,8,20,Math.PI*1.44).rotateZ(j*.34).translate(u,yy,-.917);
   d.add('iron',g,metal,t,.01);box('oak',.034,.17,.036,u+.056,yy-.124,-.907,o);pieces++;
  }
 }else{
  shelf(.16,-.45,.64);shelf(.60,-.939,.39);
  for(let j=0;j<6;j++){
   const u=x+(j%3-1)*w*.267,yy=j<3?y+h*.16+.045:y+h*.60+.045;
   const g=turned(.088+.035*wiggle(i*13+j),.20+.14*wiggle(j*21),u,yy,j<3?-.48:-.949,j%2===1);
   d.add('tile',g,palette[(j+i)%4],t,.029,j+i*130);pieces++;
  }
  const u=x+w*.25,yy=y+h*.16+.075;
  d.add('iron',turned(.112,.245,u,yy,-.56),metal,t,.02);
  d.bar('iron',[u-.26,yy+.234,-.56],[u+.19,yy+.276,-.56],.019,.022,metal,t);
  for(const s of [-1,1]){
   const X=u+s*.19,Y=yy+.159+s*.025;
   d.bar('iron',[X,Y+.083,-.56],[X,Y-.051,-.56],.009,.010,metal,t);
   d.add('iron',turned(.104,.033,X,Y-.078,-.56),metal,t,.018);pieces++;
  }
 }
 return {lot:id,bay:i,trade,aperture:w,depth:1.22,displayPieces:pieces,frontEdgeMax:.035,nativeCollisionChanged:false};
}
