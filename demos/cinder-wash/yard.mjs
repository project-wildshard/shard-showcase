import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {rand} from './kit.mjs';

// Render-only site dressing. Keep the local donor apron and both standalone exports separate.
export function lotBackdrop(scene,make,P){
 const r=rand(475920), group=new T.Group();scene.add(group);
 const palettes=[P(0x586452),P(0x68715a),P(0x474f42),P(0x394f43),P(0x6f695a)];
 const groundMat=new T.MeshStandardMaterial({vertexColors:true,roughness:1});
 const verge=(cx,cz,ex,ez,alt)=>{
  const g=new T.PlaneGeometry(ex,ez,42,28);g.rotateX(-Math.PI/2);const q=g.attributes.position,colors=[];
  const tone=new T.Color();
  for(let i=0;i<q.count;i++){
   const x=q.getX(i),z=q.getZ(i),dx=x/ex*2,dz=z/ez*2,k=Math.max(0,1-dx*dx-dz*dz);
   const y=Math.pow(k,1.5)*(alt+.24*Math.cos(x*.95+2.8)+.19*Math.sin(z*1.92+x*.78)+.11*Math.sin(x*3.6-z*2.3));
   q.setY(i,y);
   tone.setHex(y<.08?0x5e5b4a:y>.63?0x5e6951:0x67664d);
   tone.offsetHSL(.012*Math.cos(x*.552+z*.55),.035*Math.sin(z*1.65),.052*Math.sin(x*.77+z*.71)+.023*Math.cos(x*5));
   colors.push(tone.r,tone.g,tone.b);
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();
  const obj=make(g,groundMat,cx,-.077,cz);obj.castShadow=false;return obj;
 };
 const areas=[[-13,3.3,10.5,24,1.21],[11,1.4,14.37,21,1.26],[-4,-11.1,34,11.3,2.53],[-1,-25.5,69,26,5.10],[-48,-29,48,31,9.30],[32,-32,44,30,7.20]];
 const surrounds=areas.map(a=>verge(...a));
 const fillGeo=new T.PlaneGeometry(255,211,1,1);fillGeo.rotateX(-Math.PI/2);
 const fill=make(fillGeo,P(0x5c6050),0,-.165,-43);fill.castShadow=false;
 const ray=new T.Raycaster(), down=new T.Vector3(0,-1,0), eye=new T.Vector3();
 scene.updateMatrixWorld(true);
 function elevation(x,z){eye.set(x,22,z);ray.set(eye,down);return ray.intersectObjects([...surrounds,fill],false)[0]?.point.y??-.165;}

 function groveProto(n){
  const seed=rand(4556+n*98), trunk=[], leaves=[[],[],[]], v=(...x)=>new T.Vector3(...x), unit=v(0,1,0);
  const rod=(a,b,w,len,bin,k=6)=>{
   const d=b.clone().sub(a), m=new T.Matrix4().compose(a.clone().lerp(b,.5),new T.Quaternion().setFromUnitVectors(unit,d.clone().normalize()),v(1,1,1));
   bin.push(new T.CylinderGeometry(len,w,d.length(),k).applyMatrix4(m));
  };
  rod(v(0,0,0),v(.035,2.95,.025),.087,.013,trunk,7);
  for(let j=0;j<13;j++){
   const height=.53+j*.178, reach=(3.23-height)*(.255+seed()*.065);
   for(let k=0;k<4;k++){
    const a=k*Math.PI*.5+j*2.39+(seed()-.5)*.55, d=v(Math.sin(a),0,Math.cos(a)), e=v(Math.cos(a),0,-Math.sin(a));
    const from=v(.025,height,.025), end=from.clone().addScaledVector(d,reach).add(v(0,(seed()-.6)*.21,0));
    rod(from,end,.0145,.003,trunk);
    const geom=new T.BufferGeometry(), pos=[], idx=[];
    for(let h=0;h<=4;h++){
     const u=h/4, w=Math.sin(Math.PI*u)*(.21+seed()*.065)*reach, q=from.clone().lerp(end,u);
     const pts=[q.clone().addScaledVector(e,-w),q.clone().addScaledVector(e,w),q.clone().add(v(0,reach*.13*Math.sin(Math.PI*u),0))];
     for(const p of pts)pos.push(p.x,p.y,p.z);
     if(h){const j=(h-1)*3;idx.push(j,j+2,j+3,j+2,j+5,j+3,j+1,j+4,j+2,j+2,j+4,j+5,j,j+3,j+1,j+1,j+3,j+4);}
    }
    geom.setAttribute('position',new T.Float32BufferAttribute(pos,3));geom.setIndex(idx);geom.computeVertexNormals();
    leaves[(j+k)%3].push(geom);
   }
  }
  return [
   [mergeGeometries(trunk),palettes[4]],
   ...leaves.map((arr,i)=>[mergeGeometries(arr),palettes[i===0?0:i===1?2:3]])
  ];
 }
 const spots=[[],[],[]];
 for(let i=0;i<116;i++){
  const side=i%9===0, x=side?-12-r()*8:-52+r()*102, z=side?-7+r()*24:-17-r()*24;
  const h=elevation(x,z),s=.63+r()*1.39;
  spots[i%3].push([x,h-.048,z,s,r()*6.3]);
 }
 const o=new T.Object3D();
 spots.forEach((vals,i)=>{
  groveProto(i).forEach(([g,m])=>{
   m.side=T.DoubleSide;
   const instances=new T.InstancedMesh(g,m,vals.length);
   vals.forEach(([x,y,z,s,ry],n)=>{
    o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.set(s*.82,s,s*.82);o.updateMatrix();
    instances.setMatrixAt(n,o.matrix);
   });
   instances.castShadow=false;instances.receiveShadow=true;group.add(instances);
  });
 });
 const rock=new T.IcosahedronGeometry(1,1);
 for(let i=0;i<23;i++){
  const x=-7.4-r()*2.5,z=-4.1+r()*13.3,s=.10+.43*r(), o=make(rock,palettes[i%5],x,Math.max(-.004,elevation(x,z))+s*.16,z);
  o.rotation.set(r()*2,r()*2,r()*2);o.scale.set(s,s*.52,s*.96);
 }
 // Rushes and three-leaf clusters on the margins, away from the doorway.
 const grass=[[],[],[]];
 for(let i=0;i<154;i++){
  const x=i%3===0?-6.7-r()*1.75:4.0+r()*1.07,z=-4.1+r()*13.97;
  const h=.056+r()*.220;
  for(let j=0;j<8;j++){
   const a=r()*6.28,dx=Math.cos(a),dz=Math.sin(a),l=.035+r()*.11;
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute([x,0,z,x+dx*.011,0,z+dz*.011,x+dz*l*.45,h*.61,z-dx*l*.42,x-dx*l,h,z-dz*l],3));
   g.setIndex([0,1,2,0,2,3,2,1,3]);g.computeVertexNormals();grass[(i+j)%3].push(g);
  }
 }
 grass.forEach((bin,i)=>{const m=palettes[i];m.side=T.DoubleSide;make(mergeGeometries(bin),m,0,.003,0);});
}
export function wetPatch(seed,base=0x657170){
 const r=rand(seed),c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');
 const im=ctx.createImageData(128,128), rgb=[(base>>16)&255,(base>>8)&255,base&255];
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){
  const X=(x-64)/61,Y=(y-64)/61,a=Math.atan2(Y,X);
  const d=Math.sqrt(X*X+Y*Y),rim=.72+.062*Math.sin(a*3+seed)+.104*Math.sin(a*5+2.3)+.043*Math.cos(a*9);
  const fading=Math.max(0,Math.min(1,(rim-d)*8.5));
  const at=(y*128+x)*4, f=.90+.18*r()+.11*Y;
  for(let j=0;j<3;j++)im.data[at+j]=rgb[j]*f;
  im.data[at+3]=fading*(151+r()*46)*(.94-d*.12);
 }
 ctx.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t;
}
