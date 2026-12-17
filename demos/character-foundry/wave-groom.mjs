import * as T from 'three';

// Length falls more steeply at the sides. A longer central curtain sits
// behind the shoulder line, and each lock tapers around a genuine S-curve.
export function silkTipOffset(x,y,z,restWeight,phase,walking,out=[0,0,0]){
 const hold=T.MathUtils.smoothstep(-y,.093,.305)*restWeight;
 const input=walking?1:.28,lag=phase*1.06+.76+8.4*z-5.1*x;
 const swing=Math.sin(lag),bounce=Math.cos(phase*2+.45+6.*x);
 out[0]=.0122*hold*input*swing;out[1]=.0051*hold*input*bounce;out[2]=-.0020*hold*input*(1+bounce);return out;
}
export function addWaves(parent,base,width,scalp,{short=false,halfUp=false,curtain=false,ribbon=false,fringeSurface=null}={}){
 const hair=base.clone();
 hair.vertexColors=true;hair.roughness=(curtain||ribbon)?.53:short?.57:.61;hair.customProgramCacheKey=()=>'foundry-waved-strands-v2';
 hair.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec2 waveUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwaveUV=uv;');
  shader.fragmentShader='varying vec2 waveUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float weave=waveUV.x*36.+sin(waveUV.y*14.)*.44+.18*sin(waveUV.y*68.);
   float aaW=1.-smoothstep(.30,1.10,fwidth(weave));
   float glint=.5+.5*cos(weave*6.283185);
   diffuseColor.rgb*=.89+.20*mix(.5,glint,aaW);
  `);
 };
 const seed=n=>{const x=Math.sin(173.36*n+31.117)*46932.417;return x-Math.floor(x);};
 const tips=[],verts=[],idx=[],uv=[],dye=[],count=curtain?43:short?35:halfUp?51:31,step=28,sides=11;
 const scalpPos=scalp.getAttribute('position'),scalpN=scalp.getAttribute('normal');
 const pa=new T.Vector3(),pb=new T.Vector3(),p0=new T.Vector3(),v0=new T.Vector3();
 function follow(angle,elevation,offset){
  const xx=((angle/(2*Math.PI)%1+1)%1)*64,yy=T.MathUtils.clamp(elevation,.0001,.998)*40;
  const i=Math.floor(xx),j=Math.floor(yy),k=i+j*65,s=xx-i,t=yy-j;
  const read=(attr,out)=>out.copy(pa.fromBufferAttribute(attr,k).lerp(pb.fromBufferAttribute(attr,k+1),s))
   .lerp(pa.fromBufferAttribute(attr,k+65).lerp(pb.fromBufferAttribute(attr,k+66),s),t);
  read(scalpPos,p0);read(scalpN,v0).normalize();
  return p0.clone().addScaledVector(v0,offset);
 }
 const clasp=halfUp?follow(Math.PI,.43,.026):null;
 for(let k=0;k<count;k++){
  const f=k/(count-1),a=.79+f*(Math.PI*2-1.58),back=Math.max(0,-Math.cos(a));
  const x=Math.sin(a),z=Math.cos(a),part=k%3;
  const end=curtain?-.153-.221*back-.029*seed(k+5):ribbon?-.150-.182*back-.029*seed(k+5):short?-.079-.039*back-.014*seed(k+5):halfUp?-.103-.088*back-.021*seed(k+5):-.121-.089*back-.014*seed(k+5),sway=(curtain?.004:short?.005:.013)+.012*seed(k+83);
  const tied=halfUp&&back>.43&&k%3!==0;
  const groomPath=tied?[
   follow(a+.23*Math.sin(a),.76-.11*part,-.0018),
   follow(a,.56-.045*part,.0052),
   clasp.clone().add(new T.Vector3(.017*x,.009,.001+part*.003)),
   clasp.clone().add(new T.Vector3(.014*x+.006*Math.sin(k),-.038-.007*part,-.018)),
   new T.Vector3(.031*x+.009*Math.cos(k),end*.83,-.116-.019*back),
   new T.Vector3(.042*x-sway*.31,end-.012,-.105-(ribbon?.075:.027)*back)
  ]:[
   follow(a+.075*Math.sin(a),(short?.49:.60)-.10*part,-.0020),
   follow(a,.21-.025*part,.0049),
   new T.Vector3(x*(width+(short?.020:.027))-sway*.45,end*.46-.007*part,z*(short?.104:.106)-.024),
   new T.Vector3(x*(width+(short?.022:.039))+sway*.42,end*.80,z*(short?.108:.120)-.037-(curtain?.028*back:0)),
   new T.Vector3(x*(width+(short?.016:.050))-sway*.62,end,z*(short?.096:.122)-.040-(curtain?.034*back:0))
  ];
  const center=new T.CatmullRomCurve3(groomPath);
  const M=center.computeFrenetFrames(step,false),first=verts.length/3;
  const tint=.73+.21*seed(k+29);
  for(let i=0;i<=step;i++){
   const t=i/step,c=center.getPointAt(t);
   const root=.08+.92*T.MathUtils.smoothstep(t,.01,.285);
   const pinch=tied?1.-.60*Math.exp(-(((t-.48)/.12)**2)):1.;
   const radius=((short?.0085:halfUp?.0065:.010)+.005*back+.0025*part)*(curtain?.81:halfUp?.78:1)*root*pinch*(1-(short?.75:.93)*T.MathUtils.smoothstep(t,short?.80:.64,1));
   for(let j=0;j<=sides;j++){
    const u=j/sides,theta=u*2*Math.PI;
    const p=c.clone().addScaledVector(M.normals[i],Math.cos(theta)*radius).addScaledVector(M.binormals[i],Math.sin(theta)*radius*(halfUp?.39:.59));
    verts.push(...p.toArray());uv.push(u,t);
    const d=tint*(.86+.14*Math.abs(Math.cos(theta)));dye.push(d,d,d);
    if(i<step&&j<sides){const x0=first+i*(sides+1)+j,x1=x0+sides+1;idx.push(x0,x0+1,x1,x1,x0+1,x1+1);}
   }
  }
 }
 if(curtain||ribbon){
  // Hairline bundles comb down from the part, growing into a contour
  // around the cheeks. Eye line is kept clear; they do not form bangs
  // extruded from the entire scalp boundary.
  for(const sign of [-1,1])for(let j=0;j<(ribbon?(sign===1?10:4):9);j++){
   const f=j/(ribbon?(sign===1?9:3):8),offset=.012*f, part=curtain?-.24:-.33;
   const root=follow(part+sign*(.092+.15*f),.58-.206*f,.00187);
   const curve=new T.CatmullRomCurve3([
    root,new T.Vector3(sign*(.021+offset)+(ribbon?.009:.0),.095-.018*f,.069+.008*f),
    new T.Vector3(sign*(.043+.8*offset),.078-.016*f,.082+.007*f),
    new T.Vector3(sign*(.064+.6*offset),.046-.021*f,.064+.016*f-(ribbon&&sign<0?.012:0)),
    new T.Vector3(sign*(.074+.52*offset),-.024-.037*f,.035+.014*f),
    new T.Vector3(sign*(.082+.96*offset),-.101-.063*f,.009+.012*f)
   ]);
   const frames=curve.computeFrenetFrames(25,false),first=verts.length/3;
   for(let i=0;i<=25;i++){
    const t=i/25,m=curve.getPointAt(t),volume=(.0048+.0011*seed(j+9))*
     T.MathUtils.smoothstep(t,0,.21)*(1.-.95*T.MathUtils.smoothstep(t,.55,1));
    for(let k=0;k<=6;k++){
     const u=k/6,dir=u*2*Math.PI;
     const p=m.clone().addScaledVector(frames.normals[i],volume*Math.sin(dir)).addScaledVector(frames.binormals[i],volume*.57*Math.cos(dir));
     verts.push(...p.toArray());uv.push(u,t);tips.push(T.MathUtils.smoothstep(t,.165,1));
     const c=.67+.13*seed(j+99)+.097*Math.abs(Math.cos(dir));dye.push(c,c,c);
     if(i<25&&k<6){const a=first+i*7+k,b=a+7;idx.push(a,b,a+1,a+1,b,b+1);}
    }
   }
  }
 }
 if((curtain||ribbon)&&fringeSurface){
  // Face-fit panels sweep from the part over the actual forehead. They
  // follow the forehead rays and feather into the temples, not through eyes.
  for(const side of [-1,1])for(let j=0;j<(ribbon?(side>0?6:13):9);j++){
   const count=ribbon?(side>0?6:13):9,f=j/(count-1),part=ribbon?.025:-.014;
   const first=verts.length/3,width=(ribbon?.0053:.0045)+.0012*seed(j+36);
   for(let i=0;i<=19;i++){
    const t=i/19,e=T.MathUtils.smoothstep(t,0,.25),end=1.-.92*T.MathUtils.smoothstep(t,.72,1);
    const middle=part+side*(.004+.017*f+(.046+.017*f)*t**1.14);
    for(let j=0;j<3;j++){
     const span=j-1,x=middle+span*width*e*end;
     const y=.097-.010*f-(.035+.024*f)*t+span*.0012*Math.sin(Math.PI*t);
     const depth=fringeSurface(x,y)+.00151+.00224*Math.sin(Math.PI*t)**.91+.00131*(1-span*span)*e*end;
     const c=.71+.11*(1-span*span)*e;
     verts.push(x,y,depth);uv.push(.5+.43*span,t);dye.push(c,c,c);tips.push(0);
     if(i<19&&j<2){const a=first+i*3+j,b=a+3;idx.push(a,b,a+1,a+1,b,b+1);}
    }
   }
  }
 }
 const g=new T.BufferGeometry().setIndex(idx).setAttribute('position',new T.Float32BufferAttribute(verts,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(dye,3));
 g.computeVertexNormals();
 if(curtain||ribbon){
  const pos=g.getAttribute('position'),rest=Float32Array.from(pos.array),moving=[],delta=[0,0,0];
  g.computeBoundingSphere();g.boundingSphere.radius+=.015;
  for(let i=0;i<pos.count;i++)if(tips[i]>.015&&rest[i*3+1]<-.092)moving.push(i);
  let prior='';
  parent.userData.fitGroom=(phase,walk)=>{
   const token=Math.round(phase*300)+':'+walk;if(token===prior)return;prior=token;
   for(const i of moving){
    const j=i*3,x=rest[j],y=rest[j+1],z=rest[j+2],d=silkTipOffset(x,y,z,tips[i],phase,walk,delta);
    pos.array[j]=x+d[0];pos.array[j+1]=y+d[1];pos.array[j+2]=z+d[2];
   }
   pos.needsUpdate=true;
   g.computeVertexNormals();
  };
 }
 const mesh=new T.Mesh(g,hair);mesh.name=short?'bob-curtain':halfUp?'half-up-tied-waves':'wave-curtain';mesh.castShadow=true;parent.add(mesh);
 if(halfUp){
  const dyedLeather=new T.MeshStandardMaterial({color:ribbon?0x936a43:0x7b624e,roughness:ribbon?.42:.75});
  const ring=new T.Mesh(new T.TorusGeometry(.0145,.0022,8,35),dyedLeather);
  ring.position.copy(clasp);ring.position.z-=.007;ring.rotation.x=.77;ring.scale.set(1.20,.78,.92);ring.castShadow=true;parent.add(ring);
 }
}
