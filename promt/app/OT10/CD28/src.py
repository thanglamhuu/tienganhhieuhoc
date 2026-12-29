import json,re
T=open('data.txt',encoding='utf8').read().strip().split('# ')[1:]
exs=[]
for blk in T:
    head,rest=blk.split('\n',1); bid,key=head.split('|'); K=[k[-1] for k in key.split()]
    P,Q=rest.split('\n--\n'); qs=[l.split('|') for l in Q.strip().split('\n')]
    cloze=qs[0][0].startswith('(1)'); n=int(bid[2:])
    items=[[('Chọn từ / cụm từ đúng cho chỗ trống '+q[0]) if cloze else q[0],q[1:5],K[i]] for i,q in enumerate(qs)]
    exs.append({"id":bid,"kind":"mcq","title":f"BT {n}. "+("Chọn từ / cụm từ đúng điền vào chỗ trống" if cloze else "Đọc đoạn văn và chọn đáp án đúng"),
        "instruction":"Đọc đoạn văn rồi chọn đáp án đúng.","passage":P.strip().replace('\n','\n\n'),"items":items})
d={"lesson":"Chuyên đề 28: Kĩ năng đọc hiểu (Reading Comprehension)","description":"25 bài đọc: đọc hiểu chọn đáp án (BT 1–13) và đọc điền từ (BT 14–25)","pages":"130-141",
"exercises":exs,
"notes":["Đoạn văn được chép lại bằng OCR và soát tay; sửa lỗi in nhỏ (tothe, desertin, producedthis, Dr People → Dr Pepper, Geodies → Geordies, a ant → a carnation, dead → die, irritated → irrigated, becomes → occurs)","BT2 câu 3 phương án in thiếu số → 1.6 million / 1.6 billion; BT8 câu 1 B 'the River Tyne' → in Scotland, câu 5 C 'the Geodies' → Newcastlers (để chỉ còn một đáp án); BT12 câu 4 bỏ 'All are correct'; BT16 câu 1 A 'forms' → shapes","BT19 'to be the others' → to be with the others; BT20 thêm 'is' (It is divided)"],
"item_notes":{"BT3":{"3":"⚠️ Đáp án sách in B. Đoạn văn: *Plants don't let the wind blow the soil away* → D."},
"BT5":{"3":"⚠️ Đáp án sách in A (modern trains). *Modern trains have comfortable seats and dining cars. **They** make even the longest journey enjoyable.* – thứ làm chuyến đi dễ chịu là **ghế êm và toa ăn**, cũng là cụm danh từ số nhiều đứng ngay trước *They* → D."},
"BT13":{"4":"⚠️ Đáp án sách in D. *Generate electricity* là cách dùng **gần đây** (*In more recent time*); xưa kia gió dùng để *pump water* → A.","5":"⚠️ Đáp án sách in B. *Today water power is mostly used to generate electricity* → D."},
"BT15":{"1":"⚠️ Đáp án sách in B (because). Sau chỗ trống là **cụm danh từ** (*the opportunities of jobs…*) → **because of** (A)."},
"BT17":{"2":"⚠️ Đáp án sách in B (transport). *an effective means of **communication*** – e-mail là phương tiện liên lạc → A."},
"BT24":{"2":"⚠️ Đáp án sách in D (where). Sau chỗ trống thiếu **chủ ngữ** (*___ are not irrigated*) → đại từ quan hệ **which** (C)."}},
"hint_fix":{"BT21":{"5":"Câu sau dấu phẩy nêu ví dụ là một cây cầu bắc qua vùng nước của Sydney – chọn danh từ chỉ nơi tàu thuyền neo đậu."}},
"alt_ok":{}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(len(exs),sum(len(e['items']) for e in exs))
