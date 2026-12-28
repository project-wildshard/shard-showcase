import * as T from 'three';
const host=document.querySelector('#scene'),R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
R.setPixelRatio(Math.min(devicePixelRatio,1.65));R.setClearColor(0x29313d);R.outputColorSpace=T.SRGBColorSpace;host.append(R.domElement);
const S=new T.Scene(),C=new T.PerspectiveCamera(33,1,.1,14),H=new T.Group();S.add(H);
const key=new T.DirectionalLight(0xffe4b8,1.35), fill=new T.HemisphereLight(0xc2d9ea,0x785764,1.55),rim=new T.DirectionalLight(0x94b9d9,.42);
key.position.set(-2,3,4);rim.position.set(2,2,-3);S.add(key,fill,rim);
const palette={skin:0xd9a58a,shadow:0xb57968,ear:0xb47765,navy:0x263654,indigo:0x394d76,edge:0x778aa5,lining:0x1a2336,ivory:0xe9d6b5,ivoryD:0xaa8e77,brass:0xb78c4d,rust:0x984634,russet:0xc17350,slate:0x273142,sole:0x171b23,ink:0x362a34,hair:0x222638,hairD:0x30364b,hairL:0x3a445b,streak:0xcac7b8};
const grad=new T.DataTexture(new Uint8Array([79,155,219,255]),4,1,T.RedFormat);grad.needsUpdate=true;grad.minFilter=grad.magFilter=T.NearestFilter;
const M={}; const toon=(c)=>new T.MeshToonMaterial({color:c,gradientMap:grad,side:T.DoubleSide});const flat=(color)=>new T.MeshBasicMaterial({color,side:T.DoubleSide}); for(const [k,v] of Object.entries(palette))M[k]=toon(v);
const faceUniforms={smoothMode:{value:0},l:{value:new T.Vector3(-.55,.60,.67).normalize()},lit:{value:new T.Color(0xe9b593)},shade:{value:new T.Color(0xb97d71)},warm:{value:new T.Color(0xd39483)}};
M.face=new T.ShaderMaterial({side:T.DoubleSide,uniforms:faceUniforms,vertexShader:`
varying vec3 po; varying vec3 no;
void main(){ po=position; no=normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }
`,fragmentShader:`
uniform float smoothMode; uniform vec3 l,lit,shade,warm; varying vec3 po; varying vec3 no;
void main(){vec3 n=normalize(vec3(po.x*6.5,(po.y-1.77)*2.2,max(.1,no.z)*.60+0.30));
float v=dot(n,l);float side=sign(l.x);float artist=side*po.x*4.0+(po.y-1.73)*.35+(po.z-.065)*2.4;
float grad=mix(v,artist,.36);float f=mix(smoothstep(.175,.204,grad),smoothstep(-.10,.82,dot(normalize(no),l)),smoothMode);vec3 a=mix(shade,lit,f);
float blush=exp(-pow((abs(po.x)-.064)/.037,2.)-pow((po.y-1.732)/.032,2.));a=mix(a,warm,blush*.15);
if(no.z<-.05)a=mix(a,shade,smoothstep(.03,.60,-no.z));gl_FragColor=vec4(a,1.);
#include <colorspace_fragment>
}
`});
function add(g,m,p=H){let o=new T.Mesh(g,typeof m==='string'?M[m]:m);p.add(o);return o}
function V(x,y,z){return new T.Vector3(x,y,z);}
function mesh(p,ind){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ind);g.computeVertexNormals();return g}
function loft(rows,N,m,p=H,fn=null){
 const xyz=[],i=[]; for(let j=0;j<rows.length;j++){const [x,y,z,a,b]=rows[j];for(let k=0;k<N;k++){
  let q=k*2*Math.PI/N;let vx=x+a*Math.sin(q),vz=z+b*Math.cos(q);let w=fn?fn(vx,y,vz,q,j):[vx,y,vz];xyz.push(...w);
 }}
 for(let r=0;r<rows.length-1;r++)for(let k=0;k<N;k++){let a=r*N+k,b=r*N+(k+1)%N;i.push(a,b,a+N,b,b+N,a+N);}
 for(let k=1;k<N-1;k++){let o=(rows.length-1)*N;i.push(0,k+1,k,o,o+k,o+k+1)}
 return add(mesh(xyz,i),m,p);
}
function line(pts,r,m,p=H){return add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(x=>V(...x))),Math.max(5,pts.length*4),r,5,false),m,p)}
function shape(points,z,m,p=H){const s=new T.Shape();for(let i=0;i<points.length;i++) i?s.lineTo(...points[i]):s.moveTo(...points[i]);s.closePath();let G=new T.ShapeGeometry(s);if(typeof z!=='function'){let a=add(G,m,p);a.position.z=z;return a}let r=[],raw=G.toNonIndexed().getAttribute('position');const mid=(a,b)=>a.map((v,i)=>(v+b[i])/2);function cut(a,b,c,n){if(n===0){for(const [x,y] of [a,b,c])r.push(x,y,z(x,y));return}const d=mid(a,b),e=mid(b,c),f=mid(c,a);cut(a,d,f,n-1);cut(d,b,e,n-1);cut(f,e,c,n-1);cut(d,e,f,n-1)}for(let i=0;i<raw.count;i+=3)cut([raw.getX(i),raw.getY(i)],[raw.getX(i+1),raw.getY(i+1)],[raw.getX(i+2),raw.getY(i+2)],3);G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(r,3));G.computeVertexNormals();return add(G,m,p)}
const chestRows=[[1.124,-.004,.145,.109],[1.213,-.012,.141,.110],[1.317,-.018,.174,.115],[1.422,-.021,.214,.116],[1.492,-.012,.202,.104],[1.537,-.004,.086,.069]];
function jacketZ(x,y,d=.004){for(let i=0;i<chestRows.length-1;i++){let a=chestRows[i],b=chestRows[i+1];if(y>=a[0]&&y<=b[0]){let f=(y-a[0])/(b[0]-a[0]),[_,z,w,h]=a.map((v,j)=>v+(b[j]-v)*f);return z+h*Math.sqrt(Math.max(.03,1-(x/w)**2))+d}}return .102+d}
function coatLine(p,r,m){return line(p.map(([x,y])=>[x,y,jacketZ(x,y,.006)]),r,m,body);}

function ellipse(x,y,z,a,b,d,m,p=H){const o=add(new T.SphereGeometry(1,20,12),m,p);o.position.set(x,y,z);o.scale.set(a,b,d);return o}
const head=new T.Group();head.position.set(0,1.69,0);H.add(head);
const rawHead=[
[0,1.638,.025,.034,.037],[0,1.653,.019,.059,.065],[0,1.678,.012,.088,.087],[0,1.710,.008,.105,.101],
[0,1.742,.004,.115,.103],[0,1.775,.000,.114,.104],[0,1.808,-.008,.112,.108],
[0,1.842,-.015,.105,.102],[0,1.875,-.019,.087,.090],[0,1.900,-.017,.059,.065],[0,1.917,-.018,.012,.019]];
function profile(y){for(let j=0;j<rawHead.length-1;j++){const a=rawHead[j],b=rawHead[j+1];if(y>=a[1]&&y<=b[1]){let f=(y-a[1])/(b[1]-a[1]);return a.map((e,k)=>e+(b[k]-e)*f)}}return y<rawHead[0][1]?rawHead[0]:rawHead.at(-1)}
function bump(x,y){return .024*Math.exp(-((x/.020)**2)-(((y-1.729)/.024)**2))+.008*Math.exp(-((x/.032)**2)-(((y-1.686)/.022)**2))-.010*Math.exp(-(((Math.abs(x)-.047)/.024)**2)-(((y-1.766)/.021)**2));}
function faceZ(x,y){let [,,z,a,b]=profile(y);return z+b*Math.sqrt(Math.max(0,1-(x/a)**2))+bump(x,y)}
let tr=[];for(let j=0;j<rawHead.length-1;j++){const a=rawHead[j],b=rawHead[j+1];for(let k=0;k<4;k++){let f=k/4;tr.push(a.map((e,i)=>e+(b[i]-e)*f))}}tr.push(rawHead.at(-1));
const skull=loft(tr,84,'face',head,(x,y,z,q)=>[x,y,z+bump(x,y)*Math.max(0,Math.cos(q))**2]);skull.position.y=-1.69;
function feature(pts,m,depth=.002){const g=new T.Shape();g.moveTo(...pts[0]);for(const q of pts.slice(1))g.lineTo(...q);g.closePath();let raw=new T.ShapeGeometry(g,10).toNonIndexed().getAttribute('position'),r=[];const mid=(a,b)=>a.map((t,i)=>(t+b[i])/2);function cut(a,b,c,n){if(n===0){for(const [x,y] of [a,b,c])r.push(x,y,faceZ(x,y)+depth);return;}const d=mid(a,b),e=mid(b,c),f=mid(c,a);cut(a,d,f,n-1);cut(d,b,e,n-1);cut(f,e,c,n-1);cut(d,e,f,n-1);};for(let i=0;i<raw.count;i+=3)cut([raw.getX(i),raw.getY(i)],[raw.getX(i+1),raw.getY(i+1)],[raw.getX(i+2),raw.getY(i+2)],2);let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(r,3));geo.computeVertexNormals();let a=add(geo,m,head);a.position.y=-1.69;return a}
function fline(pts,r,m,depth=.002){let a=line(pts.map(([x,y])=>[x,y,faceZ(x,y)+depth]),r,m,head);a.position.y=-1.69;return a}
const Ink=flat(0x402e3a),EyeWhite=flat(0xece1c7),Pup=flat(0x392c26),Glint=flat(0xffedd3);const irises=[];
for(let s of [-1,1]){
 const q=pts=>pts.map(([x,y])=>[s*x,y]),y=1.773;
 feature(q([[.013,y-.005],[.027,y+.007],[.047,y+.011],[.068,y+.010],[.086,y+.005],[.074,y-.007],[.056,y-.010],[.033,y-.010]]),Ink,.005);
 feature(q([[.018,y-.004],[.031,y+.005],[.048,y+.008],[.064,y+.006],[.079,y+.003],[.069,y-.006],[.054,y-.008],[.033,y-.007]]),EyeWhite,.007);
 const g=new T.Group(),ex=s*.049;g.position.set(ex,y-1.69-.001,faceZ(ex,y)+.008);g.rotation.y=s*.26;head.add(g);irises.push(g);
 ellipse(0,0,0,.012,.0096,.0018,flat(0x75472d),g);ellipse(.0002,-.001,.0011,.0096,.0082,.0014,flat(0xc88738),g);ellipse(.0002,.000,.0024,.0043,.0065,.0011,Pup,g);ellipse(-.0034,.0038,.0034,.0030,.0026,.0014,Glint,g);
 fline(q([[.016,1.767],[.032,1.782],[.052,1.784],[.070,1.782],[.085,1.778]]),.0015,Ink,.008);
 feature(q([[.019,1.801],[.039,1.811],[.063,1.813],[.087,1.807],[.079,1.802],[.050,1.805],[.023,1.796]]),flat(0x4d3a40),.0033);
 const ee=ellipse(s*.107,.042,-.004,.019,.034,.021,'skin',head);ee.rotation.z=s*-.21;
 const ef=ellipse(s*.117,.042,.009,.009,.020,.008,'ear',head);ef.rotation.z=s*-.22;
}
fline([[-.013,1.715],[-.008,1.709],[.002,1.709],[.010,1.711]],.0012,flat(0x8c5c57),.0015);
fline([[-.028,1.681],[-.014,1.681],[-.005,1.683],[.004,1.682],[.014,1.682],[.027,1.685]],.0014,flat(0x815255),.0014);
fline([[-.012,1.676],[.004,1.675],[.015,1.678]],.0009,flat(0xe4a493),.0014);
const hair=new T.Group();head.add(hair);hair.position.y=-1.69;
const cap=loft([[0,1.733,-.025,.110,.110],[0,1.781,-.032,.125,.121],[0,1.834,-.024,.132,.125],[0,1.883,-.018,.109,.118],[0,1.928,-.018,.067,.084],[0,1.943,-.023,.012,.018]],52,'hair',hair,(x,y,z,a,j)=>{
 if(j<3&&Math.cos(a)>.42){let h=(.085-.020*j)*(Math.cos(a)-.42)/.58;y+=h;z-=.024*Math.cos(a);}
 if(j===0){y-=.010*(1-Math.cos(a));z+=.020*Math.max(0,-Math.cos(a));x*=.95;}return [x,y,z]});
function blade(points,width,depth,mat){
 const c=new T.CatmullRomCurve3(points.map(a=>V(...a)));const p=[],idx=[],N=12,K=19;
 for(let j=0;j<K;j++){let u=j/(K-1),q=c.getPoint(u),tan=c.getTangent(u);let side=new T.Vector3(tan.y,-tan.x,0).normalize(),n=new T.Vector3().crossVectors(tan,side).normalize();let f=(.65+.55*Math.sin(u*Math.PI))*Math.pow(1-u,.75)+.015;
 for(let k=0;k<N;k++){let a=2*Math.PI*k/N;let z=q.clone().addScaledVector(side,width*f*Math.cos(a)).addScaledVector(n,depth*f*(.85*Math.sin(a)+.13*Math.sin(2*a)));p.push(z.x,z.y,z.z)}}
 for(let j=0;j<K-1;j++)for(let k=0;k<N;k++){let a=j*N+k,b=j*N+(k+1)%N;idx.push(a,b,a+N,b,b+N,a+N)}
 return add(mesh(p,idx),mat,hair);
}
const locks=[
[[[-.036,1.923,-.064],[-.072,1.929,.018],[-.110,1.882,.081],[-.114,1.779,.062]],.037,.025,'hairD'],
[[[-.008,1.939,-.061],[-.024,1.947,.028],[-.071,1.888,.096],[-.098,1.799,.094]],.036,.025,'hair'],
[[[.041,1.930,-.037],[.023,1.935,.049],[-.019,1.875,.118],[-.045,1.774,.112]],.034,.023,'hairL'],
[[[.067,1.912,-.050],[.061,1.932,.040],[.035,1.884,.118],[.005,1.809,.125]],.030,.024,'hairD'],
[[[.076,1.889,-.056],[.097,1.904,.027],[.080,1.868,.106],[.055,1.802,.125]],.033,.024,'hair'],
[[[.080,1.889,.029],[.091,1.904,.081],[.072,1.869,.133],[.038,1.819,.137]],.012,.011,'streak'],
[[[.094,1.880,-.051],[.131,1.864,.024],[.121,1.825,.047],[.109,1.771,.070]],.027,.016,'hairD'],
[[[-.087,1.886,-.075],[-.126,1.852,-.046],[-.118,1.790,-.027],[-.095,1.735,-.037]],.022,.019,'hair'],
[[[.074,1.914,-.089],[.112,1.883,-.091],[.108,1.816,-.102],[.064,1.756,-.121]],.028,.022,'hairD']];
for(const a of locks)blade(...a);
loft([[0,1.496,0,.066,.061],[0,1.548,0,.064,.057],[0,1.616,0,.069,.059],[0,1.688,.008,.064,.053]],40,'skin');
const body=new T.Group();H.add(body);
loft([[0,.994,0,.136,.090],[0,1.060,-.006,.146,.104],[0,1.148,-.006,.132,.092],[0,1.283,-.020,.153,.081],[0,1.418,-.021,.193,.093],[0,1.488,-.017,.175,.077],[0,1.527,-.010,.075,.054]],48,'lining',body);
loft([[0,1.124,-.004,.145,.109],[0,1.213,-.012,.141,.110],[0,1.317,-.018,.174,.115],[0,1.422,-.021,.214,.116],[0,1.492,-.012,.202,.104],[0,1.537,-.004,.086,.069]],64,'indigo',body,(x,y,z,q,j)=>[x,y+(j===0?.024*Math.sin(q*2):0),z]);
loft([[0,1.13,0,.148,.112],[0,1.154,-.006,.146,.113],[0,1.175,-.010,.145,.112]],42,'navy',body);
loft([[0,1.486,-.006,.101,.080],[0,1.531,-.001,.082,.069],[0,1.582,0,.076,.067],[0,1.606,.002,.076,.068]],48,'ivory',body,(x,y,z,q,j)=>[x,y-(j>1?.020*Math.max(0,Math.cos(q)):0),z]);
loft([[0,1.577,.001,.076,.067],[0,1.593,.002,.076,.070]],48,'ivoryD',body,(x,y,z,q,j)=>[x,y-.020*Math.max(0,Math.cos(q)),z]);
shape([[-.074,1.495],[-.040,1.480],[-.015,1.433],[.007,1.479],[.079,1.498],[.051,1.436],[.012,1.375],[-.034,1.426]],(x,y)=>jacketZ(x,y),'ivory',body);
coatLine([[-.081,1.507],[-.070,1.478],[-.046,1.451],[-.004,1.409],[.034,1.441]],.0028,'ivoryD');
coatLine([[.047,1.494],[.092,1.461],[.090,1.364],[.080,1.263],[.071,1.162]],.0035,'edge');
for(const [x,y,z,r] of [[.054,1.440,.132,.019],[.077,1.378,.109,.010],[.078,1.318,.112,.010]]){
 const a=add(new T.TorusGeometry(r,r*.12,6,16),M.brass,body);a.position.set(x,y,jacketZ(x,y,.008));a.rotation.y=3*x;a.scale.y=.80;
 ellipse(x,y,jacketZ(x,y,.006),r*.65,r*.55,.003,'lining',body);
}
for(let d of [-1,1]){
 line([[d*.175,1.475,.058],[d*.194,1.431,.061],[d*.170,1.372,.072],[d*.151,1.310,.081]],.003,'navy',body);
 const pivot=new T.Group();pivot.position.set(d*.197,1.445,-.007);body.add(pivot);
 let sleeve=loft([[d*.285,1.010,-.001,.053,.054],[d*.281,1.077,-.009,.054,.055],[d*.254,1.203,-.020,.072,.077],[d*.235,1.329,-.015,.078,.078],[d*.201,1.419,-.009,.089,.086],[d*.189,1.464,-.008,.075,.071]],32,'navy',pivot);
 function rel(o){o.position.set(-d*.197,-1.445,.007);return o}sleeve=rel(sleeve);
 rel(loft([[d*.286,.990,.001,.054,.056],[d*.284,1.024,-.001,.055,.057],[d*.282,1.054,-.005,.056,.058]],32,'ivory',pivot));
 rel(line([[d*.271,1.030,.050],[d*.252,1.183,.055],[d*.243,1.291,.061],[d*.205,1.431,.077]],.003,'edge',pivot));
 rel(loft([[d*.294,.886,.022,.028,.018],[d*.294,.919,.014,.035,.024],[d*.288,.959,.009,.039,.030],[d*.286,1.004,.000,.035,.033]],28,'skin',pivot));
 for(let j=0;j<3;j++)rel(ellipse(d*(.278+.013*j),.887-.005*j,.026,.009,.028-.002*j,.013,'skin',pivot));
 rel(ellipse(d*.263,.935,.030,.011,.027,.013,'skin',pivot));
 if(d===-1){for(let k=0;k<4;k++)rel(line([[d*.261,1.288+.017*k,.055],[d*.242,1.300+.017*k,.067],[d*.225,1.296+.017*k,.059]],.004,k===0?'brass':'edge',pivot));}
 pivot.name='arm'+d;
}
loft([[0,1.022,.001,.148,.105],[0,1.054,-.002,.145,.106],[0,1.105,-.002,.153,.113],[0,1.143,-.004,.148,.106]],52,'rust',body,(x,y,z,q,j)=>[x,y+.014*Math.sin(q+1),z]);
line([[-.135,1.102,.051],[-.100,1.077,.087],[-.015,1.072,.116],[.084,1.078,.099],[.135,1.099,.052]],.0029,'russet',body);
let sash=shape([[.078,1.124],[.146,1.105],[.162,1.018],[.179,.891],[.171,.833],[.119,.869],[.100,1.013]],.082,'rust',body);
line([[.105,1.115,.087],[.125,1.020,.085],[.151,.883,.085]],.0034,'russet',body);
ellipse(.121,1.091,.099,.020,.015,.019,'brass',body);
for(const d of [-1,1]){
 const x=d*.075;
 loft([[x*1.36,.128,.011,.043,.048],[x*1.28,.234,.004,.052,.060],[x*1.22,.462,.008,.060,.067],[x*1.12,.594,-.001,.067,.076],[x,.818,-.003,.074,.087],[x*.96,.990,-.014,.077,.094],[x*.89,1.048,-.008,.073,.092]],36,'slate',body,(x,y,z,q,j)=>[x,y,z+.003*Math.cos(4*q+j*.7)]);
 line([[x*.98,1.017,.074],[x*1.09,.847,.085],[x*1.22,.590,.074],[x*1.26,.362,.063],[x*1.33,.207,.056]],.0032,'navy',body);
 const pocket=shape([[x-.036,.950],[x+.027,.970],[x+.038,.887],[x+.028,.849],[x-.031,.870]],.072,'lining',body);
 line([[x-.031,.952,.077],[x+.024,.969,.077],[x+.032,.914,.079]],.002,'edge',body);
 loft([[x*1.40,.040,.043,.055,.106],[x*1.40,.068,.039,.058,.107],[x*1.36,.103,.038,.055,.103],[x*1.29,.151,.009,.049,.063],[x*1.28,.244,.002,.055,.059]],36,'lining',body);
 loft([[x*1.40,.034,.043,.057,.109],[x*1.40,.052,.043,.058,.109],[x*1.40,.061,.043,.058,.109]],36,'sole',body);
 loft([[x*1.28,.213,.004,.055,.060],[x*1.28,.232,.004,.057,.065],[x*1.28,.253,.004,.058,.064]],32,'navy',body);
 for(let k=0;k<3;k++){line([[x*1.32-.020,.132+.018*k,.083-.003*k],[x*1.32,.127+.018*k,.091-.003*k],[x*1.32+.021,.135+.018*k,.083-.003*k]],.003,'brass',body);}
}
const base=add(new T.CircleGeometry(.79,80),flat(0x3b444c));base.rotation.x=-Math.PI/2;base.position.y=.020;
const disk=add(new T.RingGeometry(.688,.695,80),flat(0x868987));disk.rotation.x=-Math.PI/2;disk.position.set(0,.021,0);
const aim=V(0,1.68,0);let yaw=0,dist=1.26,cy=1.72,view='front',pose=false,light=false,dirty=true;const views={front:[0,1.18,1.70,1.70],quarter:[.70,1.27,1.73,1.69],side:[1.43,1.25,1.71,1.69],full:[.22,4.0,1.23,1.00]};
function apply(v){view=v;[yaw,dist,cy,aim.y]=views[v];document.querySelectorAll('[data-view]').forEach(e=>e.classList.toggle('active',e.dataset.view===v));dirty=true}
function wind(v){pose=v;head.rotation.set(v?.045:0,v?-.18:0,v?-.035:0);body.children.find(x=>x.name==='arm-1').rotation.z=v?-.28:0;body.children.find(x=>x.name==='arm1').rotation.z=v?.11:0;sash.rotation.z=v?.11:0;iGaze(v);dirty=true}
function iGaze(v){irises.forEach((i,n)=>i.position.x=(n===0?-.049:.049)+(v?.0018:0));}
const alt=new Map(), origin=new Map(); function smoother(f){faceUniforms.smoothMode.value=f?1:0; H.traverse(o=>{if(!o.isMesh)return;if(!origin.has(o))origin.set(o,o.material);const m=origin.get(o);if(!m.isMeshToonMaterial)return;if(!alt.has(m))alt.set(m,new T.MeshLambertMaterial({color:m.color,side:m.side}));o.material=f?alt.get(m):m;});dirty=true;}
function relight(){light=!light;faceUniforms.l.value.set(light?.8:-.55,.6,.67).normalize();key.position.x=light?2:-2;dirty=true}
document.querySelectorAll('[data-view]').forEach(e=>e.onclick=()=>apply(e.dataset.view));document.querySelector('#pose').onclick=()=>wind(!pose);document.querySelector('#look').onclick=relight;
let sh=false;document.querySelector('#shade').onclick=()=>{sh=!sh;smoother(sh)};let drag=null;R.domElement.onpointerdown=e=>{drag=e.clientX;R.domElement.setPointerCapture(e.pointerId)};R.domElement.onpointermove=e=>{if(drag===null)return;yaw+=(e.clientX-drag)*.009;drag=e.clientX;dirty=true;};R.domElement.onpointerup=()=>drag=null;
function fit(){R.setSize(host.clientWidth,host.clientHeight);C.aspect=host.clientWidth/host.clientHeight;C.updateProjectionMatrix();dirty=true}
window.addEventListener('resize',fit);fit();let q=new URL(location.href).searchParams;apply(Object.hasOwn(views,q.get('view'))?q.get('view'):'quarter');if(q.get('pose')==='wind')wind(true);if(q.get('shade')==='smooth')smoother(true);
function render(){if(dirty){C.position.set(Math.sin(yaw)*dist,cy,Math.cos(yaw)*dist);C.lookAt(aim);R.render(S,C);dirty=false}requestAnimationFrame(render)}render();
window.__courier={setView:apply,pose:wind,light:relight,shade:smoother,stats:()=>({renderer:R.domElement.getContext('webgl2')?.getParameter(0x1F02),view,pose,triangles:R.info.render.triangles,calls:R.info.render.calls,origin:'new procedural meshes, no imported character assets'})};document.body.dataset.ready='true';
