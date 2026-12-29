import json
r=[("You broke the window, ___?","didn't you"),("I wish I went swimming, ___?","may I"),("He plays the guitar badly, ___?","doesn't he"),("I am not stupid, ___?","am I"),
("There is a cat sitting on the chair, ___?","isn't there"),("She doesn't come here, ___?","does she"),("Tom can help her, ___?","can't he"),("There are 4 people in my family, ___?","aren't there"),
("It seems that this river is polluted, ___?","isn't it/doesn't it"),("You don't know Jack Smith, ___?","do you"),("Hai can play the piano, ___?","can't he"),("I'm your friend, ___?","aren't I"),
("She thought that Jim loved her, ___?","didn't she"),("Everything is OK, ___?","isn't it"),("Nobody called on the phone, ___?","did they"),("They couldn't understand him, ___?","could they"),
("You go to school today, ___?","don't you"),("She doesn't eat meat, ___?","does she"),("There wasn't enough time, ___?","was there"),("No salt is allowed, ___?","is it"),
("Neither of them complained, ___?","did they"),("Let's sing karaoke, ___?","shall we"),("Turn on the light, ___?","will you/won't you/would you/can you/could you"),("He has helped nobody, ___?","has he"),
("The children won't want to go to bed early, ___?","will they"),("The movie received several Oscars, ___?","didn't it"),("Mary seldom wears her dress, ___?","does she"),("Tom and Jerry can't live in peace, ___?","can they"),
("The John family used to live in Liverpool, ___?","didn't they"),("Mr Bao said that we should use solar energy, ___?","didn't he")]
bt1=[[q,[a]] for q,a in r]
K="B A C B A C B A B A A A A B A B C C A B".split()
b2=[("We should call Rita, ___?",["should we","shouldn't we","shall we","should not we"]),("Monkeys can't sing, ___?",["can they","can it","can't they","can't it"]),("These books aren't yours, ___?",["are these","aren't these","are they","aren't they"]),
("That's Bob's, ___?",["is that","isn't it","isn't that","is it"]),("No one died in the accident, ___?",["did they","didn't they","did he","didn't he"]),("The air-hostess knows the time she has been here, ___?",["does she","isn't it","doesn't she","did she"]),
("This is the second time she's been here, ___?",["isn't this","isn't it","has she","hasn't she"]),("They must do as they are told, ___?",["mustn't they","must they","are they","aren't they"]),
("He hardly has anything nowadays, ___?",["hasn't she","does he","doesn't he","does she"]),("You've never been in Italy, ___?",["have you","haven't you","been you","had you"]),
("Sally turned in her report, ___?",["didn't she","did she","hadn't she","hasn't she"]),("He arrived late, ___?",["didn't he","did he","hadn't he","had he"]),("Andrew isn't sleeping, ___?",["is he","isn't he","was he","wasn't he"]),
("You have a ticket to the game, ___?",["have you","don't you","haven't they","do you"]),("Tom knows Alice, ___?",["doesn't he","is he","does he","isn't he"]),("Come into the kitchen, ___?",["do you","will you","won't you","B and C"]),
("Everybody likes beauty, ___?",["doesn't he","do they","don't they","does he"]),("Peter never comes to class late, ___?",["doesn't he","doesn't Peter","does he","does Peter"]),
("I'm going to see my grandparents in HCM City next week, ___?",["aren't I","am I not","are you","A and B"]),("Your baby is very lovely, ___?",["is he","isn't he","is it","aren't you"])]
d={"lesson":"Chuyên đề 19: Câu hỏi đuôi (Tag Questions)","description":"Cách thành lập câu hỏi đuôi và các trường hợp đặc biệt: I am, Let's, mệnh lệnh, everyone/nothing, never/seldom, had better, used to","pages":"85-87",
"exercises":[
{"id":"BT1","kind":"fill","title":"BT 1. Viết các câu hỏi đuôi sau","instruction":"Gõ **trợ động từ (+ n't) + đại từ**, ví dụ: *didn't you*, *is it*. Viết tắt phủ định (*isn't, can't*).","items":bt1},
{"id":"BT2","kind":"mcq","title":"BT 2. Chọn đáp án đúng nhất","items":[[q,o,K[i]] for i,(q,o) in enumerate(b2)]}],
"notes":["BT2 câu 4 sách in 'Bod's' → Bob's; câu 11 thêm 'in' (turned in her report) và đổi phương án D trùng A thành 'hasn't she'"],
"item_notes":{"BT1":{"4":"⚠️ Đáp án sách in 'are I'. *I am not…* → đuôi **am I**; chỉ *I am…* (khẳng định) mới dùng **aren't I**.","7":"📝 Sách in 'cannot he'; câu hỏi đuôi phủ định luôn viết tắt: **can't he**.","24":"⚠️ Đáp án sách in 'hasn't he'. *nobody* mang nghĩa phủ định → đuôi **khẳng định**: has he.","23":"💡 Câu mệnh lệnh → *will you* (cũng dùng *won't you, would you, can you, could you*)."},
"BT2":{"18":"⚠️ Đáp án sách in D (does Peter). Đuôi luôn dùng **đại từ**: *never* phủ định → **does he** (C).","9":"📝 Sách in phương án *has he*. Với *has* là động từ thường (có), đuôi chuẩn là **does he** → đã sửa phương án B.","14":"💡 *have* (có) là động từ thường → đuôi **don't you** (Anh-Anh đôi khi dùng *haven't you*).","20":"💡 Với *baby*, đề quy ước dùng **he**; nếu không rõ giới tính có thể dùng *it*.","16":"📝 Câu mệnh lệnh dùng được cả *will you* và *won't you*; sách chọn B."}},
"alt_ok":{"BT1":{"*":"all"}}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
