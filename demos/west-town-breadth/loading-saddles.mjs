import * as T from 'three';
import {chippedCorners,fitStoneToGround} from './market-aprons.mjs';

const C=x=>new T.Color(x);
const rand=x=>{const r=Math.sin(88.79*x+.09)*39397.14;return r-Math.floor(r);};
const MIX=T.MathUtils.lerp;
const EPS=.004;

export function sailmakerLoadingCanopy({d,t,w,y,u,surf,prism}){
  const support=C('#594a3c'),rim=C('#64594c'),cloth=C('#857963'),fold=C('#bba786');
  const extent=.818,drop=.474;
  const hi=y+.028,lo=y-drop;
  const point=(x,v)=>[x,hi-(hi-lo)*v-.076*Math.sin(Math.PI*v),.012+(extent-.012)*v];
  const bands=15,steps=8;
  for(let i=0;i<bands;i++){
    const l=u-w/2+w*i/bands,r=u-w/2+w*(i+1)/bands;
    const col=cloth.clone().lerp(fold,(i===2||i===3||i===11||i===12?.64:.11)+.07*rand(i+24));
    const p=[],ix=[];
    for(let j=0;j<=steps;j++){const k=j/steps;p.push(...point(l,k),...point(r,k));
      if(j>0){const n=2*j;ix.push(n-2,n,n-1,n-1,n,n+1);}}
    d.add('linen',surf(p,ix),col,t,.035);
    d.add('linen',surf(p,ix.slice().reverse()),col.clone().multiplyScalar(.86),t,.033);
    const hem=prism([[l,lo+.012],[r,lo+.012],[r,lo-.094+.024*rand(i+79)],[(l+r)/2,lo-.116-.023*rand(i+31)],[l,lo-.098]],extent-.016,extent+.008);
    d.add('linen',hem,col.clone().lerp(support,.19),t,.028);
  }
  d.box('oak',w+.076,.146,.174,u,hi-.063,.032,support,t);
  d.box('oak',w+.115,.098,.128,u,lo-.047,.755,rim,t);
  for(const [i,a] of [-.479,-.22,.17,.479].entries()){
    const x=u+w*a,k=point(x,.98);
    d.bar('oak',[x,y-.138,.030],[x,k[1]-.048,k[2]],.078,.104,support,t);
    // Spring braces land either side of the two openings, not on the street.
    if(i===0||i===3){
      d.add('oak',prism([[x-.079,y-.98],[x+.07,y-.991],[x+.083,y-.590],[x-.074,y-.550]],-.05,.193),support,t);
      d.bar('oak',[x,y-.92,.121],[x,y-.54,.723],.126,.117,rim,t);
    }
  }
  return {lot:19,face:'west',bands,curvedSections:steps,roofProjection:extent+.008,
    lowerEdge:lo-.14,unchangedWorkshopBays:true,noStreetPosts:true};
}

export function parkNorthStoneBed({d,t,w,prism,surf,floorY,doorR,shop=null}){
  const limestone=C('#99907d'),grade=C('#79705e'),worn=C('#aca18b');
  const base=1.36,doorClear=doorR+.285;
  const shopBand=shop?[shop.center-shop.width/2-.09,shop.center+shop.width/2+.09]:null;
  const overlapsShop=(a,b)=>shopBand&&a<shopBand[1]&&b>shopBand[0];
  let stones=0,apron=0,miss=0;
  for(let row=0;row<6;row++){
    const h=base/6,by=row*h;
    for(const side of [-1,1]){
      for(let u=doorClear+(row%2?.012:0),i=0;u<w*.5-.09;i++){
        const seed=side*874+row*397+i*163,len=.37+.44*rand(seed)+(i===0&&row%2?.18:0),v=Math.min(w*.5-.011,u+len);
        if(v-u<.092)break;
        const [a,b]=[side*u,side*v].sort((a,b)=>a-b),depth=.128-.067*(row/6);
        if(overlapsShop(a,b)&&by+h>shop.sill-.021){u=v+.012;continue;}
        const poly=[[a+.029,by+.016],[b-.028,by+.010],[b-.003,by+.046],[b-.014,by+h-.019],[a+.02,by+h-.025],[a,by+h-.059]];
        d.add('limestone',prism(poly,-.068,depth+.018*rand(seed+59)),limestone.clone().lerp(grade,.15+.58*rand(seed+79)).multiplyScalar(.85+.23*rand(seed+11)),t,.041);
        u=v+.012;stones++;
      }
    }
  }
  for(const side of [-1,1]){
    const [a,b]=[side*doorClear,side*(w*.5-.040)].sort((x,y)=>x-y);
    const cuts=shopBand?[a,...shopBand.filter(x=>x>a&&x<b),b]:[a,b];
    for(let i=0;i<cuts.length-1;i++){
      const l=cuts[i],r=cuts[i+1],top=overlapsShop(l+EPS,r-EPS)?shop.sill-.031:base+.027;
      if(r-l>.03)d.box('limestone',r-l,.109,.216,(l+r)/2,top-.055,.048,worn,t);
    }
  }
  const probe=new T.Vector3();
  const at=(u,v)=>probe.set(u,0,v).applyMatrix4(t).toArray();
  const yAt=(x,z)=>{
    const y=floorY(x,z);
    return y!==null&&y>-.08&&y<.20?y:null;
  };
  const support=[];
  for(let u=-w*.5+.072,i=0;u<w*.5-.18;i++){
    const v=Math.min(w*.5-.025,u+.343+.428*rand(i*883)),k=rand(i*91);
    const [a,,z1]=at(u,.096),[b,,z0]=at(v,.65+.063*k);
    const x0=Math.min(a,b),x1=Math.max(a,b),far=Math.min(z1,z0),near=Math.max(z1,z0),cx=(x0+x1)*.5,cz=(far+near)*.5;
    const h=yAt(cx,cz);if(h===null){miss++;u=v+.010;continue;}
    // Overlap only the innermost render pavement strip in the middle of
    // the sill; this taper stays against the façade and below 3.9 cm.
    const walkwayLip=EPS+.022+.010*rand(i*23);
    const color=worn.clone().lerp(limestone,.54+.16*k).multiplyScalar(.89+.21*rand(i*16+5));
    if(fitStoneToGround(d,chippedCorners(x0,x1,far,near,i*134+30),yAt,walkwayLip,color,i*103+19,'limestone')){
      apron++;support.push([cx,h,cz]);
    }else miss++;
    u=v+.010;
  }
  if(stones<60||apron<14)throw Error('Park north native support incomplete '+[stones,apron,miss]);
  return {lot:30,face:'north',plinthRows:6,stones,apron,miss,support,clearDoorHalfWidth:doorClear,
    maxFloorLift:.036,shopOpeningKept:shop?[shop.center,shop.width,shop.sill,shop.head]:null,originalDoorAndStreetKept:true};
}
