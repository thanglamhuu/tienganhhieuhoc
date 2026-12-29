import json
L=[l.split('|') for l in open('data.txt',encoding='utf8').read().strip().split('\n')]
K="D C B B A D D A B C C D A D D A B C C A A B D A B B A A D B B A D B B C B D C B A A D B D A A B C B".split()
assert len(L)==50==len(K)
d={"lesson":"Chuyên đề 29: Câu đồng nghĩa (Sentence Transformation)","description":"Chọn câu có nghĩa gần nhất với câu cho sẵn: bị động, câu gián tiếp, so sánh, câu điều kiện, câu ước, mệnh đề quan hệ, so/such/too/enough, used to","pages":"142-146",
"exercises":[{"id":f"BT{p+1}","kind":"mcq","title":f"BT {p+1}. Chọn câu có nghĩa gần nhất với câu đã cho (câu {25*p+1}–{25*p+25})","instruction":"Chọn câu có nghĩa **gần nhất** với câu đã cho.","items":[["Câu gốc: "+x[0],x[1:5],K[i]] for i,x in enumerate(L) if i//25==p]} for p in (0,1)],
"notes":["Câu 11 phương án C sách in 'I wish this tea wouldn't be too hot' → 'I wish this tea weren't so hot' (đúng cấu trúc ước ở hiện tại)","Câu 38 (BT 2 câu 13) phương án C sách in 'He did his homework in two hours' (cũng đúng nghĩa) → 'two hours later' để chỉ còn một đáp án","Sửa lỗi in: len → left, ber → her, ifhe → if he, apologize → apologized (câu 6B), There are some water → There is some water (42C)"],
"item_notes":{"BT1":{"23":"⚠️ Đáp án sách in A (câu điều kiện loại 2). Câu gốc nói về **tương lai có thể xảy ra** (*it will be*) → câu điều kiện **loại 1**: D."}},
"alt_ok":{}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print('ok')
