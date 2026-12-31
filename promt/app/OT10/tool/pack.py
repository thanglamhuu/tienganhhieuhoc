"""Đóng gói khóa học để nhập bằng nút "Nhập gói khóa học" (CoursePackageImport) trên trang Khoá học.
python pack.py <root> <courseId> <title> <desc> <outPrefix> [maxMB]
  - đọc mọi <root>/<ID>/ có manifest.json (đã build), sắp theo "order" trong de.json
  - id bài học cố định ghi ở <root>/lesson_ids.txt (ID BHxxxx); bài mới được cấp id mới
  - ghi <outPrefix>_1.json, _2.json … (mỗi gói ≤ maxMB, mặc định 8)"""
import json,sys,os,csv,glob,datetime,io
root,cid,title,desc,outp=sys.argv[1:6]; maxmb=float(sys.argv[6]) if len(sys.argv)>6 else 8
idf=os.path.join(root,'lesson_ids.txt')
ids=dict(l.split() for l in open(idf,encoding='utf8') if l.strip()) if os.path.exists(idf) else {}
dirs=[d for d in sorted(os.listdir(root)) if os.path.exists(os.path.join(root,d,'manifest.json'))]
info={d:json.load(open(os.path.join(root,d,'de.json'),encoding='utf8')) for d in dirs}
dirs.sort(key=lambda d:(info[d].get('order',9999),d))
base=datetime.datetime(2026,12,31,12,0,0)
used=set(ids.values()); k=0
for d in dirs:
    if d not in ids:
        while True:
            k+=1; nid='BH'+(base+datetime.timedelta(seconds=k)).strftime('%y%m%d%H%M%S')
            if nid not in used: break
        ids[d]=nid; used.add(nid)
open(idf,'w',encoding='utf8').write(''.join(f'{d} {ids[d]}\n' for d in sorted(ids)))
def csv_section(path,lid,sec,ex):
    rows=list(csv.DictReader(io.open(path,encoding='utf8',newline='')))
    qs=[];P=''
    for n,r in enumerate(rows,1):
        opts=[r.get(c,'').strip() for c in ('choiceA','choiceB','choiceC','choiceD')]; opts=[o for o in opts if o]
        assert len(set(opts))==len(opts),(path,n)
        ci=opts.index(r['correct'].strip())
        q={'id':f'{lid}{sec}q{n}','question':r['question'].strip(),'options':opts,'correctAnswerIndex':ci,'explanation':r['explanation'].strip()}
        if r.get('hint','').strip(): q['hint']=r['hint'].strip()
        if r.get('translation','').strip(): q['translation']=r['translation'].strip()
        qs.append(q); P=P or (r.get('passage') or '').strip()
    s={'type':'imported','questions':qs}
    ins=P or ex.get('instruction','')
    if ins: s['instruction']=ins
    return s
packs=[];cur=[];size=0
for i,d in enumerate(dirs):
    man=json.load(open(os.path.join(root,d,'manifest.json'),encoding='utf8')); de=info[d]; lid=ids[d]
    exs={e['id']:e for e in de['exercises']}
    th=open(os.path.join(root,d,man.get('theory','ly_thuyet.md')),encoding='utf8').read()
    secs=[]
    for j,e in enumerate(man['exercises']):
        p=os.path.join(root,d,e['file']); exid=e['file'].split('_')[0]
        if e['type']=='csv': s=csv_section(p,lid,exid.lower(),exs.get(exid,{}))
        else: s=json.load(open(p,encoding='utf8'))
        s['title']=e['title']; s['id']=f'{lid}_{exid.lower()}'
        secs.append(s)
    L={'id':lid,'title':man['lesson'],'description':man.get('description',''),'readingContent':th,'order':i,
       'accessType':'free','thumbnail':'','readingAudioUrl':'','readingVideoUrl':'','readingImageUrl':'',
       'createdAt':(base+datetime.timedelta(minutes=i)).isoformat()+'Z','quizSections':secs}
    n=len(json.dumps(L,ensure_ascii=False).encode('utf8'))
    for s in secs: assert len(json.dumps(s,ensure_ascii=False).encode('utf8'))<900_000,(d,s['title'])
    if cur and size+n>maxmb*1e6: packs.append(cur); cur=[]; size=0
    cur.append(L); size+=n
if cur: packs.append(cur)
for k,P in enumerate(packs,1):
    json.dump({'course':{'id':cid,'title':title,'description':desc,'accessMode':'free','isHidden':False},'lessons':P},
              open(f'{outp}_{k}.json','w',encoding='utf8'),ensure_ascii=False)
    print(f'{outp}_{k}.json',len(P),'bài',P[0]['title'][:30],'→',P[-1]['title'][:30])
print('tổng',len(dirs),'bài')
