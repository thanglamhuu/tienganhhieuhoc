import json
W="who/that";T="which/that";M="who/whom/that"
b1=[("The men ___ live next-door are English.",W),("Do you know the girls ___ are standing outside the church?",W),("The chocolate ___ you like comes from the United States.",T),
("A burglar is someone ___ breaks into a house and steals things.",W),("I can't find the key ___ opens this door.",T),("I don't like the boy ___ Sue is going out with.",M),
("The man ___ she is going to marry is very rich.",M),("He wore a mask ___ made him look like Mickey Mouse.",T),("The man ___ mobile was ringing did not know what to do.","whose"),
("The woman ___ daughter was crying tried to calm her down.","whose"),("The family ___ car was stolen last week is the Smiths.","whose"),("A bus is a big car ___ carries lots of people.",T),
("Children ___ like music are often good at mathematics.",W),("The girl ___ recited the poem is my niece.",W),("The Pacific Ocean, ___ might have been crossed by raft during the Stone Age, is the world's largest ocean.","which"),
("The parents thanked the woman ___ had saved their son.",W),("Two men, neither of ___ I had seen before, came into my office.","whom"),("He ate the food ___ no one else wanted.",T),
("The village ___ I ran out of petrol didn't have a petrol station.","where"),("John sold his computer, ___ he no longer needed, to his cousin.","which"),("The cowboy ___ is wearing a red shirt looks very funny.",W),
("The volunteers, ___ enthusiasm was obvious, finished the work quickly.","whose"),("The newspaper to ___ we subscribe is delivered regularly.","which"),("The job for ___ she has applied is in London.","which"),
("Teddy has two cars, one of ___ is very expensive.","which")]
bt1=[[s,[a]] for s,a in b1]
K="B A C B A B A A C C B D B D B D B D A C B D C B B".split()
b2=[("Mr. Ken, ___ is living next door, is a dentist.",["that","who","whom","what"]),("Her computer ___ was my friend's got broken.",["which","whom","who","whose"]),
("The man ___ she wanted to see was her father.",["which","where","whom","whose"]),("Her grandmother, ___ is 70, often takes exercise.",["what","who","where","which"]),
("The woman ___ came here two days ago is her professor.",["who","which","whom","what"]),("The really happy people are those ___ enjoy their daily work.",["what","who","which","where"]),
("Freedom is something for ___ millions have given their lives.",["which","where","whom","who"]),("My girlfriend loves tokbokki, ___ is Korean food.",["which","where","whom","who"]),
("Blair passed the exam last week, ___ is great news.",["who","that","which","whom"]),("The book ___ is in the car is his brother's.",["who","where","which","whom"]),
("The man ___ lives behind my house is a doctor.",["whose","who","which","whom"]),("Peter, ___ I played video games with on the weekend, was younger than me.",["that","whose","which","whom"]),
("The old building ___ is in front of my house fell down.",["of which","which","whose","whom"]),("We'll come in July ___ the schools are on holiday.",["that","where","which","when"]),
("The film about ___ they are talking is fantastic.",["who","which","whom","that"]),("He is the boy ___ is my best friend.",["that","whom","who","A & C"]),
("I'll see you near the post office ___ we met the other day.",["which","where","when","why"]),("He is the boy ___ I met at the party.",["that","whom","who","A & B & C"]),
("I met a lot of new people at the party ___ names I can't remember.",["whose","which","who","whom"]),("Tell me the reason ___ you were absent yesterday.",["where","when","why","that"]),
("February, which is the second month of the year, is the month ___ many of my colleagues take vacation for skiing.",["which","when","on which","where"]),("The dress ___ the movie star is wearing weighs about fifty pounds.",["whom","whose","why","which"]),
("Playing fetch, our dogs ran after the tennis ball ___ bounced across the kitchen floor.",["what","whose","which","who"]),("The old words you see on the board, most ___ were becoming obsolete, are now trending again.",["where","of which","at which","that"]),
("The family ___ house was decorated the most beautifully for the holidays will receive a trophy.",["which","whose","whom","why"])]
def R(q,st,*a): return [q,st,list(a)]
def X(rel,*forms): return list(forms)
bt3=[R("The man is her father. You met him last week.","The man","The man who you met last week is her father.","The man whom you met last week is her father.","The man that you met last week is her father.","The man you met last week is her father."),
R("Zoe likes the blue T-shirt. My sister is wearing it.","Zoe likes","Zoe likes the blue T-shirt which my sister is wearing.","Zoe likes the blue T-shirt that my sister is wearing.","Zoe likes the blue T-shirt my sister is wearing."),
R("Show me the new hats. You bought them last night.","Show me","Show me the new hats which you bought last night.","Show me the new hats that you bought last night.","Show me the new hats you bought last night."),
R("That is a company. It produces rings.","That is","That is a company which produces rings.","That is a company that produces rings."),
R("The children were attracted by the show. It was performed so many times.","The children","The children were attracted by the show which was performed so many times.","The children were attracted by the show that was performed so many times."),
R("My best friend can compose songs. Ly sings those songs very well.","My best friend","My best friend can compose songs which Ly sings very well.","My best friend can compose songs that Ly sings very well.","My best friend can compose songs Ly sings very well."),
R("Tet is a festival. Tet often happens in late January or early February.","Tet,","Tet, which often happens in late January or early February, is a festival."),
R("Zoe bought a new phone yesterday. I can use it to send and receive messages.","Zoe bought","Zoe bought a new phone yesterday which I can use to send and receive messages.","Zoe bought a new phone yesterday that I can use to send and receive messages."),
R("Jack is the boy. He is giving my mom a gift.","Jack is","Jack is the boy who is giving my mom a gift.","Jack is the boy that is giving my mom a gift."),
R("We employed the lawyer. Julie recommended the lawyer.","We employed","We employed the lawyer who Julie recommended.","We employed the lawyer whom Julie recommended.","We employed the lawyer that Julie recommended.","We employed the lawyer Julie recommended."),
R("Zoe has a sister. Her sister's name is Juma.","Zoe has","Zoe has a sister whose name is Juma."),
R("The fruit is on the table. I bought the fruit.","The fruit","The fruit which I bought is on the table.","The fruit that I bought is on the table.","The fruit I bought is on the table."),
R("The wallet belongs to John. Lucy found the wallet in the garden.","The wallet","The wallet which Lucy found in the garden belongs to John.","The wallet that Lucy found in the garden belongs to John.","The wallet Lucy found in the garden belongs to John."),
R("The food was delicious. David cooked the food.","The food","The food which David cooked was delicious.","The food that David cooked was delicious.","The food David cooked was delicious."),
R("The car was stolen. My father gave me the car.","The car","The car which my father gave me was stolen.","The car that my father gave me was stolen.","The car my father gave me was stolen.")]
bt4=[R("She is a woman. I told you about her.","She is","She is a woman about whom I told you."),R("I'll give you an address. You should write to it.","I'll give","I'll give you an address to which you should write."),
R("The picture is beautiful. She was looking at it.","The picture","The picture at which she was looking is beautiful."),R("The movie is fantastic. They are talking about it.","The movie","The movie about which they are talking is fantastic."),
R("The song was interesting. We listened to it last night.","The song","The song to which we listened last night was interesting.")]
bt5=[R("The man who is standing there is a clown.","The man","The man standing there is a clown."),R("The envelope which lies on the table has no stamp on it.","The envelope","The envelope lying on the table has no stamp on it."),
R("My grandmother, who is old and sick, never goes out of the house.","My grandmother,","My grandmother, old and sick, never goes out of the house."),
R("The students don't know how to do the exercise which was given by the teacher yesterday.","The students","The students don't know how to do the exercise given by the teacher yesterday."),
R("The diagrams which were made by young Faraday were sent to Sir Humphry Davy at the end of 1812.","The diagrams","The diagrams made by young Faraday were sent to Sir Humphry Davy at the end of 1812."),
R("You are the last person who saw her alive.","You are","You are the last person to see her alive."),R("The pilot was the only one who survived the air crash.","The pilot","The pilot was the only one to survive the air crash."),
R("All students who don't hand in their papers will fail the exam.","All students","All students not handing in their papers will fail the exam."),R("I saw many houses that were destroyed by the storm.","I saw","I saw many houses destroyed by the storm."),
R("He was the second man who was killed in this way.","He was","He was the second man to be killed in this way."),R("Neil Armstrong was the first man who walked on the moon.","Neil Armstrong","Neil Armstrong was the first man to walk on the moon."),
R("The system which is used here is very successful.","The system","The system used here is very successful."),R("John, who teaches my son, is my neighbor.","John,","John, teaching my son, is my neighbor."),
R("He simply loves parties. He is always the first who comes and the last who goes.","He simply","He simply loves parties. He is always the first to come and the last to go."),
R("The Queen Elizabeth is the largest ship which has been built on the Clyde.","The Queen Elizabeth","The Queen Elizabeth is the largest ship to have been built on the Clyde.","The Queen Elizabeth is the largest ship ever built on the Clyde.")]
d={"lesson":"Chuyên đề 15: Mệnh đề quan hệ (Relative Clauses)","description":"who, whom, which, that, whose; where, when, why; giới từ trước đại từ quan hệ; mệnh đề quan hệ rút gọn","pages":"65-71",
"exercises":[
{"id":"BT1","kind":"fill","title":"BT 1. Viết các đại từ quan hệ Who, Whom, Whose, Which, That, Where… vào chỗ trống","instruction":"Điền **who / whom / whose / which / that / where**. Chỗ nào dùng được nhiều từ, gõ một từ đúng là đủ.","items":bt1},
{"id":"BT2","kind":"mcq","title":"BT 2. Chọn đáp án đúng","items":[[q,o,K[i]] for i,(q,o) in enumerate(b2)]},
{"id":"BT3","kind":"rewrite","title":"BT 3. Viết lại các câu dưới đây để tạo thành câu có chứa đại từ quan hệ","instruction":"Nối hai câu bằng **who / whom / which / that / whose**. Bắt đầu bằng phần cho sẵn, gõ phần tiếp theo hoặc cả câu.","items":bt3},
{"id":"BT4","kind":"rewrite","title":"BT 4. Dùng giới từ đặt trước đại từ quan hệ","instruction":"Đưa **giới từ lên trước whom / which** (không dùng that, who sau giới từ).","items":bt4},
{"id":"BT5","kind":"rewrite","title":"BT 5. Viết lại câu mệnh đề quan hệ rút gọn","instruction":"Rút gọn: chủ động → **V-ing**; bị động → **V3/ed**; sau *the first / last / only*, so sánh nhất → **to V**.","items":bt5}],
"notes":["BT1 câu 17 sách in 'had been before' → had seen before","BT2: đổi bớt phương án nhiễu ở câu 2, 3, 5, 10, 11, 12, 21, 22, 23 để chỉ còn một đáp án đúng; câu 2 got broke → got broken; câu 3 family → father; câu 9 has passed → passed","BT2 câu 18 sách lặp câu 16; đổi thành 'He is the boy ___ I met at the party' với D = A & B & C (vẫn giữ đáp án D)","BT3 câu 5 sách in 'performed so many' → so many times; câu 6 'Ly sings folk songs' → those songs","BT5 câu 2 sách in 'envelop' → envelope; câu 4 sửa 'The student don't … exercise which were' → The students … the exercise which was; câu 8 'fail in the exam' → fail the exam"],
"item_notes":{"BT1":{"6":"📝 Sách cho 'who/whom/that'. Giới từ 'with' ở cuối câu nên dùng được who/whom/that (hoặc bỏ).","17":"💡 Sau giới từ (neither **of**) chỉ dùng **whom** (người) / **which** (vật)."},
"BT2":{"9":"💡 which thay cho cả mệnh đề trước (việc Blair đã thi đỗ).","7":"⚠️ Đáp án sách in C (whom). *Freedom* là vật / khái niệm, sau giới từ *for* → **which** (A).","16":"📝 Sách chọn A; *who* cũng đúng nên đáp án đầy đủ là **D (A & C)**.","13":"📝 Sau chỗ trống là động từ *is* → cần đại từ làm chủ ngữ chỉ vật: **which**."},
"BT5":{"13":"📝 Đáp án sách 'John, teaching my son,…'. Câu tự nhiên hơn vẫn là giữ nguyên mệnh đề; ở đây làm theo quy tắc rút gọn chủ động."}},
"alt_ok":{**{k:{"*":"all"} for k in ["BT1","BT4","BT5"]},"BT3":{"*":"all","8":["Zoe bought a new phone yesterday I can use to send and receive messages."]}}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
