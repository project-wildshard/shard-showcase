import json, sys, re
P='/Users/jakeverbaten/.claude/projects/-Users-jakeverbaten-projects-games-wildshard-shard-showcase/d068dd7f-8c79-47de-8a50-51a7121d147e.jsonl'
out={k:open(k+'.txt','w') for k in ['user','summary','asst','tools','commits','agents','system']}
def txt(c):
    if isinstance(c,str): return c
    r=[]
    for b in c or []:
        if isinstance(b,dict):
            if b.get('type')=='text': r.append(b.get('text',''))
    return '\n'.join(r)
with open(P) as f:
    for line in f:
        try: d=json.loads(line)
        except: continue
        t=d.get('type'); ts=(d.get('timestamp') or '')[:19]
        if t=='system':
            out['system'].write(f"{ts} {d.get('subtype')} {str(d.get('content'))[:300]}\n")
        if t=='user':
            m=d.get('message',{}); c=m.get('content')
            if d.get('isCompactSummary') or (isinstance(c,str) and 'This session is being continued' in c) or ('This session is being continued' in txt(c)):
                out['summary'].write(f"===== {ts}\n{txt(c)}\n"); continue
            if isinstance(c,list) and any(isinstance(b,dict) and b.get('type')=='tool_result' for b in c): continue
            s=txt(c)
            if d.get('isMeta'): s='[META] '+s
            out['user'].write(f"===== {ts} sidechain={d.get('isSidechain')}\n{s[:3000]}\n")
        if t=='assistant':
            for b in d.get('message',{}).get('content',[]) or []:
                if b.get('type')=='text':
                    out['asst'].write(f"===== {ts}\n{b['text']}\n")
                elif b.get('type')=='tool_use':
                    nm=b.get('name'); inp=b.get('input',{})
                    if nm=='Bash':
                        cmd=inp.get('command','')
                        out['tools'].write(f"{ts} Bash: {cmd[:400]!r}\n")
                        if 'git commit' in cmd or 'git revert' in cmd:
                            out['commits'].write(f"===== {ts}\n{cmd[:1500]}\n")
                    elif nm in ('Agent','Task'):
                        out['agents'].write(f"===== {ts} {inp.get('description')} type={inp.get('subagent_type')} model={inp.get('model')} bg={inp.get('run_in_background')}\n{inp.get('prompt','')[:4000]}\n")
                        out['tools'].write(f"{ts} {nm}: {inp.get('description')}\n")
                    else:
                        out['tools'].write(f"{ts} {nm}: {json.dumps(inp)[:300]}\n")
