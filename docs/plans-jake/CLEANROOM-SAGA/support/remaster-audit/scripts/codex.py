import json,glob,os,collections
rows=[]
for day in ('02','03'):
    for f in sorted(glob.glob(os.path.expanduser(f'~/.codex/sessions/2026/12/{day}/*.jsonl'))):
        try:
            first=json.loads(open(f).readline())
        except Exception as e: continue
        cwd=(first.get('payload') or {}).get('cwd','')
        if 'brasscap' not in cwd and '75bb834c' not in cwd: continue
        lines=open(f).read().splitlines()
        ts0=first.get('timestamp') or (first.get('payload') or {}).get('timestamp')
        last=json.loads(lines[-1]).get('timestamp')
        prompt=''
        for l in lines[:30]:
            d=json.loads(l); p=d.get('payload') or {}
            if p.get('type')=='message' and p.get('role')=='user':
                t=' '.join(c.get('text','') for c in p.get('content',[]) if isinstance(c,dict))
                if 'environment_context' not in t and 'AGENTS' not in t[:50]: prompt=t
        rows.append((ts0,last,os.path.basename(f)[-50:],cwd[-60:],os.path.getsize(f)//1000,prompt[:200].replace('\n',' ')))
for r in rows: print(r[0][:19] if r[0] else '?', (r[1] or '?')[11:19], r[4],'KB', r[3]);
print(len(rows))
print('\n'.join(set(r[5][:200] for r in rows)))
