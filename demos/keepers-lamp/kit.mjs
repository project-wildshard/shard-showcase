import * as T from 'three';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const mat=(color,roughness,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
const bronze=mat(0x836348,.39,.66),dark=mat(0x314340,.49,.52),bright=mat(0xc3a06b,.31,.68),copper=mat(0x597c6e,.52,.38);
const heat=new T.MeshStandardMaterial({color:0xffc46b,emissive:0xff9e40,emissiveIntensity:1.4,roughness:.29});
const glass=new T.MeshStandardMaterial({color:0xcc9257,transparent:true,opacity:.35,roughness:.22,metalness:.06,side:T.DoubleSide,depthWrite:false});
function mesh(g,geo,m,name,x=0,y=0,z=0){const o=new T.Mesh(geo,m);o.name=name;o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;g.add(o);return o;}
function box(g,w,h,d,m,n,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,n,x,y,z);}
function ring(g,r,t,m,n,x,y,z){return mesh(g,new T.TorusGeometry(r,t,8,56),m,n,x,y,z);}
export function stone(seed=23){
 const c=document.createElement('canvas');c.width=c.height=256;const ctx=c.getContext('2d'),d=ctx.createImageData(256,256);
 let s=seed;const rand=()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296);
 for(let y=0,i=0;y<256;y++)for(let x=0;x<256;x++,i+=4){
  const a=9*Math.sin(x*.036+y*.011)*Math.sin(y*.025)+3*Math.sin(x*.22+y*.075)+6*Math.sin(x*.11-y*.14)+rand()*20;
  d.data[i]=142+a;d.data[i+1]=128+a*.93;d.data[i+2]=106+a*.88;d.data[i+3]=255;
 }
 ctx.putImageData(d,0,0);
 for(let i=0;i<450;i++){ctx.fillStyle=i%3?'#32291d33':'#ffe8c22e';ctx.fillRect(rand()*256,rand()*256,1+rand()*4,1+rand()*2);}
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;return tex;
}
const profile=(g,p,m,n,steps=48,x=0,y=0,z=0)=>mesh(g,new T.LatheGeometry(p.map(([a,b])=>new T.Vector2(a,b)),steps),m,n,x,y,z);
const tube=(g,ps,r,m,n)=>mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(ps.map(p=>V(...p))),27,r,8,false),m,n);
export function marker(){
 const g=new T.Group();g.name='Trophy Plaza visitor marker';
 const limestone=mat(0xe7d9bb,.87);limestone.map=stone();
 const lower=[ [0,0],[.56,0],[.568,.018],[.568,.057],[.542,.08],[.49,.09],[.49,.124],[.439,.151],[.404,.16],[.381,.25],[.34,.29],[.303,.71],[.315,.77],[.38,.789],[.414,.827],[.414,.91],[.382,.934],[0,.934] ];
 const m=profile(g,lower,limestone,'Eight-sided hand-cut sandstone pedestal',8);m.rotation.y=Math.PI/8;
 for(const y of [.139,.785]){const a=profile(g,[[.4,y-.009],[.431,y],[.431,y+.021],[.405,y+.023]],dark,'Gunmetal seating band',8);a.rotation.y=Math.PI/8;}
 const sign=new T.Group();sign.name='Visitor medallion, not a trophy mount';sign.position.set(0,1.061,.124);sign.rotation.x=-.57;g.add(sign);
 box(g,.47,.071,.192,dark,'Sloped plaque saddle',0,.951,.039);
 const c=document.createElement('canvas');c.width=512;c.height=256;const ctx=c.getContext('2d');
 ctx.fillStyle='#34544f';ctx.fillRect(0,0,c.width,c.height);
 for(let i=0;i<550;i++){ctx.fillStyle=i%4?'#18342b20':'#aac4b330';const x=(i*317)%512,y=(i*193)%256;ctx.fillRect(x,y,1+i%6,1+i%4);}
 ctx.strokeStyle='#b49b67';ctx.lineWidth=2;ctx.strokeRect(16,14,480,228);ctx.strokeRect(22,20,468,216);ctx.textAlign='center';ctx.fillStyle='#f1d9a0';
 ctx.beginPath();ctx.moveTo(256,40);ctx.lineTo(223,97);ctx.lineTo(256,82);ctx.lineTo(289,97);ctx.closePath();ctx.fill();
 ctx.font='700 45px Georgia';ctx.fillText('TROPHY PLAZA',256,154);
 ctx.font='21px sans-serif';ctx.fillText('BRASSWICK · VISITOR APPROACH',256,199);
 const panel=mat(0xffffff,.55,.09);panel.map=new T.CanvasTexture(c);panel.map.colorSpace=T.SRGBColorSpace;
 box(sign,.734,.37,.034,bright,'Beaded brass frame',0,0,0);
 mesh(sign,new T.PlaneGeometry(.705,.343),panel,'Enamel plate, hand-lettered',0,0,.018);
 for(const x of [-.321,.321])for(const y of [-.139,.139])mesh(sign,new T.SphereGeometry(.014,10,6),bronze,'Domed enamel fastener',x,y,.022).scale.z=.48;
 return g;
}
export function lamp(){
 const g=new T.Group();g.name='Keepers lamp';
 profile(g,[[0,0],[.162,0],[.16,.03],[.122,.055],[.106,.10],[.098,.21],[.078,.25],[.063,.35],[.050,1.67],[.073,1.71],[.078,1.76],[.060,1.81],[0,1.83]],dark,'Weathered forged post');
 for(const y of [.115,.22,.365,1.64,1.739])profile(g,[[.048,0],[.073,.015],[.073,.031],[.050,.049]],bronze,'Turned collar',32,0,y,0);
 const arm=[[0,1.67,0],[.018,1.87,0],[.18,2.08,0],[.39,2.105,0],[.59,1.97,0],[.635,1.80,0]];
 tube(g,arm,.034,dark,'Forged swan neck');
 tube(g,[[0,1.48,0],[.10,1.57,0],[.16,1.71,0],[.18,1.89,0],[.25,2.07,0]],.018,bronze,'Riveted scroll brace');
 const x=.635,y=1.735;
 ring(g,.077,.016,bright,'Crown lifting eye',x,y,0);
 profile(g,[[0,0],[.13,0],[.20,.04],[.24,.055],[.228,.083],[.17,.14],[.12,.204],[.069,.237],[.040,.263],[0,.272]],copper,'Spun verdigris rain hood',12,x,y-.343,0);
 profile(g,[[.165,0],[.172,.013],[.191,.022],[.193,.043],[.169,.051]],bronze,'Lower gallery rim',12,x,y-.740,0);
 profile(g,[[0,0],[.102,.012],[.167,.041],[.177,.081],[.158,.104],[0,.104]],dark,'Removable burner pot',12,x,y-.807,0);
 const yy=y-.683;
 profile(g,[[.142,0],[.167,.069],[.179,.168],[.167,.246],[.156,.278]],glass,'Amber mouth-blown envelope',48,x,yy,0).castShadow=false;
 for(let i=0;i<6;i++){const a=i*Math.PI/3, p=(r,h)=>[x+r*Math.cos(a),h,r*Math.sin(a)];
  tube(g,[p(.17,yy-.045),p(.196,yy+.080),p(.200,yy+.19),p(.171,yy+.34)],.012,dark,'Curved lantern glazing rib');
  mesh(g,new T.SphereGeometry(.014,10,6),bright,'Copper rib rivet',...p(.181,yy+.316));
 }
 profile(g,[[0,0],[.071,.008],[.084,.045],[.068,.103],[.038,.169],[.018,.224],[0,.263]],heat,'Warm glass flame core',28,x,yy+.015,0).castShadow=false;
 return g;
}
