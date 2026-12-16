import * as T from 'three';

const coin=n=>{const x=Math.sin(n*129.11+77.24)*45351.131;return x-Math.floor(x);};

// Closely placed, textured locs with separate roots, controlled side parts,
// fine twists and short tips. Geometry rather than floating billboards.
export function addLocs(parent,baseStyle,cap,width){
 const color=baseStyle.clone();
 color.vertexColors=true;color.roughness=.83;
 color.customProgramCacheKey=()=>'foundry-loc-fibers';
 color.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 fiberUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfiberUV=uv;');
  s.fragmentShader='varying vec2 fiberUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float twist=fiberUV.x*12.+fiberUV.y*59.+.16*sin(28.*fiberUV.y);
   float strands=.5+.5*sin(twist*6.283185);
   float detail=1.-smoothstep(.4,1.3,fwidth(twist));
   diffuseColor.rgb*=.84+.25*mix(.5,strands,detail);
  `);
 };
 const P=cap.getAttribute('position'),Q=cap.getAttribute('normal'),pa=new T.Vector3(),pb=new T.Vector3(),p0=new T.Vector3(),n0=new T.Vector3();
 const verts=[],ix=[],uv=[],tint=[];
 function attach(theta,v,offset){
  const u=((theta/(2*Math.PI)%1+1)%1)*64,y=T.MathUtils.clamp(v,.001,.999)*40;
  const i=Math.floor(u),j=Math.floor(y),k=j*65+i,f=u-i,h=y-j;
  const sample=(a,b)=>b.copy(pa.fromBufferAttribute(a,k).lerp(pb.fromBufferAttribute(a,k+1),f))
   .lerp(pa.fromBufferAttribute(a,k+65).lerp(pb.fromBufferAttribute(a,k+66),f),h);
  sample(P,p0);sample(Q,n0).normalize();
  return p0.clone().addScaledVector(n0,offset);
 }
 for(let k=0;k<33;k++){
  const s=k/32,a=.65+s*(Math.PI*2-1.30),x=Math.sin(a),z=Math.cos(a),back=Math.max(0,-z),lead=1-T.MathUtils.smoothstep(back,0,.80);
  const phase=coin(k*4+2)*2*Math.PI,spread=.014+.014*coin(k*4+5),size=.0053+.0021*coin(k*4+7);
  const length=-.134-.078*back-.029*coin(k*4+11),root=.63+.23*coin(k*4+4);
  const rail=new T.CatmullRomCurve3([
   attach(a+.14*Math.sin(a+phase),root,-.0017),
   attach(a,.265,.0020),
   new T.Vector3(x*(width+.018+spread*.31),.003-.009*back,z*.095-.026+lead*.005),
   new T.Vector3(x*(width+.029+spread*.64)+.007*Math.sin(phase),-.075,z*.107-.028+lead*.023),
   new T.Vector3(x*(width+.035+spread)+.008*Math.cos(phase),length,z*.121-.032+lead*.037)
  ]);
  const rows=32,sides=9,offset=verts.length/3,F=rail.computeFrenetFrames(rows,false),value=.67+.39*coin(k*5+43);
  for(let i=0;i<=rows;i++){
   const v=i/rows,point=rail.getPointAt(v);
   const rootFade=.15+.85*T.MathUtils.smoothstep(v,0,.185),tipFade=1-.88*T.MathUtils.smoothstep(v,.78,1);
   for(let j=0;j<=sides;j++){
    const u=j/sides,t=u*Math.PI*2;
    const twist=.89+.12*Math.sin(t*3-v*125.+phase)+.052*Math.sin(t*7+v*176.+phase);
    const r=size*rootFade*tipFade*twist;
    const p=point.clone().addScaledVector(F.normals[i],Math.cos(t)*r).addScaledVector(F.binormals[i],Math.sin(t)*r*.86);
    verts.push(...p.toArray());uv.push(u,v);
    const c=value*(.88+.13*Math.sin(t+phase)**2);tint.push(c,c,c);
    if(i<rows&&j<sides){const A=offset+i*(sides+1)+j,B=A+sides+1;ix.push(A,A+1,B,B,A+1,B+1);}
   }
  }
 }
 const geo=new T.BufferGeometry().setIndex(ix);
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3)).setAttribute('uv',new T.Float32BufferAttribute(uv,2)).setAttribute('color',new T.Float32BufferAttribute(tint,3)).computeVertexNormals();
 const mesh=new T.Mesh(geo,color);mesh.name='rooted-locks';mesh.castShadow=true;parent.add(mesh);
}
