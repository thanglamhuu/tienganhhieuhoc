"""NA05 – Đại từ và tính từ sở hữu (dạng câu 12 đề Nghệ An 2026–2027 và câu 33 đề tham khảo 2025–2026).
BT1: chọn đáp án (đại từ nhân xưng, sở hữu, phản thân, quy chiếu). BT2: tìm lỗi sai về đại từ."""
import json, re

R26 = "📌 Đề vào 10 Nghệ An 2026–2027, câu 12 (rút gọn đoạn 2)"
# (câu hỏi, [A, B, C, D], đáp án, ghi chú nguồn hoặc None)
B1 = [
 ("This is Ms. White, my English teacher. I love _______ very much.", ["him", "her", "he", "she"], "B", "📌 Đề vào 10 Thanh Hóa 2026–2027, câu 17"),
 ("This bike belongs to my brother. The old one over there is _______.", ["mine", "I", "my", "me"], "A", "📌 Đề vào 10 Hà Tĩnh 2026–2027, câu 10"),
 ("Today, many parents are happy for _______ teenage children to have a phone.", ["they", "them", "their", "theirs"], "C", "📌 Đề vào 10 Đồng Nai 2026–2027, câu 21 (tách từ bài điền đoạn văn)"),
 ("Trainers will support the participants in choosing suitable activities and setting _______ learning goals.", ["theirs", "their", "them", "they"], "B", "📌 Đề vào 10 Hưng Yên 2026–2027, câu 36 (tách từ thông báo)"),
 ("Read the text and answer the question.\n\"In some places, there are stronger storms and longer droughts. Many animals are also losing their natural habitats.\"\nThe word \"their\" refers to _______.", ["storms", "places", "animals", "droughts"], "C", "📌 Đề vào 10 Quảng Trị 2026–2027, câu 11 (trích đoạn; thêm phương án D)"),
 ("Read the text and answer the question.\n\"Students who spend many hours online may have less time for homework, physical exercise, and face-to-face communication with their family members and friends. Using digital devices late at night can also make it harder for them to sleep well. As a result, they may feel tired and find it difficult to concentrate at school the next day.\"\nThe word \"they\" refers to _______.", ["digital devices", "many hours", "students", "problems"], "C", R26),
 ("Read the text and answer the question.\n\"My grandmother has a small garden behind her house. She grows vegetables and flowers in it, and she waters them every morning.\"\nThe word \"them\" refers to _______.", ["vegetables and flowers", "her house", "the mornings", "the garden"], "A", "📝 Soạn mới theo dạng câu 12 đề Nghệ An 2026–2027"),
 ("Read the text and answer the question.\n\"Last year our school built a new library. It is open from 7 a.m. to 9 p.m. and lends students up to five books at a time.\"\nThe word \"It\" refers to _______.", ["our school", "the new library", "last year", "a book"], "B", "📝 Soạn mới theo dạng câu 12 đề Nghệ An 2026–2027"),
 ("Between you and _______, I don't think the plan will work.", ["I", "my", "me", "mine"], "C", None),
 ("My sister and _______ went to the cinema last night.", ["me", "I", "my", "mine"], "B", None),
 ("Mr Nam is our neighbour. We often visit _______ at weekends.", ["he", "his", "himself", "him"], "D", None),
 ("Is this pen _______ or Lan's?", ["yours", "your", "you", "yourself"], "A", None),
 ("The school celebrated _______ 50th anniversary last month.", ["it's", "its", "it", "itself"], "B", None),
 ("Their house is much bigger than _______.", ["our", "us", "ours", "we"], "C", None),
 ("A friend of _______ is coming to stay with us next week.", ["me", "my", "I", "mine"], "D", None),
 ("Lan likes travelling on _______ own because she can go wherever she wants.", ["her", "hers", "she", "herself"], "A", None),
 ("Did you enjoy _______ at the party last night, children?", ["yourself", "themselves", "yourselves", "ourselves"], "C", None),
 ("Be careful with that knife! You'll cut _______.", ["you", "yourself", "your", "yours"], "B", None),
 ("Nobody helped Tom. He repaired the bike by _______.", ["him", "his", "he", "himself"], "D", None),
 ("When we were children, we taught _______ to swim in the river near our house.", ["ourselves", "us", "our", "ours"], "A", None),
 ("Somebody has left _______ umbrella in the classroom.", ["they", "them", "their", "theirs"], "C", None),
 ("Lan said, \"I like my new school.\"\n→ Lan said that _______ liked her new school.", ["he", "she", "I", "her"], "B", "📝 Đổi đại từ trong câu tường thuật (xem thêm CĐ6)"),
 ("These books aren't ours. They're _______.", ["their", "them", "they", "theirs"], "D", None),
 ("– Is this Linh's phone?\n– Yes, it's _______. I saw her using it a minute ago.", ["hers", "her", "she", "herself"], "A", None),
 ("It's _______ fault, not mine. You didn't lock the door.", ["yours", "your", "you", "yourself"], "B", None),
]

# BT2: câu có phần gạch chân [..]; (câu, đáp án là phần sai, cách sửa, nguồn)
B2 = [
 ("The police [are seeking] [an old man] for [their] alleged [involvement] in international terrorism.", "their", "his", "📌 Đề tham khảo Nghệ An 2025–2026, câu 33 (vị trí gạch chân suy từ bản scan)"),
 ("The local newspaper [praised] a [teenage boy] for [her] brave act of [saving] a drowning child.", "her", "his", "📝 Soạn mới theo mẫu câu 33 đề tham khảo Nghệ An 2025–2026"),
 ("[Each of] the girls [has] brought [his] [own] lunch to the picnic.", "his", "her", None),
 ("My brother and [me] [are going] to visit [our] grandparents [next] week.", "me", "I", None),
 ("Mrs Lan [gave] [some] useful advice [about] the entrance exam to Nam and [I].", "I", "me", None),
 ("The cat [was] lying in [the] sun and licking [it's] paws [happily].", "it's", "its", None),
 ("That umbrella [isn't] mine. [My] is [the] blue one [near] the door.", "My", "Mine", None),
 ("[Did] you enjoy [yourself] [at] the party last night, [children]?", "yourself", "yourselves", None),
 ("My grandfather [is] 80, but he still lives [by his own] and [does] all the [housework].", "by his own", "by himself / on his own", None),
 ("[On] the [first] day, the new students [introduced] [theirselves] to the class.", "theirselves", "themselves", None),
 ("[Their] house is [much] bigger than [our], but it is [farther] from the city centre.", "our", "ours", None),
 ("Dolphins [are] very [intelligent] [animals], and [it] can learn new tricks quickly.", "it", "they", None),
 ("A friend [of me] [is] coming [to stay] with us [next] week.", "of me", "of mine", None),
 ("Teenagers [should] take care of [theirs] health by [eating] well and [sleeping] enough.", "theirs", "their", None),
 ("[Him] and his sister [often] go [swimming] [together] on Sundays.", "Him", "He", None),
]

def mk2(s, wrong):
    parts = re.findall(r"\[([^\]]+)\]", s)
    assert len(parts) == 4 and len(set(parts)) == 4 and wrong in parts, (s, parts)
    q = "Tìm phần SAI: " + re.sub(r"\[([^\]]+)\]", r"<u>\1</u>", s)
    return [q, parts, "ABCD"[parts.index(wrong)]]

for q, o, k, _ in B1: assert len(set(o)) == 4 and k in "ABCD", q
it1 = [[q, o, k] for q, o, k, _ in B1]
it2 = [mk2(s, w) for s, w, c, _ in B2]
ins2 = "Mỗi câu có **một** phần gạch chân sai. Chọn phần sai; lời giải cho biết cách sửa."
ex = [
 {"id": "BT1", "kind": "mcq", "title": "BT 1. Chọn đại từ, tính từ sở hữu, đại từ phản thân đúng",
  "instruction": "Chọn đáp án đúng. Với câu có đoạn trích, xác định từ được gạch tên thay thế cho từ / cụm từ nào.", "items": it1},
 {"id": "BT2", "kind": "mcq", "title": "BT 2. Tìm lỗi sai về đại từ (dạng câu 33)", "instruction": ins2, "items": it2},
]
notes = {"BT1": {str(i): n for i, (_, _, _, n) in enumerate(B1, 1) if n},
         "BT2": {str(i): n for i, (_, _, _, n) in enumerate(B2, 1) if n}}
d = {"lesson": "NA - Đại từ và tính từ sở hữu",
     "description": "Đại từ chủ ngữ / tân ngữ, tính từ và đại từ sở hữu, đại từ phản thân, hòa hợp đại từ – danh từ, đại từ quy chiếu trong bài đọc (câu 12, 33 đề Nghệ An)",
     "pages": "đề vào 10 các tỉnh 2026–2027, đề tham khảo Nghệ An 2025–2026, soạn mới",
     "exercises": ex,
     "corrections": {"BT2": {str(i): c for i, (_, _, c, _) in enumerate(B2, 1)}},
     "notes": ["Câu lấy từ đề thật ghi nguồn trong item_notes; các câu còn lại soạn mới. Không lặp phần another / other / the others (CĐ12)."],
     "item_notes": notes, "hint_fix": {}, "alt_ok": {}}
json.dump(d, open("de.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print("ok", [len(e["items"]) for e in ex], "BT1 keys", "".join(k for _, _, k in it1), "BT2 keys", "".join(k for _, _, k in it2))
