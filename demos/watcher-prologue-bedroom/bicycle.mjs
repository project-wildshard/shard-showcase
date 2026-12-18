/** Original 3D mamachari. Local +Y up, +Z travel, X axle. All dimensions are m. */
export function buildBicycle(T){
 const root=new T.Group();root.name='Aoba | step-through school commuter';
 const V=a=>new T.Vector3(...a), tau=2*Math.PI;
 const mk=(name,c,roughness,metalness=0,more={})=>new T.MeshStandardMaterial({name,color:c,roughness,metalness,...more});
 const paint=mk('Sage-green enamel',0x73998c,.35,.23);
 const sageShadow=mk('Enamel seam',0x456e64,.51,.19);
 const steel=mk('Brushed hardware',0xadbcc3,.32,.67);
 const zinc=mk('Dark zinc hardware',0x3c4e54,.47,.46);
 const grip=mk('Textured charcoal rubber',0x232c30,.79,.01);
 const tire=mk('Low gloss tire',0x222b2f,.9,.01);
 const sidewall=mk('Muted gum sidewall',0x847469,.83,.02);
 const leather=mk('Deep ink leather',0x282d32,.68,.01);
 const ivory=mk('Warm spoke highlight',0xcbd5d4,.51,.51);
 const wicker=mk('Rattan stay',0x9c7143,.81);
 const wickerLit=mk('Warm rattan reed',0xb18552,.78);
 const wickerDark=mk('Dark rattan warp',0x765439,.85);
 const red=mk('Ruby safety reflector',0xac2937,.39,.22,{emissive:0x561112,emissiveIntensity:.13});
 const yellow=mk('Amber safety reflector',0xd99742,.38,.15,{emissive:0x6a3511,emissiveIntensity:.11});
 const lamp=mk('Headlight glass',0xf6e4b2,.21,.18,{emissive:0xa89459,emissiveIntensity:.22});
 const white=mk('Ivory head badge',0xeee0be,.61,.11);
 const sphere=new T.SphereGeometry(1,18,10);
 function mesh(g,m,parent=root){const o=new T.Mesh(g,m);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function ball(p,s,m,parent=root){const o=mesh(sphere,m,parent);o.position.set(...p);o.scale.set(...s);return o;}
 function box(p,s,m,parent=root){const o=mesh(new T.BoxGeometry(...s),m,parent);o.position.set(...p);return o;}
 function rod(a,b,r,m,parent=root,segments=10,r2=r){
  a=V(a);b=V(b);const d=b.clone().sub(a);
  const o=mesh(new T.CylinderGeometry(r2,r,d.length(),segments),m,parent);
  o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;
 }
 function curve(pts,r,m,parent=root,steps=36){
  return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(V)),steps,r,7,false),m,parent);
 }
 const R=.330, TY=.026, axle=R+TY, F=.555, B=-.555;
 const axes={rear:[0,axle,B],front:[0,axle,F],bottom:[0,.354,-.126],saddle:[0,.937,-.257],grips:[[-.303,1.048,.391],[.303,1.048,.391]]};
 const frontSteer=new T.Group();frontSteer.name='Front steering assembly';frontSteer.position.set(0,axle,F);root.add(frontSteer);
 function wheel(z,parent=root,fixed=false){
  const w=new T.Group();w.name=z===F?'Front wheel | X pivot':'Rear wheel | X pivot';if(!fixed)w.position.set(0,axle,z);parent.add(w);
  const ring=(r,t,m,x=0)=>{const q=mesh(new T.TorusGeometry(r,t,12,64),m,w);q.rotation.y=Math.PI/2;q.position.x=x;return q;};
  ring(R,TY,tire);ring(R-.015,.009,sidewall,-.017);ring(R-.015,.009,sidewall,.017);
  ring(R-.033,.010,steel);ring(R-.044,.004,zinc);
  rod([-.063,0,0],[.063,0,0],.025,zinc,w,14);
  rod([-.082,0,0],[.082,0,0],.010,steel,w);
  const spokeGeo=new T.CylinderGeometry(.00145,.0018,1,5), spokes=new T.InstancedMesh(spokeGeo,ivory,32);
  const transform=new T.Object3D(),dir=new T.Vector3(),q=new T.Quaternion(),up=new T.Vector3(0,1,0);
  for(let i=0;i<32;i++){
   const hand=i%2?-1:1,a=i/32*tau,b=a+hand*.31;
   const hub=new T.Vector3(hand*.034,.022*Math.cos(b),.022*Math.sin(b));
   const rim=new T.Vector3(hand*.002,(R-.041)*Math.cos(a),(R-.041)*Math.sin(a));
   dir.copy(rim).sub(hub);q.setFromUnitVectors(up,dir.clone().normalize());
   transform.position.copy(hub).addScaledVector(dir,.5);transform.quaternion.copy(q);transform.scale.set(1,dir.length(),1);transform.updateMatrix();spokes.setMatrixAt(i,transform.matrix);
  }
  spokes.name='Crossed radial steel spokes';spokes.castShadow=true;w.add(spokes);
  for(let i=0;i<2;i++){
   const a=(i+.9)*Math.PI,rv=.246;
   const refl=box([0,rv*Math.cos(a),rv*Math.sin(a)],[.015,.027,.064],yellow,w);refl.rotation.x=a+Math.PI/2;
  }
  rod([0,R-.035,0],[0,R-.061,0],.0038,zinc,w,6);
  return w;
 }
 const wheels=[wheel(B),wheel(F,frontSteer,true)];
 // The dipped double tube makes the frame recognizably a city step-through.
 curve([[0,.886,.371],[0,.698,.265],[0,.473,.11],[0,.393,-.11],[0,.489,-.213],[0,.652,-.253]],.024,paint,root,39);
 curve([[0,.786,.410],[0,.643,.296],[0,.468,.105],[0,.352,-.126]],.026,paint,root,31);
 rod([0,.354,-.126],[0,.876,-.254],.021,paint);
 rod([0,.811,-.246],[0,.944,-.257],.0155,steel);
 rod([0,.772,.432],[0,.925,.373],.032,paint);
 for(const side of [-1,1]){
  rod([side*.064,axle,B],[side*.028,.360,-.111],.015,paint);
  curve([[side*.064,axle,B],[side*.055,.614,-.404],[side*.027,.741,-.251]],.012,paint,root,19);
  rod([side*.062,axle+.02,B],[side*.061,.727,-.635],.0061,zinc);
  rod([side*.052,axle+.038,B],[side*.052,.669,-.462],.0048,steel);
 }
 for(const side of [-1,1]){
  curve([[side*.065,0,0],[side*.048,.209,-.022],[side*.032,.426,-.075],[side*.026,.497,-.106]],.0155,paint,frontSteer,25);
  rod([side*.059,.018,-.013],[side*.05,.32,-.056],.0045,steel,frontSteer,8);
 }
 box([0,.495,-.102],[.096,.033,.059],paint,frontSteer);
 // Thin contoured steel mudguards, not chunky toroids.
 function fender(z,parent,r1,r2,a0,a1){
  const pos=[],ind=[],n=43,m=8;
  for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){
   const a=a0+(a1-a0)*j/n,x=(i/m*2-1)*.031,w=x/.031,r=r1+(r2-r1)*(1-w*w);
   pos.push(x,r*Math.sin(a),z+r*Math.cos(a));
   if(i<m&&j<n){const k=j*(m+1)+i;ind.push(k,k+1,k+m+1,k+1,k+m+2,k+m+1);}
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ind);g.computeVertexNormals();
  const mat=paint.clone();mat.side=T.DoubleSide;
  const f=mesh(g,mat,parent);f.name='Crowned enamel mudguard';
 }
 const rearGuard=new T.Group();rearGuard.position.set(0,axle,B);root.add(rearGuard);
 fender(0,rearGuard,.355,.365,.07,2.95);
 fender(0,frontSteer,.355,.365,.40,2.70);
 box([0,.13,-.339],[.053,.096,.026],grip,rearGuard).rotation.x=-.36;
 // Stamped covered chaincase, crank, pivoting platform pedals.
 const chain=ball([.055,.346,-.336],[.023,.063,.257],sageShadow);chain.rotation.x=.025;chain.name='Pressed full-length chain cover';
 ball([.067,.350,-.121],[.021,.082,.083],paint);
 rod([-.098,.354,-.126],[.098,.354,-.126],.013,steel);
 const pedals=new T.Group();pedals.name='Crank | X rotation';pedals.position.set(...axes.bottom);root.add(pedals);
 for(const hand of [-1,1]){
  rod([hand*.091,0,0],[hand*.102,-.119*hand,.051*hand],.008,steel,pedals,7);
  const pl=box([hand*.135,-.119*hand,.051*hand],[.066,.016,.057],grip,pedals);
  for(const v of [-1,1])box([hand*.135,-.12*hand,.051*hand+v*.024],[.052,.009,.007],yellow,pedals);
  pl.name='Pedal platform';
 }
 // Leather saddle with a narrower nose and stitched lower seam.
 ball([0,.923,-.299],[.096,.027,.104],leather);
 ball([0,.922,-.223],[.056,.025,.109],leather);
 ball([0,.914,-.274],[.089,.017,.152],grip);
 for(const side of [-1,1])curve([[side*.079,.918,-.360],[side*.091,.927,-.306],[side*.067,.931,-.241],[side*.045,.929,-.187],[side*.017,.924,-.128]],.0018,zinc,root,20);
 // A front assembly carries the controls and basket with the steering.
 const handlebar=new T.Group();handlebar.name='Handlebar, brake levers and basket';frontSteer.add(handlebar);
 rod([0,.454,-.142],[0,.698,-.188],.014,steel,handlebar);
 const local=p=>[p[0],p[1]-axle,p[2]-F];
 curve([[-.307,1.049,.390],[-.211,1.053,.409],[-.117,1.073,.358],[0,1.054,.353],[.117,1.073,.358],[.211,1.053,.409],[.307,1.049,.390]].map(local),.0107,steel,handlebar,30);
 for(const hand of [-1,1]){
  rod(local([hand*.222,1.052,.409]),local([hand*.307,1.049,.390]),.018,grip,handlebar,13);
  ball(local([hand*.307,1.049,.390]),[.012,.019,.019],grip,handlebar);
  curve([[hand*.215,1.057,.417],[hand*.253,1.053,.448],[hand*.309,1.051,.439]].map(local),.0045,steel,handlebar,12);
 }
 ball(local([-.18,1.076,.396]),[.021,.012,.020],steel,handlebar);
 curve([[.218,1.065,.432],[.150,.926,.458],[.022,.816,.405],[.027,.663,.471]].map(local),.0028,grip,handlebar,21);
 curve([[-.212,1.065,.439],[-.144,.908,.421],[-.02,.818,.386],[-.042,.695,.271],[-.049,.581,.027],[-.04,.552,-.31]],.0026,grip,root,29);
 // Handwoven front crate: rounded square, positive taper, interleaved stakes.
 const bcy=.809,bcz=.746, mind=.154;
 const cart=(deg,h,swell=0)=>{
  const ux=Math.cos(deg),uz=Math.sin(deg),pow=q=>Math.sign(q)*Math.pow(Math.abs(q),.52),top=(h-.717)/.196;
  return local([pow(ux)*(.139+top*.018+swell),h,bcz+pow(uz)*(.115+top*.022+swell)]);
 };
 for(let i=0;i<12;i++){
  const h=.718+i*.0175,pts=Array.from({length:49},(_,j)=>cart(j/48*tau,h,.0026*Math.sin(j*Math.PI*.67+i*Math.PI)));
  curve(pts,i===0||i===11?.0050:.00345,i%3===1?wickerLit:wicker,handlebar,48);
 }
 for(let i=0;i<27;i++){
  const a=i/27*tau;
  const pts=Array.from({length:13},(_,j)=>cart(a,.72+.016*j,.0025*Math.sin(j*Math.PI+i*Math.PI)));
  curve(pts,.0026,wickerDark,handlebar,15);
 }
 const basketFloor=box(local([0,.719,bcz]),[.256,.010,.213],wickerDark,handlebar);basketFloor.name='Stiff woven basket floor';
 for(const hand of [-1,1]){
  curve([[hand*.073,.728,.590],[hand*.080,.726,.741],[hand*.080,.726,.831]].map(local),.005,steel,handlebar,12);
 }
 const headlamp=ball(local([0,.716,.881]),[.036,.032,.019],zinc,handlebar);
 ball(local([0,.717,.894]),[.029,.024,.010],lamp,handlebar);headlamp.name='Front LED lamp and mount';
 ball([0,.842,.439],[.015,.024,.005],white).rotation.x=-.28;
 // Carry rack, rear reflector and a raised/parked prop state for the stand.
 for(const hand of [-1,1])curve([[hand*.086,.749,-.393],[hand*.091,.751,-.674],[hand*.081,.743,-.771]],.006,steel,root,20);
 for(let i=0;i<7;i++)rod([-.085,.743,-.407-i*.054],[.085,.743,-.407-i*.054],.0047,zinc,root,7);
 box([0,.713,-.762],[.052,.028,.022],zinc);
 box([0,.714,-.775],[.038,.021,.006],red);
 const kickstand=new T.Group();kickstand.name='Pivoting side stand';kickstand.position.set(-.052,.323,-.318);root.add(kickstand);
 rod([0,0,0],[-.146,-.313,-.116],.0068,zinc,kickstand);
 ball([-.144,-.311,-.116],[.018,.01,.019],grip,kickstand);
 function setParked(yes){kickstand.rotation.x=yes?0:-1.52;}
 function setSteering(yaw){frontSteer.rotation.y=yaw;}
 setParked(true);
 root.userData={forward:'+Z',rollingRadius:axle,interaction:'Ride the bicycle',mountOffset:axes.saddle};
 return {root,wheels,handlebar,pedals,kickstand,setParked,setSteering,frontSteer,
  fit:{seat:axes.saddle,grips:axes.grips,crank:axes.bottom,radius:axle,wheelbase:2*F}};
}
