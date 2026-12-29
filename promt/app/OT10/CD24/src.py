import json
def F(s,*a): return [s,list(a)]
bt1=[F("The price of electricity is going up ___ August.","in"),F("They came to visit us ___ my birthday.","on"),F("Did you have a good time ___ Christmas?","at"),
F("The children are really excited ___ their summer vacation.","about"),F("We were very disappointed ___ the organization of the festival.","at/with/in"),
F("John missed a lot of lessons. He was ill ___ January to March.","from"),F("Helen had said goodbye to everybody in the class ___ she left for the hometown.","before"),
F("My cat is very fond ___ fish.","of"),F("I waited ___ 10 o'clock and then went home.","until/till"),F("We can see many stars ___ the sky at night.","in"),
F("Children like to go to the circus ___ Sunday.","on"),F("My wife has been ___ Ho Chi Minh City several times.","to"),F("He is very interested ___ football.","in"),
F("The river Rhine flows ___ the North Sea.","into"),F("I shall meet you ___ the corner ___ the street.","at/on","of"),F("I always come ___ school ___ foot.","to","on"),
F("He had learned the whole poem ___ heart.","by"),F("He has waited ___ her for a long time.","for"),F("He's not very keen ___ watching football, but his wife is.","on"),
F("Are you worried ___ the final examination?","about"),F("They are very proud ___ their new house.","of"),F("That's very kind ___ you to help me ___ this math problem.","of","with"),
F("It has rained ___ two o'clock.","since"),F("This restaurant is famous ___ Chinese dishes.","for"),F("She enjoys participating ___ raising funds for the poor.","in"),
F("My grandmother prefers living in the countryside ___ living in the city.","to"),F("My parents are tired ___ living in the city.","of"),F("She's looking forward ___ seeing her sister.","to"),
F("Thank you ___ advising me not to smoke.","for"),F("Are you jealous ___ his success?","of")]
K="A A C C A C B B D B B A A C A A A C C B C B D A C D A C C C B D D B D D B A D D".split()
b2=[("___ time ___ time I will examine you on the work you have done.",["From / to","At / to","In / to","With / to"]),("She was very surprised ___ the grade she received.",["at","on","of","about"]),
("They translated the letter ___ French.",["for","with","into","about"]),("Make a comment ___ this sentence!",["to","in","on","about"]),("The medical center is close ___ campus.",["to","for","up","with"]),
("She does not show much affection ___ him.",["with","in","for","to"]),("He always prevents me ___ doing my duty.",["of","from","with","against"]),("The war victims suffered terribly ___ cold and hunger.",["with","from","through","of"]),
("You should book ___ advance because the restaurant is very popular in the area.",["on","by","with","in"]),("A large number of inventions and discoveries have been made ___ accident.",["in","by","at","on"]),
("The people next door are furious ___ us ___ making so much noise last night.",["at / with","with / for","for / to","about / in"]),("The Vietnamese participants always take part ___ sports events with great enthusiasm.",["in","on","at","to"]),
("He isn't independent ___ any means. He depends ___ his father ___ everything.",["by / on / for","for / on / in","of / in / for","on / in / with"]),("He may be quick ___ understanding but he isn't capable ___ remembering anything.",["in / of","on / at","at / of","of / at"]),
("Mum is always busy ___ her work in the laboratory.",["with","at","in","of"]),("Lan will stay there ___ the beginning of September ___ November.",["from / to","till / to","from / in","till / of"]),
("I would like to apply ___ the position of sales clerk that you advertised in the Sunday newspaper.",["for","to","with","in"]),("I have been looking ___ this book for months, and at last, I have found it.",["over","up","for","at"]),
("She always takes good care ___ her children.",["for","in","of","with"]),("She is absent ___ class.",["at","from","to","away"]),("She arrived ___ two o'clock ___ the morning.",["at / on","in / at","at / in","on / in"]),
("Brown and yellow hair is fashionable ___ the moment.",["in","at","over","on"]),("She went ___ with a bad cold just before Christmas.",["through","over","in for","down"]),("___ general, our students are very intelligent and really active.",["In","With","By","On"]),
("Facebook's terms of use state that members must be ___ least 13 years old with valid email IDs.",["without","of","at","on"]),("The ASEAN Vision 2020 is aimed ___ forging closer economic integration within the region.",["to","for","of","at"]),
("We benefit greatly ___ the medicines and other products that biodiversity provides.",["from","without","for","at"]),("Were you aware ___ the regulations against smoking in the area?",["in","with","of","about"]),
("My uncle took ___ golf when he retired from work.",["on","after","up","over"]),("My grandfather passed ___ when I was only six years old. He had lung cancer.",["out","over","away","off"]),
("We are here to provide you ___ the best service possible.",["of","with","to","for"]),("It was so noisy outside that she couldn't concentrate ___ her work.",["in","at","with","on"]),
("The children are highly excited ___ the coming summer holiday.",["with","to","for","about"]),("The manager is directly responsible ___ the efficient running of the office.",["about","for","at","in"]),
("His choice of future career is quite similar ___ mine.",["at","with","for","to"]),("This part of the country is famous ___ its beautiful landscapes and fine cuisine.",["about","with","of","for"]),
("Bob has left home and is independent ___ his parents.",["on","of","with","in"]),("Americans rarely shake hands to say goodbye except ___ business occasions.",["on","during","at","for"]),
("That song was popular ___ people from my father's generation.",["for","on","about","with"]),("She was quick ___ understanding what we wanted her to do.",["in","about","for","at"])]
d={"lesson":"Chuyên đề 24: Giới từ (Prepositions)","description":"Giới từ chỉ thời gian, nơi chốn, chuyển động; giới từ đi sau danh từ, tính từ và động từ","pages":"110-118",
"exercises":[
{"id":"BT1","kind":"fill","title":"BT 1. Điền các giới từ thích hợp vào chỗ trống","instruction":"Gõ **giới từ** phù hợp vào mỗi chỗ trống.","items":bt1},
{"id":"BT2","kind":"mcq","title":"BT 2. Chọn đáp án đúng","items":[[q,o,K[i]] for i,(q,o) in enumerate(b2)]}],
"notes":["BT2 câu 2 'surprise' → surprised; câu 17 'advised' → advertised","BT2 câu 13 phương án A 'by / on / in' → by / on / for để có đáp án đúng"],
"item_notes":{"BT1":{"7":"⚠️ Đáp án sách in *since*. Quá khứ hoàn thành (*had said*) xảy ra **trước** *she left* → **before**.","14":"⚠️ Đáp án sách in *in*. *flow* (chảy) là động từ chuyển động → **into** the North Sea.","15":"⚠️ Đáp án sách in 'on – the'. Đúng: *at / on the corner **of** the street*.","16":"⚠️ Đáp án sách in 'to – by'. Đi bộ là **on foot** (không dùng *by foot*).","22":"📝 Sách in 'of – for'. *help sb **with** sth*: giúp ai việc gì.","5":"💡 *disappointed at / with / in sth* đều dùng được."},
"BT2":{"11":"⚠️ Đáp án sách in D. *furious **with** sb **for** doing sth* → B.","15":"⚠️ Đáp án sách in B (at). *busy **with** sth* → A.","37":"⚠️ Đáp án sách in A (on). *independent **of*** → B; *dependent **on***.","38":"⚠️ Đáp án sách in D. *on business occasions* (vào dịp…) → A.","13":"📝 Đã sửa phương án A thành *by / on / for*: *not … by any means* (hoàn toàn không), *depend **on** sb **for** sth*."}},
"alt_ok":{}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
