import json
def R(q,start,*a): return [q,start,list(a)]
bt1=[R("Mary types letters in the office.","Letters","Letters are typed in the office by Mary.","Letters are typed by Mary in the office."),
R("His father will help you tomorrow.","You","You will be helped by his father tomorrow."),
R("Peter broke this bottle.","This bottle","This bottle was broken by Peter."),
R("They are learning English in the room.","English","English is being learnt in the room.","English is being learned in the room."),
R("No one had told me about it.","I","I had not been told about it.","I hadn't been told about it."),
R("The chief engineer was instructing all the workers of the plan.","All the workers of the plan","All the workers of the plan were being instructed by the chief engineer."),
R("Somebody has taken some of my books away.","Some of my books","Some of my books have been taken away."),
R("They have provided the victims with food and clothing.","The victims","The victims have been provided with food and clothing."),
R("People speak English in almost every corner of the world.","English","English is spoken in almost every corner of the world."),
R("You mustn't use this machine after 5:30 p.m.","This machine","This machine mustn't be used after 5:30 p.m.","This machine must not be used after 5:30 p.m."),
R("Will you invite her to your wedding party?","Will she","Will she be invited to your wedding party?"),
R("Did the teacher give some exercises?","Were","Were some exercises given by the teacher?"),
R("Is she making big cakes for the party?","Are","Are big cakes being made for the party?"),
R("Must we finish the test before ten?","Must","Must the test be finished before ten?"),
R("Have you finished your homework?","Has","Has your homework been finished?"),
R("Where do people speak English?","Where","Where is English spoken?"),
R("Who are they keeping in the kitchen?","Who","Who is being kept in the kitchen?"),
R("What time will Tom finish this English test?","What time","What time will this English test be finished by Tom?"),
R("How can they open this safe?","How","How can this safe be opened?"),
R("How did the police find the lost man?","How","How was the lost man found by the police?")]
b2=[("Some people believe that 13 is an unlucky number.","It is believed that 13 is an unlucky number.","13 is believed to be an unlucky number."),
("They say that John is the brightest student in class.","It is said that John is the brightest student in class.","John is said to be the brightest student in class."),
("I knew that they had told him of the meeting.","It was known that they had told him of the meeting.","They were known to have told him of the meeting."),
("They declared that she won the competition.","It was declared that she won the competition.","She was declared to have won the competition.|She was declared to win the competition."),
("They rumored the man was still living.","It was rumored that the man was still living.","The man was rumored to be still living.|The man was rumored to be living."),
("They reported that the troops were coming.","It was reported that the troops were coming.","The troops were reported to be coming."),
("People rumored that there was a ghost in that house.","It was rumored that there was a ghost in that house.","There was rumored to be a ghost in that house."),
("They claimed that everything they said was true.","It was claimed that everything they said was true.","Everything they said was claimed to be true."),
("They don't think that this camera costs that much.","It isn't thought that this camera costs that much.|It is not thought that this camera costs that much.","This camera isn't thought to cost that much.|This camera is not thought to cost that much."),
("People didn't expect that the building collapsed after the storm.","It wasn't expected that the building collapsed after the storm.|It was not expected that the building collapsed after the storm.","The building wasn't expected to collapse after the storm.|The building was not expected to collapse after the storm.|The building wasn't expected to have collapsed after the storm.")]
bt2=[]
for q,a1,a2 in b2:
  bt2.append(R(q+" (Cách 1)","It",*a1.split('|')))
  s2=a2.split('|'); st=s2[0].split(' was ')[0].split(' were ')[0].split(' is ')[0].split(" isn't ")[0].split(" wasn't ")[0]
  bt2.append(R(q+" (Cách 2)",st,*s2))
bt3=[R("They have her tell the story again.","They have","They have the story told again by her.","They have the story told again."),
R("John gets his sister to clean his shirt.","John gets","John gets his shirt cleaned by his sister.","John gets his shirt cleaned."),
R("Anne had had a friend type her composition.","Anne had had","Anne had had her composition typed by a friend."),
R("Rick will have a barber cut his hair.","Rick will have","Rick will have his hair cut by a barber.","Rick will have his hair cut."),
R("I will get the dressmaker to make a new dress.","I will get","I will get a new dress made by the dressmaker."),
R("He had a mechanic repair his car.","He had","He had his car repaired by a mechanic.","He had his car repaired."),
R("She often gets the technician to maintain the heater.","She often gets","She often gets the heater maintained by the technician."),
R("They had the police arrest the shoplifter.","They had","They had the shoplifter arrested by the police."),
R("Are you going to have the shoemaker repair your shoes?","Are you going to have","Are you going to have your shoes repaired by the shoemaker?"),
R("I must have the dentist check my teeth.","I must have","I must have my teeth checked by the dentist.","I must have my teeth checked.")]
K="C B B A B C D C D D C A B A C B A C C B".split()
bt4=[("We can't go along here because the road ___.",["is repairing","is repaired","is being repaired","repairs"]),
("The story I've just read ___ Agatha Christie.",["was written","was written by","was written from","wrote by"]),
("I'm going to go out and ___.",["have cut my hair","have my hair cut","cut my hair","my hair be cut"]),
("Something funny ___ in class yesterday.",["happened","was happened","happens","is happened"]),
("Some film stars ___ difficult to work with.",["are said be","are said to be","say to be","said to be"]),
("Today, many serious childhood diseases ___ by early immunization.",["are preventing","can prevent","can be prevented","prevent"]),
("Do you get your heating ___ every year?",["checking","check","be checked","checked"]),
("All bottles ___ before transportation.",["frozen","was frozen","were frozen","are froze"]),
("The telephone ___ by Alexander Graham Bell.",["is invented","is inventing","invented","was invented"]),
("They've already ___, sir. They're on your desk.",["typed","been being typed","being typed","been typed"]),
("Sarah is wearing a blouse. It ___ of cotton.",["be made","are made","is made","made"]),
("They had a boy ___ that yesterday.",["done","to do","did","do"]),
("We got our mail ___ yesterday.",["been delivered","delivered","delivering","to deliver"]),
("Mr. Wilson is ___ as Willie to his friends.",["known","knew","is known","know"]),
("Have you ___ by a dog?",["bite","ever been bit","ever been bitten","bit"]),
("The room is being ___ at the moment.",["was cleaned","cleaned","cleaning","clean"]),
("It ___ that the strike will end soon.",["is expected","was expected","are expected","expected"]),
("It is ___ that many people are homeless after the floods.",["was reported","reports","reported","reporting"]),
("He was said ___ this building.",["designing","to have designed","to design","designed"]),
("Parrots and crows ___ the most intelligent birds.",["were considering","are considered","was considered","considered"])]
d={"lesson":"Chuyên đề 9: Câu bị động (Passive Voice)","description":"Công thức bị động theo thì, bị động với động từ chỉ ý kiến (It is said…), bị động nhờ vả (have/get sth done)","pages":"40-45",
"exercises":[
{"id":"BT1","kind":"rewrite","title":"BT 1. Chuyển các câu sau thành câu bị động","instruction":"Chuyển sang câu bị động, bắt đầu bằng phần cho sẵn. Chỉ cần gõ **phần tiếp theo** (hoặc gõ cả câu). Có thể bỏ *by + người* nếu chủ ngữ là they, people, someone…","items":bt1},
{"id":"BT2","kind":"rewrite","title":"BT 2. Chuyển các câu với động từ tường thuật sang câu bị động (2 cách)","instruction":"Mỗi câu viết **2 cách**: Cách 1 bắt đầu bằng **It + be + V3 + that…**; Cách 2 bắt đầu bằng chủ ngữ của mệnh đề sau + **be + V3 + to V / to have V3**.","items":bt2},
{"id":"BT3","kind":"rewrite","title":"BT 3. Chuyển các câu sau thành câu bị động chỉ sự nhờ vả","instruction":"Dùng **have / get + sth + V3 (+ by sb)**. Bắt đầu bằng phần cho sẵn.","items":bt3},
{"id":"BT4","kind":"mcq","title":"BT 4. Chọn đáp án đúng","items":[[q,o,K[i]] for i,(q,o) in enumerate(bt4)]}],
"notes":["BT2: mỗi câu tách thành 2 câu Cách 1 / Cách 2","BT4 câu 9 sách in 'The telephones' → The telephone; câu 14 'his friend' → his friends"],
"item_notes":{"BT1":{"6":"⚠️ Đáp án sách in 'were been instructed'. Câu gốc ở quá khứ tiếp diễn → were **being** instructed."},
"BT4":{"4":"⚠️ Sách in đáp án B (was happened). Đáp án đúng là A: happen là nội động từ, không dùng ở bị động."}}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
for x in bt2[:4]: print(x[0][-12:],'|',x[1])
