"""Gộp kết quả rà bộ đề 2026–2027 (scratchpad/na/de34/*.json) thành DE34/CDxx/de.json + gemini/*.json.
Mỗi chuyên đề: mỗi tỉnh một bài tập "Câu trong đề thi vào 10 tỉnh X 2026–2027" (tách theo dạng nếu tỉnh có nhiều dạng).
Câu hỏi được ghi số câu gốc ở đầu: "(Câu 12) …".
python -X utf8 tool/merge_de34.py <thư mục de34>"""
import json, sys, os, re, glob
src = sys.argv[1]
items = []
for f in sorted(glob.glob(os.path.join(src, '*.json'))):
    items += json.load(open(f, encoding='utf8'))
ORDER = ["Hà Nội","Lai Châu","Sơn La","Lào Cai","Thái Nguyên","Quảng Ninh","Bắc Ninh","Phú Thọ","Hải Phòng","Hưng Yên","Ninh Bình",
         "Thanh Hóa","Nghệ An","Hà Tĩnh","Quảng Trị","Huế","Đà Nẵng","Quảng Ngãi","Gia Lai","Khánh Hòa","Đắk Lắk",
         "Đồng Nai","TP. Hồ Chí Minh","Đồng Tháp","An Giang","Cần Thơ"]
def prov(s):
    for p in sorted(ORDER, key=len, reverse=True):
        if s.startswith(p) or p in s.split(',')[0]: return p
    raise ValueError(s)
def qnum(s):
    m = re.search(r'câu\s*(\d+)', s, re.I); return m.group(1) if m else '?'
LESSON = {}
for l in open('tool/lesson_ids.txt', encoding='utf8'):
    p = l.split()
    if len(p) >= 2 and p[0].startswith('CD'): LESSON[p[0]] = p[1]
KIND_T = {"mcq": "", "fill": " – điền từ", "rewrite": " – viết lại câu"}
report = {}
for cd in sorted({x['cd'] for x in items}):
    xs = [x for x in items if x['cd'] == cd]
    xs.sort(key=lambda x: (ORDER.index(prov(x['src'])), int(qnum(x['src'])) if qnum(x['src']).isdigit() else 999))
    out = f'DE34/{cd}'; os.makedirs(out + '/gemini', exist_ok=True)
    exs = []; gem = {}; notes = {}; k = 0
    for p in ORDER:
        for kind in ("mcq", "fill", "rewrite"):
            g = [x for x in xs if prov(x['src']) == p and x['kind'] == kind]
            if not g: continue
            k += 1; eid = f"T{k:02d}"
            kinds = {x['kind'] for x in xs if prov(x['src']) == p}
            title = f"Câu trong đề thi vào 10 tỉnh {p} 2026–2027" + (KIND_T[kind] if len(kinds) > 1 else "")
            if kind == "mcq":
                its = [[f"(Câu {qnum(x['src'])}) " + x['q'], x['opts'], x['answer']] for x in g]
                ins = "Câu lấy từ đề thi tuyển sinh vào 10 năm 2026–2027. Chọn đáp án đúng."
            elif kind == "fill":
                its = [[f"(Câu {qnum(x['src'])}) " + re.sub(r'_{3,}|…{2,}|\.{4,}', '___', x['q']), x['answers']] for x in g]
                ins = "Câu lấy từ đề thi tuyển sinh vào 10 năm 2026–2027 (tự luận). Điền dạng đúng vào chỗ trống."
            else:
                its = [[f"(Câu {qnum(x['src'])}) " + x['q'], x['start'], [x['answer']]] for x in g]
                ins = "Câu lấy từ đề thi tuyển sinh vào 10 năm 2026–2027 (tự luận). Viết lại câu sao cho nghĩa không đổi, bắt đầu bằng phần cho sẵn."
            exs.append({"id": eid, "kind": kind, "title": title, "instruction": ins, "items": its})
            gem[eid] = [{"n": i, "answer": x.get('answer', ''), "check": "", "hint": x['hint'], "explain": x['explain'],
                         "vi": x['vi'], "alt": x.get('alt', [])} for i, x in enumerate(g, 1)]
            nt = {str(i): "📌 " + x['src'] + (" — ⚠️ " + (x.get('note') or x.get('check')) if (x.get('note') or x.get('check')) else "") for i, x in enumerate(g, 1)}
            notes[eid] = nt
    d = {"lesson": cd, "description": "Câu trong đề thi vào 10 các tỉnh 2026–2027", "exercises": exs, "notes": [],
         "item_notes": notes, "hint_fix": {}, "alt_ok": {e['id']: {"*": "all"} for e in exs if e['kind'] != 'mcq'},
         "lesson_id": LESSON.get(cd, '')}
    json.dump(d, open(out + '/de.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    for eid, g in gem.items():
        json.dump(g, open(f'{out}/gemini/{eid}_gemini.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    report[cd] = [(e['title'], len(e['items'])) for e in exs]
for cd, r in report.items():
    print(cd, sum(n for _, n in r), 'câu,', len(r), 'bài')
