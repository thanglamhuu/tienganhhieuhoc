import json
L=[l.split('|') for l in open('data.txt',encoding='utf8').read().strip().split('\n')]
K="B C A B C C B D A C A A A B B C C C B B D B C B A A C B D D D D D D A C B B A D D B A C B D A D D B".split()
assert len(L)==50==len(K)
d={"lesson":"Chuyên đề 30: Viết lại câu với các từ cho sẵn (Sentence Building)","description":"Chọn câu hoàn chỉnh đúng ngữ pháp được tạo từ các từ gợi ý: chia thì, hòa hợp chủ – vị, giới từ, to V / V-ing, mệnh đề quan hệ, bị động, câu ước","pages":"147-152",
"exercises":[{"id":f"BT{p+1}","kind":"mcq","title":f"BT {p+1}. Chọn câu được viết đúng từ các từ cho sẵn (câu {25*p+1}–{25*p+25})","instruction":"Chọn câu **đúng ngữ pháp và đủ ý** được viết từ các từ gợi ý.","items":[["Từ gợi ý: "+x[0],x[1:5],K[i]] for i,x in enumerate(L) if i//25==p]} for p in (0,1)],
"notes":["Câu 6: sách in đáp án C 'so it was really hard…' (lệch thì với walks) → sửa C thành 'so it's really hard to keep up with him', A thành '…, but it's…' để chỉ còn một đáp án","Câu 8: gợi ý 'Last weekend' nhưng phương án in 'Last week' → thống nhất 'Last weekend'","Câu 25 A sách in 'the Cham towers … is' → are (chủ ngữ số nhiều)","Câu 37: phương án sách thiếu 'football' → thêm; C 'were playing' (cũng chấp nhận được) → 'are playing'","Câu 38 A sách in 'when we were in school' (cũng đúng) → 'when we are at school'","Câu 41 D 'has read … since' → 'has been reading … since' cho tự nhiên","Câu 34 C sách in 'The English couple who lives next to us is fluent in Vietnamese' (cũng chấp nhận được vì couple có thể coi là số ít) → '… are fluent with Vietnamese' để chỉ còn một đáp án","Sửa lỗi in: kind-hearte → kind-hearted, slepping → sleeping, cimnema → cinema, nove → love"],
"item_notes":{"BT1":{"17":"⚠️ Đáp án sách in B (*talented with arts*). Tính từ *talented* đi với giới từ **at** (hoặc *in*): *talented at arts* → C."}},
"alt_ok":{}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print('ok')
