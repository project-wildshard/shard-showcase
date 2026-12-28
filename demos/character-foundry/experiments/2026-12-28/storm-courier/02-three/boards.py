from PIL import Image,ImageOps,ImageDraw,ImageFont
from pathlib import Path
D=Path('evidence');F='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
def board(output,title,sub,items,size):
 W,H=size;w=W//len(items);p=Image.new('RGB',(W,H),'#171e29');dr=ImageDraw.Draw(p)
 dr.text((22,15),title,fill='#eee7d4',font=ImageFont.truetype(F,26));dr.text((23,56),sub,fill='#bac4cc',font=ImageFont.truetype(F,14))
 for j,(name,txt,box) in enumerate(items):
  q=Image.open(D/(name+'.png')).convert('RGB').crop(box);q=ImageOps.contain(q,(w-14,H-154))
  p.paste(q,(j*w+(w-q.width)//2,87));dr.text((j*w+12,H-40),txt,fill='#eee7d4',font=ImageFont.truetype(F,16))
 p.save(D/output,quality=94,subsampling=0)
board('courier-sheet.jpg','STORM COURIER  /  THREE.JS CLEAN ROOM','Original authored geometry · live browser captures · no imported character',[
 ('front','FRONT',(210,90,985,1320)),('quarter','THREE-QUARTER',(185,95,970,1320)),('profile','PROFILE',(235,95,966,1320)),('full','FULL OUTFIT',(275,90,939,1310))],(1760,875))
board('courier-shader-ab.jpg','SAME COURIER  /  SHADING A/B','Matching native geometry, camera and pose · only light treatment and shader changed',[
 ('smooth','CONTINUOUS DIFFUSE CONTROL',(245,125,940,1120)),('quarter','CEL RAMP + HEAD-LOCAL FACE SHADOW',(245,125,940,1120))],(1216,995))
