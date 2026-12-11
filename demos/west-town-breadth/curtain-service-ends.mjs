import * as T from 'three';

const C=x=>new T.Color(x);
const V=x=>new T.Vector2(...x);
const rect=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];
const H=(k)=>{const v=Math.sin(k*91.625+37.16)*38245.93;return v-Math.floor(v);};

function aperture(q,expand=0){
 const [u,y0,y1,w,camber]=q;
 const r=w*.5+expand;
 return [[u-r,y0-expand],[u+r,y0-expand],...Array.from({length:19},(_,j)=>{
  const t=j*Math.PI/18;
  return [u+r*Math.cos(t),y1+(camber+expand*.81)*Math.sin(t)];
 })];
}
const s16=[
 [-2.20,1.36,2.61,1.46,.35],
 [1.70,1.43,2.89,1.54,.38],
 [-2.36,4.57,6.35,1.82,.43],
 [1.68,4.57,6.48,2.08,.62],
 [-1.93,7.65,8.41,1.67,.21],
 [1.57,7.64,8.39,1.52,.32],
];
const s31=[
 [-2.57,1.34,2.41,1.56,.43],
 [1.98,1.26,2.45,1.95,.49],
 [-2.52,4.42,5.82,2.12,.41],
 [1.88,4.15,5.96,2.17,.62],
 [-2.12,7.49,8.76,1.65,.32],
 [1.71,7.46,8.78,1.68,.38],
];

export function buildCurtainServiceEnd({d,s,w,h,t,prism,floorY}){
 const linen=s.id===31,seq=linen?s31:s16;
 if(![16,31].includes(s.id)||w<10.0||h!==10.5)throw Error('Unexpected service end envelope '+[s.id,w,h]);
 const light=C(linen?'#a49e8c':'#ad9474'),stone=C(linen?'#7b8376':'#8a7662'),oak=C(linen?'#48524b':'#725039');
 const color=(c,k)=>c.clone().multiplyScalar(.82+.27*H(k));
 const add=(m,loop,z0,z1,c,k)=>d.add(m,prism(loop,z0,z1),c,t,.018,k);
 const shell=new T.Shape(rect(-w*.5,0,w*.5,h).map(V));
 for(const q of seq)shell.holes.push(new T.Path(aperture(q).map(V)));
 d.add('plaster',new T.ExtrudeGeometry(shell,{depth:.36,bevelEnabled:false}).translate(0,0,-.366),C(s.wall),t,.02,37+s.id);
 let blocks=0,standingProbes=0;
 const foot=(x,z)=>{
  const p=new T.Vector3(x,0,z).applyMatrix4(t),y=floorY(p.x,p.z);
  if(y===null||y<-.072||y>.20)throw Error('Missing native support for service end '+[s.id,p.x,p.z,y]);
  standingProbes++;
  return y;
 };
 // Travertine toe: shallow, angled lower courses merge with the original
 // pavement and leave the entire narrow alley at native width.
 for(let r=0;r<5;r++){
  for(let x=-w*.5+.012+(r%2)*.18,j=0;x<w*.5-.17;j++){
   const k=s.id*933+r*271+j*79, u=Math.min(x+.39+.53*H(k),w*.5-.017);
   const y=foot((x+u)*.5,.24),a=y+r*.226,b=a+.208;
   if(u-x>.12){
    add('limestone',[[x+.029,a+.011],[u-.043,a+.004],[u,a+.072],[u-.027,b-.007],[x+.031,b],[x,a+.052]],
     -.051,.187-r*.031+.026*H(k+5),color(stone,k+23),k);blocks++;
   }
   x=u+.016;
  }
 }
 for(const [i,q] of seq.entries()){
  const [u,lo,y,w,c]=q,r=w*.5,k=s.id*593+i*151;
  add('oak',aperture(q),-.380,-.342,C('#313631'),k);
  const jamb=(rt,theta)=>[u+rt*Math.cos(theta),y+(c+(rt-r)*.81)*Math.sin(theta)];
  for(const sgn of [-1,1]){
   for(let j=0;j<4;j++){
    const z=sgn*(r+.079)+u,b=lo+(y-lo)*j/4,a=lo+(y-lo)*(j+1)/4;
    add('limestone',[[z-.098,b+.015],[z+.088,b+.009],[z+.094,a-.019],[z-.081,a-.014]],-.17,.095+.027*H(k+j+3),color(light,k+j),k+j);
   }
  }
  for(let j=0;j<15;j++){
   const a=(j+.055)*Math.PI/15,b=(j+.945)*Math.PI/15,p=r+.153+(j===7?.042:0);
   add('limestone',[jamb(r-.005,a),jamb(p,a),jamb(p,b),jamb(r-.005,b)],-.16,.103+(j===7?.033:0),color(light,k+j*16),k+j*27);
  }
  add('limestone',[[u-r-.193,lo-.139],[u+r+.202,lo-.132],[u+r+.137,lo+.02],[u-r-.135,lo+.024]],-.20,.199,stone.clone().lerp(light,.37),k+72);
  if(linen&&i===2){
   // No new use trigger or collision. The deep slot shows the linen room's
   // hanging inspection cloth in the shadow behind the exterior wall.
   for(let j=0;j<3;j++){
    const x=u+(j-1)*.54, bottom=lo+.16+.15*H(k+j), top=y-.146;
    const p=[],ix=[];
    for(let m=0;m<=8;m++){
     const f=m/8,L=x-.214+.045*Math.cos(5*f+j),Z=-.204+.045*Math.sin(7*f+j);
     p.push(L,bottom+(top-bottom)*f,Z,L+.427,bottom+(top-bottom)*f+.018,Z-.037);
     if(m)ix.push(m*2-2,m*2-1,m*2,m*2-1,m*2+1,m*2);
    }
    const cloth=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setIndex(ix);cloth.computeVertexNormals();
    d.add('tile',cloth,C(['#92896e','#a29373','#6a796e'][j]),t,.017,k+j);
   }
   d.bar('oak',[u-r+.08,y-.15,-.163],[u+r-.08,y-.15,-.163],.065,.079,oak,t);
  }else{
   for(let j=0,m=linen?9:11;j<m;j++){
    const x=u-r+(j+.5)*w/m;
    const hi=y+c*Math.sqrt(Math.max(0,1-((x-u)/r)**2))-.039;
    add('oak',[[x-w/m*.44,lo+.021],[x+w/m*.44,lo+.024],[x+w/m*.44,hi],[x-w/m*.44,hi-.02]],-.259,-.218,color(oak,k+j*61),k+j*14);
   }
   d.bar('oak',[u-r+.075,lo+.43,-.198],[u+r-.075,lo+.43,-.198],.075,.09,oak,t);
  }
 }
 return {lot:s.id,openingCount:seq.length,deepReveal:.36,footingBlocks:blocks,standingProbes,
  maximumProjection:.213,doorsAdded:0,collisionChanged:false,use:linen?'linen inspection slot':'cooper storage shutters'};
}

// The old pale ground is retained as support; fitted stone goes only on the
// three visible narrow lanes. No pedestrian collision or path height changes.
export function fitCurtainRunnels({d,floorY}){
 const rows=[
  {id:'Linen north passage',a:[-126.91,-114.09],b:[46.65,47.49],swap:false,seed:307},
  {id:'Linen east service end',a:[49.94,58.93],b:[-111.98,-111.71],swap:true,seed:751},
  {id:'Cooper west service end',a:[-58.90,-47.83],b:[-80.268,-79.762],swap:true,seed:119},
 ];
 const phases=[];
 for(const o of rows){
  const loam=C('#625949'),stone=C('#8c8775'),drain=C('#77705e');
  const to=(s,t)=>{
   const [x,z]=o.swap?[t,s]:[s,t],y=floorY(x,z);
   return y!==null&&y>=-.05&&y<=.104?[x,y,z]:null;
  };
  const quad=(pts,tone,lift,k)=>{
   const p=pts.map(([s,t])=>to(s,t));
   if(p.some(q=>!q)||Math.max(...p.map(q=>q[1]))-Math.min(...p.map(q=>q[1]))>.057)return false;
   const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p.flatMap(([x,y,z])=>[x,y+lift,z]),3));
   g.setIndex(o.swap?[0,1,2,0,2,3]:[0,2,1,0,3,2]);g.computeVertexNormals();
   d.add('road',g,tone,null,.016,k);
   return true;
  };
  let flags=0,channels=0;
  for(let i=0,n=Math.ceil((o.a[1]-o.a[0])/.43);i<n;i++){
   const a=T.MathUtils.lerp(...o.a,i/n),b=T.MathUtils.lerp(...o.a,(i+1)/n);
   const k=o.seed+i*113;
   if(!quad([[a,o.b[0]],[b,o.b[0]],[b,o.b[1]],[a,o.b[1]]],loam.clone().multiplyScalar(.82+.23*H(k)),.010,k))continue;
   for(let j=0;j<3;j++){
    const u=T.MathUtils.lerp(...o.b,j/3),v=T.MathUtils.lerp(...o.b,(j+1)/3);
    const w=(v-u)*.11,k0=k+j*71;
    const u0=u+.009+.015*H(k0),v0=v-.009-.008*H(k0+6);
    const palette=j===1?drain.clone().lerp(stone,.24*H(k0+37)):stone;
    const pts=[[a+.018+.028*H(k0+1),u0],[b-.018,u0+w*H(k0+4)],
      [b-.034-.019*H(k0+6),v0],[a+.037,v0-w*H(k0+3)]];
    if(quad(pts,palette.clone().multiplyScalar(.77+.35*H(k0+11)),j===1?.018:.025,k0)){
     flags++;channels+=Number(j===1);
    }
   }
  }
  if(flags<12||channels<4)throw Error('Curtain runnel support insufficient: '+o.id);
  phases.push({name:o.id,flags,channelFlags:channels,maxLift:.025});
 }
 return {phases,nativeRouteHeightUnchanged:true};
}
