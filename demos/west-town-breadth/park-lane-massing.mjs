import * as T from 'three';
const C=v=>new T.Color(v);
const R=n=>{const v=Math.sin(n*71.323+.42)*43758.5453;return v-Math.floor(v);};
const P=([x,y])=>new T.Vector2(x,y);
const rect=(w,a,b,x=0)=>[[x-w/2,a],[x+w/2,a],[x+w/2,b],[x-w/2,b]];
const tint=(c,i)=>c.clone().multiplyScalar(.82+.27*R(i));

// Retain the part of an authored mesh on the interior side of one plane.
// Work on already world-transformed faces; interpolate the original shading
// normals and UVs at the new edge. Nothing changes the original GLB.
export function cutRenderCorner(g,signed,extras=[]){
 const a=g.attributes.position,attrs=['position','normal','uv',...extras].filter(x=>g.attributes[x]);
 const src=attrs.map(x=>g.attributes[x]),v=i=>src.map(b=>Array.from({length:b.itemSize},(_,k)=>b.array[i*b.itemSize+k]));
 const distances=Array.from({length:a.count},(_,i)=>signed(a.getX(i),a.getY(i),a.getZ(i)));
 if(Math.min(...distances)>=0)return g;
 if(Math.max(...distances)<=0){g.dispose();return null;}
 const p=attrs.map(()=>[]),ix=g.index,tri=ix?.count??a.count;
 for(let j=0;j<tri;j+=3){
  const ids=[0,1,2].map(k=>ix?ix.getX(j+k):j+k),poly=[];
  for(let k=0;k<3;k++){
   const i=ids[k],e=ids[(k+1)%3],m=distances[i],n=distances[e],A=v(i);
   if(m>=0)poly.push(A);
   if((m>0&&n<0)||(m<0&&n>0)){
    const delta=m/(m-n),B=v(e);
    poly.push(A.map((a,h)=>a.map((value,t)=>T.MathUtils.lerp(value,B[h][t],delta))));
   }
  }
  for(let k=1;k+1<poly.length;k++)for(const u of [poly[0],poly[k],poly[k+1]])
   u.forEach((a,i)=>p[i].push(...a));
 }
 const out=new T.BufferGeometry();
 p.forEach((b,i)=>out.setAttribute(attrs[i],new T.Float32BufferAttribute(b,src[i].itemSize)));
 g.dispose();
 if(p[0].length===0){out.dispose();return null;}
 out.normalizeNormals();
 return out;
}

export function laneChamfer(l){
 const X=l.x1-.40,Z=l.z0+.40;
 const trim=y=>.24+.105*y;
 const point=(u,y,shift=0)=>[X-trim(y)*(1-u)+shift,y,Z+trim(y)*u-shift];
 const signed=(x,y,z)=>(X-x)+(z-Z)-trim(y);
 return {X,Z,trim,signed,point};
}
export function buildMasonryReturn({d,l,surf,floorY,rebuildFace}){
 const {X,Z,trim,point}=laneChamfer(l),h=l.h,stone=C('#a3977e'),lime=C('#aca587'),edge=C('#887e66'),cap=C('#5a5747');
 const quad=(m,a,b,c,e,tone)=>d.add(m,surf([...a,...b,...c,...e],[0,2,1,0,3,2]),tone,null,.012);
 // The chamfer is a single closed skin. Adjacent tessellated sections
 // are flush, rather than leaving overlapping coplanar stone decals.
 const split=[0,.79,3.16,6.54,9.52,h];
 if(!rebuildFace)for(let tier=0;tier<split.length-1;tier++){
  const y0=split[tier],y1=split[tier+1];
  const beds=Math.max(2,Math.ceil((y1-y0)/(tier<2?.27:.64)));
  for(let j=0;j<beds;j++){
   const a=T.MathUtils.lerp(y0,y1,j/beds),b=T.MathUtils.lerp(y0,y1,(j+1)/beds);
   const n=tier<2?2:1;const gaps=n===2?[0,.40+(j%3)*.091,1]:[0,1];
   for(let k=0;k<n;k++){
    const u=gaps[k],v=gaps[k+1],tone=(tier<2?stone:lime).clone().multiplyScalar(.96+.083*R(j*31+k*97+tier*3));
    quad(tier<2?'limestone':'plaster',point(u,a),point(v,a),point(v,b),point(u,b),tone);
   }
  }
  if(tier!==0&&tier<=3){
   const y=y1-.033;
   d.bar('limestone',point(0,y,.065),point(1,y,.065),.111,.163,tint(edge,tier));
  }
 }
 // Fitted oversailing soffit closes sightlines to the old roof volume.
 // Smooth sloping struts return load to the new corner rather than float.
 const A=point(0,h-.089),B=point(1,h-.089),tip=[X+.20,h-.035,Z-.155];
 d.add('oak',surf([...A,...B,...tip,...A,...B,...tip],[0,1,2,3,5,4]),cap,null,.025);
 d.bar('oak',A,B,.133,.182,cap);
 for(const u of [.18,.52,.82]){
  const a=point(u,h-.61,.054),b=point(u,h-.064,.247);
  d.bar('oak',a,b,.128,.157,cap);
 }
 // The last straight pipe is reseated at the returned edge, never on air.
 const trace=y=>point(.054,y,.048);
 for(const [a,b] of [[.40,2.93],[2.93,5.97],[5.97,8.81],[8.81,h-.15]])
  d.bar('iron',trace(a),trace(b),.070,.073,C('#666e61'));
 const samples=[];
 for(const dx of [-.77,-.32,.06])for(const dz of [-.64,-.39,-.13]){
  const x=X+dx,z=Z+dz,y=floorY(x,z);
  if(y===null)throw Error('Missing source support around Park rain corner');
  samples.push([x,y,z]);
 }
 const workroomCorner=rebuildFace?.();
 return {...(workroomCorner?{workroomCorner}:{}),lot:30,removedCorner:true,trimAtFoot:trim(0),trimAtEave:trim(h),soffitClosure:true,originalFloorSamples:samples,originalDoorsUnchanged:true};
}

export function buildWeaversGallery({d,t,w,h,s,jointY,frontWall,prism,surf}){
 const wood=C('#574c3c'),beam=C('#76614d'),wall=C('#ab9879'),glaze=C('#677568'),shadow=C('#3b392e');
 const L=-w*.402,H=w*.397,low=3.30,high=6.97;
 const slot=[[L,low],[H,low],[H,high-.21],[H-.27,high],[L+.33,high],[L,high-.21]];
 // Remove both repeated window rows and recess the actual living wall.
 // The retained shell bridges to deep (not overlaid) structural reveals.
 frontWall(d,w,h,t,{...s,sets:[]},{doors:false,short:true,baseY:jointY,foundation:()=>{},serviceFace:{cuts:[slot]}});
 const p=(m,poly,a,b,c)=>d.add(m,prism(poly,a,b),c,t,.019);
 const B=(m,len,hei,dep,x,y,z,c)=>d.box(m,len,hei,dep,x,y,z,c,t);
 const bar=(m,a,b,x,z,c)=>d.bar(m,a,b,x,z,c,t);
 const quad=(m,a,b,c,e,tone)=>d.add(m,surf([...a,...b,...c,...e,...a,...b,...c,...e],[0,1,2,0,2,3,4,6,5,4,7,6]),tone,t,.023);
 p('plaster',slot,-.839,-.785,wall);
 const Cnr=[[L,low],[H,low],[H,high-.21],[H-.27,high],[L+.33,high],[L,high-.21]];
 for(let i=0;i<Cnr.length;i++){
   const a=Cnr[i],b=Cnr[(i+1)%Cnr.length];
   quad('oak',[...a,-.804],[...b,-.804],[...b,.018],[...a,.018],tint(wood,241+i*13));
 }
 // A crooked floor line, posts and planked panels make a broad dark band.
 B('oak',H-L+.078,.237,.922,(H+L)*.5,low+.105,-.301,wood);
 B('oak',H-L+.080,.255,.284,(H+L)*.5,high-.182,.073,beam);
 const slots=[L+.14,L+(H-L)*.25,L+(H-L)*.50,L+(H-L)*.75,H-.14];
 for(const x of slots){
  bar('oak',[x,low+.098,.093],[x+.028,high-.185,.072],.161,.215,wood);
  bar('oak',[x,low+.111,.086],[x,low+.111,-.786],.141,.199,beam);
 }
 for(let i=0;i<4;i++){
  const a=slots[i]+.117,b=slots[i+1]-.118,mid=(a+b)/2;
  B('oak',b-a,.119,.44,mid,4.42,-.129,beam);
  if(i===0||i===3){
   // Woven secondary screening sits behind the posts and reads as one
   // broad surface, not a stack of miniature hard-surface props.
   for(let j=0;j<12;j++){
    const x=T.MathUtils.lerp(a,b,(j+.5)/12);
    B('oak',(b-a)/12-.012,2.134,.071,x,5.555,-.555,tint(wood,201+i*31+j*41));
   }
   for(const y of [5.09,6.01])
    bar('oak',[a,y,-.482],[b,y+.021,-.482],.078,.089,beam);
  }else{
   for(let k=0;k<4;k++)for(let j=0;j<3;j++){
    const x=T.MathUtils.lerp(a,b,(k+.5)/4),y=4.71+(j+.5)*.555;
    B('glazedLoft',(b-a)/4-.057,.513,.031,x,y,-.614,tint(glaze,417+i*140+j*47+k*13));
   }
   for(let k=1;k<4;k++){
    const x=T.MathUtils.lerp(a,b,k/4);
    bar('oak',[x,4.66,-.565],[x,6.43,-.565],.066,.076,wood);
   }
  }
  // Closed rail screen, seated onto the recessed chamber floor.
  B('oak',b-a+.08,.108,.152,mid,4.376,-.026,wood);
  for(let j=0;j<9;j++)
   bar('oak',[T.MathUtils.lerp(a,b,j/8),low+.216,-.034],[T.MathUtils.lerp(a,b,j/8),4.322,-.030],.049,.066,shadow);
  bar('oak',[a,4.42,.059],[b,high-.50,.038],.10,.164,wood);
 }
 const A=[L-.16,high-.31,.235],F=[H+.14,high-.31,.235],E=[H+.08,high+.13,-.108],G=[L-.08,high+.13,-.108];
 quad('tile',A,F,E,G,C('#655d4c'));
 bar('oak',A,F,.133,.127,wood);
 return {lot:28,eastGalleryWidth:H-L,depth:.813,replacesWindowRows:s.sets,originalGroundBaysKept:true,closed:true};
}

export function fitGalleryFooting({d,l,surf,floorY}){
 const bounds=[[l.x1-.405,l.x1+.43,l.z0+.40,l.z1-.22,true],[l.x1-3.07,l.x1+.43,l.z0-.32,l.z0+.40,false]];
 const checked=[];let tiles=0,maxRaise=0;
 for(const [i,[x0,x1,z0,z1,alongZ]] of bounds.entries()){
  const [a,b,c,e]=alongZ?[z0,z1,x0,x1]:[x0,x1,z0,z1];
  for(let k=0;k<3;k++){
   const u0=T.MathUtils.lerp(c,e,k/3)+.006,u1=T.MathUtils.lerp(c,e,(k+1)/3)-.009;
   for(let q=a+.009,j=0;q<b-.095;j++){
    const seed=i*1061+k*67+j*293,r=Math.min(b-.009,q+.29+.29*R(seed));
    const t=.027+.013*R(seed+71);
    const ring=[[q+t,u0],[r-t,u0],[r,u0+t],[r,u1-t],[r-t,u1],[q+t,u1],[q,u1-t],[q,u0+t]].map(([x,z])=>alongZ?[z,x]:[x,z]);
    const ys=ring.map(p=>floorY(...p));
    if(ys.every(y=>y!==null&&y>-.04&&y<.17)&&Math.max(...ys)-Math.min(...ys)<.037){
     const verts=[],ix=[],raise=.012+.011*R(seed+1);
     for(const n of [0,1])for(const [h,[x,z]] of ring.entries())verts.push(x,ys[h]+(n?raise:-.008),z);
     for(let h=1;h<7;h++)ix.push(...(alongZ?[8,8+h,9+h]:[8,9+h,8+h]));
     for(let h=0;h<8;h++)ix.push(...(alongZ?[h,(h+1)%8,h+8,(h+1)%8,(h+1)%8+8,h+8]:[h,h+8,(h+1)%8,(h+1)%8,h+8,(h+1)%8+8]));
     d.add('road',surf(verts,ix),tint(C(k===0?'#938673':'#a0937b'),seed+23),null,.024);
     if(j%7===0)checked.push([ring[0][0],ys[0],ring[0][1]]);
     maxRaise=Math.max(maxRaise,raise);tiles++;
    }
    q=r+.006;
   }
  }
 }
 if(tiles<35)throw Error('Weak support at the gallery footing: '+tiles);
 return {lot:28,tiles,toExistingPaving:true,maxRaise,checked,floorUnchanged:true};
}
