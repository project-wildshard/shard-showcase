import * as T from 'three';
// Fit a thin kohl line to the real lid rim, not an assumed straight arc.
// Store triangle bindings once; blinking and neutral expression share them.
export function addGarnetLids(parent,geometry,ex,ey,fit){
 const pos=geometry.attributes.position,target=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide})),ray=new T.Raycaster(),down=new T.Vector3(0,0,-1);
 const at=(x,y)=>{ray.set(new T.Vector3(x,y,.16),down);return ray.intersectObject(target,false)[0]};
 const binds=[],verts=[],ids=[],tmp1=new T.Vector3(),tmp2=tmp1.clone(),tmp3=tmp1.clone();
 function bound(hit){if(!hit)return null;const {a,b,c}=hit.face;tmp1.fromBufferAttribute(pos,a);tmp2.fromBufferAttribute(pos,b);tmp3.fromBufferAttribute(pos,c);const w=T.Triangle.getBarycoord(hit.point,tmp1,tmp2,tmp3,new T.Vector3());return w?{a,b,c,w}:null}
 for(const side of [-1,1]){let last=null;
  for(let k=0;k<32;k++){const u=k/31,cx=ex*side,x=cx+side*(u-.49)*.0255,dx=(x-cx)/(.01382*fit[0]);
   let low=null,found=null;for(let y=ey-.002;y<ey+.014;y+=.00032){const hit=at(x,y),D=1-dx*dx-((y-ey)/(.0116*fit[1]))**2,depth=.05845+.01349*Math.sqrt(Math.max(0,D));const exposed=D>0&&(!hit||hit.point.z<depth);
    if(exposed)low=y;else if(low!==null&&hit){found=y;break;}}
   if(!found){last=null;continue}
   const width=.00032+.00114*Math.sin(Math.PI*u)**.75*(.29+.70*u);
   const r=bound(at(x,found+.00015)),s=bound(at(x,found+width));if(!r||!s){last=null;continue}
   const id=binds.length;binds.push(r,s);verts.push(0,0,0,0,0,0);if(last!==null)ids.push(last,last+1,id,id,last+1,id+1);last=id;
  }
 }
 target.material.dispose();const geo=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(verts,3)).setIndex(ids);
 const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:0x341f20,roughness:.78,side:T.DoubleSide}));mesh.name='Garnet kohl · eyelid bind';mesh.frustumCulled=false;parent.add(mesh);
 function update(){const out=geo.attributes.position;for(let i=0;i<binds.length;i++){const {a,b,c,w}=binds[i];tmp1.fromBufferAttribute(pos,a).multiplyScalar(w.x).addScaledVector(tmp2.fromBufferAttribute(pos,b),w.y).addScaledVector(tmp3.fromBufferAttribute(pos,c),w.z);out.setXYZ(i,tmp1.x,tmp1.y,tmp1.z+.00024)}out.needsUpdate=true;geo.computeVertexNormals()}update();return update;
}
