// Stratos: pearl athletic knit held by bolero-like hip-to-collar bindings. Darts and
// material boundaries are positioned in pattern space rather than on an oversized shell.
import * as T from 'three';
import {fitLoomfallStrap,loomfallMotionFrame,loomfallTension} from './loomfall-shoulder-fit.mjs';
import {loomCross,loomLeaf} from './sera-loomfall.mjs';
import {finish,anchorWeave} from './garment-finish.mjs';
import {fittedFieldShell} from './fitted-field-shell.mjs';
import {fitTrouserLeg} from './trouser-leg.mjs';
import {ringAt} from './garment-cuff.mjs';
import {stratosTwill,sailClasp} from './stratos-tailoring.mjs';
const pi=Math.PI,mix=(a,b,t)=>a+(b-a)*t;
export function nightglassFlight({spine,b,L,legs,arms,pattern,clothFrames},{surface,strip,fit,ball},road=false,saddlewrap=false){
 const saddle=road==='saddlewing',sleeveless=road==='loomfall-sleeveless',loom=road==='loomfall'||sleeveless,relaxed=sleeveless&&loomfallMotionFrame(b);
 const knit=stratosTwill(saddle?0x424047:road?0x252e3a:0xbab09a,-.14),deep=stratosTwill(saddle?0x333644:road?0x18202b:0x23484c,.49,true),contrast=stratosTwill(saddle?0x474349:road?0x222e3d:0x244049,-.75,true);
 const piping=finish(0xbb996b,'bronze'),thread=finish(0x9d8161,'silk'),shell=finish(saddle?0x35343c:road?0x252630:0x193a3e,'silk');
 const band=finish(0x273033,'hide'),wine=finish(saddle?0x584846:road?0x74363c:0x65323e,'velvet');
 piping.roughness=.57;piping.metalness=.49;thread.roughness=.66;shell.sheen=.64;wine.sheen=.48;
 const field=fittedFieldShell(L,b,pattern,.02,{chestBridge:true,seamTension:relaxed?loomfallTension:undefined});
 const seam=(parent,material,fn,width)=>strip(parent,material,Array.from({length:42},(_,i)=>fn(i/41)),width);
 const piece=(name,parent,material,f,nu,nv)=>{const m=surface(parent,material,f,nu,nv);m.name='Stratos / '+name;return m;};
 // Below the traced jacket rings we use a smooth tailoring curve from the
 // hip to the waist instead of applying the standard loose jacket hem.
 const cut=[[-.041,.184,.116],[.005,.181,.110],[.047,.162,.105],[.082,.141,.099],[.111,.128,.093]];
 const lower=(a,y)=>{
  const h=y/L,c=Math.cos(a),q=Math.sin(a);
  let j=1;while(j<cut.length-1&&h>cut[j][0])j++;
  const head=cut[j-1],tail=cut[j],f=T.MathUtils.smoothstep(h,head[0],tail[0]);
  const w=mix(head[1],tail[1],f),depth=mix(head[2],tail[2],f)+.006*Math.max(0,-c);
  const projected=1/Math.hypot(q/w,c/depth);
  const sampled=pattern(a,Math.max(.047*L,y))+.0015;
  return Math.max(projected,sampled);
 };
 const fitTorso=(u,v,d=0)=>{const a=(u-.5)*2*pi,s=Math.sin(a),c=Math.cos(a),
  top=.82+.128*Math.max(0,-c)+.087*Math.max(0,c)**2-.05*Math.abs(s)**3;
  const hem=(saddle?.173:.144)+.029*Math.abs(s)**1.3-.017*c;const [x,y,z]=field(u,mix(hem,top,v));
  const amount=T.MathUtils.smoothstep(y/L,.018,.134);
  const skirt=lower(a,y),tight=.0022;
  return [mix(s*skirt,x,amount)+(d+tight*(1-amount))*s,y,.015+mix(c*skirt,z-.015,amount)+(d+tight*(1-amount))*c];
 };
 const beltV=(u,v)=>{const a=(u-.5)*2*pi;return .031+.122*v+.017*Math.cos(a)+.008*Math.sin(a);};
 const bare=spine.children.find(o=>o.isMesh&&o.geometry.hasAttribute('nailBed'));
 const upperPattern=(u,v,d=0)=>fitTorso(u,mix(beltV(u,1),1,v),d);
 if(loom){
  const inner=finish(0x393443,'wool'),face=finish(0x536264,'wool'),selvedge=finish(0xa18f78,'linen');
  for(const side of [-1,1]){
   const panel=(u,v,d=0)=>{const [a,r]=loomCross(u,v,side);return upperPattern((a+1)%1,v,(side>0?.0027:.0045)+r+d);};
   piece(side>0?'cross-cut inward panel':'cross-cut outer wool overlap',spine,side>0?inner:face,panel,58,47);
   seam(spine,selvedge,v=>panel(side>0?.012:.012,v,.0009),side>0?.00054:.00103);
  }
 }else piece('traced foundation',spine,knit,(u,v)=>upperPattern(u,v),100,49);
 if(road&&!loom){
  const ivory=finish(0xddceb0,'silk'),lap=finish(0x8c4240,'silk');
  const insert=(u,v,d=0)=>upperPattern(saddle?.507-.085*v+(u-.5)*(.066+.098*v):.512-.057*v+(u-.5)*(.076+.020*v-.026*Math.sin(pi*v)),v,(saddle?.0064:.0019)+d);
  piece('ivory diagonal jacket inset',spine,ivory,insert,24,38);
  seam(spine,lap,v=>insert(.04,v,.001),.00165);
  seam(spine,thread,v=>insert(.93,v,.001),.00078);
 }
 for(const s of [-1,1]){
  const panel=(u,v,d=0)=>{const center=.5+s*(.141+.028*Math.cos(v*pi*2.05)-.030*Math.sin(v*pi));
   return upperPattern(center+s*(u-.5)*(.096+.105*(1-v)**2+.055*v*v),v,.0022+d);};
  if(!loom){
   piece('cut bias side stays '+s,spine,s>0?deep:contrast,panel,25,43);
   seam(spine,thread,v=>panel(.021,v,.00105),.0010);
   seam(spine,band,v=>panel(.967,v,.0010),.00072);
  }
  const strap=(u,v,d=0)=>{
   const bell=Math.sin(v*pi),mid=saddle?.071+.006*bell+.005*Math.sin(2*v*pi):.073+.007*bell;
   const w=saddle?.021-.010*bell-.002*Math.sin(2*pi*v):.021-.006*bell;
   let x=s*(mid+(u-.5)*2*w),angF=s*(.088+(u-.5)*(saddle?.055:.048));
   const f=saddle?upperPattern(.5+angF,.944,.0026):fitTorso(.5+angF,.99),aB=s*(.41-(u-.5)*.045);
   const back=saddle?upperPattern(.5+aB,.949,.0027):fitTorso(.5+aB,.983);
   const crown=.353*L-.020*(Math.abs(x)-.069)/.054;
   const y=mix(f[1],back[1],v)+Math.sin(v*pi)**.88*(crown-mix(f[1],back[1],.5));
   const z=mix(f[2],back[2],.5-.5*Math.cos(v*pi))+d;
   x=mix(f[0],back[0],v)+(x-mix(f[0],back[0],.5))*Math.sin(v*pi);
   return [x,y,z];};
  const U=16,V=32,strapMaterial=stratosTwill(loom?0x515c60:saddle?0x59606b:road?0x263443:0xa28f76,s*.36,false,true);
  if(saddle||loom){strapMaterial.roughness=.85;strapMaterial.metalness=0;strapMaterial.sheen=.22;}
  const strapMesh=piece('binding sewn over shoulder '+s,spine,strapMaterial,strap,U,V);
  if(bare&&relaxed){
   let apply;clothFrames.push(()=>{apply??=fitLoomfallStrap(bare,strapMesh,strap,U,V,L);apply();});
  }else if(bare){
   let bound=false;
   clothFrames.push(()=>{
    if(bound)return;bound=true;
    // Sample the animated body's shoulder once after its initial skin pass.
    // The strap is over the stable collar/shoulder skin, not along the moving elbow.
    const probe=new T.Mesh(bare.geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));
    const ray=new T.Raycaster(),pos=strapMesh.geometry.attributes.position,from=new T.Vector3(),out=new T.Vector3(),rim=new T.Vector3(),start=new T.Vector3();
    for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){
     const u=i/U,v=j/V,theta=Math.PI*v,fromEdge=strap(u,v),widthPad=(saddle?.0007+.0016*Math.sin(Math.PI*u)**1.3:.0020+.0010*Math.sin(Math.PI*u))*Math.sin(Math.PI*v);
     const [xf,yf,zf]=strap(u,0),[xb,yb,zb]=strap(u,1);
     out.set(0,Math.sin(theta),Math.cos(theta));
     from.set(fromEdge[0],mix(yf,yb,v)+.019*L,mix(zf,zb,v)*.08).addScaledVector(out,.30);
     ray.set(from,out.clone().negate());
     const hit=ray.intersectObject(probe,false)[0];
     start.fromArray(fromEdge);
     if(hit){
      rim.copy(hit.point).addScaledVector(out,(saddle?.0021:.0032)+widthPad);
      const w=T.MathUtils.smoothstep(v,0,.12)*(1-T.MathUtils.smoothstep(v,.88,1));
      start.lerp(rim,w);
     }
     pos.setXYZ(j*(U+1)+i,start.x,start.y,start.z);
    }
    probe.material.dispose();pos.needsUpdate=true;strapMesh.geometry.computeVertexNormals();strapMesh.geometry.computeBoundingSphere();
    if(saddle){
     // Pipe only the bound seams, not the whole strap as a stiff edge.
     const welt=finish(0x98837a,'silk');welt.roughness=.8;
     for(const at of [2,U-2])strip(spine,welt,Array.from({length:V+1},(_,j)=>{
      const k=j*(U+1)+at,v=j/V,theta=pi*v;
      return [pos.getX(k),pos.getY(k)+.0006*Math.sin(theta),pos.getZ(k)+.0006*Math.cos(theta)];
     }),.00061);
    }
   });
  }
  const sideArm=arms.find(a=>a.s===s);if(sideArm){
   if(road&&!sleeveless){
    const par=sideArm.arm,rr=sideArm.bicep;
    if(par&&rr){
     const sleeve=(u,v,d=0)=>{
      const a=2*pi*u,cap=saddle?.015*Math.sin(a)*s+.013*Math.cos(a):.012*Math.cos(a);
      const y=(-.241+.188*v+cap*v*v)*L,[rx,rz,zc,xc]=ringAt(rr,y);
      const ext=.004+.006*(1-v)**2+(saddle?.0012*Math.sin(5*a+2*v)*Math.sin(pi*v):0)+d;
      return [xc+(rx+ext)*Math.sin(a),y,zc+(rz+ext)*Math.cos(a)];
     };
     piece('bias-tailored upper sleeve '+s,par,deep,sleeve,40,24);
     if(saddle)for(const edge of [.024,.983])seam(par,thread,u=>sleeve(u,edge,.0007),.00055);
    }
   }
   const fore=sideArm.forearm,par=sideArm.fore; const fn=(u,v,d=0)=>{const angle=2*pi*u,Y=(-.21+.149*v+.009*Math.cos(angle)*v**4)*L,[rx,rz,zc,xc]=ringAt(fore,Y);return [xc+(rx+.003+d)*Math.sin(angle),Y,zc+(rz+.003+d)*Math.cos(angle)];};
   if(!saddlewrap&&!sleeveless){piece('rolled leather forearm seam '+s,par,band,fn,40,17);for(const y of [.08,.96])seam(par,piping,u=>fn(u,y,.001),.0008);}
  }
 }
 seam(spine,band,u=>upperPattern(u,.996,.0009),.00115);
 seam(spine,thread,u=>upperPattern(u,.977,.0012),.00075);
 const waistband=(u,v,d=0)=>fitTorso(u,beltV(u,v),d);
 // The burgundy facing is cut from the same waist points as the bodice.
 // A sunk rolled edge replaces the old flared, independent belt mesh.
 const belt=piece('shaped waist facing',spine,wine,(u,v)=>waistband(u,v,.00245+.00055*Math.sin(pi*v)),104,18);
 anchorWeave(belt,Float32Array.from(belt.geometry.attributes.position.array));
 for(const v of [.06,.94])seam(spine,wine,u=>waistband(u,v,.0022),.00070);
 for(const v of [.18,.83])seam(spine,piping,u=>waistband(u,v,.0025),.00051);
 const latch=(x,y,d)=>upperPattern(.491+x*1.02,.705+y*2.62,d);
 if(!loom)sailClasp(spine,latch,{surface,strip});
 if(saddle){
  // Saddlewing: two narrow overlapping back vents, one shorter left wing.
  // The roots follow the upper pattern. The soft drape grows to the rear
  // beyond the fitted shell without crossing the torso or either arm.
  for(const side of [-1,1]){
   const cloth=finish(side>0?0x4a424d:0x585055,'silk'),lining=finish(0x8e7161,'silk');
   const P=(u,v,phase=0,d=0)=>{
    const a=.5+side*(.312+(.107-.042*v)*u+.027*v);
    const height=1-v*(side>0?.91:.64)-.07*Math.sin(pi*u)*v;
    const row=upperPattern(a,Math.max(0,height),.0075+d);
    const rear=Math.cos(2*pi*(a-.5)),bound=Math.sin(v*pi*.5)**1.45;
    const gap=bound*(.065+.009*Math.sin(pi*u)+.005*Math.sin(5*pi*u+2*v)+.004*Math.sin(phase+4*v+side));
    row[0]*=1+.032*bound;row[2]+=rear*gap;
    row[1]-=(side>0?.119:.074)*v*v*L;
    if(height<0)row[1]+=height*.30*L;
    return row;
   };
   const N=28,M=37,wing=piece('articulated overlapping saddle vent '+side,spine,cloth,P,N,M),trim=piece('oxide-bound saddle vent hem '+side,spine,lining,(u,v)=>P(u,.978+.022*v,0,.0011),N,3);
   wing.frustumCulled=false;trim.frustumCulled=false;
   clothFrames.push((phase=0)=>{
    const sample=Number.isFinite(phase)?phase:0;
    for(const [mesh,U,V,vmap,pad] of [[wing,N,M,v=>v,0],[trim,N,3,v=>.978+.022*v,.0011]]){
     const a=mesh.geometry.attributes.position;let k=0;
     for(let j=0;j<=V;j++)for(let i=0;i<=U;i++)a.setXYZ(k++,...P(i/U,vmap(j/V),sample,pad));
     a.needsUpdate=true;mesh.geometry.computeVertexNormals();
    }
   });
  }
  const warm=finish(0xa77d56,'bronze'),oxide=finish(0x483a34,'bronze');
  warm.roughness=.31;warm.metalness=.77;oxide.roughness=.72;oxide.metalness=.47;
  for(let i=0;i<3;i++){
   const [x,y,z]=upperPattern(.567-.003*i,.73-.16*i,.009);
   const base=ball(spine,oxide,x,y,z,.0053,.0061,.0030);base.name='Saddlewing / oxidized button seat';
   const clasp=ball(spine,warm,x,y,z+.0023,.0036,.0048,.0027);clasp.name='Saddlewing / patinated fastening';
  }
 }
 const data=[];
 for(const [j,l]of legs.entries()){
  const side=j?1:-1,th=fit(l.thigh,.003,.004),sh=fit(l.shin,.002,.003);
  clothFrames.push(fitTrouserLeg(shell,l,L,th,sh));data.push({leg:l,th});
  const stripe=(u,v,d=0)=>{const y=(-.027-.35*v)*L,a=side*(1.12+.28*v+(u-.5)*(.54-.27*v)),[rx,rz,zc,xc]=ringAt(th,y);return [xc+(rx+.0028+d)*Math.sin(a),y,zc+(rz+.0028+d)*Math.cos(a)];};
  if(loom){
   const fabric=finish(side<0?0x4d4855:0x5f6162,'wool'),liner=finish(0x5d4548,'wool'),selvage=finish(0xb19b77,'linen');
   const panel=(u,v,phase=0,walk=false,d=0)=>{
    const [a,y,r]=loomLeaf(u,v,side,L,phase,walk);
    const [rx,rz,zc,xc]=ringAt(th,y);
    return [xc+(rx+r+d)*Math.sin(a),y,zc+(rz+r+d)*Math.cos(a)];
   };
   const layers=[],add=(name,m,d,from,to,R)=>{
    const col=48,o=piece(name,l.upper,m,(u,v)=>panel(u,from+(to-from)*v,0,false,d),col,R);
    layers.push({o,d,from,to,R,col});o.frustumCulled=false;
   };
   add('vertical folded riding apron',fabric,0,0,1,50);
   add('turned-back wool facing',liner,-.002,0,1,50);
   add('heavy sewn hem',selvage,.0011,.955,1,4);
   clothFrames.push((phase=0,walk=false)=>{
    for(const {o,d,from,to,R,col}of layers){
     const a=o.geometry.attributes.position;let k=0;
     for(let v=0;v<=R;v++)for(let u=0;u<=col;u++)a.setXYZ(k++,...panel(u/col,from+(to-from)*v/R,phase,walk,d));
     a.needsUpdate=true;o.geometry.computeVertexNormals();
    }
   });
  }
  if(road&&!saddle&&!loom&&j===1){
   const flap=(u,v,d=0)=>{
    const y=( .033-(.262+.125*Math.sin(u*pi*.69))*v)*L,a=.73+.30*v+(u-.5)*(1.75-.66*v);
    const [rx,rz,zc,xc]=ringAt(th,y),air=.008+.008*Math.sin(u*pi)*v+.003*Math.sin(18*u+2*v)*v+d;
    return [xc+(rx+air)*Math.sin(a),y,zc+(rz+air)*Math.cos(a)];
   };
   piece('asymmetric skirt leaf that follows the hip',l.upper,contrast,flap,44,40);
   seam(l.upper,thread,u=>flap(u,.99,.001),.0011);
   for(const u of [.08,.87])seam(l.upper,wine,v=>flap(u,v,.001),.0010);
  }
  piece('graphite thigh inlay '+j,l.upper,band,stripe,18,37);seam(l.upper,piping,v=>stripe(.12,v,.00065),.00065);
 }
 const w=96,h=17,under=piece('bias-cut sewn hip rise',spine,shell,(u,v)=>waistband(u,.02,-.0008),w,h);
 under.frustumCulled=false;
 const a0=new T.Vector3(),other=new T.Vector3(),tmp=new T.Vector3(),mxs=[new T.Matrix4(),new T.Matrix4()],inv=new T.Matrix4();
 const top=Array.from({length:w+1},(_,j)=>new T.Vector3(...waistband(j/w,.09,.0006)));
 const sidePoint=(i,phi)=>{
  const {th}=data[i],s=i?1:-1,angle=s*(phi*(5/3)-pi/3),cutY=th.at(-1)[0]-.017*L;
  const [rx,rz,z,x]=ringAt(th,cutY);
  return tmp.set(x+(rx+.0018)*Math.sin(angle),cutY,z+(rz+.0018)*Math.cos(angle)).applyMatrix4(mxs[i]);
 };
 clothFrames.push(()=>{
  spine.updateMatrix();inv.copy(spine.matrix).invert();
  for(let i=0;i<data.length;i++){data[i].leg.upper.updateMatrix();mxs[i].multiplyMatrices(inv,data[i].leg.upper.matrix);}
  const pos=under.geometry.attributes.position;
  for(let j=0;j<=w;j++){
   const theta=(j/w-.5)*2*pi,turn=Math.abs(theta),side=theta>=0?1:0,edge=Math.min(turn,pi-turn);
   a0.copy(sidePoint(side,turn));other.copy(sidePoint(1-side,turn));
   a0.lerp(other,.5*(1-T.MathUtils.smoothstep(edge,0,.25)));
   for(let row=0;row<=h;row++){
    const v=row/h;tmp.copy(top[j]).lerp(a0,v);
    const e=.0028*Math.sin(2.86*v)*(1-.65*Math.abs(Math.sin(theta)));
    tmp.x+=e*Math.sin(theta);tmp.z+=e*Math.cos(theta);pos.setXYZ(row*(w+1)+j,tmp.x,tmp.y,tmp.z);
   }
  }
  pos.needsUpdate=true;under.geometry.computeVertexNormals();
  if(!under.geometry.hasAttribute('wardrobeRest'))anchorWeave(under,Float32Array.from(pos.array));
 });

}
