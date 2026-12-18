import * as T from 'three';
import {ringAt} from './garment-cuff.mjs';
import {anchorWeave} from './garment-finish.mjs';

export function kneeBlend(y,L){
 return 1-T.MathUtils.smoothstep(y,-.448*L,-.336*L);
}

// The named gaiter owns the contact surface. Limit only the rings that
// descend into it, leaving the trouser's visible upper cut untouched.
export function tuckShinRing(rings,y,L,boot,cloth){
 if(boot==='moon-cantor-tidebone-overboots'&&y<-.120*L){
  const [rx,rz,z,x]=ringAt(rings,y),[cx,cz,cd,cc]=cloth;
  const ease=Math.min(1,(rx+.0021)/(cx+Math.abs(cc-x)),(rz+.0021)/(cz+Math.abs(cd-z)));
  const t=1-T.MathUtils.smoothstep(y/L,-.216,-.120);
  return [cx*(1-t*(1-ease)),cz*(1-t*(1-ease)),cd+(z-cd)*t,cc+(x-cc)*t];
 }
 const bell=boot==='frost-shepherd-bellgrove-boots',silk=boot==='frost-shepherd-lilac-step';
 if((boot==='frost-shepherd-river-boots'||bell||silk)&&y<(bell?-.256:silk?-.295:-.295)*L){
  const [rx,rz,z,x]=ringAt(rings,y),[cx,cz,cd,cc]=cloth;
  const t=1-T.MathUtils.smoothstep(y/L,bell?-.289:silk?-.320:-.327,bell?-.256:-.295);
  const q=Math.min(1,(rx+.0027)/(cx+Math.abs(cc-x)),(rz+.0027)/(cz+Math.abs(cd-z)));
  return [cx*(1-t*(1-q)),cz*(1-t*(1-q)),cd+(z-cd)*t,cc+(x-cc)*t];
 }
 if(boot==='moon-cantor-boots-terrace'&&y<-.161*L){
  const [rx,rz,z,x]=ringAt(rings,y),[cx,cz,cd,cc]=cloth,t=1-T.MathUtils.smoothstep(y/L,-.224,-.161);
  const q=Math.min(1,(rx+.0028)/(cx+Math.abs(cc-x)),(rz+.0028)/(cz+Math.abs(cd-z)));
  return [cx*(1-t*(1-q)),cz*(1-t*(1-q)),cd+(z-cd)*t,cc+(x-cc)*t];
 }
 if(boot==='cinder-witch-evenshade-boots'&&y<-.197*L){
  const [rx,rz,z,x]=ringAt(rings,y),[cx,cz,cd,cc]=cloth;
  const t=1-T.MathUtils.smoothstep(y/L,-.222,-.197),cap=.0018;
  const k=t*(1-Math.min(1,(rx+cap)/(cx+Math.abs(cc-x)),(rz+cap)/(cz+Math.abs(cd-z))));
  return [cx*(1-k),cz*(1-k),cd+(z-cd)*t,cc+(x-cc)*t];
 }
 if(boot==='heron-patrol-boots'&&y<-.151*L){
  const [rx,rz,z,x]=ringAt(rings,y),[cx,cz,cd,cc]=cloth;
  const t=1-T.MathUtils.smoothstep(y/L,-.207,-.151),cap=.0002;
  const k=t*(1-Math.min(1,(rx+cap)/(cx+Math.abs(cc-x)),(rz+cap)/(cz+Math.abs(cd-z))));
  return [cx*(1-k),cz*(1-k),cd+(z-cd)*t,cc+(x-cc)*t];
 }
 if((boot==='ravene-fitted-boot'||boot==='inkpetal-wrap-boot')&&y<(boot==='inkpetal-wrap-boot'?-.254:-.187)*L){
  const [rx,rz,z,x]=ringAt(rings,y),[cx,cz,cd,cc]=cloth;
  const inkpetal=boot==='inkpetal-wrap-boot';
  const t=1-T.MathUtils.smoothstep(y/L,inkpetal?-.295:-.226,inkpetal?-.254:-.187);
  const cap=.0031;
  const ease=Math.min(1,(rx+cap)/(cx+Math.abs(cc-x)),(rz+cap)/(cz+Math.abs(cd-z)));
  return [cx*(1-t*(1-ease)),cz*(1-t*(1-ease)),cd+(z-cd)*t,cc+(x-cc)*t];
 }

 const tide=boot==='tide-physician-boots-1',kiln=boot==='ember-smith-boots-1',court=boot==='mirror-duelist-boots-1',dawn=boot==='glass-oracle-boots-1',cinder=boot==='cinder-witch-boots-0',laurel=boot==='hollow-monk-boots-1',breakwater=boot==='salt-marshal-boots-1',marsh=boot==='mire-stalker-boots-0',frost=boot==='frost-shepherd-boots-0',reef=boot==='reef-weaver-boots-0';
 // Preserve the visible leg up to the lip; below that, keep the
 // trousers inside the fitted ankle gaiter through each fold.
 if(kiln||court||dawn||cinder||laurel||breakwater||marsh||frost||reef){
  const mouth=court?-.296:(dawn||laurel)?-.268:cinder?-.212:breakwater?-.221:marsh?-.198:frost?-.210:reef?-.212:-.245,heel=court?-.342:(dawn||laurel)?-.311:cinder?-.258:breakwater?-.270:marsh?-.242:(frost||reef)?-.256:-.284;
  if(y>=mouth*L)return cloth;
  const [rx,rz,rd,rc]=ringAt(rings,y),[x,z,zd,xc]=cloth;
  const t=1-T.MathUtils.smoothstep(y/L,heel,mouth);
  const scale=Math.min(1,(rx+.0014)/(x+Math.abs(xc-rc)),(rz+.0014)/(z+Math.abs(zd-rd)));
  const k=t*(1-scale);
  return [x*(1-k),z*(1-k),zd+(rd-zd)*k,xc+(rc-xc)*k];
 }
 if((boot!=='salt-marshal-boots-0'&&!tide)||y>=(tide?-.214:-.207)*L)return cloth;
 const [bx,bz,bd,bc]=ringAt(rings,y);
 const [cx,cz,cd,cc]=cloth, f=1-T.MathUtils.smoothstep(y/L,tide?-.258:-.253,tide?-.214:-.207);
 const allowance=(tide?.0015:.0027)+(tide?.0040:.0032)*T.MathUtils.smoothstep(y/L,-.351,tide?-.258:-.253);
 const scale=Math.min(1,(bx+allowance)/(cx+Math.abs(cc-bc)),(bz+allowance)/(cz+Math.abs(cd-bd)));
 const w=f*(1-scale);
 return [cx*(1-w),cz*(1-w),cd+(bd-cd)*w,cc+(bc-cc)*w];
}

// One continuous trouser panel. The knee has a shaped allowance and
// uses both joints over a short span instead of joining two open tubes.
export function kneePatchUV(u,v,L,top,hem){
 const q=2*u-1,theta=q*(.78+.198*Math.sin(Math.PI*v));
 const y=(-.393+.113*(.5-v)-.015*q*q)*L;
 return [((theta/(2*Math.PI))+1)%1,T.MathUtils.clamp((y-top)/(hem-top),0,1),
  .0027+.0042*Math.sin(Math.PI*u)*Math.sin(Math.PI*v)];
}
export function fitTrouserLeg(material,leg,L,thigh,shin,kneePatch=null,panel=null){
 const {upper,lower}=leg,M=40,N=38,positions=new Float32Array((M+1)*(N+1)*3),indices=[];
 const up=new Float32Array(positions.length),down=new Float32Array(positions.length),weights=new Float32Array(N+1);
 const hemlength=lower.position.y+shin[0][0],top=thigh.at(-1)[0];
 for(let i=0;i<=N;i++){
  const y=top+(hemlength-top)*i/N,yy=y-lower.position.y,f=kneeBlend(y,L);
  weights[i]=f;
  const [ax,az,ad,ac]=ringAt(thigh,y);
  const [bx,bz,bd,bc]=tuckShinRing(leg.shin,yy,L,leg.boot,ringAt(shin,yy));
  for(let j=0;j<=M;j++){
   const t=2*Math.PI*j/M,s=Math.sin(t),c=Math.cos(t),k=i*(M+1)+j,n=k*3;
   up.set([ac+ax*s,y,ad+az*c],n);
   down.set([bc+bx*s,yy,bd+bz*c],n);
   positions[n]=(1-f)*up[n]+f*down[n];
   positions[n+1]=y;
   positions[n+2]=(1-f)*up[n+2]+f*(down[n+2]+lower.position.z);
   if(i<N&&j<M){const h=k+M+1;indices.push(k,h,k+1,h,h+1,k+1);}
  }
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(positions,3)).setIndex(indices);
 if(panel){
  const base=new T.Color(panel.base),color=new T.Color(panel.panel),edge=new T.Color(panel.edge),c=new Float32Array(positions.length);
  material.vertexColors=true;
  for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
   const u=j/M,v=i/N,angle=Math.atan2(Math.sin(2*Math.PI*u),Math.cos(2*Math.PI*u));
   const path=panel.side*(1.37-.28*Math.sin(Math.PI*v)+.138*v),width=.30+.045*Math.sin(Math.PI*v);
   const d=Math.abs(angle-path),fade=1-T.MathUtils.smoothstep(d,width*.76,width*1.21);
   const fromRise=T.MathUtils.smoothstep(v,.06,.29);
   const border=(1-T.MathUtils.smoothstep(Math.abs(d-width),.041,.101))*.64*fromRise;
   const rgb=base.clone().lerp(color,fade*fromRise).lerp(edge,border);c.set(rgb.toArray(),(i*(M+1)+j)*3);
  }
  g.setAttribute('color',new T.BufferAttribute(c,3));
 }

 const mesh=new T.Mesh(g,material);mesh.name='sewn trouser leg';mesh.castShadow=true;mesh.receiveShadow=true;upper.add(mesh);
 anchorWeave(mesh,Float32Array.from(positions));
 // The appliqué samples the same triangles as the animated pants.
 // The knee patch cannot peel away as the two leg sections bend.
 const patches=[];
 if(kneePatch)for(const [kind,mat] of [['face',kneePatch.face],['rim',kneePatch.rim]]){
  const C=32,R=25,points=new Float32Array((C+1)*(R+1)*3),ids=[],samples=[];
  for(let i=0;i<=R;i++)for(let j=0;j<=C;j++){
   const t=2*Math.PI*j/C,rad=i/R;
   const xSquare=2*j/C-1,ySquare=2*i/R-1;
   const u=kind==='rim'?.5+(.455+.038*rad)*Math.sin(t):.5+.5*xSquare*Math.sqrt(1-.5*ySquare*ySquare);
   const v=kind==='rim'?.5+(.455+.038*rad)*Math.cos(t):.5+.5*ySquare*Math.sqrt(1-.5*xSquare*xSquare);
   const [x,y,h]=kneePatchUV(u,v,L,top,hemlength),x0=Math.floor(x*M),y0=Math.min(N-1,Math.floor(y*N));
   const f=x*M-x0,s=y*N-y0,k=y0*(M+1)+x0;
   const tri=f+s<=1?[[k,1-f-s],[k+1,f],[k+M+1,s]]:
    [[k+1,1-s],[k+M+1,1-f],[k+M+2,f+s-1]];
   samples.push({tri,h:h+(kind==='rim'?.0010:0)});
   const vtx=i*(C+1)+j;
   if(i<R&&j<C){const next=vtx+C+1;ids.push(vtx,next,vtx+1,next,next+1,vtx+1);}
  }
  const g=new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(points,3)).setIndex(ids);
  const mesh=new T.Mesh(g,mat);mesh.name='knee appliqué '+kind;mesh.castShadow=true;mesh.receiveShadow=true;upper.add(mesh);
  patches.push({g,mesh,points,samples});
 }
 const patchPoint=new T.Vector3(),patchNormal=new T.Vector3(),tmp=new T.Vector3();
 const a=new T.Vector3(),b=new T.Vector3();
 let stamp='';
 return ()=>{
  const next=lower.rotation.toArray().join('/');
  if(stamp===next)return;stamp=next;lower.updateMatrix();
  const flex=Math.min(.48,Math.abs(lower.rotation.x));
  for(let i=0;i<=N;i++)for(let j=0;j<=M;j++){
   const k=i*(M+1)+j,n=k*3,t=2*Math.PI*j/M,c=Math.cos(t),s=Math.sin(t);
   a.fromArray(up,n);b.fromArray(down,n).applyMatrix4(lower.matrix);
   a.lerp(b,weights[i]);
   const zone=4*weights[i]*(1-weights[i]);
   const fold=zone*flex*.013*Math.sin(7*t-44*a.y)*Math.max(0,-c);
   a.x+=fold*s;a.z+=fold*c;
   a.toArray(positions,n);
  }
  g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  for(const patch of patches){
   const normals=g.attributes.normal.array;
   for(let i=0;i<patch.samples.length;i++){
    const {tri,h}=patch.samples[i];patchPoint.set(0,0,0);patchNormal.set(0,0,0);
    for(const [k,w] of tri){patchPoint.addScaledVector(tmp.fromArray(positions,k*3),w);patchNormal.addScaledVector(tmp.fromArray(normals,k*3),w);}
    patchPoint.addScaledVector(patchNormal.normalize(),h).toArray(patch.points,i*3);
   }
   if(!patch.g.hasAttribute('wardrobeRest'))anchorWeave(patch.mesh,Float32Array.from(patch.points));
   patch.g.attributes.position.needsUpdate=true;patch.g.computeVertexNormals();patch.g.computeBoundingSphere();
  }
 };
}
