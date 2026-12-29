import json
def F(s,*a): return [s,list(a)]
bt1=[F("If you ___ (expose) phosphorus to air, it ___ (burn).","expose","burns"),F("If you ___ (heat) ice, it ___ (turn) to water.","heat","turns"),
F("If metal ___ (get) hot, it ___ (expand).","gets","expands"),F("If you ___ (stand) in the rain, you ___ (get) wet.","stand","get"),
F("If anyone ___ (ring) the bell, don't ___ (open) the door.","rings","open"),F("If you ___ (multiply) 6 by 8, you ___ (get) 48.","multiply","get"),
F("If anyone ___ (call), say that I ___ (be not) at home.","calls","am not/'m not"),F("If you ___ (go) to the post office, ___ (mail) this letter for me.","go","mail"),
F("David ___ (be) sick if he ___ (drink) milk.","is","drinks"),F("The river ___ (freeze) if it ___ (be) very cold.","freezes","is")]
bt2=[F("If I (study) ___, I (pass) ___ the exams.","study","will pass/'ll pass"),F("If the sun (shine) ___, we (walk) ___ to the town.","shines","will walk/'ll walk"),
F("If he (have) ___ a temperature, he (see) ___ the doctor.","has","will see/'ll see"),F("If my friends (come) ___, I (be) ___ very happy.","come","will be/'ll be"),
F("If she (earn) ___ a lot of money, she (fly) ___ to New York.","earns","will fly/'ll fly"),F("If we (travel) ___ to London, we (visit) ___ the museums.","travel","will visit/'ll visit"),
F("If you (wear) ___ sandals in the mountains, you (slip) ___ on the rocks.","wear","will slip/'ll slip"),F("If Rita (forget) ___ her homework, the teacher (give) ___ her a low mark.","forgets","will give"),
F("If they (go) ___ to the disco, they (listen) ___ to loud music.","go","will listen/'ll listen"),F("If you (wait) ___ a minute, I (ask) ___ my parents.","wait","will ask/'ll ask")]
bt3=[F("If you (play) ___ for lower stakes, you wouldn't lose so much.","played"),F("If you drove your car into the river, ___ you (be) ___ able to get out?","would","be"),
F("If you (not belong) ___ to a union, you couldn't get a job.","didn't belong/did not belong"),F("If I (win) ___ a big prize in a lottery, I'd give up my job.","won"),
F("What ___ you (do) ___ if you found a burglar in your house?","would","do"),F("I could tell you what this means if I (know) ___ Greek.","knew"),
F("If everybody (give) ___ £1, we would have enough.","gave"),F("He might get fat if he (stop) ___ smoking.","stopped"),
F("If he knew that it was dangerous, he (not come) ___.","wouldn't come/would not come"),F("If you (see) ___ someone drowning, what would you do?","saw")]
bt4=[F("If I had known that you were in hospital, I (visit) ___ you.","would have visited"),F("You would have seen my garden at its best if you (be) ___ here last week.","had been"),
F("I shouldn't have believed it if I (not see) ___ it with my own eyes.","hadn't seen/had not seen"),F("If he had asked you, ___ you (accept) ___?","would","have accepted"),
F("If he had known the whole story, he (not be) ___ so angry.","wouldn't have been/would not have been"),F("I (offer) ___ to help him if I had realized that he was ill.","would have offered"),
F("If you had left that wasp alone, it (not sting) ___ you.","wouldn't have stung/would not have stung"),F("If I (realize) ___ what a bad driver you were, I wouldn't have come with you.","had realized/had realised"),
F("If I had realized that the traffic lights were red, I (stop) ___.","would have stopped"),F("But for the fog, we (reach) ___ our destination ages ago.","would have reached")]
bt5=[F("She (get) ___ angry if you had told her.","would have got/would have gotten/would get"),F("If they (support) ___ our product when we asked them, they would get a discount now.","had supported"),
F("If you (have) ___ something to eat in the morning, you wouldn't feel sick now.","had had"),F("I wouldn't risk it if I (be) ___ you.","were/was/had been"),
F("The chicken isn't very good. It (taste) ___ better if you had put some spices on it.","would taste"),F("If the hotel in Paris had been full, we (stay) ___ somewhere else.","would have stayed/would stay"),
F("How would you explain the meaning of this word if you (not know) ___ it?","didn't know/hadn't known"),F("We (not be) ___ angry if you had refused the dinner.","wouldn't have been/wouldn't be"),
F("If I (not be) ___ in a hurry when I got up, I wouldn't catch the train.","hadn't been/had not been"),F("She would get fat if she (not stop) ___ eating.","didn't stop/hadn't stopped")]
K="B A D B D A B C A B A B C A D B B B A A".split()
b6=[("I would have visited you before if there ___ quite a lot of people in your house.",["hadn't","hadn't been","wouldn't be","wasn't"]),("If you had caught the bus, you ___ late for work.",["wouldn't have been","would have been","wouldn't be","would be"]),
("If I ___, I would express my feelings.",["were asked","would ask","had been asked","asked"]),("If ___ as I told her, she would have succeeded.",["she has done","she had done","she does","she did"]),
("Will you be angry if I ___ your pocket dictionary?",["stole","have stolen","were to steal","steal"]),("You made a mistake by telling her a lie. It ___ better if you ___ to her.",["would have been / hadn't lied","would be / didn't lie","will be / don't lie","would be / hadn't lied"]),
("John would be taking a great risk if he ___ his money in that business.",["would invest","invested","had invested","invests"]),("She wouldn't have given them all that money if we ___ her to.",["wouldn't advise","won't advise","hadn't advised","didn't advise"]),
("If the tree hadn't been so high, he ___ it up to take his kite down.",["could have climbed","climb","is climbing","climbed"]),("If the wall weren't so high, he ___ it up to take his ball down.",["climbed","could climb","is climbing","climb"]),
("If I ___ her phone number, I ___ her last night.",["had known / could have phoned","knew / would have phoned","know / can phone","knew / could phone"]),("If he ___ the truth, the police wouldn't arrest him.",["tells","told","had told","would tell"]),
("If you press that button, what ___?",["would happen","would have happened","will happen","happen"]),("She says if she had realized that the traffic lights were red, she ___.",["would have stopped","could stop","stopped","would stop"]),
("I am very thin. I think, if I ___ smoking, I might get fat.",["stop","had stopped","will stop","stopped"]),("If I ___ that yesterday, I ___ them.",["had discovered / would inform","had discovered / would have informed","had discovered / could inform","discovered / can inform"]),
("If you ___ to the course regularly, they ___ a certificate last year.",["go / gave","had gone / would have given","go / give","went / would give"]),("If he ___ the lesson yesterday, he could do the test better today.",["has reviewed","had reviewed","will review","reviewed"]),
("If I ___ in London now, I could visit the British Museum.",["were","had been","have been","would be"]),("If it had not rained last night, the roads in the city ___ so slippery now.",["would not be","must not be","could not have been","would not have been"])]
def R(q,st,*a): return [q,st,list(a)]
bt7=[R("He can't go out because he has to study for his exam.","If","If he didn't have to study for his exam, he could go out."),
R("I can't play football this afternoon because I felt tired.","If","If I hadn't felt tired, I could play football this afternoon.","If I hadn't felt tired, I could have played football this afternoon."),
R("She can't be employed because she doesn't have a college degree.","If","If she had a college degree, she could be employed."),
R("We put off our trip because the weather was terrible.","If","If the weather hadn't been terrible, we wouldn't have put off our trip."),
R("She is lazy so she can't pass the exam.","If","If she weren't lazy, she could pass the exam.","If she wasn't lazy, she could pass the exam."),
R("He smokes too much; that's why he can't get rid of his cough.","If","If he didn't smoke too much, he could get rid of his cough."),
R("She walked to the meeting. She was late.","If","If she hadn't walked to the meeting, she wouldn't have been late."),
R("I didn't eat lunch, I feel hungry now.","If","If I had eaten lunch, I wouldn't feel hungry now."),
R("Don't tell lies to your boss or you'll be fired at once.","If","If you tell lies to your boss, you'll be fired at once.","If you don't tell lies to your boss, you won't be fired at once.","If you tell lies to your boss, you will be fired at once."),
R("Don't be impatient or you will make mistakes.","If","If you are impatient, you will make mistakes.","If you aren't impatient, you won't make mistakes."),
R("Study hard or you won't pass the exam.","If","If you study hard, you will pass the exam.","If you don't study hard, you won't pass the exam."),
R("You must tell me the whole truth or I won't help you.","If","If you tell me the whole truth, I will help you.","If you don't tell me the whole truth, I won't help you."),
R("Unless you promise to return it, I won't lend it to you.","If","If you don't promise to return it, I won't lend it to you."),
R("If you do not like this one, I'll bring you another.","Unless","Unless you like this one, I'll bring you another."),
R("I only come if they invite me.","Unless","Unless they invite me, I won't come.","Unless they invite me, I don't come.")]
b8=[("If you need some more money, take an extra 200.","Should you need some more money, take an extra 200."),("If I were your father, I would insist you practice harder.","Were I your father, I would insist you practice harder."),
("If my girlfriend calls, please let me know right away.","Should my girlfriend call, please let me know right away."),("If I had thought of the right words, I would have told them what I was thinking!","Had I thought of the right words, I would have told them what I was thinking!"),
("If I were a rich kid, I would not have to worry about anything.","Were I a rich kid, I would not have to worry about anything.|Were I a rich kid, I wouldn't have to worry about anything."),("If they run out of tickets, we will have to go to another theater.","Should they run out of tickets, we will have to go to another theater."),
("If you change your mind, let us know.","Should you change your mind, let us know."),("If you had known my mom, you would have thought she was crazy too.","Had you known my mom, you would have thought she was crazy too."),
("If you had heard her singing, you would have laughed too.","Had you heard her singing, you would have laughed too."),("If I were a celebrity, I could buy any bag I want.","Were I a celebrity, I could buy any bag I want."),
("If you were to change your mind, I would be most grateful.","Were you to change your mind, I would be most grateful."),("If she decides to come, please telephone.","Should she decide to come, please telephone."),
("If he had understood the problem, he wouldn't have committed those mistakes.","Had he understood the problem, he wouldn't have committed those mistakes."),("If I had known about those problems, I would never have moved here.","Had I known about those problems, I would never have moved here."),
("If he had not resigned, we would have been obliged to give him the sack.","Had he not resigned, we would have been obliged to give him the sack.")]
bt8=[R(q,a.split()[0],*a.split('|')) for q,a in b8]
d={"lesson":"Chuyên đề 13: Câu điều kiện (Conditional Sentences)","description":"Câu điều kiện loại 0, 1, 2, 3, hỗn hợp; Unless; viết lại câu và đảo ngữ câu điều kiện","pages":"56-61",
"exercises":[
{"id":"BT1","kind":"fill","title":"BT 1. Chia động từ trong câu điều kiện loại 0","instruction":"Loại 0: **If + HTĐ, HTĐ** (sự thật, thói quen).","items":bt1},
{"id":"BT2","kind":"fill","title":"BT 2. Chia động từ trong câu điều kiện loại 1","instruction":"Loại 1: **If + HTĐ, will + V**.","items":bt2},
{"id":"BT3","kind":"fill","title":"BT 3. Chia động từ trong câu điều kiện loại 2","instruction":"Loại 2: **If + QKĐ (were), would / could + V**.","items":bt3},
{"id":"BT4","kind":"fill","title":"BT 4. Chia động từ trong câu điều kiện loại 3","instruction":"Loại 3: **If + had V3, would / could + have V3**.","items":bt4},
{"id":"BT5","kind":"fill","title":"BT 5. Chia động từ trong câu điều kiện hỗn hợp","instruction":"Hỗn hợp: **If + had V3, would + V (now)** hoặc **If + QKĐ, would have V3**. Nhìn mốc thời gian của từng vế.","items":bt5},
{"id":"BT6","kind":"mcq","title":"BT 6. Chọn đáp án đúng","items":[[q,o,K[i]] for i,(q,o) in enumerate(b6)]},
{"id":"BT7","kind":"rewrite","title":"BT 7. Viết lại các câu sau sử dụng câu điều kiện","instruction":"Viết lại bằng câu điều kiện, bắt đầu bằng **If / Unless**. Gõ cả câu hoặc phần tiếp theo.","items":bt7},
{"id":"BT8","kind":"rewrite","title":"BT 8. Viết lại các câu điều kiện sau ở dạng đảo ngữ","instruction":"Đảo ngữ: loại 1 **Should + S + V**, loại 2 **Were + S (+ to V)**, loại 3 **Had + S + V3**.","items":bt8}],
"notes":["BT1 câu 6 sách in 'multiply 6 to 8' → by 8; câu 8 bỏ 'you' trước mail (mệnh lệnh)","BT3 câu 7 sách in 'J1' → £1","BT6 câu 19 thêm 'the' British Museum","BT7 câu 13 sửa 'return back, I won't lend you' → return it, I won't lend it to you"],
"item_notes":{"BT5":{"1":"📝 Sách cho 'would get'. Vế if ở quá khứ (had told) nên loại 3 'would have got' tự nhiên hơn; cả hai được chấp nhận.",
"4":"⚠️ Đáp án sách in 'had been'. Lời khuyên 'nếu tôi là bạn' dùng loại 2: if I **were** you.",
"6":"📝 Sách cho 'would stay'. Theo ngữ cảnh quá khứ, 'would have stayed' (loại 3) chuẩn hơn; cả hai được chấp nhận.",
"7":"📝 Sách cho 'hadn't known'; 'didn't know' (loại 2) cũng đúng.","8":"📝 Sách cho 'wouldn't be'; 'wouldn't have been' (loại 3) chuẩn hơn.",
"10":"📝 Sách cho 'hadn't stopped'; với 'would get fat' (loại 2) dùng 'didn't stop' tự nhiên hơn."},
"BT7":{"2":"📝 Câu gốc trộn thì (can't … felt). Chấp nhận cả 'could play' (hỗn hợp) và 'could have played'."},
"BT8":{"9":"⚠️ Đáp án sách in 'your singing', đề là 'her singing'."}}}
d["alt_ok"]={k:{"*":"all"} for k in ["BT1","BT2","BT3","BT4","BT5","BT7","BT8"]}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
