import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

/** A low shelf with objects arranged along the room's right wall.
 * Its local +z faces the occupant; room registration is done at the end.
 */
export function buildDressing(T) {
  const assembly=new T.Group(); assembly.name='Bedroom props | bookcase, school bag and club jacket';
  const v=(x,y,z)=>new T.Vector3(x,y,z), m=(color,roughness=.65)=>new T.MeshStandardMaterial({color,roughness});
  const box=(parent,name,w,h,d,x,y,z,mat,r=.004)=>{
    const a=new T.Mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(r,w*.46,h*.46,d*.46)),mat);
    a.name=name;a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;parent.add(a);return a;
  };
  const mesh=(parent,name,geom,mat,x=0,y=0,z=0)=>{
    const a=new T.Mesh(geom,mat);a.name=name;a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;parent.add(a);return a;
  };
  const curve=(parent,name,path,mat,r=.002)=>{
    const c=new T.CatmullRomCurve3(path.map(p=>v(...p)));
    return mesh(parent,name,new T.TubeGeometry(c,Math.max(12,path.length*4),r,5,false),mat);
  };
  const tex=(w,h,paint)=>{
    if(typeof document==='undefined')return null;
    const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);
    const a=new T.CanvasTexture(c);a.colorSpace=T.SRGBColorSpace;a.anisotropy=6;
    return a;
  };
  const woodTex=tex(512,256,(ctx,w,h)=>{
    ctx.fillStyle='#b18e65';ctx.fillRect(0,0,w,h);
    let s=121;const rnd=()=>{s=(1664525*s+1013904223)>>>0;return s/4294967296;};
    for(let i=0;i<210;i++){
      const y=rnd()*h;ctx.strokeStyle=rnd()<.52?'rgba(88,53,30,.12)':'rgba(240,220,164,.15)';
      ctx.lineWidth=.35+rnd()*1.4;ctx.beginPath();ctx.moveTo(0,y);
      for(let x=8;x<w+8;x+=8)ctx.lineTo(x,y+3*Math.sin(x*.018+i*.17)+1.5*Math.sin(x*.042+i*.13));
      ctx.stroke();
    }
    for(let i=0;i<55;i++){ctx.fillStyle='rgba(62,43,30,.14)';ctx.fillRect(rnd()*w,rnd()*h,2+rnd()*20,.5);}
  });
  const oak=m(0xb29274,.58), inner=m(0x755c42,.84), cut=m(0x856844,.76);
  if(woodTex){oak.color.setHex(0xeeeeee);oak.map=woodTex;}
  const dark=m(0x283135,.66), light=m(0xd8d0b7,.84), warm=m(0x97846b,.65);
  const bookcase=new T.Group();bookcase.name='Low ash-veneer three-bay bookcase';
  bookcase.position.set(1.919,0,.27);bookcase.rotation.y=-Math.PI/2;assembly.add(bookcase);
  const W=1.48,D=.31,H=.85;
  // Small undercut and separate edge band cast a real silhouette at eye level.
  box(bookcase,'Toe recess',1.38,.043,.268,0,.028,-.009,inner,.006);
  box(bookcase,'Thin ash top',W+.009,.027,D+.004,0,H,0,oak,.006);
  box(bookcase,'Shelf back',W-.025,H-.059,.014,0,.447,-.149,inner,.003);
  for(const x of [-.727,-.242,.234,.727])box(bookcase,'Veneered vertical divider',.023,H-.066,D,x,.439,0,oak);
  for(const y of [.066,.461])box(bookcase,'Shelf board',W-.029,.024,D-.003,0,y,0,oak);
  for(const y of [.057,.453,.855])box(bookcase,'Shadowed thin face band',W-.02,.009,.0016,0,y,.156,cut,.0004);
  const paper=m(0xe6d8bb,.89);
  const spineColor=['#cfb998','#8e6349','#3f555b','#293641','#9b554c','#d7cdb0','#abbab4','#5e514a','#beb276','#727d61'];
  const books=[];
  for(let i=0;i<10;i++){
    const a=m(spineColor[i],.75);
    const map=tex(72,256,(ctx,w,h)=>{
      ctx.fillStyle=spineColor[i];ctx.fillRect(0,0,w,h);ctx.fillStyle='#ffffff20';ctx.fillRect(2,0,6,h);
      ctx.fillStyle='#17151839';ctx.fillRect(w-6,0,4,h);
      if(i%3){ctx.fillStyle=i%2?'#e9ddba':'#343b43';ctx.fillRect(10,18,51,22);}
      ctx.fillStyle=i%2?'#ede4cf':'#282827';ctx.font='bold 22px sans-serif';
      ['遠い空','放課後','世界史','天文学','文庫','青い風','国語','地図帳','物理','古書'][i].split('').forEach((a,k)=>ctx.fillText(a,22,69+k*23));
      ctx.fillRect(15,h-30,40,1);ctx.font='11px sans-serif';ctx.fillText(String(i+1).padStart(2,'0'),26,h-15);
    });
    if(map){a.color.setHex(0xffffff);a.map=map;}
    books.push({mat:a,cover:m(spineColor[i]),map});
  }
  const book=(x,y,z,w,h,d,i,tilt=0)=>{
    const a=new T.Group();a.position.set(x,y+h/2,z);a.rotation.z=tilt;bookcase.add(a);
    box(a,'Paper text block',w*.81,h-.007,d-.01,0,0,-.004,paper,.003);
    box(a,'Paperback rear cover',.0015,h,d,-w/2,0,0,books[i].cover,.0004);
    box(a,'Paperback front cover',.0015,h,d,w/2,0,0,books[i].cover,.0004);
    const spine=mesh(a,'Printed Japanese book spine',new T.PlaneGeometry(w,h),books[i].mat,0,0,d/2+.0003);
    spine.material.side=T.DoubleSide;
    return a;
  };
  const pile=(start,y,n,seed)=>{let x=start;
    for(let k=0;k<n;k++){
      const i=(seed+k*3)%10,w=.021+.013*((k*17+seed)%5)/4,ht=.158+.136*((k*13+seed)%8)/7;
      book(x+w/2,y,.029+.013*Math.sin(k*1.8+seed),w,ht,.155+.018*Math.cos(k+seed),i,k===n-1?-.10:0);
      x+=w+.005;
    }
  };
  pile(-.68,.475,10,4);pile(-.64,.08,9,3);pile(-.175,.475,8,1);pile(.39,.08,7,8);
  const stacked=(x,y,z,w,d,k)=>{
    const a=new T.Group();a.position.set(x,y,z);a.rotation.y=.15*Math.sin(k*1.63);bookcase.add(a);
    box(a,'Sketchbook deckled edge',w-.008,.012,d-.008,0,.007,0,paper,.001);
    box(a,'Sketchbook wrapper top',w,.0018,d,0,.014,0,books[k%10].cover,.0005);
    box(a,'Sketchbook wrapper bottom',w,.0018,d,0,.001,0,books[k%10].cover,.0005);
  };
  for(let k=0;k<4;k++)stacked(.455,.474+k*.017,.04,.267-k*.012,.181-k*.006,k+2);
  // Drawer basket with ribbed cloth and a labeled pull tab.
  const basket=m(0x746e62,.98);
  box(bookcase,'Canvas archive bin',.343,.206,.257,-.013,.183,.004,basket,.024);
  for(let i=0;i<29;i++){
    const x=-.166+i*.011;
    curve(bookcase,'Woven basket wale',[[x,.09,.132],[x,.13,.136],[x,.25,.136],[x,.276,.132]],i%2?warm:basket,.00065);
  }
  box(bookcase,'Canvas hem facing',.318,.019,.012,-.013,.275,.131,warm,.005);
  box(bookcase,'Sewn tab',.076,.028,.006,-.014,.235,.14,dark,.006);
  // Little timeworn club award. Brass cap, not a giant showpiece.
  const brass=new T.MeshStandardMaterial({color:0xb89b57,metalness:.78,roughness:.34});
  const tarnish=new T.MeshStandardMaterial({color:0x847142,metalness:.63,roughness:.46});
  box(bookcase,'Track meet award plinth',.116,.026,.084,-.526,.875,.013,dark,.004);
  box(bookcase,'Tarnished inscribed plate',.062,.013,.001,-.526,.877,.056,tarnish,.001);
  const profile=[v(.029,0,0),v(.025,.008,0),v(.013,.013,0),v(.008,.042,0),v(.01,.05,0),v(.022,.061,0),v(.036,.092,0),v(.04,.117,0),v(.039,.121,0),v(.037,.119,0),v(.033,.093,0),v(.019,.066,0)].map(p=>new T.Vector2(p.x,p.y));
  mesh(bookcase,'Lathed stamped-metal cup',new T.LatheGeometry(profile,36),brass,-.526,.889,.013);
  for(const d of [-1,1])curve(bookcase,'Rolled cup wire handle',[[-.526+d*.033,.994,.013],[-.526+d*.058,.992,.013],[-.526+d*.067,.974,.013],[-.526+d*.04,.946,.013],[-.526+d*.024,.952,.013]],brass,.003);
  // Photo is drawn specifically for this project, independent of existing IP.
  const photoMap=tex(300,210,(ctx,w,h)=>{
    const grad=ctx.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#8aa9b2');grad.addColorStop(.65,'#c1b8a2');grad.addColorStop(1,'#656952');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#627178';ctx.beginPath();ctx.moveTo(0,151);
    for(const p of [[22,132],[51,111],[78,132],[115,99],[141,81],[169,122],[198,135],[227,106],[262,121],[300,111],[300,171],[0,171]]) ctx.lineTo(...p);
    ctx.fill();ctx.fillStyle='#bda98d';ctx.fillRect(0,170,w,25);
    for(let i=0;i<6;i++){const x=82+i*25,y=125+(i%2)*6;ctx.fillStyle='#53454a';ctx.beginPath();ctx.arc(x,y,6,0,6.29);ctx.fill();ctx.fillStyle=i%2?'#c4b7aa':'#3b4c59';ctx.fillRect(x-6,y+6,12,24);ctx.fillStyle='#503c37';ctx.fillRect(x-5,y+30,3,14);ctx.fillRect(x+2,y+30,3,14);}
  });
  const frame=new T.Group();frame.position.set(-.203,.875,-.038);frame.rotation.x=-.18;bookcase.add(frame);
  box(frame,'Matte walnut photo frame',.205,.142,.012,0,.072,0,cut,.004);
  box(frame,'Off-white photo mat',.185,.123,.002,0,.072,.0065,light,.001);
  mesh(frame,'Track club photo',new T.PlaneGeometry(.163,.107),new T.MeshStandardMaterial({color:photoMap?0xffffff:0xa5a39a,map:photoMap,roughness:.78}),0,.072,.008);
  // Old alarm clock.
  const clock=mesh(bookcase,'Cream travel clock',new T.CylinderGeometry(.058,.058,.034,42),light,.626,.921,.05);
  clock.rotation.x=Math.PI/2;
  mesh(bookcase,'Charcoal dial',new T.CircleGeometry(.051,42),dark,.626,.921,.068);
  for(let j=0;j<12;j++){
    const a=j*Math.PI/6;
    const t=box(bookcase,'Clock tick',.002,.005,.001,.626+.043*Math.sin(a),.921+.043*Math.cos(a),.069,light,.0004);
    t.rotation.z=-a;
  }
  for(const [a,r] of [[-.82,.024],[1.35,.036]]){
    const h=box(bookcase,'Clock hand',.0018,r,.001,.626-Math.sin(a)*r/2,.921+Math.cos(a)*r/2,.071,light,.0003);h.rotation.z=a;
  }

  // Sewn school bag. Smooth sampled sections give the front fabric an uneven
  // full volume and a sagging bottom rather than a plastic rounded cube.
  const bag=new T.Group();bag.name='Sewn navy school backpack';bag.position.set(1.58,0,1.037);bag.rotation.y=-.76;assembly.add(bag);
  const fabric=m(0x252f3d,.96), pocket=m(0x354254,.92), piping=m(0x1e242c,.82), webbing=m(0x303842,.96), nickel=m(0x848781,.32);
  const knitTex=tex(128,128,(ctx,w,h)=>{
    ctx.fillStyle='#84888e';ctx.fillRect(0,0,w,h);
    for(let j=0;j<h;j+=2){ctx.strokeStyle=j%4?'#929599':'#777d85';ctx.beginPath();ctx.moveTo(0,j);ctx.lineTo(w,j);ctx.stroke();}
    for(let j=0;j<w;j+=3){ctx.strokeStyle='#979da056';ctx.beginPath();ctx.moveTo(j,0);ctx.lineTo(j,h);ctx.stroke();}
  });
  if(knitTex){knitTex.wrapS=knitTex.wrapT=T.RepeatWrapping;knitTex.repeat.set(6,6);fabric.bumpMap=knitTex;fabric.bumpScale=.0007;pocket.bumpMap=knitTex;pocket.bumpScale=.0005;}
  const surface=(parent,name,width,depth,h,ybase,zbase,mat,slump=1)=>{
    const vs=[],uv=[],ind=[],R=44,A=64;
    for(let row=0;row<=R;row++)for(let a=0;a<=A;a++){
      const t=row/R,p=a/A*2*Math.PI;
      const c=Math.cos(p),s=Math.sin(p);
      const cap=Math.pow(Math.max(.00001,Math.sin(Math.PI*t)),.32);
      const x=Math.sign(c)*Math.pow(Math.abs(c),.8)*width*.5*cap*(1-.08*t+.045*Math.sin(12*t+p*3));
      const z=Math.sign(s)*Math.pow(Math.abs(s),.77)*depth*.5*cap*(1-.13*t)+.006*Math.sin(14*t+5*p)*cap*slump;
      vs.push(x+.008*Math.sin(4*t)*slump,ybase+t*h+.004*Math.sin(p*2+t*8)*cap,z+zbase-.043*t*t*slump);
      uv.push(a/A,t);
    }
    for(let row=0;row<R;row++)for(let a=0;a<A;a++){
      const i=row*(A+1)+a,j=i+A+1;ind.push(i,j,i+1,j,j+1,i+1);
    }
    const g=new T.BufferGeometry();g.setIndex(ind);g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    return mesh(parent,name,g,mat);
  };
  fabric.side=T.DoubleSide;pocket.side=T.DoubleSide;
  surface(bag,'Main sewn fabric carcass',.347,.226,.448,.012,-.01,fabric);
  surface(bag,'Piggyback zip pocket',.281,.115,.220,.027,.076,pocket,.4);
  curve(bag,'Main continuous zipper',[[-.168,.138,.044],[-.16,.30,.044],[-.111,.385,.039],[.007,.411,.032],[.12,.368,.043],[.165,.259,.049],[.164,.107,.049]],piping,.0032);
  curve(bag,'Curved front pocket zipper',[[-.125,.106,.093],[-.095,.177,.118],[.018,.19,.133],[.117,.143,.11]],piping,.0027);
  curve(bag,'Folded top grab loop',[[-.056,.396,-.034],[-.047,.458,-.042],[.008,.469,-.048],[.056,.442,-.052],[.065,.398,-.056]],webbing,.008);
  for(const d of [-1,1]){
    curve(bag,'Bent shoulder strap',[[d*.074,.384,-.085],[d*.097,.307,-.126],[d*.13,.199,-.139],[d*.145,.097,-.129],[d*.128,.035,-.092]],webbing,.009);
    const pull=box(bag,'Zipper pull and webbing tag',.008,.027,.003,d*.107,.369,.043,nickel,.0013);pull.rotation.z=-d*.23;
  }
  box(bag,'Blank fabric name tab',.055,.022,.003,.039,.085,.132,light,.003);

  // A relatively flat hanging training jacket on a narrow peg. Surface
  // follows a graded body pattern with panel/lapel shader and vertical folds.
  const coat=new T.Group();coat.name='Wall peg and hung navy school jacket';
  coat.position.set(2.03,1.42,1.412);coat.rotation.y=-Math.PI/2;assembly.add(coat);
  const navy=m(0x25303b,.91), lapel=m(0x323d47,.84), stitch=m(0x4a5459,.98);
  for(const a of [navy,lapel]){a.side=T.DoubleSide;if(knitTex){a.bumpMap=knitTex;a.bumpScale=.00035;}}
  box(coat,'Maple hanging peg plaque',.074,.071,.016,0,.472,0,oak,.008);
  const peg=mesh(coat,'Round rail peg',new T.CylinderGeometry(.009,.011,.065,16),warm,0,.469,.038);peg.rotation.x=Math.PI/2;
  curve(coat,'Folded wooden hanger',[[-.225,.301,.046],[-.11,.354,.05],[0,.437,.05],[.11,.354,.05],[.225,.301,.046]],oak,.007);
  for(const d of [-1,1]){
    const pos=[],uv=[],idx=[],A=23,B=34;
    for(let j=0;j<=B;j++)for(let i=0;i<=A;i++){
      const t=j/B,u=i/A;
      const inner=.009+.041*Math.pow(t,3);
      const outer=.155+.038*Math.sin(t*.95)+.047*Math.sin(Math.PI*t)*Math.pow(t,2);
      const x=d*(inner+(outer-inner)*u);
      const y=-.278+.649*t-.037*Math.pow(u,2)*t*t;
      const z=.063+.012*Math.sin(Math.PI*u)+.012*Math.sin(Math.PI*t*1.2)*Math.sin(u*5.1+t)+.007*Math.sin(u*17+t*2.3)*(1-.6*t);
      pos.push(x,y,z);uv.push(u,t);
    }
    for(let j=0;j<B;j++)for(let i=0;i<A;i++){const k=j*(A+1)+i;idx.push(k,k+A+1,k+1,k+1,k+A+1,k+A+2);}
    const g=new T.BufferGeometry();g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    mesh(coat,'Wool gabardine jacket front',g,navy);
    surface(coat,'Tapered hanging sleeve',.109,.058,.49,-.256,.051,navy,.08).position.x=d*.188;
    const elbow=curve(coat,'Shoulder and sleeve welt',[[d*.135,.332,.071],[d*.218,.262,.077],[d*.239,.074,.078],[d*.233,-.137,.07],[d*.215,-.244,.065]],stitch,.003);
    const l=mesh(coat,'Folded notched lapel',(()=>{const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute([d*.068,.369,.079,d*.134,.3,.084,d*.089,.22,.089,d*.123,.226,.077,d*.024,.045,.088,d*.018,.195,.082],3));q.setIndex([0,1,2,2,3,4,0,2,5,5,2,4]);q.computeVertexNormals();return q;})(),lapel);
    const w=box(coat,'Hip pocket welt',.1,.013,.006,d*.111,-.11,.081,lapel,.003);w.rotation.z=d*.07;
  }
  for(let i=0;i<3;i++)mesh(coat,'Dark polished horn button',new T.SphereGeometry(.008,12,8),dark,.023,.048-i*.081,.085).scale.z=.41;
  // Keep the grouped props easy to include or strip in cutscene variants.
  assembly.userData={assetId:'watcher.prologue.bedroom.school-dressing',coordinateSystem:'+Y up, metres'};
  return assembly;
}
