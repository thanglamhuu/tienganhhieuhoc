"""Từ vựng B1+ trong từng đề (Gemini).
  python vocab.py cjobs <out.json> <dir>...  -> job id <DIR>#c: Gemini rà lại cấp CEFR (Oxford 3000/5000, EVP) cho vocab.json
  python vocab.py capply <res.json> <dir>... -> <dir>/gemini/vocab_cefr.json
  python vocab.py jobs <out.json> <dir>...   -> job id <DIR>#v
  python vocab.py apply <res.json> <dir>...  -> <dir>/gemini/vocab.json (bỏ qua nếu kết quả lỗi)"""
import json,sys,os,re
sys.path.insert(0,os.path.dirname(__file__)); import gem2
P="""Bạn là giáo viên tiếng Anh luyện thi vào lớp 10 ở Việt Nam. Dưới đây là toàn văn đề "{lesson}" (đoạn văn và câu hỏi). Phần trong <u>…</u> là phần gạch chân.
Hãy lọc ra các TỪ và CỤM TỪ (collocation, phrasal verb, thành ngữ, cấu trúc cố định) xuất hiện trong đề có độ khó từ B1 trở lên theo CEFR (tra theo Oxford 3000/5000 và English Vocabulary Profile), tuyệt đối không lấy từ A1–A2, không lấy tên riêng. Khoảng 15–30 mục, ưu tiên mục giúp làm đúng câu hỏi.
Với MỖI mục:
- "en": từ / cụm từ ở dạng nguyên thể (cụm từ giữ đúng dạng cụm, ví dụ "take part in", "be keen on");
- "ipa": phiên âm IPA kiểu Anh-Anh, có dấu trọng âm, trong /…/ (cụm từ thì phiên âm cả cụm);
- "pos": từ loại viết tắt (n, v, adj, adv, phr v, phr, idiom…);
- "cefr": B1/B2/C1/C2;
- "vi": nghĩa tiếng Việt ngắn gọn đúng với nghĩa dùng trong đề;
- "ex": MỘT câu ví dụ lấy NGUYÊN VĂN từ đề có chứa mục đó (nếu câu có chỗ trống thì điền đáp án đúng vào; bỏ tag <u>);
- "exvi": bản dịch tiếng Việt câu ví dụ.
Chỉ trả về MỘT khối mã JSON (mảng), mỗi phần tử: {{"en":"","ipa":"","pos":"","cefr":"","vi":"","ex":"","exvi":""}}. Không viết gì ngoài khối JSON.

"""
def text(cd):
    d=gem2.load(cd); out=[]
    for ex in d['exercises']:
        out.append(f"--- {ex['title']}"+((' (hộp từ: '+', '.join(ex['wordBank'])+')') if ex.get('wordBank') else ''))
        if ex.get('passage'): out.append(gem2.IMG.sub('[ảnh]',ex['passage']))
        for i,it in enumerate(ex['items'],1):
            k=ex['kind']
            if k=='mcq':
                q,o,a=it; out.append(f"{gem2.IMG.sub('[ảnh]',q)}  "+"  ".join(f"{gem2.L[j]}. {w}" for j,w in enumerate(o))+f"  (đáp án {a})")
            elif k=='fill': out.append(f"{it[0]}  (đáp án: {' | '.join(it[1])})")
            else: out.append(f"{it[0]} ⇒ {it[2][0]}")
    return d['lesson'],"\n".join(out)
def parse(s):
    m=re.search(r'\[[\s\S]*\]',s or '')
    if not m: return None
    try: a=json.loads(m.group(0))
    except Exception: return None
    a=[x for x in a if isinstance(x,dict) and x.get('en') and x.get('vi')]
    return a or None
C="""Bạn là chuyên gia từ vựng tiếng Anh. Hãy xác định cấp độ CEFR (A1, A2, B1, B2, C1, C2) của từng từ / cụm từ dưới đây, theo nghĩa được dùng trong câu ví dụ.
Căn cứ: từ đơn tra theo Oxford 3000 / Oxford 5000 (Oxford Learner's Dictionaries); từ hoặc nghĩa không có trong danh sách Oxford thì theo English Vocabulary Profile (Cambridge); cụm từ (collocation, phrasal verb, thành ngữ) lấy theo English Vocabulary Profile, nếu không có thì lấy cấp của từ khó nhất trong cụm, cụm ghép nghĩa đen từ các từ dễ (ví dụ "natural resources" ghép từ hai từ đã biết) thì lấy cấp của từ khó nhất. Đừng nâng cấp độ chỉ vì từ nằm trong đề thi.
Chỉ trả về MỘT khối mã JSON (mảng), giữ đúng thứ tự và đúng chuỗi "en": [{{"en":"","cefr":"","src":"Oxford|EVP|ước lượng"}}]. Không viết gì ngoài khối JSON.

"""
LV=['A1','A2','B1','B2','C1','C2']
def lv(x):
    m=re.search(r'[ABC][12]',str(x or '').upper()); return m.group(0) if m else None
if __name__=='__main__':
    cmd,f,*dirs=sys.argv[1:]
    if cmd=='cjobs':
        J=[]
        for d in dirs:
            vf=f'{d}/gemini/vocab.json'
            if not os.path.exists(vf) or os.path.exists(f'{d}/gemini/vocab_cefr.json'): continue
            W=json.load(open(vf,encoding='utf8'))
            J.append({'id':os.path.basename(d.rstrip('/\\'))+'#c','prompt':C+"\n".join(f'- {w["en"]} ({w.get("pos","")}): {w.get("ex","")}' for w in W)})
        json.dump({'jobs':J},open(f,'w',encoding='utf8'),ensure_ascii=False)
        print(len(J),'cefr jobs')
    elif cmd=='capply':
        R=json.load(open(f,encoding='utf-8-sig')); bad=[]
        for d in dirs:
            b=os.path.basename(d.rstrip('/\\')); r=R.get(b+'#c')
            if r is None: continue
            m=re.search(r'\[[\s\S]*\]',r)
            try: a=json.loads(m.group(0)); a={x['en'].strip().lower():lv(x.get('cefr')) for x in a if isinstance(x,dict) and x.get('en')}
            except Exception: bad.append(b); continue
            json.dump(a,open(f'{d}/gemini/vocab_cefr.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
        print('cefr lỗi:',bad)
    elif cmd=='jobs':
        J=[]
        for d in dirs:
            les,t=text(d); J.append({'id':os.path.basename(d.rstrip('/\\'))+'#v','prompt':P.format(lesson=les)+t})
        json.dump({'jobs':J},open(f,'w',encoding='utf8'),ensure_ascii=False)
        print(len(J),'jobs; max chars',max(len(j['prompt']) for j in J))
    else:
        R=json.load(open(f,encoding='utf-8-sig')); bad=[]
        for d in dirs:
            b=os.path.basename(d.rstrip('/\\')); r=R.get(b+'#v')
            if r is None: continue
            a=parse(r)
            if not a: bad.append(b); continue
            os.makedirs(f'{d}/gemini',exist_ok=True)
            json.dump(a,open(f'{d}/gemini/vocab.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
        print('vocab lỗi:',bad)
