import collections,datetime,subprocess,os
R=os.path.expanduser('~/projects/game-demos/brasscap-clean-room')
out=subprocess.run(['git','-C',R,'log','--format=%H|%cI|%s|%(trailers:key=Assisted-by,valueonly,separator=;)|%P','390b2ef..55cc218'],capture_output=True,text=True).stdout
rows=[l.split('|') for l in out.strip().split('\n')]
open('commits.txt','w').write(out)
print(len(rows))
byhr=collections.Counter(); bytr=collections.Counter(); bypre=collections.Counter(); merges=0
for h,d,s,t,p in rows:
    dt=datetime.datetime.fromisoformat(d).astimezone(datetime.timezone.utc)
    byhr[dt.strftime('%H')]+=1
    if len(p.split())>1: merges+=1
    bytr[t.strip() or 'none']+=1
    bypre[s.split(':')[0] if ':' in s[:24] else '(other)']+=1
print('merges',merges)
print(sorted(byhr.items())); print(bytr); print(bypre.most_common(45))
for h,d,s,t,p in rows:
    if any(k in s.lower() for k in ('revert','back out','undo','roll back','restore','put back')): print('REV',h[:7],d,s[:170])
