import * as T from 'three';
export const site={origin:[-210,0,40],bench:[0,16,0],footHalf:1.14,trailMin:-19,trailMax:1.55,
  seatedEye:[.1600037,17.48,0],seatedTarget:[86,15.7,-13]};
const mix=T.MathUtils.lerp, clamp=T.MathUtils.clamp;
function smooth(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
export const seed=n=>{const f=Math.sin(n*178.515+5.31)*4141.451;return f-Math.floor(f)};
export const trailZ=x=>.93*Math.sin(x*.36)-.034*x+.58*(1-Math.cos(x*.25));
export const trailY=x=>16-.76*smooth(-2,-23,x)+.055*Math.sin(x*.48)*smooth(-.4,-9,x);
const shale=new T.Color('#77695a'), fresh=new T.Color('#8d775d'), sepia=new T.Color('#624f49'),
  lichen=new T.Color('#777d58'), clay=new T.Color('#a88e71'), dirt=new T.Color('#775d41'), green=new T.Color('#545f45');
const bands=[16,15.1,14.35,12.9,12.47,11.9,10.62,10.21,8.9,7.75,7.38,6.2,4.9,4.41,3.12,1.8,.4,-1.2];
const widen=[1,1.04,1.085,1.12,1.16,1.13,1.22,1.25,1.28,1.33,1.39,1.34,1.44,1.47,1.58,1.63,1.70,1.74];
export function rim(t){
  const spike=1+.12*Math.cos(3*t)+.06*Math.sin(5*t-.4)+.03*Math.cos(11*t+.2);
  return [-10+(13+.9*Math.cos(t))*Math.cos(t)*spike,7.0*Math.sin(t)*spike+.55*Math.sin(2*t)];
}
export function topY(x,z){
  const off=Math.abs(z-trailZ(x)),blend=smooth(site.footHalf,3.05,off);
  const wrinkle=.46*Math.sin(.39*z+.56*x)+.21*Math.cos(.71*z-.47*x)+.14*Math.sin(1.4*x+.2*z);
  return trailY(x)+blend*(wrinkle+.24*Math.sin(.3*x-.8*z));
}
function mesh(verts,cs,indices,name){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));
  g.setIndex(indices);g.computeVertexNormals();
  const ma=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.98});
  ma.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vLedge;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvLedge=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vLedge;
float rockHash(vec3 p){return fract(sin(dot(p,vec3(49.1,79.7,201.6)))*6547.629);}
float rockNoise(vec3 p){
 vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(mix(rockHash(i),rockHash(i+vec3(1,0,0)),f.x),
  mix(rockHash(i+vec3(0,1,0)),rockHash(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(rockHash(i+vec3(0,0,1)),rockHash(i+vec3(1,0,1)),f.x),
  mix(rockHash(i+vec3(0,1,1)),rockHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`).replace('#include <color_fragment>',`#include <color_fragment>
  float gr=rockNoise(vLedge*18.), q=rockNoise(vLedge*.8);
  float seam=sin(vLedge.y*10.5+vLedge.x*.18+q*.62);
  float shelf=1.-.11*pow(.5+.5*seam,6.);
  diffuseColor.rgb*=shelf*(.75+.36*q+.20*gr);
`);
  };
  const o=new T.Mesh(g,ma);o.name=name;o.receiveShadow=true;return o;
}
export function buildLookout(){
  const group=new T.Group(),v=[],c=[],ix=[],n=112,nr=48;
  const tint=new T.Color();
  // Top radius connects with the highest ring of the rock wall (no rim seam).
  for(let j=0;j<=nr;j++){
    for(let i=0;i<=n;i++){
      const a=i/n*Math.PI*2,[rX,rZ]=rim(a),f=j/nr;
      const x=mix(-10,rX,f),z=rZ*f,y=topY(x,z);
      const edge=Math.abs(z-trailZ(x)), key=j*(n+1)+i;
      v.push(x,y,z);
      tint.copy(clay).lerp(dirt,.33+seed(key)*.34);
      tint.lerp(lichen,smooth(.87,2.1,edge)*(.48+.42*seed(key+17)));
      tint.lerp(green,smooth(2.4,5.8,edge)*(.14+.35*seed(key+97)));
      tint.multiplyScalar(.89+.19*seed(key+8));c.push(tint.r,tint.g,tint.b);
      if(j&&i){const k=j*(n+1)+i,a=k-n-2,b=a+1,d=k-1;ix.push(a,b,d,b,k,d);}
    }
  }
  group.add(mesh(v,c,ix,'Heather Shelf · worn serpentine tread'));
  const vv=[],cc=[],ind=[];
  for(let j=0;j<bands.length;j++){
    for(let i=0;i<=n;i++){
      const a=i/n*Math.PI*2,[x,z]=rim(a), f=widen[j], cut=j===0?0:.36*Math.sin(a*13+j*.33);
      const yy=j===0?topY(x,z):bands[j]+.28*Math.sin(a*4+j*.2)+.18*Math.cos(a*9+j*.51);
      vv.push(-10+(x+10)*f+cut*Math.cos(a),yy,z*f+cut*Math.sin(a));
      tint.copy(j%3===0?fresh:shale).lerp(sepia,.15+.3*seed(j*97+i));
      if(j<3)tint.lerp(lichen,.14+.20*seed(i));
      tint.multiplyScalar(.90+.20*seed(j*75+i+6));cc.push(tint.r,tint.g,tint.b);
      if(i&&j){const k=j*(n+1)+i,a=k-n-2,b=a+1,d=k-1;ind.push(a,d,b,b,d,k);}
    }
  }
  const wall=mesh(vv,cc,ind,'Heather Shelf · continuous exposed rock strata');
  wall.castShadow=true;group.add(wall);return group;
}
export function valleyY(x,z){
  const basin=1.12*Math.sin(x*.074-z*.055)+.66*Math.sin(x*.043+z*.093)
   +.58*Math.cos(x*.042-z*.061);
  const far=smooth(28,110,x);
  return -1.63+.34*basin+far*(1.40+.71*Math.sin(z*.15+x*.11));
}
export function buildValley(){
  const p=[],c=[],ix=[],xCount=110,zCount=122,tint=new T.Color();
  for(let j=0;j<=zCount;j++){
    const z=mix(-245,245,j/zCount);
    for(let i=0;i<=xCount;i++){
      const x=mix(-165,163,i/xCount),y=valleyY(x,z);
      p.push(x,y,z);tint.copy(green).lerp(lichen,.40+.29*Math.sin(x*.22+z*.12));
      tint.lerp(dirt,.17+.11*Math.sin(x*.5-z*.4));tint.multiplyScalar(.84+.28*seed(j*(xCount+1)+i));
      c.push(tint.r,tint.g,tint.b);
      if(i&&j){const k=j*(xCount+1)+i,a=k-xCount-2,b=a+1,d=k-1;ix.push(a,d,b,b,d,k);}
    }
  }
  return mesh(p,c,ix,'Western valley · open woods backdrop');
}

// Slanted, slab-sided sandstone ribs with unequal break heights. Deliberately
// not a convex rock scatter: each vertical rib bridges from below the shelf
// to a matching ledge and has two different retreat angles.
export function erosionRibs(){
  const p=[],c=[],ind=[],rgb=new T.Color(),segs=11,levels=8;
  const pieces=[
    [-13.6, 6.1, 4.3, 2.05,-.07,14.1],[-9.2, 7.75, 3.2, 2.06,-.09,12.5],
    [-5.4, 7.07, 3.3, 2.28,-.15,14.7],[-1.5, 6.0, 3.5, 2.53,-.22,14.15],
    [1.36, 3.8, 3.03, 2.42,-.25,13.7],[3.55, .95, 2.68, 2.33,-.29,15.0],
    [-17.5,-5.16,3.5,2.1,-.21,12.1],[-8.4,-7.72,3.53,2.11,-.12,13.8],
  ];
  for(let id=0;id<pieces.length;id++){
    const [gx,gz,rx,rz,lean,h]=pieces[id],start=p.length/3;
    for(let j=0;j<=levels;j++)for(let i=0;i<=segs;i++){
      const k=i%segs, f=j/levels, a=2*Math.PI*k/segs;
      const grad=[1.12,1.00,1.12, .86,.83,.88,.63,.54,.12][j];
      const factor=grad*(.82+.36*seed(id*107+k*8)+.08*seed(j*19+k+id));
      const x=gx+Math.cos(a)*rx*factor+lean*(j-3);
      const z=gz+Math.sin(a)*rz*factor+(gz>0?-.16:.16)*j;
      const y=-1+(h+1)*f+.81*Math.sin(.68*k+id)*Math.sin(f*Math.PI);
      p.push(x,y,z);
      rgb.copy(j%2===0?fresh:shale).lerp(sepia,.14+.39*seed(id*21+j*7+k));
      rgb.lerp(lichen,(j>=levels-2?.20:.035)*seed(k+j+id))
        .multiplyScalar(.9+seed(id*200+j*31+k)*.19);
      c.push(rgb.r,rgb.g,rgb.b);
      if(i&&j){const m=start+j*(segs+1)+i,a=m-segs-2,b=a+1,d=m-1;ind.push(a,d,b,b,d,m);}
    }
  }
  const o=mesh(p,c,ind,'Sandstone · stepped fracture ribs');
  o.castShadow=true;return o;
}

export function distantFirGeometry(){
  const p=[],color=[],idx=[],edge=7,tint=new T.Color();
  function point(x,y,z,t){
    p.push(x,y,z);color.push(t.r,t.g,t.b);return p.length/3-1;
  }
  const trunk=new T.Color('#665947'), needles=new T.Color('#52694e');
  for(let j=0;j<5;j++){
    const h=.82+j*.79,r=1.25-j*.207;
    for(let i=0;i<edge;i++){
      const a=2*Math.PI/edge*i+(.23*j), b=a+.38;
      const s0=point(Math.cos(a)*r,h-.22,Math.sin(a)*r,tint.copy(needles).multiplyScalar(.83+seed(i*7+j)*.19));
      const s1=point(Math.cos(b)*r*.65,h+.09,Math.sin(b)*r*.65,tint.copy(needles).multiplyScalar(.96+seed(i*3-j)*.13));
      const tip=point(0,h+1.57,0,tint.copy(needles).multiplyScalar(1.15));
      idx.push(s0,tip,s1);
      const c=a+2*Math.PI/edge;
      const s2=point(Math.cos(c)*r,h-.22,Math.sin(c)*r,needles);
      idx.push(s1,tip,s2);
    }
  }
  for(let i=0;i<5;i++){
    const a=i*Math.PI*.4,b=a+Math.PI*.4;
    const s=point(Math.cos(a)*.115,0,Math.sin(a)*.115,trunk);
    const t=point(Math.cos(b)*.115,0,Math.sin(b)*.115,trunk);
    const u=point(Math.cos(b)*.065,3.13,Math.sin(b)*.065,trunk);
    const v=point(Math.cos(a)*.065,3.13,Math.sin(a)*.065,trunk);
    idx.push(s,t,v,v,t,u);
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(color,3));g.setIndex(idx);g.computeVertexNormals();
  return g;
}
