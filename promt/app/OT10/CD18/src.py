import json
r1=[("A number of books ___ on the table.","is/are","are"),("The number of students in this class ___ limited to thirty.","is/are","is"),("Each boy in this class ___ his own notebook.","has/have","has"),
("Everybody ___ a good time.","has/have","has"),("No one ___ eager to be examined first.","is/are","is"),("Bread and butter ___ all he asked for.","is/are","is"),
("A fever, a loss of wealth, a loss of friends ___ at the moment untold loss.","seems/seem","seems"),("The boxes of candy ___ on the table.","is/are","are"),("Most of the members ___ happy.","is/are","are"),
("Neither of the answers ___ correct.","is/are","is"),("Half of the students ___ looking out.","is/are","are"),("Some of the sugar ___ spilt on the floor.","was/were","was"),
("The result of Dr. Noll's experiments ___ published in a scientific journal.","was/were","was"),("There ___ plenty of time.","is/are","is"),("There ___ a lot of lakes.","is/are","are"),
("Not only John but also his brothers ___ to blame.","is/are","are"),("The girl, as well as the boys, ___ learnt to ride.","has/have","has"),("The bat together with the ball ___ stolen.","was/were","was"),
("Either your key or my key ___ missing.","is/are","is"),("Here ___ bread and the dictionary.","is/are","is"),("Here ___ bread and butter for breakfast.","is/are","is"),
("Three fourths of the wall ___ painted.","is/are","is"),("Two times two ___ four.","makes/make","makes"),("\"The Three Musketeers\" ___ written by Alexandre Dumas.","is/are","is"),
("Washing the dishes ___ the children's job.","is/are","is"),("The police ___ coming. I've already called them.","is/are","are"),("Japanese ___ very difficult for English speakers to learn.","is/are","is"),
("The Japanese ___ a long and interesting history.","has/have","have"),("The poor ___ helped by government programs.","is/are","are"),("Economics ___ my favourite subject.","is/are","is")]
bt1=[[q,o.split('/'),"AB"[o.split('/').index(a)]] for q,o,a in r1]
K="B A A A A C A D B A A B A A D A B A A B B A B A B".split()
b2=[("The magazines on the table ___ for you.",["is","are","was taken","has been taken"]),("Everybody ___ on time for class.",["is","are","were","have been"]),("There ___ some money on the table.",["is","are","were","have been"]),
("This information about taxes ___ helpful.",["is","are","were","have been"]),("Tomatoes ___ lots of sunshine to grow.",["need","needs","is needing","are needing"]),("The people next door ___ hiking every weekend in the summer.",["have gone","are going","go","goes"]),
("My father and mother ___ for the same company.",["work","works","has worked","is going to work"]),("Most of the mountain peaks in the Himalayan range ___ with snow the year round.",["cover","covers","is covered","are covered"]),
("The United States of America ___ of fifty separate states.",["consist","consists","is consisting","are consisting"]),("Two hours ___ too long to wait, don't you think?",["is","are","were","have been"]),
("A lot of Brazilians ___ Spanish.",["speak and understand","speaks and understands","speaks and understand","speak and understands"]),("Why ___ the police standing over there?",["is","are","was","were"]),
("Geography ___ fascinating. Mathematics ___ fascinating.",["is – is","is – are","are – is","are – are"]),("The most common name for dogs in the United States ___ \"Roger\".",["is","are","were","have been"]),
("Several theories on this subject ___.",["is proposed","was proposed","has been proposed","have been proposed"]),("Mr. Robbins, accompanied by his wife and children, ___ tonight.",["arrives","arriving","have arrived","are arriving"]),
("Writing many letters ___ her happy.",["make","makes","have made","are making"]),("The number of days in a week ___ seven.",["is","are","was","has been"]),("Seventy dollars ___ too much to pay for that shirt.",["is","are","were","have been"]),
("A number of students ___ to the class picnic.",["is going","are going","has gone","was going"]),("Either John or his wife ___ breakfast each morning.",["make","makes","is making","are making"]),
("The majority of students ___ him to be innocent.",["believe","believes","is believing","are believing"]),("The crowd at the basketball game ___ wild with excitement.",["is","were","was","has been"]),
("The young ___ the future in their hands.",["have","has","are having","is having"]),("The picture of the soldiers ___ back many memories.",["bring","brings","have brought","has brought"])]
d={"lesson":"Chuyên đề 18: Sự hòa hợp giữa chủ ngữ và động từ (Subject – Verb Agreement)","description":"Khi nào động từ chia số ít, số nhiều: danh từ không đếm được, each/every, a number of / the number of, as well as, either…or, the + adj, danh từ tập hợp","pages":"81-84",
"exercises":[
{"id":"BT1","kind":"mcq","title":"BT 1. Chọn dạng đúng của động từ trong ngoặc","instruction":"Xác định **chủ ngữ thật** (bỏ qua cụm *of…, as well as…, together with…*) rồi chọn **số ít** hay **số nhiều**.","items":bt1},
{"id":"BT2","kind":"mcq","title":"BT 2. Chọn đáp án đúng","items":[[q,o,K[i]] for i,(q,o) in enumerate(b2)]}],
"notes":["BT1 câu 13 thêm 'experiments'; câu 29 'program' → programs; câu 30 sách in 'Economics is favourite subjects' → my favourite subject","BT2 câu 8 phương án D sách in 'are coved' → are covered","BT2 câu 23 sách in 'will with excitement' → wild","BT2 câu 24 'hand' → hands","BT2 câu 15, 16 đổi phương án A / C để chỉ còn một đáp án đúng"],
"item_notes":{"BT2":{"8":"⚠️ Đáp án sách in C (is covered). *Most of + N số nhiều (peaks)* → động từ **số nhiều**: **are covered** (D).","23":"📝 *crowd* là danh từ tập hợp: nói về từng người → **were**; nói về cả đám đông → *was*. Sách chọn B."},
"BT1":{"7":"📝 Sách chọn *seems*: ba cụm danh từ được coi là một chuỗi chỉ chung một nỗi mất mát. Nếu coi là ba thứ riêng thì dùng *seem*.","20":"📝 Sau *Here / There*, động từ thường hòa hợp với danh từ **gần nhất** (bread) → is. Trong văn nói, *are* cũng có thể gặp."}}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
