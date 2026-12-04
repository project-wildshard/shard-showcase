import * as T from 'three';

function weave(){
 const c=document.createElement('canvas');c.width=384;c.height=512;
 const g=c.getContext('2d');
 const wash=g.createLinearGradient(0,0,390,460);
 wash.addColorStop(0,'#62756b');wash.addColorStop(.44,'#879589');
 wash.addColorStop(.77,'#657d73');wash.addColorStop(1,'#465f57');
 g.fillStyle=wash;g.fillRect(0,0,384,512);
 for(let x=0;x<384;x+=3){g.fillStyle=x%6?'rgba(28,39,29,.16)':'rgba(215,214,180,.22)';g.fillRect(x,0,1,512);}
 for(let y=0;y<512;y+=4){g.fillStyle=y%8?'rgba(16,33,26,.17)':'rgba(231,222,189,.12)';g.fillRect(0,y,384,1);}
 for(const y of [14,22,37,473,486,492]){
  g.fillStyle=y%2===0?'rgba(206,191,133,.52)':'rgba(35,58,43,.63)';g.fillRect(0,y,384,3);
 }
 const rand=x=>{const y=Math.sin(x*16.113)*43758.5453123;return y-Math.floor(y)};
 for(let j=0;j<65;j++){
  const x=384*rand(j+19),y=512*rand(j+99),r=8+31*rand(j+299);
  const w=g.createRadialGradient(x,y,0,x,y,r);
  w.addColorStop(0,'rgba(32,45,37,.165)');w.addColorStop(1,'rgba(32,45,37,0)');
  g.fillStyle=w;g.fillRect(x-r,y-r,r*2,r*2);
 }
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=6;return t;
}

export function drapedLinen(){
 // Short folded work cloth fed through the existing cast ring. The high point
 // is anchored; less than 4 mm of motion at the free edge.
 const U=32,V=26,px=[],tex=[],ix=[],p=[];
 for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){
  const u=i/U,v=j/V,side=(u-.5);
  const w=.037+.060*v+.029*Math.sin(v*Math.PI*.7);
  const x=-.696+side*w+.019*v*v;
  const y=.668-v*(.249+.048*Math.sin(u*Math.PI*.95))+.006*v*v*Math.sin(u*18.+1.);
  const z=.393+(.018+.019*v)*Math.cos(u*13.+v*.8)-.035*v+.016*Math.sin(v*Math.PI);
  px.push(x,y,z);tex.push(u,1-v);p.push([x,y,z,u,v]);
  if(j&&i){const k=p.length-1,n=U+1;ix.push(k-n-1,k-1,k-n,k-n,k-1,k);}
 }
 const b=new T.BufferGeometry();
 b.setAttribute('position',new T.Float32BufferAttribute(px,3));b.setAttribute('uv',new T.Float32BufferAttribute(tex,2));
 b.setIndex(ix);b.computeVertexNormals();
 const m=new T.MeshStandardMaterial({map:weave(),roughness:.92,side:T.DoubleSide});
 const cloth=new T.Mesh(b,m);cloth.name='Rook shared basin folded linen';cloth.castShadow=true;cloth.receiveShadow=true;
 cloth.userData.pose=t=>{
  const a=b.attributes.position;
  for(let i=0;i<p.length;i++){
   const [x,y,z,u,v]=p[i],q=v*v*v;
   a.setXYZ(i,x+.0014*q*Math.sin(t*3.14159265359+u*3.8),y,z+.0032*q*Math.cos(t*3.14159265359+u*4.7));
  }
  a.needsUpdate=true;
  // Less than 4 mm of displacement; normals from the rest pose remain stable.
 };
 return cloth;
}
