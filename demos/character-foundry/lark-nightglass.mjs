// Nightglass: authored in millimetres, an independent continuous cranial, maxillary and
// mandibular surface. The eyes articulate in shaped lenticular apertures. No imported portrait.
import * as T from 'three';
const {sin,cos,exp,sqrt,abs,PI,pow}=Math,TAU=2*PI,sat=x=>Math.max(0,Math.min(1,x)),cl=T.MathUtils.clamp;
const lerp=(a,b,t)=>a+(b-a)*t,g=(x,c,w)=>exp(-(((x-c)/w)**2)),bell=(x,y,a,b,c,d)=>g(x,a,c)*g(y,b,d);
const smooth=(a,b,v)=>T.MathUtils.smoothstep(v,a,b);
const rows=[// y / half width / facial front / rear extremity (all relative to rig head pivot)
 [-83,.6,62,61],[-81,13,69,44],[-77,25,73,24],[-71,36,73.2,9],[-63,44,75,-9],[-54,51,77.0,-27],[-47,55,78.2,-40],[-33,62,79,-57],[-18,69,80,-70],[-3,73,80,-80],[12,73.5,76,-88],[26,74.5,78,-94],[43,77.8,80,-99],[60,78,78,-99],[76,73,71,-97],[90,63,60,-85],[103,46,42,-69],[112,26,23,-48],[116,.5,-11,-12]
];
function profile(y,k){let j=1;while(j<rows.length-1&&rows[j][0]<y)j++;const a=rows[j-1],b=rows[j],c=rows[Math.max(0,j-2)],d=rows[Math.min(rows.length-1,j+1)];const t=sat((y-a[0])/(b[0]-a[0])),h=b[0]-a[0],m=h*(b[k]-c[k])/(b[0]-c[0]),n=h*(d[k]-a[k])/(d[0]-a[0]);return (2*t**3-3*t*t+1)*a[k]+(t**3-2*t*t+t)*m+(-2*t**3+3*t*t)*b[k]+(t**3-t*t)*n;}
function forms(x,y){let a=abs(x),v=(i,j,w,h)=>bell(a,y,i,j,w,h);
 const u=cl(x/22.4,-1,1),[lt,lm,lb]=lipstick(u),soft=1-smooth(15,23.4,a);
 const periX=(a-31)/15,arch=eyeY(cl(periX,-1,1)),orb=1-smooth(.60,1.11,abs(periX));
 const labialCenter=g(x,-.9,8.8),tubercle=g(a,5.6,3.8),commissure=g(a,20.0,5.1)*g(y,lm,4.0);
 // Twin philtral peaks support the tubercle; the two lower lobes merge centrally.
 const width=1-smooth(13.4,23.0,a),top=(lm+lt)*.5,bottom=(lm+lb)*.5;
 const lips=soft*((1.26+.55*tubercle+.26*labialCenter)*g(y,top,2.45)
 +(1.41+.59*g(a,6.9,7.8))*g(y,bottom-.41,3.05)-.49*width*g(y,lm,1.05))
 -.73*commissure+.44*v(12,-41.5,12.8,10)-.47*v(0,-52.9,15.7,2.72);
 const lowerOrbital=orb*(.78*g(y,arch[1]-1.6,2.45)-.46*g(y,arch[1]-6.4,3.5));
 const upperFold=orb*(-.37*g(y,arch[0]+3.48,1.1)+.48*g(y,arch[0]+6.0,2.9));
 return lips+lowerOrbital+upperFold+4*v(40,-11,24,25)-1.5*v(42,-42,21,21)-2.3*v(32,13,22,15)+2*v(29,28,20,11)
 +5.5*v(0,4.5,9.0,25)+6.35*v(0,-10.2,8.2,15.9)+6.0*v(0,-17.1,7.4,6.35)+3.17*v(10.2,-21.3,5.7,5.7)
 -.94*v(7.75,-23.8,3.7,1.8)+1.94*v(0,-23.8,3.1,5.1)-.75*v(0,-28.6,8.4,4.1)
 +.79*v(4.6+(y+33)*-.099,-33.9,2.58,7.45)-.40*v(0,-34.8,3.6,7.6)-.58*v(0,-59,17,5.1)
 +.48*v(0,-70,21,10.1)+1.8*v(0,-41,21,13);
}
function zAt(x,y){const w=profile(y,1),f=profile(y,2),r=profile(y,3),q=sqrt(Math.max(0,1-(x/w)**2));return (f+r)/2+(f-r)/2*q**.86+forms(x,y)*smooth(0,.57,q);}
function surface(parent,name,nu,nv,fn,mat){const p=[],uv=[],idx=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){p.push(...fn(i/nu,j/nv).map(k=>k*.001));uv.push(i/nu,j/nv);}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){let a=j*(nu+1)+i;idx.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1);}const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(p,3));geom.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geom.setIndex(idx);geom.computeVertexNormals();const mesh=new T.Mesh(geom,mat);mesh.name='Nightglass / '+name;mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;}
function mat(c,r=.59){return new T.MeshStandardMaterial({color:c,roughness:r,metalness:0,side:T.DoubleSide});}
function sph(group,name,c,x,y,z,rx,ry,rz,az=0){let o=new T.Mesh(new T.SphereGeometry(1,24,20),c);o.name='Nightglass / '+name;o.position.set(x*.001,y*.001,z*.001);o.scale.set(rx*.001,ry*.001,rz*.001);o.rotation.z=az;group.add(o);return o;}
function lipstick(u){const a=abs(u),t=Math.max(0,1-u*u)**.72,s=-44.8+1.12*a**1.65+.30*g(a,.36,.19)-.18*g(a,0,.20)+.20*u;
 return [s+t*(3.77+1.04*g(a,.27,.19)-.65*g(a,0,.20)),s,s-t*(5.37-.58*a)];}
function eyeY(t,blink=0){const c=10.65+1.55*t+.13*t*t-.38*g(t,-.80,.26), lens=Math.max(0,1-t*t)**.55;
 const cut=1-.24*t, upper=(4.91-.76*t)*lens*cut,lower=(3.21+.28*t)*lens*(1+.25*t);
 const shut=c-1.36*lens;
 return [lerp(c+upper,shut,blink),lerp(c-lower,shut,blink) ];}
const eyeZ=(x,y,t,v)=>{
 const ws=cl(Math.max(0,1-t*t),0,1);
 // The thicker outer shell and corneal dome sit inside one continuous orbital rim.
 const arc=1.94*ws**.73*sqrt(Math.max(0,1-.51*(2*v-1)**2));
 const innerNotch=.51*g(t,-.87,.085),upperTangent=.11*g(t,.36,.44)*g(v,.76,.25);
 return zAt(x,y)+.12+arc+upperTangent-innerNotch;
};
function pigment(base){
 const m=new T.MeshPhysicalMaterial({color:base,roughness:.65,metalness:0,side:T.DoubleSide,ior:1.39,specularIntensity:.57,clearcoat:.12,clearcoatRoughness:.43,envMapIntensity:.92});
 let atlas=null;if(typeof document!=='undefined'){atlas=new T.TextureLoader().load(new URL('./assets/reference-face-albedo.webp',import.meta.url).href);atlas.colorSpace=T.NoColorSpace;atlas.wrapS=atlas.wrapT=T.ClampToEdgeWrapping;m.addEventListener('dispose',()=>atlas.dispose());}
m.customProgramCacheKey=()=>'nightglass-skin-v1';
 m.onBeforeCompile=s=>{s.uniforms.ngTissue={value:atlas};s.vertexShader='varying vec3 ngP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n ngP=position*1000.;');s.fragmentShader='uniform sampler2D ngTissue; varying vec3 ngP; float ngB(vec2 p,vec2 c,vec2 w){vec2 q=(p-c)/w;return exp(-dot(q,q));}\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 q=vec2(abs(ngP.x),ngP.y);float fr=smoothstep(24.,56.,ngP.z);
 float flush=ngB(q,vec2(46.,-12.),vec2(19.,12.))+.4*ngB(q,vec2(2.,-19.),vec2(10.,8.));
 diffuseColor.rgb*=mix(vec3(1.),vec3(1.065,.78,.78),fr*flush*.62);
 float lid=ngB(q,vec2(32.,16.),vec2(15.,7.));diffuseColor.rgb*=mix(vec3(1.),vec3(.74,.52,.55),fr*lid*.24);
 float nose=ngB(q,vec2(8.,-24.1),vec2(2.65,1.26));diffuseColor.rgb*=1.-.24*fr*nose;
 float ph=ngB(q,vec2(7.,-53.5),vec2(15.,2.2));diffuseColor.rgb*=1.-.045*fr*ph;
 float a=clamp(q.x/22.4,0.,1.),v=pow(max(0.,1.-a*a),.72),seam=-44.8+1.12*pow(a,1.65)+.30*exp(-pow(abs((a-.36)/.19),2.))-.18*exp(-pow(a/.20,2.))+.20*clamp(ngP.x/22.4,-1.,1.);
 float top=seam+v*(3.77+1.04*exp(-pow(abs((a-.27)/.19),2.))-.65*exp(-pow(a/.20,2.)));
 float bot=seam-v*(5.37-.58*a);float verm=fr*(1.-smoothstep(18.8,23.,q.x))*smoothstep(bot-1.9,bot+.8,q.y)*(1.-smoothstep(top-.9,top+1.39,q.y));
 float up=smoothstep(seam-1.,seam+1.,q.y);
 float lgrain=.022*sin(4.49*(ngP.x+.33*q.y)+1.17*sin(ngP.x*.73))*(1.-smoothstep(.23,.89,length(fwidth(ngP.xy))));
 diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.05,.53,.58),vec3(.85,.39,.45),up),verm*(.77+lgrain));
 diffuseColor.rgb*=1.-.17*fr*ngB(q,vec2(20.9,-45.1),vec2(3.0,2.4));
 diffuseColor.rgb*=1.-.32*fr*exp(-pow(abs((q.y-seam)/(.38+.30*v)),2.))*(1.-smoothstep(16.,24.,q.x));
 float browX=clamp((q.x-13.)/40.,0.,1.),by=25.7+4.9*sin(3.14159*browX*.97)-2.2*browX;
 float bw=(2.3-.9*browX)*pow(max(.001,sin(3.14159*browX)),.38);
 float softB=exp(-pow(abs(q.y-by)/(bw+.5),2.8))*smoothstep(13.,16.,q.x)*(1.-smoothstep(50.,54.,q.x));
 float sha=.65+.09*cos((q.x-.62*q.y)*9.16+sin(q.x*.81))+.07*cos((q.x-.38*q.y)*2.9);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.067,.037,.034),fr*softB*sha);
 float et=clamp((q.x-31.)/15.,-1.,1.),amp=pow(max(0.,1.-et*et),.55),baseY=10.65+1.55*et+.13*et*et-.38*exp(-pow(abs((et+.80)/.26),2.));
 float lineY=baseY+4.05*(1.-.24*et)*amp,lowerY=baseY-2.63*(1.+.25*et)*amp;
 float under=fr*ngB(q,vec2(34.,lowerY-1.8),vec2(13.,1.25));
 diffuseColor.rgb*=mix(vec3(1.),vec3(.94,.79,.78),under*.39);
 float periorbit=fr*ngB(q,vec2(34.,14.6),vec2(18.,8.5));diffuseColor.rgb*=mix(vec3(1.),vec3(.91,.73,.74),periorbit*.63);
 float fold=fr*exp(-pow(abs((q.y-lineY-2.65)/.8),2.))*exp(-pow(abs((q.x-35.)/13.),2.));
 diffuseColor.rgb*=mix(vec3(1.),vec3(.79,.65,.64),fold*.64);
 // Re-use the bundled CC0 atlas strictly as a high-pass tissue-frequency sample. Anatomical
 // contours/complexion stay original; avoid importing the old eye, brow, nose and mouth.
 vec2 donor=vec2((318.+ngP.x*1.14)/640.,(204.-ngP.y*.88)/342.);
 vec2 uv=vec2(donor.y,donor.x);vec2 texel=vec2(1./521.,1./975.);
 float sm=dot(texture2D(ngTissue,uv).rgb,vec3(.28,.54,.18)),bg=0.;
 for(int k=0;k<6;k++){float a=float(k)*1.04719755;bg+=dot(texture2D(ngTissue,uv+texel*vec2(cos(a),sin(a))*4.).rgb,vec3(.28,.54,.18))/6.;}
 float tissue=clamp((sm-bg)*2.5,-.065,.065);
 float mask=smoothstep(21.,39.,q.x)*smoothstep(-54.,-36.,q.y)*(1.-smoothstep(21.,39.,q.y));
 diffuseColor.rgb*=1.+tissue*fr*(.24+.65*mask)*(1.-smoothstep(.25,1.3,length(fwidth(ngP.xy))));
 float pore=fract(sin(dot(floor(ngP.xy*4.),vec2(13.1,61.7)))*4378.3);diffuseColor.rgb*=1.+(pore-.5)*.018*(1.-smoothstep(.1,.85,length(fwidth(ngP.xy))));
 `);};return m;
}
function hairMaterial(color,fringe=false){const m=new T.MeshPhysicalMaterial({color,roughness:.61,metalness:0,specularIntensity:.27,envMapIntensity:.39,side:T.DoubleSide,anisotropy:.14,anisotropyRotation:Math.PI/2,sheen:.065,sheenRoughness:.8,sheenColor:0x493b39});m.customProgramCacheKey=()=>'nightglass-striated-groom-v2:'+fringe; if(fringe){m.alphaTest=.48;m.alphaToCoverage=true;}
m.onBeforeCompile=s=>{s.vertexShader='varying vec2 ngH;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n ngH=uv;');s.fragmentShader='varying vec2 ngH;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float a=ngH.x+.032*sin(ngH.y*3.44+ngH.x*6.2831853)+.01*ngH.y;float w=fwidth(a);
float fine=sin(a*1241.+.38*sin(a*94.))*.24*(1.-smoothstep(.001,.006,w))+.11*sin(a*385.)*(1.-smoothstep(.004,.02,w))+.18*sin(a*53.+ngH.y*3.);
diffuseColor.rgb*=1.+fine;
${fringe?`
 float lane=.5+.5*cos(6.2831853*a*293.);
 float falloff=.008+.021*lane+.011*smoothstep(-.1,1.,sin(a*357.));
 float edgeAA=max(fwidth(ngH.y),.009);
 diffuseColor.a*=smoothstep(falloff-edgeAA,falloff+edgeAA,ngH.y);
`:''}`);};return m;}
function swept(parent,name,points,radius,material){const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));return surface(parent,name,16,40,(u,v)=>{const c=curve.getPoint(v),h=curve.getTangent(v),axis=new T.Vector3(1,0,0).addScaledVector(h,-h.x).normalize(),other=new T.Vector3().crossVectors(axis,h).normalize(),[wide,thick]=radius(v),a=u*TAU;
return c.addScaledVector(axis,wide*cos(a)).addScaledVector(other,thick*sin(a)).toArray();},material);}
export function nightglass(p,tone,hue=0,eyeTone=0x65472e,groom=true,bind=null,lowTie=false,skyLoop=false){
 const skin=pigment(tone);
 const scalp=(u,v)=>{let a=(u-.5)*TAU,y=lerp(-82.99,115.99,v),x=sin(a)*profile(y,1),z=cos(a)>=0?zAt(x,y):(profile(y,2)+profile(y,3))/2+(profile(y,2)-profile(y,3))/2*cos(a);return [x,y,z];};
 // Redistribute existing longitude samples toward the face (the cranium
 // under hair needs fewer); the denser lips do not increase triangle cost.
 const facialRows=(u,v)=>{const a=(u-.5)*TAU;return scalp(.5+(a-.40*sin(a))/TAU,v);};
 surface(p,'new head | malar to mandible',144,115,facialRows,skin);
 if(bind){
   // Keep the shared collar-edge indices, not the rejected face. This boundary is
   // explicitly matched by the wardrobe's body seam solver during head motion.
   const src=bind.positions,org=bind.indices,uses=new Map(),corners=new Set();
   const edge=(a,b)=>{const key=Math.min(a,b)*src.length+Math.max(a,b);uses.set(key,(uses.get(key)??0)+1);};
   for(let k=0;k<org.length;k+=3){const [a,b,c]=org.subarray(k,k+3);edge(a,b);edge(b,c);edge(c,a);}
   for(const [key,count] of uses)if(count===1){const i=Math.floor(key/src.length),j=key%src.length;
    if(src[3*i+1]<-.103)corners.add(i);if(src[3*j+1]<-.103)corners.add(j);
   }
   const angle=i=>Math.atan2(src[i*3],src[i*3+2]+.038);
   const rim=[...corners].sort((a,b)=>angle(a)-angle(b)),rings=[rim],meshData=[...src],indices=[];
   if(rim.length>2)for(let n=1;n<=22;n++){
    const row=[],v=n/22,curve=1-(1-v)**2.1;
    for(const i of rim){
     const theta=angle(i),c=cos(theta),sx=sin(theta),p=Math.max(0,c),rear=Math.max(0,-c);
     const tx=.0315*sx,tz=.004+.038*p-.054*rear,ty=-.056-.020*p+.026*rear;
     const fold=Math.sin(Math.PI*v),rib=.0030*fold*g(Math.abs(sx),.63,.22);
     row.push(meshData.length/3);
     meshData.push(lerp(src[3*i],tx,curve)+sx*rib,lerp(src[3*i+1],ty,v),lerp(src[3*i+2],tz,curve)+c*rib);
    }
    const prior=rings[n-1];for(let k=0;k<rim.length;k++){
     const j=(k+1)%rim.length;indices.push(prior[k],prior[j],row[k],prior[j],row[j],row[k]);
    }
    rings.push(row);
   }
   if(!indices.length)indices.push(...org);
   const geometry=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(meshData,3)).setIndex(indices);
   const rest=new Float32Array(meshData),shape=geometry.attributes.position,mask=new Map();
   for(const i of indices)if(!mask.has(i))mask.set(i,1-smooth(-.109,-.064,rest[3*i+1]));
   geometry.setAttribute('nailBed',new T.Float32BufferAttribute(new Float32Array(shape.count),1));
   geometry.computeVertexNormals();p.userData.neckSurface=geometry;
   const neck=new T.Mesh(geometry,bind.material??mat(tone));neck.name='Nightglass / common neck seam';neck.receiveShadow=true;neck.castShadow=true;p.add(neck);
   const a=new T.Vector3(),identity=new T.Quaternion(),inv=new T.Quaternion(),wt=new T.Quaternion(),previous=new T.Quaternion();
   p.userData.softNeckJoin=true;
   p.userData.fitNeck=()=>{
    if(abs(previous.dot(p.quaternion))>1-.00000015)return;
    previous.copy(p.quaternion);inv.copy(previous).invert();
    for(const [i,w] of mask)if(w>0){
     wt.copy(identity).slerp(inv,w);a.fromArray(rest,i*3).applyQuaternion(wt);shape.setXYZ(i,a.x,a.y,a.z);
    }
    shape.needsUpdate=true;geometry.computeVertexNormals();
   };

 }else surface(p,'neck to jaw',52,18,(u,v)=>{const a=u*TAU,y=lerp(-148,-42,v),w=lerp(42.3,33,v)+4*(1-v)**5;return [w*sin(a),y,-25-3*v+lerp(40,37,v)*cos(a)];},mat(tone));
 const lids=[],gazes=[],hColors=[0x2f2223,0x54403a,0x62463c,0x3c303b,0x62534b],hc=hColors[hue%hColors.length]??hColors[0],browMat=mat(hc,.74);
 for(const side of [-1,1]){
  const ear=mat(tone);sph(p,'pinna fold',ear,side*70,-.5,-8,7,16,10,-side*.14);
   surface(p,'scapha and helix',46,11,(u,v)=>{const a=u*TAU,q=.56+.44*v,y=-.7+16.2*q*cos(a),z=-7.5+9.2*q*sin(a)-2.3*q*cos(a),x=side*(73.5+2.8*sin(v*PI)+.7*q*cos(a));return [x,y,z];},ear);
  const c=new T.Color(eyeTone||0x65472e);const oc=new T.MeshPhysicalMaterial({color:0xe6dcd1,roughness:.47,clearcoat:.16,clearcoatRoughness:.36,ior:1.47,specularIntensity:.30,envMapIntensity:.53,side:T.DoubleSide}),gaze=new T.Vector2();gazes.push(gaze);oc.customProgramCacheKey=()=>'nightglass-ocular-v2';
  oc.onBeforeCompile=s=>{s.uniforms.ngEyeSide={value:side};s.uniforms.ngIris={value:c};s.uniforms.ngLook={value:gaze};s.vertexShader='varying float eyeYmm; varying vec2 ngE;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nngE=uv;eyeYmm=position.y*1000.;');s.fragmentShader='varying float eyeYmm; varying vec2 ngE;uniform vec3 ngIris;uniform vec2 ngLook; uniform float ngEyeSide;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float t=ngE.x*2.-1.;float sc=pow(max(0.,1.-t*t),.55);
 vec2 q=vec2(15.0*t,eyeYmm-10.65)-ngLook;
 q.y-=.22;q*=.91;float r=length(q);float ang=atan(q.y,q.x);
 float fibres=sin(47.*ang+r*2.)*.09+sin(69.*ang-r*3.)*.045;
 vec3 iris=ngIris*(.80+fibres+.34*clamp(-q.y/5.,0.,1.));
 iris*=mix(1.,.32,smoothstep(5.8,6.55,r));iris=mix(vec3(.013,.009,.010),iris,smoothstep(2.55,3.02,r));
 vec3 white=mix(vec3(.49,.448,.424),vec3(.42,.26,.24),smoothstep(.62,1.,-t)*.63)*(1.-.09*ngE.y-.21*pow(abs(t),3.));
 diffuseColor.rgb=mix(iris,white,smoothstep(6.24,6.83,r));diffuseColor.rgb+=vec3(.56,.50,.44)*exp(-dot(q-vec2(-1.40*ngEyeSide,1.46),q-vec2(-1.40*ngEyeSide,1.46))/.32)*(1.-smoothstep(.60,.96,ngE.y));`);};
  let lens=surface(p,'curved ocular aperture',48,16,(u,v)=>{let t=2*u-1,x=side*(31+15.0*t),[top,bottom]=eyeY(t),y=lerp(bottom,top,v);return [x,y,eyeZ(x,y,t,v)];},oc);
  const loops=[];
  // Geometry-scale inner corner: the interior folds meet a tiny caruncle rather
  // than finishing at a black pointed slit. All three bind to the aperture pose.
  const wet=new T.MeshPhysicalMaterial({color:new T.Color(tone).lerp(new T.Color(0xaa817a),.46),roughness:.49,clearcoat:.12,
    clearcoatRoughness:.58,specularIntensity:.18,ior:1.39,side:T.DoubleSide});
  const innerCorner=(u,v,b)=>{
   const t=lerp(-.996,-.765,u),x=side*(31+15*t),[up,down]=eyeY(t,b);
   const cross=sin(PI*u),V=.39+.29*(2*v-1)*cross;
   const y=lerp(down,up,V);return [x,y,eyeZ(x,y,t,V)+.28*cross*sin(PI*v)*(1-b)+.025];
  };
  loops.push([surface(p,'recessed inner caruncle',18,6,(u,v)=>innerCorner(u,v,0),wet),18,6,innerCorner]);
  for(const upper of [false,true]){
   function at(u,v,b){const t=2*u-1,x=side*(31+15.0*t),[hi,lo]=eyeY(t,b),core=upper?hi:lo,s=Math.max(0,1-t*t)**.53,y=core+(upper?1:-1)*v*(upper?6.95:5.08)*s;
    const blend=v*v*(3.-2*v),lift=s*(upper?(.53*g(v,.30,.28)-.22*g(v,.67,.17)):(.30*g(v,.21,.26)-.14*g(v,.76,.24)));
    return [x,y,lerp(eyeZ(x,core,t,upper?1:0)+.13,zAt(x,y)-.035,blend)+lift];}
   const l=surface(p,'rolling '+(upper?'upper':'lower')+' lid',48,9,(u,v)=>at(u,v,0),skin);loops.push([l,48,9,at]);
   if(!upper){
    const meniscus=(u,v,b)=>{
     let t=2*u-1,x=side*(31+15*t);
     const [hi,lo]=eyeY(t,b),shape=Math.max(0,1-t*t)**.61,width=(.13+.19*g(t,-.45,.48))*(1-b*.92)*shape;
     const y=lo+width*(v-.24),z=eyeZ(x,lo,t,0)+(.034+.082*sin(PI*v))*shape;
     return [x,y,z];
    };
    loops.push([surface(p,'lower tear meniscus',48,4,(u,v)=>meniscus(u,v,0),wet),48,4,meniscus]);
   }
   if(upper){const ink=(u,v,b)=>{let [x,y,z]=at(u,0,b),t=2*u-1;return [x,y+v*(.69+.76*u)*Math.max(0,1-t*t)**.61,z+.21];};
    loops.push([surface(p,'upper lash root',48,2,(u,v)=>ink(u,v,0),mat(0x423033,.77)),48,2,ink]);
    const wing=(u,v,b)=>{let t=.55+.45*u,x=side*(31+15.0*t+u**3*1.25),y=eyeY(t,b)[0]+u**2*.73+v*(.13+.88*(1-u));return [x,y,zAt(x,y)+1.01+.48*(1-u)];};
    loops.push([surface(p,'outer lash fan',26,2,(u,v)=>wing(u,v,0),mat(0x50353a,.78)),26,2,wing]);
    const lashMat=mat(0x38282b,.81);for(let k=0;k<12;k++){
     const rootT=-.48+1.37*k/11,frac=(rootT+1)/2;const fibre=(u,v,b)=>{
      const x0=side*(31+15.0*rootT),y0=eyeY(rootT,b)[0],w=(.085+.064*frac)*(1-.97*v);
      const len=1.1+1.64*frac+.29*sin(3.9*k);
      return [x0+side*(v*v*(1.35+1.92*frac)+(u-.5)*2*w),y0+v*len+.4*(v-v*v),
       eyeZ(x0,y0,rootT,1)+.43+.95*sin(v*PI*.82)];};
     loops.push([surface(p,'upper lash staple '+k,1,4,(u,v)=>fibre(u,v,0),lashMat),1,4,fibre]);
    }}
  }
  function eyePt(u,v,b){let t=2*u-1,x=side*(31+15.0*t),[hi,lo]=eyeY(t,b),y=lerp(lo,hi,v);return [x,y,eyeZ(x,y,t,v)];}
  // Rebuild lid-edge vertices on blink, never let loose eyes intersect the sculpt.
  for(const [mesh] of loops){mesh.castShadow=false;mesh.receiveShadow=false;}
  // Contact darkening is evaluated continuously on the iris and lids; small
  // wet surfaces must not quantize a low-resolution atlas into black speckles.
  lens.castShadow=false;lens.receiveShadow=false;
  lids.push(...loops,[lens,48,16,eyePt]);

 }
 if(groom){const root=new T.Group();root.name='Nightglass groom';p.add(root);
 const dye=skyLoop?0x232024:hc;
 const hair=hairMaterial(dye),h2=hairMaterial(new T.Color(dye).multiplyScalar(1.22)),h3=hairMaterial(new T.Color(dye).multiplyScalar(.90));
 // A single non-overlapping field for both the crown and fringe. Its rays bend back
 // toward the clasp while fine fibres converge toward the roots. Avoid interpenetrating caps.
 const crownMaterial=hairMaterial(dye,true);
 if(lowTie){
  // A side part feeds each swept panel into the same short nape anchor.
  // Barely raised edges wrap the temples; the compressed tail emerges
  // from within the scalp instead of starting as a separate bobble.
  surface(root,'side-part short gathered scalp',176,58,(u,v)=>{
   const a=(u-.5)*TAU, fwd=smooth(-.12,.92,cos(a)),temple=g(abs(a),1.18,.36);
   const part=g(a+.34,0,.085);
   const front=32.0+8.4*sin(a*2.2+.37)+8.5*part-13.9*g(a,.56,.105)-5.6*g(a,.74,.15);
   const y=lerp(lerp(-17+16*temple-17*g(abs(a),PI,.49)+2.3*sin(6*a)+3.1*sin(3*a+.6),front,fwd),115.96,v);
   const direction=a+(1-v)*v*(a>-.34?.54:-.34)*fwd;
   const [x,,z]=scalp(.5+direction/TAU,(y+82.99)/198.98);
   const flow=.5+.5*cos(24*a+2.3*sin(2*PI*v)+3.1*v);
   const lift=(1.0+1.8*flow+(2.05-1.55*g(a,.56,.22))*fwd*Math.pow(sin(PI*v),.73))*(.47+.53*smooth(0,.15,v))-.65*part*fwd;
   return [x+sin(direction)*lift,y+.57,z+cos(direction)*lift];
  },crownMaterial);
  const knot=new T.Group();knot.name='Nightglass short tie';knot.position.set(.006,-.020,-.073);root.add(knot);
  for(let j=0;j<7;j++){
   const theta=j*TAU/7,x=cos(theta),z=sin(theta);
   swept(knot,'compressed short tail lock '+j,[[x*5,1,-1+z*4],[3+x*8,-10,-12+z*5],
    [7+x*7,-27,-20+z*6],[12+x*5,-44,-21+z*4],[17+x*2,-55+z*2,-15+z*2]],
    t=>[5.9*(1-t**1.45)+.085,5.0*(1-t**1.58)+.10],j%3===1?h2:j%3===2?h3:hair);
  }
  const bind=new T.TorusGeometry(.0076,.0017,8,32), clasp=new T.Mesh(bind,mat(0x4c4352,.54));
  clasp.rotation.x=PI*.46;clasp.position.set(.001,-.005,-.005);knot.add(clasp);
  p.userData.fitGroom=(phase,walk)=>{knot.rotation.x=.034*sin(phase*(walk?1.03:.49));knot.rotation.z=.047*sin(phase*(walk?.94:.53));};
 }else{

 surface(root,'parted crown and swept bangs',192,64,(u,v)=>{
   const a0=(u-.5)*TAU,front=smooth(-.15,.91,cos(a0)),q=cl(a0,-1.4,1.4);
   const direction=a0+front*(.25*sin(v*PI)-.18*v),c=cos(direction),sn=sin(direction);
   const lock=q*15+.68*sin(q*4.5), bundle=.5+.5*cos(lock);
   const tip=(skyLoop?32:24)+9.8*abs(q)**1.55+7.3*sin(q*1.95+.75)
    -5.3*bundle**2.4+.40*sin(q*74.);
   const rim=lerp(skyLoop?-28-7*g(abs(a0),PI,.57)+3*sin(3*a0):-48+2*sin(3*a0),tip,smooth(-.35,.80,cos(a0)));
   const y=lerp(rim,115.965,v),x=sn*profile(y,1),f=profile(y,2),r=profile(y,3);
   const z=c>=0?zAt(x,y):(f+r)/2+(f-r)/2*c,channel=a0*23+.89*sin(a0*4.3)+1.44*v;
   const relief=(2.1+(1.0+1.24*front)*(1+cos(channel))*.5)*(1-.65*v**7)*(.43+.57*smooth(0,.14,v));
   return [x+sn*relief,y+1.65+v*2.6,z+c*relief];
 },crownMaterial);
 if(skyLoop){
  for(const m of [hair,h2,h3,crownMaterial]){m.envMapIntensity=.27;m.roughness=.68;}
  // The fringe comes from scalp roots (different angular stations), then
  // splits into overlapping tapered bundles and finer cheek flyaways.
  for(let j=0;j<10;j++){
   const q=(j-4.5)/5,ang=q*.86+.12,rootY=70+9*cos(j*.73);
   const r=scalp(.5+ang/TAU,(rootY+82.99)/198.98);
   const midX=r[0]+(j>9?9:5),midY=46+7*sin(j*.32);
   const endX=midX+7+3*sin(j*1.2),endY=28+9*abs(q)+3.4*sin(j*1.42);
   swept(root,'skyloop front taper '+j,[[r[0],r[1],r[2]+2.4],[midX,midY,zAt(midX,midY)+3.3],[endX,endY,zAt(endX,endY)+1.9]],t=>[(2.45+.65*sin(j))*(1-t**1.16)+.035,1.1*(1-t)+.03],j%3===1?h2:hair);
  }
  for(const side of [-1,1])for(let j=0;j<6;j++){
   const a=side*(.67+j*.047),r=scalp(.5+a/TAU,(69+82.99)/198.98),tip=-48+6.7*j;
   const x1=side*(57+1.7*j),x2=side*(61+1.1*j);
   swept(root,'skyloop cheek wisp '+side+' '+j,[r,[x1,32,zAt(x1,32)+4.3],[x2,5,zAt(x2,5)+5.2],[side*(50+j*1.7),tip,39+1.2*j]],t=>[(j===2?2.1:.8)*(1-t**1.36)+.04,.78*(1-t)+.035],j%3===0?h2:hair);
  }
  const tail=new T.Group();tail.name='Skyloop articulated tail';root.add(tail);tail.position.set(.012,.096,-.068);
  const cuff=new T.Mesh(new T.TorusGeometry(.012,.0025,10,37),mat(0x263746,.56));cuff.position.set(.002,.011,-.004);cuff.rotation.x=.28;tail.add(cuff);
  for(let j=0;j<18;j++){
   const theta=j*TAU/18,dx=cos(theta),dz=sin(theta),twist=sin(j*2.3);
   swept(tail,'skyloop bound tapered lock '+j,[[dx*7,1,dz*6],[3+dx*10,27,-16+dz*10],[8+dx*14,35,-34+dz*12],
    [14+dx*15,14,-54+dz*12],[18+dx*17,-36,-60+dz*13],[21+dx*15,-110+twist*12,-66+dz*9],
    [22+dx*12,-187+twist*16,-57+dz*9],[31+dx*6,-253+twist*17,-39+dz*7]],
    t=>[(4.7+1.4*cos(j*6.1))*(1-t**2.)+.06,(4.15+sin(j*4.1))*(1-t**1.8)+.06],j%5===1?h2:j%4===0?h3:hair);
  }
  p.userData.fitGroom=(phase,walk)=>{tail.rotation.x=.052*sin(phase*(walk?.88:.40));tail.rotation.z=.035*sin(phase*(walk?1.02:.30));};
 }else{
 for(const side of [-1,1]){
  const pts=[[side*50,79,24],[side*59,64,37],[side*68,32,38],[side*70,0,34],[side*66,-30,39],[side*66,-54,35]];
  swept(root,'temple lock',pts,t=>[6.2*pow(Math.max(.002,1-t*t),.8),2.75*(1-t)+.17],hair);}
 const tail=new T.Group();tail.name='Nightglass articulated pony';root.add(tail);tail.position.set(0,.085,-.072);
 sph(root,'gathered knot',hair,0,85,-77,24,21,23);
 const silver=mat(0xaba9a4,.27);silver.metalness=.8;sph(root,'silver clasp',silver,0,73,-92,13,12,9);
 for(let j=0;j<8;j++){const a=j*TAU/8,dx=cos(a),dz=sin(a),pts=[[dx*9,-6,-16+dz*5],[7+dx*13,-20,-38+dz*9],[14+dx*13,-64,-49+dz*12],[11+dx*11,-115,-55+dz*11],[4+dx*9,-166,-62+dz*8],[12+dx*4,-228+8*dz,-57+dz*3]];
  swept(tail,'ponytail lock '+j,pts,t=>[9.3*(1-t**1.65)+.13,8.0*(1-t**1.25)+.14],j%3===1?h2:j%3===2?h3:hair);}
 p.userData.fitGroom=(phase,walk)=>{tail.rotation.z=.022*sin(phase*(walk?.94:.26));tail.rotation.x=.025*sin(phase*(walk?.93:.38));};
 }
 }
 }
 let last=0;p.userData.fitLids=phase=>{let t=((phase+3.1)%24)-.6,b=Math.max(0,1-abs(t)/.50);if(Math.abs(b-last)<.022)return;last=b;for(const [mesh,nu,nv,fn]of lids){const pos=mesh.geometry.attributes.position;let k=0;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const [x,y,z]=fn(i/nu,j/nv,b);pos.setXYZ(k++,x*.001,y*.001,z*.001);}pos.needsUpdate=true;mesh.geometry.computeVertexNormals();}};
 p.userData.focusViewer=world=>{const target=p.worldToLocal(world.clone());for(let j=0;j<2;j++){const side=j?1:-1;gazes[j].set(side*cl((target.x-side*.031)/(Math.max(.20,target.z)*.8),-1.25,1.25),cl((target.y-.01)/Math.max(.2,target.z),-.45,.55));}};

 if(!groom){const dummy=new T.Group();const sample=surface(dummy,'groom collision proxy',36,24,scalp,mat(0));return {sample,surfaceZ:(x,y)=>zAt(x*1000,y*1000)*.001};}
}
