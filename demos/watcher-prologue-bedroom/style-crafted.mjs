// Variant 02: solid oak, bleached linen, molded forms and a deep garden suburb.
// Everything beyond the window is perspective-correct geometry (clouds too).
export function craftedNeighborhood(T,root,origin=-2.26){
 const day = (c,r=.83,opts={})=>{
  const m=new T.MeshStandardMaterial({color:c,roughness:r,...opts});
  // Low open-sky bounce tint without lighting the bedroom's near side.
  if(!opts.emissive)m.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
    'outgoingLight += diffuseColor.rgb * vec3(.19,.23,.27);\n#include <opaque_fragment>');
  };
  return m;
 };
 const cube=new T.BoxGeometry(), oval=new T.IcosahedronGeometry(1,2), cap=new T.SphereGeometry(1,16,12), tilecap=new T.SphereGeometry(1,9,5), cyl=new T.CylinderGeometry(1,1,1,10);
 const o=new T.Object3D(), color=new T.Color();
 const rng=(n,k=0)=>{const f=Math.sin(n*73.93+k*17.451+12.33)*43863.781;return f-Math.floor(f);};
 const geo=(g,name,mat,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{
  const q=new T.Mesh(g,mat);q.name=name;q.position.set(x,y,z);q.scale.set(sx,sy,sz);q.rotation.set(rx,ry,rz);q.receiveShadow=true;root.add(q);return q;
 };
 const block=(name,mat,x,y,z,w,h,d,ry=0)=>geo(cube,name,mat,x,y,z,w,h,d,0,ry);
 const b=day(0xb4a398),window=day(0x415b68,.3,{metalness:.1}),wood=day(0x624d3d),metal=day(0x353e45,.51),trim=day(0xb5b3a1);
 const stone=day(0xffffff,.99),terrain=day(0x60724c),road=day(0x525853),foretleaves=day(0xffffff,.96),cloud=day(0xfff7e8,.96,{emissive:0xceccbf,emissiveIntensity:.29});
 const boxes=[],foliage=[],rooflets=[];
 const put=(n,entry,col)=>n.push([...entry,col]);
 function batch(g,name,mat,list){
  const q=new T.InstancedMesh(g,mat,list.length);q.name=name;q.receiveShadow=true;
  list.forEach(([x,y,z,sx,sy,sz,rx,ry,rz,c],i)=>{o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz);o.updateMatrix();q.setMatrixAt(i,o.matrix);q.setColorAt(i,color.set(c));});
  root.add(q);return q;
 }
 const Z=z=>origin+z;
 block('Lower suburban garden grade',terrain,0,-3.16,Z(-18),86,.26,47);
 block('Asphalt lane set down from the bedroom',road,0,-3,Z(-7.6),37,.1,3.75);
 for(const z of [-5.61,-9.52])block('Precast kerb',b,0,-2.86,Z(z),36,.22,.17);
 for(let i=0;i<24;i++)put(boxes,[-17+i*1.49,-2.944,Z(-8.87),.32,.01,.041,0,0,0],0xddd4b4);
 const stoneColors=[0xa4a299,0xb0ac9d,0xa19c8e,0xb7b1a1,0x979a90];
 function terrace(cx,z,y,w,d,r){
  block('Retaining bank',terrain,cx,y-.31,Z(z-d/2),w,.58,d);
  block('Ivy-clad stone retaining wall',b,cx,y-r/2,Z(z),w,r,.44);
  const n=Math.floor(w/.64),rows=Math.ceil(r/.35);
  for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
   const x=cx-w/2+.30+(i+(j%2)*.38)*(w/n);
   if(x>cx+w/2-.15)continue;
   put(boxes,[x,y-.23-j*(r/rows),Z(z+.235),w/n-.020,.322,.075,0,0,0],stoneColors[Math.floor(rng(i,j)*5)]);
  }
  block('Rounded retaining cap',trim,cx,y+.016,Z(z+.14),w+.06,.097,.65);
  for(let i=0;i<Math.floor(w*2);i++){
   if(rng(i,w)<.41)continue;const xx=cx-w/2+.18+i*.48;
   for(let j=0;j<5;j++){
    let yy=y-.026-j*.16,x=xx+Math.sin(j*.7+i)*.17;
    put(foliage,[x,yy,Z(z+.32),.16,.14,.09,0,j,0],[0x506531,0x658037,0x89943d][(i+j)%3]);
   }
  }
 }
 terrace(5.8,-14.4,-.72,15,7.4,2.29);terrace(12.7,-22.2,1.99,18,6.2,2.82);terrace(-9.3,-21.7,-.86,13,8,1.93);
 function house(label,x,z,level,w,d,rot,wall,tint){
  const local=new T.Group();local.name=label;local.position.set(x,level,Z(z));local.rotation.y=rot;root.add(local);
  function item(g,name,mat,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0){
   const q=new T.Mesh(g,mat);q.name=name;q.position.set(x,y,z);q.scale.set(sx,sy,sz);q.rotation.set(rx,ry,rz);q.receiveShadow=true;local.add(q);return q;
  }
  const f=(name,m,x,y,z,w,h,d)=>item(cube,name,m,x,y,z,w,h,d);
  const H=w>5?4.11:3.54,F=d*.5;
  f('Warm plaster residence',day(wall),0,H*.5,0,w,H,d);
  f('Foundation',b,0,.130,0,w+.18,.23,d+.13);
  f('Siding rail',wood,0,1.74,F+.007,w,.057,.041);
  for(let i=0;i<6;i++)f('Vertical siding seam',trim,(i-2.5)*w/6,2.64,F+.008,.008,1.46,.024);
  function sash(x,y,z,ww,hh){
   f('Set-back shiplap opening',wood,x,y,z,ww+.15,hh+.16,.061);
   f('Blue glass',window,x,y,z+.041,ww,hh,.047);
   for(let j=-1;j<=1;j++)f('Glazing upright',trim,x+j*ww/2,y,z+.07,.056,hh+.055,.04);
   for(const j of [-1,1])f('Sash aluminum rail',trim,x,y+j*hh/2,z+.07,ww+.042,.051,.04);
   f('Shadow-casting stone sill',b,x,y-hh/2-.045,z+.098,ww+.13,.04,.14);
  }
  sash(-w*.22,H-.90,F,w*.32,.92);sash(w*.25,H-.93,F,w*.26,.82);sash(-w*.22,1.04,F,w*.27,.91);
  f('Entry vestibule',wood,w*.24,.92,F+.015,.74,1.51,.093);
  f('Entry concrete step',b,w*.24,.148,F+.23,.94,.16,.43);
  if(w>3.38){
   f('Balcony walkout curb',b,-w*.18,1.83,F+.25,w*.52,.13,.49);
   f('Balcony rails',metal,-w*.18,2.42,F+.45,w*.53,.055,.034);
   for(let k=0;k<11;k++)f('Pressed iron baluster',metal,-w*.44+k*w*.052,2.16,F+.45,.035,.55,.037);
   f('Air conditioner casing',trim,w*.31,1.85,F+.15,.55,.405,.27);
   item(cyl,'Condenser fan',metal,w*.31,1.85,F+.29,.139,.025,.139,Math.PI/2);
   for(let k=0;k<5;k++)f('Condenser louvre',trim,w*.31,1.743+k*.052,F+.303,.25,.013,.01);
  }
  // Model both roof planes with overlapping alternating cap rows and a ridge roll.
  const rise=.815,half=d*.5+.24,dx=w*.5+.29,angle=Math.atan2(rise,half);
  for(const sign of [-1,1]){
   item(cube,'Roof sheathing',day(tint),0,H+rise*.50,sign*half*.5,dx*2,.12,Math.hypot(half,rise),sign*angle);
   f('Scotia fascia',metal,0,H-.025,sign*half,dx*2,.126,.086);
   for(let ix=0;ix<Math.ceil(dx*2/.26);ix++){
    const xx=-dx+.107+ix*.26;
    if(xx>dx)continue;
    for(let iz=0;iz<Math.ceil(half/.22);iz++){
     const zz=Math.min(half,.13+iz*.222),yy=H+rise*(1-zz/half)+.094;
     const wx=x+xx*Math.cos(rot)+sign*zz*Math.sin(rot),wz=z-xx*Math.sin(rot)+sign*zz*Math.cos(rot);
     const cc=color.setHex(tint).multiplyScalar(.80+.46*rng(ix,iz+x)).clone();
     put(rooflets,[wx,level+yy,Z(wz),.089,.045,.15,sign*angle,rot,0],cc);
    }
   }
  }
  item(cyl,'Circular crown tile',day(tint,.65),0,H+rise+.10,0,.093,dx*2+.14,.093,0,0,Math.PI/2);
 }
 house('Near tile-roof home with porch and condenser',-3.76,-11.36,-3,5.76,4.18,-.055,0xe1bc8c,0x3f4e62);
 house('Blue-roof lane house',2.12,-13.25,-3,3.48,3.26,.06,0xcbb994,0x546b77);
 house('Garden terrace residence',5.14,-17.68,-.72,4.45,3.32,-.06,0xdcc69e,0x435a6c);
 house('Upper hillside white house',11.04,-25.1,1.99,4.22,3.46,.08,0xe8d6ae,0x566776);
 house('Hill lane plaster house',15.77,-23.9,1.99,3.55,2.86,-.05,0xe1cfad,0x5e6980);
 house('Left hillside roofs',-8.46,-24.10,-.86,4.15,3.27,.1,0xd6b791,0x526876);
 const trunks=day(0x6e5f3e);
 const greens=[0x405d31,0x587b35,0x7a9b40,0x97a945,0xaab44b,0x547e32];
 const sprigs=[];
 const spray=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([
  0,-.95,0,-.36,-.34,.09,-.58,.16,.04,-.43,.61,0,0,1,.08,.46,.59,.12,.55,.10,.05,.32,-.36,0,0,.06,.23
 ],3)).setIndex([8,0,1,8,1,2,8,2,3,8,3,4,8,4,5,8,5,6,8,6,7,8,7,0]);spray.computeVertexNormals();
 const sprigMat=day(0xffffff,.95,{side:T.DoubleSide});
 function crown(x,y,z,r,seed){
  const close=seed<50,spiral=(seed%7)*.53;
  for(let i=0;i<14;i++){
   const az=i*2.39996+spiral, tier=Math.floor(i/4),len=r*(.68-.128*tier+.13*rng(i,seed));
   const lx=x+Math.cos(az)*len,lz=z+Math.sin(az)*len,ly=y+r*(tier*.25-.31)+r*.17*rng(i,seed+1);
   if(close){
    const points=[[x,y-r*.82+(.14*r)*tier,Z(z)],[x+Math.cos(az)*len*.37,ly-r*.13,Z(z+Math.sin(az)*len*.37)],[lx,ly,Z(lz)]];
    const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
    const branch=new T.Mesh(new T.TubeGeometry(curve,7,.014*r,6),trunks);branch.name='Forked garden-tree branch below leaf sprays';root.add(branch);
   }
   for(let j=0;j<3;j++){
    const off=(j-1)*.20, xx=lx+Math.cos(az+off*2)*off*r, zz=lz+Math.sin(az+off*2)*off*r;
    const yy=ly+(.05+(j%2)*.10)*r,sc=(.176+.085*rng(j+i,seed))*r;
    const col=greens[(i+j+Math.floor(rng(i,seed)*5))%greens.length];
    // Flattened foliage cores hold deeper values under the meshed foliage.
    put(foliage,[xx,yy,Z(zz),sc*1.22,sc*.44,sc*.94,.12*Math.sin(az),az,.13],col);
    for(let k=0;k<(close?9:4);k++){
     const a0=k*2.39996+az,rr=sc*(.37+rng(k,i+seed)*.83),w=sc*(.25+rng(k,seed)*.37);
     put(sprigs,[xx+Math.cos(a0)*rr,yy+(.30+.90*rng(i*k+2,seed))*sc,Z(zz+Math.sin(a0)*rr),w,w*.96,w*.59,.60+Math.sin(a0)*.58,a0,.45*Math.cos(az),greens[(i+j+k)%greens.length]]);
    }
   }
  }
 }
 for(let i=0;i<24;i++){
  let x=-18+i*1.8,z=-30-rng(i)*8,height=2.2+rng(i,4)*3.75;
  geo(cyl,'Back slope cedar trunk',trunks,x,height*.46,Z(z),.13,height,.13,0,0,(rng(i,8)-.5)*.12);
  crown(x,height+.2,z,1.4+rng(i,5)*.7,100+i);
 }
 for(let i=0;i<13;i++){
  const x=-5.9+i*.84,zz=-4.66+Math.sin(i*.9)*.78;
  crown(x,-1.18+Math.sin(i*.91)*.34,zz,.61+(i%4)*.11,i);
 }
 for(const [x,z,y,r,i] of [[5.6,-9.89,1.05,1.84,32],[-11.2,-13.4,1.90,2.10,33],[9.33,-19.1,2.33,1.72,34],[1.95,-20.2,1.78,1.49,35],[-15,-27,3.0,2.15,36]]){
  geo(cyl,'Garden maple trunk',trunks,x,y-1.7,Z(z),.13,3.15,.14,0,0,.08);crown(x,y,z,r,i);
 }
 for(let i=0;i<12;i++){
  geo(oval,'Rolling ridge mass',day(i&1?0x638144:0x748c51),-31+i*6.7,1.18+Math.sin(i*.51)*2.65,Z(-47-(i%3)),7.1,4.5,7.7,0,i,.13);
 }
 // Fill the grade between the near roofs with a curved rise rather than a
 // gap of sky under distant geometry. A maple canopy sits beside the rail.
 geo(oval,'Grassed bank between the houses',terrain,.22,-2.42,Z(-18.55),8.2,2.61,5.0,0,-.14);
 const singleLeaf=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([
  -.88,0,0,0,.49,.087,.93,.055,0,0,-.47,.068,0,0,.13],3)).setIndex([0,4,1,1,4,2,2,4,3,3,4,0]);
 singleLeaf.computeVertexNormals();const foreground=[];
 const leafColors=[0x9ca849,0x7c9639,0x61823a,0xaeb149,0x6d9242];
 const leafMat=day(0xffffff,.91,{side:T.DoubleSide});
 for(let b=0;b<7;b++){
  const rootX=1.75-b*.31,rootY=-.45+b*.18,rootZ=Z(-3.17-b*.17);
  const end=new T.Vector3(rootX-b*.036,rootY+.57,rootZ+.28);
  const stem=new T.CatmullRomCurve3([new T.Vector3(1.81,-1.37,Z(-3.47)),new T.Vector3(rootX,rootY,rootZ),end]);
  const twig=new T.Mesh(new T.TubeGeometry(stem,18,.010,5,false),trunks);twig.name='Maple stem in front of the distant roofs';root.add(twig);
  for(let j=0;j<16;j++){
   const t=.39+j*.040,v=stem.getPoint(t),sw=j%2?1:-1;
   const sc=.083+rng(j,b)*.090;
   put(foreground,[v.x+sw*(.036+rng(b,j)*.16),v.y+.02+rng(j+2,b)*.13,v.z+.14*rng(j,b+1),sc,sc*.72,sc,Math.PI*.155+rng(j,b)*.72,rng(b,j+11)*.83,sw*.29+rng(j,b)*.63],leafColors[(j+b)%5]);
  }
 }
 batch(singleLeaf,'Folded individual maple leaves in foreground',leafMat,foreground);
 batch(oval,'Flattened canopy interiors and modeled ivy',foretleaves,foliage);
 batch(spray,'Layered folded leaves on the garden hillside',sprigMat,sprigs);
 // Foreground houses have a real alley between their separate lot lines.
 const pave=day(0xa4a396,.94),darkFence=day(0x677367,.86);
 for(let j=0;j<15;j++){
  const t=j/14,z=-9.48-t*6.45,x=-.53-.70*t;
  block('Poured walkway slab in the lane',pave,x,-2.919,Z(z),.79,.045,.454,.11);
 }
 for(const side of [-1,1]){
  const x=side===-1?-1.72:1.02;
  block('Low garden boundary concrete wall',b,x,-2.60,Z(-11.37),.19,.68,3.28);
  block('Garden wall coping',trim,x,-2.24,Z(-11.37),.25,.08,3.34);
  for(let k=0;k<10;k++)block('Garden boundary upright slat',darkFence,x,-2.04,Z(-12.976+k*.356),.078,.45,.071);
  block('Boundary fence continuous top edge',darkFence,x,-1.84,Z(-11.37),.078,.049,3.28);
 }
 for(let j=0;j<11;j++){
  const z=-14.42-j*.19,x=-.70+j*.065;
  block('Individual mossy step beside terrace',j%3?pave:trim,x,-2.92+j*.114,Z(z),.84,.12,.215,-.16);
 }
 batch(cube,'Mortared wall blocks and street paint',stone,boxes);
 batch(tilecap,'Round glazed ceramic cap rolls',day(0xffffff,.64),rooflets);
 const pole=day(0x92897d,.88),wire=day(0x495357,.92);
 for(const [x,z] of [[-.75,-9.48],[-10.15,-17.6],[9.78,-18.65]]){
  geo(cyl,'Street utility pole in three-dimensional parallax',pole,x,.22,Z(z),.12,6.30,.12,0,0,.029);
  for(let j=0;j<2;j++){
   block('Utility pole cross arm',wood,x,2.7+j*.48,Z(z),1.31,.086,.08);
   for(let k=-1;k<=1;k++)geo(cyl,'Porcelain insulator',trim,x+k*.53,2.83+j*.48,Z(z),.044,.151,.044);
  }
 }
 for(let j=0;j<4;j++){
  const pts=[[-13.4,3.24+j*.25,Z(-20.1)],[-6.8,2.39+j*.28,Z(-16.4)],[-1.08,2.73+j*.28,Z(-9.44)],[5.21,2.50+j*.27,Z(-14.28)],[10.1,3.23+j*.27,Z(-18.58)]];
  const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
  const q=new T.Mesh(new T.TubeGeometry(curve,36,.014,5,false),wire);q.name='Sagging overhead cable';root.add(q);
 }
 for(const [i,c] of [[0,[-19,11,-65]],[1,[-5.2,12.0,-63]],[2,[27,14,-67]]]){
  const [x,y,z]=c;
  for(let j=0;j<15;j++){
   const dx=(j-7)*.76,sy=1.1+1.25*rng(i,j),lobe=Math.max(0,1-(dx/6)**2);
   geo(cap,'Volumetric cumulus cloud lobe',cloud,x+dx,y+lobe*1.64+(rng(j,i)-.5)*.8,Z(z+(rng(j,44)-.5)*4),1.40+rng(j,i)*1.13,sy*lobe+.55,1.98,0,j,.2);
  }
 }
 // The same standard material profile can share one batch. The original
 // objects are modeled as room-scale details; batching only changes draw cost.
 root.updateMatrixWorld(true);
 const localInv=root.matrixWorld.clone().invert(),solidGroups=new Map();
 root.traverse(x=>{
  if(!x.isMesh||x.isInstancedMesh||x.geometry!==cube)return;
  const k=[x.material.roughness,x.material.metalness].join(':');
  if(!solidGroups.has(k))solidGroups.set(k,[]);
  solidGroups.get(k).push(x);
 });
 for(const group of solidGroups.values()){
  if(group.length<8)continue;
  const source=group[0].material,material=source.clone();material.color.set(0xffffff);material.onBeforeCompile=source.onBeforeCompile;
  const batchMesh=new T.InstancedMesh(cube,material,group.length);
  batchMesh.name='Modeled street and facade joinery — batched draw';
  batchMesh.receiveShadow=true;
  group.forEach((x,i)=>{batchMesh.setMatrixAt(i,new T.Matrix4().multiplyMatrices(localInv,x.matrixWorld));batchMesh.setColorAt(i,x.material.color);x.removeFromParent();});
  batchMesh.computeBoundingSphere();root.add(batchMesh);
 }
 return root;
}

export function buildStyle(T,{room,exterior,palette,box,mat}){
 Object.assign(palette,{wood:0xbd7e44, wall:0xd4baa2,duvet:0x263d69,curtain:0x23464c,sheer:0xffedcf,rug:0x637f81,chair:0x4f4f4d,metal:0x454743});
 craftedNeighborhood(T,exterior,-2.20);
 const warm=mat(0xc99153,.68),darkWood=mat(0x7d502d,.83), leather=mat(0x3d3c37,.83),polished=mat(0x9c7749,.51),pitch=mat(0x292a28,.86),paper=mat(0xe3d4b4,.93),stone=mat(0xa8a18d,.88), green=mat(0x7b8c43,.94);
 function add(name,g,m,x,y,z){
  const o=new T.Mesh(g,m);o.name=name;o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;room.add(o);return o;
 }
 function orb(name,m,x,y,z,sx,sy,sz){
  const o=add(name,new T.SphereGeometry(1,12,9),m,x,y,z);o.scale.set(sx,sy,sz);return o;
 }
 function rod(name,m,a,b,r){
  const A=new T.Vector3(...a),v=new T.Vector3(...b).sub(A),p=A.addScaledVector(v,.5);
  const o=add(name,new T.CylinderGeometry(r*.95,r,v.length(),10),m,...p.toArray());o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;
 }
 // Rounded solid wooden valet tray, an interior-first material study.
 box('Handmade schoolboy desk tray',.25,.022,.14,1.924,.785,-.435,warm,room);
 for(const p of [[.125,0,0,.016,.15],[-.125,0,0,.016,.15],[0,0,.069,.24,.015],[0,0,-.069,.24,.015]]){
  let [x,y,z,w,d]=p;box('Exposed pegged tray rails',w,.034,d,1.924+x,.802,-.435+z,darkWood,room);
 }
 box('Canvas paper sleeve',.127,.006,.091,1.904,.799,-.430,paper,room).rotation.y=.23;
 rod('Old brass pen',polished,[1.857,.812,-.425],[1.957,.810,-.428],.0036);
 for (const [i,z] of [[0,-1.36],[1,-.975]]){
  orb('Exposed antique dowel above desk side',darkWood,2.08,.69,z,.012,.009,.008);
 }
 // Passage-side luggage and a miniature cast ceramic planter sit in real space.
 const bag=orb('Round canvas carry case',leather,-1.67,.256,.92,.255,.268,.133);bag.rotation.y=-.12;
 const panel=orb('Twill case face',pitch,-1.66,.239,1.023,.224,.222,.044);panel.rotation.y=-.12;
 rod('Carry case brass base pull',polished,[-1.795,.312,1.067],[-1.768,.280,1.072],.007);
 for(const x of [-1.77,-1.58]){
  rod('Rounded leather vertical reinforcement',leather,[x,.086,1.047],[x,.456,.981],.018);
  orb('Brass rivet at carry handle base',polished,x,.427,1.013,.014,.014,.009);
 }
 const strap=new T.CatmullRomCurve3([[-1.77,.452,.942],[-1.75,.537,.942],[-1.605,.542,.923],[-1.59,.468,.925]].map(p=>new T.Vector3(...p)));
 add('Canvas strap with eased corners',new T.TubeGeometry(strap,18,.017,7),leather,0,0,0);
 // Minor room-specific handmade hardware; rounded oak desk/drawer knobs.
 for(const y of [.127,.277,.427,.577])for(const z of [.364,.740,-1.528,-1.152])orb('Inset dark dovetail and peg detail',darkWood,1.323,y,z,.010,.009,.009);
 const pot=add('Glazed terracotta pencil pottery',new T.CylinderGeometry(.039,.028,.096,20,1,true),stone,1.94,.821,-.853);pot.rotation.z=.04;
 for(let i=0;i<7;i++){
  const a=.91*i;rod('Different colored pencil in the glazed cup',i%2?green:polished,[1.94+.017*Math.cos(a),.836,-.853+.015*Math.sin(a)],[1.94+.025*Math.cos(a),.958+.013*Math.sin(a),-.853+.027*Math.sin(a)],.0027);
 }
 return {sun:[-4.91,5.5,-7.0],sunColor:0xffcf9e,sunPower:4.0,sky:0x73b6eb,haze:0xc8d7d3,fill:0xffe0b8,contrast:.66};
}
