import json
def F(s,*a): return [s,list(a)]
bt1=[F("He made me (do) ___ it all over again.","do"),F("She can (sing) ___ quite well.","sing"),F("He will be able (swim) ___ very soon.","to swim"),F("I used (live) ___ in a caravan.","to live"),
F("You ought (go) ___ today. It may (rain) ___ tomorrow.","to go","rain"),F("I want (see) ___ the house where our president was born.","to see"),F("He made her (repeat) ___ the message.","repeat"),
F("May I (use) ___ your phone?","use"),F("They won't let us (leave) ___ the Customs shed till our luggage has been examined.","leave"),F("He wouldn't let my baby (play) ___ with his gold watch.","play"),
F("They refused (accept) ___ the bribe. Please let me (know) ___ your decision as soon as possible.","to accept","know"),F("Could you (tell) ___ me the time, please?","tell"),F("We must (send) ___ a telegram.","send"),
F("You can (leave) ___ your dog with us if you don't (want) ___ (take) ___ him with you.","leave","want","to take"),F("I'd like him (go) ___ to a university but I can't (make) ___ him (go) ___.","to go","make","go"),
F("We could (go) ___ to a concert, unless you'd prefer (visit) ___ a museum.","go","to visit/visiting"),F("It is easy (be) ___ wise after the event.","to be"),
F("If you can't (remember) ___ his number, you'd better (look) ___ it up.","remember","look"),F("He should (know) ___ how (use) ___ the film projector, but if he doesn't, you had better (show) ___ him.","know","to use","show"),
F("I saw the driver (open) ___ his window and (throw) ___ a box into the bushes.","open/opening","throw/throwing")]
bt2=[F("She kept (talk) ___ during the film.","talking"),F("I am learning (speak) ___ English.","to speak"),F("Do you mind (give) ___ me a hand?","giving"),
F("I advised you (start) ___ (look) ___ for a flat at once.","to start","looking/to look"),F("He decided (study) ___ biology.","to study"),F("I dislike (wait) ___.","waiting"),
F("An instructor is coming (show) ___ us how (use) ___ the aqualung.","to show","to use"),F("Some people seem (have) ___ a passion for (write) ___ to the newspaper.","to have","writing"),
F("I tried (explain) ___ to him but he refused (listen) ___ and went on (grumble) ___.","to explain","to listen","grumbling"),
F("By (offer) ___ enormous wages he is persuading men (leave) ___ their present jobs and (work) ___ for him.","offering","to leave","to work/work"),
F("She suggested (go) ___ to the museum.","going"),F("They plan (start) ___ college in the autumn.","to start"),F("I don't want (leave) ___ yet.","to leave"),
F("Many young people are fond of (play) ___ football and other kinds of sports.","playing"),F("Your house needs (decorate) ___.","decorating/to be decorated"),
F("I remember (allow) ___ them to play in my garden.","allowing/to allow"),F("We found it very difficult (work) ___ with Gamma.","to work"),F("We regret (inform) ___ you that we cannot approve your suggestion.","to inform"),
F("The driver stopped (have) ___ a coffee because he felt sleepy.","to have"),F("Please wait a minute. My boss is busy (write) ___ something.","writing")]
bt3=[F("My brother stopped (go) ___ to the youth club because he is very busy.","going"),F("She was late because she stopped (help) ___ some children cross the street.","to help"),
F("Where are the keys? I remember (lay) ___ them on this table this morning.","laying"),F("Remember (visit) ___ me when you come here.","to visit"),
F("I am sorry I have forgotten (do) ___ what you said to me this morning.","to do"),F("I will never forget (work) ___ with you. You have helped me a lot.","working"),
F("I regret (go) ___ out last night.","going"),F("I regret (inform) ___ you that your application hasn't been accepted.","to inform"),
F("When I arrived, he was trying (start) ___ his new car; there was something wrong with the machine. He even tried (push) ___ it downhill twice, but that didn't work either.","to start/starting","pushing/to push"),
F("I didn't mean (eat) ___ anything but the cakes looked so good that I couldn't resist trying one.","to eat")]
K="B A C A A B A D A C C B C B C C B A D A C B C B A A D B A C".split()
b4=[("It's possible ___ a train across Canada.",["take","to take","taking","taken"]),("Before we leave, let's have Shally ___ a map for us so we won't get lost.",["draw","to draw","drawing","drawn"]),
("I can hear a cat ___ at the window.",["scratches","to scratch","scratching","was scratching"]),("I think your mother should let you ___ your own mind.",["make up","to make up","making up","made up"]),
("They couldn't help ___ when they heard the little boy singing a love song.",["laughing","to laugh","laugh","laughed"]),("___ bread, you usually need flour, salt, and yeast.",["Make","To make","Making","For make"]),
("I was delighted ___ my old friends again.",["to see","seeing","seen","to be seen"]),("___ to friends is nice but ___ alone is also enjoyable.",["Talk / to be","To talk / be","Talk / be","Talking / being"]),
("I'd rather ___ to Elvis than the Beatles.",["listen","to listen","listening","listened"]),("The aim of the culture festival is ___ friendship between the two countries.",["promote","promoting","to promote","being promoted"]),
("It has become necessary ___ water in the metropolitan area because of the severe drought.",["rationing","ration","to ration","to have rationed"]),("All the passengers were made ___ their seat belts during the turbulence.",["buckle","to buckle","buckling","for buckling"]),
("___ good ice cream, you need to use a lot of cream.",["Make","Making","To make","For make"]),("I got my good friend ___ her car for the weekend.",["to let me to borrow","to let me borrow","let me borrow","let me to borrow"]),
("Last night we saw a meteor ___ through the sky.",["streaked","to streak","streak","to have streak"]),("The skiers would rather ___ through the mountains than go by bus.",["to travel on train","traveled by train","travel by train","traveling by train"]),
("If we leave now for our trip, we can drive half the distance before we stop ___ lunch.",["having","to have","having had","for having"]),("Try ___ so many mistakes.",["not to make","not make","to make not","make not"]),
("You had better ___ home and have a rest.",["going","goes","to go","go"]),("I hope ___ to university next year.",["to go","go","going","went"]),
("I expected ___ to the party, but I was not.",["to invite","inviting","to be invited","being invited"]),("The manager insisted ___ me a position in the company.",["for offering","on offering","in offer","on offer"]),
("They invited me ___ the weekend with them.",["spends","spend","to spend","spending"]),("He reminded me ___ the letter.",["post","to post","posting","to posting"]),
("Mary apologized for ___ him earlier.",["not phoning","not phone","not to phone","not to phoning"]),("She advised him ___ harder.",["to study","to studying","study","studying"]),
("My mother asked me ___ the window.",["open","opening","to opening","to open"]),("Susan insisted on ___ Mary to the beach.",["drive","driving","to drive","to driving"]),
("Mary refused ___ me any more money.",["to lend","to lending","lend","lending"]),("The teacher told his students ___ all the homework before they ___ to class.",["do / come","to do / come","to do / came","do / came"])]
d={"lesson":"Chuyên đề 17: Dạng của động từ (Forms of Verb)","description":"V nguyên mẫu, to V, V-ing; động từ theo sau bằng to V hay V-ing có nghĩa khác nhau (stop, remember, forget, regret, try, need, mean)","pages":"76-80",
"exercises":[
{"id":"BT1","kind":"fill","title":"BT 1. Chia động từ trong ngoặc ở dạng V hoặc to V","instruction":"Sau **động từ khuyết thiếu, make, let, had better, would rather** → **V**; sau *want, refuse, ought, be able…* → **to V**.","items":bt1},
{"id":"BT2","kind":"fill","title":"BT 2. Chia động từ trong ngoặc ở dạng to V hoặc V-ing","instruction":"Gõ **to V** hoặc **V-ing** (ví dụ: *to speak*, *talking*).","items":bt2},
{"id":"BT3","kind":"fill","title":"BT 3. Chia động từ trong ngoặc ở dạng V-ing hoặc to V có ý nghĩa khác nhau","instruction":"*stop, remember, forget, regret, try, mean*: **to V** và **V-ing** khác nghĩa. Xem bảng lí thuyết mục 5.","items":bt3},
{"id":"BT4","kind":"mcq","title":"BT 4. Chọn đáp án đúng","items":[[q,o,K[i]] for i,(q,o) in enumerate(b4)]}],
"notes":["BT1 câu 19 sách in 'if he doesn't had better show' → if he doesn't, you had better show","BT3 câu 9 sách in 'tried (work) it downhill' → (push)","Đáp án sách in 'live' cho leave ở BT1.14, BT2.10, BT2.13"],
"item_notes":{"BT2":{"20":"⚠️ Đáp án sách in 'to write'. Cấu trúc đúng: **be busy + V-ing** → busy writing.","16":"📝 Sách cho 'to allow'. Theo nghĩa 'nhớ đã cho phép' dùng **allowing**; cả hai được chấp nhận.","15":"💡 **need + V-ing** = cần được làm (bị động) = need to be decorated."},
"BT3":{"9":"📝 Sách cho 'starting – to work'. Theo nghĩa: *trying to start* (cố khởi động) và *tried pushing* (thử đẩy). Chấp nhận cả hai dạng."},
"BT4":{"17":"⚠️ Đáp án sách in A (having). *Dừng lại* **để** ăn trưa → **stop + to V**: to have (B)."},"BT1":{"20":"💡 *see + O + V* (thấy cả hành động) hoặc *V-ing* (thấy đang diễn ra)."}},
"alt_ok":{k:{"*":"all"} for k in ["BT1","BT2","BT3"]}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
