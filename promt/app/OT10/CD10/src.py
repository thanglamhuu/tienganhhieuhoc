import json
bt1=[("My father suggested that I ___ an English course this year.",["took","take"],"B"),("My brother suggested ___ cards while waiting for our mother.",["playing","to play"],"A"),
("The doctor suggests that Jim ___ more exercises to keep fit.",["do","does"],"A"),("Mr. Brown suggests that his son ___ his homework before hanging out with friends.",["doing","do"],"B"),
("Jane suggested ___ a party next week.",["should hold","holding"],"B"),("Peter suggested that I ___ my sandals into rain boots because it was raining outside.",["changed","change"],"B"),
("The mayor suggested that there ___ more trees along the main roads.",["should be","was"],"A"),("I suggested ___ part in the competition because of the huge prize.",["we took","taking"],"B"),
("Does Mr. Brown suggest that Peter ___ to school on his own?",["goes","go"],"B"),("My professor suggested that I ___ that course for the next semester.",["shouldn't choose","not choose"],"A")]
bt2=[("They suggest that you (keep) ___ working hard to achieve your goal.","should keep/keep"),("Peter suggested that Jane (not spend) ___ too much time on computer.","should not spend/shouldn't spend/not spend"),
("My friend suggested (not take) ___ the dog for a walk as it was snowing outside.","not taking"),("The bookseller suggests his customer (buy) ___ the newly released book of a famous author.","should buy/buy"),
("My teacher suggests that we (use) ___ paperback dictionary to look up new words instead of using online dictionary.","should use/use"),("It is suggested that children (learn) ___ a foreign language at an early age.","should learn/learn"),
("The tour guide suggested that we (try) ___ the local specialties.","should try/try"),("My classmates suggest (throw) ___ a party to celebrate the Teacher's Day.","throwing"),
("The instructor suggested that Jane (pay) ___ more attention to his instruction.","should pay/pay")]
bt2=[[s,[a]] for s,a in bt2]+[["Jim suggested (play) ___ the piano and (sing) ___ along.",["playing","singing"]]]
WB=["get","play","hold","visit","buy","go","rewrite","travel","pay","carry"]
bt3=[("My foreign friend suggested ___ sightseeing in the suburbs this weekend.","going"),("Mrs. Brown suggested ___ the most famous tourist attractions in Vietnam this summer holiday.","visiting"),
("My mom suggested that I ___ back my energy after studying hard by going shopping.","should get/get"),("Peter suggested that I ___ my children some bracelets as souvenirs after my business trip to China.","should buy/buy"),
("Mary suggested that we ___ to the South of Vietnam this summer.","should travel/travel"),("Did the teacher suggest that we ___ a project on preserving wonders of Vietnam?","should carry out/carry out"),
("Peter suggests ___ a small party to celebrate his friend's birthday tomorrow.","holding"),("My uncle suggested that our family ___ a visit to Huong Pagoda.","should pay/pay"),
("Peter suggests ___ badminton every day after school.","playing"),("The teacher suggested that I should ___ my essay and submit it later.","rewrite")]
def R(q,st,*a): return [q,st,list(a)]
bt4=[R('"Peter should learn English," the teacher said.',"The teacher suggested","The teacher suggested that Peter should learn English.","The teacher suggested that Peter learn English.","The teacher suggested Peter should learn English."),
R('"It\'s a good idea that you take a rest from work," my sister said to me.',"My sister suggested","My sister suggested that I should take a rest from work.","My sister suggested that I take a rest from work.","My sister suggested I should take a rest from work.","My sister suggested taking a rest from work."),
R('"How about going to the sea this weekend?" Tom asked.',"Tom suggested","Tom suggested going to the sea this weekend.","Tom suggested that we should go to the sea this weekend."),
R('"Jim, you should never play truant again," Jane said.',"Jane suggested","Jane suggested that Jim should never play truant again.","Jane suggested that Jim never play truant again."),
R('"Why don\'t we go out and enjoy the weather?" my mom said.',"My mom suggested","My mom suggested going out and enjoying the weather.","My mom suggested that we should go out and enjoy the weather."),
R('"If you visit Hanoi, you should go to Hoan Kiem Lake," my friend told me.',"My friend suggested","My friend suggested that I should go to Hoan Kiem Lake if I visited Hanoi.","My friend suggested that I go to Hoan Kiem Lake if I visited Hanoi."),
R('"Jane, why don\'t you finish your homework before going out?" Jane\'s mother said.',"Jane's mother suggested","Jane's mother suggested that she should finish her homework before going out.","Jane's mother suggested that she finish her homework before going out.","Jane's mother suggested that Jane should finish her homework before going out."),
R('"Let\'s work out the solution together!" Peter says.',"Peter suggests","Peter suggests working out the solution together.","Peter suggests that we should work out the solution together."),
R('"What about having dinner together?" my neighbor asked.',"My neighbor suggested","My neighbor suggested having dinner together.","My neighbor suggested that we should have dinner together."),
R("My father advised me to take any opportunities that I had.","My father suggested","My father suggested that I should take any opportunities that I had.","My father suggested that I take any opportunities that I had.")]
d={"lesson":"Chuyên đề 10: Cách dùng Suggest","description":"suggest + V-ing và suggest (that) + S + (should) + V nguyên mẫu","pages":"46-47",
"exercises":[
{"id":"BT1","kind":"mcq","title":"BT 1. Khoanh tròn đáp án đúng","items":[list(x) for x in bt1]},
{"id":"BT2","kind":"fill","title":"BT 2. Cho dạng đúng của động từ trong ngoặc","instruction":"**suggest + V-ing** hoặc **suggest (that) + S + (should) + V nguyên mẫu**. Có thể gõ kèm *should*.","items":bt2},
{"id":"BT3","kind":"fill","title":"BT 3. Hoàn thành những câu sau với dạng đúng của động từ cho sẵn","instruction":"Chọn động từ trong khung và chia cho đúng (V-ing hoặc (should) + V).","wordBank":WB,"items":[[s,[a]] for s,a in bt3]},
{"id":"BT4","kind":"rewrite","title":"BT 4. Viết lại các câu sau với từ \"suggest\"","instruction":"Viết lại bằng **suggest**, bắt đầu bằng phần cho sẵn. Chỉ cần gõ **phần tiếp theo** (hoặc gõ cả câu).","items":bt4}],
"notes":["BT2 câu 3 sách in 'showing' → snowing; BT3 câu 4 'Chinese' → China, câu 10 'àn' → and"],
"item_notes":{"BT1":{"8":"⚠️ Đáp án sách in 'take care'. Câu hỏi chọn giữa 'we took / taking' → đúng là taking (suggest + V-ing).",
"10":"📝 Cả 'shouldn't choose' và 'not choose' đều đúng ngữ pháp (should có thể lược bỏ). Sách chọn shouldn't choose."},
"BT2":{"9":"⚠️ Đáp án sách in 'paying'. Có 'that Jane' phía sau → (should) pay.","2":"⚠️ Đáp án sách có 'doesn't spend', không đúng: sau suggest that dùng (should) not + V."},
"BT4":{"2":"⚠️ Đáp án sách in 'suggested you'. Câu nói với 'me' → đổi thành I.","7":"⚠️ Đáp án sách in '(should) finished'. Sau should / suggest that dùng V nguyên mẫu: finish."}}}
json.dump(d,open('de.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
