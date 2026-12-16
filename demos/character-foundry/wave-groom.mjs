import * as T from 'three';

// Length falls more steeply at the sides. A longer central curtain sits
// behind the shoulder line, and each lock tapers around a genuine S-curve.
export function addWaves(parent,base,width,scalp,{short=false}={}){
 const hair=base.clone();
 hair.vertexColors=true;hair.roughness=short?.57:.61;hair.customProgramCacheKey=()=>'foundry-waved-strands-v2';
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
 const verts=[],idx=[],uv=[],dye=[],count=short?35:31,step=28,sides=11;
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
 for(let k=0;k<count;k++){
  const f=k/(count-1),a=.79+f*(Math.PI*2-1.58),back=Math.max(0,-Math.cos(a));
  const x=Math.sin(a),z=Math.cos(a),part=k%3;
  const end=short?-.079-.039*back-.014*seed(k+5):-.121-.089*back-.014*seed(k+5),sway=(short?.005:.013)+.012*seed(k+83);
  const center=new T.CatmullRomCurve3([
   follow(a+.075*Math.sin(a),(short?.49:.60)-.10*part,-.0020),
   follow(a,.21-.025*part,.0049),
   new T.Vector3(x*(width+(short?.020:.027))-sway*.45,end*.46-.007*part,z*(short?.104:.106)-.024),
   new T.Vector3(x*(width+(short?.022:.039))+sway*.42,end*.80,z*(short?.108:.120)-.037),
   new T.Vector3(x*(width+(short?.016:.050))-sway*.62,end,z*(short?.096:.122)-.040)
  ]);
  const M=center.computeFrenetFrames(step,false),first=verts.length/3;
  const tint=.73+.21*seed(k+29);
  for(let i=0;i<=step;i++){
   const t=i/step,c=center.getPointAt(t);
   const root=.08+.92*T.MathUtils.smoothstep(t,.01,.285);
   const radius=((short?.0085:.010)+.005*back+.0025*part)*root*(1-(short?.75:.93)*T.MathUtils.smoothstep(t,short?.80:.64,1));
   for(let j=0;j<=sides;j++){
    const u=j/sides,theta=u*2*Math.PI;
    const p=c.clone().addScaledVector(M.normals[i],Math.cos(theta)*radius).addScaledVector(M.binormals[i],Math.sin(theta)*radius*.59);
    verts.push(...p.toArray());uv.push(u,t);
    const d=tint*(.86+.14*Math.abs(Math.cos(theta)));dye.push(d,d,d);
    if(i<step&&j<sides){const x0=first+i*(sides+1)+j,x1=x0+sides+1;idx.push(x0,x0+1,x1,x1,x0+1,x1+1);}
   }
  }
 }
 const g=new T.BufferGeometry().setIndex(idx).setAttribute('position',new T.Float32BufferAttribute(verts,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(dye,3));
 g.computeVertexNormals();
 const mesh=new T.Mesh(g,hair);mesh.name=short?'bob-curtain':'wave-curtain';mesh.castShadow=true;parent.add(mesh);
}
