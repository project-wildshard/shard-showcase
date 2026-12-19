// Four construction systems for the same shell. No painted-on beams or seams:
// the panels, cove and channels are visible and receive light from any angle.
export function buildStudyCeiling(T, room, i, {mat,b,solid,canvas,noise,hash}){
 const slab=(m)=>b('Ceiling structure',4.43,.13,4.52,0,2.66,-.01,m);
 const trim=(name,mat,y,w,h)=>{
  for(const sign of [-1,1]){
   b(name,w,h,4.29,sign*(2.142-w*.5),y,0,mat);
   b(name,4.29-w*2,h,w,0,y,sign*(2.142-w*.5),mat);
  }
 };
 if(i===0){
  slab(mat(0x433c49,.88));
  const tex=canvas(128,(u,v)=>220+16*noise(u*5,v*4)+16*noise(u*75,v*79));
  tex.colorSpace=T.SRGBColorSpace;
  const cool=[0xafadb6,0xc1bec6,0xb9b6bf,0xcdc9c5].map(c=>mat(c,.92,{map:tex}));
  for(let row=0;row<3;row++)for(let bay=0;bay<4;bay++){
   const a=b('Indigo acoustic cassette with narrow reveal',1.038,.030,1.397,(bay-1.5)*1.052,2.581,(row-1)*1.412,cool[(2*row+bay)%4],room,.004);
   a.castShadow=false;
  }
  trim('Indigo folded shadow channel',mat(0x343842,.58,{metalness:.24}),2.553,.047,.054);
  for(const side of [-1,1]){
   b('Satin graphite upper housing',.026,.113,4.27,side*2.132,2.491,0,mat(0x4a4652,.71));
   b('Anodized lower bead',.035,.010,4.27,side*2.123,2.434,0,mat(0x64636e,.62,{metalness:.16}));
  }
  return;
 }
 if(i===1){
  slab(mat(0x95734d,.81));
  const grain=canvas(256,(u,v)=>{
   const wave=u+.011*Math.sin(v*14)+.014*noise(u*8,v*2.8);
   return 207+19*noise(wave*53,v*3.5)+18*noise(wave*112,v*9)+8*Math.sin(wave*205);
  });
  grain.colorSpace=T.SRGBColorSpace;
  const oak=Array.from({length:8},(_,j)=>mat(new T.Color(0xd8b487).multiplyScalar(.83+j*.035),.72,{map:grain,bumpMap:grain,bumpScale:.002}));
  for(let j=0;j<24;j++){
   const offset=-1.54+hash(j,32)*3.08;
   const cuts=[-2.142,offset,2.141];
   for(let k=0;k<2;k++){
    const a=b('Oak ceiling | staggered narrow tongue-and-groove',.170,.028,cuts[k+1]-cuts[k]-.005,(j-11.5)*.175,2.577,(cuts[k+1]+cuts[k])*.5,oak[Math.floor(hash(j,k+47)*8)],room,.003);
    a.castShadow=false;
   }
  }
  const beam=mat(0xb98453,.68,{map:grain,bumpMap:grain,bumpScale:.002});
  trim('Crafted ceiling oak edge mould',beam,2.536,.075,.071);
  for(const z of [-1.21,.46]){
   b('Rounded exposed cross bearer',4.28,.105,.092,0,2.517,z,beam,room,.010);
  }
  return;
 }
 if(i===2){
  const wash=canvas(256,(u,v)=>218+25*noise(u*3.9,v*5.7)+7*noise(u*81,v*72));
  wash.colorSpace=T.SRGBColorSpace;
  const cream=mat(0xf5e9e9,.96,{map:wash,side:T.DoubleSide});
  slab(cream);
  // Quarter-circle concave profile inwards from each structural wall,
  // mitred by shortening the span smoothly as the curve approaches the ceiling.
  const r=.139, low=2.455;
  for(const axis of ['x','z'])for(const sign of [-1,1]){
   const pos=[],uv=[],idx=[];
   for(let k=0;k<=12;k++){
    const a=Math.PI*.5*k/12, inwards=r*(1-Math.cos(a)), y=low+r*Math.sin(a);
    for(const d of [-1,1]){
     const q=sign*(2.137-inwards),s=d*(2.137-inwards);
     pos.push(...(axis==='x'?[q,y,s]:[s,y,q]));uv.push(d===-1?0:1,k/12);
    }
    if(k)idx.push(2*k-2,2*k-1,2*k,2*k,2*k-1,2*k+1);
   }
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2));
   g.setIndex(idx);g.computeVertexNormals();
   solid('Lavender hand-smoothed cove, mitred at the corner',g,cream,0,0,0).castShadow=false;
  }
  trim('Lavender thin plaster bead',mat(0xe3d5e5,.89),2.451,.015,.025);
  return;
 }
 slab(mat(0xf3dfc3,.99));
 trim('Cel honey maple ceiling flat',mat(0xc68144,.94),2.559,.097,.068);
 trim('Cel flat indigo ceiling keyline',mat(0x4b3d50,.95),2.527,.103,.012);
 const band=mat(0xd49c68,.94);
 for(const sign of [-1,1]){
  b('Cel angular two-tone wall frieze',.027,.113,4.28,sign*2.132,2.473,0,band);
  b('Cel angled maple quarter round',.051,.026,4.28,sign*2.128,2.408,0,mat(0xa26843,.95),room).rotation.z=sign*.22;
 }
}
