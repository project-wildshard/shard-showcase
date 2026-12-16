import * as T from 'three';

export const BODIES={Orin:{height:1.82,shoulder:.224,chest:.202,hip:.155,waist:.137,arm:.058,leg:.091,depth:.985},
 Mira:{height:1.69,shoulder:.188,chest:.174,hip:.171,waist:.126,arm:.049,leg:.090,depth:1.045}};
export const FACES={Oval:[.079,.065,.080,.014],Square:[.087,.082,.074,.017],Heart:[.087,.054,.077,.011],Long:[.074,.061,.089,.016],Broad:[.094,.072,.077,.014],Fine:[.075,.051,.078,.010]};
export const HAIR=['Shaved','Crop','Quiff','Bob','Braids','Topknot','Waves','Side sweep'];
export const SKIN=[0x5d3527,0x8a5133,0xaf7956,0xc9946d,0xd9a985,0xe2bfa3];
const hairPalette=[0x211914,0x3f281a,0x692e21,0xac8351,0xa8a6a4];
const material=(color,roughness=.72,metalness=.0)=>new T.MeshStandardMaterial({color,roughness,metalness,side:T.DoubleSide});
function mesh(p,g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}
function ball(p,m,x,y,z,sx,sy,sz){const o=mesh(p,new T.SphereGeometry(1,24,16),m,x,y,z);o.scale.set(sx,sy,sz);return o;}
function loft(p,m,rows,{sections=40,angle=Math.PI,start=-Math.PI,samples=3}={}){
 const vertices=[],ix=[],dims=5;
 const smooth=(i,k,f)=>T.MathUtils.catmullRom?T.MathUtils.catmullRom(rows[Math.max(0,i-1)][k],rows[i][k],rows[i+1][k],rows[Math.min(rows.length-1,i+2)][k],f):((a,b,c,d)=>.5*((2*b)+(-a+c)*f+(2*a-5*b+4*c-d)*f*f+(-a+3*b-3*c+d)*f*f*f))(rows[Math.max(0,i-1)][k],rows[i][k],rows[i+1][k],rows[Math.min(rows.length-1,i+2)][k]);
 const segments=(rows.length-1)*samples;
 for(let j=0;j<=segments;j++){
  const t=j/samples,i=Math.min(rows.length-2,Math.floor(t)),f=t-i;
  const row=Array.from({length:dims},(_,k)=>smooth(i,k,f));
  const [y,rx,rz,dz,cx]=row;
  for(let k=0;k<=sections;k++){const a=start+2*angle*k/sections;vertices.push(cx+Math.max(.0005,rx)*Math.sin(a),y,dz+Math.max(.0005,rz)*Math.cos(a));}
 }
 for(let j=0;j<segments;j++)for(let k=0;k<sections;k++){const a=j*(sections+1)+k,b=a+sections+1;ix.push(a,a+1,b,b,a+1,b+1);}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(ix);g.computeVertexNormals();return mesh(p,g,m);
}
const row=(y,x,z,d=0,c=0)=>[y,x,z,d,c];
function strip(p,m,pts,r=.005){
 const c=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));
 return mesh(p,new T.TubeGeometry(c,Math.max(8,pts.length*4),r,6,false),m);
}
function group(p,name,x,y,z){const g=new T.Group();g.name=name;g.position.set(x,y,z);p.add(g);return g;}
function shade(color,f){return new T.Color(color).multiplyScalar(f);}
function formFace(p,s,f,hair,hue){
 const [w,jaw,len,nose]=f,B=material(s),wet=material(shade(s,.60)),white=material(0xece3d8,.35),iris=material(0x4a614c,.34),ink=material(0x25221c,.53),H=material(hairPalette[hue]??hairPalette[0],.82);
 const k=len/.080;
 const shape=[row(-.069*k,.035,.045,.020),row(-.056*k,jaw*.86,.063,.007),row(-.030*k,jaw,.071,.007),row(.006*k,w,.075,0),row(.037*k,w*.99,.081,-.008),row(.070*k,w*.74,.073,-.010),row(.089*k,.006,.008,-.008)];
 loft(p,B,shape,{sections:48});
 for(const i of [-1,1]){
  const x=i*w*.45;ball(p,B,i*w*.99,-.006,-.003,.013,.025,.015);
  ball(p,wet,i*w*.99,-.007,.005,.005,.013,.008);
  ball(p,wet,x,.013,.074,.019,.008,.007);
  ball(p,white,x,.012,.079,.013,.004,.0028);ball(p,iris,x,.012,.081,.005,.004,.0015);
  strip(p,H,[[x-.015,.027,.073],[x,.030,.078],[x+.014,.027,.074]],.0026);
 }
 loft(p,B,[row(-.018,.014,.015,.081),row(-.007,.017,nose,.089),row(.015,.009,.012,.083),row(.033,.006,.006,.073)],{sections:28});
 strip(p,wet,[[-.020,-.034*k,.073],[0,-.036*k,.079],[.020,-.034*k,.073]],.0026);
 if(hair==='Shaved')return;
 const long=hair==='Bob'||hair==='Braids'||hair==='Waves';
 const front=(a)=>.041+.015*Math.cos(a)-((long?.095:.040)*(1-Math.max(0,Math.cos(a)))+.012*Math.sin(a*3));
 const v=[],ix=[],N=56,M=15;
 for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){
  const a=2*Math.PI*i/N,t=j/M,b=(hair==='Quiff'?.041:hair==='Side sweep'?.018:.008)*Math.max(0,Math.cos(a-.55))*Math.sin(Math.PI*.77*t);
  const r=Math.cos(t*Math.PI*.499),y=front(a)+(Math.max(.103*k,.110)-front(a))*Math.sin(t*Math.PI*.5)+b;
  const wave=hair==='Waves'? .009*Math.sin(a*12+t*10):.002*Math.sin(a*19+t*3);
  v.push((w+.017+wave)*Math.sin(a)*r,y,(-.008+(.097+wave)*Math.cos(a)*r)-.010*t);
 }
 for(let y=0;y<M;y++)for(let x=0;x<N;x++){const a=y*(N+1)+x,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1);}
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();mesh(p,g,H);
 if(hair==='Topknot')ball(p,H,0,.114,-.045,.046,.032,.039);
 if(hair==='Braids')for(const i of [-1,1])for(let j=0;j<9;j++)ball(p,H,i*(w*.84+.004*Math.sin(j*1.8)),.023-j*.021,-.045-j*.003,.015-.0006*j,.015,.016-.0006*j);
 if(hair==='Side sweep')strip(p,H,[[w*.80,.034,.035],[w*.51,.072,.071],[.001,.083,.081],[-w*.46,.045,.075]],.013);
}
export function buildAvatar(options,catalog,classes){
 const {body='Orin',face='Oval',hair='Crop',tone=3,hue=0,kit={}}=options,b=BODIES[body]??BODIES.Orin,L=b.height/1.8;
 const root=new T.Group(), pelvis=group(root,'pelvis',0,.93*L,0), spine=group(pelvis,'spine',0,.015*L,0);
 const SK=material(SKIN[tone]??SKIN[3]),linen=material(0x515656,.88),binding=material(0x645645,.86);
 const trunk=[row(-.035*L,b.hip,.099),row(.068*L,b.waist,.091),row(.184*L,b.chest,.116*b.depth,.009),row(.269*L,b.chest*.97,.110*b.depth,.003),row(.326*L,b.shoulder*.78,.091),row(.359*L,.069,.054)];
 const torso=loft(spine,SK,trunk,{sections:60});
 loft(spine,linen,[row(-.079*L,b.hip*.83,.080),row(-.049*L,b.hip*1.019,.101),row(-.002*L,b.hip*1.019,.105),row(.043*L,b.waist*1.015,.094)]);
 loft(spine,binding,[row(.030*L,b.waist*1.034,.097),row(.052*L,b.waist,.095)]);
 if(body==='Mira')loft(spine,linen,[row(.178*L,b.chest*.98,.118*b.depth,.009),row(.205*L,b.chest*1.025,.127*b.depth,.013),row(.249*L,b.chest*1.022,.119*b.depth,.003)]);
 const head=group(spine,'head',0,.489*L,.012);
 loft(spine,SK,[row(.318*L,.059,.058),row(.375*L,.053,.047,.005),row(.430*L,.067,.053,.006)]);
 formFace(head,SKIN[tone]??SKIN[3],FACES[face]??FACES.Oval,hair,hue);
 const legs=[],arms=[];
 for(const s of [-1,1]){
  const upper=group(pelvis,'thigh'+s,s*b.hip*.51,-.047*L,0);
  const lower=group(upper,'shin'+s,0,-.393*L,.009);
  const foot=group(lower,'foot'+s,0,-.394*L,.004);
  const thigh=[row(-.407*L,b.leg*.53,.056,.008),row(-.306*L,b.leg*.73,.071,.007),row(-.120*L,b.leg*.93,.088),row(.020*L,b.leg,.089,-.014)];
  const shin=[row(-.394*L,.033,.042,.004),row(-.272*L,.038,.053,0),row(-.126*L,.054,.071,-.003),row(.014*L,b.leg*.57,.055,.012)];
  const bareThigh=loft(upper,SK,thigh),bareShin=loft(lower,SK,shin),bareKnee=ball(lower,SK,0,.001,.008,b.leg*.51,.047,.050);
  const bareFoot=ball(foot,SK,0,-.034,.057,.047,.042,.100);
  const arm=group(spine,'arm'+s,b.shoulder*s,.286*L,0);
  const fore=group(arm,'forearm'+s,0,-.237*L,.007);
  const hand=group(fore,'hand'+s,0,-.213*L,0);
  const bicep=[row(-.237*L,b.arm*.68,.039),row(-.142*L,b.arm*.87,.052,-.005),row(-.041*L,b.arm,.056),row(.046*L,b.arm*.45,.027)];
  const forearm=[row(-.22*L,b.arm*.46,.029),row(-.155*L,b.arm*.56,.032),row(-.060*L,b.arm*.76,.046,.003),row(.002*L,b.arm*.65,.039)];
  ball(spine,SK,s*(b.shoulder-.025),.271*L,0,b.arm*1.19,.058*L,.054);
  loft(arm,SK,bicep);loft(fore,SK,forearm);ball(fore,SK,0,.000,0,b.arm*.65,.039,.034);
  ball(hand,SK,0,-.036,0,.031,.047,.018);
  for(let i=0;i<4;i++)ball(hand,SK,-.021+.013*i,-.081-.005*Math.sin(Math.PI*i/3),.005,.007,.026-.003*(i===3),.007);
  const thumb=ball(hand,SK,-s*.027,-.038,.010,.010,.027,.011);thumb.rotation.z=-s*.37;
  arm.rotation.z=s*.14;
  legs.push({upper,lower,foot,thigh,shin,bareThigh,bareShin,bareKnee,bareFoot});
  arms.push({arm,fore,hand,bicep,forearm,s});
 }
 const byId=new Map(catalog.map(c=>[c.id,c]));
 const byClass=new Map(classes.map(c=>[c.id,c]));
 const fit=(rows,dx,dz)=>rows.map(([y,x,z,d,c])=>row(y,x+dx,z+dz,d,c));
 for(const [slot,id] of Object.entries(kit)){
  const c=byId.get(id);if(!c||c.status!=='prototype')continue;
  const style=byClass.get(c.classId),plate=style.family==='plate',oracle=style.id==='glass-oracle',marshal=style.id==='salt-marshal',smith=style.id==='ember-smith',monk=style.id==='hollow-monk',reef=style.id==='reef-weaver',moon=style.id==='moon-cantor';
  const C=material(style.cloth,.87),P=material(plate?0x57656b:style.cloth,plate?.43:reef?.33:.86,plate?.64:reef?.25:.01),Tg=material(style.metal,.53,plate?.58:reef?.35:.08),D=material(plate?0x323b40:moon?0x302738:reef?0x274e49:0x492e25,.85);
  const scalelet=(p,x,y,z,sx,sy)=>{const v=ball(p,Tg,x,y,z,sx,sy,.007);v.rotation.z=-x*.8;return v;};
  const crescent=(p,x,y,z,r)=>strip(p,Tg,Array.from({length:13},(_,j)=>{const a=-.42+j*3.98/12;return [x+r*Math.cos(a),y+r*Math.sin(a),z+.002*Math.sin(a)];}),r*.105);
  if(slot==='body'){
   loft(spine,P,fit(trunk.slice(0,-1),oracle?.024:.019,oracle?.020:.015),{angle:plate?2.42:Math.PI,start:plate?-2.42:-Math.PI});
   loft(spine,D,[row(-.009*L,b.hip+.017,.119),row(.035*L,b.waist+.032,.116)]);
   strip(spine,Tg,[[-b.chest*.68,.253*L,.100],[0,.214*L,.143],[b.chest*.73,.252*L,.098]],plate?.008:.005);
   for(const side of [-1,1])strip(spine,D,[[side*b.chest*.63,.084*L,.091],[side*b.chest*.72,.177*L,.117],[side*b.chest*.72,.283*L,.101]],plate?.003:.009);
   if(oracle)for(const side of [-1,1])strip(spine,Tg,[[side*.057,.046*L,.122],[side*.093,.154*L,.133],[side*.063,.221*L,.149],[side*.035,.302*L,.122]],.006);
   if(marshal)for(let i=0;i<4;i++)for(const side of [-1,1])ball(spine,Tg,side*(.026+.007*i),(.081+.048*i)*L,.138,.008,.007,.005);
   if(smith){
    loft(spine,D,[row(-.042*L,.164,.137),row(.075*L,.155,.142),row(.274*L,.117,.161)],{start:-.71,angle:.71,sections:30});
    for(const x of [-.057,.057])for(const y of [.1,.14,.18])ball(spine,Tg,x,y*L,.143,.006,.006,.004);
   }
   if(monk)for(let i=0;i<4;i++)strip(spine,Tg,[[-.125,(.213+.018*i)*L,.103],[-.037,(.175+.018*i)*L,.143],[.123,(.107+.018*i)*L,.104]],.0045);
   if(reef)for(let i=0;i<5;i++)for(let j=-2;j<=2;j++)scalelet(spine,j*.038+(i%2?.012:0),(.075+i*.036)*L,.135+.013*Math.cos(j*.65),.019,.022);
   if(moon){crescent(spine,-.023,.208*L,.151,.046);for(const i of [-1,1])strip(spine,Tg,[[i*.135,.054*L,.116],[i*.112,.151*L,.137],[i*.076,.277*L,.111]],.0038);}

  }else if(slot==='pants'){
   for(const l of legs){
    l.bareThigh.visible=l.bareShin.visible=l.bareKnee.visible=false;
    loft(l.upper,plate?D:C,fit(l.thigh,oracle?.027:.013,.011));loft(l.lower,C,fit(l.shin,oracle?.019:.009,.008));
    if(plate)loft(l.upper,P,fit(l.thigh.slice(1),.018,.018),{angle:1.24,start:-1.24});
    else for(const x of [-1,1])strip(l.upper,Tg,[[x*.053,-.359*L,.047],[x*.070,-.17*L,.068],[x*.075,-.02*L,.068]],oracle?.0058:.0036);
    if(oracle)for(let i=0;i<3;i++)strip(l.lower,Tg,[[-.037,(-.233+.021*i)*L,.049],[0,(-.245+.021*i)*L,.059],[.037,(-.233+.021*i)*L,.049]],.004);
    if(marshal)loft(l.upper,D,[row(-.205*L,.086,.092),row(-.178*L,.089,.095)],{angle:.54,start:.8});
    if(smith)loft(l.upper,D,[row(-.372*L,.058,.085),row(-.308*L,.084,.096),row(-.243*L,.080,.090)],{angle:1.0,start:-1});
    if(monk)for(let j=0;j<5;j++)loft(l.lower,material(j%2?0xa38c70:0x8a755d,.94),[row((-.333+.028*j)*L,.051+.004*j,.059+.003*j),row((-.319+.028*j)*L,.052+.004*j,.060+.003*j)]);
    if(reef)for(let j=0;j<5;j++)for(const x of [-.025,.026])scalelet(l.upper,x,(-.285+.046*j)*L,.083+.003*j,.017,.026);
    if(moon)for(const x of [-1,1])strip(l.upper,Tg,[[x*.047,-.345*L,.050],[x*.067,-.194*L,.071],[x*.065,-.058*L,.090]],.0049);

   }
  }else if(slot==='robe'){
   loft(spine,C,fit(trunk.slice(0,-1),.022,.020));
   loft(spine,D,[row(-.032*L,b.hip+.028,.125),row(.021*L,b.waist+.037,.127)]);
   for(const [i,l] of legs.entries()){
    l.bareThigh.visible=l.bareShin.visible=l.bareKnee.visible=false;
    loft(l.upper,D,fit(l.thigh,.005,.004));loft(l.lower,D,fit(l.shin,.005,.004));
    const skirt=moon?[row(-.471*L,.152,.146),row(-.25*L,.128,.130),row(.041*L,.105,.112)]:reef?[row(-.361*L,.131,.119),row(-.178*L,.122,.122),row(.041*L,.106,.114)]:monk?[row(-.490*L,.142,.143),row(-.285*L,.137,.135),row(.041*L,.105,.112)]:smith?[row(-.306*L,.102,.108),row(-.165*L,.110,.115),row(.041*L,.103,.112)]:oracle?[row(-.465*L,.139,.135),row(-.252*L,.121,.125),row(.041*L,.105,.112)]:marshal?[row(-.305*L,.111,.112),row(-.170*L,.116,.118),row(.041*L,.105,.112)]:[row(-.39*L,.112,.115),row(-.20*L,.115,.122),row(.041*L,.105,.112)];
    loft(l.upper,plate?D:C,skirt,{angle:oracle?1.52:1.32,start:i?-.19:-2.46});
    if(smith)strip(l.upper,Tg,[[.044,-.285*L,.098],[.065,-.155*L,.109],[.074,.020*L,.101]],.006);
    if(monk)loft(l.upper,Tg,[row(-.481*L,.142,.145),row(-.459*L,.140,.143)],{angle:1.30,start:i?-.19:-2.46});
    if(moon){loft(l.upper,Tg,[row(-.454*L,.149,.146),row(-.444*L,.148,.145)],{angle:1.3,start:i?-.19:-2.46});crescent(l.upper,0,-.30*L,.137,.033);}
    if(reef)for(let n=0;n<4;n++)scalelet(l.upper,-.052+.035*n,-.294*L,.113,.014,.022);
    if(oracle)for(let band=0;band<2;band++)loft(l.upper,Tg,[row((-.447+.023*band)*L,.139-.004*band,.137),row((-.436+.023*band)*L,.137-.003*band,.136)],{angle:1.48,start:i?-.19:-2.46});
   }
   loft(spine,C,[row(-.274*L,b.hip*.38,.132,.048),row(-.130*L,b.hip*.39,.130,.033),row(-.010*L,b.hip*.31,.119,.018)],{angle:.48,start:-.48,sections:24});
   strip(spine,Tg,[[-.04,.04*L,.126],[.015,.16*L,.142],[-.058,.273*L,.119]],.006);
  }else if(slot==='gloves'){
   for(const a of arms){
    loft(a.fore,plate?P:D,fit(a.forearm.slice(0,3),.014,.012));
    ball(a.hand,plate?P:C,0,-.034,.006,.036,.055,.025);
    for(let i=0;i<4;i++)ball(a.hand,D,-.021+.013*i,-.081-.005*Math.sin(Math.PI*i/3),.006,.008,.027-.003*(i===3),.009);
    const thumb=ball(a.hand,D,-a.s*.027,-.038,.010,.011,.028,.013);thumb.rotation.z=-a.s*.37;
    loft(a.fore,Tg,[row(-.098*L,b.arm*.79,.049),row(-.084*L,b.arm*.79,.049)]);
    if(oracle)for(const y of [-.192,-.159,-.122])loft(a.fore,Tg,[row(y*L,b.arm*.76,.044),row((y+.009)*L,b.arm*.76,.044)]);
    if(marshal)for(const x of [-.015,0,.015])ball(a.fore,Tg,x,-.154*L,.048,.0045,.008,.004);
    if(smith)for(const i of [-1,1])strip(a.fore,Tg,[[i*.028,-.199*L,.032],[i*.040,-.145*L,.042],[i*.045,-.078*L,.045]],.006);
    if(monk)for(let j=0;j<4;j++)loft(a.fore,Tg,[row((-.195+.027*j)*L,b.arm*(.62+.055*j),.036+.003*j),row((-.185+.027*j)*L,b.arm*(.64+.055*j),.037+.003*j)]);
    if(reef)for(let j=0;j<4;j++)scalelet(a.fore,0,(-.186+.029*j)*L,.041+.003*j,.016,.019);
    if(moon)crescent(a.fore,0,-.163*L,.043,.023);

   }
  }else if(slot==='shoulders'){
   for(const a of arms)for(let k=0;k<3;k++){
    const z=k*.026;
    if(oracle){
     const prism=mesh(a.arm,new T.OctahedronGeometry(1,0),k===2?Tg:P,a.s*(.015+k*.027),.045-z,.007);
     prism.scale.set(.037,.064-.009*k,.041);prism.rotation.z=-a.s*.33;
    }else if(reef){
     const shell=ball(a.arm,Tg,a.s*(.017+k*.016),.042-z,.039,.052-.008*k,.025,.049-.006*k);
     shell.rotation.z=-a.s*(.22+.19*k);
     for(let n=0;n<3;n++)strip(a.arm,P,[[-.032+.025*n,.050-z,.073],[.002+.024*n,.064-z,.081],[.018+.021*n,.043-z,.072]],.002);
    }else if(moon){
     loft(a.arm,k===2?Tg:C,[row(.019-z,b.arm*1.46,.074),row(.054-z,b.arm*1.54,.077),row(.081-z,b.arm*.85,.051)],{angle:1.68,start:-1.68});
     if(k===0)crescent(a.arm,a.s*.016,.047,.079,.042);
    }else if(smith){
     loft(a.arm,k===0?Tg:D,[row(.011-z,b.arm*1.41,.073),row(.060-z,b.arm*1.48,.076),row(.081-z,b.arm*.62,.050)],{angle:.98,start:-.91});
     if(k===1)for(const x of [-.025,.025])ball(a.arm,Tg,x,.026,.074,.008,.008,.004);
    }else if(monk){
     const scarf=loft(a.arm,k===2?Tg:C,[row(-.035-z*.2,b.arm*(1.42-.04*k),.074),row(.022-z*.2,b.arm*(1.53-.04*k),.079),row(.046-z*.2,b.arm*.90,.057)],{angle:1.72,start:-1.72});
     scarf.rotation.z=-a.s*.10*k;
    }else if(marshal){
     loft(a.arm,k===2?Tg:P,[row(.025-z,b.arm*(1.33-.08*k),.073),row(.049-z,b.arm*(1.38-.08*k),.075),row(.061-z,b.arm*.75,.049)],{angle:2.16,start:-2.16});
     if(k===1)for(const x of [-.026,0,.026])strip(a.arm,Tg,[[x,.016,.055],[x,-.027,.058],[x,-.060,.049]],.0043);
    }else loft(a.arm,k===2?Tg:P,[row(.025-z,b.arm*(1.24-.08*k),.071-.004*k),row(.056-z,b.arm*(1.45-.08*k),.075-.006*k),row(.086-z,b.arm*.55,.045)],{angle:plate?1.87:2.28,start:plate?-1.87:-2.28});
   }
  }else if(slot==='boots'){
   for(const l of legs){
    l.bareFoot.visible=false;
    loft(l.lower,plate?P:D,fit(l.shin.slice(0,(oracle||monk)?2:3),.015,.013));
    loft(l.foot,D,[row(-.071,.056,.108,.055),row(-.057,.057,.109,.055),row(-.026,.052,.101,.054),row(.023,.044,.060,.022),row(.050,.036,.048,.002)]);
    if(plate)loft(l.foot,P,[row(-.048,.051,.101,.056),row(-.024,.049,.096,.053),row(-.007,.041,.089,.050)],{angle:1.35,start:-1.35});
    loft(l.lower,Tg,oracle?[row(-.302*L,.053,.066),row(-.285*L,.055,.068)]:[row(-.161*L,.062,.075),row(-.145*L,.064,.076)]);
    if(marshal)for(const y of [.014,-.000,-.016])strip(l.foot,Tg,[[-.027,y,.078],[0,y+.004,.088],[.027,y,.078]],.0034);
    if(oracle)ball(l.foot,Tg,0,-.015,.128,.020,.008,.030);
    if(smith){
     loft(l.foot,P,[row(-.061,.055,.110,.057),row(-.038,.054,.105,.055),row(-.019,.046,.102,.050)],{angle:1.10,start:-1.10});
     for(const x of [-.032,.032])ball(l.foot,Tg,x,-.032,.124,.006,.006,.006);
    }
    if(monk)for(const x of [-.031,.031])strip(l.foot,Tg,[[x,-.006,.094],[0,.011,.066],[-x,.020,.039]],.006);
    if(reef)for(let j=0;j<4;j++)scalelet(l.lower,0,(-.305+.045*j)*L,.068+.003*j,.020,.023);
    if(moon){crescent(l.foot,0,-.014,.113,.025);loft(l.lower,Tg,[row(-.198*L,.059,.072),row(-.190*L,.061,.074)]);}

   }
  }
 }
 const pose=(phase,walk)=>{
  const a=walk?Math.sin(phase):0;
  pelvis.position.y=.93*L+(walk?.016*Math.abs(Math.sin(phase)):.002*Math.sin(phase*.45));
  spine.rotation.y=walk?.077*a:0;
  legs.forEach((l,i)=>{const s=i?1:-1;l.upper.rotation.x=s*.36*a;l.lower.rotation.x=walk?Math.max(0,s*a)*.48:0;l.foot.rotation.x=walk?-.12*Math.sin(phase+s*.35):0;});
  arms.forEach((j,i)=>{const s=i?1:-1;j.arm.rotation.x=-s*.28*a;j.fore.rotation.x=-.10-(walk?.14*Math.max(0,-s*a):0);});
 };
 return {root,pose};
}
