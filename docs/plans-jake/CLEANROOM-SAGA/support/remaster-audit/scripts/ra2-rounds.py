import re,collections,subprocess
s=subprocess.run(['git','-C','/Users/jakeverbaten/projects/game-demos/showcase-zone-clean-room','show','f565b75:docs/LOOK.md'],capture_output=True,text=True).stdout
parts=re.split(r'^### Blind critic, round (\d+).*$',s,flags=re.M)
tot=collections.Counter(); rows=[]
rock_re=re.compile(r'slag|cliff|mountain|rock|ridge|peak|hill|crag|facet',re.I)
for i in range(1,len(parts),2):
    n=int(parts[i]); body=parts[i+1].split('### Draw cost')[0]
    items=[l for l in body.split('\n') if re.match(r'^\| \d+ \|',l)]
    f=r=o=onl=0; fl=0
    for l in items:
        c=[x.strip() for x in l.strip('|').split('|')]
        frame,what=c[1],c[2]; last=c[-1]
        on = last.lower().startswith('yes') if n>=6 else None
        if 'Odell' in frame or 'resident' in frame.lower() or 'close' in frame.lower(): f+=1; fl+= bool(on)
        elif rock_re.search(frame+' '+what): r+=1
        else: o+=1
        if on: onl+=1
    rows.append((n,len(items),f,r,o,onl))
    tot['items']+=len(items); tot['face']+=f; tot['rock']+=r; tot['other']+=o; tot['rounds_with_face']+= f>0
for x in rows: print(x)
print(tot)
