# Áp kết quả rà cờ Gemini: python -I -X utf8 _gem/aprv.py rv.json
import json,sys,subprocess,os
R=json.load(open(sys.argv[1],encoding='utf8'))
S=os.path.dirname(os.path.abspath(__file__))
drops=[]
for r in R:
  c,e,n,a=r['d'],r['e'].split('.')[0],int(r['n']),r['action']
  f=f'{c}/de.json'; d=json.load(open(f,encoding='utf8'))
  ex=next(x for x in d['exercises'] if x['id']==e); it=ex['items'][n-1]
  if a=='drop': drops.append((c,e,n,r.get('reason',''))); continue
  if a=='fix_text':
    t=r.get('new_text')
    if isinstance(t,dict):
      if 'passage' in ex and t['old'] in ex['passage']: ex['passage']=ex['passage'].replace(t['old'],t['new'])
      else: it[0]=it[0].replace(t['old'],t['new'])
    elif t: it[0]=t
    d['notes'].append(f"Sửa lỗi in {e} câu {n}: {r.get('reason','')}")
  if a=='fix_answer' and r.get('new_answer') is not None:
    na=r['new_answer']
    if ex['kind']=='mcq': it[2]=na
    elif ex['kind']=='rewrite': it[2]=na if isinstance(na,list) else [na]
    else: it[1]=na if isinstance(na,list) else [na]
    d['notes'].append(f"Sửa đáp án tham khảo {e} câu {n}: {r.get('reason','')}")
  if a=='note' and r.get('note'):
    nt=d.setdefault('item_notes',{}).setdefault(e,{}); k=str(n)
    if r['note'] not in nt.get(k,''): nt[k]=(nt[k]+'\n' if nt.get(k) else '')+r['note']
  if r.get('ov'):
    ov=dict(r['ov'])
    if ex['kind']=='fill' and isinstance(ov.get('explain'),str): ov['explain']=[ov['explain']]
    d.setdefault('gem_override',{}).setdefault(e,{})[str(n)]=ov
  json.dump(d,open(f,'w',encoding='utf8'),ensure_ascii=False,indent=1); print(a,c,e,n)
# bỏ câu: từ số lớn đến nhỏ để không lệch
for c,e,n,why in sorted(drops,key=lambda x:(x[0],x[1],-x[2])):
  subprocess.run([sys.executable,'-I','-X','utf8',S+'/drop.py',c,e,str(n),'Bỏ câu: '+why])
