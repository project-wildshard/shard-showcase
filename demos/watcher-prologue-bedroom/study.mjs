import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/**
 * Room-scale reusable school study set. All positions are in meters, Y up.
 * X .35..1.93, desktop y=.755, Z -2.12..-1.52. Reserved quest prop pad
 * x 1.11..1.34 / z -1.79..-1.53; this module never spawns the book.
 */
export function buildStudy(T) {
  const study=new T.Group(); study.name='Study corner | oak, charcoal twill and stationery';
  const vec=(x,y,z)=>new T.Vector3(x,y,z);
  const mat=(color,roughness=.68,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const rnd=(a,b=0)=>{const n=Math.sin(a*127.1+b*311.7+19.7)*43758.5453;return n-Math.floor(n);};
  const canvas=(w,h,draw)=>{const a=document.createElement('canvas');a.width=w;a.height=h;draw(a.getContext('2d'),w,h);return a;};
  const map=(a,linear=false)=>{
    const t=new T.CanvasTexture(a);
    t.colorSpace=linear?T.NoColorSpace:T.SRGBColorSpace;
    t.anisotropy=8;return t;
  };
  const woodMap=map(canvas(768,384,(ctx,w,h)=>{
    const im=ctx.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const u=x/w,v=y/h;
      const wave=8*Math.sin(u*3.8+v*6.7)+4*Math.sin(u*14.0-v*5.5);
      const is=Math.sin(v*186+wave)+.64*Math.sin(v*697+wave*1.53)+.37*Math.sin(v*1509+Math.sin(u*12)*3);
      const fine=(rnd(x,y)-.5)*2.6;
      const notch=6*(Math.sin((v+u*.021)*48+Math.sin(u*13)*.28)>.94?1:0);
      const f=5*is+fine-notch;const k=(x+y*w)*4;
      im.data[k]=198+f;im.data[k+1]=165+f;im.data[k+2]=129+f;im.data[k+3]=255;
    }
    ctx.putImageData(im,0,0);
  }));
  const grain=map(canvas(256,256,(ctx,w,h)=>{
    const im=ctx.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const k=(x+y*w)*4; const v=194+17*Math.sin(x*1.51)+14*Math.sin(y*1.495)+8*(rnd(x,y)-.5);
      im.data.set([v,v,v,255],k);
    }
    ctx.putImageData(im,0,0);
  }));
  const wood=mat(0xf0e4d6,.56,0,{map:woodMap});
  const veneer=mat(0xc89f77,.58,0,{map:woodMap});
  const dowel=mat(0x82624a,.73);
  const black=mat(0x262a2a,.68,.14);
  const steel=mat(0x7e8b8a,.36,.68);
  const darkSteel=mat(0x3b3b39,.47,.65);
  const ivory=mat(0xe4ded1,.48,.03);
  const offWhite=mat(0xfef6dc,.45,.05);
  const offGlow=new T.MeshStandardMaterial({color:0xffede0,emissive:0xffd7a0,emissiveIntensity:.35,roughness:.55});
  const paper=mat(0xe9dfcb,.88);
  const bag=mat(0x495356,.91,0,{map:grain});
  const bagDark=mat(0x313b49,.91,0,{map:grain});
  const bagEdg=mat(0x55636a,.91,0,{map:grain});
  const chairCloth=mat(0x61716d,.89,0,{map:grain,bumpMap:grain,bumpScale:.002});
  const seatEdge=mat(0x7f8f87,.9,0,{map:grain});
  const brass=mat(0xaa8b63,.38,.76);
  const moss=mat(0x737b6a,.81);
  const teal=mat(0x3e656b,.64);
  const rust=mat(0x985f4e,.71);
  const grayBook=mat(0x99908d,.73);
  const rubber=mat(0x333333,.94);
  const panel=(name,w,h,d,x,y,z,m,round=.004,to=study)=>{
    const rad=Math.max(.0001,Math.min(round,.485*Math.min(w,h,d)));
    const o=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,rad),m);
    o.position.set(x,y,z);o.name=name;o.castShadow=true;o.receiveShadow=true;
    to.add(o);return o;
  };
  const ball=(name,x,y,z,sx,sy,sz,m,to=study)=>{
    const o=new T.Mesh(new T.SphereGeometry(1,16,12),m);
    o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.name=name;o.castShadow=true;o.receiveShadow=true;
    to.add(o);return o;
  };
  const rod=(name,a,b,r,m,to=study,r2=r,seg=12)=>{
    const d=b.clone().sub(a),o=new T.Mesh(new T.CylinderGeometry(r2,r,d.length(),seg),m);
    o.position.copy(a.clone().lerp(b,.5));o.quaternion.setFromUnitVectors(vec(0,1,0),d.normalize());
    o.name=name;o.castShadow=true;o.receiveShadow=true;to.add(o);return o;
  };
  const cable=(name,pts,r,m,to=study)=>{
    const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>vec(...p))),Math.max(12,pts.length*5),r,5,false),m);
    o.name=name;o.castShadow=true;o.receiveShadow=true;to.add(o);return o;
  };

  // Oak laminate bevel, drawer reveal and separate rear modesty panel.
  const desk=new T.Group(); desk.name='Fitted school desk';study.add(desk);
  panel('Solid oak study desk top',1.58,.043,.60,1.14,.7335,-1.82,wood,.009,desk);
  for(const [i,x] of [0.411,1.882].entries()){
    for(const z of [-2.066,-1.566]){
      rod('Tapered oak desk leg',vec(x,.018,z),vec(x,.725,z),.023,veneer,desk,.030,4).rotateY(Math.PI/4);
      panel('Felt furniture glide',.046,.010,.045,x,.008,z,rubber,.002,desk);
    }
    panel('Visible oak seating apron',.045,.083,.51,x,.685,-1.82,veneer,.006,desk);
    panel('Side lower stretcher',.033,.032,.489,x,.167,-1.82,veneer,.006,desk);
    for(const z of [-1.56,-2.068])ball('Plugged joinery dowel',x+.029*(i?1:-1),.693,z,.0015,.009,.009,dowel,desk);
  }
  panel('Lower rear desk brace',1.44,.042,.037,1.15,.185,-2.067,veneer,.005,desk);
  panel('Recessed solid rear modesty rail',1.418,.19,.036,1.15,.595,-2.081,wood,.003,desk);
  for(let i=0;i<2;i++){
    const x=.619+i*1.042;
    panel('Soft-close stationery drawer',.366,.113,.502,x,.65,-1.82,wood,.005,desk);
    panel('Dark drawer slide shadow reveal',.375,.0085,.0015,x,.709,-1.563,black,.0004,desk);
    panel('Inset drawer lip',.100,.014,.004,x,.647,-1.565,dowel,.0013,desk);
    rod('Drawer brushed pull',vec(x-.044,.649,-1.554),vec(x+.044,.649,-1.554),.0048,brass,desk);
    for(const s of [-1,1])rod('Pull standoff',vec(x+s*.041,.648,-1.567),vec(x+s*.041,.649,-1.551),.0035,brass,desk);
  }

  // Chair has a laminated veneer underneath the separately piped upholstered pad.
  const chair=new T.Group();chair.name='Moss linen desk chair | pull-out position';
  chair.position.set(.94,0,-1.304);chair.rotation.y=.13;study.add(chair);
  for(const x of [-.164,.164])for(const z of [-.153,.154]){
    rod('Raked timber chair leg',vec(x*1.18,.020,z*1.19),vec(x,.399,z),.018,veneer,chair,.019,6);
    ball('Rubber foot cap',x*1.18,.015,z*1.19,.019,.013,.019,rubber,chair);
  }
  panel('Bent-plywood chair seat shell',.394,.031,.369,0,.401,0,wood,.014,chair);
  panel('Tailored moss cloth cushion',.391,.064,.373,0,.441,.001,chairCloth,.028,chair);
  const contour=(x,y,z,w,h,r)=>{
    const p=[];for(let i=0;i<4;i++)for(let j=0;j<=5;j++){
      const a=i*Math.PI/2+j*Math.PI/10,sx=i===0||i===3?1:-1,sz=i<2?1:-1;
      p.push([x+sx*(w/2-r)+Math.cos(a)*r,y,z+sz*(h/2-r)+Math.sin(a)*r]);
    }p.push(p[0]);return p;
  };
  cable('Upholstery perimeter welt',contour(0,.429,0,.385,.364,.020),.0021,seatEdge,chair);
  for(const x of [-.151,.151]){
    cable('Chair back solid oak upright',[[x,.412,.139],[x,.544,.172],[x,.691,.204],[x,.782,.208]],.016,veneer,chair);
    ball('Exposed flush back screw',x,.708,.229,.0087,.0087,.0017,steel,chair);
  }
  panel('Curved-corner plywood back',.403,.230,.032,0,.720,.198,wood,.014,chair).rotation.x=.11;
  panel('Moss fabric lumbar panel',.373,.186,.046,0,.718,.177,chairCloth,.022,chair).rotation.x=.11;

  // Matte painted cantilever lamp, fixed swivel pins, diffuser and cord to wall.
  const lamp=new T.Group();lamp.name='Ivory hinged study lamp';study.add(lamp);
  const L=(name,a,b,r,m)=>rod(name,vec(...a),vec(...b),r,m,lamp);
  rod('Cast-steel lamp base',vec(1.729,.757,-1.989),vec(1.729,.781,-1.989),.073,ivory,lamp,.070,40);
  rod('Base pivot collar',vec(1.721,.779,-1.996),vec(1.721,.818,-1.996),.024,black,lamp,.021,18);
  const A=[1.721,.813,-1.996], B=[1.742,1.087,-1.997], C=[1.556,1.136,-1.854], H=[1.507,1.097,-1.820];
  L('First articulating arm',A,B,.011,ivory);L('Inner spring lug',A,[1.701,1.001,-1.965],.0048,steel);
  L('Second articulating arm',B,C,.009,ivory);L('Lamp shade swivel arm',C,H,.009,darkSteel);
  for(const p of [A,B,C])rod('Knurled swivel pin',vec(p[0],p[1],p[2]-.021),vec(p[0],p[1],p[2]+.021),.018,ivory,lamp,.017,22);
  const lumenStart=vec(H[0]-.028,H[1]-.066,H[2]+.018),lumenEnd=vec(...H);
  rod('Powder-coated flared lamp shade',lumenStart,lumenEnd,.066,ivory,lamp,.032,42);
  rod('Recessed opal diffuser',lumenStart.clone().add(vec(-.0007,-.0014,.0004)),lumenStart.clone().lerp(lumenEnd,.08),.058,offGlow,lamp,.055,40);
  panel('Tiny rocker switch',.025,.009,.009,1.746,.785,-1.943,black,.002,lamp);
  cable('Lamp power cable',[[1.79,.766,-2.015],[1.83,.765,-2.052],[1.83,.757,-2.112],[1.844,.693,-2.145],[1.858,.245,-2.142],[1.880,.196,-2.142]],.003,black,lamp);
  // To allow the scene light rig to toggle daylight vs bedtime as a complete cue.
  lamp.userData.switchable=true; lamp.userData.diffuser='Recessed opal diffuser'; lamp.userData.emitterPosition=lumenStart.toArray();

  // Print study content locally; no legible real student PII or brands.
  function notebookCover(bg,label,detail,shade){
    return map(canvas(384,512,(ctx,w,h)=>{
      ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
      ctx.fillStyle=shade;ctx.fillRect(0,0,34,h);
      ctx.fillStyle='rgba(251,244,225,.87)';ctx.fillRect(55,64,281,131);
      ctx.fillStyle='#3d4645';ctx.font='bold 45px sans-serif';ctx.fillText(label,74,125);
      ctx.font='18px sans-serif';ctx.fillText(detail,76,161);
      ctx.strokeStyle='rgba(239,230,201,.3)';for(let i=0;i<9;i++){ctx.beginPath();ctx.moveTo(45,276+i*16);ctx.lineTo(343,276+i*16);ctx.stroke();}
      ctx.fillStyle='rgba(195,180,153,.30)';ctx.fillRect(0,503,w,9);
    }));
  }
  function closedBook(name,x,y,z,w,d,h,angle,palette,label,detail){
    const b=new T.Group();b.name=name;b.position.set(x,y,z);b.rotation.y=angle;study.add(b);
    const cover=mat(new T.Color(palette[0]),.72),spine=mat(new T.Color(palette[1]),.9);
    panel('Paper leaf block',w-.007,h-.006,d-.008,.002,h*.50,0,paper,.002,b);
    panel('Bottom card cover',w,.0028,d,0,.0009,0,cover,.0009,b);
    panel('Top card cover',w,.003,d,0,h,0,cover,.001,b);
    panel('Cloth-taped spine',.012,h+.003,d,-w*.5+.004,h*.50,0,spine,.002,b);
    for(let i=0;i<7;i++)panel('Exposed page edges',w-.012,.00043,.0009,.002,.004+i*(h-.010)/7,d*.5-.003,mat(i%2?0xc9bda5:0xded2b5,.95),.0001,b);
    const im=notebookCover(palette[0],label,detail,palette[1]);
    const face=new T.Mesh(new T.PlaneGeometry(w-.002,d-.002),mat(0xffffff,.78,0,{map:im}));
    face.position.y=h+.0018;face.rotation.x=-Math.PI/2;face.receiveShadow=true;face.name='Silkscreen paper cover';b.add(face);
    return b;
  }
  closedBook('Mathematics I lined study book',.645,.767,-2.001,.175,.248,.021,-.16,['#687b81','#4e5c60'],'数学 I','WEEK 02 / STUDY NOTE');
  closedBook('Introduction to physics notebook',.624,.789,-2.004,.159,.217,.015,.09,['#a27568','#664f42'],'物理基礎','CLASS EXERCISES');

  const note=new T.Group();note.name='Open exercise notebook with pencil marks';note.position.set(.832,.762,-1.680);note.rotation.y=-.24;study.add(note);
  panel('Exercise book card back',.333,.005,.222,0,0,0,teal,.001, note);
  const pageSurface=map(canvas(640,440,(ctx,w,h)=>{
    ctx.fillStyle='#eee5d1';ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#ded1b5';ctx.fillRect(312,0,16,h);
    for(let p=0;p<2;p++){
      const x0=p*320;ctx.strokeStyle='#b3bdc2';ctx.lineWidth=1;
      for(let y=42;y<410;y+=24){ctx.beginPath();ctx.moveTo(x0+21,y);ctx.lineTo(x0+303,y);ctx.stroke();}
      ctx.fillStyle='#4d5458';ctx.font='24px serif';ctx.fillText(p?'45  y = x² − 2x':'練習 2.4',x0+27,70);
      for(let i=0;i<(p?5:9);i++){
        ctx.strokeStyle=i===1?'#996862':'#575867';ctx.lineWidth=1.6;ctx.beginPath();
        for(let j=0;j<56;j++){
          const x=x0+27+j*(3.5+rnd(i,p)*.8),y=93+i*24+3.5*Math.sin(j*4.16+i*1.7)+2.1*Math.sin(j*1.18);
          j?ctx.lineTo(x,y):ctx.moveTo(x,y);
        }ctx.stroke();
      }
      ctx.strokeStyle='#7a8891';ctx.beginPath();ctx.moveTo(x0+201,281);ctx.lineTo(x0+201,343);ctx.lineTo(x0+273,343);ctx.stroke();
      ctx.strokeStyle='#6b5d72';ctx.beginPath();ctx.moveTo(x0+210,289);ctx.quadraticCurveTo(x0+233,369,x0+262,299);ctx.stroke();
    }
  }));
  const pgeo=new T.PlaneGeometry(.327,.219,36,16);pgeo.rotateX(-Math.PI/2);
  const pa=pgeo.attributes.position;
  for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i);pa.setY(i,.006+.019*Math.exp(-Math.abs(x)/.019)+.008*Math.pow(Math.abs(x)/.165,8)*Math.pow((z+.108)/.219,2));}
  pgeo.computeVertexNormals();
  const pmesh=new T.Mesh(pgeo,mat(0xffffff,.86,0,{map:pageSurface,side:T.DoubleSide}));
  pmesh.name='Curved center binding and lifted outer paper';pmesh.castShadow=true;pmesh.receiveShadow=true;note.add(pmesh);
  rod('White mechanical pencil',vec(-.119,.021,.058),vec(-.014,.020,-.028),.0039,ivory,note,.0042,12);
  rod('Retracting silver tip',vec(-.125,.019,.062),vec(-.119,.021,.058),.0019,steel,note,.0039,10);
  panel('Dusty pink vinyl eraser',.045,.012,.022,.125,.020,.074,rust,.003,note).rotation.y=.3;

  // Stationery cup and mesh basket discretely occupy far wall, away from the special book.
  const cupPos=[1.879,-2.024];
  rod('Stoneware pencil cup',vec(cupPos[0],.756,cupPos[1]),vec(cupPos[0],.847,cupPos[1]),.041,moss,study,.050,30);
  rod('Dark inner lip',vec(cupPos[0],.847,cupPos[1]),vec(cupPos[0],.849,cupPos[1]),.046,black,study,.046,30);
  for(let i=0;i<7;i++){
    const ang=i*2.399;const dx=.023*Math.cos(ang),dz=.023*Math.sin(ang);
    const tip=vec(cupPos[0]+dx*1.5,.893+.032*rnd(i,7),cupPos[1]+dz*1.25);
    rod('Pencil, ruler or brush shaft '+i,vec(cupPos[0]+dx*.70,.831,cupPos[1]+dz*.70),tip,.0028,[ivory,teal,rust,steel,black][i%5],study,.0024,8);
    ball('Pencil cap '+i,tip.x,tip.y,tip.z,.0030,.004,.0030,i%2?offWhite:rust);
  }
  const clock=new T.Group();clock.name='Compact independent alarm clock';clock.position.set(.435,.79,-2.016);clock.rotation.y=-.11;study.add(clock);
  panel('Rubberized clock body',.094,.053,.041,0,0,0,darkSteel,.011,clock);
  const faceMat=mat(0xffffff,.43,0,{map:map(canvas(256,96,(ctx,w,h)=>{
    ctx.fillStyle='#1e3132';ctx.fillRect(0,0,w,h);ctx.font='bold 64px monospace';ctx.fillStyle='#a8c2aa';ctx.fillText('06:48',26,73);
  }))});
  const screen=new T.Mesh(new T.PlaneGeometry(.081,.034),faceMat);screen.position.set(0,0,.0212);screen.name='Morning LCD';clock.add(screen);

  // Laid headphones, soft ear cushions, cable with a slack loop and 3.5 mm tip.
  const phones=new T.Group();phones.name='Fold-flat wired headphones';phones.position.set(1.618,.766,-1.680);phones.rotation.y=-.37;study.add(phones);
  const slots=[];
  for(let i=0;i<=21;i++){const a=Math.PI*i/21;slots.push([.095*Math.cos(a),.038,-.063*Math.sin(a)-.008]);}
  cable('Spring headband with matte fabric grip',slots,.0068,black,phones);
  cable('Leather sleeve along headband',slots.slice(4,18).map(p=>[p[0],p[1]+.004,p[2]-.002]),.0084,bagDark,phones);
  for(const x of [-.093,.093]){
    rod('Telescopic earpiece steel hinge',vec(x,.040,-.011),vec(x,.029,.017),.0058,steel,phones);
    ball('Oval molded ear cup',x,.024,.027,.033,.021,.039,black,phones);
    ball('Padded ear cushion',x,.036,.027,.028,.014,.035,bagDark,phones);
    ball('Dark inner textile driver',x,.045,.027,.020,.006,.025,black,phones);
  }
  cable('Coiled slack headset cable',[[-.091,.020,.037],[-.061,.009,.078],[.016,.006,.074],[.048,.006,.046],[.024,.006,.020],[-.013,.006,.032],[.025,.006,.085],[.092,.008,.087]],.0016,black,phones);
  rod('Bare headphone tip',vec(.092,.008,.087),vec(.106,.008,.086),.0024,brass,phones,.0018,9);

  // Low floor daypack, sewn padded shell, face pocket and localized zipper teeth.
  const pack=new T.Group();pack.name='School daypack | twill & webbing';pack.position.set(1.668,.014,-1.158);pack.rotation.set(-.130,.45,-.08);study.add(pack);
  panel('Soft woven main backpack',.291,.426,.159,0,.232,0,bagDark,.064,pack);
  panel('Sewn back-panel',.261,.381,.044,0,.220,-.067,bag,.020,pack);
  panel('Padded contrasting front pocket',.252,.184,.080,0,.150,.072,bag,.040,pack);
  cable('Main zipper tape',[[-.132,.109,.056],[-.139,.294,.063],[-.117,.379,.068],[-.077,.419,.050],[.010,.438,.036],[.093,.406,.045],[.130,.347,.057],[.138,.293,.064],[.130,.132,.058]],.0046,bagEdg,pack);
  cable('Pocket zipper',[[-.111,.189,.108],[-.071,.218,.111],[0,.221,.111],[.073,.216,.110],[.113,.188,.107]],.003,black,pack);
  for(let i=0;i<27;i++){
    const t=i/26,x=-.108+.216*t,y=.198+.022*Math.sin(t*Math.PI);
    panel('Brass zipper stitch',.002,.0015,.003,x,y,.112,i%4?bagEdg:steel,.0004,pack).rotation.z=.23*Math.cos(t*Math.PI);
  }
  cable('Quick grip loop',[[-.053,.404,-.014],[-.045,.453,-.024],[.001,.463,-.026],[.055,.417,-.015]],.008,bag,pack);
  for(const s of [-1,1]) {
    cable('Soft shoulder webbing',[ [s*.075,.379,-.063],[s*.105,.322,-.118],[s*.108,.221,-.130],[s*.078,.102,-.102] ],.013,bag,pack);
    panel('Slider buckle',.031,.036,.017,s*.105,.245,-.125,black,.002,pack).rotation.z=s*.12;
  }
  panel('Plain woven school name label',.053,.016,.0017,.049,.131,.113,ivory,.0005,pack);
  panel('Pocket zipper pull tab',.013,.023,.005,.110,.178,.118,steel,.002,pack).rotation.z=.20;

  // Optional high-tucks shelving on right wall: small book spines and school roll.
  const shelf=new T.Group();shelf.position.set(2.037,0,-1.03);shelf.rotation.y=-Math.PI/2;study.add(shelf);
  shelf.name='Recessed ashwood peg shelf';
  const wall=(x,y,w,h,d,m,name)=>panel(name,w,h,d,x,y,.102,m,.004,shelf);
  wall(0,1.173,.647,.027,.209,wood,'Oak wall shelf');
  wall(-.288,1.112,.033,.124,.116,darkSteel,'Dark painted shelf angle');
  wall(.288,1.112,.033,.124,.116,darkSteel,'Dark painted shelf angle');
  for(let i=0;i<6;i++){
    const x=-.257+i*.063,h=.161+.066*rnd(i,13);
    const bk=wall(x,1.187+h/2,.047,h,.132,[moss,grayBook,teal,rust,ivory,black][i],'Textbook spine '+(i+1));
    bk.rotation.z=(i===5?.19:(rnd(i)-.5)*.11);
    panel('Shelf book catalog tape',.029,.011,.0015,x,1.229,.1685,paper,.0005,shelf);
  }
  const roll=rod('Paper roll left from class',vec(.131,1.211,.100),vec(.281,1.229,.103),.024,paper,shelf,.026,22);
  const openEnd=rod('Dark visible paper roll bore',vec(.281,1.229,.103),vec(.2816,1.2291,.103),.016,veneer,shelf,.016,22);
  roll.receiveShadow=openEnd.receiveShadow=true;
  study.userData.walkObstacles=[
    {name:'desk',min:[.35,-2.12],max:[1.93,-1.52]},
    {name:'chair',min:[.70,-1.54],max:[1.18,-1.070]},
    {name:'school backpack',min:[1.47,-1.31],max:[1.87,-.98]},
  ];
  study.userData.questBookRest=[1.22,.756,-1.66];
  return study;
}
