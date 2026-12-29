import json,re
def R(q,st,*a): return [q,st,list(a)]
bt1=[R("It/ hard/ Jim/ do/ this/ task.","It","It is hard for Jim to do this task.","It was hard for Jim to do this task."),
R("It/ not/ easy/ me/ pass/ the/ test.","It","It is not easy for me to pass the test.","It isn't easy for me to pass the test.","It was not easy for me to pass the test.","It wasn't easy for me to pass the test."),
R("It/ challenging/ you/ change your/ job/ now.","It","It is challenging for you to change your job now."),
R("Mary/ always/ afraid/ try/ anything/ new.","Mary","Mary is always afraid to try anything new.","Mary is always afraid of trying anything new."),
R("You/ confident/ win/ the/ competition?","Are you","Are you confident to win the competition?","Are you confident of winning the competition?"),
R("My mother/ pleased/ see/ me/ at/ home/ now.","My mother","My mother is pleased to see me at home now."),
R("I/ sorry/ to/ hear/ that/ you/ have/ accident/ last week.","I","I am sorry to hear that you had an accident last week.","I'm sorry to hear that you had an accident last week."),
R("I/ glad/ you/ come/ to/ my/ party.","I","I am glad that you came to my party.","I am glad that you come to my party.","I am glad you came to my party.","I'm glad that you came to my party.","I'm glad you came to my party."),
R("It/ not/ surprising/ Peter/ be/ best/ student/ in/ his/ class.","It","It is not surprising that Peter is the best student in his class.","It isn't surprising that Peter is the best student in his class."),
R("I/ convinced/ Peter/ be/ right.","I","I am convinced that Peter is right.","I'm convinced that Peter is right.","I am convinced Peter is right.")]
raw=[("I <u>sure</u> that <u>you</u> have <u>mistaken</u> my pen <u>for yours</u>.","A","sure → am sure"),
("Peter is <u>not</u> confident <u>presenting</u> his <u>ideas</u> to <u>the class</u>.","B","presenting → to present / about presenting"),
("<u>It</u> is <u>impossible</u> that <u>a fish</u> <u>to climb</u> a tree.","D","to climb → climbs (hoặc: impossible for a fish to climb)"),
("Is it <u>possible</u> <u>for me</u> <u>winning</u> this <u>competition</u>?","C","winning → to win"),
("Mr. Brown <u>was relieved</u> <u>hearing</u> his wife <u>was not injured</u> in <u>the</u> accident.","B","hearing → to hear"),
("Are <u>you</u> certain <u>that</u> he <u>to be</u> the <u>pickpocket</u>?","C","to be → is"),
("Peter <u>astonished</u> <u>that</u> he <u>accidentally</u> found <u>his</u> childhood toy.","A","astonished → was astonished"),
("<u>It</u> is <u>difficult</u> for you <u>pass</u> the test if you <u>don't study</u> hard.","C","pass → to pass"),
("<u>Were</u> they <u>be</u> <u>able to</u> swim <u>across</u> that river?","B","bỏ be: Were they able to…"),
("They <u>don't aware</u> that <u>staying</u> up late <u>is</u> bad <u>for</u> health.","A","don't aware → aren't aware")]
bt2=[]
for q,k,c in raw:
  parts=re.findall(r'<u>(.*?)</u>',q); n=iter('ABCD')
  q2=re.sub(r'(<u>.*?</u>)',lambda m:m.group(1)+' ('+next(n)+')',q)
  bt2.append([q2,parts,k])
bt3=[R("Learning English is not difficult for me.","It is","It is not difficult for me to learn English.","It isn't difficult for me to learn English."),
R("Jim was very confident when he said that he was the best.","Jim was very confident to","Jim was very confident to say that he was the best."),
R("Peter received a letter from his foreign friend yesterday. He was very happy about it.","Peter was very happy to","Peter was very happy to receive a letter from his foreign friend yesterday."),
R("I can't come to your party this weekend, I'm afraid.","I am afraid","I am afraid that I cannot come to your party this weekend.","I am afraid that I can't come to your party this weekend.","I am afraid I can't come to your party this weekend.","I am afraid I cannot come to your party this weekend."),
R("Doing gardening is not as easy as it looks.","It is not","It is not as easy to do gardening as it looks.","It is not as easy as it looks to do gardening."),
R("I had no difficulty in making the last decision.","It was not","It was not difficult for me to make the last decision."),
R("I think Peter is very happy. He has won a lottery.","I think Peter is very happy that","I think Peter is very happy that he has won a lottery."),
R("You were so lucky. You ran into a famous singer.","You were so lucky to","You were so lucky to run into a famous singer.")]
d={"lesson":"Chuyên đề 11: Cấu trúc tính từ (Structures of Adjective)","description":"It + be + adj + (for O) + to V; S + be + adj + to V; S + be + adj + that + mệnh đề","pages":"48-50",
"exercises":[
{"id":"BT1","kind":"rewrite","title":"BT 1. Dựa vào những từ cho trước, viết câu hoàn chỉnh","instruction":"Viết câu hoàn chỉnh từ các từ gợi ý, thêm *be, for, to, that, the…* khi cần. Bắt đầu bằng phần cho sẵn.","items":bt1},
{"id":"BT2","kind":"mcq","title":"BT 2. Khoanh vào lỗi sai trong câu và sửa lại cho đúng","items":bt2},
{"id":"BT3","kind":"rewrite","title":"BT 3. Viết lại câu sao cho nghĩa không đổi","instruction":"Viết lại bằng cấu trúc tính từ, bắt đầu bằng phần cho sẵn. Chỉ cần gõ **phần tiếp theo** (hoặc gõ cả câu).","items":bt3}],
"corrections":{"BT2":{str(i+1):c for i,(_,_,c) in enumerate(raw)}},
"notes":["BT3 câu 7 sách in 'happ' → happy"],
"item_notes":{"BT1":{"2":"⚠️ Đáp án sách in 'easy to me'. Cấu trúc đúng: It is (not) easy **for** me to V.","9":"⚠️ Đáp án sách in 'It is now surprising', đề cho 'not' → It is not surprising…"}}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(bt2[0])
