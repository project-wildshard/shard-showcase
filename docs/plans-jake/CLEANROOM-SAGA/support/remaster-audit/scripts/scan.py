import json,sys,collections
p=sys.argv[1]
c=collections.Counter(); first=None; last=None; n=0
with open(p) as f:
    for line in f:
        n+=1
        try: d=json.loads(line)
        except: c['bad']+=1; continue
        t=d.get('type'); c[t]+=1
        ts=d.get('timestamp')
        if ts:
            if not first: first=ts
            last=ts
print(n,first,last,c)
