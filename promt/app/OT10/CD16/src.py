import json
D="despite/in spite of";A="although/even though/though"
b1=[("___ we are a small company, we sell almost a hundred machines a month.",A),("___ all the difficulties, the project started on time and was a success.",D),
("___ we were warned against doing so, we went ahead with the project.",A),("___ his lack of experience, he became a successful businessman.",D),
("___ being by far the oldest player, he scored three goals.",D),("___ he's a millionaire, he drives a second-hand car.",A),("___ it rained a lot, I enjoyed the holiday.",A),
("___ working for the company for six months now, he never seems to know what to do.",D),("___ my warnings, he went to Colombia.",D),
("___ she didn't want to see The Lord of the Rings, she enjoyed it in the end.",A),("___ being bad at pool, she beat him three times in a row.",D),
("She decided to go abroad for a year ___ loving her boyfriend very much.",D),("He went on holiday to Thailand ___ the expensive airfare.",D),
("I phone my brother in Thailand using Skype nearly every day ___ the time difference.",D),("The best things in life are free, ___ love is often very expensive.",A)]
bt1=[[s,[a]] for s,a in b1]
K="B D A C D A A D A B B C A B C C B C B A".split()
b2=[("___ he likes chocolate, he tries not to eat it.",["As","Though","Since","Despite"]),("___ he had enough money, he refused to buy a new car.",["In spite","In spite of","Despite","Although"]),
("___, he walked to the station.",["Despite being tired","Although to be tired","In spite being tired","Despite tired"]),("___ her lack of hard work, she was promoted.",["Because","Even though","In spite of","Despite of"]),
("She loved him, ___ she left him.",["even if","even though","in spite of","but"]),("I could not eat ___ I was very hungry.",["even though","in spite","in spite the fact that","despite"]),
("In spite ___, the baseball game was not cancelled.",["of the rain","it was raining","there was a rain","the rain"]),("___ he had enough money, he refused to buy a new car.",["In spite","In spite of","Despite","Although"]),
("___, he walked to the station.",["Despite being tired","Although to be tired","In spite being tired","Despite tired"]),("The children slept well, despite ___.",["it was noise","the noise","of the noise","noisy"]),
("She left him ___ she still loved him.",["even if","even though","in spite of","despite"]),("___ her lack of hard work, she was promoted.",["In spite","Even though","In spite of","Despite of"]),
("___ they are brothers, they do not look alike.",["Although","Even","Despite","In spite of"]),("We managed to do it ___ the fact that he was not there.",["as","despite","even though","however"]),
("Cold ___ it was, she wasn't wearing a coat.",["despite","even though","as","but"]),
("Mr. Ba was late for the meeting though he took a taxi.",["Even though taking a taxi, Mr. Ba was late for the meeting.","In spite of taking a taxi, but Mr. Ba was late for the meeting.","Mr. Ba was late for the meeting despite the fact he took a taxi.","Mr. Ba was late for the meeting although having taken a taxi."]),
("We came to the meeting on time though the traffic was heavy.",["Despite the traffic was heavy; we came to the meeting on time.","In spite of the heavy traffic, we came to the meeting on time.","Even though the heavy traffic, we came to the meeting on time.","Although the traffic was heavy, but we came to the meeting on time."]),
("Although he took a taxi, Bill still arrived late for the concert.",["Bill arrived late for the concert whether he took a taxi or not.","Bill arrived late for the concert because of the taxi.","In spite of taking a taxi, Bill arrived late for the concert.","Bill took a taxi to the concert, but he couldn't catch it."]),
("Although she is rich, she can't afford to buy the car.",["She doesn't have enough money to buy the car she likes.","Rich as she is, she can't afford to buy the car.","The car is too expensive for her to buy.","She wants to buy the car but it costs a lot."]),
("Although Sue felt tired, she stayed up late talking to Jill.",["Despite feeling tired, Sue stayed up late talking to Jill.","In spite feeling tired, Sue stayed up late talking to Jill.","Sue wouldn't feel tired despite staying up late talking to Jill.","Sue stayed up late talking to Jill. As a result, she was tired."])]
def R(q,st,*a): return [q,st,list(a)]
bt3=[R("Even though Sherry had excellent grades, she wasn't admitted to the university. (despite)","Despite","Despite having excellent grades, Sherry wasn't admitted to the university.","Despite her excellent grades, Sherry wasn't admitted to the university.","Despite having excellent grades, she wasn't admitted to the university."),
R("The firefighters rescued the dog in the house although it was very dangerous. (despite)","The firefighters","The firefighters rescued the dog in the house despite the danger.","The firefighters rescued the dog in the house despite the great danger."),
R("Though the weather was very cold, we went swimming last week. (in spite of)","In spite of","In spite of the cold weather, we went swimming last week.","In spite of the very cold weather, we went swimming last week."),
R("Even though the work was very hard, we enjoyed doing that job. (in spite of)","In spite of","In spite of the hard work, we enjoyed doing that job.","In spite of the very hard work, we enjoyed doing that job."),
R("Although Jane has very little money, she is happy. (despite)","Despite","Despite having very little money, Jane is happy."),
R("In spite of her injured foot, she managed to walk to the village. (although)","Although","Although her foot was injured, she managed to walk to the village."),
R("Despite the low salary, I decided to accept the job. (even though)","Even though","Even though the salary was low, I decided to accept the job."),
R("In spite of being the better team, we lost the match. (though)","Though","Though we were the better team, we lost the match."),
R("Despite not having eaten for 24 hours, I didn't feel hungry. (even though)","Even though","Even though I hadn't eaten for 24 hours, I didn't feel hungry.","Even though I had not eaten for 24 hours, I didn't feel hungry."),
R("Despite the bad weather, they went out for a walk. (although)","Although","Although the weather was bad, they went out for a walk."),
R("Even though his health is poor, he attends office regularly. (despite the fact that)","Despite the fact that","Despite the fact that his health is poor, he attends office regularly."),
R("Although Peter practises hard, he can't pass the driving test. (but)","Peter","Peter practises hard, but he can't pass the driving test."),
R("She has plenty of money, but she is very mean. (although)","Although","Although she has plenty of money, she is very mean."),
R("In spite of the fact that his vision is poor, he reads books. (in spite of)","In spite of","In spite of his poor vision, he reads books."),
R("Although Mr John is famous, he's very humble. (as)","Famous","Famous as Mr John is, he's very humble.")]
d={"lesson":"Chuyên đề 16: Cách sử dụng Despite và Although","description":"Although / Even though / Though + mệnh đề; Despite / In spite of + V-ing / cụm danh từ; cách chuyển đổi giữa hai cấu trúc","pages":"72-75",
"exercises":[
{"id":"BT1","kind":"fill","title":"BT 1. Điền vào chỗ trống Although / Despite / In spite of sao cho thích hợp","instruction":"Sau chỗ trống là **mệnh đề (S + V)** → *although*; là **danh từ / V-ing** → *despite / in spite of*.","items":bt1},
{"id":"BT2","kind":"mcq","title":"BT 2. Chọn đáp án đúng","items":[[q,o,K[i]] for i,(q,o) in enumerate(b2)]},
{"id":"BT3","kind":"rewrite","title":"BT 3. Chuyển các câu dưới đây sử dụng các từ cho sẵn","instruction":"Viết lại câu với từ trong ngoặc, bắt đầu bằng phần cho sẵn. Gõ phần tiếp theo hoặc cả câu.","items":bt3}],
"notes":["BT1 câu 14 sách in 'Iphone my brother' → I phone my brother","BT2 câu 8, 9 trùng câu 2, 3; câu 12 trùng câu 4 (đã đổi phương án A). Giữ nguyên để luyện","BT3 câu 11 sách in 'ofice' → office"],
"item_notes":{"BT3":{"1":"📝 Đáp án sách giữ 'she' sau Despite; khi đưa vế có tên lên trước bằng cụm V-ing, nên chuyển tên Sherry sang vế chính.","13":"⚠️ Đáp án sách in 'Although **he** has…'; đề là *She* → Although she has plenty of money, she is very mean.","15":"⚠️ Đáp án sách in 'As famous Mr John is'. Cấu trúc đúng: **Adj + as + S + be**: Famous as Mr John is, …"},
"BT2":{"12":"💡 *In spite* phải đi với *of*; *Despite* không đi với *of*."}},
"alt_ok":{k:{"*":"all"} for k in ["BT1","BT3"]}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
