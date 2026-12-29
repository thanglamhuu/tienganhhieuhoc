"""Prompt giải độc lập (không kèm đáp án) cho Gemini, và so kết quả.
python tool/blind.py NAxx mk            -> NAxx/gemini/blind_<k>_prompt.txt (gộp bài tập, ~9000 kí tự/prompt)
python tool/blind.py NAxx cmp           -> so NAxx/gemini/blind_<k>_result.json với de.json"""
import json, sys, glob, os
cd, mode = sys.argv[1], sys.argv[2]
d = json.load(open(f'{cd}/de.json', encoding='utf8'))
L = "ABCD"
HEAD = """Bạn là giáo viên tiếng Anh luyện thi vào lớp 10 ở Việt Nam. Hãy TỰ GIẢI các câu trắc nghiệm dưới đây (không có đáp án kèm theo).
Mỗi câu được đánh số dạng "BTx.n". Với mỗi câu trả về: {"n":"BTx.n","answer":"A-D","also":"chữ cái các phương án KHÁC cũng chấp nhận được (nếu có, không thì \\"\\")","why":"lí do 1 câu tiếng Việt"}.
Nếu câu có lỗi in / tiếng Anh không tự nhiên / không có đáp án đúng thì ghi vào "why" bắt đầu bằng "LỖI:".
Chỉ trả về MỘT khối mã JSON (mảng). Không viết gì ngoài khối JSON.
"""
def block(e):
    out = [f"--- {e['id']}: {e['title']}"]
    if e.get('passage'): out.append("Đoạn văn:\n" + e['passage'] + "\nCâu hỏi:")
    for i, it in enumerate(e['items'], 1):
        q, opts = it[0], it[1]
        out.append(f"{e['id']}.{i}. {q}  " + "  ".join(f"{L[j]}. {w}" for j, w in enumerate(opts)))
    return "\n".join(out)
mcq = [e for e in d['exercises'] if e['kind'] == 'mcq']
if mode == 'mk':
    for f in glob.glob(f'{cd}/gemini/blind_*_prompt.txt'): os.remove(f)
    parts, cur = [], []
    for e in mcq:
        b = block(e)
        if cur and sum(len(x) for x in cur) + len(b) > 9000: parts.append(cur); cur = []
        cur.append(b)
    if cur: parts.append(cur)
    for k, p in enumerate(parts, 1):
        open(f'{cd}/gemini/blind_{k}_prompt.txt', 'w', encoding='utf8').write(HEAD + "\n" + "\n".join(p) + "\n")
        print(k, sum(len(x) for x in p), [x.split(':')[0][4:] for x in p])
else:
    key = {f"{e['id']}.{i}": it[2] for e in mcq for i, it in enumerate(e['items'], 1)}
    got = {}
    for f in sorted(glob.glob(f'{cd}/gemini/blind_*_result.json')):
        for x in json.load(open(f, encoding='utf8')): got[str(x['n'])] = x
    miss = [k for k in key if k not in got]
    bad = [(k, key[k], got[k]['answer'], got[k].get('also', ''), got[k].get('why', '')) for k in key if k in got and
           (got[k]['answer'] != key[k] or (got[k].get('also') or '').strip() or 'LỖI' in got[k].get('why', ''))]
    print(cd, 'câu', len(key), 'đã giải', len(got), 'thiếu', miss)
    for b in bad: print('  ', b)
