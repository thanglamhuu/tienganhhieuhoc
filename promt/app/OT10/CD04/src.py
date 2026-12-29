import json,re
bt1_raw="""They have turned (down/up) Jim's application for the job.|down
You may have to deal (with/about) many problems in the workplace.|with
Small birds mainly live (on/off) insects.|on
When does the plane take (off/up)?|off
Why did you decide to take (on/up) skiing?|up
Remember to warm (up/down) carefully before you play sports.|up
There's no need to dress (up/down). It is just an informal party.|up
Have you worked (out/in) the solution yet?|out
Oops, I think we've run out (of/on) petrol.|of
Jim seems not to get (on/off) well with his classmates.|on
My husband has decided to set (up/down) a business on his own.|up
Do you think James will find (out/up) the truth?|out
Does Jim have many friends to count (on/off) in difficult times?|on
Yesterday, my uncle dropped (to/by) my house to the surprise of everyone.|by
Were you brought (up/in) by your grandparents?|up
Who does Jim take (after/in)?|after
I am waiting (after/for) the result of the test.|for
They haven't agreed (on/with) what make of car they would buy.|on
"Who did you run (out of/into) yesterday?" - "It was my old teacher."|into
If we don't conserve the natural gas, it will soon be used (up/to).|up
After years of being badly treated, James doesn't believe (about/in) the good things in life any more.|in
Why did you stay (up/on) so late last night?|up
When Mr. Brown went on a business trip, Mrs. Smith took (over/off) his work.|over
Jim promised to pick (on/up) me from the airport.|up
Peter took (off/up) his raincoat before he came in.|off
Many of my friends came to the airport to see (over/off) me.|off
The teacher told us to put (away/down) interesting details of the presentation.|down
It is the shared mind that keeps (up/together) us.|together
My mother told me to (put/get) on warm clothes before I went out.|put
Jim really (got/put) me down when he forgot my birthday.|got
My father never (tells/drops) me off but my mother is always shouting at me.|tells
I couldn't believe she (turned/got) down my invitation for the second time.|turned
My mother often lets me (look/take) after my younger brother.|look
"Why did she (break/stay) up with you?" - "She said I didn't care much about her."|break
Please (drop/tell) me off in front of the theater.|drop
We've been (saving/looking) up to travel to New York this summer.|saving
Have you (taken/put) out clean towels for the guests?|put
I remember (paying/looking) Jim back but he kept asking me for his money.|paying
Jim's poor test results (got/looked) his parents down.|got
My grandmother (died/passed) away before I was born.|passed"""
bt1=[]
for line in bt1_raw.split('\n'):
    s,a=line.split('|'); m=re.search(r'\(([^)]*)\)',s); opts=[o.strip() for o in m.group(1).split('/')]
    bt1.append([s[:m.start()]+'___'+s[m.end():],opts,"AB"[opts.index(a)]])
bt7_raw=[("We <u>have</u> (A) already <u>worked up</u> (B) a new way <u>of</u> (C) doing <u>it</u> (D).",["have","worked up","of","it"],"B","worked up → worked out"),
("I can't <u>keep up to</u> (A) all the <u>changes</u> (B) in <u>technology</u> (C) <u>nowadays</u> (D).",["keep up to","changes","technology","nowadays"],"A","keep up to → keep up with"),
("<u>Have</u> (A) you ever <u>considered</u> (B) <u>getting rid</u> (C) your bad <u>habits</u> (D)?",["Have","considered","getting rid","habits"],"C","getting rid → getting rid of"),
("The teacher <u>asked</u> (A) us to <u>see through</u> (B) the textbook <u>before</u> (C) she <u>continued</u> (D).",["asked","see through","before","continued"],"B","see through → look through"),
("Mary <u>and</u> (A) Peter <u>broke them up</u> (B) after <u>two months</u> (C) <u>dating</u> (D).",["and","broke them up","two months","dating"],"B","broke them up → broke up"),
("You <u>should</u> (A) <u>clear your room up</u> (B) before <u>mom</u> (C) <u>comes back</u> (D).",["should","clear your room up","mom","comes back"],"B","clear your room up → clear up the room (theo sách)"),
("I <u>was</u> (A) <u>happy</u> (B) that I <u>ran my old teacher into</u> (C) <u>yesterday</u> (D).",["was","happy","ran my old teacher into","yesterday"],"C","ran my old teacher into → ran into my old teacher"),
("Mary <u>is</u> (A) <u>always</u> (B) <u>showing</u> (C) <u>her jewelry off</u> (D).",["is","always","showing","her jewelry off"],"D","showing her jewelry off → showing off her jewelry (theo sách)"),
("<u>Both</u> (A) of us <u>agreed with</u> (B) <u>Jane's opinion</u> (C) about our <u>plan</u> (D).",["Both","agreed with","Jane's opinion","plan"],"B","agreed with → agreed on (theo sách)"),
("Last year <u>a research</u> (A) on the consequences <u>of</u> (B) <u>water pollution</u> (C) was <u>carried on</u> (D).",["a research","of","water pollution","carried on"],"D","carried on → carried out")]
bt7=[[q,o,a] for q,o,a,_ in bt7_raw]
F=lambda *x:list(x)
d={"lesson":"Chuyên đề 4: Cụm động từ (Phrasal Verbs)","description":"Ý nghĩa các tiểu từ, cụm động từ thông dụng và cụm động từ tách được",
"pages":"16-20","exercises":[
{"id":"BT1","kind":"mcq","title":"BT 1. Khoanh vào đáp án đúng","items":bt1},
{"id":"BT2","kind":"fill","title":"BT 2. Điền một động từ thích hợp để hoàn thành các câu dưới đây","instruction":"Điền **một động từ** (ở dạng phù hợp) để tạo thành cụm động từ đúng nghĩa.","items":[
 F("Sometimes I ___ back on my childhood and realize how happy I was as a kid.",["look"]),
 F("James is quite easy-going. He can ___ on well with many types of people.",["get"]),
 F("Peter has been absent from school for 2 weeks due to his illness. It may be difficult for him to ___ up with his classmates.",["catch"]),
 F("Did you watch the film last night? Do you know how the villain ___ back on the hero?",["got/gets/get"]),
 F("Mr Smith decided to ___ up smoking because the doctor warned him of getting lung cancer.",["give"]),
 F("He could ___ with all kinds of people because it was part of his job as a receptionist.",["deal"]),
 F("Jim was sad because Jane ___ down his invitation to the prom.",["turned"]),
 F("It is important to ___ down our sugar consumption every day.",["cut"]),
 F("It's time you have to ___ up to these problems on your own.",["face"]),
 F("I ___ forward to hearing from you soon.",["look/am looking/'m looking"])]},
{"id":"BT3","kind":"fill","title":"BT 3. Hoàn thành các câu sau đây bằng những cụm động từ cho sẵn","instruction":"Dùng cụm động từ trong khung (chia dạng đúng) để hoàn thành câu.",
 "wordBank":["cut down on","deal with","hold on","take up","count on","put up with","turn down","come down with","tell off","bring out"],"items":[
 F("This singer will ___ a new album this year.",["bring out"]),
 F("Peter is very reliable. You can ___ him.",["count on"]),
 F("You should ___ your essay ___ 500 words.",["cut","down to/down on"]),
 F("Jim is depressed as he has been ___ by five companies so far.",["turned down"]),
 F("I can't ___ such disturbing noise any more.",["put up with"]),
 F("My mother is always ___ me.",["telling off"]),
 F("Mr. Smith has ___ golf.",["taken up"]),
 F("Are you tired of ___ complaints from your customers?",["dealing with"]),
 F("How are you now? I heard that you ___ flu last week.",["came down with"]),
 F("___! I think we've got lost. This isn't the right road.",["Hold on"])]},
{"id":"BT4","kind":"fill","title":"BT 4. Hoàn thành câu bằng cách điền từ thích hợp vào chỗ trống","instruction":"Điền **tiểu từ / giới từ** còn thiếu (có thể gồm 2 từ) để tạo cụm động từ đúng.","items":[
 F("Peter always looks ___ to his senior colleagues.",["up"]),
 F("Mary is going ___ a singing competition.",["in for"]),
 F("Nothing can make ___ the loss of my cat.",["up for"]),
 F("Jim didn't work yesterday because he came ___ flu.",["down with"]),
 F("My mother always reminds me to stay ___ bad people.",["away from"]),
 F("As a child, I used to wait ___ the present from Santa Claus.",["up for/for"]),
 F("I can't put ___ his selfishness any more.",["up with"]),
 F("They argue a lot. They seem to never get ___ each other.",["on with/along with"]),
 F("Last year we went ___ an operation.",["through"]),
 F("Last week we got ___ all the old furniture and bought new one.",["rid of"])]},
{"id":"BT5","kind":"fill","title":"BT 5. Hoàn thành các câu bằng cách điền tiểu từ thích hợp vào chỗ trống","instruction":"Điền **một tiểu từ** thích hợp vào chỗ trống.","items":[
 F("We will set ___ for Tokyo in the next few hours.",["off/out"]),
 F("Everyone says that Jim takes ___ his father but I think he is more like his mother.",["after"]),
 F("Who will take ___ your position when you are on parental leave?",["over"]),
 F("There are four of us so Peter cuts the cake ___ four pieces.",["into"]),
 F("I am going to buy a new bike, so I put my old one ___.",["away"]),
 F("Remember to put the trash ___ before the garbage truck comes.",["out"]),
 F("You must take ___ your hat before you come into a temple.",["off"]),
 F("I hate the way my manager shuts me ___ when she disagrees with me.",["up"]),
 F("What are you looking ___? My car keys.",["for"]),
 F("Watch ___ for the dog. Everyone says that it is a fierce dog.",["out"])]},
{"id":"BT6","kind":"fill","title":"BT 6. Hoàn thành câu bằng 1 cụm động từ thích hợp","instruction":"Dùng cụm động từ trong khung (chia dạng đúng). Với cụm tách được, điền động từ vào chỗ trống trước và tiểu từ vào chỗ trống sau.",
 "wordBank":["pay back","get down","believe in","save up","tell off","pull out","see off","agree with","watch out","make up"],"items":[
 F("I have seen a lot of people burst into tears when they ___ their friends and family ___.",["see","off"]),
 F("Do you ___ me that you didn't try hard enough?",["agree with"]),
 F("Has your teacher ever ___ you ___? No, she hasn't. She is a nice teacher.",["told","off"]),
 F("Last week, I borrowed Tom $50 to buy a book but I haven't ___ him ___ yet.",["paid","back"]),
 F("My boyfriend walked towards me and then he ___ a small gift.",["pulled out"]),
 F("I never ___ ghosts but my brother is always scared of them.",["believe in"]),
 F("___! There is a car coming.",["Watch out"]),
 F("I hate the way Peter tells lies and ___ stories to cheat people.",["makes up"]),
 F("Have you ___ enough to buy a new car?",["saved up"]),
 F("I promised my mother not to ___ her ___, so I tried my best to get high scores.",["get","down"])]},
{"id":"BT7","kind":"mcq","title":"BT 7. Tìm lỗi sai trong các câu sau","items":bt7}],
"corrections":{"BT7":{str(i+1):c for i,(_,_,_,c) in enumerate(bt7_raw)}},
"notes":["BT1 câu 9: sách in 'we're run out' → 'we've run out'","BT1 câu 37: sách in 'take/put' trong câu 'Have you (take/put) out' → dùng taken/put","BT4 câu 9: sách in 'go for' → đúng là 'through' (went through an operation)","BT6 câu 8: 'Peter tell lies ... to chat people' → 'tells lies ... to cheat people'"]}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(len(bt1),len(bt7))
