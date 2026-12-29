import json,sys
d=json.load(open('de.json',encoding='utf8'))
ex={e['id']:e for e in d['exercises']}[sys.argv[1]]
ov=d.get('overrides',{}).get(ex['id'],{})
L="ABCD"
kindtxt={"pron":"phần trong ngoặc vuông [ ] là phần được gạch chân, chọn từ có phần gạch chân phát âm khác",
 "stress":"chọn từ có vị trí trọng âm chính khác các từ còn lại"}[ex['kind']]
lines=[]
for i,(it,a) in enumerate(zip(ex['items'],ex['answers'].split()),1):
    a=ov.get(str(i),a)
    lines.append(f"{i}. "+"  ".join(f"{L[j]}. {w}" for j,w in enumerate(it))+f"  → đáp án: {a}")
p=f"""Bạn là giáo viên tiếng Anh luyện thi vào lớp 10 ở Việt Nam. Bài tập "{ex['title']}" ({kindtxt}). Đáp án đã có sẵn sau dấu →.
Với MỖI câu, hãy:
1) kiểm tra đáp án; nếu thấy sai hoặc câu có hơn một đáp án hợp lý thì ghi vào "check";
2) viết "hint": gợi ý làm bài ngắn (1 câu), chỉ nhắc quy tắc cần nhớ, KHÔNG nêu từ nào là đáp án và KHÔNG nêu âm của đáp án;
3) viết "explain": giải thích tiếng Việt ngắn gọn, có phiên âm IPA Anh-Anh của cả 4 từ và chỉ rõ vì sao đáp án khác;
4) viết "vi": nghĩa tiếng Việt ngắn của 4 từ theo dạng "A. từ: nghĩa; B. ...".
Chỉ trả về MỘT khối mã JSON (mảng), mỗi phần tử: {{"n":số câu,"answer":"A-D","check":"" ,"hint":"...","explain":"...","vi":"..."}}. Không viết gì ngoài khối JSON.

""" + "\n".join(lines)
open(f"gemini/{ex['id']}_prompt.txt","w",encoding="utf8").write(p)
print(len(p))
