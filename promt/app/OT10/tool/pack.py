"""Đóng gói khóa học để nhập bằng nút "Nhập gói khóa học" (CoursePackageImport) trên trang Khoá học.
python pack.py <root> <courseId> <title> <desc> <outPrefix> [maxMB] [ID,ID,...]   (chỉ đóng các ID này; thứ tự vẫn tính trên toàn bộ bài)
  - đọc mọi <root>/<ID>/ có manifest.json (đã build), sắp theo "order" trong de.json
  - id bài học cố định ghi ở <root>/lesson_ids.txt (ID BHxxxx); bài mới được cấp id mới
  - ghi <outPrefix>_1.json, _2.json … (mỗi gói ≤ maxMB, mặc định 8)"""
import json,sys,os,csv,glob,datetime,io
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from tags import tag as qtag
root,cid,title,desc,outp=sys.argv[1:6]; maxmb=float(sys.argv[6]) if len(sys.argv)>6 else 8
idf=os.path.join(root,'lesson_ids.txt')
ids=dict(l.split() for l in open(idf,encoding='utf8') if l.strip()) if os.path.exists(idf) else {}
alld=[d for d in sorted(os.listdir(root)) if os.path.exists(os.path.join(root,d,'de.json'))]
info={d:json.load(open(os.path.join(root,d,'de.json'),encoding='utf8')) for d in alld}
alld.sort(key=lambda d:(info[d].get('order',9999),d))
only=set(sys.argv[7].split(',')) if len(sys.argv)>7 else None
dirs=[d for d in alld if os.path.exists(os.path.join(root,d,'manifest.json')) and (not only or d in only)]
ordx={d:i for i,d in enumerate(alld)}
base=datetime.datetime(2026,12,31,12,0,0)
used=set(ids.values()); k=0
for d in alld:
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
for d in dirs:
    i=ordx[d]
    man=json.load(open(os.path.join(root,d,'manifest.json'),encoding='utf8')); de=info[d]; lid=ids[d]
    exs={e['id']:e for e in de['exercises']}
    th=open(os.path.join(root,d,man.get('theory','ly_thuyet.md')),encoding='utf8').read()
    secs=[]
    for j,e in enumerate(man['exercises']):
        p=os.path.join(root,d,e['file']); exid=e['file'].split('_')[0]
        if e['type']=='csv': s=csv_section(p,lid,exid.lower(),exs.get(exid,{}))
        else: s=json.load(open(p,encoding='utf8'))
        s['title']=e['title']; s['id']=f'{lid}_{exid.lower()}'
        if exs.get(exid,{}).get('audio'): s['audioUrl']=exs[exid]['audio']   # phần nghe: de.json exercise "audio": "/audio/..."
        if not d.startswith('CD'):   # thẻ dạng bài cho từng câu
            ex=exs.get(exid,{}); k=ex.get('kind','mcq'); items=ex.get('items',[])
            for qi,q in enumerate(s.get('questions',[])):
                it=items[qi] if qi<len(items) else None
                txt=(it[0] if it else q.get('question') or q.get('originalSentence') or '')
                q['tags']=[qtag(ex.get('title',e['title']),k,txt,(it[1] if it and k=='mcq' else ()))]
            s['tags']=sorted({t for q in s.get('questions',[]) for t in q.get('tags',[])})
        secs.append(s)
    def _tc(s):
        c={}
        for q in s.get('questions',[]):
            for t in q.get('tags',[]): c[t]=c.get(t,0)+1
        return c
    QI=[{'id':s['id'],'title':s['title'],'tags':s.get('tags',[]),'n':len(s.get('questions',[])),'tc':_tc(s)} for s in secs]
    L={'id':lid,'title':man['lesson'],'description':man.get('description',''),'readingContent':th,'order':i,
       'accessType':'free','thumbnail':'','readingAudioUrl':'','readingVideoUrl':'','readingImageUrl':'',
       'createdAt':(base+datetime.timedelta(minutes=i)).isoformat()+'Z','quizSections':secs,'quizIndex':QI}
    if not d.startswith('CD'):   # đề thi: một bài = một đề, nộp bài mới chấm; từ vựng B2+ ở đầu bài
        import re as _re; _m=_re.search(r'Thời gian:[\s*]*(\d+)\s*phút',th)
        L['exam']={'scale':de.get('scale',10),'minutes':de.get('minutes',int(_m.group(1)) if _m else 60)}
        L['readingContent']=th.rstrip()+'\n\n> 📝 Làm như thi thật: chọn đáp án cho tất cả các câu rồi bấm **Nộp bài** ở cuối màn hình. Sau khi nộp, trang báo điểm theo thang '+str(de.get('scale',10))+', đánh dấu câu sai và hiện giải thích từng câu.\n'
        vf=os.path.join(root,d,'gemini','vocab.json')
        if os.path.exists(vf):
            sid=f'{lid}_vocab'; LV=['A1','A2','B1','B2','C1','C2']
            cf=os.path.join(root,d,'gemini','vocab_cefr.json'); CF=json.load(open(cf,encoding='utf8')) if os.path.exists(cf) else {}
            def _lv(x):
                m=_re.search(r'[ABC][12]',str(x or '').upper()); return m.group(0) if m else None
            W=[]
            for w in json.load(open(vf,encoding='utf8')):
                a=_lv(w.get('cefr')); b=CF.get(w['en'].strip().lower())
                ls=[x for x in (a,b) if x]
                if not ls: continue
                lvl=min(ls,key=LV.index)          # lấy cấp thấp hơn của hai lần gán: chỉ giữ từ chắc chắn từ B1 trở lên
                if LV.index(lvl)<2: continue
                W.append((w,lvl))
            L['vocabSections']=[{'id':sid,'title':'Từ vựng, cụm từ B1+ trong đề','sortOrder':0}]
            L['words']=[{'id':f'{lid}w{k}','english':w['en'].strip(),'vietnamese':w['vi'].strip(),'ipa':w.get('ipa','').strip(),
                         'partsOfSpeech':w.get('pos','').strip(),'example':w.get('ex','').strip(),'viexample':w.get('exvi','').strip(),
                         'difficulty':lvl,'explanation':'','sectionId':sid}
                        for k,(w,lvl) in enumerate(W,1)]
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
