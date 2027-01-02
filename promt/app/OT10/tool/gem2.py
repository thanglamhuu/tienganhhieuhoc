"""Gemini hàng loạt cho bộ OT10T (chạy bằng gem_runner.js trên trang Gemini).
  python gem2.py jobs <out.json> <dir> [<dir>...]   -> gói job (mcq giải MÙ; fill/rewrite có đáp án để kiểm tra)
  python gem2.py apply <res.json> <dir> [<dir>...]  -> ghi gemini/<EX>_gemini.json, báo câu lệch đáp án (gemini/_mismatch.json)
  python gem2.py fix <out.json> <dir> [<dir>...]    -> job viết lại hint/explain cho câu lệch (đáp án cho sẵn), id <dir>#fix
Kết quả của job #fix ghi đè vào gemini khi apply."""
import json,sys,os,re,glob
L="ABCD"; MAXI=24; MAXC=11000
HEAD="""Bạn là giáo viên tiếng Anh giỏi, luyện thi vào lớp 10 (đại trà) ở Việt Nam. Bài: "{lesson}". Phần trong <u>…</u> là phần được gạch chân. Mỗi câu có mã dạng "E2.5"; trường "n" giữ nguyên chuỗi mã đó.
"""
MCQ="""TỰ GIẢI từng câu trắc nghiệm dưới đây (chưa cho đáp án), rồi với MỖI câu viết:
- "answer": chữ cái đáp án đúng A–D;
- "check": nếu câu có lỗi in, không có đáp án đúng, hoặc có hơn một đáp án hợp lý thì ghi ngắn lý do; nếu ổn để "";
- "hint": gợi ý làm bài 1 câu ngắn tiếng Việt, chỉ ra dấu hiệu / quy tắc / chỗ cần đọc, TUYỆT ĐỐI KHÔNG nêu đáp án, không nhắc lại nguyên văn phương án đúng;
- "explain": giải thích tiếng Việt ngắn gọn (2–3 câu) vì sao đáp án đúng và vì sao các phương án khác sai; có thể dùng **đậm** cho từ khóa;
- "vi": bản dịch tiếng Việt tự nhiên của câu đã điền đáp án đúng (câu ngữ âm/trọng âm: ghi nghĩa 4 từ; bài đọc hiểu: dịch câu hỏi kèm đáp án đúng; điền từ vào đoạn văn: dịch câu trong đoạn chứa chỗ trống đó; sắp xếp câu: dịch đoạn đã sắp xếp ngắn gọn).
Với bài đọc: "hint" chỉ ra đoạn / câu nào trong bài cần đọc; "explain" trích ngắn câu làm căn cứ.
Câu có ghi "(câu có ảnh, đáp án: X)" là câu biển báo bạn không xem được ảnh: lấy đúng đáp án X đã cho và viết hint/explain/vi theo nội dung các phương án.
Chỉ trả về MỘT khối mã JSON (mảng), mỗi phần tử: {"n":"E2.5","answer":"A","check":"","hint":"...","explain":"...","vi":"..."}. Không viết gì ngoài khối JSON.
"""
MCQFIX="""Mỗi câu trắc nghiệm dưới đây ĐÃ CÓ đáp án sau dấu →. Hãy chấp nhận đáp án đó (nếu vẫn thấy có vấn đề thì ghi ngắn vào "check"), và với MỖI câu viết "hint" (1 câu, không lộ đáp án), "explain" (2–3 câu tiếng Việt vì sao đáp án đã cho đúng, các phương án khác sai), "vi" (bản dịch như thường lệ).
Chỉ trả về MỘT khối mã JSON (mảng), mỗi phần tử: {"n":"E2.5","answer":"<đáp án đã cho>","check":"","hint":"...","explain":"...","vi":"..."}. Không viết gì ngoài khối JSON.
"""
FILL="""Mỗi câu dưới đây có chỗ trống ___ và đáp án đã cho sau dấu → (nhiều chỗ trống cách nhau bằng |; "a/b" là chấp nhận cả hai). Với MỖI câu:
1) "check": đáp án sai / lỗi in / có hơn một đáp án hợp lý thì ghi ngắn, ổn để "";
2) "hint": gợi ý 1 câu ngắn, chỉ ra dấu hiệu / quy tắc, TUYỆT ĐỐI KHÔNG nêu đáp án hay dạng đúng của từ;
3) "explain": MẢNG, mỗi chỗ trống ___ một chuỗi giải thích tiếng Việt ngắn (1–2 câu);
4) "alt": MẢNG, mỗi chỗ trống một mảng các đáp án KHÁC cũng đúng ngữ pháp và hợp nghĩa (chưa có trong đáp án đã cho), không có thì [];
5) "vi": bản dịch tiếng Việt của cả câu đã điền đáp án.
Chỉ trả về MỘT khối mã JSON (mảng), mỗi phần tử: {"n":"E2.5","check":"","hint":"...","explain":["..."],"alt":[[]],"vi":"..."}. Không viết gì ngoài khối JSON.
"""
REW="""Mỗi câu dưới đây cần viết lại bắt đầu bằng phần cho sẵn (sau ⇒), đáp án đã cho sau dấu →. Với MỖI câu:
1) "check": đáp án sai / có vấn đề thì ghi ngắn, ổn để "";
2) "hint": gợi ý 1 câu về cấu trúc cần dùng, KHÔNG viết ra câu đáp án;
3) "explain": giải thích tiếng Việt ngắn (1–2 câu) về cấu trúc;
4) "alt": mảng các câu viết lại KHÁC cũng đúng, cùng nghĩa, PHẢI bắt đầu bằng đúng phần cho sẵn (viết đủ câu), không có thì [];
5) "vi": bản dịch tiếng Việt của câu viết lại.
Chỉ trả về MỘT khối mã JSON (mảng), mỗi phần tử: {"n":"E2.5","check":"","hint":"...","explain":"...","alt":[],"vi":"..."}. Không viết gì ngoài khối JSON.
"""
IMG=re.compile(r'\[img:[^\]]+\]|!\[[^\]]*\]\([^)]+\)')
def load(cd): return json.load(open(f'{cd}/de.json',encoding='utf8'))
def item_line(ex,i,it,mode):
    k=ex['kind']; nid=f"{ex['id']}.{i}"
    if k=='mcq':
        q,o,a=it; has=bool(IMG.search(q)); q=IMG.sub('[ảnh]',q)
        s=f"{nid}. {q}  "+"  ".join(f"{L[j]}. {w}" for j,w in enumerate(o))
        if mode=='fix': s+=f"  → đáp án: {a}"
        elif has: s+=f"  (câu có ảnh, đáp án: {a})"
        return s
    if k=='fill': s,ans=it; return f"{nid}. {s}  → đáp án: "+" | ".join(ans)
    a,start,ans=it; return f"{nid}. {a}  ⇒ {start} …  → đáp án: "+" / ".join(ans)
def chunks(cd,only=None,mode='blind'):
    d=load(cd); base=os.path.basename(cd.rstrip('/\\')); out=[]; cur=None
    def flush():
        nonlocal cur
        if cur and cur['lines']: out.append(cur)
        cur=None
    for ex in d['exercises']:
        k=ex['kind']; items=[(i,it) for i,it in enumerate(ex['items'],1) if not only or f"{ex['id']}.{i}" in only]
        if not items: continue
        P=ex.get('passage'); block=[f"--- {ex['id']}: {ex['title']}"+((' (hộp từ: '+', '.join(ex['wordBank'])+')') if ex.get('wordBank') else '')]
        if P: block.append("Đoạn văn:\n"+IMG.sub('[ảnh]',P)+"\nCâu hỏi:")
        lines=[item_line(ex,i,it,mode) for i,it in items]
        size=sum(len(x) for x in block+lines)
        if cur and (cur['kind']!=k or cur['n']+len(lines)>MAXI or cur['c']+size>MAXC): flush()
        if not cur: cur={'kind':k,'lines':[],'n':0,'c':0}
        if size>MAXC and not P:   # bài quá dài: cắt nhỏ
            for j in range(0,len(lines),MAXI):
                if cur['lines']: flush(); cur={'kind':k,'lines':[],'n':0,'c':0}
                cur['lines']+=block+lines[j:j+MAXI]; cur['n']+=len(lines[j:j+MAXI]); cur['c']+=size
            continue
        cur['lines']+=block+lines; cur['n']+=len(lines); cur['c']+=size
    flush()
    jobs=[]
    for n,c in enumerate(out,1):
        body={'mcq':MCQFIX if mode=='fix' else MCQ,'fill':FILL,'rewrite':REW}[c['kind']]
        jid=f"{base}#{('fix'+os.environ.get('ROUND','')+'_') if mode=='fix' else ''}{n}"
        jobs.append({'id':jid,'prompt':HEAD.format(lesson=d['lesson'])+body+"\n"+"\n".join(c['lines'])})
    return jobs
def cmd_jobs(out,dirs,mode='blind'):
    J=[]
    for cd in dirs:
        only=None
        if mode=='fix':
            mp=f'{cd}/gemini/_mismatch.json'
            if not os.path.exists(mp): continue
            only=set(json.load(open(mp,encoding='utf8')).keys())
            ms=f'{cd}/gemini/_missing.json'
            if os.path.exists(ms): only|=set(json.load(open(ms,encoding='utf8')))
            rd=f'{cd}/gemini/_redo.json'
            if os.path.exists(rd): only|=set(json.load(open(rd,encoding='utf8')))
            if not only: continue
        J+=chunks(cd,only,mode)
    json.dump({'jobs':J,'reset':mode=='fix'},open(out,'w',encoding='utf8'),ensure_ascii=False)
    print(len(J),'jobs', sum(len(j['prompt']) for j in J),'chars; max',max([len(j['prompt']) for j in J] or [0]))
def cmd_apply(res,dirs):
    R=json.load(open(res,encoding='utf-8-sig'))
    for cd in dirs:
        base=os.path.basename(cd.rstrip('/\\')); d=load(cd); os.makedirs(f'{cd}/gemini',exist_ok=True)
        mine={k:v for k,v in R.items() if k.split('#')[0]==base and not k.endswith('#v') and not k.endswith('#c')}
        valid={f"{e['id']}.{i}" for e in d['exercises'] for i in range(1,len(e['items'])+1+len(d.get('gem_dropped',{}).get(e['id'],[])))}
        got={}
        for k in sorted(mine,key=lambda k:('fix' in k,k)):     # job fix ghi đè sau cùng
            try: arr=json.loads(mine[k])
            except Exception as e: print(base,k,'JSON lỗi',e); continue
            for x in arr:
                x['_job']=k; n=str(x.get('n'))
                if n not in valid and re.match(r'^E\d',n) and 'BT'+n[1:] in valid: n='BT'+n[1:]
                if n in valid and (n not in got or 'fix' in k): got[n]=x
        gd=d.get('gem_dropped',{})   # {ex: [số thứ tự gốc đã bỏ sau khi chạy Gemini]} -> dịch lại chỉ số kết quả
        if gd:
            g2={}
            for k,v in got.items():
                ex,i=k.rsplit('.',1); i=int(i); dl=gd.get(ex,[])
                if i in dl: continue
                g2[f"{ex}.{i-sum(1 for x in dl if x<i)}"]=v
            got=g2
        mm={}; miss=[]; doubt=[]
        notes=d.get('item_notes',{})
        for ex in d['exercises']:
            arr=[]
            for i,it in enumerate(ex['items'],1):
                nid=f"{ex['id']}.{i}"; x=got.get(nid)
                if not x: miss.append(nid); continue
                x=dict(x); x['n']=i
                ov=d.get('gem_override',{}).get(ex['id'],{}).get(str(i))
                if ov: x.update(ov)
                elif re.search(r'Theo đáp án đã cho|tuy nhiên|Tuy nhiên', str(x.get('explain',''))) and 'fix' in str(x.get('_job','')): doubt.append(nid)
                if ex['kind']=='mcq':
                    a=it[2]; ga=(x.get('answer') or '').strip()[:1].upper()
                    if ga!=a and str(i) not in notes.get(ex['id'],{}): mm[nid]={'key':a,'gemini':ga,'check':x.get('check',''),'q':it[0][:160],'opts':it[1]}
                    x['answer']=ga or a
                x.pop('_job',None); arr.append(x)
            if len(arr)==len(ex['items']):
                json.dump(arr,open(f"{cd}/gemini/{ex['id']}_gemini.json",'w',encoding='utf8'),ensure_ascii=False,indent=1)
        json.dump(mm,open(f'{cd}/gemini/_mismatch.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
        json.dump(miss,open(f'{cd}/gemini/_missing.json','w',encoding='utf8'),ensure_ascii=False)
        checks={k:v.get('check') for k,v in got.items() if v.get('check')}
        json.dump(checks,open(f'{cd}/gemini/_checks.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
        json.dump(doubt,open(f'{cd}/gemini/_doubt.json','w',encoding='utf8'),ensure_ascii=False)
        rdp=f'{cd}/gemini/_redo.json'
        if os.path.exists(rdp):
            fixed={str(x.get('n')) for k in mine if '#fix' in k for x in (json.loads(mine[k]) if mine[k] else [])}
            rd=[r for r in json.load(open(rdp,encoding='utf8')) if r not in fixed]
            json.dump(rd,open(rdp,'w',encoding='utf8'))
        print(f"{base}: nghi ngờ {doubt}" if doubt else '',end='')
        print(f"{base}: {len(got)} câu có kết quả, thiếu {len(miss)}{(' '+','.join(miss[:8])) if miss else ''}, lệch {len(mm)}, check {len(checks)}")
if __name__=='__main__':
    c=sys.argv[1]
    if c=='jobs': cmd_jobs(sys.argv[2],sys.argv[3:])
    elif c=='fix': cmd_jobs(sys.argv[2],sys.argv[3:],'fix')
    elif c=='apply': cmd_apply(sys.argv[2],sys.argv[3:])
