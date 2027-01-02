# Sửa số lời giải != số ô trống trong bài fill: python -I -X utf8 _gem/fixex.py CH..
import json,os,sys
for c in sys.argv[1:]:
  f=c+'/de.json'; d=json.load(open(f,encoding='utf8'))
  for ex in d['exercises']:
    if ex['kind']!='fill': continue
    gp=f"{c}/gemini/{ex['id']}_gemini.json"
    if not os.path.exists(gp): continue
    g={x['n']:x for x in json.load(open(gp,encoding='utf8'))}
    ovx=d.setdefault('gem_override',{}).setdefault(ex['id'],{})
    for i,(s,ans) in enumerate(ex['items'],1):
      e=ovx.get(str(i),{}).get('explain',g.get(i,{}).get('explain'))
      if e is None: continue
      if isinstance(e,str): e=[e]
      n=s.count('___')
      if len(e)==n: continue
      e=e[:n-1]+[' '.join(e[n-1:])] if len(e)>n else e+['Xem giải thích ở ô thứ nhất.']*(n-len(e))
      ovx.setdefault(str(i),{})['explain']=e; print('fix',c,ex['id'],i)
  json.dump(d,open(f,'w',encoding='utf8'),ensure_ascii=False,indent=1)
