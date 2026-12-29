import json
T={"N":"N/noun/n","V":"V/verb/v","ADJ":"ADJ/adjective/adj/a","ADV":"ADV/adverb/adv","VN":"V/verb/v/N/noun/n","NV":"N/noun/n/V/verb/v"}
g=[("beauty N","beautify V","beautiful ADJ","beautifully ADV"),("reasonable ADJ","reason N","reasonably ADV"),("industry N","industrial ADJ","industrialize V","industrious ADJ"),
("comfort NV","comfortable ADJ","comfortably ADV"),("invite V","invitation N"),("care VN","careful ADJ","careless ADJ","carefully ADV"),("health N","healthy ADJ"),
("disappointment N","disappoint V","disappointing ADJ","disappointed ADJ"),("nation N","national ADJ","nationalize V","nationality N"),("act VN","action N","activity N","active ADJ"),
("lazy ADJ","laziness N","lazily ADV"),("education N","educate V","educated ADJ","educative ADJ","educational ADJ"),("success N","succeed V","successful ADJ","successfully ADV"),
("pollute V","pollution N","pollutant N","polluted ADJ"),("decide V","decision N","decisive ADJ"),("achieve V","achiever N","achievement N","achievable ADJ"),
("destroy V","destructive ADJ","destructor N","destruction N"),("will VN","willing ADJ","willingness N","willingly ADV"),("obey V","obedience N","obedient ADJ","obediently ADV"),
("able ADJ","ability N","disable V","disability N")]
bt1=[[", ".join(f"{w.split()[0]} (___)" for w in grp),[T[w.split()[1]] for w in grp]] for grp in g]
K="B C A C B A B B C B B B C C B B B B B B C C B B C B B A B B C C B B B B B D B B".split()
b2=[("Faraday made many ___ in the field of physics and chemistry.",["discover","discoveries","discovered","discovering"]),("Faraday was an ___ in Davy's laboratory.",["assistance","assist","assistant","assisted"]),
("The generator is one of Faraday's most important ___.",["achievements","achievement","achieve","achieving"]),("We will ___ our English vocabulary if we read English books every day.",["rich","richness","enrich","richly"]),
("You study very well. It's ___ that you will fail the exam.",["possible","impossible","possibility","impossibility"]),("Lan always shares her ___ with me.",["sadness","sad","sadly","unsad"]),
("These children have the ___ to imitate animals' voices.",["able","ability","disable","disability"]),("Money doesn't bring ___ to man.",["happy","happiness","happily","unhappy"]),
("Good students aren't ___ intelligent students.",["necessary","necessity","necessarily","unnecessary"]),("I don't believe what he has just said. It is ___.",["reason","unreasonable","reasonably","reasoning"]),
("The teacher does everything in order to ___ her students.",["courage","encourage","encouragement","encouraged"]),("Please decide what you want to do. You must make a ___.",["decide","decision","decisive","decisively"]),
("As an ___, Mr. Pike is very worried about the increase in juvenile delinquency.",["educate","education","educator","educative"]),("The Minister of Education and Training appeared on TV last night to ___ his new policy.",["public","publicly","publicize","publicizing"]),
("He is interested in the ___ of old buildings.",["preserve","preservation","preservative","preserved"]),("He has very high ___ of his only son.",["expect","expectations","expected","expectedly"]),
("Farmers need to ___ crops.",["rotation","rotate","rotational","rotationally"]),("He doesn't have a job. He is ___.",["employed","unemployed","employer","employee"]),
("We have to ___ the natural resources of our country.",["conservational","conserve","conserved","conservation"]),("The industrial ___ will lead to the country's prosperity.",["develop","development","developing","developed"]),
("Forests must be managed ___.",["careless","careful","carefully","care"]),("The little boy felt very ___ because his parents did not let him go with them.",["disappoint","disappointment","disappointed","disappointing"]),
("Your new dress makes you more ___.",["beauty","beautiful","beautify","beautifully"]),("There are a lot of ___ differences in England.",["region","regional","regionally","regions"]),
("The surgeons tried their best to save his life, but unfortunately the operation was ___.",["success","successful","unsuccessful","successfully"]),("___ waste is one of the causes of air pollution.",["Industrialization","Industrial","Industry","Industrious"]),
("Mount Vesuvius is an ___ volcano.",["act","active","action","activity"]),("He has been very interested in doing research on ___ since he was at high school.",["biology","biological","biologist","biologically"]),
("You are old enough to take ___ for what you have done.",["responsible","responsibility","responsibly","irresponsible"]),("The interviews with parents showed that the vast majority were ___ of teachers.",["support","supportive","supporter","supporting"]),
("For ___ reasons, passengers are requested not to leave any luggage unattended.",["secure","securely","security","securing"]),("We are impressed by his ___ to help us with the hard mission.",["will","willing","willingness","willingly"]),
("The more ___ and positive you look, the better you will feel.",["confide","confident","confidently","confidence"]),("Many Vietnamese people ___ their lives for the revolutionary cause of the nation.",["sacrifice","sacrificed","sacrificial","sacrificially"]),
("What could be more ___ than a wedding on a tropical island?",["romance","romantic","romanticize","romanticism"]),("Though their performance was not perfect yet, the students held the audience's ___ until the end.",["attentive","attention","attentively","attentional"]),
("Both Asian and Western students seem ___ about how to answer the questionnaire of the survey.",["confusedly","confused","confusing","confusion"]),("She was ___ unaware of the embarrassing situation due to her different cultural background.",["complete","completed","completing","completely"]),
("What is more important to you, intelligence or ___?",["attraction","attractiveness","attractive","attract"]),("Children who are isolated and lonely seem to have poor language and ___.",["communicator","communication","communicative","communicate"])]
d={"lesson":"Chuyên đề 21: Cấu tạo của từ (Word Form)","description":"Hậu tố tạo danh từ, động từ, tính từ, trạng từ và vị trí của từ loại trong câu","pages":"92-97",
"exercises":[
{"id":"BT1","kind":"fill","title":"BT 1. Xác định dạng của những từ sau","instruction":"Gõ **N** (danh từ), **V** (động từ), **ADJ** (tính từ) hoặc **ADV** (trạng từ). Dựa vào **hậu tố** (-tion, -ful, -ly…).","items":bt1},
{"id":"BT2","kind":"mcq","title":"BT 2. Chọn đáp án đúng","instruction":"Xác định chỗ trống cần **danh từ, động từ, tính từ hay trạng từ** (xem bảng vị trí từ loại) rồi chọn từ có hậu tố phù hợp.","items":[[q,o,K[i]] for i,(q,o) in enumerate(b2)]}],
"notes":["BT2 câu 7 voice → voices; câu 13 'increasing of' → increase in; câu 14 'Minister of the Education' → Minister of Education; câu 16 expectation → expectations (hợp với 'very high'); câu 25 D 'sucsessfully' → successfully; câu 27 Vesurius → Vesuvius"],
"item_notes":{"BT2":{"31":"⚠️ Đáp án sách in A (secure). Cụm cố định: **for security reasons** (vì lí do an ninh) → C."},
"BT1":{"6":"💡 *care* vừa là động từ vừa là danh từ; *will, act, comfort* cũng vậy. Gõ một trong hai đều đúng."}},
"alt_ok":{}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(bt1[0])
