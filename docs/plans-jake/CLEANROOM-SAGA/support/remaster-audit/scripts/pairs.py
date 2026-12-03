import json,sys
p=sys.argv[1]; names=set(sys.argv[2].split(',')); maxr=int(sys.argv[3]) if len(sys.argv)>3 else 3000
uses={}
def rtxt(c):
    if isinstance(c,str): return c
    return '\n'.join(b.get('text','') for b in c if isinstance(b,dict))
with open(p) as f:
    for line in f:
        try: d=json.loads(line)
        except: continue
        if d.get('isSidechain'): continue
        m=d.get('message') or {}; c=m.get('content')
        if not isinstance(c,list): continue
        for b in c:
            if b.get('type')=='tool_use' and b['name'] in names:
                uses[b['id']]=(d.get('timestamp','?'),b['name'],b['input'])
            elif b.get('type')=='tool_result' and b.get('tool_use_id') in uses:
                ts,n,i=uses.pop(b['tool_use_id'])
                print(f'##### {ts} {n} (result {d.get("timestamp","?")})')
                print(json.dumps(i)[:maxr])
                print('--> ',rtxt(b.get('content'))[:maxr]); print()
