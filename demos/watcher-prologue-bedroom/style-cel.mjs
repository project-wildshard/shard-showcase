// Reference 04: crisp serialized-anime staging. The hillside is built from
// terrace blocks, pitched roofs, tile ribs, window insets and faceted crowns.
export function buildStyle(T,ctx){
 const room=ctx.room, ext=ctx.exterior??new T.Group();
 const surfaces=new Map(), cube=new T.BoxGeometry(1,1,1), cone=new T.IcosahedronGeometry(1,1);
 const crownGeo=new T.IcosahedronGeometry(1,0), cloudGeo=new T.SphereGeometry(1,16,11);
 let r=24117;
 const rnd=()=>((r=(Math.imul(1664525,r)+1013904223)>>>0)/4294967296);
 const mat=(c)=>{if(!surfaces.has(c))surfaces.set(c,new T.MeshStandardMaterial({color:c,roughness:.88,flatShading:true}));return surfaces.get(c);};
 const batches=new Map(), dummy=new T.Object3D(), tint=new T.Color();
 function inst(g,x,y,z,w,h,d,c,ry=0,rx=0,rz=0){
  if(!batches.has(g))batches.set(g,[]);
  dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();
  batches.get(g).push([dummy.matrix.clone(),c]);
 }
 const b=(x,y,z,w,h,d,c,ry=0)=>inst(cube,x,y,z,w,h,d,c,ry);
 function segment(x,y,z,X,Y,Z,w,c){
  const a=new T.Vector3(x,y,z),f=new T.Vector3(X,Y,Z),dir=f.clone().sub(a);
  if(!batches.has(cube))batches.set(cube,[]);
  dummy.position.copy(a.addScaledVector(dir,.5));dummy.scale.set(w,dir.length(),w);
  dummy.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());dummy.updateMatrix();
  batches.get(cube).push([dummy.matrix.clone(),c]);
 }
 function house(x,y,z,w,h,d,wall,roof,kind=0){
  const f=z+d*.5, aw=w*.5+.29, ad=d*.5+.28;
  b(x,y+.12,z,w+.13,.27,d+.13,0x818589);
  b(x,y+h*.50+.22,z,w,h-.15,d,wall);
  b(x,y+h*.48+.02,z,w+.019,.086,d+.019,kind%2===0?0xc7a185:0xdbbf96);
  b(x,y+h-.04,z,w+.14,.16,d+.095,0x575060);
  b(x,y+h*.53,z,w+.06,.055,d+.08,0x9b876f);
  const side=kind%2===0?-1:1;
  for(let floor=0;floor<2;floor++)for(let j=0;j<2;j++){
   const wx=x+(j-.5)*w*.48, wy=y+h*(floor?.76:.33);
   b(wx,wy,f+.022,w*.35,.89,.058,0x44394f);
   b(wx,wy,f+.054,w*.32,.80,.05,j?0x365c6f:0x486f89);
   b(wx,wy+.032,f+.084,.029,.81,.021,0xc7c4b1);
   b(wx,wy-.41,f+.087,w*.37,.054,.145,0xd4caba);
   if((j+floor+kind)%2===0){
    b(wx+side*w*.145,wy,f+.103,w*.117,.91,.05,0x3d5061);
    for(let k=0;k<6;k++)b(wx+side*w*.145,wy-.34+k*.134,f+.134,w*.106,.018,.012,0x526981);
   }
  }
  b(x+side*w*.45,y+1.78,f+.135,.38,.267,.267,0xe1d1b1);
  for(let i=0;i<4;i++)b(x+side*w*.45,y+1.692+i*.05,f+.276,.28,.020,.01,0x44506a);
  if(kind!==1){
   b(x,y+h*.57,f+.22,w*.89,.12,.54,0xbaa893);
   for(let i=0;i<14;i++)b(x-w*.425+w*.066*i,y+h*.57+.29,f+.487,.031,.56,.032,0x484d5c);
   b(x,y+h*.57+.575,f+.486,w*.90,.044,.055,0x485663);
  }
  for(let j=0;j<2;j++){
   const zz=z+(j-.5)*d*.53, sx=x+w*.5+.025*side;
   b(sx,y+h*.75,zz,.059,.85,d*.26,0x474650);
   b(sx+.026,y+h*.75,zz,.025,.73,d*.224,0x4e7388);
  }
  const lift=.25+w*.128,slope=Math.atan2(lift,ad), len=Math.hypot(lift,ad);
  for(const sideZ of [-1,1]){
   inst(cube,x,y+h+lift*.5,z+sideZ*ad*.5,aw*2,.12,len,0x26364e,0,sideZ*slope);
   b(x,y+h-.055,z+sideZ*ad,aw*2,.10,.081,0x353a58);
   const n=Math.ceil(aw*2/.19), bands=Math.ceil(len/.27);
   for(let k=0;k<bands;k++)for(let j=0;j<n;j++){
    const t=(k+.44)/bands;
    const rgb=kind%2?[roof,0x244b7c,0x42668b,0x1e375d][Math.floor(rnd()*4)]:[roof,0x474d6c,0x616080,0x343b5a][Math.floor(rnd()*4)];
    inst(cube,x-aw+(j+.50)*aw*2/n,y+h+t*lift+.068,z+sideZ*ad*(1-t),aw*2/n*.76,.055,len/bands*.99,rgb,0,sideZ*slope);
   }
  }
  const p=[x-aw,y+h,z-ad,x-aw,y+h,z+ad,x-aw,y+h+lift,z,x+aw,y+h,z-ad,x+aw,y+h,z+ad,x+aw,y+h+lift,z];
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)); g.setIndex([0,1,2,4,3,5]);g.computeVertexNormals();
  const gable=new T.Mesh(g,mat(wall)); gable.material.side=T.DoubleSide; ext.add(gable);
  b(x,y+h+lift+.09,z,aw*2+.11,.12,.115,0x3d517a);
  b(x+w*.21,y+h+lift+.19,z-.68,.3,.51,.37,0xa78874);
 }
 function terrace(x,y,z,w,d,h){
  b(x,y-h*.5,z,w,h,d,0x919990);
  b(x,y+.055,z,w+.07,.15,d,0x71883d);
  const rows=Math.ceil(h/.28),cols=Math.ceil(w/.48);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const t=j%2*.2;
   b(x-w*.5+(i+.5+t)*w/cols,y-h+(j+.5)*h/rows,z+d*.5+.012,w/cols-.02,h/rows-.017,.07,[0x8d988a,0x9ca492,0x88948c,0xa6ac9a][Math.floor(rnd()*4)]);
  }
 }
 function tree(x,y,z,h,s=1){
  const crown=y+h*.74;
  segment(x,y,z,x+.11*s,y+h*.84,z,.13*s,0x685641);
  for(let j=0;j<5;j++){
   const a=j*Math.PI*.4, rad=.62*s;
   segment(x,y+h*.41,z,x+Math.cos(a)*rad,crown,z+Math.sin(a)*rad,.058*s,0x665641);
  }
  const greens=[0x2a6837,0x3a803c,0x579745,0x80b644,0xaac54b];
  for(let j=0;j<24;j++){
   const a=rnd()*6.283,k=(.23+rnd()*.71)*s,e=.32+rnd()*.43;
   inst(cone,x+Math.sin(a)*k,crown+(rnd()-.38)*s*.97,z+Math.cos(a)*k,e*s,.32*s+.26*rnd()*s,e*s,greens[Math.floor(rnd()*greens.length)],rnd()*6,0,rnd()*.2);
  }
 }
 b(0,-3.05,-18,66,.43,47,0x72964a);
 b(1,-2.82,-7.4,29,.07,3,0x797f8c);
 for(let i=0;i<17;i++)b(-12+i*1.55,-2.776,-7.5,.48,.010,.045,0xcec9b5);
 for(const z of [-8.94,-5.84])b(0,-2.76,z,28,.13,.22,0xb1aaa1);
 terrace(5.1,-1.25,-16.3,16.0,5.0,1.6);
 terrace(7.2,.88,-22.1,15.1,5.5,2.15);
 terrace(11.3,2.23,-28.6,17.4,7.1,1.82);
 house(-3.85,-2.73,-10.65,4.55,3.69,3.68,0xe1b185,0x31486c,0);
 house(4.4,-2.67,-11.6,3.9,3.1,3.6,0xe4cfa6,0x344572,1);
 house(3.4,-1.12,-16.8,4.0,3.32,3.85,0xd2ac79,0x4b6184,3);
 house(6.8,.67,-22.15,3.95,3.4,3.64,0xf5d4a0,0x3d587c,0);
 house(12.23,2.32,-28.1,4.6,3.55,4.2,0xe1b78c,0x4b5f80,2);
 house(-8.3,-2.64,-17.2,3.8,3.45,3.9,0xc8b6a2,0x445878,0);
 function soilAt(x,z){
  if(x>=2.60&&x<=20&&z>=-32.15&&z<=-25.05)return 2.26;
  if(x>=-.35&&x<=14.75&&z>=-24.85&&z<=-19.35)return .91;
  if(x>=-2.9&&x<=13.1&&z>=-18.8&&z<=-13.8)return -1.22;
  return z<=-30?Math.max(-2.8,hillY(x,z)):-2.8;
 }
 for(let i=0;i<16;i++){
  const x=-15+rnd()*30,z=-11-rnd()*9;
  tree(x,soilAt(x,z),z,1.5+rnd()*1.63,.46+rnd()*.55);
 }
 for(let i=0;i<24;i++){
  const x=-5+rnd()*28,z=-20-rnd()*13;
  tree(x,soilAt(x,z),z,1.86+rnd()*1.26,.64+rnd()*.73);
 }
 for(let i=0;i<8;i++)tree(-4.9+i*1.33,-2.75,-5.3-rnd()*1.04,2.36+rnd()*1.31,.49+rnd()*.63);
 // One real sunlit sapling at the window edge, painted in a separate
 // saturated yellower plane. The individual leaf silhouettes are geometric.
 tree(2.78,-2.77,-6.55,4.10,.66);
 segment(2.77,-.12,-6.54,2.14,1.21,-6.27,.038,0x675c39);
 const leaf=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([
  0,0,0,-.13,.17,.028,-.16,.30,0,0,.49,-.04,.16,.30,0,.14,.18,.028,0,.22,.044
 ],3)).setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);
 leaf.computeVertexNormals();
 for(let i=0;i<91;i++){
  const xx=1.8+rnd()*1.56,yy=.03+rnd()*1.56,zz=-6+rnd()*.88;
  if(((xx-2.53)/.80)**2+((yy-.85)/.83)**2>1.07)continue;
  const s=.29+rnd()*.36;
  inst(leaf,xx,yy,zz,s,s*(.84+.26*rnd()),s,[0x608735,0x8eae33,0xb8c246,0xa9c936,0x53853a][i%5],(rnd()-.5)*1.9,.07+rnd()*.43,(rnd()-.5)*2.57);
 }

 // A continuous, organically cut hillside under a separate real broadleaf
 // forest. The silhouette is lower on the left to retain a blue window.
 const hillL=-33,hillR=34,hillNear=-30,hillFar=-68;
 function hillY(x,z){
  const d=-z-30, crest=15+2.7*Math.sin(.17*x)+2.6*Math.sin(.084*x+.72);
  const ridge=Math.exp(-(((d-crest)/13.5)**2));
  const sweep=5.86+.78*Math.sin(x*.27+.77)+.5*Math.cos(x*.14-1.14)+1.20/(1+Math.exp(-x*.32));
  return -2.90+sweep*ridge+.36*Math.sin(x*.31+d*.24)*Math.sin(x*.17-d*.22)*ridge;
 }
 const ground=[],cols=[],idx=[],nx=79,nz=38;
 const moss=new T.Color(),lo=new T.Color(0x397634),hi=new T.Color(0x5c9637);
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
  const x=hillL+(hillR-hillL)*i/nx,z=hillNear+(hillFar-hillNear)*j/nz,y=hillY(x,z);
  ground.push(x,y,z);
  moss.copy(lo).lerp(hi,.5+.36*Math.sin(x*.71+z*.21)*Math.cos(z*.89));cols.push(...moss.toArray());
  if(i<nx&&j<nz){const t=j*(nx+1)+i;idx.push(t,t+1,t+nx+1,t+1,t+nx+2,t+nx+1);}
 }
 const ridgeMesh=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(ground,3)).setAttribute('color',new T.Float32BufferAttribute(cols,3));
 ridgeMesh.setIndex(idx);ridgeMesh.computeVertexNormals();
 const hillside=new T.Mesh(ridgeMesh,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1,emissive:0x273e18,emissiveIntensity:.25}));
 hillside.name='Continuously modeled forested hillside • right valley rises';ext.add(hillside);
 const pine=[0x2d6c33,0x47893a,0x508f32,0x6aa53b,0x83b747,0x367b37,0x6ca43c];
 for(let dz=0;dz<18;dz++)for(let i=0;i<62;i++){
  const x=-30+i*.99+(rnd()-.5)*.80,z=-31-dz*1.45+(rnd()-.5)*1.40;
  const y=hillY(x,z),rr=.53+rnd()*.57,h=.54+rnd()*.59,rich=Math.floor(rnd()*pine.length);
  for(let j=0;j<3;j++){
   const a=j*2.094+rnd()*.26, d=.30*rr, size=rr*(.62+rnd()*.40);
   inst(crownGeo,x+d*Math.sin(a),y+.28+h*(j===0?.64:.44),z+d*Math.cos(a),size,h*(.55+.22*rnd()),size*(.76+rnd()*.26),pine[(rich+(j===0?1:0))%pine.length],rnd()*6.28,0,(rnd()-.5)*.26);
  }
 }
 // Lower one broken bank to fill the entrance framing instead of leaving
 // sky visible only in the close-up. Full overlapping ellipsoids remove
 // holes between the cloud base and its scalloped top.
 for(const [x,y,z,w] of [[-13.7,5.7,-35,2.65],[-9.0,6.27,-48,2.61],[-2.2,7.43,-51,2.91],[13.5,7.28,-54,2.95],[25.5,8.10,-55,3.25]]){
  inst(cloudGeo,x,y,z,w*.87,.43,w*.35,0xdde4ee);
  inst(cloudGeo,x,y+.32,z+.13,w*.70,.59,w*.37,0xfff2e5);
  for(let i=0;i<8;i++){
   const t=i/7,a=(t-.5)*w*1.66,r=.59+.27*rnd();
   const lift=.21+(w*.24+.15*rnd())*Math.sin(t*Math.PI)**.86;
   inst(cloudGeo,x+a,y+lift,z+(rnd()-.5)*.29,r*(1+.37*rnd()),r*(.65+.30*rnd()),r*.84,0xfff1dc);
  }
 }
 // Cascading grasses bind the neighboring lots to retaining walls.
 for(let i=0;i<53;i++){
  const x=1.2+rnd()*14,y=(i%3===0?.93:-1.2)-rnd()*.65,z=i%3===0?-19.26:-13.74;
  inst(cone,x,y,z,.23+rnd()*.41,.19+rnd()*.24,.18+rnd()*.21,[0x4b833b,0x589139,0x6a9e40,0x82aa40][i%4],rnd()*3);
 }
 for(const [x,z,h] of [[.25,-9.4,5.8],[-8.6,-15.3,6.7],[8.7,-20.5,6.1]]){
  segment(x,-2.79,z,x+.052,h-2.8,z,.154,0x80766b);
  b(x,h-3.0,z,.92,.072,.134,0x645d57);
  b(x,h-3.35,z,.69,.062,.117,0x655c59);
  for(let i=0;i<3;i++)b(x-.32+i*.32,h-2.95,z,.085,.145,.100,0x424e57);
 }
 for(const [x,y,z,X,Y,Z] of [[-8.6,3.7,-15.3,.25,2.91,-9.4],[.25,2.91,-9.4,8.7,3.2,-20.5]]){
  for(let j=0;j<3;j++)for(let i=0;i<15;i++){
   const p=t=>[x+(X-x)*t+(j-1)*.28,y+(Y-y)*t-.45*4*t*(1-t),z+(Z-z)*t];
   segment(...p(i/15),...p((i+1)/15),.017,0x47506e);
  }
 }
 for(const [g,list] of batches){
  const paint=g===leaf||g===cone||g===crownGeo?new T.MeshStandardMaterial({
   color:0xffffff,roughness:.91,side:g===leaf?T.DoubleSide:T.FrontSide,flatShading:true,
   emissive:0x264f1e,emissiveIntensity:.38
  }):g===cloudGeo?new T.MeshStandardMaterial({color:0xffffff,roughness:1,emissive:0xf2ecd9,emissiveIntensity:.65}):mat(0xffffff);
  const mesh=new T.InstancedMesh(g,paint,list.length);
  mesh.name=g===cube?'Cel hillside • roofs, terrace stone and telephone hardware':'Cel hillside • vegetation and white cloud volumes';
  for(let i=0;i<list.length;i++){mesh.setMatrixAt(i,list[i][0]);mesh.setColorAt(i,tint.setHex(list[i][1]));}
  mesh.receiveShadow=true;mesh.instanceMatrix.needsUpdate=true;ext.add(mesh);
 }
 // Narrow slate guard rail immediately beyond the glass. It reads as a
 // separate depth plane on the orbit and casts a graphic shadow.
 function localBox(name,w,h,d,x,y,z,c,parent=room){
  const m=new T.Mesh(cube,mat(c));m.name=name;m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
 }
 for(const y of [.825,1.126])localBox('Window guard • slate crossbar',3.31,.042,.052,.002,y,-3.30,0x334a60,ext);
 for(let i=0;i<19;i++)localBox('Window guard • square baluster',.022,.34,.025,-1.60+i*.177,.956,-3.30,0x405872,ext);
 // Low relief color-block print and metal hanging hardware. All artwork is
 // original geometry and remains attached to plaster in oblique views.
 const print=new T.Group();print.name='Original countryside print • color-block relief';print.position.set(-2.072,1.68,-1.035);room.add(print);
 localBox('Print paper',.013,.59,.427,0,0,0,0xefdbc0,print);
 localBox('Print blue field',.017,.542,.387,.008,0,0,0x3268a2,print);
 function motif(name,points,c,at=.019){
  const geom=new T.ShapeGeometry(new T.Shape(points.map(([z,y])=>new T.Vector2(z,y))));
  const m=new T.Mesh(geom,mat(c));m.material.side=T.DoubleSide;m.name=name;
  m.rotation.y=Math.PI/2;m.position.x=at;m.receiveShadow=true;print.add(m);
 }
 motif('Mid-afternoon blue mountains',[[-.19,-.11],[-.127,-.036],[-.09,-.063],[-.026,.031],[.035,-.047],[.089,-.026],[.19,-.113],[.19,-.26],[-.19,-.26]],0x456e9d,.021);
 motif('Pine ridge silhouette',[[-.19,-.101],[-.125,-.14],[-.091,-.152],[-.024,-.11],[.038,-.177],[.117,-.147],[.19,-.157],[.19,-.26],[-.19,-.26]],0x1f6257,.023);
 motif('Ochre valley inlay',[[-.14,-.235],[-.057,-.196],[.044,-.21],[.111,-.182],[.19,-.215],[.19,-.26],[-.14,-.26]],0x95a44e,.026);
 motif('Angled sunlit cloud edge',[[-.129,.102],[-.06,.104],[-.047,.137],[-.015,.135],[.016,.194],[.059,.184],[.071,.151],[.098,.146],[.115,.112],[.146,.102],[.159,.084],[-.125,.080]],0xffe8bf,.022);
 for(const z of [-.182,.182]){
  const tack=new T.Mesh(new T.CylinderGeometry(.015,.019,.02,8),mat(0xe1ad53));tack.rotation.z=-Math.PI/2;tack.position.set(.03,.267,z);print.add(tack);
 }
 Object.assign(ctx.palette??{},{
  wood:0xb57947,wall:0xd4baa2,duvet:0x2e4380,curtain:0x273b79,sheer:0xffe6c6,
  rug:0x9c8b79,chair:0x34457f,metal:0x6f798a
 });
 return {sun:[-4.45,4.4,-10],sunColor:0xffb66e,sunPower:3.85,sky:0x2b87df,haze:0x96bca5,fill:0xb1c2f6,contrast:.93};
}
