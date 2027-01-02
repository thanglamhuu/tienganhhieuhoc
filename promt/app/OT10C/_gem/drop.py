# usage: python -I -X utf8 _gem/drop.py ID EX n[,n..] "note"
import json,sys,os
os.chdir('E:/eng/srcEng/promt/app/OT10C')
cid,ex,ns,note=sys.argv[1],sys.argv[2],[int(x) for x in sys.argv[3].split(',')],sys.argv[4]
f=f'{cid}/de.json';d=json.load(open(f,encoding='utf8'))
e=[e for e in d['exercises'] if e['id']==ex][0]
keep=[i for i in range(len(e['items'])) if i+1 not in ns]
e['items']=[e['items'][i] for i in keep]
gd=d.setdefault('gem_dropped',{}).setdefault(ex,[])
orig=[o for o in range(1,len(keep)+len(ns)+len(gd)+1) if o not in gd]   # current pos -> original number
for n in ns: gd.append(orig[n-1])
gd.sort()
gf=f'{cid}/gemini/{ex}_gemini.json'
if os.path.exists(gf):
  g=json.load(open(gf,encoding='utf8'))
  if len(g)==len(keep)+len(ns):
    g=[g[i] for i in keep]
    for k,x in enumerate(g): x['n']=k+1
    json.dump(g,open(gf,'w',encoding='utf8'),ensure_ascii=False,indent=1)
for key in ('gem_override','item_notes'):
  o=d.get(key,{}).get(ex)
  if o:
    new={}
    for k,v in o.items():
      i=int(k)-1
      if i in keep: new[str(keep.index(i)+1)]=v
    d[key][ex]=new
d.setdefault('notes',[]).append(note)
json.dump(d,open(f,'w',encoding='utf8'),ensure_ascii=False,indent=1)
print(cid,ex,'còn',len(e['items']))
