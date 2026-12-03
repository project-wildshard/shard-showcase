import json, sys, collections
P='/Users/jakeverbaten/.claude/projects/-Users-jakeverbaten-projects-games-wildshard-shard-showcase/d068dd7f-8c79-47de-8a50-51a7121d147e.jsonl'
types=collections.Counter(); first=None; last=None; n=0
keys=collections.Counter()
with open(P) as f:
    for line in f:
        n+=1
        try: d=json.loads(line)
        except Exception: types['BAD']+=1; continue
        t=d.get('type'); types[t]+=1
        ts=d.get('timestamp')
        if ts:
            first=first or ts; last=ts
        if n<3: print(list(d.keys()))
print(n,types,first,last)
