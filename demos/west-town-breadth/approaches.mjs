// A single editable street kit, reused across the three lowest-scoring gate
// approaches and two back lanes. Geometry conforms to the verified visual
// donor before rendering; it is not a new collider or game install.
const sections=[
 {id:'range-approach',axis:'z',fixed:-36,lo:41.5,hi:70.5,width:5.5,palette:'#91867a',accent:'#a98164',stone:[.43,.32]},
 {id:'movers-approach',axis:'z',fixed:-95,lo:-71,hi:-44,width:4.85,palette:'#79817a',accent:'#a88461',stone:[.44,.31]},
 {id:'west-approach',axis:'x',fixed:0,lo:-135.5,hi:-104,width:6.15,palette:'#898675',accent:'#9c815f',stone:[.49,.32]},
 {id:'north-alley-west',axis:'x',fixed:-34,lo:-124,hi:-99.2,width:2.85,palette:'#888673',accent:'#9f876d',stone:[.36,.28]},
 {id:'north-alley-east',axis:'x',fixed:-34,lo:-90.8,hi:-44,width:2.85,palette:'#888673',accent:'#9f876d',stone:[.36,.28]},
 {id:'south-alley-west',axis:'x',fixed:34,lo:-124,hi:-99.2,width:2.85,palette:'#8d8370',accent:'#a98260',stone:[.36,.28]},
 {id:'south-alley-east',axis:'x',fixed:34,lo:-90.8,hi:-44,width:2.85,palette:'#8d8370',accent:'#a98260',stone:[.36,.28]}
];
const civicSections=[
 {id:'main-street-full',axis:'x',fixed:0,lo:-128,hi:-55.2,width:8.6,palette:'#918775',accent:'#a98060',stone:[.52,.40]},
 {id:'range-to-plaza-link',axis:'z',fixed:-36,lo:19.9,hi:42.2,width:6.2,palette:'#91867a',accent:'#a98164',stone:[.43,.32]},
 {id:'movers-to-cross-lane',axis:'z',fixed:-95,lo:-45.0,hi:-33.0,width:4.85,palette:'#79817a',accent:'#a88461',stone:[.44,.31]},
 {id:'stable-plaza-approach',axis:'z',fixed:-36,lo:-58.5,hi:-19.9,width:6.2,palette:'#898574',accent:'#a38969',stone:[.43,.33]},
 {id:'civic-plaza',axis:'x',fixed:0,lo:-55.92,hi:-16.08,width:36.32,palette:'#9a907e',accent:'#a47c59',stone:[.92,.65],plaza:true},
 {id:'east-gate-lane',axis:'x',fixed:0,lo:-16.55,hi:-7.8,width:5.34,palette:'#8d8570',accent:'#a98262',stone:[.57,.39]},
];
const vergeLinks=[
 {id:'west-verge-continuation',axis:'x',fixed:0,lo:-150.0,hi:-134.2,width:5.65,palette:'#898675',accent:'#9c815f',stone:[.49,.32]},
 {id:'movers-verge-continuation',axis:'z',fixed:-95,lo:-76.2,hi:-70.4,width:4.85,palette:'#79817a',accent:'#a88461',stone:[.44,.31]},
 {id:'range-verge-continuation',axis:'z',fixed:-36,lo:69.9,hi:77.5,width:5.0,palette:'#91867a',accent:'#a98164',stone:[.43,.32]},
];
// The authored West scene ends at x=3. Do not project paving onto the
// separate East scene before its native context has been loaded.
const remainingLinks=[
 {id:'stable-riding-lane',axis:'z',fixed:-36,lo:-83,hi:-57.5,width:5.6,palette:'#8e8171',accent:'#956d52',stone:[.58,.36]},
 {id:'park-promenade',axis:'z',fixed:-95,lo:31.6,hi:84,width:5.15,palette:'#828579',accent:'#a49976',stone:[.64,.40]},
 {id:'east-threshold-link',axis:'x',fixed:0,lo:-8.1,hi:2.78,width:5.34,palette:'#8d8570',accent:'#a98262',stone:[.57,.39]},
];
// Narrow links stay inside the existing gaps in the seed-31 lot plan.
const crossPassages=[
 {id:'north-service-cut',axis:'x',fixed:-46.49,lo:-126.65,hi:-99.22,width:1.06,palette:'#898271',accent:'#7d7568',stone:[.385,.31]},
 {id:'north-movers-short-link',axis:'x',fixed:-46.48,lo:-90.6,hi:-80.25,width:1.03,palette:'#868677',accent:'#7e7565',stone:[.40,.29]},
 {id:'west-vacant-side-west',axis:'z',fixed:-122.42,lo:7.6,hi:19.24,width:2.07,palette:'#8e8270',accent:'#855d42',stone:[.40,.32]},
 {id:'west-vacant-side-east',axis:'z',fixed:-101.6,lo:5.72,hi:18.75,width:2.05,palette:'#8e8270',accent:'#855d42',stone:[.40,.32]},
 {id:'east-north-gatehouse-return',axis:'z',fixed:-18.39,lo:-18.83,hi:-6.58,width:2.42,palette:'#979184',accent:'#8c765a',stone:[.50,.32]},
 {id:'east-south-gatehouse-return',axis:'z',fixed:-18.39,lo:6.58,hi:18.83,width:2.42,palette:'#979184',accent:'#8c765a',stone:[.50,.32]},
 {id:'south-west-rear-cut',axis:'x',fixed:47.01,lo:-126.72,hi:-114.3,width:.56,palette:'#837768',accent:'#7d6a53',stone:[.32,.26],shoulder:.17},
 {id:'park-row-rear-cut',axis:'x',fixed:48.49,lo:-111.96,hi:-99.2,width:1.03,palette:'#8d8270',accent:'#88795b',stone:[.37,.31]},
];
const stableArcade=[
 {id:'stable-arcade-floor',axis:'x',fixed:-53.14,lo:-27.60,hi:-10.38,width:3.57,palette:'#857565',accent:'#8e7357',stone:[.48,.37],shoulder:.25},
];
const parkLawnLink=[
 {id:'park-lawn-walk',axis:'z',fixed:-95,lo:83.6,hi:96.45,width:4.55,palette:'#888677',accent:'#a09678',stone:[.64,.40]},
];
// Link the existing gate finishes to both public sides of Main Street.
// The cross lane stays open end to end; at the middle, Main Street remains
// the priority surface. All treatment stays on original floor triangles.
const publicFootways=[
 {id:'main-north-footway',axis:'x',fixed:-5.35,lo:-126.0,hi:-55.35,width:1.56,palette:'#999384',accent:'#8b7c63',stone:[.79,.48],shoulder:.17},
 {id:'main-south-footway',axis:'x',fixed:5.35,lo:-126.0,hi:-55.35,width:1.56,palette:'#9c9280',accent:'#8f7d66',stone:[.79,.48],shoulder:.17},
 {id:'movers-cross-north',axis:'z',fixed:-95,lo:-33.7,hi:-6.06,width:4.60,palette:'#838275',accent:'#987f68',stone:[.49,.33],shoulder:.53},
 {id:'park-cross-south',axis:'z',fixed:-95,lo:6.06,hi:32.25,width:4.72,palette:'#878676',accent:'#998368',stone:[.49,.33],shoulder:.53},
];
// Connect original service-ground strips, not guessed building interiors.
// The two narrow ribbons only change the visible floor finish.
const serviceLinks=[
 {id:'north-house-turn',axis:'z',fixed:-54.1,lo:-57.45,hi:-47.72,width:2.26,palette:'#8e8270',accent:'#8d775e',stone:[.46,.31],shoulder:.19},
 {id:'south-rear-range',axis:'x',fixed:48.45,lo:-90.6,hi:-76.32,width:1.38,palette:'#887c6a',accent:'#85735c',stone:[.39,.29],shoulder:.17},
 {id:'south-cross-court',axis:'z',fixed:-62,lo:47.74,hi:58.93,width:2.38,palette:'#8c8473',accent:'#8d795d',stone:[.49,.32],shoulder:.22},
 {id:'east-backwalk-south',axis:'x',fixed:19,lo:-33.42,hi:-9.34,width:1.33,palette:'#8c8a7b',accent:'#8a775c',stone:[.38,.29],shoulder:.16},
 {id:'east-backwalk-north',axis:'x',fixed:-19,lo:-29.68,hi:-9.34,width:1.33,palette:'#8c8a7b',accent:'#8a775c',stone:[.38,.29],shoulder:.16},
 {id:'stable-back-link',axis:'x',fixed:-34.39,lo:-35.15,hi:-11.62,width:2.24,palette:'#8b8274',accent:'#85755d',stone:[.45,.31],shoulder:.21},
];
const rng=k=>{const f=Math.sin(k*39.347+1.28)*78179.461;return f-Math.floor(f);};
const shader=`
 float apronHash(vec2 p){p=fract(p*vec2(.1031,.11369));p+=dot(p,p.yx+21.23);return fract((p.x+p.y)*p.x);}
 float apronNoise(vec2 p){
  vec2 b=floor(p),f=fract(p),u=f*f*(3.-2.*f);
  return mix(mix(apronHash(b),apronHash(b+vec2(1,0)),u.x),mix(apronHash(b+vec2(0,1)),apronHash(b+1.),u.x),u.y);
 }
`;
function finishStreetSurfaces(T,base,layout){
 const memo=new Map(),seen=new Set();
 let applied=0;
 const asColor=c=>'vec3('+new T.Color(c).toArray().map(x=>x.toFixed(5)).join(',')+')';
 const plans=layout.map(f=>{
  const u=f.axis==='x'?'wp.x':'wp.z',v=f.axis==='x'?'wp.z':'wp.x';
  return `
  if(${u}>${f.lo.toFixed(3)}&&${u}<${f.hi.toFixed(3)}&&abs(${v}-(${f.fixed.toFixed(3)}))<${(f.width*.5+(f.shoulder??(f.width<3?.45:1.03))).toFixed(4)}){
   apronAt=vec2(${u}-(${f.lo.toFixed(3)}),${v}-(${f.fixed.toFixed(3)}));
   walkEnd=${(f.hi-f.lo).toFixed(3)};
   roadWidth=${f.width.toFixed(3)};
   shoulder=${(f.shoulder??(f.width<3?.45:1.03)).toFixed(3)};
   pitch=vec2(${f.stone[0].toFixed(3)},${f.stone[1].toFixed(3)});
   paint=${asColor(f.palette)};
   headerPaint=${asColor(f.accent)};
   apronOn=1.; plaz= ${f.plaza?'1.':'0.'};
  }
  `;
 }).join('\n');
 base.traverse(o=>{
  if(!o.isMesh||!o.material||Array.isArray(o.material)||!o.geometry)return;
  o.geometry.computeBoundingBox();
  const bb=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);
  const b=bb.getSize(new T.Vector3());
  if(bb.min.y<-.78||bb.max.y>.43||Math.min(b.x,b.z)<.16||Math.max(b.x,b.z)<1.35)return;
  const m=o.material;
  if(!memo.has(m)){
   const c=m.clone();c.name=m.name+' · Continuous gate paving';
   c.customProgramCacheKey=()=> 'w0b-gate-sett-ground-v2';
   c.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 vWestPave;\n'+s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n vWestPave=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='varying vec3 vWestPave;\n'+shader+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 wp=vWestPave;
    vec2 apronAt=vec2(0.),pitch=vec2(.48,.31);
    float apronOn=0.,roadWidth=1.,shoulder=.5,walkEnd=1.,plaz=0.;
    vec3 paint=vec3(.24),headerPaint=vec3(.24,.19,.12);
    ${plans}
    vec2 p=apronAt,st=p;
    vec3 u=dFdx(wp),v=dFdy(wp);
    float pix=max(length(u),length(v));
    float up=abs(normalize(cross(u,v))).y;
    float edge=roadWidth*.5-abs(p.y);
    st.x+=.015*sin(p.y*11.3+p.x*.9)+.014*sin(p.y*36.0+p.x*1.7);
    st.y+=.015*sin(p.x*8.1+p.y*.9)+.010*sin(p.x*21.2-p.y*3.7);
    vec2 grid=st/pitch;grid.x+=.47*mod(floor(grid.y),2.);
    vec2 c=floor(grid),f=fract(grid);
    vec2 dist=min(f,1.-f)*pitch;
    float side=min(dist.x,dist.y);
    float joint=smoothstep(.009,.028+min(.029,pix*.37),side);
    float grain=(apronNoise(p*136.4)-.5)*.15*(1.-smoothstep(.015,.048,pix));
    vec3 stone=paint*(.76+.41*apronHash(c)+grain)*(.92+.16*apronNoise(p*1.82))*(1.+.15*(1.-smoothstep(.024,.048,side)));
    vec3 grout=mix(stone*.54,vec3(.12,.13,.082),.20*apronNoise(st*22.));
    vec3 body=mix(grout,stone,joint);
    float roadEdge=smoothstep(.025,.049,edge)*(1.-smoothstep(.185,.225,edge));
    float band=(1.-smoothstep(.245,.281,edge))*smoothstep(.171,.20,edge);
    float stoneLip=1.-smoothstep(.442,.49,abs(fract((p.x+.004*sin(p.y*36.))/.62)-.5));
    vec3 trim=headerPaint*(.65+.31*stoneLip+.06*apronNoise(p*28.));
    vec3 road=mix(mix(body,stone*.59,band*.49),trim,roadEdge);
    vec2 flags=st/vec2(.94,.61);flags.x+=.5*mod(floor(flags.y),2.);
    vec2 fs=fract(flags);
    float flagsJoint=smoothstep(.011,.031+min(.023,pix*.28),min(min(fs.x,1.-fs.x)*.94,min(fs.y,1.-fs.y)*.61));
    vec3 flagTint=mix(vec3(.16,.145,.115),vec3(.29,.255,.202),apronHash(floor(flags)));
    vec3 walk=mix(flagTint*.54,flagTint,flagsJoint)*(.84+.19*apronNoise(p*7.7));
    vec3 paved=mix(road,walk,1.-smoothstep(.023,.045,edge));
    // Civic square: a worn ring around the true shaft anchor, not a sticker
    // filling the entire slab. The ordinary flag joints read through it.
    float r=length(wp.xz-vec2(-34.,0.));
    float ring=(1.-smoothstep(.22,.32,abs(r-5.25)))*.63+(1.-smoothstep(.13,.22,abs(r-8.45)))*.43;
    float axis=1.-smoothstep(.16,.23,min(abs(wp.z),abs(wp.x+34.)));
    float step=1.-smoothstep(.58,.74,abs(wp.z));
    vec3 civic=paved*(.92+.13*apronNoise(wp.xz*.72));
    civic=mix(civic,headerPaint*(.66+.19*apronNoise(st*18.))*mix(.69,1.,joint),clamp(ring+.15*axis+.11*step,0.,.81));
    paved=mix(paved,civic,plaz);
    float pavingFade=smoothstep(.0,.12,edge+shoulder)*smoothstep(.02,.47,p.x)*smoothstep(.02,.47,walkEnd-p.x);
    diffuseColor.rgb=mix(diffuseColor.rgb,paved,apronOn*pavingFade*smoothstep(.69,.98,up));
    `);
   };memo.set(m,c);
  }
  o.material=memo.get(m);applied++;seen.add(o.name);
 });
 return {applied,clones:memo.size,nodeCount:seen.size};
}
const coords=(s,u,v)=>s.axis==='x'?[u,s.fixed+v]:[s.fixed+v,u];
function finishGateEdges(T,base){
 const memo=new Map();
 let changed=0;
 base.traverse(o=>{
  if(!o.isMesh)return;
  let a=o,tag='';
  while(a&&a!==base){tag+=' '+a.name.replace(/_/g,' ');a=a.parent;}
  if(!/West.Gate.pier|Town.north.wall|east.south.walls.and.three.gates|LOT.\d+/i.test(tag))return;
  const m=o.material;
  if(!m||Array.isArray(m)||!/stone|sand|lime|plaster|clay/i.test(m.name))return;
  if(!memo.has(m)){
   const c=m.clone();
   c.name=m.name+' · Apron weathering';
   c.customProgramCacheKey=()=> 'west-town-threshold-stone-v1';
   c.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 vApronWallPos;\n'+s.vertexShader.replace('#include <worldpos_vertex>',
     '#include <worldpos_vertex>\n vApronWallPos=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader='varying vec3 vApronWallPos;\n'+shader+s.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     vec3 wp=vApronWallPos;
     vec2 plan=wp.xz;
     float gate=max(max(1.-smoothstep(8.,12.,length(plan-vec2(-36.,60.))),1.-smoothstep(8.,12.,length(plan-vec2(-95.,-60.)))),
                        1.-smoothstep(8.,12.,length(plan-vec2(-128.,0.))));
     float alley=(1.-smoothstep(2.1,4.1,abs(abs(wp.z)-34.)))*smoothstep(-125.,-118.,wp.x)*(1.-smoothstep(-50.,-42.,wp.x));
     float scope=max(gate,alley)*(1.-smoothstep(2.7,4.4,wp.y));
     vec3 dx=dFdx(wp),dy=dFdy(wp);
     vec3 normalA=abs(normalize(cross(dx,dy)));
     vec2 work=vec2(normalA.x>normalA.z?wp.z:wp.x,wp.y);
     float noise=apronNoise(work*4.3)*.19+apronNoise(work*22.)*.12;
     float low=1.-smoothstep(.18,1.51,wp.y+noise);
     float bands=1.-smoothstep(.024,.077,abs(sin((wp.y+noise*.10)*20.9)));
     float flicker=apronNoise(work*113.)*(1.-smoothstep(.013,.042,max(length(dx),length(dy))));
     vec3 worn=diffuseColor.rgb*vec3(.87,.91,.83)*(1.-.34*low+.14*noise-.12*bands*low-.16*flicker);
     diffuseColor.rgb=mix(diffuseColor.rgb,worn,scope*(1.-normalA.y));
     `);
   };
   memo.set(m,c);
  }
  o.material=memo.get(m);changed++;
 });
 return {changed,clones:memo.size};
}
function plantVerge(T,root,floorY){
 const sites=[
  {gate:'west',x:-134.1,z:-5.0,w:1.03},{gate:'west',x:-135.6,z:5.2,w:.92},{gate:'west',x:-138.0,z:-6.3,w:1.2},
  {gate:'movers',x:-99.75,z:-66.3,w:1.21},{gate:'movers',x:-90.1,z:-69.8,w:1.15},{gate:'movers',x:-101,z:-70.8,w:1.01},
  {gate:'range',x:-40.75,z:63.8,w:1.31},{gate:'range',x:-31.25,z:65.8,w:1.14},{gate:'range',x:-32.1,z:69.38,w:.8},
 ];
 const leaves=['#626b49','#767952','#7c7850','#5d6a4a','#8a8057'].map(c=>new T.Color(c));
 const geom=[],colors=[],planted=[];
 const add=(c,...v)=>{for(const p of v){geom.push(...p);colors.push(c.r,c.g,c.b);}};
 for(const [i,l] of sites.entries()){
  const {x,z,w}=l,gy=floorY(x,z);
  if(gy===null||gy>.25||gy<-.09)continue;
  const safe=l.gate==='west'?Math.abs(z):Math.abs(x-(l.gate==='movers'?-95:-36));
  if(safe-w<3.06)continue;
  let leavesCount=0;
  for(let j=0;j<118;j++){
   const k=177+i*1907+j*79,t=j*2.39996,d=Math.sqrt(rng(k))*w;
   const xd=x+Math.cos(t)*d,zd=z+Math.sin(t)*d;
   const y=floorY(xd,zd);if(y===null||y>.29||y<-.095||Math.abs(gy-y)>.14)continue;
   const h=(.035+.40*rng(k+1))*(1.-.55*(d/w)),a=rng(k+2)*Math.PI*2;
   const e=.018+.048*rng(k+3),dx=Math.sin(a)*e,dz=Math.cos(a)*e;
   const trail=[xd+Math.sin(t)*h*.37,y+h*.64,zd+Math.cos(t)*h*.37],tip=[xd+Math.sin(t)*h*.68,y+h,zd+Math.cos(t)*h*.68];
   const L=[trail[0]+dx,trail[1],trail[2]+dz],R=[trail[0]-dx,trail[1],trail[2]-dz];
   const pick=leaves[Math.floor(rng(k+5)*leaves.length)];
   add(pick,[xd,y-.012,zd],L,R,L,tip,R);leavesCount++;
  }
  if(leavesCount)planted.push({gate:l.gate,ground:[x,gy,z],radius:w,blades:leavesCount,offsetFromCenter:+safe.toFixed(3)});
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(geom,3))
  .setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
 const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.99}));
 mesh.name='Low verge planting outside the gate approaches';mesh.castShadow=false;mesh.receiveShadow=true;root.add(mesh);
 return planted;
}
export function renovateApproaches({T,scene,base,floorY,civic=false,outer=false,remaining=false,passages=false,stableCourt=false,parkLawns=false,footways=false,serviceRoutes=false}){
 const layout=outer?[...sections,...civicSections,...vergeLinks,...(remaining?remainingLinks:[]),...(passages?crossPassages:[]),...(stableCourt?stableArcade:[]),...(parkLawns?parkLawnLink:[]),...(footways?publicFootways:[]),...(serviceRoutes?serviceLinks:[])]:civic?[...sections,...civicSections]:sections;
 const root=new T.Group();root.name='Breadth wave 1: three gate approaches and two rear lanes';
 const proof={surfaceOnly:true,sections:[],geometryOverlayM:0,routeSamples:0,gaps:0};
 for(const s of layout){
  let gaps=0,min=Infinity,max=-Infinity;
  for(let k=0;k<33;k++)for(const drift of [-.42,0,.42]){
   const [x,z]=coords(s,T.MathUtils.lerp(s.lo,s.hi,k/32),drift);
   proof.routeSamples++;
   const g=floorY(x,z);
   if(g===null)gaps++;else{min=Math.min(min,g);max=Math.max(max,g);}
  }
  proof.gaps+=gaps;
  proof.sections.push({id:s.id,axis:s.axis,center:s.fixed,span:[s.lo,s.hi],width:s.width,baseY:[min,max],gaps});
 }
 if(base)proof.streetMaterials=finishStreetSurfaces(T,base,layout);
 if(base)proof.thresholdStone=finishGateEdges(T,base);
 proof.verge=plantVerge(T,root,floorY);
 scene.add(root);return proof;
}
