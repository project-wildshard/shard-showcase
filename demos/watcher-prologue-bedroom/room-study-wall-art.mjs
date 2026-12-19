import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {hash,noise} from './materials.mjs';

const ink=[
 ['#18314b','#234c68','#6ba0ac','#c9d5c3','#d68056'],
 ['#314637','#547363','#8c9a76','#e4c38d','#c17647'],
 ['#4b5878','#758db1','#adb1c9','#f0c7a6','#756b8b'],
 ['#27426b','#3c657a','#6b9457','#f4e0a4','#b7643e']
];
function art(T,i,subject,w,h){
 const c=document.createElement('canvas');c.width=Math.round(640*w/Math.max(w,h));c.height=Math.round(640*h/Math.max(w,h));
 const g=c.getContext('2d'),W=c.width,H=c.height,col=ink[i];
 const xy=(x,y)=>[x*W,y*H];
 const line=(p,color,l=.007,close=false)=>{
  g.beginPath();p.forEach(([x,y],j)=>j?g.lineTo(...xy(x,y)):g.moveTo(...xy(x,y)));
  if(close)g.closePath();g.strokeStyle=color;g.lineWidth=l*Math.min(W,H);g.stroke();
 };
 const poly=(p,color)=>{g.beginPath();p.forEach(([x,y],j)=>j?g.lineTo(...xy(x,y)):g.moveTo(...xy(x,y)));g.closePath();g.fillStyle=color;g.fill();};
 const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(...xy(x,y),w*W,h*H);};
 const ellipse=(x,y,a,b,color)=>{g.beginPath();g.ellipse(...xy(x,y),a*W,b*H,0,0,Math.PI*2);g.fillStyle=color;g.fill();};
 const txt=(s,x,y,size,c,face='sans-serif')=>{g.fillStyle=c;g.font='600 '+Math.round(size*W)+'px '+face;g.fillText(s,...xy(x,y));};
 const clouds=(color,n)=>{
  for(let j=0;j<n;j++){
   const x=.17+hash(i+17,j)*.64,y=.22+.23*hash(j,i+11),s=.043+.076*hash(j,33);
   for(let k=0;k<5;k++)ellipse(x+(k-2)*s*.57,y+.015*Math.abs(k-2),s*.65,s*.4+.006*k,color);
  }
 };
 g.lineJoin='round';g.lineCap='round';
 if(subject==='rail'){
  rect(0,0,1,1,col[0]);rect(.018,.020,.964,.96,col[1]);
  const grad=g.createLinearGradient(0,H*.22,0,H*.77);grad.addColorStop(0,'#487d9b');grad.addColorStop(1,'#c7d3b5');
  rect(.05,.22,.90,.55,grad);
  const skyline=[[.05,.54],[.14,.50],[.14,.46],[.19,.46],[.19,.50],[.27,.44],[.32,.49],[.36,.47],[.36,.42],[.40,.42],[.40,.51],[.56,.48],[.56,.44],[.64,.43],[.69,.50],[.73,.45],[.83,.41],[.83,.49],[.95,.48],[.95,.76],[.05,.76]];
  poly(skyline,col[1]);
  poly([[.06,.696],[.358,.517],[.694,.503],[.95,.628],[.95,.728],[.623,.648],[.361,.674],[.07,.756]],col[0]);
  poly([[.123,.662],[.377,.538],[.679,.524],[.898,.631],[.631,.578],[.374,.595]],'#4b747d');
  for(let j=0;j<8;j++){const x=.264+.058*j,y=.609+.045*Math.abs(j-4)/4;line([[x,y],[x+.035,y-.016]],col[3],.008);}
  line([[.10,.62],[.78,.324],[.88,.335]],'#f0c281',.004);
  line([[.10,.647],[.78,.349],[.88,.355]],'#f0c281',.004);
  txt('東の丘',.071,.125,.135,'#f0dfbe');txt('EAST HILL  /  06',.076,.181,.045,col[3]);
  rect(.073,.808,.853,.008,col[2]);
  for(let j=0;j<6;j++)rect(.09+.060*j,.856,.039,.046,j===3?col[4]:col[2]);
  txt('LOCAL LINE',.535,.896,.049,col[3]);
 }else if(subject==='field'){
  rect(0,0,1,1,'#e6cf9f');rect(.058,.075,.884,.802,'#dbba88');
  const g1=g.createLinearGradient(0,H*.09,0,H*.74);
  g1.addColorStop(0,'#739291');g1.addColorStop(.62,'#aab394');g1.addColorStop(1,'#d2b183');rect(.072,.088,.856,.765,g1);
  ellipse(.729,.269,.103,.118,'#f9d4a0');clouds('#dec8a0',3);
  for(let j=0;j<4;j++){
   const p=Array.from({length:33},(_,k)=>{const x=.072+.856*k/32;return [x,.40+j*.105-.155*noise(x*4,j*2.37)+.021*noise(x*19,j+3)];});
   poly([...p,[.928,.853],[.072,.853]],[col[2],col[1],'#485f49','#485641'][j]);
  }
  for(let j=0;j<120;j++){
   const x=.077+.845*hash(j,20),y=.50+.35*hash(j,21);
   if(y>.49+.12*noise(3*x,1))line([[x,y],[x+.007,y-.009]],j%4?'#9caa69':'#d4b478',.0025);
  }
  for(let k=0;k<4;k++){
   const x=.25+k*.111,y=.733-.072*k;
   rect(x,y,.083,.061,'#cbb18b');poly([[x-.015,y],[x+.023,y-.034],[x+.081,y-.031],[x+.095,y]],'#6d5a42');rect(x+.028,y+.018,.019,.040,'#586052');
  }
  txt('丘の帰り道',.075,.936,.071,'#534638','serif');
 }else if(subject==='postcard'){
  rect(0,0,1,1,'#f0dfc9');rect(.038,.056,.924,.733,'#bfc6dc');
  const grad=g.createLinearGradient(0,H*.06,0,H*.79);grad.addColorStop(0,'#849aca');grad.addColorStop(.68,'#d9bbc0');grad.addColorStop(1,'#edd4b8');
  rect(.043,.063,.911,.716,grad);clouds('#f4d7cb',4);
  for(let j=0;j<3;j++){
   const p=Array.from({length:32},(_,k)=>{const x=.044+.909*k/31;return [x,.489+j*.082-.15*noise(x*3+7,j*2+6)];});
   poly([...p,[.953,.78],[.044,.78]],[col[2],col[1],col[0]][j]);
  }
  for(let j=0;j<14;j++)ellipse(.085+hash(j,42)*.17,.673+hash(j,31)*.07,.023,.022,'#b18ba4');
  txt('朝の風景',.064,.911,.095,'#6b596d','serif');
  line([[.72,.925],[.936,.925]],'#98857e',.004);
 }else if(subject==='botany'){
  rect(0,0,1,1,'#eadac5');rect(.06,.06,.88,.88,'#ded3c7');
  line([[.18,.86],[.43,.63],[.56,.21]],'#675d70',.011);
  for(let j=0;j<6;j++){
   const x=.37+j*.044,y=.73-j*.079,s=j%2?1:-1;
   line([[x,y],[x+s*.14,y-.041],[x+s*.21,y-.114]],'#74746b',.008);
   poly([[x+s*.03,y-.039],[x+s*.107,y-.144],[x+s*.17,y-.105],[x+s*.12,y-.056]],j%2?'#92938b':'#716f80');
   for(let k=0;k<5;k++)ellipse(x+s*(.218+.022*hash(j,k)),y-.105+.03*hash(j+2,k),.022,.031,k%2?'#a398b0':'#b9a0aa');
  }
  txt('庭の記録',.10,.901,.075,'#766075','serif');
 }else{
  rect(0,0,1,1,col[0]);rect(.045,.044,.91,.912,col[3]);rect(.079,.077,.842,.792,col[1]);
  ellipse(.691,.305,.161,.148,'#ffdf91');
  poly([[.081,.584],[.303,.282],[.475,.481],[.564,.363],[.92,.587],[.92,.869],[.08,.869]],'#467065');
  poly([[.081,.717],[.297,.581],[.441,.676],[.554,.508],[.921,.693],[.921,.869],[.08,.869]],'#698c56');
  for(let j=0;j<7;j++){
   const x=.105+j*.125,y=.72-.039*Math.abs(j-2);
   poly([[x-.023,y+.015],[x+.021,y-.018],[x+.083,y+.012],[x+.063,y+.032]],col[0]);
   rect(x-.010,y+.020,.077,.061,'#d6ae6d');rect(x+.026,y+.042,.021,.038,col[4]);
  }
  line([[.10,.815],[.38,.771],[.53,.799],[.66,.725],[.88,.751]],'#f4dbae',.018);
  txt('朝の坂道',.085,.935,.100,col[0]);
 }
 if(i===1||i===2){
  for(let j=0;j<5400;j++){const x=hash(j,69)*W,y=hash(j,77)*H;g.fillStyle=j%2?'#fff4d815':'#45382d14';g.fillRect(x,y,1,1);}
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;
}

export function buildStudyStoryWall(T,room,i){
 const wall=new T.Group();wall.name=['Printed rail ephemera','Warm oak picture ledge','Painted postcard and herbarium pair','Bold ink neighborhood print'][i];
 wall.position.set(-2.146,0,-1.00);wall.rotation.y=Math.PI/2;room.add(wall);
 const mat=(c)=>new T.MeshStandardMaterial({color:c,roughness:.89});
 const frame=mat([0x3c4957,0x9b6a43,0xc1a287,0x52618a][i]),pin=mat([0xd3a668,0xa96043,0xa291ae,0x9e6c49][i]);
 const cardmat=mat(i===2?0xe4d8d8:0xe8d9ba);
 const mesh=(n,g,m,x,y,z,parent=wall)=>{const a=new T.Mesh(g,m);a.name=n;a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;parent.add(a);return a;};
 const box=(n,w,h,d,x,y,z,m,parent=wall,r=.004)=>mesh(n,new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/3,h/3,d/3)),m,x,y,z,parent);
 function mount(subject,x,y,w,h,rot,kind){
  const m=new T.Group();m.name=subject+' | '+kind;m.position.set(x,y,.014);m.rotation.z=rot;wall.add(m);
  const framed=kind==='framed',back=framed?.031:.004;
  box('Fitted print backing',w,h,back,0,0,0,framed?frame:cardmat,m,framed?.009:.0015);
  const inset=framed?.024:.007;
  const tex=art(T,i,subject,w,h),pigment=new T.MeshStandardMaterial({color:0xeeeeee,roughness:.99,map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:i===3?.24:.13});
  const surface=mesh('Ink on paper',new T.PlaneGeometry(w-2*inset,h-2*inset),pigment,0,0,back*.5+.001,m);surface.castShadow=false;
  if(kind==='pinned'){
   for(const side of [-1,1])mesh('Round colored map tack',new T.SphereGeometry(.009,9,7),pin,side*(w/2-.028),h/2-.026,.008,m);
  } else if(kind==='clipped'){
   box('Folded blue spring clip',.034,.028,.015,0,h*.49,.006,frame,m,.005);
  }
  return m;
 }
 if(i===0){
  mount('rail',.139,1.766,.554,.682,-.027,'pinned');
  mount('postcard',-.209,1.325,.288,.207,.12,'clipped');
  mount('botany',.191,1.250,.134,.186,-.078,'pinned');
 }else if(i===1){
  box('Oak ledge with shallow gallery shelf',.884,.043,.133,.135,1.333,.052,frame,wall,.013);
  box('Gallery shelf upturned oak lip',.881,.031,.020,.135,1.356,.105,frame,wall,.007);
  for(const x of [-.172,.416])box('Handheld oak shelf support',.053,.082,.084,x,1.280,.040,frame);
  const m=mount('field',.119,1.649,.522,.581,.04,'framed');m.position.z=.040;m.rotation.x=-.086;
  const note=mount('postcard',-.188,1.454,.232,.180,-.12,'pinned');note.position.z=.076;note.rotation.x=-.11;
 }else if(i===2){
  box('Pale ash postcard string rail',.771,.021,.034,.083,1.924,.018,frame,wall,.005);
  mount('postcard',.198,1.726,.393,.274,-.05,'clipped');
  box('Short hanging wire',.003,.071,.003,.205,1.898,.028,pin,wall,.001);
  mount('botany',-.221,1.582,.240,.329,.066,'framed');
  mount('field',.207,1.401,.258,.172,.089,'clipped');
  box('Long hanging wire',.003,.438,.003,.200,1.706,.010,pin,wall,.001);
 }else{
  mount('blockprint',.037,1.669,.608,.612,.013,'framed');
  mount('postcard',.384,1.274,.249,.174,-.101,'pinned');
 }
}
