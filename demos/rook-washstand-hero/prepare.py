"""Reconstruct the archived street and historic washstand as a matched comparison."""
from pathlib import Path
from hashlib import sha256
import subprocess,sys
p=Path(__file__).resolve().parent
for row in (p/'pins.sha256').read_text().splitlines():
    h,n=row.split(); x=p/n
    if sha256(x.read_bytes()).hexdigest()!=h: raise ValueError(n)
subprocess.run([sys.executable,str(p/'../rook-after-rain/prepare.py')],check=True)
ctx=(p/'../rook-after-rain/context.generated.mjs').read_text()
a="from './study.generated.mjs'"
assert ctx.count(a)==1,a
window_marker="if(Math.abs(x)<5.5)tile(detail,rook?amber:brass"
assert ctx.count(window_marker)==1
old_palette="const ochre=mat('#b97544',.84), verm=mat('#985539',.86), antique=mat('#b9a081',.91);"
assert ctx.count(old_palette)==1 and ctx.count("...pavers,ochre,verm,antique,")==1
ctx="import {rookRender} from './limewash.mjs';\n"+ctx
ctx=ctx.replace(old_palette,
"""const terrainLook=new URLSearchParams(location.search).get('ground')!=='legacy';
const oldOchre=mat('#b97544',.84),oldVerm=mat('#985539',.86),antique=mat('#b9a081',.91);
const ochre=terrainLook?rookRender('#80513d','#a98564','base'):oldOchre;
const verm=terrainLook?rookRender('#674130','#896046','upper'):oldVerm;""")
ctx=ctx.replace("...pavers,ochre,verm,antique,","...pavers,oldOchre,oldVerm,antique,")
ctx=ctx.replace(window_marker, "if(Math.abs(x)<5.5&&!(rook&&(x===-2.20||x===-4.23||(new URLSearchParams(location.search).get('awning')!=='legacy'&&x===4.23))&&new URLSearchParams(location.search).get('context')!=='legacy'))tile(detail,rook?amber:brass")
assert ctx.count("if(rook)place(shopMarquee(),0,2.95,.19,0,g);")==1
ctx="import {canvasAwning} from './canopy.mjs';\n"+ctx.replace("if(rook)place(shopMarquee(),0,2.95,.19,0,g);","if(rook)place(new URLSearchParams(location.search).get('awning')==='legacy'?shopMarquee():canvasAwning(),0,2.95,.19,0,g);")
assert ctx.count("rook?'#4b2a24':'#d8af73',rook?'#c38e5a':'#244644'")==1
ctx=ctx.replace("rook?'#4b2a24':'#d8af73',rook?'#c38e5a':'#244644'","rook?(new URLSearchParams(location.search).get('awning')==='legacy'?'#4b2a24':'#d4bc88'):'#d8af73',rook?(new URLSearchParams(location.search).get('awning')==='legacy'?'#c38e5a':'#253c35'):'#244644'")
stone_marker="for(let row=0;row<2;row++)for(let j=0;j<24;j++){"
assert ctx.count(stone_marker)==1 and ctx.count("tile(detail,m,-7.188+j*.62,.151+row*.27,.059,.600,.244,.235);")==1
ctx="import {bedding,faceStone} from './footing.mjs';\n"+ctx
ctx=ctx.replace(stone_marker,"const roughFoot=rook&&new URLSearchParams(location.search).get('footing')!=='legacy';\n if(roughFoot)bedding(detail);\n "+stone_marker)
ctx=ctx.replace("tile(detail,m,-7.188+j*.62,.151+row*.27,.059,.600,.244,.235);",
"""if(roughFoot)faceStone(detail,.600,.244,.235,-7.188+j*.62,.151+row*.27,.059,row*149+j);
   else tile(detail,m,-7.188+j*.62,.151+row*.27,.059,.600,.244,.235);""")
potted_marker="for(const [o,x,z,a] of props)blocked.push(placeAligned(o,x,.056,z,a));"
assert ctx.count(potted_marker)==1
ctx="import {dressHerbTub} from './leaves.mjs';\n"+ctx.replace(potted_marker,"for(const [o,x,z,a] of props){const p=placeAligned(o,x,.056,z,a);blocked.push(p);if(x===-5.5&&new URLSearchParams(location.search).get('herbs')==='study')dressHerbTub(p,763);}")
ctx="import {addClerestory} from './frontage.mjs';\n"+ctx
tag="g.remove(detail);g.add(batch(detail));scene.add(g);roots.push(g);"
assert ctx.count(tag)==1
ctx=ctx.replace(tag,"g.remove(detail);g.add(batch(detail));if(rook&&new URLSearchParams(location.search).get('frontage')==='clerestory')addClerestory(g);scene.add(g);roots.push(g);")

ctx="import {buildWorkshop} from './workshop.mjs';\n"+ctx
shell="tile(detail,base,0,h*.52,-3.65,15,h,5.95);"
back="tile(detail,walnut,0,1.41,-.64,2.22,2.64,.055);\n for(let k=0;k<11;k++)tile(detail,ink,(k-5)*.193,1.655,-.607,.019,2.33,.025);"
seal="tile(detail,ink,0,1.77,-.553,2.18,.069,.17);"
assert all(ctx.count(k)==1 for k in (shell,back,seal))
ctx=ctx.replace(shell,"""
 const workBay=rook&&new URLSearchParams(location.search).get('workshop')==='depth';
 if(workBay){
  // Changing only the visual shell. Its extremities remain anchored.
  for(const s of [-1,1])tile(detail,base,s*4.30,h*.52,-3.65,6.40,h,5.95);
  tile(detail,base,0,.57,-3.65,2.20,.9328,5.95);
  tile(detail,base,0,3.9543,-3.65,2.20,2.6586,5.95);
  tile(detail,base,0,1.8307,-4.3925,2.20,1.5886,4.465);
  g.add(buildWorkshop(new URLSearchParams(location.search).get('bellows')==='motion'));
 }else """+shell)
ctx=ctx.replace(back,"if(!workBay){"+back+"}")
ctx=ctx.replace(seal,"if(!workBay)"+seal)
ctx="import {joinersCounter} from './counter.mjs';\n"+ctx
board="tile(detail,walnut,0,.93,.293,2.25,.102,.85);\n tile(detail,walnut,0,.47,.181,2.15,.864,.46);\n for(let k=0;k<9;k++)tile(detail,k%2?walnut:(rook?verm:teal),-.952+k*.238,.49,.425,.187,.775,.061);"
assert ctx.count(board)==1
ctx=ctx.replace(board,"if(rook&&new URLSearchParams(location.search).get('counter')==='joinery'){tile(detail,walnut,0,.47,.181,2.15,.864,.46);g.add(joinersCounter());}else{"+board+"}")
ctx="import {buildTradeWindow} from './trade-window.mjs';\n"+ctx
trade="const workBay=rook&&new URLSearchParams(location.search).get('workshop')==='depth';"
assert ctx.count(trade)==1
ctx=ctx.replace(trade,trade+'''
 const trade=workBay&&new URLSearchParams(location.search).get('recess')==='trade';
 const tradeX=-4.23, tx0=tradeX-.875, tx1=tradeX+.875, ty0=.900, ty1=2.433;
 const westCut=(mat,y0,y1,z,depth)=>{
  const y=(y0+y1)/2,h=y1-y0;
  for(const pair of [[-7.5,tx0],[tx1,-1.10]])tile(detail,mat,(pair[0]+pair[1])/2,y,z,pair[1]-pair[0],h,depth);
  tile(detail,mat,tradeX,(y0+ty0)/2,z,tx1-tx0,ty0-y0,depth);
  tile(detail,mat,tradeX,(ty1+y1)/2,z,tx1-tx0,y1-ty1,depth);
 };''')
solid="for(const s of [-1,1])tile(detail,base,s*4.30,h*.52,-3.65,6.40,h,5.95);"
assert ctx.count(solid)==1
ctx=ctx.replace(solid,"""for(const s of [-1,1]){
   if(trade&&s===-1){westCut(base,h*.02,h*1.02,-3.65,5.95);tile(detail,base,tradeX,h*.52,-3.979,1.75,h,5.292);}
   else tile(detail,base,s*4.30,h*.52,-3.65,6.40,h,5.95);
  }""")
clad="for(const side of [-1,1])tile(detail,rook?verm:dark,side*4.30,1.35,-.319,6.4,2.60,.53);"
assert ctx.count(clad)==1
ctx=ctx.replace(clad,"""for(const side of [-1,1]){
  if(trade&&side===-1)westCut(verm,.05,2.65,-.319,.53);
  else tile(detail,rook?verm:dark,side*4.30,1.35,-.319,6.4,2.60,.53);
 }""")
tradeWindow="if(variant&&rook&&x===2.2){display(detail,x);continue;}"
assert ctx.count(tradeWindow)==1
ctx=ctx.replace(tradeWindow,"""if(trade&&x===tradeX){
   for(const border of [-.878,.878])tile(detail,walnut,x+border,1.667,.167,.105,1.60,.22);
   tile(detail,walnut,x,2.438,.145,1.85,.14,.255);
   tile(detail,antique,x,.893,.262,1.924,.095,.259);
   const counter=buildTradeWindow();counter.position.x=x;g.add(counter);continue;
  }
  """+tradeWindow)
ctx="import {fittedFascia} from './fascia.mjs';\n"+ctx
header="const fasciaY=rook?3.85:3.79;"
oldboard="tile(detail,rook?antique:ink,0,fasciaY,.144,5.92,1.16,.090);"
assert ctx.count(header)==ctx.count(oldboard)==1
ctx=ctx.replace(header,header+"\n const smallFascia=rook&&new URLSearchParams(location.search).get('sign')==='handpainted';")
ctx=ctx.replace(oldboard,"if(!smallFascia)"+oldboard)
sign_start="label(rook?'TINKER ROOK':'OUTFITTER',"
assert ctx.count(sign_start)==1
ctx=ctx.replace(sign_start,"if(smallFascia){const p=fittedFascia();p.position.set(.35,fasciaY,.223);g.add(p);}\n else "+sign_start)
light="const p=new T.PointLight('#ffad65',5.7,3.6,2);"
assert ctx.count(light)==1
ctx=ctx.replace(light,"const p=new T.PointLight('#ffad65',smallFascia?3.30:5.7,3.6,2);")
ctx="import {newUpperTimber} from './wall-frame.mjs';\n"+ctx
trades="g.add(counter);continue;"
cleres="if(rook&&new URLSearchParams(location.search).get('frontage')==='clerestory')addClerestory(g);"
assert ctx.count(cleres)==1
ctx=ctx.replace(cleres,cleres+"if(rook&&new URLSearchParams(location.search).get('upper')==='frame')g.add(newUpperTimber());")
top="tile(detail,upper,0,h*.50+1.31,-.32,15,h/2,.64);"
assert ctx.count(top)==1
ctx=ctx.replace(top,"""const upperFrame=rook&&new URLSearchParams(location.search).get('upper')==='frame';
 const upperRender=upperFrame?rookRender('#706351','#9a8e78','frame-upper'):upper;
 tile(detail,upperRender,0,h*.50+1.31,-.32,15,h/2,.64);""")
ctx=ctx.replace("addClerestory(g);if(rook&&new URLSearchParams(location.search).get('upper')==='frame')g.add(newUpperTimber());",
                "addClerestory(g,!upperFrame);if(upperFrame)g.add(newUpperTimber());")
ctx="import {buildWashArch,washOpening} from './wash-arch.mjs';\n"+ctx
a="const trade=workBay&&new URLSearchParams(location.search).get('recess')==='trade';"
assert ctx.count(a)==1
ctx=ctx.replace(a,a+"""
 const washArch=trade&&new URLSearchParams(location.search).get('washbay')==='arch'&&new URLSearchParams(location.search).get('context')!=='legacy';
 if(washArch)g.add(buildWashArch());
""")
a="""  for(const pair of [[-7.5,tx0],[tx1,-1.10]])tile(detail,mat,(pair[0]+pair[1])/2,y,z,pair[1]-pair[0],h,depth);
  tile(detail,mat,tradeX,(y0+ty0)/2,z,tx1-tx0,ty0-y0,depth);
  tile(detail,mat,tradeX,(ty1+y1)/2,z,tx1-tx0,y1-ty1,depth);"""
assert ctx.count(a)==1
ctx=ctx.replace(a,"""  if(washArch){
   const q=washOpening;
   const bands=[[-7.5,tx0,y0,y1],[tx0,tx1,y0,ty0],[tx0,tx1,ty1,y1],[tx1,q.left,y0,y1],
                [q.left,q.right,y0,q.base],[q.left,q.right,q.top,y1],[q.right,-1.10,y0,y1]];
   for(const [x0,x1,lo,hi] of bands)if(x1>x0&&hi>lo)tile(detail,mat,(x0+x1)/2,(lo+hi)/2,z,x1-x0,hi-lo,depth);
  }else{
   """+a+"""
  }""")
a="  if(trade&&x===tradeX){"
assert ctx.count(a)==1
ctx=ctx.replace(a,"  if(washArch&&x===-2.20)continue;\n"+a)
ctx="import {rookSlateRoof} from './roof-slate.mjs';\n"+ctx
a=" for(let j=0;j<36;j++){"
assert ctx.count(a)==1
ctx=ctx.replace(a," if(rook&&new URLSearchParams(location.search).get('roof')==='slate')g.add(rookSlateRoof());\n else"+a)
ctx="import {dressedLime} from './dressed-lime.mjs';\n"+ctx
old="const upperRender=upperFrame?rookRender('#706351','#9a8e78','frame-upper'):upper;"
assert ctx.count(old)==1
ctx=ctx.replace(old,"const upperRender=upperFrame?(new URLSearchParams(location.search).get('plaster')==='lime'?dressedLime():rookRender('#706351','#9a8e78','frame-upper')):upper;")
ctx="import {buildClothStores,storesOpening} from './cloth-stores.mjs';\n"+ctx
f=" if(washArch)g.add(buildWashArch());"
assert ctx.count(f)==1
ctx=ctx.replace(f,f+"\n const stores=washArch&&new URLSearchParams(location.search).get('outfit')==='cloth';\n if(stores)g.add(buildClothStores());")
f="   for(const [x0,x1,lo,hi] of bands)"
assert ctx.count(f)==1
ctx=ctx.replace(f,"""   if(stores){
    const q=storesOpening;
    bands.splice(0,1,[-7.5,q.left,y0,y1],[q.left,q.right,y0,q.low],[q.left,q.right,q.high,y1],[q.right,tx0,y0,y1]);
   }
"""+f)
f="  if(washArch&&x===-2.20)continue;"
assert ctx.count(f)==1
ctx=ctx.replace(f,f+"\n  if(stores&&x===storesOpening.x)continue;")
# Guard the architectural experiment independently from the textile recess.
def arcade(a,b):
    global ctx
    assert ctx.count(a)==1, a
    ctx=ctx.replace(a,b)
arcade(" const trade=workBay", " const openRoom=workBay&&new URLSearchParams(location.search).get('forgeRoom')==='threshold';\n const trade=workBay")
arcade("  tile(detail,base,0,.57,-3.65,2.20,.9328,5.95);","  if(!openRoom)tile(detail,base,0,.57,-3.65,2.20,.9328,5.95);")
arcade("  tile(detail,base,0,1.8307,-4.3925,2.20,1.5886,4.465);","  if(!openRoom)tile(detail,base,0,1.8307,-4.3925,2.20,1.5886,4.465);")
arcade("buildWorkshop(new URLSearchParams(location.search).get('bellows')==='motion')","buildWorkshop(new URLSearchParams(location.search).get('bellows')==='motion',openRoom)")
arcade(" if(rook&&new URLSearchParams(location.search).get('counter')"," if(!openRoom){\n if(rook&&new URLSearchParams(location.search).get('counter')")
arcade(" tile(detail,base,0,h*.52,-10.09"," }\n tile(detail,base,0,h*.52,-10.09")
arcade(" if(roughFoot)bedding(detail);"," if(roughFoot)bedding(detail,openRoom?1.10:0);")
arcade("  const m=(row+j)%3?stone:cream;","  if(openRoom&&Math.abs(-7.188+j*.62)<1.25)continue;\n  const m=(row+j)%3?stone:cream;")
arcade("blocked.push(fitForge);","blocked.push(fitForge);\nif(new URLSearchParams(location.search).get('workshop')==='depth'&&new URLSearchParams(location.search).get('forgeRoom')==='threshold')fitForge.visible=false;")
arcade("smallFascia?3.30:5.7","openRoom?1.65:smallFascia?3.30:5.7")
arcade("new T.PointLight('#ffbc77',4.5,2.9,2)","new T.PointLight('#ffbc77',openRoom?1.35:4.5,2.9,2)")
ctx="import {buildServiceArcade,serviceOpening} from './service-arcade.mjs';\n"+ctx
arcade(" const trade=workBay", " const service=openRoom&&new URLSearchParams(location.search).get('forgeside')==='arcade';\n const east=(m,y0,y1,z,d)=>{const x=serviceOpening.right,w=7.5-x;tile(detail,m,x+w/2,(y0+y1)/2,z,w,y1-y0,d);};\n const trade=workBay")
arcade("   else tile(detail,base,s*4.30,h*.52,-3.65,6.40,h,5.95);",
"""   else if(service&&s===1){
    const o=serviceOpening,w=o.right-o.left,c=(o.left+o.right)/2;
    east(base,h*.02,h*1.02,-3.65,5.95);
    tile(detail,base,c,(o.top+h*1.02)/2,-3.65,w,h*1.02-o.top,5.95);
    tile(detail,base,c,h*.52,-5.11,w,h,3.04);
   }else tile(detail,base,s*4.30,h*.52,-3.65,6.40,h,5.95);""")
arcade("  else tile(detail,rook?verm:dark,side*4.30,1.35,-.319,6.4,2.60,.53);",
       "  else if(service&&side===1)east(verm,.05,2.65,-.319,.53);\n  else tile(detail,rook?verm:dark,side*4.30,1.35,-.319,6.4,2.60,.53);")
arcade(" if(roughFoot)bedding(detail,openRoom?1.10:0);",
       " if(roughFoot)bedding(detail,openRoom?1.10:0,service?serviceOpening.right:null);")
arcade("  if(openRoom&&Math.abs(-7.188+j*.62)<1.25)continue;",
       "  const footX=-7.188+j*.62;\n  if(openRoom&&Math.abs(footX)<1.25)continue;\n  if(service&&footX+.30>serviceOpening.left&&footX-.30<serviceOpening.right)continue;")
arcade("  if(stores&&x===storesOpening.x)continue;",
       "  if(stores&&x===storesOpening.x)continue;\n  if(service&&x===2.2)continue;")
arcade(" const upperFrame=rook", " if(service)g.add(buildServiceArcade());\n const upperFrame=rook")
arcade(" const east=(m,y0", " const linked=service&&new URLSearchParams(location.search).get('shopLink')==='passage';\n const east=(m,y0")
arcade("buildWorkshop(new URLSearchParams(location.search).get('bellows')==='motion',openRoom)", "buildWorkshop(new URLSearchParams(location.search).get('bellows')==='motion',openRoom,linked)")
arcade("if(service)g.add(buildServiceArcade());","if(service)g.add(buildServiceArcade(linked));")
arcade(" if(washArch)g.add(buildWashArch());"," const dressedMasonry=washArch&&new URLSearchParams(location.search).get('masonry')==='quarried';\n if(washArch)g.add(buildWashArch(dressedMasonry));")
arcade("buildWorkshop(new URLSearchParams(location.search).get('bellows')==='motion',openRoom,linked)","buildWorkshop(new URLSearchParams(location.search).get('bellows')==='motion',openRoom,linked,dressedMasonry,new URLSearchParams(location.search).get('hearth')==='vault',new URLSearchParams(location.search).get('workBench')==='threshold')")
arcade("if(service)g.add(buildServiceArcade(linked));","if(service)g.add(buildServiceArcade(linked,dressedMasonry));")
ctx="import {composeYardProps} from './street-composition.mjs';\n"+ctx
arcade("const props=[", "const openForecourt=new URLSearchParams(location.search).get('composition')==='open';\nconst archivedProps=[")
arcade("for(const [o,x,z,a] of props){const p=placeAligned(o,x,.056,z,a);blocked.push(p);",
"""let northStock=0;
const props=openForecourt?composeYardProps(archivedProps,barrel):archivedProps;
for(const [o,x,z,a] of props){const p=placeAligned(o,x,.056,z,a);if(openForecourt&&o===barrel)p.name='North stock barrel '+(++northStock);blocked.push(p);""")
arcade("  place(rookSign(),4.45,2.97,1.12,.64,g);",
"""  const openSight=new URLSearchParams(location.search).get('composition')==='open';
  if(openSight){
    const tucked=place(rookSign(),4.60,3.42,.66,.37,g);tucked.scale.setScalar(.66);
    pipe(detail,ink,[[4.24,4.08,.14],[4.45,4.11,.38],[4.63,3.99,.79]],.030);
    for(const x of [4.47,4.67])rod(detail,ink,[x,3.82,.68],[x,4.0,.71],.010,.010,7);
  }else{
    place(rookSign(),4.45,2.97,1.12,.64,g);""")
arcade("rod(detail,brass,[x,3.60,1.13],[x,3.84,1.02],.013,.013,7);\n }",
       "rod(detail,brass,[x,3.60,1.13],[x,3.84,1.02],.013,.013,7);\n  }\n }")
arcade(" for(const x of [-6.21,-4.23,-2.20,2.2,4.23,6.21]){",
""" if(service&&roughFoot&&new URLSearchParams(location.search).get('composition')==='open'){
  // The formerly barrel-obscured end course must meet the cut arch jamb.
  for(let r=0;r<2;r++)faceStone(detail,.293,.244,.235,3.512,.151+r*.27,.059,440+r);
 }
 for(const x of [-6.21,-4.23,-2.20,2.2,4.23,6.21]){""")
ctx="import {buildForgePortal} from './forge-portal.mjs';\n"+ctx
arcade(" for(const x of [-1.02,1.02])tile(detail,walnut,x,1.55,.028,.145,2.69,.248);\n tile(detail,walnut,0,2.83,.108,2.41,.169,.255);", """ const stoneForge=openRoom&&new URLSearchParams(location.search).get('forgeFront')==='quoin';
 if(stoneForge)g.add(buildForgePortal());
 else{
  for(const x of [-1.02,1.02])tile(detail,walnut,x,1.55,.028,.145,2.69,.248);
  tile(detail,walnut,0,2.83,.108,2.41,.169,.255);
 }""")
ctx="import {buildJoinedCanopy} from './joined-canopy.mjs';\n"+ctx
arcade(" if(rook)place(new URLSearchParams(location.search).get('awning')==='legacy'?shopMarquee():canvasAwning(),0,2.95,.19,0,g);", """ if(rook){
  if(openRoom&&service&&new URLSearchParams(location.search).get('shopCanopy')==='shared'){
   const cover=buildJoinedCanopy();cover.position.set(0,3.01,.19);g.add(cover);
  }else place(new URLSearchParams(location.search).get('awning')==='legacy'?shopMarquee():canvasAwning(),0,2.95,.19,0,g);
 }""")
ctx="import {isOakCrownCore,oakCoreInfo} from './oak-leaf.mjs';\n"+ctx
arcade("instance(tree,[[-10.3,0,-7.5,.2,.81],[7.95,0,-7.7,1.4,.9],[10.34,0,7.43,1.1,.86],[24.6,0,-5.65,1.17],[23.8,0,6.65,.1],[34.4,0,-3.1,1,.92],[39.4,0,4.9,.2,1.05]]);", """const grove=[[-10.3,0,-7.5,.2,.81],[7.95,0,-7.7,1.4,.9],[10.34,0,7.43,1.1,.86],[24.6,0,-5.65,1.17],[23.8,0,6.65,.1],[34.4,0,-3.1,1,.92],[39.4,0,4.9,.2,1.05]];
 if(new URLSearchParams(location.search).get('streetTrees')==='leaves'){
  const core=oakCoreInfo(tree),near=[grove[1],grove[3]];
  instance(tree,grove,true,(mesh,lot)=>!isOakCrownCore(mesh)||!near.includes(lot));
  scene.userData.openCrowns={...core,anchors:near};
 }else instance(tree,grove);""")
arcade("function instance(src,placements,cast=true){","function instance(src,placements,cast=true,select=null){")
arcade("const m=new T.InstancedMesh(o.geometry,o.material,placements.length);\n  ts.forEach((tr,i)=>m.setMatrixAt(i,new T.Matrix4().multiplyMatrices(tr,o.matrixWorld)));","const matrices=select?ts.filter((_,i)=>select(o,placements[i])):ts;\n  if(!matrices.length)return;\n  const m=new T.InstancedMesh(o.geometry,o.material,matrices.length);\n  matrices.forEach((tr,i)=>m.setMatrixAt(i,new T.Matrix4().multiplyMatrices(tr,o.matrixWorld)));")
outlook_key = "const grove=[[-10.3,0,-7.5,.2,.81],[7.95,0,-7.7,1.4,.9],[10.34,0,7.43,1.1,.86],[24.6,0,-5.65,1.17],[23.8,0,6.65,.1],[34.4,0,-3.1,1,.92],[39.4,0,4.9,.2,1.05]];"
assert ctx.count(outlook_key)==1
ctx=ctx.replace(outlook_key, "const slopeOutlook=variant&&new URLSearchParams(location.search).get('outlook')==='hills';\n"+outlook_key[:-1]+".filter(lot=>!slopeOutlook||lot[0]<34.4);")
pine_key="instance(pine,[[36,0,-7,0,1.2],[37,0,8,.8],[44,0,-2,.2],[43,0,7,1.76],[47,0,-9,1.2]],false);"
assert ctx.count(pine_key)==1
ctx=ctx.replace(pine_key, "if(!slopeOutlook)"+pine_key)
(p/'baseline.generated.mjs').write_text(ctx)
s=(p/'../rook-after-rain/study.generated.mjs').read_text()
def patch(a,b):
    global s
    if s.count(a)!=1:raise ValueError(a)
    s=s.replace(a,b)
patch("import {relight} from './after-rain.mjs';","import {relight} from '../rook-after-rain/after-rain.mjs';\nimport {assembleStudy} from './study.mjs';")
patch("import {assembleStudy} from './study.mjs';","import {assembleStudy} from './study.mjs';\nimport {settMaps,copingMaps} from './setts.mjs';")
patch("import {settMaps,copingMaps} from './setts.mjs';","import {settMaps,copingMaps} from './setts.mjs';\nimport {courseMaps} from './courses.mjs';")
patch("const t=texture(T,kind);const bump=t.clone();bump.colorSpace=T.NoColorSpace;bump.needsUpdate=true;","const sets=new URLSearchParams(location.search).get('ground')!=='legacy'&&(new URLSearchParams(location.search).get('courses')==='worn'?courseMaps(kind):settMaps(kind));const t=sets?sets.color:texture(T,kind);const bump=sets?sets.height:t.clone();bump.colorSpace=T.NoColorSpace;bump.needsUpdate=true;")
patch("(kind==='street'?4.65:3.25),(z-ps.getY(i))/(kind==='street'?3.65:2.65)","(sets?sets.repeat[0]:kind==='street'?4.65:3.25),(z-ps.getY(i))/(sets?sets.repeat[1]:kind==='street'?3.65:2.65)")
patch("bumpScale:kind==='street'?.035:.026","bumpScale:sets ? (new URLSearchParams(location.search).get('courses')==='worn'?.011:.020) : kind==='street' ? .035 : .026")
patch("const verge=new T.Group(),edgeTex=texture(T,'sandstone');",
      "const verge=new T.Group(),coping=opt.get('ground')!=='legacy'&&copingMaps(),edgeTex=coping?coping.color:texture(T,'sandstone');")
patch("color:'#e1d5bb',map:edgeTex,roughness:.91",
      "color:coping?'#d4d4cc':'#e1d5bb',map:edgeTex,bumpMap:coping?coping.height:null,bumpScale:.014,roughness:.91")
patch("v.setXY(0,a/5,lo*.4);v.setXY(1,end/5,lo*.4);v.setXY(2,a/5,hi*.4);v.setXY(3,end/5,hi*.4);",
      "const U=x=>x/(coping?7.4:5),V=z=>coping?1-(z-2.04)/1.08:z*.4;v.setXY(0,U(a),V(lo));v.setXY(1,U(end),V(lo));v.setXY(2,U(a),V(hi));v.setXY(3,U(end),V(hi));")
patch("scene.environmentIntensity=.52;r.toneMappingExposure=.99;scene.fog.color.set('#b3b9ad');","scene.environmentIntensity=.52;r.toneMappingExposure=.99;scene.fog.color.set('#b3b9ad');\n if(opt.get('ground')!=='legacy'){sun.position.set(-14.4,9.7,8.1);sun.color.set('#ffdfb4');sun.intensity=3.3;sun.shadow.normalBias=.019;scene.environmentIntensity=.37;for(const light of scene.children)if(light.isHemisphereLight){light.color.set('#acbecd');light.intensity=.48;}}")
patch("import {settMaps,copingMaps} from './setts.mjs';","import {settMaps,copingMaps} from './setts.mjs';\nimport {applyBlueHour,serviceLamp} from './lantern.mjs';")
patch("import {applyBlueHour,serviceLamp} from './lantern.mjs';","import {applyBlueHour,serviceLamp} from './lantern.mjs';\nimport {dressHerbTub} from './leaves.mjs';")
patch("  dress.push(placeAligned(flowers,-6.73,.056,-5.11,.66));","  dress.push(placeAligned(flowers,-6.73,.056,-5.11,.66));\n  if(opt.get('herbs')==='study')dressHerbTub(dress[0]);")
patch("const weather=opt.get(\"mode\")===\"v501\"?null:relight({scene,sky,sun,layers});","const weather=opt.has('dusk')?relight({scene,sky,sun,layers}):null;")
patch("import {dressHerbTub} from './leaves.mjs';","import {dressHerbTub} from './leaves.mjs';\nimport {compileRunoff} from './runoff.mjs';")
patch("const weather=opt.has('dusk')?relight({scene,sky,sun,layers}):null;",
 "const blue=opt.get('light')==='rain';\n const runoff=blue&&opt.get('runoff')!=='legacy';\n const weather=opt.has('dusk')||blue?relight({scene,sky,sun,layers:runoff?{children:[]}:layers}):null;\n if(runoff){weather.runoff=compileRunoff({layers});weather.groundMaterials=1;weather.wetLook='bounded south pavement wetness and projected facade proxy';}\n const lantern=opt.get('light')!=='legacy'?serviceLamp():null;\n let reducedLamps=0;\n if(blue)reducedLamps=applyBlueHour({scene,sky,sun});\n if(lantern){scene.add(lantern.root);if(!blue){lantern.light.intensity=1.18;lantern.fill.intensity=.83;lantern.bulb.emissiveIntensity=.14;}}")
patch(" const hit=new T.Raycaster(),down=new T.Vector3(0,-1,0);"," const hero=assembleStudy({scene,camera,paved,layers,blocked,dress,r,curve:C,opt});\n const hit=new T.Raycaster(),down=new T.Vector3(0,-1,0);")
patch("if(bb.some(b=>p.x>=b.min.x&&p.x<=b.max.x&&p.z+j*.15>=b.min.z&&p.z+j*.15<=b.max.z))objectOverlap++;","if(bb.some(b=>p.x>=b.min.x&&p.x<=b.max.x&&p.z+j*.15>=b.min.z&&p.z+j*.15<=b.max.z))objectOverlap++;\n    hero.checkRoute(p.x,p.z+j*.15);")
patch(" const hero=assembleStudy"," const liveBay=scene.getObjectByName('Non-walkable Rook work bay');\n const animateBay=liveBay?.userData.animateBellows;\n const hero=assembleStudy")
patch("camera.position.copy(p);camera.lookAt(a);","camera.position.copy(p);camera.lookAt(hero.lookAt(p,a,t));hero.setTime(t*8);animateBay?.(t*9.2);")
patch(" window.galleryProof=()=>",""" const bayRoot=scene.getObjectByName('Non-walkable Rook work bay');
 const worldBox=bayRoot?new T.Box3().setFromObject(bayRoot,true):null;
 const bay=worldBox?{bounds:[worldBox.min.toArray(),worldBox.max.toArray()],meshes:bayRoot.children.filter(o=>o.isMesh).length,nonWalkable:true,bellows:bayRoot.userData.bellows??null}:null;
 window.galleryProof=()=>""")
patch("exposure:r.toneMappingExposure,pathM:","exposure:r.toneMappingExposure,hero:hero.proof,serviceLight:{active:!!lantern,blue,reducedLamps},workBay:bay,quarry:opt.get('quarry')==='beds',clerestory:opt.get('frontage')==='clerestory',courses:opt.get('courses')==='worn',pathM:")
patch(" window.measureAtLowRasterScale="," window.setBankDetail=()=>hero.detail();\n window.setHeroTime=(t)=>{hero.setTime(t);animateBay?.(t);r.render(scene,camera);};\n window.measureAtLowRasterScale=")
patch("import {compileRunoff} from './runoff.mjs';",
      "import {compileRunoff} from './runoff.mjs';\nimport {planarPuddles} from './planar-puddles.mjs';")
patch("if(runoff){weather.runoff=compileRunoff({layers});",
      "const mirror=runoff&&opt.get('pool')==='planar'?planarPuddles(layers.children[1]):null;\n if(mirror){weather.mirror=mirror.proof;}\n if(runoff){weather.runoff=compileRunoff({layers,mirror});")
patch("r.setSize(innerWidth,innerHeight,false);r.render(scene,camera);",
      "r.setSize(innerWidth,innerHeight,false);mirror?.render(r,scene,camera,t*8);r.render(scene,camera);")
patch("curve:C,opt});","curve:C,opt,reflectDetail:mirror?()=>mirror.render(r,scene,camera,.24):null});")
patch("triangles:r.info.render.triangles});\n const bayRoot", "triangles:r.info.render.triangles,...(mirror?{reflection:{...mirror.proof}}:{})});\n const bayRoot")
patch("hero.setTime(t);animateBay?.(t);r.render(scene,camera);",
      "hero.setTime(t);animateBay?.(t);mirror?.render(r,scene,camera,t);r.render(scene,camera);")
patch("weather.wetLook='bounded south pavement wetness and projected facade proxy'","weather.wetLook=mirror?'broken runoff with clipped local reflections':'bounded south pavement wetness and projected facade proxy'")
patch(" const bay=worldBox?", " const wash=scene.getObjectByName('Rook washstand — recessed draw-water niche');\n const bay=worldBox?")
patch("workBay:bay,quarry:", "workBay:bay,...(wash?{washArch:wash.userData.washArch}:{}),quarry:")
patch("import {planarPuddles} from './planar-puddles.mjs';",
      "import {planarPuddles} from './planar-puddles.mjs';\nimport {installCourtStone,dryDrainCourse} from './court-stone.mjs';")
patch("const blue=opt.get('light')==='rain';",
      "const blue=opt.get('light')==='rain';\n const flags=!blue&&!opt.has('dusk')&&opt.get('courtstone')==='flags'?installCourtStone(scene):null;")
patch("workBay:bay,...(wash?", "workBay:bay,...(flags?{courtFlags:flags}:{}),...(wash?")
patch("const layers=new T.Group(),dress=[];",
      "const layers=new T.Group(),dress=[];\n const flagCourt=opt.get('light')!=='rain'&&!opt.has('dusk')&&opt.get('courtstone')==='flags';")
patch("const rim=(a,end,lo,hi,sign)=>{", "const drainRim=flagCourt?dryDrainCourse():null;\n const rim=(a,end,lo,hi,sign)=>{")
patch("const q=new T.Mesh(g,edgeMat);","const q=new T.Mesh(g,drainRim&&sign===-1?drainRim:edgeMat);")
patch("const flags=!blue&&!opt.has('dusk')&&opt.get('courtstone')==='flags'?installCourtStone(scene):null;",
      "const flags=flagCourt?{...installCourtStone(scene),drainCourse:'preserves original grille cutouts'}:null;")
patch(" const wash=scene.getObjectByName('Rook washstand — recessed draw-water niche');",
      " const wash=scene.getObjectByName('Rook washstand — recessed draw-water niche');\n const roof=scene.getObjectByName('Rook hand-cut slate eaves');")
patch("workBay:bay,...(flags?", "workBay:bay,...(roof?{slateRoof:roof.userData.slateRoof}:{}),...(flags?")
patch("import {installCourtStone,dryDrainCourse} from './court-stone.mjs';",
      "import {installCourtStone,dryDrainCourse} from './court-stone.mjs';\nimport {courtDaylight} from './court-daylight.mjs';")
patch("const flags=flagCourt?{...installCourtStone(scene),","const gradeName=opt.get('grade');\n const gradeActive=flagCourt&&!blue&&!opt.has('dusk')&&gradeName==='clear';\n const flags=flagCourt?{...installCourtStone(scene,gradeActive),")
patch(" scene.updateMatrixWorld(true);\n const C=new", " const grade=gradeActive?courtDaylight({scene,sky,sun,r,lantern,name:gradeName}):null;\n scene.updateMatrixWorld(true);\n const C=new")
patch("workBay:bay,...(roof?", "workBay:bay,...(grade?{courtDaylight:grade}:{}),...(roof?")
patch("  const warm=new T.PointLight('#ffac60',6.2,3.2,2);warm.position.set(-.4,1.99,-5.40);scene.add(warm);",
      "  const room=opt.get('forgeRoom')==='threshold'&&opt.get('workshop')==='depth';\n  const warm=new T.PointLight('#ffac60',room?3.16:6.2,3.2,2);warm.position.set(-.4,room?2.09:1.99,room?-6.88:-5.40);scene.add(warm);")
patch("nonWalkable:true,bellows:bayRoot.userData.bellows??null",
      "nonWalkable:true,bellows:bayRoot.userData.bellows??null,...(bayRoot.userData.openRoom?{threshold:bayRoot.userData.openRoom}:{}),...(bayRoot.userData.vault?{vault:bayRoot.userData.vault}:{}),...(bayRoot.userData.nearBench?{nearBench:bayRoot.userData.nearBench}:{})")
patch("import {buildLandmark,instanceBarrelPair} from '../rook-sluice/sluice.mjs';",
      "import {buildLandmark,instanceBarrelPair} from '../rook-sluice/sluice.mjs';\nimport {buildSluiceTerrace} from './sluice-terrace.mjs';")
patch(" if(variant){instanceBarrelPair(scene,dress[1],dress[2]);dress.push(buildLandmark(scene));}",
      " if(variant){instanceBarrelPair(scene,dress[1],dress[2]);dress.push(buildLandmark(scene));}\n const terrace=variant&&opt.get('vista')==='terrace'?buildSluiceTerrace():null;\n if(terrace)scene.add(terrace);")
patch("workBay:bay,", "workBay:bay,...(terrace?{sluiceTerrace:terrace.userData.terrace}:{}),")
patch("import {buildSluiceTerrace} from './sluice-terrace.mjs';",
      "import {buildSluiceTerrace} from './sluice-terrace.mjs';\nimport {fitSluiceRoad} from './sluice-road.mjs';")
patch(" if(after){\n  // Long strips", " let roadProof=null;\n if(after){\n  // Long strips")
patch("  addLayer(T,layers,'street',.6,0,45.6,5.00,.005);",
      "  const street=addLayer(T,layers,'street',.6,0,45.6,5.00,.005);\n  if(opt.get('street')==='fitted'&&opt.get('light')!=='rain'&&!opt.has('dusk'))roadProof=fitSluiceRoad(street);")
patch("workBay:bay,", "workBay:bay,...(roadProof?{sluiceRoad:roadProof}:{}),")
patch("const drainRim=flagCourt?dryDrainCourse():null;",
      "const drainRim=flagCourt?dryDrainCourse(!!roadProof):null;")
patch("import {fitSluiceRoad} from './sluice-road.mjs';",
      "import {fitSluiceRoad} from './sluice-road.mjs';\nimport {crosslight} from './crosslight.mjs';")
patch("const hit=new T.Raycaster(),down=new T.Vector3(0,-1,0);",
      "const daylightStudy=gradeActive?crosslight({scene,sky,sun,r,lantern,name:opt.get('daylight')}):null;\n const hit=new T.Raycaster(),down=new T.Vector3(0,-1,0);")
patch("workBay:bay,", "workBay:bay,...(daylightStudy?{daylightStudy}:{}),")
patch("const daylightStudy=gradeActive", "const arcadeRoot=scene.getObjectByName('Rook stone service arcade');\n const daylightStudy=gradeActive")
patch("workBay:bay,", "workBay:bay,...(arcadeRoot?{serviceArcade:arcadeRoot.userData.arcade}:{}),")
patch("import {crosslight} from './crosslight.mjs';","import {crosslight} from './crosslight.mjs';\nimport {verifyComposition} from './street-composition.mjs';")
patch("const arcadeRoot=scene.getObjectByName", "const frontageComposition=verifyComposition({paved,layers,blocked,revise:opt.get('composition')==='open',curve:C});\n const arcadeRoot=scene.getObjectByName")
patch("workBay:bay,", "workBay:bay,...(frontageComposition?{frontageComposition}:{}),")
patch("installCourtStone(scene,gradeActive)","installCourtStone(scene,gradeActive,opt.get('composition')==='open')")
patch("import {verifyComposition} from './street-composition.mjs';","import {verifyComposition} from './street-composition.mjs';\nimport {makeScupper,verifyRunoff} from './wash-runoff.mjs';\nimport {installStoneRill} from './stone-rill.mjs';")
patch(" let roadProof=null;"," const spillClock=flagCourt&&opt.get('take')==='hero'&&opt.get('washRunoff')==='grate'?{value:0}:null;\n let roadProof=null;")
patch("dryDrainCourse(!!roadProof)", "dryDrainCourse(!!roadProof,spillClock)")
patch("installCourtStone(scene,gradeActive,opt.get('composition')==='open')", "installCourtStone(scene,gradeActive,opt.get('composition')==='open',spillClock)")
patch("const arcadeRoot=scene.getObjectByName","const washRill=spillClock?verifyRunoff({paved,layers,curve:C}):null;\n const scupper=spillClock?makeScupper(scene,spillClock):null;\n const stoneRill=spillClock&&opt.get('rill')==='stone'?installStoneRill(scene,spillClock):null;\n scene.updateMatrixWorld(true);\n const arcadeRoot=scene.getObjectByName")
patch("hero.setTime(t*8);animateBay?.(t*9.2);","hero.setTime(t*8);animateBay?.(t*9.2);scupper?.setTime(t*8);")
patch("hero.setTime(t);animateBay?.(t);","hero.setTime(t);animateBay?.(t);scupper?.setTime(t);")
patch("workBay:bay,", "workBay:bay,...(washRill?{washRill}:{}),...(stoneRill?{stoneRill}:{}),")
patch("import {crosslight} from './crosslight.mjs';","import {crosslight} from './crosslight.mjs';\nimport {applyShopDaylight} from './shop-daylight.mjs';")
patch(" const hit=new T.Raycaster(),down=new T.Vector3(0,-1,0);"," const shopDay=daylightStudy&&opt.get('shopLight')==='aperture'?applyShopDaylight({scene,workshop:liveBay}):null;\n const hit=new T.Raycaster(),down=new T.Vector3(0,-1,0);")
patch("workBay:bay,", "workBay:bay,...(shopDay?{shopDay}:{}),")
patch("const arcadeRoot=scene.getObjectByName", "const portal=scene.getObjectByName('Rook cut-stone forge portal');\n const arcadeRoot=scene.getObjectByName")
patch("workBay:bay,", "workBay:bay,...(portal?{forgePortal:portal.userData.portal}:{}),")
patch("const arcadeRoot=scene.getObjectByName", "const sharedCanopy=scene.getObjectByName('Rook shared forge-and-repair canopy');\n const arcadeRoot=scene.getObjectByName")
patch("workBay:bay,", "workBay:bay,...(sharedCanopy?{sharedCanopy:sharedCanopy.userData.canopy}:{}),")
patch("?buildSluiceTerrace():null;","?buildSluiceTerrace(opt.get('streetTrees')==='leaves',opt.get('treeSeat')==='rooted',opt.get('terraceWall')==='coursed'):null;")
patch("workBay:bay,", "workBay:bay,...(scene.userData.openCrowns?{openCrowns:{...scene.userData.openCrowns,terraceLeaves:terrace?.userData.oakLeaves??0}}:{}),")
patch("workBay:bay,", "workBay:bay,...(terrace?.userData.terraceWall?{terraceWall:terrace.userData.terraceWall}:{}),...(terrace?.userData.oakFooting?{oakFooting:terrace.userData.oakFooting}:{}),")
patch("import {buildSluiceTerrace} from './sluice-terrace.mjs';", "import {buildSluiceTerrace} from './sluice-terrace.mjs';\nimport {buildSluiceOutlook} from './sluice-outlook.mjs';")
patch(" if(terrace)scene.add(terrace);", " if(terrace)scene.add(terrace);\n const outlook=variant&&opt.get('outlook')==='hills'?buildSluiceOutlook():null;\n if(outlook)scene.add(outlook);")
patch("workBay:bay,", "workBay:bay,...(outlook?{sluiceOutlook:outlook.userData.outlook}:{}),")
patch("import {buildSluiceTerrace} from './sluice-terrace.mjs';",
      "import {buildSluiceTerrace} from './sluice-terrace.mjs';\nimport {buildLandmark as buildSlateGate} from './sluice-slate.generated.mjs';")
patch("dress.push(buildLandmark(scene));", "dress.push(opt.get('gatehouse')==='slate'?buildSlateGate(scene,true):buildLandmark(scene));")
patch("workBay:bay,", "workBay:bay,...(dress[3]?.userData.gateDressing?{gateDressing:dress[3].userData.gateDressing}:{}),")
(p/'study.generated.mjs').write_text(s)

# Keep the pinned upstream donor byte-identical. Author only this opt-in facade patch.
gate=(p/'../rook-sluice/sluice.mjs').read_text()
def gate_patch(a,b):
    global gate
    assert gate.count(a)==1,a
    gate=gate.replace(a,b)
gate_patch("import * as T from 'three';","import * as T from 'three';\nimport {gateMasonry,seatWatchLouvers,layRoofCourses} from './sluice-dressing.mjs';")
gate_patch("function buildLandmark(scene){","function buildLandmark(scene,crafted=false){")
gate_patch("  box(g,walnut,0,towerBase+.96,-.71+s*.98,2.47,1.96,.13);",
   "  if(!crafted)box(g,walnut,0,towerBase+.96,-.71+s*.98,2.47,1.96,.13);\n  if(crafted)seatWatchLouvers(g,s);")
gate_patch("    else for(let j=-6;j<=6;j++){","    else if(!crafted)for(let j=-6;j<=6;j++){")
gate_patch(" const roof=mesh(g,new T.LatheGeometry",
   " const roofCourses=crafted?layRoofCourses(g,prof,roofY,centerZ):0;\n const roof=mesh(g,new T.LatheGeometry")
gate_patch(" const baked=batch(g);for(const o of baked.children){o.castShadow=false;o.receiveShadow=false}",
   " const baked=batch(g);for(const o of baked.children){o.castShadow=false;o.receiveShadow=false}\n if(crafted){\n  const o=baked.children.find(m=>m.material===vertexStone);o.material=gateMasonry(vertexStone);\n  root.userData.gateDressing={slatePanels:roofCourses,louverOpenings:2,slatsPerOpening:8,depthM:.19,visualOnly:true};\n }")
(p/'sluice-slate.generated.mjs').write_text(gate)
