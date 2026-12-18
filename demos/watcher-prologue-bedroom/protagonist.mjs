import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Original Watcher student; editable analytic meshes and hierarchical joints.
// Local +Z is forward, +X is anatomical left. The root origin is the floor.
export function buildProtagonist(T){
 const root=new T.Group();root.name='Ren | Watcher student';
 const joints={},clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
 const make=(name,color,roughness=.85)=>new T.MeshStandardMaterial({name,color,roughness});
 const mat={
  skin:make('Warm skin',0xeeb490,.72),skinShade:make('Warm ear inset',0xc87d65,.85),
  knit:make('Sage cotton cardigan',0x718c78,.96),rib:make('Cardigan woven ribbing',0x566f60,.98),stitch:make('Soft clothing seam',0x89a28e,.9),
  shirt:make('Cream broadcloth',0xf4ead7,.91),shirtShade:make('Pressed collar fold',0xd5cfb9,.92),
  trousers:make('Blue-charcoal school trousers',0x364457,.93),pantsSeam:make('Midnight trouser seam',0x263243,.97),
  sock:make('Ash blue indoor socks',0x9da9aa,.97),shoe:make('Outdoor leather loafer',0x302927,.75),sole:make('Rubber outsole',0x191b21),
  eyes:make('Warm eye white',0xfdf3df,.57),iris:make('Chestnut iris',0x5d4332,.49),ink:make('Facial dark accents',0x25202b,.82),
  gleam:new T.MeshBasicMaterial({name:'Eye catchlight',color:0xfff6e3}),mouth:make('Muted lip line',0xb16b5e,.96),
  hair:make('Midnight swept hair',0x222636,.73),hairRidge:make('Blue-violet hair planes',0x384059,.74),hairGlow:make('Thin blue reflected hair accents',0x454d68,.76),
  buttons:make('Warm flax buttons',0xd6c6a2,.83)
 };
 for(const k of ['knit','skin','trousers','hair','hairRidge'])mat[k].vertexColors=true;
 const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 function j(name,parent,x,y,z){const o=new T.Group();o.name=name;o.position.set(x,y,z);parent.add(o);joints[name]=o;return o;}
 function mesh(name,g,m,parent,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.name=name;o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function blob(name,parent,x,y,z,a,b,c,m,seg=20){const g=new T.SphereGeometry(1,seg,12);if(m.vertexColors){const colors=new Float32Array(g.attributes.position.count*3).fill(1);g.setAttribute('color',new T.BufferAttribute(colors,3));}const o=mesh(name,g,m,parent,x,y,z);o.scale.set(a,b,c);return o;}
 function cord(name,parent,raw,r,m,s=20){const curve=new T.CatmullRomCurve3(raw.map(p=>v(...p)));return mesh(name,new T.TubeGeometry(curve,s,r,5,false),m,parent);}
 function profile(rows,y){
  let b=1;while(b<rows.length-1&&rows[b][0]<y)b++;
  const a=rows[b-1],c=rows[b],p=rows[Math.max(0,b-2)],q=rows[Math.min(rows.length-1,b+1)],d=c[0]-a[0],t=clamp((y-a[0])/d),t2=t*t,t3=t2*t;
  return a.slice(1).map((n,i)=>{i++;const h=d*(c[i]-p[i])/(c[0]-p[0]),k=d*(q[i]-a[i])/(q[0]-a[0]);
   return (2*t3-3*t2+1)*n+(t3-2*t2+t)*h+(-2*t3+3*t2)*c[i]+(t3-t2)*k;});
 }
 // Horizontal cross sections; angular shaping adds anatomical/garment form.
 function lathe(name,rows,parent,m,shaper=(x,y,z)=>[x,y,z,1],steps=36,stack=32){
  const ps=[],cs=[],uv=[],ind=[],lo=rows[0][0],hi=rows.at(-1)[0];
  for(let i=0;i<=stack;i++)for(let k=0;k<=steps;k++){
   const t=i/stack,y=lo+t*(hi-lo),[rx,rz,cz,cx]=profile(rows,y),a=k/steps*Math.PI*2;
   const [x,b,z,s=1]=shaper(cx+rx*Math.sin(a),y,cz+rz*Math.cos(a),a,t);
   ps.push(x,b,z);cs.push(s,s,s);uv.push(k/steps,t);
   if(i<stack&&k<steps){const q=i*(steps+1)+k;ind.push(q,q+1,q+steps+1,q+1,q+steps+2,q+steps+1);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ind);g.computeVertexNormals();
  // Align normals at the periodic seam.
  const n=g.attributes.normal;
  for(let i=0;i<=stack;i++){const a=i*(steps+1),b=a+steps,avg=v().fromBufferAttribute(n,a).add(v().fromBufferAttribute(n,b)).normalize();n.setXYZ(a,...avg.toArray());n.setXYZ(b,...avg.toArray());}
  return mesh(name,g,m,parent);
 }
 function patch(name,parent,m,points,uvs=null){
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));if(uvs)g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));
  g.computeVertexNormals();const a=m.clone();a.side=T.DoubleSide;return mesh(name,g,a,parent);
 }
 const hips=j('hips',root,0,.90,0),spine=j('spine',hips,0,.075,0);
 const pantsSeat=[[-.062,.058,.058,.006,0],[-.029,.120,.080,.001,0],[.030,.144,.093,-.009,0],[.095,.145,.098,-.006,0],[.113,.105,.077,0,0]];
 lathe('Trouser seat and waist with eased hip volume',pantsSeat,hips,mat.trousers,(x,y,z,a)=>[x,y,z,.85+.15*Math.sin(a*2)**2]);
 const torso=[
 [-.014,.132,.074,0,0],[.008,.142,.086,.003,0],[.043,.144,.085,.004,0],[.111,.145,.088,.005,0],
 [.192,.154,.094,.004,0],[.260,.166,.094,.002,0],[.343,.182,.092,-.005,0],[.389,.189,.084,-.010,0],
 [.429,.171,.077,-.009,0],[.457,.127,.068,-.007,0],[.471,.078,.055,-.008,0],[.480,.056,.046,-.006,0]
 ];
 const tail=(x,y,z,a,t)=>{
  const back=Math.max(0,-Math.cos(a)),front=Math.max(0,Math.cos(a));
  const wrinkle=.0049*Math.sin(y*77+x*24)*Math.exp(-Math.pow((y-.056)/.056,2))+.0032*Math.sin(a*7+.82)*Math.sin(t*12.7);
  // Folds travel diagonally from the shoulder blade toward the fitted hem,
  // rather than repeating horizontally around the whole torso.
  const ridge=(d,w)=>Math.exp(-((d/w)**2));
  const bias=(y-.09)*.51;
  const folds=.0074*ridge(x-.067+bias,.039)*ridge(y-.180,.147)
    -.0048*ridge(x-.016+bias,.029)*ridge(y-.202,.160)
    +.0057*ridge(x+.083-bias*.44,.031)*ridge(y-.089,.063);
  return [x+Math.sin(a)*wrinkle*.6,y,z+Math.cos(a)*wrinkle-back**2*folds,
   .94+.057*Math.cos(a*.5)+.018*Math.sin(31*y)+.025*front];
 };
 lathe('Shaped brushed-knit cardigan',torso,spine,mat.knit,tail,46,47);
 lathe('Dipped softly gathered cardigan hem',[[-.024,.125,.079,.003,0],[-.017,.141,.080,.003,0],[.007,.144,.082,.004,0],[.029,.143,.082,.004,0]],spine,mat.rib);
 for(let i=0;i<34;i++){
  const a=i/34*Math.PI*2,x=.141*Math.sin(a),z=.003+.081*Math.cos(a);
  cord('Double-knit hem rib',spine,[[x,-.017,z],[x*1.02,.002,z*1.02],[x*.994,.017,z*.997]],.00053,mat.stitch,3);
 }
 lathe('Shirt neck and yoke',[ [.376,.041,.052,-.002,0],[.428,.078,.070,-.004,0],[.465,.090,.059,-.006,0],[.495,.057,.047,-.004,0] ],spine,mat.shirt);
 // V-shaped front opening, bordered by a narrow folded knit welt.
 patch('Cream woven shirt front',spine,mat.shirt,[[-.077,.459,.061],[0,.265,.100],[.077,.459,.061],[-.077,.459,.061],[.077,.459,.061],[0,.480,.057]]);
 for(const sign of [-1,1]){
  const collar=[ [sign*.020,.475,.050],[sign*.086,.450,.067],[sign*.051,.403,.088],[sign*.020,.475,.050],[sign*.051,.403,.088],[sign*.013,.443,.075] ];
  patch('Pressed cream shirt collar',spine,mat.shirt,collar);
  cord('Cardigan V-neck welt',spine,[[sign*.079,.459,.064],[sign*.059,.404,.086],[sign*.035,.342,.093],[0,.267,.100]],.005,mat.rib);
  cord('Shoulder knit seam',spine,[[sign*.055,.466,-.040],[sign*.101,.451,-.059],[sign*.149,.425,-.049],[sign*.177,.395,-.029]],.0010,mat.stitch);
  cord('Welt pocket lip',spine,[[sign*.124,.132,.050],[sign*.099,.139,.071],[sign*.067,.139,.084]],.0038,mat.rib);
 }
 cord('Cardigan front placket',spine,[[0,.263,.101],[.001,.212,.101],[.002,.116,.098],[0,.003,.092]],.0068,mat.rib);
 for(const y of [.241,.190,.141,.091,.044]){
  const b=blob('Small matte cardigan button',spine,.002,y,.109,.0048,.0048,.0021,mat.buttons,10);b.castShadow=false;
 }
 cord('Subtle back yoke',spine,[[-.151,.370,-.061],[-.084,.381,-.092],[0,.377,-.104],[.084,.380,-.092],[.151,.370,-.061]],.0011,mat.stitch);
 const neck=j('neck',spine,0,.445,-.012);
 lathe('Neck under folded collar',[[-.018,.049,.043,0,0],[.009,.052,.044,0,0],[.051,.049,.040,0,0],[.091,.047,.039,0,0]],neck,mat.skin);
 const head=j('head',neck,0,.048,.005);
 const faceR=[
 [.004,.014,.025,.015,0],[.014,.040,.049,.015,0],[.034,.067,.063,.011,0],[.065,.082,.072,.003,0],
 [.106,.090,.078,-.002,0],[.137,.092,.080,-.002,0],[.173,.089,.079,-.010,0],
 [.198,.075,.070,-.016,0],[.216,.055,.060,-.021,0],[.226,.016,.016,-.024,0],[.230,.001,.001,-.026,0]
 ];
 const peak=(x,s)=>Math.exp(-((x/s)**2));
 lathe('Sculpted anime face and cranium',faceR,head,mat.skin,(x,y,z,a)=>{
  const f=Math.max(0,Math.cos(a));
  const nose=f**7*(.012*peak(y-.091,.019)*peak(x,.015)+.008*peak(y-.121,.036)*peak(x,.015));
  const cheek=.0048*f**1.4*peak(y-.091,.036)*peak(Math.abs(x)-.058,.032);
  return [x,y,z+nose+cheek,.91+.09*f+.025*peak(y-.116,.039)*peak(Math.abs(x)-.056,.026)];
 },57,43);
 for(const sign of [-1,1]){
  blob('Shaped outer ear',head,sign*.085,.103,-.006,.016,.027,.013,mat.skin);
  blob('Warm ear bowl',head,sign*.094,.103,.003,.006,.016,.006,mat.skinShade,14);
  const cx=.036*sign,cy=.119,cZ=.072;
  const verts=[ [cx,cy,cZ+.009] ], idx=[],N=30;
  for(let i=0;i<N;i++){
   const q=i/N*Math.PI*2,u=Math.cos(q),w=Math.sin(q),x=cx+.020*u,y=cy+.008*w*(.72+.28*Math.abs(w))+.003*u*sign,z=cZ+.007*(1-u*u)-.002*u*sign;
   verts.push([x,y,z]);idx.push(0,i+1,(i+1)%N+1);
  }
  const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts.flat(),3));geo.setIndex(idx);geo.computeVertexNormals();mesh('Narrow anime eye with inset corners',geo,mat.eyes,head);
  blob('Warm iris',head,cx-.0009*sign,cy+.0004,.081,.0077,.0080,.0028,mat.iris,18);
  blob('Pupil',head,cx-.0009*sign,cy+.0004,.083,.0034,.0043,.0012,mat.ink,14);
  blob('Eye glint',head,cx-.0031,cy+.004,.085,.0018,.0016,.0006,mat.gleam,10);
  const upper=[];for(let i=0;i<=12;i++){const t=i/12,u=t*2-1,w=Math.sin(t*Math.PI);upper.push([cx+.020*u,cy+.008*w*(.72+.28*w)+.003*u*sign,cZ+.007*(1-u*u)-.002*u*sign+.0009]);}
  cord('Ink-like upper eye definition',head,upper,.00135,mat.ink,18);
  cord('Natural tapered brow',head,[[cx-sign*.018,.139,.079],[cx,.145,.080],[cx+sign*.019,.144,.072]],.0017,mat.ink,14);
 }
 cord('Neutral mouth crease',head,[[-.014,.058,.080],[0,.0565,.086],[.014,.058,.080]],.00095,mat.mouth,16);
 // Overlapping scalp fields. Higher front hairline leaves the fully modeled
 // face free, low tapered back covers the upper nape convincingly at rear.
 const hp=[],hc=[],hi=[],A=60,B=30;
 for(let i=0;i<=B;i++)for(let k=0;k<=A;k++){
  const a=k/A*Math.PI*2,f=Math.max(0,Math.cos(a)),r=Math.max(0,-Math.cos(a)),w=i/B,
   angle=w*(1.77-.33*f+.25*r+.037*Math.sin(a*5+.6)),
   narrow=Math.sin(angle),rib=.0026*Math.sin(a*11+w*2)+.0015*Math.cos(a*17-w*6),
   x=(.105+rib)*narrow*Math.sin(a)+.003*w*w,
   y=.119+(.131+rib)*Math.cos(angle)+.002*r*w*w,
   z=-.015+(.106+rib)*narrow*Math.cos(a)-.011*r*w*w,
   tone=.83+.14*Math.sin(a*3+w*1.5)**2+.07*Math.max(0,Math.cos(a+.8));
  hp.push(x,y,z);hc.push(tone,tone,tone);
  if(i<B&&k<A){const q=i*(A+1)+k;hi.push(q,q+A+1,q+1,q+1,q+A+1,q+A+2);}
 }
 const hg=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(hp,3)).setAttribute('color',new T.Float32BufferAttribute(hc,3));hg.setIndex(hi);hg.computeVertexNormals();
 mesh('Swept layered dark anime hair cap',hg,mat.hair,head);
 function lock(name,points,width,thickness,alternate=false){
  const p=[],n=[],ix=[],q=new T.CatmullRomCurve3(points.map(a=>v(...a))),N=18,R=8;
  const frames=q.computeFrenetFrames(N),offset=alternate?1:0;
  for(let i=0;i<=N;i++){
   const t=i/N,c=q.getPointAt(t),w=Math.max(.02,(.30+.70*Math.sin(Math.PI*t**.58)**.65)*(1-.98*t**2.25));
   for(let k=0;k<=R;k++){
    const a=k/R*Math.PI*2,h=c.clone().addScaledVector(frames.normals[i],width*w*Math.cos(a)).addScaledVector(frames.binormals[i],thickness*w*Math.sin(a));
    p.push(...h.toArray());let m=.83+.17*Math.max(0,Math.sin(a))+offset*.10;n.push(m,m,m);
    if(i<N&&k<R){const s=i*(R+1)+k;ix.push(s,s+1,s+R+1,s+1,s+R+2,s+R+1);}
   }
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(n,3));g.setIndex(ix);g.computeVertexNormals();
  mesh(name,g,alternate?mat.hairRidge:mat.hair,head);
 }
 for(let i=0;i<8;i++){
  const t=i/7,x=-.085+.165*t;
  lock('Layered swept fringe lock '+i,[[x-.026,.224,-.011],[x-.009,.213,.054],[x+.010,.180,.084],[x+.023,.137+.019*Math.abs(t-.53)*2,.083-.025*Math.abs(t-.5)]],.019+.004*Math.sin(i*1.7),.010,i===2||i===5);
 }
 for(let i=0;i<9;i++){
  const x=-.088+i*.021,e=Math.abs(x)/.090;
  lock('Sculpted layered nape lock '+i,[
   [x*.47-.032,.235-.024*e,-.068+.016*e],
   [x*.84-.003,.186-.014*e,-.114+.028*e],
   [x+.008,.125-.006*e,-.133+.034*e],
   [x+.005,.062+.033*e+.011*Math.sin(i*1.8),-.105+.036*e]
  ],.015+.003*Math.sin(i*1.4),.0095,i===2||i===6);
 }
 for(const sign of [-1,1]){
  lock('Tapered temple side lock',[[sign*.071,.198,.015],[sign*.095,.160,.025],[sign*.094,.110,.021],[sign*.088,.084,.015]],.013,.011);
  lock('Temple swept highlight',[[sign*.063,.209,-.005],[sign*.089,.185,.028],[sign*.087,.153,.033],[sign*.087,.124,.026]],.010,.004,true);
 }
 const shoes=[];
 for(const [side,sign] of [['left',1],['right',-1]]){
  const arm=j(side+'Arm',spine,sign*.163,.373,-.006);
  // Neutral rests hang vertically. The geometric slope eases the joint into the sleeve cap.
  const sleeve=(x,y,z,a)=>[x+sign*.008*Math.exp(-Math.pow((y+.103)/.17,2)),y,z+.003*Math.cos(a*3+y*57),.91+.08*Math.cos(a*2)**2+.03*Math.sin(y*71)];
  lathe('Knit upper sleeve '+side,[[-.268,.048,.047,.002,sign*.008],[-.224,.049,.051,0,sign*.010],[-.147,.052,.055,-.001,sign*.009],[-.079,.057,.064,-.005,sign*.006],[-.008,.061,.069,-.005,0],[.034,.049,.050,-.003,-sign*.014],[.059,.014,.020,0,-sign*.015]],arm,mat.knit,sleeve);
  const fore=j(side+'Forearm',arm,sign*.013,-.257,.005);
  blob('Knit elbow bend gusset '+side,fore,0,-.001,.002,.045,.050,.045,mat.knit,16);
  lathe('Narrow forearm sleeve '+side,[[-.226,.032,.031,.009,0],[-.189,.039,.035,.008,0],[-.113,.044,.044,.003,0],[-.063,.047,.047,0,0],[.010,.048,.046,0,0],[.035,.026,.027,0,0]],fore,mat.knit,(x,y,z,a)=>[x,y,z+.004*Math.sin(a*3-y*31),.93+.06*Math.cos(a*2)]);
  lathe('Turned rib-knit cuff '+side,[[-.235,.031,.031,.009,0],[-.228,.035,.034,.009,0],[-.201,.036,.034,.008,0],[-.193,.036,.034,.008,0]],fore,mat.rib);
  const hand=j(side+'Hand',fore,0,-.228,.012);
  blob('Articulated slim palm '+side,hand,0,-.030,.001,.024,.040,.015,mat.skin);
  for(let i=0;i<4;i++)blob('Relaxed finger '+i,hand,sign*(-.014+i*.010),-.065-.003*i,.005,.0052,.023+.002*Math.sin(i),.0063,mat.skin,10);
  const thumb=blob('Separated thumb '+side,hand,-sign*.024,-.041,.012,.007,.019,.008,mat.skin,12);thumb.rotation.z=-sign*.44;
  const thigh=j(side+'Thigh',hips,sign*.087,-.027,-.006);
  lathe('Pressed trouser thigh '+side,[[-.407,.051,.051,.001,0],[-.350,.058,.056,.008,0],[-.242,.064,.066,.007,0],[-.121,.071,.075,.001,0],[-.015,.078,.083,-.007,-sign*.006],[.046,.067,.072,-.011,-sign*.010]],thigh,mat.trousers,(x,y,z,a)=>[x,y,z+.0036*Math.cos(a*2)*Math.sin(y*51+a),.90+.10*Math.cos(a)**2]);
  const shin=j(side+'Shin',thigh,0,-.401,.006);
  blob('Trouser cloth knee bridge '+side,shin,0,.003,.002,.050,.067,.050,mat.trousers,18);
  lathe('Tapered school trousers '+side,[[-.393,.044,.041,.005,0],[-.378,.045,.046,.001,0],[-.272,.047,.049,0,0],[-.183,.048,.052,0,0],[-.092,.053,.057,-.006,0],[-.014,.055,.055,-.006,0],[.028,.047,.048,-.006,0]],shin,mat.trousers,(x,y,z,a)=>[x,y,z+(.006*Math.sin(3*a+y*83))*Math.exp(-Math.pow((y+.346)/.071,2)),.9+.1*Math.cos(a)**2]);
  cord('Faint side trouser seam '+side,shin,[[sign*.043,-.390,.004],[sign*.046,-.267,-.001],[sign*.048,-.154,-.005],[sign*.054,-.025,-.006]],.00105,mat.pantsSeam);
  const foot=j(side+'Foot',shin,0,-.390,.013);
  blob('Soft cuff-visible indoor sock '+side,foot,0,-.040,.049,.048,.043,.111,mat.sock);
  blob('Ankle sock body '+side,foot,0,-.014,.008,.043,.048,.042,mat.sock);
  const shoe=new T.Group();shoe.visible=false;foot.add(shoe);shoes.push(shoe);
  blob('Outdoor loafer leather upper '+side,shoe,0,-.040,.052,.052,.048,.123,mat.shoe);
  blob('Outdoor curved rubber sole '+side,shoe,0,-.078,.051,.053,.010,.122,mat.sole);
  cord('Loafer stitched vamp '+side,shoe,[[-.034,-.027,.067],[-.031,-.019,.093],[0,-.016,.116],[.031,-.019,.093],[.034,-.027,.067]],.0014,mat.pantsSeam);
 }
 // Keep the animation hierarchy intact but group small details by material.
 // The source retains their individual dimensions and names above.
 function batch(parent,re,name){
  const groups=new Map();
  for(const a of parent.children.filter(n=>n.isMesh&&re.test(n.name))){
   const g=a.geometry,key=a.material.id+'|'+Object.keys(g.attributes).sort().join(',')+'|'+Boolean(g.index);
   if(!groups.has(key))groups.set(key,[]);
   groups.get(key).push(a);
  }
  for(const list of groups.values()){
   if(list.length<2)continue;
   const strips=list.map(o=>{o.updateMatrix();return o.geometry.clone().applyMatrix4(o.matrix);});
   const merged=mergeGeometries(strips,false);strips.forEach(g=>g.dispose());
   if(!merged)continue;
   mesh(name,merged,list[0].material,parent);
   for(const o of list){parent.remove(o);o.geometry.dispose();}
  }
 }
 batch(spine,/^(Double-knit hem rib|Small matte cardigan button)/,'Repeated cardigan microdetails');
 batch(head,/^Layered swept fringe lock|^Sculpted layered nape lock|^Temple swept highlight/,'Sculpted swept hair locks');
 for(const side of ['left','right'])batch(joints[side+'Hand'],/^Relaxed finger /,'Relaxed finger group');
 root.userData={kind:'rigged procedural humanoid',age:16,axis:'+Z forward; +X anatomical left; Y up'};
 return {root,joints,setOutside(on){for(const o of shoes)o.visible=!!on;}};
}
