#!/usr/bin/env python3
"""Reuse already sampled reference frames; stratify current native route samples."""
import hashlib,json,random,re,sys
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
src,ref,out,commit=sys.argv[1:]
src,ref,out=map(Path,(src,ref,out))
assert re.fullmatch('[0-9a-f]{40}',commit)
report=json.loads((src/'receipt.json').read_text())
frames=sorted(src.glob('frame-*.jpg'));n=len(frames)
assert n==report['distinctNativeFrames'] and n>=50 and report['inEngineCameraOnly']
assert len(report['path'])==n and not report['consoleErrors']
out.mkdir(parents=True,exist_ok=True)
times=['0:05.08','0:08.45','0:16.70','0:22.65','0:25.86','0:34.92','0:37.05','0:46.03','0:52.96','0:56.16']
orig=[Image.open(ref/f'wildshard-visual-benchmark-{i}.jpg').convert('RGB') for i in [1,2]]
assert all(x.size==(1158,1906) for x in orig)
rng=random.Random(int(hashlib.sha256((commit+':reference-recheck').encode()).hexdigest()[:16],16))
chosen=[rng.randrange(i*n//10,(i+1)*n//10) for i in range(10)]
row=[139,497,855,1213,1571]
font='/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf';bold='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
for page in range(2):
 sheet=Image.new('RGB',(1158,1906),'#162220');draw=ImageDraw.Draw(sheet)
 h=lambda x,y,s,size=18,f=font,fill='#dce2d1':draw.text((x,y),s,font=ImageFont.truetype(f,size=size),fill=fill)
 h(14,11,f'Wildshard route against the reference / {page+1} of 2',29,bold)
 h(14,50,'One seeded native frame per tenth of the new route. Same original reference samples; not matched angles.')
 h(14,94,'REFERENCE VIDEO: EL.CINE',18,bold);h(586,94,'WILDSHARD ART: '+commit[:7],18,bold)
 for j,y in enumerate(row):
  i=page*5+j;k=chosen[i]
  left=orig[page].crop((14,y,572,y+314))
  right=Image.open(frames[k]).convert('RGB').resize((558,314),Image.Resampling.LANCZOS)
  chapter=report['path'][k]['chapter']
  h(14,y-28,f'{i+1:02d} / {times[i]}',18,bold)
  h(586,y-28,f'{i+1:02d} / route {100*k/(n-1):.1f}% / {chapter}',17,bold)
  sheet.paste(left,(14,y));sheet.paste(right,(586,y))
 sheet.save(out/f'Wildshard-Reference-Route-Comparison-{page+1}.jpg',quality=89)
payload={'artCommit':commit,'nativeFrameCount':n,'chosenIndices':chosen,
 'nativeCameraOnly':True,'sampledFullZone':False,'scope':'Full main road route, not the entire zone.',
 'sourceReferenceTimes':times,'referenceCredit':'el.cine (@EHuanglu), same frames as the earlier reference comparison.'}
(out/'sample-receipt.json').write_text(json.dumps(payload,indent=2)+'\n')
print(json.dumps(payload))
