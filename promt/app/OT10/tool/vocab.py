"""Từ vựng B2+ trong từng đề (Gemini).
  python vocab.py jobs <out.json> <dir>...   -> job id <DIR>#v
  python vocab.py apply <res.json> <dir>...  -> <dir>/gemini/vocab.json (bỏ qua nếu kết quả lỗi)"""
import json,sys,os,re
sys.path.insert(0,os.path.dirname(__file__)); import gem2
P="""Bạn là giáo viên tiếng Anh luyện thi vào lớp 10 ở Việt Nam. Dưới đây là toàn văn đề "{lesson}" (đoạn văn và câu hỏi). Phần trong <u>…</u> là phần gạch chân.
Hãy lọc ra các TỪ và CỤM TỪ (collocation, phrasal verb, thành ngữ, cấu trúc cố định) xuất hiện trong đề có độ khó từ B2 trở lên theo CEFR (có thể lấy thêm từ B1 khó nếu là từ khóa để hiểu bài đọc), không lấy từ A1–A2 quen thuộc, không lấy tên riêng. Khoảng 15–30 mục, ưu tiên mục giúp làm đúng câu hỏi.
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
if __name__=='__main__':
    cmd,f,*dirs=sys.argv[1:]
    if cmd=='jobs':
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
