import json,os,glob,collections
D=os.path.expanduser('~/.claude/projects/-Users-jakeverbaten-projects-game-demos-brasscap-clean-room/75bb834c-4e74-47ab-a7c2-3b2fbccd816b/subagents')
rows=[]
for f in sorted(glob.glob(D+'/agent-*.jsonl')):
    aid=os.path.basename(f)[6:-6]
    meta=json.load(open(f[:-6]+'.meta.json'))
    models=collections.Counter(); first=last=None; brief=None; lastt=''; na=0; commits=0; reads_manual=0
    for line in open(f):
        try:d=json.loads(line)
        except: continue
        ts=d.get('timestamp')
        if ts:
            first=first or ts; last=ts
        m=d.get('message') or {}
        if d.get('type')=='user' and brief is None:
            c=m.get('content'); brief=c if isinstance(c,str) else ' '.join(b.get('text','') for b in c if isinstance(b,dict))
        if d.get('type')=='assistant':
            na+=1; models[m.get('model')]+=1
            for b in m.get('content') or []:
                if b.get('type')=='text' and b['text'].strip(): lastt=b['text']
                if b.get('type')=='tool_use':
                    s=json.dumps(b['input'])
                    if 'git commit' in s: commits+=1
                    if 'REMASTER-MANUAL' in s: reads_manual+=1
    rows.append(dict(id=aid,desc=meta.get('description'),meta=meta.get('model'),models=dict(models),first=first,last=last,na=na,size=os.path.getsize(f),commits=commits,manual=reads_manual,brief=brief,result=lastt))
json.dump(rows,open('subs.json','w'),indent=1)
rows.sort(key=lambda r:r['first'] or '')
for r in rows:
    print(r['first'][11:16] if r['first'] else '?', r['last'][11:16] if r['last'] else '?', r['id'][:7], r['meta'], {k[7:]:v for k,v in r['models'].items() if k}, r['na'], r['commits'], r['manual'], r['size']//1000000,'MB', r['desc'])
