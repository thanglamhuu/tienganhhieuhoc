"""python mkprompt.py CDxx EXID  -> CDxx/gemini/EXID_prompt.txt
Kinds: mcq (items: [q, [A,B,C,D], ans]) ; fill (items: [sentence with ___ , [ans per gap]])"""
import json,sys,os
cd,eid=sys.argv[1],sys.argv[2]
d=json.load(open(f'{cd}/de.json',encoding='utf8'))
ids=eid.split('+'); exs=[{e['id']:e for e in d['exercises']}[i] for i in ids]; ex=exs[0]
multi=len(ids)>1
L="ABCD"; lines=[]
head=f"""Bạn là giáo viên tiếng Anh luyện thi vào lớp 10 ở Việt Nam. Chuyên đề "{d['lesson']}", bài tập {"; ".join('"'+e['title']+'"'+((' (hộp từ: '+', '.join(e['wordBank'])+')') if e.get('wordBank') else '') for e in exs)}.{' Mỗi câu được đánh số dạng "BTx.n"; trường "n" giữ nguyên chuỗi đó.' if multi else ''} Đáp án đã có sẵn sau dấu →.
Với MỖI câu, hãy:
1) kiểm tra đáp án; nếu thấy sai, có lỗi in, hoặc có hơn một đáp án hợp lý thì ghi ngắn vào "check" (nếu ổn để "");
2) viết "hint": gợi ý làm bài 1 câu ngắn, chỉ ra dấu hiệu / quy tắc cần để ý, TUYỆT ĐỐI KHÔNG nêu đáp án hay dạng đúng của từ;
"""
if ex['kind']=='mcq':
    head+="""3) viết "explain": giải thích tiếng Việt ngắn gọn (2-3 câu) vì sao đáp án đúng và vì sao các lựa chọn khác sai;
4) viết "vi": bản dịch tiếng Việt tự nhiên của cả câu (đã điền đáp án đúng).
Chỉ trả về MỘT khối mã JSON (mảng), mỗi phần tử: {"n":số câu,"answer":"A-D","check":"","hint":"...","explain":"...","vi":"..."}. Không viết gì ngoài khối JSON.
"""
    if any(e.get('passage') for e in exs):
        head+="""Với bài ĐỌC HIỂU: "hint" chỉ ra nên tìm thông tin ở đoạn / câu nào trong bài (không nêu đáp án); "explain" trích ngắn câu trong bài làm căn cứ; "vi" là bản dịch câu hỏi kèm đáp án đúng.
Với bài ĐIỀN TỪ (chỗ trống (1)…(5)): "vi" là bản dịch CÂU trong đoạn văn chứa chỗ trống đó (đã điền đáp án đúng).
"""
    if ex.get('prompt_note'): head+=ex['prompt_note']+"\n"
    for e in exs:
        if multi: lines.append(f"--- {e['title']}")
        if e.get('passage'): lines.append("Đoạn văn:\n"+e['passage']+"\nCâu hỏi:")
        for i,(q,opts,a) in enumerate(e['items'],1):
            lines.append(f"{(e['id']+'.'+str(i)) if multi else i}. {q}  "+"  ".join(f"{L[j]}. {w}" for j,w in enumerate(opts))+f"  → đáp án: {a}")
elif ex['kind']=='fill':
    head+="""3) viết "explain": mảng, mỗi chỗ trống ___ một chuỗi giải thích tiếng Việt ngắn (1-2 câu: dấu hiệu nào, dùng cấu trúc gì);
4) viết "alt": mảng, mỗi chỗ trống một mảng các đáp án KHÁC cũng đúng ngữ pháp và hợp nghĩa (chưa có trong đáp án đã cho), không có thì [];
5) viết "vi": bản dịch tiếng Việt tự nhiên của cả câu (đã điền đáp án).
Chỉ trả về MỘT khối mã JSON (mảng), mỗi phần tử: {"n":số câu,"check":"","hint":"...","explain":["...",...],"alt":[[...],...],"vi":"..."}. Không viết gì ngoài khối JSON.
"""
    for e in exs:
        if multi: lines.append(f"--- {e['title']}"+((' (hộp từ: '+', '.join(e['wordBank'])+')') if e.get('wordBank') else ''))
        for i,(s,ans) in enumerate(e['items'],1):
            lines.append(f"{(e['id']+'.'+str(i)) if multi else i}. {s}  → đáp án: "+" | ".join(ans))
elif ex['kind']=='rewrite':
    head+="""3) viết "explain": giải thích tiếng Việt ngắn (1-2 câu) về cấu trúc dùng để viết lại;
4) viết "alt": mảng các câu viết lại KHÁC cũng đúng, cùng nghĩa và PHẢI bắt đầu bằng đúng phần đầu đã cho (viết đầy đủ cả câu), không có thì [];
5) viết "vi": bản dịch tiếng Việt của câu viết lại.
Chỉ trả về MỘT khối mã JSON (mảng), mỗi phần tử: {"n":số câu,"check":"","hint":"...","explain":"...","alt":["..."],"vi":"..."}. Không viết gì ngoài khối JSON.
"""
    if any(e.get('passage') for e in exs):
        head+="""Với bài ĐỌC HIỂU: "hint" chỉ ra nên tìm thông tin ở đoạn / câu nào trong bài (không nêu đáp án); "explain" trích ngắn câu trong bài làm căn cứ; "vi" là bản dịch câu hỏi kèm đáp án đúng.
Với bài ĐIỀN TỪ (chỗ trống (1)…(5)): "vi" là bản dịch CÂU trong đoạn văn chứa chỗ trống đó (đã điền đáp án đúng).
"""
    for e in exs:
        if multi: lines.append(f"--- {e['title']}")
        for i,(a,start,ans) in enumerate(e['items'],1):
            lines.append(f"{(e['id']+'.'+str(i)) if multi else i}. {a}  ⇒ {start} …  → đáp án: "+" / ".join(ans))
p=head+"\n"+"\n".join(lines)
os.makedirs(f'{cd}/gemini',exist_ok=True)
open(f"{cd}/gemini/{eid}_prompt.txt","w",encoding="utf8").write(p)
print(eid,len(p))
