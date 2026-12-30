from mv import *

U = 6  # Unit 1 của sách Movers 2

# ================= LISTENING =================
L1 = """
Girl: Look, Mr Cage. I took this photo at the shopping centre. || Chú Cage ơi, chú xem này. Cháu chụp bức ảnh này ở trung tâm mua sắm.
Man: That's a nice photo. Who's that woman in front of the bookshop? || Ảnh đẹp đấy. Người phụ nữ đứng trước hiệu sách là ai thế?
Girl: That's my Aunt Clare. || Đó là cô Clare của cháu ạ.
Man: I like her purple hat! || Chú thích chiếc mũ màu tím của cô ấy!
Girl: Me too! It's so pretty! || Cháu cũng thích! Mũ xinh quá!
# One
Man: What has that boy got in his hands? A toy kangaroo? || Bạn trai kia cầm gì trong tay thế? Chuột túi đồ chơi à?
Girl: Yes. That's my cousin. He's called Fred. || Vâng. Đó là em họ của cháu. Em ấy tên là Fred.
Man: Why is he standing outside the cinema? || Sao em ấy lại đứng ngoài rạp chiếu phim?
Girl: He's with his dad. They're buying tickets for a film. || Em ấy đi với bố. Hai bố con đang mua vé xem phim ạ.
Man: Oh, I see. || À, chú hiểu rồi.
# Two
Man: I know the woman in the café. || Chú biết người phụ nữ trong quán cà phê.
Girl: The woman drinking a milkshake? || Cô đang uống sữa lắc ạ?
Man: Yes. She lives near my house. Her name's Sally. || Ừ. Cô ấy sống gần nhà chú. Cô ấy tên là Sally.
Girl: I like her curly hair. || Cháu thích mái tóc xoăn của cô ấy.
Man: Yes, it's nice. || Ừ, tóc đẹp thật.
# Three
Man: Who's the tall woman? In the supermarket. || Người phụ nữ cao cao kia là ai? Ở trong siêu thị ấy.
Girl: You mean the one holding a bottle of lemonade? || Ý chú là cô đang cầm chai nước chanh ạ?
Man: Yes, in the red skirt. || Ừ, cô mặc chân váy đỏ.
Girl: Her name is Jane. She's my dance teacher. || Cô ấy tên là Jane. Cô ấy là cô giáo dạy nhảy của cháu.
Man: Ah yes! That's right. || À, đúng rồi!
# Four
Man: Is that girl your friend? || Bạn gái kia là bạn của cháu à?
Girl: Which girl? || Bạn nào ạ?
Man: The blonde one. She's holding some cake. || Bạn tóc vàng ấy. Bạn ấy đang cầm miếng bánh.
Girl: Oh, yes. Lemon cake. || À, vâng. Bánh chanh ạ.
Man: I think it is, yes. || Ừ, chú cũng nghĩ thế.
Girl: That girl's name is Zoe. She goes to my school. || Bạn ấy tên là Zoe. Bạn ấy học cùng trường với cháu.
# Five
Man: Look at that boy! || Cháu nhìn bạn trai kia kìa!
Girl: Where? || Ở đâu ạ?
Man: He's near the lift. He's carrying a box. || Bạn ấy ở gần thang máy. Bạn ấy đang ôm một cái hộp.
Girl: Oh, that's my cousin Charlie. He bought a present for his friend's birthday next week. || À, đó là Charlie, anh họ của cháu. Anh ấy mua quà cho sinh nhật bạn vào tuần tới.
Man: Well, that was a busy day at the shopping centre! || Chà, hôm ấy ở trung tâm mua sắm đông vui thật!
"""
part1 = label_task(U, 3, 0, (0.6, 0.3, 0.4, 1.9), ['Sally', 'Fred', 'Jack', 'Jane', 'Zoe', 'Charlie', 'Clare'], [
    (79.6, 95.3, 'Clare', "The woman in front of the bookshop, with a purple hat.\nNgười phụ nữ đội mũ tím, đứng trước hiệu sách.", 'VD'),
    (50.3, 41.3, 'Fred', "a toy kangaroo in his hands, outside the cinema = cầm chuột túi đồ chơi, đứng ngoài rạp chiếu phim."),
    (8, 52, 'Sally', "the woman in the café drinking a milkshake, curly hair = người phụ nữ tóc xoăn đang uống sữa lắc trong quán cà phê."),
    (35.8, 76.3, 'Jane', "holding a bottle of lemonade, in the red skirt = cầm chai nước chanh, mặc chân váy đỏ."),
    (48.9, 74.5, 'Zoe', "the blonde girl holding some cake = bạn gái tóc vàng đang cầm miếng bánh."),
    (64, 88.7, 'Charlie', "near the lift, carrying a box = ở gần thang máy, đang ôm hộp quà. Bạn trai tóc đen bên cạnh không cầm gì nên không phải Charlie."),
    (36.8, 41.3, '', ''), (54.5, 94.9, '', ''), (93, 95.3, '', '')], L1)

L2 = """
Man: Hello, what's the matter? || Chào cháu, có chuyện gì thế?
Girl: Hello, Doctor. I'm Vicky and this is my brother Jim. He has a terrible stomach-ache. || Cháu chào bác sĩ. Cháu là Vicky, còn đây là Jim, em trai cháu. Em ấy bị đau bụng dữ lắm ạ.
Man: Don't worry. I'll do my best to help. || Đừng lo. Bác sẽ cố hết sức để giúp.
Girl: Thank you, Doctor. || Cháu cảm ơn bác sĩ.
# One
Man: First, I need your address. Where do you live? || Trước hết, bác cần địa chỉ của các cháu. Các cháu sống ở đâu?
Girl: In Forest Road. || Ở đường Forest ạ.
Man: Forest Road. Is that F-O-R-E-S-T? || Đường Forest. Đánh vần là F-O-R-E-S-T phải không?
Girl: Yes, that's right. || Vâng, đúng rồi ạ.
# Two
Man: All right. And what's your house number? || Được rồi. Thế số nhà của cháu là bao nhiêu?
Girl: It's number 43. || Số 43 ạ.
Man: 43. Thank you. And your parents? Do they know you're here? || 43. Cảm ơn cháu. Còn bố mẹ cháu? Bố mẹ có biết các cháu ở đây không?
Girl: Yes, Doctor. They're coming now. || Có ạ, thưa bác sĩ. Bố mẹ cháu đang đến.
Man: OK, that's great. || Ừ, thế thì tốt.
# Three
Girl: Doctor, can Jim play football tomorrow? || Bác sĩ ơi, ngày mai Jim đá bóng được không ạ?
Man: No. He can't do any sports for another three days. || Không. Trong ba ngày nữa em ấy chưa được chơi thể thao.
Girl: Oh, I see. || Ồ, cháu hiểu rồi.
Man: I'm sorry, but Jim really must get better first. || Tiếc quá, nhưng Jim phải khỏe lại đã.
Girl: It's OK, we understand, Doctor. || Không sao ạ, chúng cháu hiểu, thưa bác sĩ.
# Four
Girl: So can Jim play again next week? || Vậy tuần sau Jim chơi lại được không ạ?
Man: Yes, I think that's all right. Why? || Được, bác nghĩ là được. Sao thế cháu?
Girl: He has a football game on Thursday afternoon. || Chiều thứ Năm em ấy có trận bóng đá ạ.
Man: That's OK. He can play then. || Được chứ. Lúc đó em ấy chơi được rồi.
Girl: That's great! It's a big game for the school. || Tuyệt quá! Đó là trận đấu quan trọng của trường ạ.
# Five
Girl: Doctor, when can my mum and dad take Jim home? || Bác sĩ ơi, khi nào bố mẹ cháu đưa Jim về nhà được ạ?
Man: In the afternoon. At two. I need to see why he's sick first. || Buổi chiều. Lúc hai giờ. Bác cần xem vì sao em ấy bị ốm đã.
Girl: Great! Thank you, Doctor. || Tuyệt quá! Cháu cảm ơn bác sĩ.
Man: It's OK. I'm happy to help. || Không có gì. Bác rất vui được giúp các cháu.
"""
part2 = gaps('Part 2. Listen and write.', '**Going to the hospital**\n\nNghe rồi viết một từ hoặc một số vào mỗi chỗ trống.\n\n*Ví dụ: Jim came to hospital because he has a: **stomach-ache***', [
    ('Jim lives: in [gap] Road', [(['Forest'], 'Bác sĩ đánh vần F-O-R-E-S-T. Forest: khu rừng.')], 'Nghe bác sĩ đánh vần từng chữ cái.', 'Jim sống ở đường …'),
    ("Jim's house number: [gap]", [(['43', 'forty-three', 'forty three'], "It's number 43: số nhà 43.")], 'Câu trả lời là một con số.', 'Số nhà của Jim'),
    ("Can't play football for: [gap] days", [(['3', 'three'], "He can't do any sports for another three days: ba ngày nữa chưa được chơi thể thao.")], 'Nghe xem bác sĩ nói Jim phải nghỉ chơi thể thao mấy ngày.', 'Không được đá bóng trong … ngày'),
    ('Has a game on: [gap] afternoon', [(['Thursday'], 'He has a football game on Thursday afternoon: trận bóng vào chiều thứ Năm.')], 'Một ngày trong tuần. Nhớ viết hoa chữ cái đầu.', 'Có trận đấu vào chiều …'),
    ('Can go home: at [gap]', [(['2', 'two', "2 o'clock", "two o'clock", '2 pm', '2pm', '2 p.m.', 'two pm', '2:00', '2.00'], 'In the afternoon. At two: hai giờ chiều.')], 'Câu trả lời là giờ trong ngày.', 'Được về nhà lúc …')],
    imageUrl=pic(U, 'l2', 4, 0, (1, 1, 1, 71.8)), audioUrl=audio(U, 2), transcript=script(L2))

L3 = """
Woman: Hello, Charlie. What did you do today? || Chào Charlie. Hôm nay cháu làm gì?
Boy: Hi, Aunt Sally. I went to the park to fly my kite. I always go there when it's windy. I love watching the kite go up in the sky above the trees. It's a fantastic hobby! || Cháu chào cô Sally. Cháu ra công viên thả diều ạ. Hôm nào có gió cháu cũng ra đó. Cháu thích ngắm con diều bay lên trời, cao hơn cả ngọn cây. Đó là một sở thích tuyệt vời!
# sun
Woman: What about when it's sunny? I go to the swimming pool. How about you? || Thế còn khi trời nắng? Cô thì đi bể bơi. Còn cháu?
Boy: That's nice, but I like roller skating best when it's hot outside. I think being in the water all day is a little boring! Skating around the park is more exciting. || Hay ạ, nhưng khi trời nóng cháu thích trượt patin nhất. Cháu thấy ở dưới nước cả ngày hơi chán! Trượt patin quanh công viên thú vị hơn.
Woman: Oh, OK! || Ồ, ra vậy!
# clouds
Boy: I really like cloudy days. || Cháu rất thích những ngày nhiều mây.
Woman: Do you? I don't. They're too grey! || Thế à? Cô thì không. Trời xám xịt quá!
Boy: But they're good for football! When there are clouds in the sky, you don't get hot and tired running in the field. This means I can score lots of goals, and that makes me very happy! || Nhưng những ngày đó đá bóng rất tốt ạ! Khi trời có mây, mình chạy trên sân không bị nóng và mệt. Thế là cháu ghi được nhiều bàn thắng, và cháu vui lắm!
Woman: Oh, really? || Ồ, thật à?
# snow
Woman: It snows a lot here. What do you do then? || Ở đây tuyết rơi nhiều. Lúc đó cháu làm gì?
Boy: Not much. || Cũng không làm gì nhiều ạ.
Woman: What do you mean? || Ý cháu là sao?
Boy: I don't like being out in cold weather. My dad always asks me to go for long walks with him in the mountains, but I never go! So, I play board games inside the house. || Cháu không thích ở ngoài trời lạnh. Bố cháu lúc nào cũng rủ cháu đi bộ đường dài trên núi, nhưng cháu chẳng bao giờ đi! Thế nên cháu chơi cờ bàn trong nhà.
# ice
Woman: What about when there's ice outside? It's the best weather for ice skating! || Thế còn khi ngoài trời đóng băng? Thời tiết đó trượt băng là tuyệt nhất!
Boy: No, not in our town. || Không ạ, ở thị trấn mình thì không.
Woman: Why not? || Sao lại không?
Boy: The lake here is too dangerous for that. That's why I play music when the weather is like that. I'm learning to play the guitar, and I've got a great teacher. She says I can be very good with practice. || Hồ ở đây quá nguy hiểm để trượt băng. Vì vậy khi thời tiết như thế cháu chơi nhạc. Cháu đang học đàn ghi-ta, và cô giáo của cháu rất giỏi. Cô nói nếu luyện tập thì cháu sẽ chơi rất hay.
# rain
Boy: But I like it when it rains. || Nhưng cháu thích khi trời mưa.
Woman: You do? || Thế à?
Boy: Yes. It's the best weather for reading. Last Friday, someone gave me a book about how to make model planes. That's what I'm reading now. It's brilliant. || Vâng. Trời mưa mà đọc sách là thích nhất. Thứ Sáu tuần trước có người tặng cháu một quyển sách dạy làm mô hình máy bay. Bây giờ cháu đang đọc quyển đó. Sách hay tuyệt.
Woman: That's great. || Hay quá.
"""
weather = [('wind', 'C', "I always go there to fly my kite when it's windy: trời có gió thì thả diều."),
           ('snow', 'G', 'I play board games inside the house: chơi cờ bàn trong nhà. Đi bộ trên núi là việc bố rủ nhưng Charlie không đi.'),
           ('sun', 'A', 'I like roller skating best when it\'s hot outside: thích trượt patin nhất. Đi bể bơi là sở thích của cô Sally.'),
           ('rain', 'D', "It's the best weather for reading: trời mưa thì đọc sách."),
           ('ice', 'E', "I play music… I'm learning to play the guitar: chơi đàn ghi-ta. Charlie không trượt băng vì hồ ở đây nguy hiểm."),
           ('clouds', 'H', "They're good for football: ngày nhiều mây thì đá bóng.")]
Lp = {n: pic(U, f'l3_{n}', 5, i, (2, 2, 2, 2)) for i, (n, _, _) in enumerate(weather)}
Lo = [pic(U, f'l3_{c}', 6, i, (1, 1, 1, 1)) for i, c in enumerate('ABCDEFGH')]
part3 = section('picture_match', 'Part 3. Listen and write a letter in each box.',
                '**Charlie is telling his Aunt Sally about the weather and about his hobbies. Which hobby does Charlie do in each kind of weather?**\n\nCharlie kể cho cô Sally nghe về thời tiết và sở thích của mình. Nghe rồi chạm vào từng kiểu thời tiết và chọn tranh sở thích Charlie làm khi đó.',
                [dict(id=n, question=n, imageUrl=Lp[n], answer=a, explanation=e, **({'isExample': True} if n == 'wind' else {})) for n, a, e in weather],
                pictureOptions=[dict(id=c, imageUrl=Lo[i]) for i, c in enumerate('ABCDEFGH')], audioUrl=audio(U, 3), transcript=script(L3))

L4 = """
# What time is it now?
Woman: You're very quiet, Lily? Is everything all right? || Sao con im lặng thế, Lily? Mọi chuyện ổn chứ?
Girl: Well, I asked Julia to come at 4, but it's 5 o'clock now, and she isn't here. || Con hẹn Julia đến lúc 4 giờ, mà bây giờ là 5 giờ rồi bạn ấy vẫn chưa đến.
Woman: No, Lily. The clock in the living room doesn't work. Look – it's 3 o'clock. || Không phải đâu, Lily. Đồng hồ ở phòng khách bị hỏng rồi. Con nhìn này, mới 3 giờ thôi.
Girl: Oh, that's OK then. || Ồ, thế thì không sao ạ.
# One. What's wrong with Peter today?
Boy: I think I'm sick. || Hình như tớ bị ốm rồi.
Girl: What's the matter, Peter? Do you have a temperature? || Cậu sao thế, Peter? Cậu có bị sốt không?
Boy: No, I don't think so, but I'm not well today. || Không, tớ nghĩ là không, nhưng hôm nay tớ không khỏe.
Girl: Maybe you have a cold. || Có thể cậu bị cảm lạnh.
Boy: I don't know, but I've got a terrible headache. || Tớ không biết, nhưng tớ đau đầu kinh khủng.
# Two. What did Zoe have for lunch today?
Boy: So what did you have for lunch today, Zoe? || Trưa nay cậu ăn gì, Zoe?
Girl: Mum made me a sandwich but I wasn't very hungry. I gave it to Clare. || Mẹ làm bánh mì kẹp cho tớ nhưng tớ không đói lắm. Tớ đưa cho Clare rồi.
Boy: And what did you eat? || Thế cậu ăn gì?
Girl: I had some of Clare's pasta salad. She didn't want it all. || Tớ ăn một ít sa-lát mì Ý của Clare. Bạn ấy không ăn hết.
Boy: Well, I had pancakes! They were fantastic. || Còn tớ ăn bánh kếp! Ngon tuyệt.
# Three. Who is Jane's mum?
Boy: I thought your mum was here, Jane. || Tớ tưởng mẹ cậu ở đây, Jane.
Girl: She was, but she went home. || Lúc nãy mẹ tớ ở đây, nhưng mẹ về nhà rồi.
Boy: Did she have a yellow coat on? || Mẹ cậu mặc áo khoác vàng phải không?
Girl: No. She had a red sweater and a brown scarf. || Không. Mẹ tớ mặc áo len đỏ và quàng khăn nâu.
Boy: Oh, yes, I saw her at the corner! || À, đúng rồi, tớ thấy cô ấy ở góc phố!
# Four. What did Paul bring to class?
Man: All right, children. Let's talk about your favourite things. Paul, what did you bring? || Nào các em. Chúng ta cùng nói về những thứ các em yêu thích nhé. Paul, em mang gì đến?
Boy: Well, I love music. My dad is in a band and he plays the guitar, but I couldn't bring that with me. || Em rất thích âm nhạc ạ. Bố em ở trong một ban nhạc và bố chơi ghi-ta, nhưng em không mang đàn theo được.
Man: No, of course not. || Ừ, tất nhiên rồi.
Boy: So, I brought my favourite song with me. It's on this CD. || Nên em mang bài hát em thích nhất. Bài hát ở trong đĩa CD này ạ.
Man: That's great. Let's listen to it on the laptop now! || Hay quá. Chúng ta cùng nghe trên máy tính xách tay nhé!
# Five. What did Jim do last year?
Boy: I was at the beach yesterday. I swam and played in the sea all day. || Hôm qua tớ ở bãi biển. Tớ bơi và chơi dưới biển cả ngày.
Girl: That's great, Jim. I went to the zoo with my dad. || Thích thế, Jim. Tớ đi sở thú với bố.
Boy: Wow! What did you see? || Ôi! Cậu thấy những gì?
Girl: Lots of animals. My favourite was a big brown bear. || Nhiều con vật lắm. Tớ thích nhất là một con gấu nâu to.
Boy: Cool! I like bears, too. We went on a trip to a forest last year and I saw a huge bear. || Tuyệt! Tớ cũng thích gấu. Năm ngoái nhà tớ đi chơi trong rừng và tớ thấy một con gấu khổng lồ.
"""
def tick(qs):
    out = []
    for k, (page, first, q, vi, key, why) in enumerate(qs):
        out.append(dict(id=f'k{k}', question=q, translation=vi, answer=key, explanation=why,
                        pictureOptions=[dict(id=c, imageUrl=pic(U, f'l4_{k}{c}', page, first + i, (1, 1, 1, 1))) for i, c in enumerate('ABC')],
                        **({'isExample': True} if k == 0 else {})))
    return out
part4 = section('picture_choice', 'Part 4. Listen and tick the box.', 'Nghe từng đoạn hội thoại rồi chọn tranh đúng.', tick([
    (7, 0, 'What time is it now?', 'Bây giờ là mấy giờ?', 'A', ''),
    (7, 3, "What's wrong with Peter today?", 'Hôm nay Peter bị làm sao?', 'C', "I've got a terrible headache: bạn ấy đau đầu. Peter nghĩ mình không sốt, còn cảm lạnh chỉ là bạn gái đoán."),
    (7, 6, 'What did Zoe have for lunch today?', 'Trưa nay Zoe ăn gì?', 'A', "I had some of Clare's pasta salad: Zoe ăn sa-lát mì Ý. Bánh mì kẹp thì cho Clare, còn bánh kếp là của bạn trai."),
    (8, 0, "Who is Jane's mum?", 'Ai là mẹ của Jane?', 'B', 'She had a red sweater and a brown scarf: áo len đỏ và khăn nâu. Không phải áo khoác vàng, và phải có khăn.'),
    (8, 3, 'What did Paul bring to class?', 'Paul mang gì đến lớp?', 'C', "It's on this CD: Paul mang đĩa CD. Đàn ghi-ta thì không mang được, máy tính xách tay chỉ dùng để nghe nhạc."),
    (8, 6, 'What did Jim do last year?', 'Năm ngoái Jim làm gì?', 'A', 'We went on a trip to a forest last year: năm ngoái đi vào rừng. Đi biển là hôm qua, còn đi sở thú là bạn gái.')]),
    audioUrl=audio(U, 4), transcript=script(L4))

L5 = """
Man: Would you like to colour this picture of the zoo now? || Bây giờ cháu có muốn tô màu bức tranh sở thú này không?
Boy: Yes. Oh, look at all the animals. That boy has a parrot above his head. || Có ạ. Ôi, nhiều con vật quá. Bạn trai kia có con vẹt ở trên đầu.
Man: That's right. And his dad is taking a picture. Can you colour the camera, please? || Đúng rồi. Còn bố bạn ấy đang chụp ảnh. Cháu tô chiếc máy ảnh nhé?
Boy: OK. || Vâng ạ.
Man: Let's make it purple. || Mình tô nó màu tím nhé.
# One
Man: Now, I'd like you to colour a parrot. || Bây giờ cháu tô một con vẹt nhé.
Boy: There are lots of parrots. Which one? || Có nhiều vẹt lắm. Con nào ạ?
Man: The one flying over the boy's head. || Con đang bay trên đầu bạn trai ấy.
Boy: I see it. || Cháu thấy rồi.
Man: OK. Make it blue, please. || Được rồi. Cháu tô màu xanh dương nhé.
# Two
Boy: Can I colour a penguin now? || Giờ cháu tô chim cánh cụt được không ạ?
Man: All right. Colour the penguin near the parrots. || Được. Cháu tô con chim cánh cụt ở gần mấy con vẹt.
Boy: Can I colour it black? || Cháu tô màu đen được không ạ?
Man: Yes. That's a good idea. || Được. Ý hay đấy.
Boy: Thanks. || Cháu cảm ơn chú.
# Three
Boy: That kangaroo is so beautiful. || Con chuột túi kia đẹp quá.
Man: Yes, you're right. But I'd like you to colour some of the parrots' cage now. || Ừ, cháu nói đúng. Nhưng bây giờ chú muốn cháu tô một phần lồng vẹt.
Boy: All of it? || Tô cả cái lồng ạ?
Man: No, only the top. Make it green. || Không, chỉ phần nóc thôi. Cháu tô màu xanh lá cây nhé.
Boy: OK. || Vâng ạ.
# Four
Man: All right. Now, I'd like you to colour the boy's T-shirt. || Được rồi. Bây giờ cháu tô chiếc áo phông của bạn trai nhé.
Boy: OK. Can I make it yellow? || Vâng. Cháu tô màu vàng được không ạ?
Man: Well, that's a nice colour but I'd like you to make it grey. || Màu đó đẹp, nhưng chú muốn cháu tô màu xám.
Boy: Really? OK. || Thế ạ? Vâng.
# Five
Man: Would you like to do some writing, too? || Cháu có muốn viết chữ nữa không?
Boy: OK. What shall I write? || Có ạ. Cháu viết gì ạ?
Man: Write the word 'Lunch' on the bag beside the boy? || Cháu viết từ "Lunch" lên chiếc túi bên cạnh bạn trai nhé?
Boy: OK, I see it. || Vâng, cháu thấy rồi.
Man: Thank you. That's great. || Cảm ơn cháu. Đẹp lắm.
"""
part5 = colour_task(U, 9, 0, [
    dict(isExample=True, answer='purple', x=68, y=56, r=6, explanation=''),
    dict(answer='blue', x=35, y=45.5, r=6.5, areas=[[
        (30.3,36.5),(29,38),(28,39.5),(27.8,41),(28.2,42.7),(29,44.2),(30,45.4),(31.3,46.5),(31.9,47),(32,47.8),(32.6,48.6),(33.3,49.1),(34.2,49.5),(35.7,49.7),
        (36.2,50.8),(36.7,51),(36.4,49.9),(37.4,50.3),(37.2,51.3),(38,51.5),(37.9,50.2),(39,51),(40.3,52.2),(41.5,53.2),(42.6,53.8),(42,52.4),(41,51.2),(40,50),(38.8,48.9),(37,47.6),(36.3,47),
        (38,46.9),(39.6,46.7),(39.2,45.8),(40.5,45.9),(41.4,45.5),(42,45.1),(43,44.8),(43,44.5),(42.5,44.2),(43.5,43.9),(44.4,43.4),(44.4,42.8),(41.8,42.6),(43.2,41.9),(44.6,40.4),(43,41),(41.5,41.4),
        (43,40.4),(44,38.7),(42.5,39.5),(42.5,38.7),(43.4,37.2),(43,36.8),(42,37.6),(40.5,39.4),(39,41.1),(37.5,42.6),(36,43.5),(34.8,44.4),(34.4,44.8),(34.1,43.6),(33.4,43),(33.9,42.8),(33.1,42.7),
        (34.5,41.4),(34,40.8),(33,41.3),(32.5,41),(31.9,41.7),(31.4,42.8),(31,43.5),(30.6,41.8),(30.2,41.3),(29.9,41.3),(29.9,39.6),(29.5,39.6),(29.1,39.9),(29.3,39),(29.8,38),(30.8,36.6)]],
        explanation="the parrot flying over the boy's head: con vẹt bay trên đầu bạn trai, không phải các con trong lồng."),
    dict(answer='black', x=77, y=40, r=7, areas=[
        [(70.1,33.7),(71.5,33.1),(73,32.4),(74,32.4),(75.3,33),(77,34.4),(78,35.7),(79.5,37.2),(81,38.5),(82.5,39.8),(83.6,41.2),(84.3,42.4),(70.7,42.6),(70.3,42),(70.6,41),(71.5,39.7),(72.8,38.2),(73.3,37),(73,35.8),(72.4,34.8),(71.7,34.2)],
        [(71.6,43.3),(71.2,44.5),(71.4,45.6),(71.9,46.2),(72.7,46.8),(72.5,43.3)],
        [(72.7,43.3),(75.3,43.3),(75.5,47.5),(74.7,47.5),(72.8,46.9)],
        [(76.3,43.3),(79.5,43.3),(79.7,46.4),(78,47.1),(76.6,47.5)],
        [(80.6,43.2),(82.8,43.2),(83.4,44.8),(83.4,46),(83,47.2),(82,48.1),(81,48.5),(80.8,48)],
        [(81,48.6),(81.9,48.8),(82.9,49.9),(82.8,50.5),(82.2,50.4),(81.7,49.6),(81,50.3)]],
        explanation='the penguin near the parrots: con chim cánh cụt to đứng ngay cạnh lồng vẹt, không phải mấy con ở xa.'),
    dict(answer='green', x=54.5, y=10, r=9, areas=[[
        (40.4,15.4),(41,13),(42.5,11),(44.5,9),(47.5,7.3),(50,6.2),(50.2,5.6),(52.2,4.8),(52.2,4.3),(53.4,3.8),(53.6,1.8),(54.1,1.7),(54.3,3.8),(55.5,4.6),(57.3,5.1),(58.1,5.9),(60.5,6.9),(63,8.4),(65.5,10.4),(67.5,12.8),(68.9,15.9),
        (69.2,16.4),(70,16.7),(69.2,17.4),(69,16.6),(66,15.4),(62,14.6),(58,14.1),(54,13.9),(50,14.1),(46,14.7),(43,15.4),(40.4,16.3),(40.3,17.1),(39.2,16.9)]],
        explanation="only the top of the parrots' cage: chỉ tô phần nóc lồng vẹt."),
    dict(answer='grey', x=30.5, y=71.5, r=5, areas=[[
        (25.6,67.4),(26.5,66.7),(28,66),(28.9,65.5),(28.6,65),(29.3,65.1),(32.2,65.7),(32.3,64.9),(33.2,65),(33,65.7),(34,66.6),(34.7,67.5),(34.8,68.7),(35.1,69.4),(33.9,70.1),(33.8,72.5),(34.1,74.2),(34.4,74.6),(34.1,75.9),
        (33.3,77.1),(32.2,77.9),(31,78.1),(29.7,77.8),(28.7,77.2),(28,76.1),(27.7,74),(27.5,71.2),(25.4,70.8),(24.7,70.3),(25.3,69),(25.4,68)]],
        explanation="the boy's T-shirt: áo phông của bạn trai. Bạn nhỏ muốn tô màu vàng nhưng chú bảo tô màu xám (grey)."),
    dict(kind='write', answer='LUNCH', acceptedAnswers=['lunch'], x=40.5, y=80.2, explanation="Write the word 'Lunch' on the bag beside the boy: viết lên chiếc túi bên cạnh bạn trai."),
], L5)

W = word
voc_weather = [
    W('wind', 'gió', '/wɪnd/', 'n.', Lp['wind'], "I fly my kite when it's windy.", 'Cháu thả diều khi trời có gió.'),
    W('snow', 'tuyết', '/snəʊ/', 'n.', Lp['snow'], 'It snows a lot here.', 'Ở đây tuyết rơi nhiều.'),
    W('sun', 'mặt trời, nắng', '/sʌn/', 'n.', Lp['sun'], "What about when it's sunny?", 'Thế còn khi trời nắng?'),
    W('rain', 'mưa', '/reɪn/', 'n.', Lp['rain'], 'I like it when it rains.', 'Cháu thích khi trời mưa.'),
    W('ice', 'băng, nước đá', '/aɪs/', 'n.', Lp['ice'], "What about when there's ice outside?", 'Thế còn khi ngoài trời đóng băng?', 'A2'),
    W('cloud', 'đám mây', '/klaʊd/', 'n.', Lp['clouds'], 'There are clouds in the sky.', 'Trên trời có mây.', 'A2')]
voc_hobbies = [
    W('roller skating', 'trượt patin', '/ˈrəʊlə skeɪtɪŋ/', 'n.', Lo[0], "I like roller skating best when it's hot outside.", 'Khi trời nóng cháu thích trượt patin nhất.', 'A2'),
    W('ice skating', 'trượt băng', '/ˈaɪs skeɪtɪŋ/', 'n.', Lo[1], "It's the best weather for ice skating!", 'Thời tiết này trượt băng là tuyệt nhất!', 'A2'),
    W('kite', 'con diều', '/kaɪt/', 'n.', Lo[2], 'I went to the park to fly my kite.', 'Cháu ra công viên thả diều.', 'A2'),
    W('book', 'quyển sách', '/bʊk/', 'n.', Lo[3], 'Someone gave me a book.', 'Có người tặng cháu một quyển sách.'),
    W('guitar', 'đàn ghi-ta', '/ɡɪˈtɑː/', 'n.', Lo[4], "I'm learning to play the guitar.", 'Cháu đang học chơi đàn ghi-ta.'),
    W('swimming pool', 'bể bơi', '/ˈswɪmɪŋ puːl/', 'n.', Lo[5], 'I go to the swimming pool.', 'Cô đi bể bơi.'),
    W('board game', 'cờ bàn (trò chơi trên bàn cờ)', '/ˈbɔːd ɡeɪm/', 'n.', Lo[6], 'I play board games inside the house.', 'Cháu chơi cờ bàn trong nhà.', 'A2'),
    W('football', 'bóng đá', '/ˈfʊtbɔːl/', 'n.', Lo[7], "They're good for football!", 'Những ngày đó đá bóng rất tốt!')]
listening = lesson('Movers 2 · Unit 1 – Listening (Nghe)', 'Trung tâm mua sắm, đi bệnh viện, thời tiết và sở thích, sở thú', pic(U, 'thumb_l', 3, 0, (0.6, 0.3, 40, 60)),
                   [('Weather – Thời tiết', voc_weather), ('Hobbies – Sở thích', voc_hobbies)], [part1, part2, part3, part4, part5])

# ================= READING & WRITING =================
names1 = ['a laptop', 'a machine', 'a square', 'a farmer', 'a bat', 'a pop star', 'maps', 'sauce']
R1 = {n: pic(U, 'r1_' + n.split()[-1], 10, i, (2, 2, 2, 17)) for i, n in enumerate(names1)}
rw1 = section('picture_match', 'Part 1. Look and read. Choose the correct words.', 'Đọc từng câu, rồi chạm vào tranh có từ đúng. Bấm loa để nghe từ.', [
    dict(id='vd', isExample=True, question='This person lives in the countryside, and he has animals and plants in his fields.', translation='Người này sống ở nông thôn, trên cánh đồng của chú ấy có con vật và cây trồng.', answer='D', explanation=''),
    dict(question='This small animal flies and you can find it in caves.', translation='Con vật nhỏ này biết bay và em có thể thấy nó trong hang động.', hint='Con vật này ngủ ban ngày và bay ra ban đêm.', answer='E', explanation='a bat: con dơi. "flies" = bay, "caves" = hang động.'),
    dict(question='Some people use these to learn how to go from one place to another.', translation='Một số người dùng những thứ này để biết cách đi từ nơi này đến nơi khác.', hint='"these" cho biết từ cần tìm ở số nhiều.', answer='G', explanation='maps: bản đồ. "these" đi với danh từ số nhiều.'),
    dict(question='Some people put this on their food before they eat it.', translation='Một số người cho thứ này lên đồ ăn trước khi ăn.', hint='Có loại màu đỏ, vị cà chua.', answer='H', explanation='sauce: nước xốt, nước chấm.'),
    dict(question='This person is famous and sings songs that a lot of people like.', translation='Người này nổi tiếng và hát những bài mà nhiều người thích.', hint='Chú ý động từ "sings".', answer='F', explanation='a pop star: ngôi sao nhạc pop. "famous" = nổi tiếng, "sings songs" = hát.'),
    dict(question='This kind of computer is easy to carry around with you.', translation='Loại máy tính này dễ mang theo bên mình.', hint='Loại máy tính này gập lại được.', answer='A', explanation='a laptop: máy tính xách tay. "a machine" là máy móc nói chung, không phải một loại máy tính.')],
    pictureOptions=[dict(id='ABCDEFGH'[i], imageUrl=R1[n], text=n) for i, n in enumerate(names1)])

rw2 = mcq('Part 2. Read the text and choose the best answer.', 'Bill đang nói chuyện với Tom. Chọn câu trả lời đúng nhất của Tom.\n\n*Ví dụ: **Bill:** Did you go to football practice yesterday? – **Tom:** No, I helped my mum make a cake.*', [
    ('Bill: Who was the cake for?', ['A pineapple cake.', "Me! It's my birthday today.", 'It was very easy.'], 'B', '"Who … for?" hỏi bánh làm cho ai. "Me! It\'s my birthday today." = Cho tớ! Hôm nay là sinh nhật tớ.', '"Who" hỏi về người.', 'Chiếc bánh làm cho ai thế?'),
    ('Bill: Happy birthday! How old are you?', ["I'm 11 today.", 'I thought about it.', "I don't know."], 'A', '"How old" hỏi tuổi. "I\'m 11 today." = Hôm nay tớ tròn 11 tuổi.', 'Câu trả lời phải có số tuổi.', 'Chúc mừng sinh nhật! Cậu mấy tuổi rồi?'),
    ('Bill: Are you having a birthday party?', ['No, never.', "No, I don't like parties.", 'When is it?'], 'B', 'Bill hỏi có tổ chức tiệc không. Tom trả lời không và nói lý do: "I don\'t like parties." "Never" (không bao giờ) dùng cho thói quen nên không hợp.', 'Tìm câu vừa trả lời vừa nói rõ lý do.', 'Cậu có tổ chức tiệc sinh nhật không?'),
    ('Bill: OK. Would you like to come to the park with us?', ["I don't want it.", 'I had a tennis lesson.', "I'd love to."], 'C', '"Would you like to…?" là lời mời. Nhận lời thì nói "I\'d love to." = Tớ rất thích.', 'Đây là một lời mời.', 'Ừ. Cậu có muốn đi công viên với bọn tớ không?'),
    ('Bill: Cool! We can go roller skating.', ["Wow, that's a great idea!", "It's windy today.", "I don't know it."], 'A', 'Bill đưa ra một ý kiến. Đáp lại: "That\'s a great idea!" = Ý hay đấy!', 'Bill vừa rủ làm một việc. Tom sẽ khen ý kiến đó thế nào?', 'Tuyệt! Bọn mình có thể đi trượt patin.'),
    ("Bill: I've got to go to class now. Let's meet after school.", ['What time is that?', "That's terrible.", 'OK. See you at 3.'], 'C', '"Let\'s meet after school." là lời hẹn. "OK. See you at 3." = Ừ, gặp cậu lúc 3 giờ.', 'Đây là lời hẹn gặp nhau.', 'Giờ tớ phải vào lớp rồi. Tan học mình gặp nhau nhé.')],
    imageUrl=pic(U, 'r2', 12, 0))

bank = ['nurse', 'parents', 'safe', 'sick', 'little', 'dropped', 'house', 'fell', 'hospital']
_x, _y = (189, 443, 697), (394, 582, 779)  # trang 015: đo khung từng tranh, vì boxes.json chỉ có khung ngoài
R3 = {n: pic(U, 'r3_' + n, 15, (_x[i % 3], _y[i // 3], 205, 114), (2, 3, 2, 3)) for i, n in enumerate(bank)}
rw3 = gaps('Part 3. Read the story. Choose a word from the box.', 'Đọc truyện, chạm vào một từ trong hộp rồi chạm vào chỗ trống. Có vài từ không dùng đến.', [
    ('Vicky is a nurse and she likes helping people. On Friday evening after work, Vicky walked down the road. She saw a [gap] boy skating in the park.', [(['little'], 'Trước danh từ "boy" cần một tính từ. a little boy: một cậu bé. Cậu bé đang trượt patin nên không phải "sick" (ốm).')], '', ''),
    ('Suddenly, he [gap] down!', [(['fell'], 'fall down (quá khứ: fell down): ngã xuống. "dropped" là đánh rơi đồ vật.')], '', ''),
    ("Vicky ran to the boy. 'Oh! Are you OK?' Vicky asked. 'I hurt my leg, and I can't walk very well!' the boy said, and then he started to cry.\n\nVicky looked at his leg. 'Don't worry!' she said. 'You didn't hurt your leg badly. You don't need to go to the [gap].", [(['hospital'], 'Chân không đau nặng nên không cần đến bệnh viện (hospital).')], '', ''),
    ("Put some ice on it when you go home.' Then, the boy called his [gap]. His mum answered the phone. 'Mum, I hurt my leg. I'm in the park, opposite the café,' he said. Vicky waited with the boy.\n\n", [(['parents'], 'Câu sau có "His mum answered the phone" (mẹ nghe máy), nên cậu bé gọi cho bố mẹ (parents).')], '', ''),
    ("When his mum came, she said 'Thank you for helping my son'. 'You're welcome!' said Vicky. The boy was [gap], so everyone was happy!", [(['safe'], 'Mọi người vui vì cậu bé an toàn (safe).')], '', '')],
    bank=bank, bank_images=[R3[b] for b in bank], paragraph=True)
rw3b = mcq('Part 3 (câu 6). Now choose the best name for the story.', 'Chọn tên hay nhất cho câu chuyện ở trên.', [
    ('What is the best name for the story?', ['Roller skating at the park', 'A friendly nurse', 'A trip to the hospital'], 'B', 'Cả câu chuyện kể về cô y tá Vicky tốt bụng giúp cậu bé. Trượt patin chỉ là phần đầu, và cậu bé không phải đến bệnh viện.', 'Tên truyện phải nói được ý của cả câu chuyện.', 'Tên nào hay nhất cho câu chuyện?')])

rw4 = choice_text('Part 4. Read the text. Choose the right words.', '**Cinemas** – Đọc bài về rạp chiếu phim và chọn từ đúng.\n\n*Ví dụ: Cinemas are places **where** people go to watch films.*', [
    'Cinemas are places where people go to watch films. Often, they go to the cinema ',
    (['by', 'at', 'in'], 'at', 'at the weekend: vào cuối tuần.'), ' the weekend.\n\nFirst, people buy their tickets. People who are hungry or thirsty can buy snacks, sweets and drinks. ',
    (['When', 'Sometimes', 'Then'], 'Then', 'First … Then …: đầu tiên … sau đó … Kể các việc theo thứ tự.'), ' they go and sit in big, soft seats, which help them enjoy the film ',
    (['many', 'most', 'more'], 'more', 'enjoy the film more: thích xem phim hơn. "many" phải đi với danh từ số nhiều.'), '.\n\nPeople love watching famous actors and exciting films. ',
    (['Nothing', 'Something', 'Anything'], 'Nothing', 'Nothing is better than…: không gì hay hơn…'), " is better than a film that makes everyone laugh loudly. But it's terrible when a tall person ",
    (['sits', 'sat', 'sitting'], 'sits', 'Nói về điều thường xảy ra nên dùng thì hiện tại đơn. "a tall person" là số ít nên động từ thêm -s: sits.'), " in front of you, because then you can't see very well!"],
    imageUrl=pic(U, 'r4', 16, 0, (6, 10, 6.4, 63.8)))

S5 = [pic(U, f'r5_{i + 1}', 18 + i, 0) for i in range(3)]
rw5 = gaps('Part 5. Read the story. Write some words to complete the sentences.', f'''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

### The scary noise

![Trên xe ô tô]({S5[0]})

Last Saturday, Fred went fishing with his Uncle Jim. He had to wake up at six o'clock in the morning, and his uncle picked him up outside his house at seven. The roads weren't busy so they quickly came to a river in the centre of a forest.

"How about fishing here?" Uncle Jim asked. "It's OK with me," Fred said.

So, they took two chairs from the car and sat down next to the river. It was very quiet.

![Câu cá bên sông]({S5[1]})

They waited and waited, but they didn't catch any fish.

"This is boring!" said Fred, "Where are all the fish?"

Uncle Jim didn't answer because he was asleep!

Then, a very loud noise came from the river. Fred didn't know what it was and he wanted to run back to the car. It happened again and again.

"Uncle Jim, wake up! There's a big animal in the river!" he shouted.

![Điều bất ngờ]({S5[2]})

Uncle Jim opened his eyes and listened; then he laughed. "That noise isn't from the river – it's behind you!"

Fred was frightened, but he wanted to be brave in front of his uncle. So, he slowly got up and looked behind him.

Then, he saw a little frog sitting on a rock! Again, it made the terrible loud noise. Fred was very surprised! In the end, they didn't catch any fish, but they had a funny story to tell Fred's parents.

---

*Ví dụ: Fred and Uncle Jim went **fishing** on Saturday. They started their trip at **seven (o'clock)** in the morning.*''', [
    ('They drove into a [gap] where there was a river.', [(['forest'], 'a river in the centre of a forest: con sông ở giữa khu rừng.')], 'Đọc lại đoạn 1: con sông nằm ở đâu?', 'Họ lái xe vào một … có con sông.'),
    ('They brought [gap] with them in the car.', [(['two chairs', '2 chairs', 'chairs'], 'they took two chairs from the car: họ lấy hai cái ghế từ trên xe.')], 'Họ lấy gì từ trên xe xuống để ngồi?', 'Họ mang theo … trên xe.'),
    ("It was boring for Fred because they couldn't [gap].", [(['catch any fish', 'catch fish', 'catch a fish'], "they didn't catch any fish: họ không câu được con cá nào. Sau couldn't dùng động từ nguyên mẫu.")], 'Có 3 từ, bắt đầu bằng một động từ.', 'Fred thấy chán vì họ không thể …'),
    ('Fred wanted his uncle to [gap] after a loud noise came from the river.', [(['wake up'], '"Uncle Jim, wake up!": Chú Jim ơi, dậy đi!')], 'Lúc đó chú Jim đang ngủ. Fred hét lên câu gì?', 'Fred muốn chú … sau khi có tiếng động lớn từ phía sông.'),
    ('Fred thought that there was a [gap] in the river.', [(['big animal', 'animal'], "There's a big animal in the river!: Có con vật to ở dưới sông!")], 'Fred hét lên rằng dưới sông có gì?', 'Fred nghĩ rằng có một … ở dưới sông.'),
    ('Uncle Jim [gap] when he understood what the noise was.', [(['laughed'], 'Uncle Jim opened his eyes and listened; then he laughed: chú nghe rồi bật cười.')], 'Một động từ ở quá khứ (đuôi -ed).', 'Chú Jim … khi hiểu ra đó là tiếng gì.'),
    ('A [gap] was the animal which made the noise.', [(['little frog', 'frog'], 'he saw a little frog sitting on a rock: một chú ếch nhỏ ngồi trên tảng đá.')], 'Con vật nào ngồi trên tảng đá?', 'Một … chính là con vật gây ra tiếng động.')])

def forms(*a):
    """Mỗi đáp án kèm bản có dấu chấm cuối."""
    return [x + e for x in a for e in ('', '.')]
R6 = pic(U, 'r6', 21, 0)
rw6 = gaps('Part 6. Look and read and write (câu 1–4).', 'Nhìn tranh, hoàn thành câu và trả lời câu hỏi.\n\n*Ví dụ: A dog is sleeping on the **blanket**. – What is the mother wearing? **a pink dress***', [
    ('The boy under the tree is wearing a red [gap].', [(['helmet'], 'a red helmet: mũ bảo hiểm màu đỏ.')], 'Bạn ấy đội vật này trên đầu khi đi xe đạp.', 'Bạn trai dưới gốc cây đang đội một chiếc … màu đỏ.'),
    ('The two glasses are [gap].', [(['purple'], 'purple: màu tím.')], 'Hai chiếc cốc trên tấm trải có màu gì?', 'Hai chiếc cốc có màu …'),
    ("What's the girl doing under the tree? [gap]", [(forms("she's eating a sandwich", 'she is eating a sandwich', "she's eating", 'she is eating', 'eating a sandwich', 'eating'), "She's eating a sandwich: bạn ấy đang ăn bánh mì kẹp.")], 'Bắt đầu bằng "She\'s …ing". Bạn ấy đang cầm gì trên tay?', 'Bạn gái đang làm gì dưới gốc cây?'),
    ('Where is the bike? [gap]', [(forms("it's next to the boy", 'it is next to the boy', 'next to the boy', "it's under the tree", 'it is under the tree', 'under the tree', "it's under the tree next to the boy", "it's next to the boy under the tree", "it's near the boy", 'it is near the boy', 'near the boy', "it's beside the boy", 'it is beside the boy', 'beside the boy', "it's by the boy", 'by the boy', "it's near the tree", 'near the tree'), "It's next to the boy / It's under the tree.")], 'Dùng "next to" hoặc "under".', 'Chiếc xe đạp ở đâu?')],
    imageUrl=R6)
rw6b = section('open_answer', 'Part 6 (câu 5–6). Now write two sentences about the picture.', 'Nhìn tranh ở trên và viết hai câu tiếng Anh. Viết xong thì bấm **Câu mẫu** để so sánh.', [
    dict(id='w5', question='Sentence 1', hint='Two boys are …ing.', sampleAnswer='Two boys are fishing.', explanation='Hai bạn trai đang câu cá.'),
    dict(id='w6', question='Sentence 2', hint='There is … / There are … in the sky.', sampleAnswer='There are clouds in the sky.', explanation='Trên bầu trời có những đám mây.')])

voc_r1 = [
    W('laptop', 'máy tính xách tay', '/ˈlæptɒp/', 'n.', R1['a laptop'], 'A laptop is easy to carry around with you.', 'Máy tính xách tay dễ mang theo bên mình.', 'A2'),
    W('machine', 'máy móc', '/məˈʃiːn/', 'n.', R1['a machine'], level='A2'),
    W('square', 'quảng trường', '/skweə/', 'n.', R1['a square'], level='A2'),
    W('farmer', 'bác nông dân', '/ˈfɑːmə/', 'n.', R1['a farmer'], 'A farmer has animals and plants in his fields.', 'Bác nông dân có con vật và cây trồng trên cánh đồng.'),
    W('bat', 'con dơi', '/bæt/', 'n.', R1['a bat'], 'You can find a bat in caves.', 'Em có thể thấy dơi trong hang động.', 'A2'),
    W('pop star', 'ngôi sao nhạc pop', '/ˈpɒp stɑː/', 'n.', R1['a pop star'], 'A pop star is famous and sings songs.', 'Ngôi sao nhạc pop nổi tiếng và hát nhiều bài hát.', 'A2'),
    W('map', 'bản đồ', '/mæp/', 'n.', R1['maps'], 'Some people use maps to go from one place to another.', 'Một số người dùng bản đồ để đi từ nơi này đến nơi khác.'),
    W('sauce', 'nước xốt', '/sɔːs/', 'n.', R1['sauce'], 'Some people put sauce on their food.', 'Một số người cho nước xốt lên đồ ăn.', 'A2')]
voc_r3 = [
    W('nurse', 'y tá', '/nɜːs/', 'n.', R3['nurse'], 'Vicky is a nurse and she likes helping people.', 'Vicky là y tá và cô ấy thích giúp đỡ mọi người.'),
    W('parents', 'bố mẹ', '/ˈpeərənts/', 'n.', R3['parents'], 'The boy called his parents.', 'Cậu bé gọi điện cho bố mẹ.'),
    W('safe', 'an toàn', '/seɪf/', 'adj.', R3['safe'], 'The boy was safe, so everyone was happy!', 'Cậu bé an toàn nên mọi người đều vui!', 'A2'),
    W('sick', 'ốm', '/sɪk/', 'adj.', R3['sick'], "I think I'm sick.", 'Hình như tớ bị ốm rồi.'),
    W('little', 'nhỏ, bé', '/ˈlɪtl/', 'adj.', R3['little'], 'She saw a little boy skating in the park.', 'Cô ấy thấy một cậu bé đang trượt patin trong công viên.'),
    W('drop', 'đánh rơi', '/drɒp/', 'v.', R3['dropped'], level='A2'),
    W('house', 'ngôi nhà', '/haʊs/', 'n.', R3['house'], 'His uncle picked him up outside his house.', 'Chú đón cậu ấy ở trước nhà.'),
    W('fall', 'ngã', '/fɔːl/', 'v.', R3['fell'], 'Suddenly, he fell down!', 'Bỗng nhiên cậu bé ngã xuống!', 'A2'),
    W('hospital', 'bệnh viện', '/ˈhɒspɪtl/', 'n.', R3['hospital'], "You don't need to go to the hospital.", 'Cháu không cần đến bệnh viện.')]
reading = lesson('Movers 2 · Unit 1 – Reading & Writing (Đọc và Viết)', 'Sinh nhật của Tom, cô y tá tốt bụng, rạp chiếu phim, tiếng động đáng sợ', S5[2],
                 [('Words in Part 1 – Từ vựng phần 1', voc_r1), ('Words in Part 3 – Từ vựng phần 3', voc_r3)], [rw1, rw2, rw3, rw3b, rw4, rw5, rw6, rw6b])

# ================= SPEAKING =================
# Trang 103 in ngang: sau khi xoay, khung 1 (dưới) là tranh thứ nhất, khung 0 (trên) là tranh thứ hai. Tọa độ tính trên khung 0 đã xoay.
sp1 = find_task(U, 103, (15.4, 31.5, 11, "Here it's a cloudy day, but here it's a sunny day.", 'Ở đây trời nhiều mây, còn ở đây trời nắng.'), [
    (27, 70, 14, 'Here the pirate on the island is fixing a net, but here the pirate is finding treasure.', 'Ở đây tên cướp biển trên đảo đang sửa lưới, còn ở đây tên cướp biển tìm thấy kho báu.'),
    (17.6, 10, 12, 'There is a bat flying out of this tree, but there is a parrot flying out of this tree.', 'Có một con dơi bay ra từ cái cây này, còn có một con vẹt bay ra từ cái cây này.'),
    (64, 76, 15, 'This island has rocks, but this island has grass.', 'Hòn đảo này có đá, còn hòn đảo này có cỏ.'),
    (69, 31.5, 12, 'Here the monkey is washing its hands, but here the monkey is climbing a tree.', 'Ở đây con khỉ đang rửa tay, còn ở đây con khỉ đang trèo cây.')])
sp1['imageUrl'] = pic(U, 's1a', 103, 1, (0.5, 0.5, 0.5, 0.5), rotate=-90)
sp1['imageUrl2'] = pic(U, 's1b', 103, 0, (0.5, 0.5, 0.5, 0.5), rotate=-90)

# Khung 2 cắt thêm phần tên Mum, Fred, Dad ở trên.
st = [pic(U, f's2_{i + 1}', 104, b, tr, rotate=-90) for i, (b, tr) in enumerate([(2, (1, 23, 1, 1)), (3, (1, 1, 1, 1)), (1, (1, 1, 1, 1)), (0, (1, 1, 1, 1))])]
sp2 = section('open_answer', 'Part 2. Picture story: The quick cat', 'Tranh 1 đã được kể mẫu. Nhìn tranh 2, 3, 4 và kể tiếp câu chuyện. Con có thể **nói to** hoặc **viết**, rồi bấm **Câu mẫu** để nghe.', [
    dict(id='p1', isExample=True, imageUrl=st[0], question='Picture 1', sampleAnswer='Fred is eating with his parents. They are having fish for dinner. There is a circus on television. The cat is in the dining room, too.', explanation='Fred đang ăn cơm cùng bố mẹ. Bữa tối cả nhà ăn cá. Trên ti vi đang chiếu xiếc. Con mèo cũng ở trong phòng ăn.'),
    dict(id='p2', imageUrl=st[1], question='What is everyone doing? What is the cat doing?', translation='Mọi người đang làm gì? Con mèo đang làm gì?', hint='watch the clown, jump up on the table', sampleAnswer='Everyone is watching the clown on the television. The cat is jumping up on the table.', explanation='Mọi người đang xem chú hề trên ti vi. Con mèo đang nhảy lên bàn.'),
    dict(id='p3', imageUrl=st[2], question='What are the family doing? What is the cat eating?', translation='Cả nhà đang làm gì? Con mèo đang ăn gì?', hint='laugh at the clown, eat the fish', sampleAnswer='The family are laughing at the clown. The cat is eating the fish.', explanation='Cả nhà đang cười chú hề. Con mèo đang ăn cá.'),
    dict(id='p4', imageUrl=st[3], question='Who is surprised? Is there fish on the table? Who ate it? What is the cat doing now?', translation='Ai ngạc nhiên? Trên bàn còn cá không? Ai đã ăn cá? Bây giờ con mèo đang làm gì?', hint='surprised, no fish, ate it, run away', sampleAnswer='Fred and his mum and dad are surprised. There is no fish on the table. The cat ate it. The cat is jumping down from the table and running away.', explanation='Fred và bố mẹ rất ngạc nhiên. Trên bàn không còn cá. Con mèo đã ăn mất rồi. Con mèo đang nhảy xuống khỏi bàn và chạy đi.')])

sp3 = odd_task(U, 105, [
    ('D', "The homework is different. The market, supermarket and shopping centre are all places where you buy things. You don't buy homework. You do it after school.", 'Bài tập về nhà khác loại. Chợ, siêu thị và trung tâm mua sắm đều là nơi mua đồ. Em không mua bài tập về nhà, em làm nó sau giờ học.'),
    ('A', "The rainbow is different. Sailing, riding a bike and roller skating are sports. You don't do a rainbow. You see it in the sky after the rain.", 'Cầu vồng khác loại. Chèo thuyền buồm, đạp xe và trượt patin là các môn thể thao. Cầu vồng thì em nhìn thấy trên trời sau cơn mưa.'),
    ('B', "The football player is different. Flowers, leaves and grass are all plants or parts of plants. A football player is not a plant. He's a person. He scores goals.", 'Cầu thủ bóng đá khác loại. Hoa, lá và cỏ đều là cây hoặc bộ phận của cây. Cầu thủ không phải là cây mà là người, chú ấy ghi bàn thắng.')],
    ('B', "The coat is different. Noodles, pancakes and soup are all food. You eat them. You don't eat a coat. You wear it.", 'Áo khoác khác loại. Mì, bánh kếp và súp đều là đồ ăn. Em không ăn áo khoác, em mặc nó.'))

sp4 = section('open_answer', "Part 4. Let's talk about your friends.", 'Nghe câu hỏi (bấm loa) rồi trả lời về bạn bè của con.', [
    dict(id='t1', question='How often do you talk with your friends?', speak='How often do you talk with your friends?', translation='Con có hay nói chuyện với bạn không?', hint='every day / on weekends', sampleAnswer='I talk with my friends every day.', explanation='Ngày nào con cũng nói chuyện với các bạn.'),
    dict(id='t2', question='Where is a good place to make new friends?', speak='Where is a good place to make new friends?', translation='Nơi nào thích hợp để kết bạn mới?', hint='at school / the park / the sports centre / the playground', sampleAnswer='School is a good place to make new friends.', explanation='Trường học là nơi thích hợp để kết bạn mới.'),
    dict(id='t3', question='What do you like doing with your friends?', speak='What do you like doing with your friends?', translation='Con thích làm gì cùng các bạn?', hint='playing football / playing computer games / watching films / having picnics', sampleAnswer='I like playing football with my friends.', explanation='Con thích đá bóng cùng các bạn.'),
    dict(id='t4', question='Tell me about your best friend.', speak='Tell me about your best friend.', translation='Con hãy kể về bạn thân nhất của con.', hint="My best friend's name is … He/She is …", sampleAnswer="My best friend's name is Vicky. She is in my class. She is very tall.", explanation='Bạn thân nhất của con tên là Vicky. Bạn ấy học cùng lớp với con. Bạn ấy rất cao.')])

O = {i: f'{URL}/u{U}/s3_{i}.webp' for i in range(16)}
voc_s = [
    W('noodles', 'mì sợi', '/ˈnuːdlz/', 'n.', O[12], 'Noodles are food.', 'Mì là đồ ăn.', 'A2'),
    W('pancake', 'bánh kếp', '/ˈpænkeɪk/', 'n.', O[4], 'Pancakes are food.', 'Bánh kếp là đồ ăn.', 'A2'),
    W('soup', 'súp, canh', '/suːp/', 'n.', O[0], 'Soup is food.', 'Súp là đồ ăn.'),
    W('coat', 'áo khoác', '/kəʊt/', 'n.', O[8], 'You wear a coat.', 'Em mặc áo khoác.'),
    W('market', 'chợ', '/ˈmɑːkɪt/', 'n.', O[13], 'You buy things in a market.', 'Em mua đồ ở chợ.'),
    W('supermarket', 'siêu thị', '/ˈsuːpəmɑːkɪt/', 'n.', O[9], 'You buy things in a supermarket.', 'Em mua đồ ở siêu thị.'),
    W('shopping centre', 'trung tâm mua sắm', '/ˈʃɒpɪŋ sentə/', 'n.', O[5], 'I took this photo at the shopping centre.', 'Cháu chụp bức ảnh này ở trung tâm mua sắm.', 'A2'),
    W('homework', 'bài tập về nhà', '/ˈhəʊmwɜːk/', 'n.', O[1], 'You do homework after school.', 'Em làm bài tập về nhà sau giờ học.'),
    W('sailing', 'chèo thuyền buồm', '/ˈseɪlɪŋ/', 'n.', O[10], 'Sailing is a sport.', 'Chèo thuyền buồm là một môn thể thao.', 'A2'),
    W('ride a bike', 'đi xe đạp', '/ˌraɪd ə ˈbaɪk/', 'v.', O[6], 'Riding a bike is a sport.', 'Đạp xe là một môn thể thao.'),
    W('roller skating', 'trượt patin', '/ˈrəʊlə skeɪtɪŋ/', 'n.', O[2], 'We can go roller skating.', 'Bọn mình có thể đi trượt patin.', 'A2'),
    W('rainbow', 'cầu vồng', '/ˈreɪnbəʊ/', 'n.', O[14], 'You see a rainbow in the sky after the rain.', 'Em thấy cầu vồng trên trời sau cơn mưa.', 'A2'),
    W('flower', 'bông hoa', '/ˈflaʊə/', 'n.', O[15], 'You see flowers in gardens and parks.', 'Em thấy hoa trong vườn và công viên.'),
    W('leaf', 'chiếc lá', '/liːf/', 'n.', O[7], 'Leaves are parts of plants.', 'Lá là một bộ phận của cây.', 'A2'),
    W('grass', 'cỏ', '/ɡrɑːs/', 'n.', O[3], 'This island has grass.', 'Hòn đảo này có cỏ.', 'A2'),
    W('football player', 'cầu thủ bóng đá', '/ˈfʊtbɔːl pleɪə/', 'n.', O[11], 'A football player scores goals.', 'Cầu thủ bóng đá ghi bàn thắng.', 'A2')]
speaking = lesson('Movers 2 · Unit 1 – Speaking (Nói)', 'Tìm điểm khác nhau, kể chuyện theo tranh, chọn tranh khác loại, nói về bạn bè', st[3],
                  [('Words in the pictures – Từ vựng trong tranh', voc_s)], [sp1, sp2, sp3, sp4])

LESSONS = [listening, reading, speaking]
