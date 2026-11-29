import * as T from '../../forge-yard/node_modules/three/build/three.module.js';
import {writeFileSync} from 'node:fs';
// Geometry kept in authoring coordinates: right +X, up +Z, face -Y.
const meshes=[];
const palette={steel:[.070,.078,.086,.77,.59],edge:[.151,.156,.160,.76,.48],black:[.041,.052,.056,.23,.68],rust:[.31,.074,.039,.04,.87],seam:[.172,.036,.019,.02,.92],bone:[.54,.49,.38,.34,.49],leather:[.122,.068,.046,.05,.77],gold:[.33,.19,.087,.73,.35],glow:[.04,.24,.28,.26,.34]};
const A={root:[0,0,0],pelvis:[0,.015,1.04],chest:[0,.005,1.37],neck:[0,.015,1.69],head:[0,0,1.77], upperL:[.255,.014,1.575],foreL:[.352,-.02,1.29],handL:[.396,-.101,1.064],upperR:[-.255,.014,1.575],foreR:[-.34,-.015,1.29],handR:[-.39,-.095,1.059],thighL:[.102,.012,1.04],shinL:[.137,-.035,.635],footL:[.156,.022,.147],thighR:[-.102,.012,1.04],shinR:[-.135,-.035,.635],footR:[-.156,.022,.147],apron:[0,-.138,1.075]};
function surface(name,bone,mat,nu,nv,p){
 const pts=[],tri=[];
 nu=Math.max(8,Math.round(nu*.75)); nv=Math.max(2,Math.round(nv*.67));
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)pts.push(...p(i/nu,j/nv));
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){let a=j*(nu+1)+i,b=a+nu+1;tri.push(a,a+1,b,b,a+1,b+1);}
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pts,3));
 g.setIndex(tri);g.computeVertexNormals();
 meshes.push({name,bone,mat,vertices:Array.from(g.attributes.position.array),triangles:tri});
}
const mix=(a,b,t)=>a+(b-a)*t, lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t)), sin=Math.sin,cos=Math.cos,TAU=Math.PI*2;
function rings(name,bone,mat,rows,start=0,end=TAU,n=40,ripple=0){
 surface(name,bone,mat,n,(rows.length-1)*3,(u,v)=>{
   const t=v*(rows.length-1),i=Math.min(Math.floor(t),rows.length-2),[x,y,z,rx,ry]=lerp(rows[i],rows[i+1],t-i), a=mix(start,end,u);
   return [x+rx*sin(a)*(1+ripple*cos(a*7+v*2)),y-ry*cos(a),z];
 });
}
function limb(name,bone,mat,from,to,profile,start=0,end=TAU,n=32){
 const a=new T.Vector3(...from),b=new T.Vector3(...to);
 const axis=new T.Vector3().subVectors(b,a).normalize();
 const side=new T.Vector3().crossVectors(new T.Vector3(0,1,0),axis).normalize(), face=new T.Vector3().crossVectors(axis,side);
 surface(name,bone,mat,n,(profile.length-1)*3,(u,v)=>{
 const k=v*(profile.length-1),i=Math.min(Math.floor(k),profile.length-2),[t,w,d]=lerp(profile[i],profile[i+1],k-i), q=mix(start,end,u);
 return a.clone().lerp(b,t).addScaledVector(side,w*sin(q)).addScaledVector(face,-d*cos(q)).toArray();
 });
}
const blob=(n,b,m,x,y,z,w,d,h)=>rings(n,b,m,[[x,y,z-h,.001,.001],[x,y,z-h*.83,w*.54,d*.54],[x,y,z-h*.47,w*.86,d*.86],[x,y,z,w,d],[x,y,z+h*.47,w*.86,d*.86],[x,y,z+h*.83,w*.54,d*.54],[x,y,z+h,.001,.001]]);
rings('fitted coat waist','pelvis','black',[[0,.022,.947,.128,.087],[0,.024,.99,.167,.106],[0,.026,1.09,.154,.109],[0,.027,1.18,.137,.111]]);
rings('tailored chest','chest','black',[[0,.03,1.075,.141,.107],[0,.033,1.24,.156,.115],[0,.032,1.39,.184,.13],[0,.025,1.51,.215,.113],[0,.017,1.6,.20,.093],[0,.019,1.66,.101,.069]]);
// Shaped sheet metal: a shallow center crease, dropped scallop and two
// independently generated rolled edges. No geometry from the hull build.
const breastRows=[[.133,.118,1.144],[.154,.137,1.219],[.188,.146,1.378],[.213,.131,1.486],[.181,.102,1.551],[.123,.085,1.598]];
function breast(u,v,offset=0){
 const t=v*(breastRows.length-1),i=Math.min(Math.floor(t),breastRows.length-2);
 const [w,d,h]=lerp(breastRows[i],breastRows[i+1],t-i);
 const a=mix(-1.33,1.33,u)+.022*sin(v*12), x=w*sin(a);
 const shoulderCut=.045*v**4*sin(a)**2;
 const scallop=.030*(1-v)**5*cos(a*2);
 const crease=.014*(sin(Math.PI*v)**.75)*Math.exp(-Math.abs(x+.013)/.045);
 const planish=.0026*sin(53*x+17*h)*sin(38*h-11*x);
 return [x,.006-d*cos(a)-crease+planish-offset,h-shoulderCut-scallop];
}
surface('planished and creased breastplate','chest','steel',54,46,breast);
for(const side of [0,1])surface('rolled outer chest lip '+side,'chest','edge',10,44,(u,v)=>{
 const a=side===0?.010+.038*u:.990-.038*u;
 return breast(a,v,.001+.004*sin(Math.PI*u));
});
surface('scalloped lower chest lip','chest','edge',54,6,(u,v)=>breast(u,.012+.058*v,.001+.003*sin(Math.PI*v)));
for(let j=0;j<3;j++){let z=1.14+j*.045;rings('overlapping abdominal lame '+j,'pelvis',j===2?'edge':'steel',[[0,.016,z,.142,.113],[0,.015,z+.01,.151,.123],[0,.014,z+.04,.147,.118]],-1.2,1.2);}
rings('leather belt','pelvis','leather',[[0,.018,1.063,.162,.123],[0,.018,1.072,.167,.128],[0,.02,1.115,.162,.126],[0,.021,1.124,.158,.121]]);
blob('cast belt buckle','pelvis','gold',0,-.119,1.096,.035,.014,.025);
blob('black buckle insert','pelvis','black',0,-.131,1.095,.021,.005,.012);
rings('quilted throat','neck','black',[[0,.022,1.566,.092,.079],[0,.021,1.62,.087,.077],[0,.013,1.7,.062,.065],[0,.012,1.76,.057,.052]]);
for(let i=0;i<4;i++){let z=1.63+i*.019;rings('throat rolled hem '+i,'neck','steel',[[0,.011,z,.075-i*.004,.083-i*.003],[0,.011,z+.003,.077-i*.004,.087-i*.003],[0,.011,z+.006,.073-i*.004,.082-i*.003]],-1.2,1.2);}
blob('shrouded head','head','black',0,.009,1.803,.1,.086,.139);
rings('hood drape','head','black',[[0,.041,1.648,.081,.074],[0,.036,1.69,.108,.091],[0,.021,1.75,.115,.106],[0,.015,1.836,.111,.115],[0,.02,1.913,.085,.092],[0,.029,1.961,.033,.043],[0,.032,1.975,.001,.001]],.95,TAU-.95,44,.04);
rings('hood crown fold','head','steel',[[0,.013,1.866,.107,.106],[0,.013,1.90,.092,.112],[0,.014,1.936,.071,.094],[0,.023,1.962,.047,.071],[0,.029,1.977,.005,.009]],-.98,1.09,28,.045);
// Continuous curved surfaces with an actual horizontal opening in the
// mask geometry. The dark shrouded head is behind that opening. The cheek
// return deepens the outer silhouette without borrowing the hull mesh.
const maskSections=[
 [1.721,.055,.103],[1.759,.081,.115],[1.802,.098,.128],
 [1.849,.101,.129],[1.892,.080,.115],[1.923,.055,.089],[1.937,.028,.072]
];
function maskXYZ(point,a,off=0){
 const [z,w,d]=point, corner=sin(a)*sin(a),ridge=.009*Math.exp(-Math.abs(a)/.21);
 return [w*sin(a),-.011-(d+off)*cos(a)-ridge,z+.022*corner];
}
function maskSurface(name,mat,profile,limit,off=0){
 surface(name,'head',mat,46,profile.length*4,(u,v)=>{
  const q=v*(profile.length-1),i=Math.min(Math.floor(q),profile.length-2);
  return maskXYZ(lerp(profile[i],profile[i+1],q-i),mix(-limit,limit,u),off);
 });
}
maskSurface('Ivory fired mask lower shell','bone',maskSections.slice(0,3),1.29);
maskSurface('Ivory fired mask raised brow','bone',maskSections.slice(3),1.26);
maskSurface('Forged upper lip over exposed visor','edge',[[1.843,.102,.127],[1.849,.103,.132],[1.855,.104,.133]],1.26,.003);
maskSurface('Lower edge below open visor','steel',[[1.795,.099,.126],[1.803,.100,.131],[1.810,.099,.129]],1.24,.003);
for(const side of [-1,1]){
 surface('Rolled outer cheek return '+side,'head','steel',14,25,(u,v)=>{
  const q=v*4.72,i=Math.min(Math.floor(q),maskSections.length-2);
  return maskXYZ(lerp(maskSections[i],maskSections[i+1],q-i),side*mix(1.19,1.67,u),-.001+.007*sin(Math.PI*u));
 });
 blob('Eye behind the visor edge','head','glow',side*.034,-.132,1.829,.017,.003,.0024);
 for(let j=0;j<3;j++) surface('Cheek draw slot '+side+'-'+j,'head','black',13,5,(u,v)=>{
  const a=side*mix(.33+.08*j,.90+.05*j,u);
  return maskXYZ([1.749+.014*j+.005*v,.075+.006*j,.111+.006*j],a,.0015);
 });
}
// Separate cut panels with pleats that start at a pinned gathering and
// broaden toward an anisotropic, bias-cut edge. The front still moves on
// the apron bone; side and back returns remain on the pelvis.
function makeDrape(name,bone,mat,{width,length,flare,y,z,x=0,shear=0,depth=.037,angle=1}){
 const shape=(u,v)=>{
  const q=2*u-1;
  const side=q*width*(.72+flare*v)+shear*v*v;
  const fold=(.67*sin(9*u+2.1*v)+.26*sin(19*u+1.45*v)+.07*sin(37*u+v))*(.23+.77*v);
  const lower=length*(.91+.21*q-.24*q*q)+.025*sin(u*16);
  return [x+side,y+(.041*q*q-.037*v+depth*fold)*angle,z-v*lower-.017*sin(u*9)*v*v];
 };
 surface(name,bone,mat,42,27,shape);
 for(const side of [0,1])surface(name+' | turned selvedge '+side,bone,'seam',8,24,(u,v)=>{
  const q=side===0?.032*u:1-.032*u, p=shape(q,v);
  return [p[0],p[1]-.002-.004*sin(Math.PI*u),p[2]];
 });
 surface(name+' | folded bottom',bone,'seam',42,4,(u,v)=>{
  const p=shape(u,.964+.036*v);return[p[0],p[1]-.002-.005*sin(Math.PI*v),p[2]];
 });
}
makeDrape('Long oxide apron','apron','rust',{width:.139,length:.635,flare:.52,y:-.144,z:1.085,x:.028,shear:-.067,depth:.054});
makeDrape('Left doubled side panel','pelvis','seam',{width:.096,length:.476,flare:.62,y:-.061,z:1.093,x:.155,shear:.053,depth:.041});
makeDrape('Right oxblood wrap panel','pelvis','rust',{width:.096,length:.481,flare:.59,y:-.041,z:1.085,x:-.168,shear:-.063});
makeDrape('Back folded coat hem','pelvis','seam',{width:.196,length:.46,flare:.37,y:.116,z:1.087,shear:.051,angle:-1});
// Asymmetric shoulder wrap. Sections follow an elliptic body contour;
// the side and back go around the shoulder instead of ending at its front.
function woolMantle(u,v){
 const a=mix(-.24,3.78,u),half=sin(Math.PI*u)**.8;
 const fold=.58*sin(17*u+2.2*v)*half+.34*sin(31*u+2*v)*half;
 const shoulder=Math.exp(-(((u-.46)/.20)**2));
 const radius=(v**.78)*(.090+.115*half+.100*shoulder);
 const x=(-.101-radius)*sin(a)-.018*u*v-.007*fold;
 const y=.018-(.105+v*(.088+.034*half))*cos(a)+.010*fold*v;
 const z=1.644-.028*u+.039*shoulder-(v**(1+.88*shoulder))*(.100+.108*shoulder)-.022*fold*(.2+.8*v);
 return [x,y,z];
}
surface('Wrapped rust mantle from throat to shoulder back','chest','rust',62,27,woolMantle);
surface('Turned bound shoulder hem','chest','seam',60,5,(u,v)=>{
 const p=woolMantle(u,.945+.055*v),a=mix(-.24,3.78,u),d=.003+.003*sin(Math.PI*v);
 return [p[0]-d*sin(a),p[1]-d*cos(a),p[2]];
});
surface('Reverse mantle binding','chest','seam',54,5,(u,v)=>{
 const p=woolMantle(u,.85+.15*v),a=mix(-.24,3.78,u);
 return[p[0]+.006*sin(a),p[1]+.006*cos(a),p[2]-.004];
});
for(const depth of [.16,.36,.63]){
 surface('Turned diagonal wool ridge '+depth,'chest','rust',48,4,(u,v)=>{
   const t=.08+.87*u, p=woolMantle(t,depth+v*.038+.026*sin(u*3.6)),a=mix(-.24,3.78,t);
   const l=.001+.004*sin(Math.PI*v)*sin(Math.PI*u);
   return[p[0]-l*sin(a),p[1]-l*cos(a),p[2]+.001];
 });
}
blob('Clasp below left throat fold','chest','gold',-.034,-.137,1.579,.020,.011,.022);
surface('crossed leather baldric','chest','leather',10,40,(u,v)=>{
 const x=mix(-.071,.119,v)+(u-.5)*.038,z=mix(1.434,1.100,v)+(u-.5)*.018;
 return[x,-(.169+.021*sin(Math.PI*v))+.43*x*x-.004*sin(Math.PI*u),z];
});
for(const dir of [1,-1]){
const s=dir>0?'L':'R',U=A['upper'+s],E=A['fore'+s],H=A['hand'+s],Q=A['thigh'+s],K=A['shin'+s],F=A['foot'+s];
limb('upper sleeve '+s,'upper'+s,'black',U,E,dir>0?[[0,.051,.06],[.1,.078,.084],[.46,.074,.076],[.87,.059,.063],[1,.055,.059]]:
 [[0,.041,.046],[.14,.053,.053],[.46,.063,.062],[.87,.059,.063],[1,.055,.059]]);
if(dir>0)limb('slate upper arm defense '+s,'upper'+s,'steel',U,E,[[.23,.074,.086],[.31,.079,.091],[.64,.069,.079],[.85,.053,.064]],-1.35,1.35);
for(let j=0;j<(dir===1?3:0);j++){
 const x=U[0]+dir*(.025+j*.026),z=U[2]+.043-j*.044,w=.121-j*.01;
 rings('laminated sculpted pauldron '+s+j,'upper'+s,'steel',[[x,.023,z-.055,w*.88,.11],[x,.022,z-.046,w,.124],[x-dir*.015,.027,z+.007,w*.93,.101],[x-dir*.025,.029,z+.053,w*.57,.073],[x-dir*.046,.029,z+.071,.019,.029]],-1.63,1.63,38);
}
// Leave one shoulder weighted by fabric, so the layered steel on the
// opposite side is a readable silhouette instead of symmetrical bands.
blob('elbow articulating pad '+s,'fore'+s,'steel',E[0],E[1]-.029,E[2],.06,.061,.073);
limb('forearm gauntlet '+s,'fore'+s,'leather',E,H,[[0,.046,.05],[.24,.058,.063],[.75,.046,.052],[1,.036,.043]]);
limb('pressed main bracer '+s,'fore'+s,'steel',E,H,[[.18,.046,.061],[.29,.067,.077],[.48,.064,.080],[.71,.052,.068],[.80,.044,.058]],-1.46,1.46,36);
limb('rolled bracer wrist plate '+s,'fore'+s,'steel',E,H,[[.70,.044,.056],[.75,.054,.066],[.83,.052,.063],[.89,.043,.053]],-1.36,1.36,30);
limb('hand-rubbed bracer bevel '+s,'fore'+s,'edge',E,H,[[.25,.056,.071],[.29,.069,.079],[.32,.067,.080]],-1.35,1.35,30);
limb('cuff braid '+s,'fore'+s,'gold',E,H,[[.81,.046,.055],[.84,.047,.056],[.87,.045,.054]]);
// Sewn gauntlet: slightly squared palm back, tapered around a diagonal
// knuckle row, with the thumb swung out from a shallower inside edge.
rings('gauntlet | sewn palm '+s,'hand'+s,'leather',[
 [H[0]+dir*.006,H[1]-.008,H[2]-.084,.0006,.0006],
 [H[0]+dir*.006,H[1]-.008,H[2]-.081,.023,.017],
 [H[0]+dir*.004,H[1]-.010,H[2]-.066,.037,.025],
 [H[0],H[1]-.012,H[2]-.041,.040,.026],
 [H[0],H[1]-.007,H[2]-.018,.035,.025],
 [H[0],H[1]-.003,H[2]+.009,.024,.021],
 [H[0],H[1]-.003,H[2]+.011,.0006,.0006]]);
for(let j=0;j<4;j++){
 const p=[-.029,-.010,.010,.028][j], reach=[.050,.056,.051,.041][j], x=H[0]+dir*p, y=H[1]-.010, z=H[2]-.059+p*.28;
 const a=[x,y,z], b=[x+dir*.002,y-.014,z-reach*.71], c=[x+dir*.004,y-.033,z-reach];
 limb('sewn proximal glove fold '+s+j,'hand'+s,'leather',a,b,[[0,.0095,.012],[.3,.011,.012],[.76,.0105,.011],[1,.009,.010]],0,TAU,14);
 limb('turned glove fingertip '+s+j,'hand'+s,'leather',b,c,[[0,.009,.010],[.56,.008,.008],[.83,.006,.007],[1,.002,.002]],0,TAU,12);
}
surface('stitched dorsal leather saddle '+s,'hand'+s,'black',16,15,(u,v)=>{
 const q=u*2-1,x=H[0]+dir*q*(.026+.012*sin(Math.PI*v));
 return [x,H[1]+.013+.004*sin(Math.PI*v)-.013*q*q,H[2]-.014-.059*v+.005*q*v];
});
limb('offset opposing thumb '+s,'hand'+s,'leather',[H[0]-dir*.022,H[1]-.015,H[2]-.025],[H[0]-dir*.054,H[1]-.042,H[2]-.065],[[0,.012,.015],[.3,.014,.015],[.73,.012,.012],[1,.008,.008]],0,TAU,16);
limb('turned thumb pad '+s,'hand'+s,'leather',[H[0]-dir*.054,H[1]-.042,H[2]-.065],[H[0]-dir*.049,H[1]-.061,H[2]-.071],[[0,.009,.010],[.64,.008,.008],[1,.002,.002]],0,TAU,12);
limb('tailored trousers '+s,'thigh'+s,'black',Q,K,[[0,.081,.086],[.23,.086,.093],[.57,.073,.077],[.92,.057,.064],[1,.054,.059]]);
limb('tapered thigh steel '+s,'thigh'+s,'steel',Q,K,[[.15,.079,.099],[.24,.089,.11],[.52,.079,.094],[.81,.059,.074]],-1.45,1.45);
for(const f of [.33,.53])limb('thigh lame rim '+s+f,'thigh'+s,'edge',Q,K,[[f,.08,.102],[f+.013,.081,.104]],-1.23,1.23);
// Rather than a solid knee bubble, forge an open-backed shell with a
// recessed trough and a pointed side wing. These are separate runtime surfaces.
function legCop(u,v,off=0){
 const a=mix(-1.45,1.45,u);
 const x=dir*(.067+.008*sin(Math.PI*v))*sin(a);
 const crease=(.013+.005*sin(Math.PI*v))*Math.exp(-12*a*a);
 return [K[0]+x,K[1]-.014-(.097+.015*sin(Math.PI*v)+off)*cos(a)-crease,
   K[2]-.079+.158*v+.034*v*v*sin(a)**2+.021*x*dir];
}
surface('pressed center knee cop '+s,'shin'+s,'steel',33,25,legCop);
surface('rolled upper knee flange '+s,'shin'+s,'edge',32,6,(u,v)=>legCop(u,.93+.07*v,.001+.004*sin(Math.PI*v)));
surface('rolled lower knee flange '+s,'shin'+s,'edge',32,6,(u,v)=>legCop(u,.07*v,.001+.004*sin(Math.PI*v)));
surface('pointed lateral cop wing '+s,'shin'+s,'black',23,19,(u,v)=>{
 const a=.57+1.14*u, notch=sin(Math.PI*u);
 return [K[0]+dir*(.020+.071*sin(a)),-.037-.096*cos(a)-.006*notch,
   K[2]-.071+.118*v+(v>.5?1:-1)*notch*.020*Math.abs(v-.5)*2];
});
for(const v of [.23,.75]){
 const [x,y,z]=legCop(.77,v,.011);
 blob('flattened cop rivet '+s+v,'shin'+s,'gold',x,y,z,.005,.004,.005);
}
limb('padded calf '+s,'shin'+s,'leather',K,F,[[0,.056,.06],[.18,.065,.075],[.47,.064,.074],[.72,.047,.06],[1,.041,.054]]);
limb('fluted tapered greave '+s,'shin'+s,'steel',K,F,[[.07,.058,.069],[.16,.069,.083],[.43,.067,.086],[.73,.049,.068],[.92,.046,.062]],-1.48,1.48);
limb('convex shin keel '+s,'shin'+s,'edge',K,F,[[.2,.057,.087],[.41,.057,.094],[.73,.041,.074],[.86,.037,.063]],-.22,.22,14);
rings('formed boot and heel '+s,'foot'+s,'leather',[[F[0],-.044,.014,.056,.117],[F[0],-.051,.025,.06,.122],[F[0],-.048,.059,.061,.122],[F[0],-.041,.085,.055,.109],[F[0],-.009,.11,.05,.077],[F[0],.018,.161,.046,.058],[F[0],.02,.176,.042,.055]]);
rings('stitched thick outsole '+s,'foot'+s,'black',[[F[0],-.049,.002,.055,.119],[F[0],-.048,.013,.062,.125],[F[0],-.05,.03,.061,.123]]);
rings('burnished toe guard '+s,'foot'+s,'steel',[[F[0],-.055,.046,.06,.117],[F[0],-.055,.072,.057,.115],[F[0],-.059,.093,.044,.085]],-1.03,1.03,28);
}
// The presentation rig points its hands along their positive bone axis.
for (const m of meshes) if (/^hand[LR]$/.test(m.bone)) {
 const [,y,z]=A[m.bone];
 for(let i=0;i<m.vertices.length;i+=3) {m.vertices[i+1]=2*y-m.vertices[i+1];m.vertices[i+2]=2*z-m.vertices[i+2];}
}
// Material variation travels with the generated surface; no image or
// scene-specific lighting is baked. Edge patina and folded cloth dye
// are distinct fields in the same fixed rest-space coordinate system.
for (const m of meshes) {
 const [r,g,b]=palette[m.mat]; const c=[];
 const wool=m.mat==='rust'||m.mat==='seam';
 const metal=m.mat==='steel'||m.mat==='edge'||m.mat==='bone'||m.mat==='gold';
 for(let i=0;i<m.vertices.length;i+=3) {
   const [x,y,z]=m.vertices.slice(i,i+3);
   const drift=.56*sin(24*x+7*y-9*z)+.29*sin(19*y+21*z)+.15*sin(49*x-26*y+73*z);
   const rub=(.5+.5*cos(57*x+24*y-33*z))**11*(.60+.40*sin(21*z+14*y)**2);
   const heightWear=Math.max(0,1-z/1.15);
   const f=wool? .83+.20*drift+.13*heightWear : metal? .76+.19*drift+.32*rub : .92+.13*drift;
   const red=wool? .016*heightWear : metal? .008*rub : 0;
   c.push(Math.min(1,r*f+red),Math.min(1,g*f),Math.min(1,b*f),1);
 }
 m.colors=c;
}
writeFileSync(process.argv[2]||'/tmp/runtime-executioner.json',JSON.stringify({palette,anchors:A,meshes}));
