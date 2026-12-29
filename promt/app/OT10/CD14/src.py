import json
K="A B A C B A A C A A C B D C D".split()
b1=[("Please turn off ___ air-conditioner when you leave ___ room.",["the – the","a – the","a – a","the – a"]),("Jim hasn't found ___ place to stay ___ night.",["the – the","a – the","a – a","the – a"]),
("Can you show me ___ way to ___ post office, please?",["the – the","a – the","a – a","the – a"]),("Mr. Smith is ___ old customer of my store and he is also ___ man.",["the – the","a – an","an – a","the – a"]),
("My brother has bought me ___ beautiful dress as a birthday present.",["the","a","an","Ø"]),("Jim is ___ youngest boy of the family and this year he will go to ___ school.",["the – Ø","a – a","a – the","the – a"]),
("There is a huge gap between ___ rich and ___ poor in this country.",["the – the","a – an","a – the","the – a"]),("Peter was in ___ hospital and yesterday we went to ___ hospital to visit him.",["the – Ø","the – the","Ø – the","the – a"]),
("My sister told me that she had met her old teacher ___ day before.",["the","a","an","Ø"]),("Have you ever gone to ___ prison to visit him?",["the","a","an","Ø"]),
("I didn't think it was ___ expensive restaurant until I checked the menu.",["the","a","an","Ø"]),("Yesterday my teacher told us ___ story about ___ English writer.",["the – the","a – an","a – the","the – a"]),
("Unlike other girls, Mary doesn't like ___ parties and ___ cosmetics.",["the – the","the – Ø","Ø – the","Ø – Ø"]),("Last year I visited ___ village in the Northern part of Vietnam. ___ locals were very friendly.",["the – the","a – an","a – the","the – Ø"]),
("Job hunters always seek for people with ___ experience.",["the","a","an","Ø"])]
X="x/Ø/-"
def g(a): return X if a=='Ø' else a
raw=[("My sister often goes to ___ church by ___ bus.","Ø Ø"),("Mel's mother is in ___ hospital, so we went to visit her last night.","Ø/the"),
("Rita is studying ___ English and ___ Maths this semester.","Ø Ø"),("Do you know ___ man who is waiting for the bus over there?","the"),
("Please give me ___ cup of ___ coffee with ___ cream and ___ sugar.","a Ø Ø Ø"),("___ big books which are on ___ table are for my history class.","the the"),
("My ___ car is four years old, and it still runs well.","Ø"),("There are only ___ few seats for tonight's musical.","a"),
("___ chair that you are sitting in is broken.","the"),("The Civil War was fought in ___ United States between 1861 and 1865.","the"),
("We went by ___ train to the west of England.","Ø"),("___ people who live in ___ Scotland are called the Scots.","the Ø"),
("This house is very nice. Has it got ___ garden?","a"),("There isn't ___ airport near where I live. ___ nearest airport is 70 miles away.","an the"),
("___ deaf are unable to hear anything.","the"),("___ tea is produced in Thai Nguyen.","Ø"),
("I wish today were on ___ Sunday.","Ø/a"),("I often have ___ breakfast at 6:00 am and ___ lunch at 11:00 am.","Ø Ø"),
("___ Smiths are going to Halong Bay next summer.","the"),("If I won the lottery, first I would buy ___ piece of land in the country.","a"),
("This morning I bought a newspaper and ___ magazine. ___ newspaper is in my bag but I don't know where I put ___ magazine.","a the the"),("Maria comes from ___ United States. She is ___ American girl.","the an"),
("The boy said: \"___ Moon is bigger than ___ Earth.\"","the the"),("On our trip to ___ Spain, we crossed ___ Atlantic Ocean.","Ø the"),
("Rita plays ___ violin and her sister plays ___ guitar.","the the"),("___ farmers who are working hard on their land almost get nothing for their lifetime.","the"),
("When do you hope to go to ___ university?","Ø"),("He is ___ one-eyed man.","a"),("There is ___ useful method of learning English.","a"),
("She is ___ nurse, so her work is to take care of ___ sick.","a the"),("Summer is ___ warmest season but ___ summer of 1971 was unusually cool.","the the"),
("___ blind are ___ people who can't see anything.","the the"),("There is ___ onion left in the fridge.","an"),("My hometown is on the bank of ___ Hong river.","the"),
("There are billions of stars in ___ space.","Ø/the"),("Did you watch \"Titanic\" on ___ television or at ___ cinema?","Ø/the the"),
("After ___ lunch, we went for a walk by ___ sea.","Ø the"),("Peru is ___ country in South America. ___ capital is Lima.","a the"),
("Life is not so easy for ___ unemployed.","the"),("A man and a woman were standing outside my house. ___ man looked English but I think ___ woman was foreign.","the the")]
bt2=[]
for s,a in raw:
  parts=a.split(' ')
  bt2.append([s,[ '/'.join(g(x) for x in p.split('/')) for p in parts]])
d={"lesson":"Chuyên đề 14: Mạo từ (Articles)","description":"Cách dùng a / an / the và các trường hợp không dùng mạo từ","pages":"62-64",
"exercises":[
{"id":"BT1","kind":"mcq","title":"BT 1. Khoanh vào đáp án đúng","items":[[q,o,K[i]] for i,(q,o) in enumerate(b1)]},
{"id":"BT2","kind":"fill","title":"BT 2. Điền các mạo từ a, an, the hoặc Ø vào chỗ trống","instruction":"Điền **a, an, the**. Nếu **không cần mạo từ**, gõ **x** (hoặc Ø).","items":bt2}],
"notes":["BT1 câu 2 sách thiếu từ 'stay': place to stay ___ night","BT2 câu 18 sách in '11:00 pm' cho bữa trưa → 11:00 am"],
"item_notes":{"BT2":{"22":"⚠️ Đáp án sách in 'the – a'. American bắt đầu bằng nguyên âm → **an** American girl.",
"36":"⚠️ Đáp án sách in 'the – the'. Thành ngữ: **on television** (không mạo từ), **at the cinema**. Vẫn chấp nhận 'the'.",
"35":"📝 Sách cho 'the'. 'In space' (vũ trụ) thường không có mạo từ; cả hai được chấp nhận.",
"2":"📝 'In hospital' (đang nằm viện, Anh-Anh) không cần mạo từ; Anh-Mỹ hay dùng 'in the hospital'."}}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(bt2[4],bt2[34])
