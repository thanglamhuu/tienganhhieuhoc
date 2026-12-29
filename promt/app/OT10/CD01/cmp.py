import json,sys
sys.stdout.reconfigure(encoding='utf8')
de=json.load(open('de.json',encoding='utf8'))
for e in de['exercises']:
  g=json.load(open(f"gemini/{e['id']}_gemini.json",encoding='utf8'))
  ov=de['overrides'].get(e['id'],{})
  ans=[ov.get(str(i+1),a) for i,a in enumerate(e['answers'].split())]
  print(e['id'],len(g),'mismatch',[x['n'] for x in g if x['answer']!=ans[x['n']-1]])
  for x in g:
    if x.get('check'): print('  check',x['n'],x['check'])
