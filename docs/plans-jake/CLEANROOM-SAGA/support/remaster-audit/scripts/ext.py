import json,sys,re
p=sys.argv[1]; out=sys.argv[2]
users=open(out+'/users.txt','w'); summ=open(out+'/summaries.txt','w'); tools=open(out+'/tools.txt','w'); atext=open(out+'/atext.txt','w')
def txt(c):
    if isinstance(c,str): return c
    s=[]
    for b in c:
        if b.get('type')=='text': s.append(b['text'])
    return '\n'.join(s)
with open(p) as f:
    for line in f:
        try: d=json.loads(line)
        except: continue
        t=d.get('type'); ts=d.get('timestamp','')
        if d.get('isSidechain'): continue
        m=d.get('message') or {}
        c=m.get('content')
        if c is None: continue
        if t=='user':
            if isinstance(c,list) and any(b.get('type')=='tool_result' for b in c): continue
            s=txt(c)
            if not s.strip(): continue
            if s.startswith('This session is being continued'):
                summ.write(f'=== {ts}\n{s}\n\n'); continue
            users.write(f'=== {ts} meta={d.get("isMeta")}\n{s[:3000]}\n\n')
        elif t=='assistant' and isinstance(c,list):
            for b in c:
                if b.get('type')=='text' and b['text'].strip():
                    atext.write(f'=== {ts}\n{b["text"]}\n\n')
                elif b.get('type')=='tool_use':
                    tools.write(json.dumps({'ts':ts,'name':b['name'],'input':b['input']})+'\n')
