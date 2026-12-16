import * as T from 'three';

// A small foot-contact lobe on the stage, separate from the directional
// cast shadow. It tightens on contact and fades as the toe lifts.
export function makeFootContact(stage){
 const N=32,mask=new Uint8Array(N*N*4);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const xx=(x+.5)/N*2-1,yy=(y+.5)/N*2-1,r2=xx*xx+yy*yy;
  const alpha=Math.round(255*Math.max(0,Math.exp(-4.3*r2)-.016));
  const p=(y*N+x)*4;mask[p]=mask[p+1]=mask[p+2]=255;mask[p+3]=alpha;
 }
 const texture=new T.DataTexture(mask,N,N);
 texture.magFilter=T.LinearFilter;texture.minFilter=T.LinearFilter;texture.needsUpdate=true;
 const lobes=Array.from({length:2},()=>{
  const mat=new T.MeshBasicMaterial({map:texture,color:0x0a0e10,opacity:0,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
  const part=new T.Mesh(new T.PlaneGeometry(.225,.32),mat);
  part.rotation.x=-Math.PI/2;part.renderOrder=1;stage.add(part);return part;
 });
 const loc=new T.Vector3();
 return {
  bind(root){this.feet=[root.getObjectByName('foot-1'),root.getObjectByName('foot1')];},
  update(){
   this.feet?.forEach((foot,i)=>{
    if(!foot)return;
    foot.getWorldPosition(loc);
    const loft=Math.max(0,loc.y-.071),mesh=lobes[i],swell=1+Math.min(loft*.70,.18);
    mesh.position.set(loc.x,.0018,loc.z+.039);
    mesh.scale.set(swell,swell,1);
    mesh.material.opacity=.40*Math.exp(-22*loft);
   });
  }
 };
}
