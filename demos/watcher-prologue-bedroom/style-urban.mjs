/** Urban cel treatment: solid model geometry from the sill to the horizon.
 * Aerial perspective comes from the host fog; no flat scenic cards. */
export function buildStyle(T,ctx) {
 const G=new T.Group(),I=new T.Group();G.name='Urban Cel | stepped Katsura hillside';I.name='Urban Cel | graphic amber and indigo';
 const outdoors=ctx.exterior??ctx.outside,indoors=ctx.room??ctx.interior;
 Object.assign(ctx.palette??{},{wood:0xad6936,wall:0xc6b9bc,duvet:0x243355,curtain:0x212e53,sheer:0xf2e0c4,rug:0x415674,chair:0x586949,metal:0x30323d});
 outdoors?.add(G);indoors?.add(I);
 const mat=(c,p={})=>new T.MeshStandardMaterial({color:c,roughness:.91,...p});
 const boxg=new T.BoxGeometry(), ballg=new T.IcosahedronGeometry(1,1),brickg=new T.BoxGeometry();
 const ink=mat(0x212b39), zinc=mat(0x425565), silver=mat(0xa6aeb1), cream=mat(0xf0c797), navy=mat(0x202f51), blue=mat(0x2e426c);
 const panes=mat(0x45819f,{metalness:.22,roughness:.31,emissive:0x102f4c,emissiveIntensity:.27});
 const brightPane=mat(0x9cc4cf,{roughness:.51});const shutters=mat(0x4c4a50),doorMat=mat(0xa8774d), brick=mat(0x999890,{vertexColors:false});
 const rnd=(a,b=0)=>{const x=Math.sin(a*127.13+b*311.17+42)*43758.66;return x-Math.floor(x);};
 const v=(...a)=>new T.Vector3(...a);
 function mesh(p,n,g,m,x,y,z,sx=1,sy=1,sz=1){
  const a=new T.Mesh(g,m);a.name=n;a.position.set(x,y,z);a.scale.set(sx,sy,sz);a.castShadow=true;a.receiveShadow=true;p.add(a);return a;
 }
 const b=(p,n,x,y,z,w,h,d,m)=>mesh(p,n,boxg,m,x,y,z,w,h,d);
 function cyl(p,n,a,c,r,m,r2=r,nseg=8){
  const d=v(...c).sub(v(...a));const o=mesh(p,n,new T.CylinderGeometry(r2,r,d.length(),nseg),m,...v(...c).lerp(v(...a),.5).toArray());
  o.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());return o;
 }
 function cable(p,n,points,r,m,seg=28){
  return mesh(p,n,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(q=>v(...q))),seg,r,5,false),m,0,0,0);
 }
 function instances(p,name,geometry,material,items){
  if(!items.length)return;const o=new T.InstancedMesh(geometry,material,items.length),a=new T.Object3D();
  o.name=name;o.castShadow=true;o.receiveShadow=true;
  items.forEach(({p:q,s,r,c},i)=>{a.position.set(...q);a.scale.set(...s);a.rotation.set(...(r??[0,0,0]));a.updateMatrix();o.setMatrixAt(i,a.matrix);if(c)o.setColorAt(i,new T.Color(c));});
  o.computeBoundingSphere();p.add(o);return o;
 }
 const road=mat(0x6c706e),soil=mat(0x66754e),concrete=mat(0xa6a198);
 b(G,'Continuous hillside earth base',.6,-3.36,-28,80,2.30,76,soil);
 b(G,'Grey residential cross-street',.6,-2.14,-5.61,30,.08,2.12,road);
 b(G,'Curb and light-grey drain beside cross-street',.6,-2.07,-4.4,30,.11,.32,concrete);
 const terraces=[
  [-5,-7.5,6.75,3.1,-.67], [5.4,-11.8,10.1,4.6,.61], [7,-17,12.8,5.6,2.55],
  [6.6,-23.7,16.4,7.9,4.60], [-4.4,-21.1,11,7.3,3.00], [-12,-16.3,10,6,1.15],
  [3.4,-35,31,14,5.92], [-12,-38,24,17,7.05],[13,-48,25,14,8.60]
 ];
 const earth=mat(0x50653f),lip=mat(0x3e553b),poured=mat(0x807f75),mortar=mat(0x444f4d),retaining=[];
 terraces.forEach(([x,z,w,d,y],j)=>{
  b(G,'Deep cut beneath hillside platform',x,y-1.67,z,w,3.32,d,j<6?earth:lip);
  b(G,'Grassy retaining wall cap',x,y+.03,z,w+.12,.12,d+.15,j%2?lip:earth);
  if(j>=6)return;
  const face=z+d/2+.012;
  b(G,'Recessed mortar backing',x,y-.85,face,w,1.73,.12,mortar);
  for(let row=0;row<4;row++)for(let k=0;k<Math.floor(w/.63);k++){
   const xx=x-w/2+.27+k*.64+(row%2)*.21;
   if(xx>x+w/2-.29)continue;
   const c=new T.Color([0x999890,0xa9a398,0x8b8c83,0x94978f][Math.floor(rnd(j+k,row)*4)]);
   retaining.push({p:[xx,y-.18-row*.4,face+.061],s:[.607,.374,.145],c});
  }
  b(G,'Slender concrete drainage seam',x,y-.072,face+.14,w,.085,.17,poured);
 });
 instances(G,'Individual cut blocks on retaining terraces',brickg,brick,retaining);
 const tilem=mat(0xffffff,{metalness:.08,roughness:.68}),plain=mat(0x4e5355);
 const tiles=[], walls=[mat(0xd6b48f),mat(0xe6d7bd),mat(0xa8ac9e),mat(0xe0c1aa)];
 function window(h,x,y,z,w,s,t=0){
  const f=new T.Group();f.position.set(x,y,z);f.rotation.y=t;h.add(f);
  b(f,'Recessed dark window surround',0,0,0,w+.115,s+.12,.10,ink);
  b(f,'Blue reflected glass in the setback',0,0,.053,w,s,.019,panes);
  b(f,'Slender aluminum mullion',0,0,.076,.033,s,.04,zinc);
  b(f,'Painted horizontal sash',0,-.038,.075,w,.036,.043,zinc);
  b(f,'Soft pale sky reflection in glass',.21*w,.22*s,.069,.28*w,.075*s,.008,brightPane).rotation.z=.08;
  b(f,'Overhanging sill',0,-s*.5-.05,.047,w+.14,.049,.22,cream);
  return f;
 }
 function house(x,y,z,w,d,ht,seed){
  const h=new T.Group();h.name='Hillside Japanese two-storey home '+seed;h.position.set(x,y,z);G.add(h);
  const w2=w/2,d2=d/2,rise=d*.25,run=d2+.27,rz=Math.atan2(rise,d2),dy=Math.hypot(rise,run);
  b(h,'Pale stucco structural shell',0,ht/2,0,w,ht,d,walls[seed%walls.length]);
  for(const x of [-w2+.04,w2-.04])b(h,'Darker trim at stucco return',x,ht*.50,d2+.016,.09,ht+.02,.07,cream);
  b(h,'Weathered foundation',0,.075,0,w+.08,.15,d+.07,plain);
  b(h,'Exterior floor break and tan flashing',0,ht*.47,d2+.03,w+.05,.086,.128,doorMat);
  for(const sign of [-1,1]){
   const gx=sign*(w2-.009),a=[gx,ht-.01,-d2],bb=[gx,ht-.01,d2],c=[gx,ht+rise,0];
   const verts=sign===1?[a,c,bb]:[a,bb,c];
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts.flat(),3));g.computeVertexNormals();
   mesh(h,'Solid stucco gable under tile field',g,walls[seed%walls.length],0,0,0);
  }
  const roofWidth=w+.50;
  for(const dir of [-1,1]){
   const panel=b(h,'Blue grey roof deck',0,ht+rise/2,dir*(d2*.5),roofWidth,.11,d2/Math.cos(rz)+.26,navy);
   panel.rotation.x=dir*rz;
   for(let j=0;j<Math.ceil(dy/.25);j++)for(let k=0;k<Math.ceil(roofWidth/.225);k++){
    const zz=.10+j*.211,xx=(k+.4)*.224-roofWidth/2+(j%2)*.043;
    if(zz>run||xx>roofWidth/2-.055)continue;
    const shade=[0x283955,0x394e70,0x455a7c,0x31486c,0x526785][Math.floor(rnd(k+j*211,seed)*5)];
    tiles.push({p:[x+xx,y+ht+rise-zz*Math.tan(rz)+.059,z+dir*zz],s:[.113,.045,.143],r:[dir*rz,0,0],c:new T.Color(shade)});
   }
   cyl(h,'Round gutter at eave',[-roofWidth/2,ht-.12,dir*run],[roofWidth/2,ht-.12,dir*run],.05,zinc);
   cyl(h,'Downspout follows corner',[-w2+.2,ht-.18,dir*(d2+.15)],[-w2+.2,.11,dir*(d2+.10)],.043,zinc);
  }
  cyl(h,'Heavy tile ridge',[-w2-.27,ht+rise+.075,0],[w2+.27,ht+rise+.075,0],.108,blue);
  const front=d2+.026, yy=ht*.703;
  const aw=w*.29;
  window(h,-w*.216,yy,front,aw,ht*.26);window(h,w*.23,yy,front,aw*.93,ht*.26);
  window(h,-w*.2,ht*.233,front,aw*.95,ht*.24);
  window(h,-w2-.021,yy,-.30,d*.25,ht*.261,-Math.PI/2);
  window(h,w2+.021,yy,.42,d*.29,ht*.251,Math.PI/2);
  const sx=w*.226;
  b(h,'Front entrance reveal',sx,.75,front,aw*.64,1.54,.13,ink);
  b(h,'Front entrance timber slab',sx,.73,front+.074,aw*.54,1.39,.048,doorMat);
  b(h,'Slender vestibule canopy',sx,1.58,front+.23,aw*.88,.076,.62,navy);
  b(h,'Balcony underside',-.17*w,ht*.507,front+.25,1.82,.13,.59,cream);
  for(let k=0;k<9;k++)b(h,'Balcony vertical iron picket',-.17*w-.839+k*.21,ht*.507+.29,front+.54,.027,.52,.04,ink);
  b(h,'Heavy balcony top rail',-.17*w,ht*.507+.55,front+.54,1.82,.043,.065,ink);
  const mx=.41*w,my=ht*.48+.23,mz=front+.17;
  b(h,'External compressor powder coated unit',mx,my,mz,.56,.43,.30,cream);
  const ac=mesh(h,'Concentric fan grille',new T.CylinderGeometry(.142,.142,.027,16),silver,mx-.059,my,mz+.157);ac.rotation.x=Math.PI*.5;
  for(let j=0;j<6;j++)b(h,'Heat-pump vent strip',mx+.16,my-.113+.044*j,mz+.164,.16,.013,.022,ink);
  for(const lx of [-w2+.31,w2-.32]){
   const sh=b(h,'Charcoal timber shutter',lx,yy,front+.058,.303,ht*.26+.006,.063,shutters);
   if(ht<2)sh.scale.x=.24;
  }
 }
 // Nearest family home offsets to camera-left so the other half of the
 // window has visible depth into the ascending residential terraces.
 house(-2.52,-1.01,-7.15,4.48,3.66,2.65,1);
 house(6.18,.58,-11.82,3.72,2.82,2.82,0);
 house(5.22,2.63,-16.91,4.20,2.92,2.86,2);
 house(7.15,4.69,-23.85,4.63,3.19,2.93,1);
 house(1.42,4.68,-25.48,3.45,2.54,2.37,3);
 house(-5.35,2.99,-21.33,3.76,3.29,2.70,0);
 house(-9.88,1.23,-16.42,4.26,3.37,2.79,2);
 house(-7.68,-1.58,-9.73,3.85,2.78,2.35,2);
 house(5.27,5.98,-35.2,4.10,2.93,2.45,0);
 instances(G,'Staggered ceramic kawara tiles',new T.SphereGeometry(1,6,3,0,Math.PI*2,0,Math.PI*.61),tilem,tiles);
 const branch=mat(0x615244), leafGeo=new T.IcosahedronGeometry(1,1),tagmat=mat(0xffffff),forest=[];
 const colors=[0x234a44,0x355744,0x567746,0x81984f,0xb9bc59];
 function tree(x,y,z,scale,id,detail=false){
  cyl(G,'Angled cedar trunk', [x,y,z], [x+.17*scale,y+1.36*scale,z-.10*scale],.075*scale,branch,.037*scale,7);
  for(let j=0;j<7;j++){
   const a=j*2.4+id*.17;
   const q=[x+scale*.53*Math.cos(a),y+scale*(1.13+j*.13+rnd(id,j)*.32),z+scale*.54*Math.sin(a)];
   if(detail)cyl(G,'Branches behind leaf plates',[x,y+.6*scale+j*.091*scale,z],q,.025*scale,branch,.014*scale,6);
   for(let k=0;k<(detail?11:5);k++){
    const bend=rnd(id+j,k)*6.28,mag=rnd(k,id+j)*.56;
    const i=(j+k+id)%colors.length,f=.34+rnd(k,id)*.3;
    forest.push({p:[q[0]+Math.cos(bend)*mag*scale,q[1]+(rnd(j+k,id)-.33)*.60*scale,q[2]+Math.sin(bend)*mag*scale],s:[scale*f,scale*f*.58,scale*f*.76],r:[.23+mag,.43+bend,.51*mag],c:colors[i]});
   }
  }
 }
 for(let j=0;j<15;j++)tree(-2.3+j*.66,-1.42,-4.55-rnd(j,4)*1.2,.39+rnd(j,14)*.35,j,true);
 const sparks=[];
 // Individual folded leaf plates brighten the foreground thicket without
 // requiring a billboard or blowing out the valley behind it.
 const lg=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.45,.04,.39,-.35,.03,.74,0,0,1,.34,.02,.71,.44,.03,.38,0,.14,.51],3));
 lg.setIndex([0,6,1,1,6,2,2,6,3,3,6,4,4,6,5,5,6,0]);lg.computeVertexNormals();
 const leafMat=mat(0xffffff,{side:T.DoubleSide,roughness:.93,emissive:0x38461a,emissiveIntensity:.53});
 for(let j=0;j<17;j++){
  const x=-3.35+j*.51,z=-4.78-rnd(j,4)*1.07,y=-.39+rnd(j,14)*1.10;
  if(j>6&&j<11)continue;
  for(let i=0;i<4;i++){
   const a=.9+i*1.58-rnd(j,i)*1.05,L=.47+rnd(j,i+22)*.43;
   const xx=x+Math.cos(a)*L,zz=z+Math.sin(a)*L,yy=y+.54+rnd(j,i+11)*.39;
   cable(G,'Foreground hedge copper-green leaflet sprig',[[x,y-.33,z],[(x+xx)*.5,(y+yy)*.5-.06,(z+zz)*.5],[xx,yy,zz]],.007,branch,12);
   for(let k=1;k<12;k++){
    const t=k/12,scale=.12+rnd(k,j*i)*.12,side=k%2?1:-1;
    sparks.push({p:[x+(xx-x)*t,y-.32+(yy-y+.34)*t,z+(zz-z)*t],s:[scale*.74,scale,scale],r:[-.29-rnd(k,j)*.96,a+side*(.55+rnd(k,j+1)*.82),side*.38],c:[0x748f3a,0x8ea746,0xacbe4c,0xc1c755,0xc6d369][Math.floor(rnd(k+i,j+1)*5)]});
   }
  }
 }
 instances(G,'Individually folded exterior leaflets',lg,leafMat,sparks);
 for(let j=0;j<26;j++)tree(-12+j*.92,2.0+rnd(j,8)*2.8,-19.9-rnd(j,5)*7,1.05+rnd(j,17)*.82,j+40,false);
 for(let j=0;j<38;j++)tree(-18+j*.96,5.98+rnd(j,5)*2.2,-32-rnd(j,21)*11,1.21+rnd(j,34)*1.4,j+93,false);
 for(let j=0;j<25;j++)tree(-21+j*1.65,7.65+rnd(j,7)*2.75,-45-rnd(j,10)*14,1.72+rnd(j,19)*1.2,j+151,false);
 instances(G,'Geometric multi-layer hillside canopies',leafGeo,tagmat,forest);
 const ridge=mat(0x577369);
 for(let i=0;i<16;i++){const x=-37+i*4.91,height=6+3*Math.sin(i*.52)+rnd(i,12)*3;mesh(G,'Distant volumetric forested summit',ballg,ridge,x,5.6,-56-rnd(i,22)*13,8.1,height,8.2);}
 const clouds=[],cloudMat=mat(0xf7ead5,{emissive:0x9cb1d4,emissiveIntensity:.74});
 for(const [id,x,y,z] of [[1,-12,17,-56],[2,8,23,-62],[3,26,19.9,-66]]){
  for(let j=0;j<14;j++){
   const dx=j*.67-4.5,dy=Math.sin(j/14*Math.PI)*1.63+rnd(j,id)*1.2;
   clouds.push({p:[x+dx,y+dy,z+rnd(j,id+4)*1.6],s:[1.68+rnd(j,id+6)*1.05,.70+rnd(j,id+2)*1.13,1.25],r:[.33,0,.32]});
  }
 }
 const cloudBatch=instances(G,'Sculpted distant cumulus volume',new T.IcosahedronGeometry(1,2),cloudMat,clouds);
 cloudBatch.castShadow=false;cloudBatch.receiveShadow=false;
 // Phone lines are all in world space and occlude the street through parallax.
 const poles=[[-.82,-1.02,-6.1],[3.43,.64,-12.65],[8.18,2.55,-19.36],[-8.81,-.9,-10.32]];
 for(const [x,y,z] of poles){
  cyl(G,'Concrete neighbourhood utility pole',[x,y,z],[x-.064,y+4.73,z],.096,silver,.061,8);
  b(G,'Steel crossarm',x,y+4.35,z,1.10,.052,.075,zinc);
  for(const ox of [-.47,-.22,.20,.46])cyl(G,'Porcelain telegraph line insulator',[x+ox,y+4.32,z],[x+ox,y+4.46,z],.035,cream,.025,7);
  cyl(G,'Cylindrical service transformer',[x+.23,y+3.3,z],[x+.23,y+3.7,z],.129,zinc,.12);
 }
 for(const [a,j] of [[0,1],[1,2],[3,0]])for(const off of [-.46,-.21,.21,.46]){
  const [ax,ay,az]=poles[a], [bx,by,bz]=poles[j];
  cable(G,'Unbroken steel catenary cable',[[ax+off,ay+4.43,az],[(ax+bx)*.5+off,(ay+by)*.5+3.98,(az+bz)*.5],[bx+off,by+4.43,bz]],.013,ink);
 }
 // Material batches avoid one draw call per pane, pole, riser, or trim.
 // Baked transforms keep the exterior genuinely 3D with normal lamp shadows.
 G.updateMatrixWorld(true);
 const buckets=new Map();
 G.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh)return;
  if(!buckets.has(o.material))buckets.set(o.material,[]);
  buckets.get(o.material).push(o);
 });
 const vtx=v(0,0,0),norm=v(0,0,0),nm=new T.Matrix3(),inv=new T.Matrix4().copy(G.matrixWorld).invert();
 for(const [m,list] of buckets){
  if(list.length<2)continue;
  const p=[],n=[],idx=[];
  for(const o of list){
   const g=o.geometry,A=g.attributes.position,N=g.attributes.normal,M=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);
   nm.getNormalMatrix(M);
   const base=p.length/3;
   for(let i=0;i<A.count;i++){
    vtx.fromBufferAttribute(A,i).applyMatrix4(M);p.push(vtx.x,vtx.y,vtx.z);
    norm.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();n.push(norm.x,norm.y,norm.z);
   }
   if(g.index){for(let i=0;i<g.index.count;i++)idx.push(base+g.index.getX(i));}
   else for(let i=0;i<A.count;i++)idx.push(base+i);
   o.removeFromParent();
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setIndex(idx);g.computeBoundingSphere();
  mesh(G,'Static architecture material batch, '+m.color.getHexString(),g,m,0,0,0);
 }
 // Graphic coat finish; couches, desks and the room shell still share the same dimensions.
 const orange=mat(0xda5d3c), tape=mat(0xdcc3a3);


 const p=(name,x,y,z,w,h,d,m)=>b(I,name,x,y,z,w,h,d,m);
 // A cushion's graphically readable woven treatment is exposed to the
 // shared builder rather than duplicating the common chair collision.
 ctx.palette && (ctx.palette.chairStripe=0xb9b292);

 for(let i=0;i<3;i++){const o=p('Angled vermilion gear sticker',1.876-i*.053,.503+i*.023, .884,.053,.018,.004,orange);o.rotateZ(-.63);}
 const label=p('Peeling cream masking-tape strip',1.885,.300, .884,.081,.024,.004,tape);label.rotateZ(.36);
 return {exterior:G,interior:I,style:'urban',title:'01 · Urban Cel',fog:0x88a6bf,haze:0x88a6bf,sky:0x60a4dc,fill:0xc6d9ff,contrast:.83,sunPower:3.72,windowSky:0x6faee7,wood:0xd5a46c,wall:0xc2b1aa,sun:[-2.25,3.80,-6.2],sunColor:0xffbf83,roomTint:0xc3b2af,duct:0x23314d};
}
