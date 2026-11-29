import * as T from 'three';

export const map=Object.freeze({spanZ:8,seamZ:0,roadHalf:6.25,depthFar:-110,depthNear:28,side:62});
const mix=(a,b,w)=>a+(b-a)*w;
const smooth=(a,b,x)=>{
  const t=T.MathUtils.clamp((x-a)/(b-a),0,1);
  return t*t*(3-2*t);
};
export const seeded=n=>{const k=Math.sin(n*113.137+51.73)*4783.424;return k-Math.floor(k)};
export function groundY(x,z){
  const brink=smooth(map.roadHalf,14,Math.abs(x));
  const east=1-smooth(-42,11,z);
  const w=(.9+Math.sin(z*.083+x*.08)*.62+Math.sin(z*.138-x*.19)*.31);
  const flank=1+Math.sin(x*.106-z*.032)*.63;
  const shelf=2.6*Math.exp(-((x-27)**2+(z+31)**2)/220)+3.3*Math.exp(-((x+28)**2+(z+74)**2)/380);
  return brink*(east*(w*flank+shelf)-.23)+east*brink*.052*Math.sin(x*.8+z*.65);
}
const blueRoad=new T.Color(0x414744), lime=new T.Color(0xa89276), brick=new T.Color(0x91644c),
  scree=new T.Color(0x78634e), dry=new T.Color(0x7e6a44), olive=new T.Color(0x5a653e),
  moss=new T.Color(0x667044), dark=new T.Color(0x4d4337), grey=new T.Color(0x92816d);
function stoneGrain(mat){
  mat.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vGrain;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvGrain=(modelMatrix*vec4(position,1.)).xyz;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vGrain;
float hashG(vec3 x){return fract(sin(dot(x,vec3(71.1,183.4,352.1)))*24357.285);}
float noiseG(vec3 p) {
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(hashG(i),hashG(i+vec3(1,0,0)),f.x),mix(hashG(i+vec3(0,1,0)),hashG(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(hashG(i+vec3(0,0,1)),hashG(i+vec3(1,0,1)),f.x),mix(hashG(i+vec3(0,1,1)),hashG(i+vec3(1,1,1)),f.x),f.y),f.z);
}`).replace('#include <color_fragment>',`#include <color_fragment>
 float q=noiseG(vGrain*.73), s=noiseG(vGrain*14.), p=noiseG(vGrain*49.);
 diffuseColor.rgb *= (.77+.30*q+.14*s+.09*p);
 float rut=exp(-pow(abs(abs(vGrain.x)-2.45)*1.5,2.));
 diffuseColor.rgb *= 1.-.14*rut*smoothstep(2.,-2.,vGrain.z);
 `.replace('smoothstep(2.,-2.,vGrain.z)','(1.-smoothstep(-2.,2.,vGrain.z))'));
  };
  return mat;
}
export function terrain(){
  const w=160, d=196, pos=[], color=[], ix=[], paint=new T.Color();
  // Insert the exact road edges, then subdivide uniformly outward. This makes
  // the clearance and material break part of the mesh rather than an overlay.
  const xs=Array.from({length:w+1},(_,i)=>i<=64?
    mix(-map.side,-map.roadHalf,i/64):i<=96?mix(-map.roadHalf,map.roadHalf,(i-64)/32):
    mix(map.roadHalf,map.side,(i-96)/64));
  for(let j=0;j<=d;j++){
    const z=mix(map.depthNear,map.depthFar,j/d);
    for(let i=0;i<=w;i++){
      const x=xs[i], y=groundY(x,z), off=Math.abs(x);
      pos.push(x,y-.014,z);
      const weight=smooth(5.86,6.55,off);
      const west=smooth(-.6,6.5,z);
      const swash=.5+.5*Math.sin(x*.482+z*.251)*Math.cos(z*.108);
      paint.copy(blueRoad).lerp(lime,west);
      paint.lerp(scree,weight);
      paint.lerp(olive,smooth(7.05,11.0,off)*(.32+.55*swash));
      paint.lerp(dry,weight*.28*(1-swash));
      paint.lerp(moss,.21*weight*swash*smooth(13,35,off));
      paint.multiplyScalar(.79+.38*seeded(i+257*j));
      color.push(paint.r,paint.g,paint.b);
      if(i&&j){
        const c=j*(w+1)+i,b=c-1,d0=c-w-1,a=d0-1;
        ix.push(a,d0,b,b,d0,c);
      }
    }
  }
  const ge=new T.BufferGeometry();
  ge.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  ge.setAttribute('color',new T.Float32BufferAttribute(color,3));
  ge.setIndex(ix);ge.computeVertexNormals();
  const mesh=new T.Mesh(ge,stoneGrain(new T.MeshStandardMaterial({vertexColors:true,roughness:.94})));
  mesh.receiveShadow=true;
  return mesh;
}
function batchFaces(parts,name){
  const p=[], c=[], ii=[], m=new T.Matrix4(), rgb=new T.Color();
  let k=0;
  for(const {geo,x,y,z,yaw=0,tint=grey,vari=.12} of parts){
    m.makeRotationY(yaw).setPosition(x,y,z);
    const a=geo.getAttribute('position');
    for(let i=0;i<a.count;i++){
      const q=new T.Vector3().fromBufferAttribute(a,i).applyMatrix4(m);p.push(q.x,q.y,q.z);
      rgb.copy(tint).multiplyScalar(1+vari*(seeded(k+i)-.5));c.push(rgb.r,rgb.g,rgb.b);
    }
    if(geo.index)for(const i of geo.index.array)ii.push(i+k);
    else for(let i=0;i<a.count;i++)ii.push(i+k);
    k+=a.count;geo.dispose();
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));
  g.setIndex(ii);g.computeVertexNormals();
  const o=new T.Mesh(g,stoneGrain(new T.MeshStandardMaterial({vertexColors:true,roughness:.88})));
  o.name=name;o.receiveShadow=true;return o;
}
function slab(w,d,k){
  const s=new T.Shape(), xy=[[-.49,-.33],[-.36,-.49],[.43,-.49],[.49,-.35],
    [.49,.38],[.36,.49],[-.33,.49],[-.49,.35]];
  for(let j=0;j<xy.length;j++){
    const [i,h]=xy[j];const x=i*w + (seeded(k+j)-.5)*.052,z=h*d+(seeded(k-j)-.5)*.028;
    if(j)s.lineTo(x,z);else s.moveTo(x,z);
  }
  s.closePath();
  return new T.ExtrudeGeometry(s,{depth:.024,bevelThickness:.012,bevelSize:.016,bevelSegments:1,steps:1}).rotateX(-Math.PI/2);
}
export function apron(){
  // Clipped unequal runners in the safe stone apron. Begin beyond seam z=1.3.
  const parts=[];
  for(let j=0;j<27;j++){
    const z=1.36+j*.91;
    let start=-10.8;
    for(let i=0;start<10.76;i++){
      const k=j*30+i, w=Math.min(10.8-start,i===0&&j%2?.57:1.02+seeded(k)*.52);
      const x=start+w/2;
      if(w>.3)parts.push({geo:slab(w-.052,.851,k),x,y:-.022,z,
        tint:new T.Color().copy(Math.abs(Math.abs(x)-4.9)<.75?brick:lime).multiplyScalar(.81+.32*seeded(k+207))});
      start+=w;
    }
  }
  return batchFaces(parts,'West apron · warm ashlar runner');
}
export function verge(){
  const parts=[];
  for(const side of [-1,1]){
    // Hand-set blocks taper into rutted road shoulder. Raised work starts
    // outside the 12.5 m road; no protruding dressing in the lane.
    for(let i=0;i<67;i++){
      const z=-1.6-i*1.13,x=side*(6.48+(i>44?(i-44)*.022:0));
      const h=.14+.079*seeded(i+side);
      parts.push({geo:new T.BoxGeometry(.26,h,1.055),x,y:groundY(x,z)+h*.44,z,
        tint:new T.Color().copy(grey).lerp(dark,seeded(i*7+side)*.36)});
    }
    // Retained banks, small cut stones, then a larger jagged bedrock ridge.
    for(let j=0;j<35;j++){
      const z=-7-j*1.56,x=side*(9.35+.49*Math.sin(j*.32)+.025*j);
      const hs=.41+.39*seeded(j*29+side);
      for(let i=0;i<2;i++){
        const geo=new T.DodecahedronGeometry(.6,0).scale(.87+seeded(j+4)*.21,hs,1.26+seeded(j+side)*.85);
        const yy=groundY(x,z)+hs*(.34+i*.60);
        parts.push({geo,x:x+side*i*.27,y:yy,z:z+i*.39,yaw:seeded(j*2+i)*Math.PI,
          tint:new T.Color().copy(grey).lerp(dark,.25+seeded(j*23+i)*.24)});
      }
    }
    for(let j=0;j<37;j++){
      const z=-6-j*2.35,x=side*(10.7+6.0*seeded(j*2+side)+(j>22?4:0));
      const geo=new T.IcosahedronGeometry(.73,0).scale(1.2+seeded(j*3)*1.72,.45+seeded(j+side)*1.32,1.1+seeded(j)*1.3);
      parts.push({geo,x,y:groundY(x,z)+.13,z,yaw:seeded(j*5+side)*Math.PI,tint:scree,vari:.43});
    }
  }
  return batchFaces(parts,'East verge · curbs and weathered dry stone');
}
