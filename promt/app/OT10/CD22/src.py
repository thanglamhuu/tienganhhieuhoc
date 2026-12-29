import json
def F(s,*a): return [s,list(a)]
bt1=[F("My sister lives in a ___ house. (new / nice / wooden / black)","nice new black wooden"),F("We are happy today because today is a ___ day. (memorable / training / long)","memorable long training"),
F("My colleague has a ___ car. (white / Korean / small / old)","small old white Korean"),F("My friend and I often go home on ___ street. (shopping / new / narrow / crowded)","crowded narrow new shopping"),
F("Mrs. Navy likes wearing a ___ dress on special occasions. (red / long / lovely / cotton)","lovely long red cotton"),F("The flower girl wore a ___ dress at the wedding ceremony last night. (silk / pretty / white)","pretty white silk"),
F("She has ___ eyes, so she is really different from others. (blue / big / glassy)","glassy big blue/big glassy blue"),F("The little boy is wearing a ___ pullover. (nice / old / blue / big)","nice big old blue"),
F("My grandparents live in a ___ house during their lifetime. (magnificent / spacious / old)","magnificent spacious old"),F("My mother often wears a pair of ___ gloves when she washes the dishes. (small / comfortable / black / leather / Chinese)","comfortable small black Chinese leather"),
F("Mike loves watching ___ films in his free time. (old / American / successful)","successful old American"),F("She has a ___ face, so she is quite beautiful. (pretty / happy / oval)","pretty happy oval/happy pretty oval"),
F("In the kitchen is a ___ table. (round / large / wooden / beautiful)","beautiful large round wooden"),F("My friend bought a ___ belt from a shop on Tran Phu street. (brown / nice / leather / Chanel)","nice brown Chanel leather"),
F("Mrs. Annie looks so graceful because she has ___ hair. (black / long / beautiful)","beautiful long black"),F("Her father spent money on ___ paintings. (interesting / Vietnamese / oil / old)","interesting old Vietnamese oil"),
F("We bought some ___ glasses. (German / lovely / old)","lovely old German"),F("My teacher is a ___ man, so a lot of students love him. (Japanese / tall / kind / middle-aged)","kind tall middle-aged Japanese"),
F("We usually throw trash into ___ bags. (plastic / black / small / convenient)","convenient small black plastic"),F("My father wore a ___ shirt to my cousin's wedding. (cotton / white / new)","new white cotton")]
K="D C B A C A A B C B C D A D B D C D D C".split()
b2=[("They take their ___ children to the park every day.",["lovely African small young","African small young lovely","small young lovely African","lovely small young African"]),
("At first sight I met her. I was impressed with her ___.",["big beautiful round black eyes","beautiful black big round eyes","beautiful big round black eyes","beautiful round big black eyes"]),
("This is a picture of a ___ bus.",["red bright London","bright red London","London bright red","London red bright"]),("Lara goes to a ___ temple every week.",["great big ancient Buddhist","Buddhist great big ancient","ancient great big Buddhist","big great ancient Buddhist"]),
("There are some ___ pictures in this newspaper.",["white interesting computer-generated new","computer-generated white interesting new","interesting new white computer-generated","new interesting computer-generated white"]),
("She is doing extremely well in her ___ graduate course.",["intensive one-year English","one-year English intensive","intensive English one-year","English intensive one-year"]),
("During the winter I like having a ___ house.",["pretty small red wooden","wooden pretty small red","small pretty red wooden","red wooden pretty small"]),
("I would like to have ___ sports shoes to run in the park.",["grey medium leather comfortable","comfortable medium grey leather","comfortable leather grey medium","medium leather comfortable grey"]),
("They say he's a ___ student for his age.",["tall mature brilliant","mature brilliant tall","brilliant tall mature","tall brilliant mature"]),("The speaker is a ___ professor.",["old short Spanish kind","kind short old Spanish","Spanish kind old short","kind Spanish short old"]),
("My sister lives in a ___ apartment.",["nice wooden new","new nice wooden","nice new wooden","wooden nice new"]),("My cousin bought a ___ bowl.",["blue ancient lovely small","lovely blue small ancient","small blue ancient lovely","lovely small ancient blue"]),
("They cook a ___ meal for their children.",["delicious big traditional Vietnamese","Vietnamese delicious big traditional","traditional delicious big Vietnamese","big delicious traditional Vietnamese"]),
("They are trying to build a ___ house.",["four-bedroom elegant modern Italian","modern elegant four-bedroom Italian","Italian elegant four-bedroom modern","elegant four-bedroom modern Italian"]),
("His brother presented her a ___ clock.",["oval nice Japanese digital","nice oval Japanese digital","digital oval Japanese nice","digital Japanese oval nice"]),
("The old man owns a ___ coffee table.",["French beautiful round old","beautiful French old round","old round beautiful French","beautiful old round French"]),
("My father has a ___ box.",["old small black Turkish","small old Turkish black","small old black Turkish","small Turkish old black"]),("Jack's father bought him a(n) ___ bike as a birthday gift.",["blue Japanese expensive","expensive Japanese blue","Japanese expensive blue","expensive blue Japanese"]),
("She is good at creating ___ paintings.",["interesting Vietnamese new square","square Vietnamese new interesting","Vietnamese interesting square new","interesting new square Vietnamese"]),
("My mother would like to buy a ___ bag.",["big plastic blue Russian","big Russian blue plastic","big blue Russian plastic","Russian plastic big blue"])]
d={"lesson":"Chuyên đề 22: Trật tự của tính từ (The Order of Adjectives)","description":"Quy tắc OSASCOMP: Opinion – Size – Age – Shape – Color – Origin – Material – Purpose","pages":"98-100",
"exercises":[
{"id":"BT1","kind":"fill","title":"BT 1. Sắp xếp theo đúng trật tự tính từ","instruction":"Gõ các tính từ trong ngoặc **theo đúng thứ tự OSASCOMP**, cách nhau bằng dấu cách (không cần dấu phẩy).","items":bt1},
{"id":"BT2","kind":"mcq","title":"BT 2. Chọn phương án đúng","items":[[q,o,K[i]] for i,(q,o) in enumerate(b2)]}],
"notes":["BT1 câu 3 collague → colleague; câu 4 crowed → crowded; câu 11 Mikes → Mike; câu 14 Channel → Chanel","BT2 câu 1 phương án D sách in 'young lovely African small' → sửa thành 'lovely small young African' để có đáp án đúng; câu 14 thêm chỗ trống ___ house","Đáp án BT1 sách bị lệch dòng ở câu 2–5; đã tự sắp lại theo OSASCOMP"],
"item_notes":{"BT2":{"1":"⚠️ Đáp án sách là A (lovely African small young) – sai trật tự. Đúng: **lovely (O) small (S) young (A) African (O)** → đã sửa phương án D.","14":"💡 elegant (opinion) – four-bedroom (size) – modern (age) – Italian (origin).","15":"📝 Sách in phương án B là *nice oval digital Japanese*. *digital* chỉ loại / mục đích (Purpose) nên đứng **sau** *Japanese* (Origin) → đã sửa B.","19":"📝 Phương án D sách in 'interesting square new Vietnamese' (hình dạng trước tuổi). Đã sửa theo OSASCOMP: interesting (O) – new (A) – square (Sh) – Vietnamese (O).","6":"💡 *one-year* (tuổi / thời lượng) đứng trước *English* (nguồn gốc); *intensive* là nhận xét."},
"BT1":{"7":"📝 Sách cho 'glassy big blue' (coi *glassy* là nhận xét). Cũng chấp nhận 'big glassy blue'.","12":"📝 *pretty* và *happy* đều là nhận xét nên thứ tự giữa hai từ linh hoạt."}},
"alt_ok":{}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
