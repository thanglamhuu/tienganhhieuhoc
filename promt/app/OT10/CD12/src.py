import json
bt1=[("Have you heard ___ news about the accident on the main road?","any"),("It is a pity that I don't have ___ camera now.","a/any"),("My brother likes ___ modern music.","some"),
("I realized that ___ strange man was following me.","a"),("Would you like ___ cup of coffee?","a"),("There is ___ glimmer of hope that Mary will recover from her illness.","a"),
("I don't have ___ pets. I wish I had one.","any"),("I think ___ black dress is not suitable for you.","a"),("Jim has made ___ good impression on his new co-workers.","a"),
("It was ___ great honor to receive the reward.","a"),("Mary claimed that she didn't have ___ unique talents.","any"),("I don't want ___ more vegetables.","any"),
("___ people find it difficult to learn a foreign language.","some/Some"),("David doesn't have ___ expectations of his future career.","any")]
bt1=[[s,[a]] for s,a in bt1]; bt1.insert(13,["There aren't ___ oranges left in the fridge so we decided to go shopping for ___.",["any","some"]])
b2=[("He doesn't have ___ money.","many","much","B"),("I would like ___ salt on my vegetables.","a few","a little","B"),("There are ___ boys than girls in this class.","less","fewer","B"),
("I don't want ___ eggs but I want ___ cheese.",None,None,None),("They have given ___ time on training.","a large number of","a great deal of","B"),("They went from one shop to ___.","another","other","A"),
("The mixture looks rather dry. Maybe you should add ___ water.","a little","little","A"),("He has two bookstores. One is in Thac Mo. ___ is in Phuoc Binh.","The other","Another","A"),
("He bought ___ furniture for her new apartment which she has bought recently.","much","many","A"),("Peter has spent ___ time and money on stamp collecting.","a great deal of","a large number of","A"),
("Both men ___ interested in this job in the interview yesterday.","was","were","B"),("There are four books on the table. ___ has a different colour.","Each","All","A"),
("___ restaurant is expensive.","Neither","None","A"),("Did you take ___ photographs when you were on holiday?","any","some","A"),("The news has ___ important information.","many","plenty of","B"),
("He drank ___ wine last night and gets sick now.","too many","too much","B"),("___ my students are familiar with this kind of school activities.","Most","Most of","B"),
("The Olympic Games are held ___ four years.","every","many","A"),("He had so ___ things to do.","a lot of","many","B"),("With only ___ hope, Harry didn't know how to keep going another day.","a few","a little","B")]
bt2=[]
for q,a,b,k in b2:
  if a is None: bt2.append([q,["any / some","some / any","some / some","any / any"],"A"])
  else: bt2.append([q,[a,b],k])
K="D B A D B B A C D B D D B D C".split()
b3=[("There was hardly ___ money left in the bank account.",["no more","some","no","any"]),("She spent ___ her free time watching TV.",["a few","most of","a lot","most"]),
("Unfortunately, we've made ___.",["little progress","a few progresses","little progresses","few progress"]),("___ students in our class is 45.",["A large amount of","A lot of","A number of","The number of"]),
("The two cars for sale were in poor condition, so I didn't buy ___.",["neither of them","either of them","each of them","none of them"]),("If you book in advance, you will ___ certainly have a better table at our restaurant.",["mostly","almost","most","the most"]),
("Our village had ___ money available for education that the schools had to close.",["so little","such little","so much","such much"]),("___ of transportation has given someone the idea for a new type of toy.",["Mostly forms","Most every form","Almost every form","Almost forms"]),
("Peter has been studying for almost three years and he will have his degree and return to his country in ___ six months.",["others","the other","other","another"]),("There is too ___ bad news on TV tonight.",["many","much","a few","a little"]),
("They asked me a lot of questions, ___ I couldn't answer.",["much of which","both of them","neither of which","most of which"]),("All the boys are good at cooking, but ___ is as good as the girls.",["either","neither","every","none"]),
("I had a red pen but I seem to have lost it; I think I'd better buy ___ one.",["the other","another","others","the"]),("He bought three shirts; one for him and ___ for his children.",["others","the other","another","the others"]),
("In the United States, ___ the states but Hawaii is an island.",["all of","neither of","none of","no of"])]
WB=["heads","bowl","glass","kilos","handful","cloves","slice","pitchers","carton","pinch"]
bt4=[("My father rarely has a ___ of bread for breakfast.","slice"),("Would you like a ___ of beer?","glass"),("We need to buy some ___ of rice.","kilos"),
("Jane is making some ___ of lemonade for the party.","pitchers"),("I asked my mother for another ___ of soup.","bowl"),("My grandmother often gives me a ___ of home-made cookies every week.","carton"),
("Can you help me crush some ___ of garlic?","cloves"),("You might need more than a ___ of cherry tomatoes to make salad.","handful"),("Can you go to the supermarket and buy some ___ of cabbage?","heads"),
("A ___ of salt is enough. If you put more, the soup will be too salty.","pinch")]
d={"lesson":"Chuyên đề 12: Từ chỉ định lượng (Quantifiers)","description":"many/much, few/little, some/any, all/both, none/neither, most/most of, each/every, other/another và lượng từ đồ ăn","pages":"51-55",
"exercises":[
{"id":"BT1","kind":"fill","title":"BT 1. Điền \"a, an, some, any\" vào chỗ trống","instruction":"Điền **a, an, some** hoặc **any**.","items":bt1},
{"id":"BT2","kind":"mcq","title":"BT 2. Chọn lượng từ phù hợp cho các câu sau","items":bt2},
{"id":"BT3","kind":"mcq","title":"BT 3. Chọn đáp án đúng","items":[[q,o,K[i]] for i,(q,o) in enumerate(b3)]},
{"id":"BT4","kind":"fill","title":"BT 4. Hoàn thành câu với các từ chỉ định lượng đồ ăn","instruction":"Chọn từ trong khung để điền.","wordBank":WB,"items":[[s,[a]] for s,a in bt4]}],
"notes":["BT4 câu 1 sách in 'a of' → a ___ of; câu 5 'Tasked' → I asked; câu 6 'give' → gives; câu 10 'too salt' → too salty; BT3 câu 9 'this degree' → his degree"],
"item_notes":{"BT1":{"2":"📝 Sách cho 'any'. Với danh từ đếm được số ít (camera) dùng **a** tự nhiên hơn; cả hai đều được chấp nhận."}}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
