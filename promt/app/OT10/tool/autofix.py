"""python autofix.py <root> <out.json> : job sửa (đáp án cho sẵn) cho bài đã chạy xong mọi job thường
mà còn câu lệch / thiếu / cần làm lại; không gửi lại câu đã xếp hàng (ghi ở _gem/fixq.json)"""
import json,os,sys,glob,time
sys.path.insert(0,os.path.dirname(__file__)); import gem2
root,out=sys.argv[1:3]; os.chdir(root)
R=json.load(open('_gem/res_all.json',encoding='utf-8-sig'))
reg={}
for b in glob.glob('_gem/b_*.json'):
    for j in json.load(open(b,encoding='utf8'))['jobs']: reg.setdefault(j['id'].split('#')[0],set()).add(j['id'])
fq=json.load(open('_gem/fixq.json',encoding='utf8')) if os.path.exists('_gem/fixq.json') else {}
J=[]; rnd=time.strftime('%H%M')
for d,ids in sorted(reg.items()):
    if not ids<=set(R): continue
    g=f'{d}/gemini'
    want=set(json.load(open(g+'/_mismatch.json',encoding='utf8'))) if os.path.exists(g+'/_mismatch.json') else set()
    if os.path.exists(f'{g}/_missing.json'): want|=set(json.load(open(f'{g}/_missing.json',encoding='utf8')))
    want-=set(fq.get(d,[]))
    if os.path.exists(f'{g}/_redo.json'): want|=set(json.load(open(f'{g}/_redo.json',encoding='utf8')))
    if not want: continue
    os.environ['ROUND']=rnd
    J+=gem2.chunks(d,want,'fix'); fq[d]=sorted(set(fq.get(d,[]))|want)
json.dump({'jobs':J,'reset':True},open(out,'w',encoding='utf8'),ensure_ascii=False)
json.dump(fq,open('_gem/fixq.json','w',encoding='utf8'),indent=0)
print(len(J),'fix jobs')
