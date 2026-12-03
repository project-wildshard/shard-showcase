import json,sys
for line in open('tools.txt'):
    d=json.loads(line); i=d['input']; n=d['name']
    if n=='Bash': s=i.get('description','')+' :: '+i.get('command','')[:220]
    elif n in('Read','Write','Edit'): s=i.get('file_path','')+(' off=%s'%i.get('offset') if i.get('offset') else '')
    elif n=='Agent': s=f"[{i.get('subagent_type')}/{i.get('model')}] {i.get('description')}"
    elif n=='Skill': s=json.dumps(i)
    elif n=='Grep': s=json.dumps(i)[:200]
    else: s=json.dumps(i)[:200]
    print(d['ts'][:19],n,s.replace('\n',' ')[:300])
