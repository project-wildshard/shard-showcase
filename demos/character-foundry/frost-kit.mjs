import {fit as groomFur} from './frost-fur.mjs';
import {finish} from './garment-finish.mjs';

export function fitFrost(slot,rig,draw){
 const {spine,b,L,trunk,arms,legs}=rig,{loft,row,fit,surface,strip,ball,material}=draw;
 const wool=finish(0x394d58,'cloth'),storm=finish(0x52606a,'cloth'),lining=finish(0x333841,'hide');
 const seam=material(0xaaa28e,.79),bone=material(0xc6b6a1,.62,.12),harness=finish(0x6b4d3b,'hide');
 const fleece=finish(0x978477,'cloth');
 const fur=(p,shape,seed,strength=1)=>groomFur(p,shape,seed,strength);
 if(slot==='body'){
  loft(spine,wool,fit(trunk.slice(0,-1),.024,.024));
  const bib=(u,v)=>{
   const q=2*u-1,a=q*1.63;
   const pulse=.0061*Math.sin(12*a+3*v)*Math.sin(v*Math.PI);
   const r=b.waist+.036+.054*Math.sin(v*Math.PI*.77);
   const notch=.055*Math.exp(-((a/.48)**2))*v**5;
   const cut=.024*(1-v)*q*q;
   return [(r+pulse)*Math.sin(a),(-.090+.435*v+.020*v*Math.sin(2*a)-notch+cut)*L,.021+(.146+pulse+.008*v*Math.sin(v*Math.PI))*Math.cos(a)];
  };
  surface(spine,storm,bib,42,22);
  const harnessBand=(u,v)=>{
   const [x,y,z]=bib(.17+.65*v+(u-.5)*.123,.09+.83*v);
   return [x,y,z+.013+.006*Math.sin(u*Math.PI)];
  };
  surface(spine,harness,harnessBand,17,24);
  for(const side of [.055,.95])strip(spine,seam,Array.from({length:24},(_,i)=>harnessBand(side,i/23)),.0021);
  const [bx,by,bz]=harnessBand(.5,.46);
  for(const s of [-1,1])strip(spine,bone,[[bx+s*.016,by-.018,bz+.007],[bx+s*.022,by,bz+.008],[bx+s*.016,by+.018,bz+.007]],.0031);
  for(const s of [-1,1])strip(spine,bone,[[bx-.016,by+s*.018,bz+.007],[bx+.016,by+s*.018,bz+.007]],.0031);
  for(const s of [.06,.94])strip(spine,seam,Array.from({length:21},(_,i)=>bib(s,i/20)),.0026);
  for(const side of [-1,1]){
   const [x,y,z]=bib(.50+side*.24,.34);
   const patch=surface(spine,harness,(u,v)=>{
    const q=2*u-1;return [x+q*.055,y+(.036*v-.008*q*q)*L,z+.009*Math.cos(q*1.4)];
   },21,11);
   patch.name='winter pocket facing';
   strip(spine,bone,[[x-.044,y+.018*L,z+.009],[x,y+.014*L,z+.013],[x+.043,y+.019*L,z+.009]],.0020);
  }
  const collar=(u,v)=>{
   const a=(u-.5)*Math.PI*2,c=Math.cos(a),s=Math.sin(a),front=Math.max(0,c);
   const r=.089+.077*Math.sin(v*1.53);
   return [r*s,(.376-.111*v-.028*front*front)*L,.014+(.062+.055*v)*c];
  };
  surface(spine,fleece,collar,52,17);fur(spine,collar,19,1);
  for(const a of arms){
   loft(a.arm,wool,fit(a.bicep.slice(0,-1),.013,.018));
   loft(a.fore,storm,fit(a.forearm.slice(0,-1),.013,.013));
  }
 }else if(slot==='shoulders'){
  for(const a of arms){
   const yoke=(u,v)=>{
    const q=2*u-1,theta=q*2.02,r=b.arm*(1.26+.53*Math.sin(Math.PI*v));
    return [a.s*.021+r*Math.sin(theta),(.098-.149*v-.027*q*q)*L,.078*Math.cos(theta)+.011*Math.sin(Math.PI*v)];
   };
   surface(a.arm,fleece,yoke,37,19);fur(a.arm,yoke,a.s*21,1.28);
   const tabs=loft(a.arm,lining,[row(-.065*L,b.arm*1.22,.065),row(-.025*L,b.arm*1.33,.075)],{angle:1.40,start:-1.40});
   tabs.rotation.z=a.s*.11;
   strip(a.arm,harness,[[a.s*.031,-.006*L,.080],[a.s*.052,-.074*L,.069],[a.s*.047,-.101*L,.051]],.0040);
  }
 }else if(slot==='boots'){
  const outsole=material(0x242426,.94),oiled=finish(0x4a4141,'hide');
  for(const l of legs){
   loft(l.foot,outsole,[row(-.071,.052,.112,.052),row(-.058,.058,.114,.051),row(-.048,.056,.113,.051)]);
   loft(l.foot,oiled,[row(-.057,.057,.109,.053),row(-.023,.051,.103,.048),row(.007,.045,.076,.033),row(.057,.039,.049,.001)]);
   loft(l.lower,wool,[row(-.392*L,.047,.056),row(-.319*L,.054,.065),row(-.260*L,.061,.070),row(-.184*L,.068,.078)]);
   const skirt=(u,v)=>{
    const theta=(u-.5)*Math.PI*2,r=.066+.010*Math.sin(v*Math.PI);
    return [r*Math.sin(theta),(-.224+.071*v+.008*Math.cos(theta))*L,(.074+.010*Math.sin(v*Math.PI))*Math.cos(theta)];
   };
   surface(l.lower,fleece,skirt,39,12);fur(l.lower,skirt,71,.70);
   for(const side of [-1,1])strip(l.lower,harness,[[side*.035,-.361*L,.045],[side*.040,-.298*L,.052],[side*.046,-.232*L,.056]],.0053);
   for(let n=0;n<4;n++)strip(l.foot,seam,[[-.033,-.025+.014*n,.122-.017*n],[.003,-.016+.014*n,.139-.017*n],[.030,-.025+.014*n,.115-.017*n]],.0030);
  }
 }
}
