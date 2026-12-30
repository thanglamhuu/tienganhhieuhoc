from mv import *

U = 9  # Movers 2, Unit 4

# ================= LISTENING =================
L1 = """
Girl: Look, Miss Pool. This is a photo of my family before lunch. We took it last Sunday. || Cô Pool ơi, cô xem này. Đây là ảnh gia đình em trước bữa trưa. Nhà em chụp hôm Chủ nhật vừa rồi.
Woman: Oh, that's nice. Is that your mum? || Ồ, đẹp quá. Kia là mẹ em à?
Girl: The woman holding some cheese in her hands? || Người đang cầm miếng phô mai trên tay ạ?
Woman: Yes. With the blue sweater. || Ừ. Người mặc áo len xanh dương ấy.
Girl: Yes, that's her. Her name's Lily. She's a brilliant cook! || Vâng, đúng mẹ em ạ. Mẹ em tên là Lily. Mẹ nấu ăn giỏi lắm!
# One
Woman: Who's the boy changing the CD? || Bạn trai đang thay đĩa CD là ai thế?
Girl: That's my brother, Peter. || Đó là anh trai em, Peter ạ.
Woman: Why is he sitting on the floor? || Sao bạn ấy lại ngồi dưới sàn?
Girl: He likes it. He is silly sometimes. || Anh ấy thích thế ạ. Thỉnh thoảng anh ấy hơi ngốc nghếch.
Woman: Oh, OK. || À, ra vậy.
# Two
Woman: I know that girl sitting at the table. || Cô biết bạn gái đang ngồi ở bàn kia.
Girl: You mean the girl with the bowl of soup? || Ý cô là bạn có bát súp ạ?
Woman: Yes. Her name is Julia. || Ừ. Bạn ấy tên là Julia.
Girl: She lives in the house opposite mine. || Bạn ấy sống ở ngôi nhà đối diện nhà em.
Woman: That's nice. I was her teacher last year. || Hay quá. Năm ngoái cô dạy bạn ấy đấy.
Girl: Yes, I know. She talks about you, Miss Pool. She liked you. || Vâng, em biết ạ. Bạn ấy hay kể về cô, cô Pool ạ. Bạn ấy quý cô lắm.
# Three
Woman: And is that your dad? || Còn kia là bố em à?
Girl: The man who's drinking coffee? || Người đang uống cà phê ạ?
Woman: Yes. In the green sweater. || Ừ. Người mặc áo len xanh lá ấy.
Girl: No. That's my uncle. His name's Jack. He likes coffee more than tea. || Không ạ. Đó là chú em. Chú tên là Jack. Chú thích cà phê hơn trà.
Woman: So do I. || Cô cũng vậy.
# Four
Woman: Look at that man! || Nhìn người đàn ông kia kìa!
Girl: Where? || Ở đâu ạ?
Woman: He's in the garden. He's washing the car. || Ở ngoài vườn ấy. Chú ấy đang rửa ô tô.
Girl: Oh, that's my dad. His name's Jim. He always gets very wet when he does that. || À, đó là bố em. Bố em tên là Jim. Lần nào rửa xe bố cũng ướt hết cả người.
Woman: Oh dear! || Ôi trời!
# Five
Woman: There's a woman in the garden, too. || Trong vườn còn có một cô nữa.
Girl: With the blonde hair? That's my Aunt Mary. || Cô tóc vàng ạ? Đó là cô Mary của em.
Woman: What is she doing? || Cô ấy đang làm gì thế?
Girl: She's drinking a cup of tea. She likes drinking tea in the garden when it's sunny. || Cô ấy đang uống một tách trà. Cô ấy thích uống trà ngoài vườn khi trời nắng.
Woman: Oh, yes! I like that, too. || Ồ, đúng rồi! Cô cũng thích thế.
"""
part1 = label_task(U, 63, 0, (.6, 1.8, .6, .6), ['Lily', 'Mary', 'Fred', 'Jim', 'Julia', 'Peter', 'Jack'], [
    (7.3, 63.2, 'Lily', "The woman holding some cheese, with the blue sweater.\nNgười cầm miếng phô mai, mặc áo len xanh dương.", 'VD'),
    (68.6, 69.3, 'Peter', "the boy changing the CD, sitting on the floor = bạn trai đang thay đĩa CD, ngồi dưới sàn."),
    (52.6, 84.8, 'Julia', "the girl with the bowl of soup = bạn gái có bát súp. Bạn tóc vàng cũng ngồi ở bàn nhưng không có bát súp."),
    (91.3, 95.8, 'Jack', "drinking coffee, in the green sweater = đang uống cà phê, mặc áo len xanh lá. Đây là chú, không phải bố."),
    (53, 27.8, 'Jim', "in the garden, washing the car = ở ngoài vườn, đang rửa ô tô."),
    (91, 33.3, 'Mary', "the woman in the garden, blonde hair, drinking a cup of tea = cô tóc vàng ngoài vườn, đang uống trà."),
    (34.3, 64.3, '', ''), (19, 95.8, '', ''), (69.5, 27.8, '', '')], L1)

L2 = """
Woman: Let's go shopping, Paul. You need new school trousers. || Mình đi mua sắm nhé, Paul. Con cần quần mới để đi học.
Boy: But I have two pairs! || Nhưng con có hai cái rồi mà!
Woman: Yes, but they're old and too short for you. We can get you a nice sweater, too. Come on! || Ừ, nhưng chúng cũ rồi và ngắn quá so với con. Mình có thể mua cho con một chiếc áo len đẹp nữa. Đi nào!
Boy: All right... || Vâng ạ...
# One
Boy: Can I get a new football, too, please? || Mẹ mua cho con cả quả bóng đá mới nữa được không ạ?
Woman: Where's the old one? || Quả cũ đâu rồi?
Boy: I don't know. I lost it. I looked for it all day yesterday, but I couldn't find it. || Con không biết. Con làm mất rồi. Hôm qua con tìm cả ngày mà không thấy.
Woman: All right. We can get one, then. || Được rồi. Vậy mình mua một quả.
Boy: Thanks, Mum! || Con cảm ơn mẹ!
# Two
Boy: Which shopping centre do you want to go to? || Mẹ muốn đi trung tâm mua sắm nào ạ?
Woman: The Blue Waterfall Centre. It's next to the bus station. || Trung tâm Blue Waterfall. Nó ở cạnh bến xe buýt.
Boy: The Blue 'what' Centre? || Trung tâm Blue "gì" ạ?
Woman: The Blue Waterfall. W-A-T-E-R-F-A-L-L. || Blue Waterfall. Đánh vần là W-A-T-E-R-F-A-L-L.
Boy: Oh, OK. || À, vâng ạ.
# Three
Boy: Do you know how many shops they have at that shopping centre? || Mẹ có biết ở trung tâm đó có bao nhiêu cửa hàng không?
Woman: No. Do you? || Không. Con biết à?
Boy: Yes, it says on my phone that they have fifty-seven different shops. || Vâng, điện thoại con ghi là họ có năm mươi bảy cửa hàng khác nhau.
Woman: Fifty-seven shops! That's a lot. || Năm mươi bảy cửa hàng! Nhiều thật.
Boy: I know! || Đúng thế ạ!
# Four
Woman: We also need a present for your dad's birthday. || Mình còn cần mua quà sinh nhật cho bố con nữa.
Boy: You're right. I want to get him a watch. || Mẹ nói đúng. Con muốn mua cho bố một chiếc đồng hồ đeo tay.
Woman: He has a watch. Get him something he doesn't have. || Bố có đồng hồ rồi. Con mua thứ gì bố chưa có ấy.
Boy: How about a scarf? || Một chiếc khăn quàng thì sao ạ?
Woman: Well, he doesn't have one. I think he'd really like a scarf. || Ừm, bố chưa có khăn. Mẹ nghĩ bố sẽ rất thích một chiếc khăn quàng.
# Five
Boy: Do you want to go to the supermarket, too? || Mẹ có muốn đi siêu thị nữa không ạ?
Woman: Yes. We need to buy some food for dinner. || Có. Mình cần mua đồ ăn cho bữa tối.
Boy: Brilliant. Can we get some chips? || Tuyệt quá. Mình mua khoai tây chiên được không ạ?
Woman: No. Let's get chicken and salad. || Không. Mình mua thịt gà và sa-lát nhé.
Boy: OK, chicken and salad is fine. || Vâng, thịt gà và sa-lát cũng được ạ.
"""
Pl2 = pic(U, 'l2', 64, 0, (1.4, 1, 1.4, 71.7))
part2 = gaps('Part 2. Listen and write.', '**Going to the shopping centre**\n\nNghe rồi viết một từ hoặc một số vào mỗi chỗ trống.\n\n*Ví dụ: Paul needs: school **trousers***', [
    ('Paul wants: a new [gap]', [(['football'], 'Can I get a new football? Football: quả bóng đá. Quả cũ bị mất rồi.')], 'Paul làm mất món đồ chơi này và tìm cả ngày hôm qua.', 'Paul muốn có: một … mới'),
    ('Name of shopping centre: The Blue [gap] Centre', [(['Waterfall'], 'Mẹ đánh vần W-A-T-E-R-F-A-L-L. Waterfall: thác nước.')], 'Nghe mẹ đánh vần từng chữ cái.', 'Tên trung tâm mua sắm'),
    ('Number of shops: [gap]', [(['57', 'fifty-seven', 'fifty seven'], 'they have fifty-seven different shops: có 57 cửa hàng.')], 'Câu trả lời là một con số.', 'Số cửa hàng'),
    ("Present for Dad's birthday: a [gap]", [(['scarf'], "How about a scarf? Bố chưa có khăn quàng. Đồng hồ (watch) thì bố có rồi.")], 'Mẹ bảo mua thứ mà bố chưa có.', 'Quà sinh nhật cho bố: một …'),
    ('Food for dinner: [gap] and salad', [(['chicken'], "Let's get chicken and salad. Khoai tây chiên (chips) thì mẹ không đồng ý.")], 'Có một món Paul xin nhưng mẹ nói "No".', 'Đồ ăn cho bữa tối: … và sa-lát')],
    imageUrl=Pl2, audioUrl=audio(U, 2), transcript=script(L2))

L3 = """
Girl: I can't find my homework, Aunt Lucy! || Cháu không tìm thấy bài tập về nhà, cô Lucy ơi!
Woman: Oh dear, Julia! You're like your cousin Daisy. She always puts things in the wrong place. Yesterday, I found her towel in the garden under the apple tree! She dried her hair with it there in the morning. || Ôi trời, Julia! Cháu giống hệt em họ Daisy của cháu. Con bé lúc nào cũng để đồ sai chỗ. Hôm qua cô thấy khăn tắm của nó ở ngoài vườn, dưới gốc táo! Buổi sáng nó lau tóc bằng cái khăn đó ở ngoài ấy.
# DVDs
Woman: Another time, Daisy put some of her DVDs in the kitchen. || Một lần khác, Daisy để mấy chiếc đĩa DVD của nó trong bếp.
Girl: How did she do that? || Sao em ấy lại làm thế ạ?
Woman: I don't know, but they were in the cupboard with the cups and plates! I wanted to make some tea and I found them there! || Cô không biết, nhưng chúng nằm trong tủ cùng với cốc và đĩa! Cô định pha trà thì thấy chúng ở đó!
Girl: That's funny! || Buồn cười quá!
# coat
Girl: Where does she put her coat? || Em ấy để áo khoác ở đâu ạ?
Woman: Every day after school, she puts it on the floor in the dining room! || Ngày nào đi học về, nó cũng vứt áo xuống sàn phòng ăn!
Girl: I put mine by the stairs. || Cháu thì để áo cạnh cầu thang.
Woman: Well, after school, your cousin wants to eat quickly and go and play. She takes it off there and then runs outside after lunch. || À, đi học về là em họ cháu muốn ăn thật nhanh để đi chơi. Nó cởi áo ở đó rồi ăn trưa xong là chạy ra ngoài.
# laptop
Girl: Do you like my new laptop, Aunt Lucy? || Cô có thích máy tính xách tay mới của cháu không, cô Lucy?
Woman: Yes, it's very nice! Daisy has one too, but it doesn't work now. One day, she brought it to the balcony, but she didn't bring it back in, and then it rained. || Có, đẹp lắm! Daisy cũng có một chiếc, nhưng giờ nó hỏng rồi. Một hôm nó mang máy ra ban công, nhưng không mang vào, rồi trời đổ mưa.
Girl: Oh no! That's terrible! || Ôi không! Tệ quá!
# kitten's toy
Girl: Is that Daisy's kitten? || Kia là mèo con của Daisy ạ?
Woman: Yes, it is. It's looking for its toy, but it can't find it because it's in the basement. I saw it there this morning. || Ừ. Nó đang tìm đồ chơi, nhưng không tìm được vì đồ chơi ở dưới tầng hầm. Sáng nay cô thấy ở đó.
Girl: Did the kitten put it there? || Mèo con để ở đó ạ?
Woman: No, it was Daisy again! || Không, lại là Daisy đấy!
# roller skates
Woman: The worst is Daisy's roller skates. || Tệ nhất là đôi giày trượt của Daisy.
Girl: What do you mean? || Ý cô là sao ạ?
Woman: Well, I want her to put them in her bedroom, but she never takes them there. She says they're dirty, so she puts them in the bathroom. || À, cô muốn nó cất giày trong phòng ngủ, nhưng nó chẳng bao giờ mang vào đó. Nó bảo giày bẩn, nên nó để trong phòng tắm.
"""
things = [('towel', 'H', 'I found her towel in the garden under the apple tree: khăn ở ngoài vườn.', 'towel'),
          ('roller skates', 'D', 'She puts them in the bathroom: Daisy để giày trượt trong phòng tắm. Phòng ngủ là nơi cô Lucy muốn Daisy cất.', 'skates'),
          ("kitten's toy", 'F', "It's in the basement: đồ chơi ở dưới tầng hầm.", 'toy'),
          ('DVDs', 'A', 'Daisy put some of her DVDs in the kitchen: đĩa DVD ở trong tủ bếp, cùng cốc và đĩa.', 'dvds'),
          ('coat', 'E', 'She puts it on the floor in the dining room: áo ở sàn phòng ăn. Cạnh cầu thang là chỗ Julia để áo.', 'coat'),
          ('laptop', 'G', 'She brought it to the balcony: Daisy mang máy ra ban công rồi quên ở đó.', 'laptop')]
Lp = {n: pic(U, f'l3_{f}', 65, i, (2, 2, 2, 2)) for i, (n, _, _, f) in enumerate(things)}
Lo = [pic(U, f'l3_{c}', 66, i, (1, 1, 1, 1)) for i, c in enumerate('ABCDEFGH')]
part3 = section('picture_match', 'Part 3. Listen and write a letter in each box.',
                '**Aunt Lucy is telling Julia about the things her daughter Daisy put in the wrong place and about the places she found them in. Which thing did Daisy put in each place?**\n\nCô Lucy kể cho Julia nghe về những đồ vật mà con gái cô là Daisy để sai chỗ. Nghe rồi chạm vào từng đồ vật và chọn tranh nơi Daisy đã để nó.',
                [dict(id=f, question=n, imageUrl=Lp[n], answer=a, explanation=e, **({'isExample': True} if n == 'towel' else {})) for n, a, e, f in things],
                pictureOptions=[dict(id=c, imageUrl=Lo[i]) for i, c in enumerate('ABCDEFGH')], audioUrl=audio(U, 3), transcript=script(L3))

L4 = """
# How did Paul get to the lake?
Girl: Did you enjoy your holiday, Paul? || Kỳ nghỉ của cậu vui không, Paul?
Boy: It was fantastic! I liked our trip to the lake best! I sailed on a boat! || Tuyệt lắm! Tớ thích nhất chuyến đi đến hồ! Tớ được đi thuyền đấy!
Girl: It was up in a mountain! How did you get there? || Hồ ở tận trên núi mà! Nhà cậu đến đó bằng cách nào?
Boy: We couldn't take our horses, so we rode our bikes. || Nhà tớ không mang ngựa đi được nên đạp xe đến.
# One. Which model plane is Fred making?
Woman: That's a nice model plane you're making, Fred. Is it your third one? || Chiếc máy bay mô hình con đang làm đẹp quá, Fred. Đây là chiếc thứ ba của con à?
Boy: Yes, Mum. My first was yellow. || Vâng, mẹ ạ. Chiếc đầu tiên màu vàng.
Woman: And your second was blue, wasn't it? || Còn chiếc thứ hai màu xanh dương, đúng không?
Boy: Yes, that's right. || Vâng, đúng ạ.
Woman: Well, I like this green one best. || Mẹ thì thích chiếc màu xanh lá này nhất.
# Two. Which boy is Jack?
Girl: Who's your best friend, Jim? || Bạn thân nhất của cậu là ai, Jim?
Boy: Oh, it's Jack. That's the boy with the blond hair. He's very tall. || À, là Jack. Đó là bạn tóc vàng. Cậu ấy cao lắm.
Girl: You mean the one in the purple sweater? || Ý cậu là bạn mặc áo len tím à?
Boy: No, that's not him. Jack has got curly hair. || Không, không phải cậu ấy. Jack có tóc xoăn cơ.
# Three. How much sugar did Clare put in the cake?
Woman: This is a great cake, Clare. Well done! || Cái bánh này ngon quá, Clare. Con giỏi lắm!
Girl: Thanks, Mum. But it took me all afternoon to make it. || Con cảm ơn mẹ. Nhưng con làm mất cả buổi chiều đấy ạ.
Woman: Oh, why? || Ồ, sao vậy?
Girl: There was only one cup of sugar and I had to put two in the cake. || Nhà mình chỉ còn một cốc đường mà con phải cho hai cốc vào bánh.
Woman: What did you do? || Thế con làm thế nào?
Girl: I went to the lady who lives at number fifteen, and she gave me some! || Con sang nhà cô ở số mười lăm và cô ấy cho con một ít!
# Four. When does Square Café open?
Woman: Oh, look at the clock, Daisy. || Ôi, con nhìn đồng hồ kìa, Daisy.
Girl: Wow, it's 3 o'clock! || Ôi, 3 giờ rồi!
Woman: I'm hungry. Let's go to Square Café and have lunch. || Mẹ đói rồi. Mình đến quán Square Café ăn trưa đi.
Girl: I don't think it's open now, Mum. || Con nghĩ giờ này quán không mở cửa đâu, mẹ ạ.
Woman: Yes, it is. It opens at 9 in the morning and closes at 6 in the evening. || Có chứ. Quán mở cửa lúc 9 giờ sáng và đóng cửa lúc 6 giờ tối.
# Five. What was Jane's book about?
Man: Jane, did you read the book Grandpa brought you on your birthday? || Jane, con đã đọc quyển sách ông tặng con hôm sinh nhật chưa?
Girl: Yes, I did, Dad. And I gave it to my friend Kim to read, too. || Con đọc rồi, bố ạ. Con còn đưa cho bạn Kim của con đọc nữa.
Man: Did you like it? || Con có thích không?
Girl: I loved it! It was a story about a nurse who found a sick cat and helped it get well. || Con thích lắm! Đó là truyện về một cô y tá tìm thấy một chú mèo ốm và giúp nó khỏe lại.
Man: An exciting story, then! Great. || Vậy là một câu chuyện hấp dẫn đấy! Tuyệt.
"""
TRIM4 = {'2A': (1, 3.5, 2.5, 1)}  # tranh này in lệch, dính viền trắng ở mép trên
def tick(qs):
    out = []
    for k, (page, first, q, vi, key, why) in enumerate(qs):
        out.append(dict(id=f'k{k}', question=q, translation=vi, answer=key, explanation=why,
                        pictureOptions=[dict(id=c, imageUrl=pic(U, f'l4_{k}{c}', page, first + i, TRIM4.get(f'{k}{c}', (1, 1, 1, 1)))) for i, c in enumerate('ABC')],
                        **({'isExample': True} if k == 0 else {})))
    return out
part4 = section('picture_choice', 'Part 4. Listen and tick the box.', 'Nghe từng đoạn hội thoại rồi chọn tranh đúng.', tick([
    (67, 0, 'How did Paul get to the lake?', 'Paul đến hồ bằng cách nào?', 'B', ''),
    (67, 3, 'Which model plane is Fred making?', 'Fred đang làm chiếc máy bay mô hình nào?', 'C', 'I like this green one best: chiếc đang làm màu xanh lá. Chiếc vàng là chiếc đầu tiên, chiếc xanh dương là chiếc thứ hai.'),
    (67, 6, 'Which boy is Jack?', 'Bạn trai nào là Jack?', 'B', "blond hair, very tall, curly hair: tóc vàng, rất cao và tóc xoăn. Bạn mặc áo tím không phải Jack, bạn ở tranh A thì thấp."),
    (68, 0, 'How much sugar did Clare put in the cake?', 'Clare cho bao nhiêu đường vào bánh?', 'B', 'I had to put two in the cake: phải cho hai cốc. Một cốc là số đường có sẵn ở nhà.'),
    (68, 3, 'When does Square Café open?', 'Quán Square Café mở cửa lúc mấy giờ?', 'C', 'It opens at 9 in the morning: mở cửa lúc 9 giờ sáng. Bây giờ là 3 giờ, còn 6 giờ tối là lúc đóng cửa.'),
    (68, 6, "What was Jane's book about?", 'Quyển sách của Jane kể về ai?', 'B', 'It was a story about a nurse: truyện về một cô y tá. Sinh nhật là dịp ông tặng sách, còn con vật trong truyện là mèo chứ không phải chó.')]),
    audioUrl=audio(U, 4), transcript=script(L4))

L5 = """
Man: Can you colour this picture of the street for me now? || Bây giờ cháu tô màu bức tranh đường phố này giúp chú nhé?
Girl: Yes. Look, that man is coming out of the library. || Vâng ạ. Chú xem, ông kia đang đi ra khỏi thư viện.
Man: That's right. He's got two books. Colour those, please. || Đúng rồi. Ông ấy có hai quyển sách. Cháu tô hai quyển đó nhé.
Girl: OK. What colour? || Vâng. Màu gì ạ?
Man: Make them green. || Tô màu xanh lá.
# One
Man: Now, I'd like you to colour the door. || Bây giờ cháu tô cánh cửa nhé.
Girl: You mean the one to the library? || Ý chú là cửa thư viện ạ?
Man: No, the one to the building next to it. Colour it with your red pencil, please. || Không, cửa của tòa nhà bên cạnh cơ. Cháu tô bằng bút chì đỏ nhé.
Girl: OK. It has a big circle on it. || Vâng. Trên cửa có một hình tròn to ạ.
Man: That's right. || Đúng rồi.
# Two
Girl: Can I colour a car now? || Giờ cháu tô ô tô được không ạ?
Man: All right. Colour one of the cars in front. It's got a motorbike behind it. || Được. Cháu tô một chiếc ô tô ở phía trước. Chiếc có xe máy chạy phía sau.
Girl: Can I colour it yellow? || Cháu tô màu vàng được không ạ?
Man: Yes, that's a good idea. || Được, ý hay đấy.
Girl: Great! || Tuyệt!
# Three
Girl: There's a shop with some people outside. || Có một cửa hàng, bên ngoài có mấy người ạ.
Man: That's right. I'd like you to colour the bag of the woman near the window. || Đúng rồi. Cháu tô chiếc túi của người phụ nữ gần cửa kính nhé.
Girl: The one who's looking in the shop window with the man? || Cô đang cùng chú kia nhìn vào cửa kính của cửa hàng ạ?
Man: That's right. Can you colour her bag brown? || Đúng rồi. Cháu tô túi của cô ấy màu nâu được không?
Girl: OK. || Vâng ạ.
# Four
Girl: Can I do some writing, too? || Cháu viết chữ nữa được không ạ?
Man: Yes. I'd like you to write the word 'cinema'. || Được. Cháu viết từ "cinema" nhé.
Girl: Where? || Ở đâu ạ?
Man: Above the door that's red now. I think that's what this place is. || Phía trên cánh cửa vừa tô đỏ. Chú nghĩ nơi đó là rạp chiếu phim.
Girl: OK. || Vâng ạ.
# Five
Man: Now, colour the man's motorbike helmet. || Bây giờ cháu tô mũ bảo hiểm đi xe máy của người đàn ông.
Girl: All right. Can I colour it blue? || Vâng. Cháu tô màu xanh dương được không ạ?
Man: No, I'd like you to colour it orange. It's easier to see when you drive. || Không, cháu tô màu cam nhé. Đi đường màu đó dễ nhìn thấy hơn.
Girl: Oh! OK. || Ồ! Vâng ạ.
Man: That's great! Well done! || Đẹp lắm! Cháu giỏi quá!
"""
part5 = colour_task(U, 69, 0, [
    dict(isExample=True, answer='green', x=28, y=49.3, r=5, explanation=''),
    dict(answer='red', x=60, y=38, r=6, areas=[[(55.7,32.2),(64.3,30.3),(64.3,44.4),(60,45.4),(55.9,46.3)]], explanation='the door of the building next to the library, with a big circle: cửa tòa nhà cạnh thư viện, có hình tròn to. Cửa thư viện có hai tay nắm.'),
    dict(answer='yellow', x=21, y=69.5, r=12.5, areas=[[(6.1,72),(6.7,71.2),(6.4,70),(6.6,69),(7,68.3),(8.2,67.8),(9.6,67.4),(11.2,67.2),(11.1,66.2),(11.3,65.7),(12.7,65.8),(12.9,64.3),(13.4,63.2),(14.6,62.5),(17,61.3),(20,60.3),(22.5,59.9),(24.5,59.9),(26.7,60.4),(28.8,61.2),(30.4,62.2),(32.8,62.9),(34.6,63.9),(35.5,65.3),(35.8,66.8),(36.1,67.8),(35.9,68.5),(33,71.2),(32.6,71.1),(32.3,73),(31.7,74.2),(30.6,74.7),(29.6,74.3),(29.1,73.4),(23.8,76),(23.3,77.6),(22.2,78.7),(21.2,78.8),(20.1,78.2),(19.6,78),(18.7,78.6),(16.3,78.6),(13.6,78),(10,76.6),(7.8,75.1),(6.4,73.3)]], explanation="It's got a motorbike behind it: chiếc ô tô bên trái chạy trước, xe máy của cô đội mũ chạy phía sau cùng làn đường."),
    dict(answer='brown', x=80, y=37, r=3, areas=[[(79.1,36),(80,36.3),(80.6,35.9),(81,34.9),(81.35,35),(81.2,37.2),(81,38.6),(80.6,39),(79.2,39),(78.5,38.8),(78.3,38.3),(78.8,37)]], explanation="the bag of the woman looking in the shop window with the man: túi của cô đang cùng chú kia nhìn vào cửa kính. Cô đứng một mình bên phải không phải người cần tô."),
    dict(kind='write', answer='CINEMA', acceptedAnswers=['cinema'], x=55.3, y=24.5, explanation="Write the word 'cinema' above the red door: viết phía trên cánh cửa màu đỏ."),
    dict(answer='orange', x=48.2, y=68.4, r=4, areas=[[(46.3,69),(46.2,68.3),(46.5,67.6),(47.1,66.9),(48,66.6),(48.9,66.6),(49.9,66.9),(50.7,67.5),(51.1,68.2),(51.35,69.4),(50.1,69.6),(49,69.9),(47.5,70),(46.2,69.9),(45.1,69.7),(44.8,69.5),(45.1,69.2),(45.6,69)]], explanation="the man's motorbike helmet: mũ bảo hiểm của người đàn ông có râu đi xe máy. Người đi xe máy kia là phụ nữ."),
], L5)

W = word
voc_things = [
    W('towel', 'khăn tắm', '/ˈtaʊəl/', 'n.', Lp['towel'], 'I found her towel in the garden.', 'Cô thấy khăn tắm của nó ở ngoài vườn.', 'A2'),
    W('roller skates', 'giày trượt patin', '/ˈrəʊlə skeɪts/', 'n.', Lp['roller skates'], "The worst is Daisy's roller skates.", 'Tệ nhất là đôi giày trượt của Daisy.', 'A2'),
    W('toy', 'đồ chơi', '/tɔɪ/', 'n.', Lp["kitten's toy"], "It's looking for its toy.", 'Nó đang tìm đồ chơi.'),
    W('DVD', 'đĩa DVD', '/ˌdiː viː ˈdiː/', 'n.', Lp['DVDs'], 'Daisy put some of her DVDs in the kitchen.', 'Daisy để mấy chiếc đĩa DVD trong bếp.'),
    W('coat', 'áo khoác', '/kəʊt/', 'n.', Lp['coat'], 'Where does she put her coat?', 'Em ấy để áo khoác ở đâu?'),
    W('laptop', 'máy tính xách tay', '/ˈlæptɒp/', 'n.', Lp['laptop'], 'Do you like my new laptop?', 'Cô có thích máy tính xách tay mới của cháu không?')]
voc_places = [
    W('kitchen', 'nhà bếp', '/ˈkɪtʃɪn/', 'n.', Lo[0], 'Daisy put some of her DVDs in the kitchen.', 'Daisy để mấy chiếc đĩa DVD trong bếp.'),
    W('bedroom', 'phòng ngủ', '/ˈbedruːm/', 'n.', Lo[1], 'I want her to put them in her bedroom.', 'Cô muốn nó cất chúng trong phòng ngủ.'),
    W('stairs', 'cầu thang', '/steəz/', 'n.', Lo[2], 'I put mine by the stairs.', 'Cháu để áo cạnh cầu thang.', 'A2'),
    W('bathroom', 'phòng tắm', '/ˈbɑːθruːm/', 'n.', Lo[3], 'She puts them in the bathroom.', 'Nó để chúng trong phòng tắm.'),
    W('dining room', 'phòng ăn', '/ˈdaɪnɪŋ ruːm/', 'n.', Lo[4], 'She puts it on the floor in the dining room.', 'Nó vứt áo xuống sàn phòng ăn.'),
    W('basement', 'tầng hầm', '/ˈbeɪsmənt/', 'n.', Lo[5], "The toy is in the basement.", 'Đồ chơi ở dưới tầng hầm.', 'A2'),
    W('balcony', 'ban công', '/ˈbælkəni/', 'n.', Lo[6], 'She brought it to the balcony.', 'Nó mang máy ra ban công.', 'A2'),
    W('garden', 'khu vườn', '/ˈɡɑːdn/', 'n.', Lo[7], 'She likes drinking tea in the garden.', 'Cô ấy thích uống trà ngoài vườn.')]
listening = lesson('Movers 2 · Unit 4 – Listening (Nghe)', 'Ảnh gia đình, đi trung tâm mua sắm, đồ vật để sai chỗ, tô màu đường phố', Pl2,
                   [('Things – Đồ vật', voc_things), ('Places at home – Nơi trong nhà', voc_places)], [part1, part2, part3, part4, part5])

# ================= READING & WRITING =================
names1 = ['a road', 'a driver', 'salad', 'a goal', 'the moon', 'toothache', 'a player', 'an email']
R1 = {n: pic(U, 'r1_' + n.split()[-1], 70, i, (2, 2, 2, 19.5)) for i, n in enumerate(names1)}
rw1 = section('picture_match', 'Part 1. Look and read. Choose the correct words.', 'Đọc từng câu, rồi chạm vào tranh có từ đúng. Bấm loa để nghe từ.', [
    dict(id='vd', isExample=True, question='People, cars, lorries and motorbikes travel on this to go from one place to another.', translation='Người, ô tô, xe tải và xe máy đi trên thứ này để đi từ nơi này đến nơi khác.', answer='A', explanation=''),
    dict(question='You make this with lots of vegetables, and some people eat it for lunch.', translation='Em làm món này từ nhiều loại rau, và một số người ăn nó vào bữa trưa.', hint='Đây là một món ăn, thường trộn trong bát to.', answer='C', explanation='salad: sa-lát, rau trộn.'),
    dict(question='People who score one of these are very happy.', translation='Những người ghi được một thứ này thì rất vui.', hint='"score" là ghi điểm. Em thấy điều này trong một trận bóng đá.', answer='D', explanation='a goal: bàn thắng. score a goal: ghi một bàn thắng.'),
    dict(question='When you have this, you must go to the dentist.', translation='Khi bị thế này, em phải đi khám nha sĩ.', hint='"dentist" là bác sĩ chữa răng.', answer='F', explanation='toothache: đau răng. tooth: cái răng, ache: đau.'),
    dict(question='This person sits in the front of a car, and makes it go where they want it to.', translation='Người này ngồi phía trước ô tô và cho xe chạy đến nơi mình muốn.', hint='Tìm từ chỉ một người.', answer='B', explanation='a driver: người lái xe. drive: lái xe.'),
    dict(question='You need to have internet on your laptop or tablet to send this kind of message.', translation='Máy tính xách tay hoặc máy tính bảng của em phải có mạng thì mới gửi được loại tin nhắn này.', hint='Thứ này gửi qua mạng, không cần phong bì hay tem.', answer='H', explanation='an email: thư điện tử.')],
    pictureOptions=[dict(id='ABCDEFGH'[i], imageUrl=R1[n], text=n) for i, n in enumerate(names1)])

rw2 = mcq('Part 2. Read the text and choose the best answer.', 'Vicky đang nói chuyện với Charlie. Chọn câu trả lời đúng nhất của Charlie.\n\n*Ví dụ: **Vicky:** Did you go to the beach last weekend, Charlie? – **Charlie:** Yes, I went with my family.*', [
    ('Vicky: What was the weather like?', ["I didn't see it.", 'It was better.', 'It was sunny and hot.'], 'C', '"What was the weather like?" hỏi thời tiết thế nào. "It was sunny and hot": trời nắng và nóng.', 'Vicky hỏi về thời tiết.', 'Thời tiết thế nào?'),
    ('Vicky: So, did you go for a swim?', ['Yes, I love swimming.', 'Yes, they all did.', 'Yes, I can.'], 'A', 'Vicky hỏi Charlie có đi bơi không. "Yes, I love swimming": Có, tớ thích bơi lắm. Hỏi "you" nên không trả lời "they"; hỏi "did" nên không trả lời "can".', 'Câu hỏi dùng "did you".', 'Thế cậu có đi bơi không?'),
    ('Vicky: Did you see any fish there?', ['Yes, there were lots of fish.', 'There were no bees.', "No, I don't."], 'A', '"Yes, there were lots of fish": Có, có rất nhiều cá. Câu hỏi "Did you…?" thì phủ định là "No, I didn\'t".', 'Vicky hỏi về con gì?', 'Cậu có thấy con cá nào ở đó không?'),
    ('Vicky: Me too! And did you go sailing with your parents?', ['Yes, they did.', 'Yes, we do.', 'Yes, I did.'], 'C', '"Did you…?" → "Yes, I did."', 'Hỏi "did you" thì trả lời bằng "I" và "did".', 'Tớ cũng thế! Cậu có đi thuyền buồm với bố mẹ không?'),
    ('Vicky: Would you like to go again with me?', ["I don't understand.", 'Yes, I think it is.', 'Great idea!'], 'C', '"Would you like to…?" là lời rủ. Đáp lại: "Great idea!" = Ý hay đấy!', 'Đây là một lời rủ.', 'Cậu có muốn đi lần nữa cùng tớ không?'),
    ('Vicky: We can make some sandwiches to take with us.', ["Yes, I'd like that!", "No, I don't.", 'Yes, they are.'], 'A', 'Vicky đưa ra ý kiến. "Yes, I\'d like that!": Ừ, tớ thích thế!', 'Vicky vừa đưa ra một ý kiến hay.', 'Bọn mình có thể làm ít bánh mì kẹp để mang theo.')],
    imageUrl=pic(U, 'r2', 72, 0))

R3 = {n: pic(U, 'r3_' + n, 75, b, (2, 3, 2, 3)) for n, b in {
    'rabbit': (197, 395, 207, 116), 'quiet': (451, 397, 207, 116), 'plants': (706, 399, 206, 115),
    'washing': (196, 582, 207, 116), 'quick': (450, 584, 207, 116), 'feed': (705, 585, 206, 116),
    'bird': (195, 780, 207, 116), 'cage': (441, 781, 206, 116), 'cleverer': (704, 782, 206, 116)}.items()}
bank = list(R3)
rw3 = gaps('Part 3. Read the story. Choose a word from the box.', 'Đọc truyện, chạm vào một từ trong hộp rồi chạm vào chỗ trống. Có vài từ không dùng đến.', [
    ("Last week, Jim invited me to his house to show me his new pet rabbit. 'His name is Snow,' Jim said, 'because he's all white.' We played with Snow on the grass. When we threw a small ball to him, he picked it up and brought it to us. 'Wow! He's [gap] than my dog!' I said to Jim.\n\n", [(['cleverer'], 'Có "than" nên cần so sánh hơn: cleverer than (thông minh hơn). Thỏ biết nhặt bóng mang về.')], '', ''),
    ("'I think he's hungry. Would you like to [gap] him?' Jim asked and gave me a carrot.", [(['feed'], 'Would you like to + động từ. Thỏ đói và Jim đưa cà rốt, nên là feed: cho ăn.')], '', ''),
    ("When I held the carrot in front of him, Snow took it and hopped away under the [gap] in the garden.\n\n", [(['plants'], 'the + danh từ. Thỏ chạy vào dưới các cây (plants) trong vườn.')], '', ''),
    ("Jim and I looked for him, but we couldn't find him. 'I don't want to lose him,' said Jim. We were very sad. Everything was [gap] in the garden. And then, there was a noise.", [(['quiet'], 'was + tính từ. Mọi thứ yên lặng (quiet), rồi bỗng có tiếng động (a noise).')], '', ''),
    ("'It's coming from those flowers!' I said. We looked behind them, and there was Snow eating his carrot! 'Let's put him back in his [gap],' said Jim and picked up his naughty pet.", [(['cage'], 'put him back in his cage: cho nó về lại chuồng.')], '', '')],
    bank=bank, bank_images=[R3[b] for b in bank], paragraph=True)
rw3b = mcq('Part 3 (câu 6). Now choose the best name for the story.', 'Chọn tên hay nhất cho câu chuyện ở trên.', [
    ('What is the best name for the story?', ['Snow picks up a ball', 'The day I met Snow', "Cleaning Snow's cage"], 'B', 'Cả câu chuyện kể về ngày bạn nhỏ đến nhà Jim và gặp chú thỏ Snow. Nhặt bóng chỉ là một phần ở đầu truyện, còn dọn chuồng thì không có trong truyện.', 'Tên truyện phải nói được ý của cả câu chuyện.', 'Tên nào hay nhất cho câu chuyện?')])

rw4 = choice_text('Part 4. Read the text. Choose the right words.', '**Shopping centres** – Đọc bài về trung tâm mua sắm và chọn từ đúng.\n\n*Ví dụ: Shopping centres are huge buildings with many different shops **inside** them.*', [
    'Shopping centres are huge buildings with many different shops inside them.\n\nPeople go to them to buy ',
    (['everyone', 'everything', 'every'], 'everything', 'everything: mọi thứ. everyone là mọi người, còn every phải đi với một danh từ.'), ' they need in one place: clothes, shoes, laptops or toys.\n\n',
    (['Another', 'More', 'Most'], 'Most', 'Most shopping centres: hầu hết các trung tâm mua sắm. Another chỉ đi với danh từ số ít.'), ' shopping centres have three or four floors. People take one of the large lifts or the stairs to go ',
    (['from', 'above', 'at'], 'from', 'from one floor to another: từ tầng này sang tầng khác.'), ' one floor to another.\n\nThere are also cinemas and cafés in shopping centres. So, people can watch a film or eat something after they go ',
    (['shopping', 'shop', 'shopped'], 'shopping', 'go + V-ing: go shopping (đi mua sắm).'), '.\n\nIt is easy to go to most shopping centres because there are many bus stops and train stations near them. And there are large car parks for people ',
    (['which', 'who', 'where'], 'who', 'people who drive: những người lái xe. Nói về người thì dùng who.'), ' drive, too.'],
    imageUrl=pic(U, 'r4', 76, 0, (6.3, 10.9, 7, 65.8)))

S5 = [pic(U, f'r5_{i + 1}', 78 + i, 0, (.5, .5, .5, .5)) for i in range(3)]
rw5 = gaps('Part 5. Read the story. Write some words to complete the sentences.', f'''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

### A picnic in the mountains

![Chuẩn bị lên đường]({S5[0]})

Last Sunday, Sue's family wanted to go on a trip to the countryside.

'How about a picnic in the mountains?' said Sue's mum. 'Great!' said Sue, 'Let's make something to eat!'

The family put some cheese sandwiches and lemonade in a bag and then went to their car.

'Shall we take Ben with us?' asked Sue.

Her father looked at their dog. 'No. Ben gets sick in the car,' he said.

![Bên thác nước]({S5[1]})

In the car, the family talked about where to stop.

'Shall we stop near that big waterfall?' said Sue.

'Yes, let's!' her mother said. 'I want to take a photo here.'

'All right,' said Sue's father.

After they stopped and got out, Sue looked for their picnic bag at the back of the car.

'Oh, no!' she said. 'I think our food is at home!'

![Ben trong vườn]({S5[2]})

They took some photos and the family looked for a place to get some food.

'There's nothing near here,' said Sue's father after he looked at his map. 'Let's go back. We're all hungry.'

'Yes. And our cheese sandwiches are at home!' said Sue.

But when they got home, the bag with the food was not in the kitchen. Sue went outside into the garden, and she saw why.

'Mum, Dad!' she shouted. 'I found our picnic. Ben's eating it!'

---

*Ví dụ: Last Sunday, Sue's family went on **a trip** to the countryside. Sue's mum thought **a picnic** in the mountains was a good idea.*''', [
    ('Sue and her parents made some [gap] to eat.', [(['sandwiches', 'cheese sandwiches'], 'The family put some cheese sandwiches … in a bag: bánh mì kẹp phô mai. Lemonade là đồ uống, không phải đồ ăn.')], 'Trong túi có món gì để ăn?', 'Sue và bố mẹ làm vài … để ăn.'),
    ("They didn't take their dog because he gets [gap] the car.", [(['sick in', 'sick'], 'Ben gets sick in the car: Ben bị say xe.\n(Đáp án sách ghi "sick", nhưng câu cần đủ "sick in" mới đúng ngữ pháp.)')], 'Đọc lại câu bố nói về Ben. Có 2 từ.', 'Họ không mang chó theo vì nó … ô tô.'),
    ('Sue wanted to have their picnic near a [gap].', [(['waterfall', 'big waterfall'], 'Shall we stop near that big waterfall?: gần thác nước to.')], 'Sue muốn dừng xe gần chỗ nào?', 'Sue muốn đi dã ngoại gần một …'),
    ("Sue's mum wanted to [gap].", [(['take a photo', 'take photos', 'take some photos'], "'I want to take a photo here': mẹ muốn chụp ảnh.")], 'Mẹ nói "I want to …".', 'Mẹ của Sue muốn …'),
    ("Sue [gap] the food in the car, but she couldn't find it.", [(['looked for'], 'Sue looked for their picnic bag: Sue tìm túi đồ ăn. look for: tìm.')], 'Có 2 từ, động từ ở thì quá khứ.', 'Sue … đồ ăn trong xe nhưng không thấy.'),
    ('The family went home because they were [gap].', [(['hungry', 'all hungry'], "Let's go back. We're all hungry: cả nhà đều đói.")], 'Bố nói cả nhà thấy thế nào?', 'Cả nhà về vì họ …'),
    ('When they got back, they found their food [gap] in the garden.', [(['outside'], 'Sue went outside into the garden: Sue ra ngoài vườn và thấy đồ ăn ở đó.')], 'Đồ ăn không ở trong bếp. Tìm từ trái nghĩa với "inside".', 'Khi về đến nhà, họ thấy đồ ăn ở … trong vườn.')])

def dot(*a):
    return [x for s in a for x in (s, s + '.')]
R6 = pic(U, 'r6', 81, 0, (.4, .4, .4, .4))
rw6 = gaps('Part 6. Look and read and write (câu 1–4).', "Nhìn tranh, hoàn thành câu và trả lời câu hỏi.\n\n*Ví dụ: There is one grown-up in the **supermarket**. – What's the woman wearing around her neck? **a pink scarf***", [
    ('The girl is wearing a purple [gap].', [(['coat', 'jacket'], 'a purple coat: áo khoác màu tím. Váy của bạn ấy màu đỏ.')], 'Bạn gái mặc gì màu tím?', 'Bạn gái đang mặc một chiếc … màu tím.'),
    ("The woman's hair is blonde and the girl's hair is [gap].", [(['brown'], 'brown: màu nâu.')], 'Nhìn tóc của bạn gái đội mũ len.', 'Tóc của cô ấy màu vàng, còn tóc của bạn gái màu …'),
    ('What is one of the boys eating? [gap]', [(dot('a sandwich', "he's eating a sandwich", 'he is eating a sandwich', 'sandwich', 'one of the boys is eating a sandwich'), 'a sandwich: một chiếc bánh mì kẹp.')], 'Nhìn bạn trai mặc áo xanh dương ở bên trái. Món này làm từ bánh mì.', 'Một trong các bạn trai đang ăn gì?'),
    ('What is the woman buying? [gap]', [(dot('some vegetables', 'vegetables', "she's buying some vegetables", "she's buying vegetables", 'she is buying some vegetables', 'she is buying vegetables', 'fruit and vegetables', 'vegetables and fruit', "she's buying fruit and vegetables", 'she is buying fruit and vegetables'), '(some) vegetables: rau củ. Trong xe đẩy có cà tím, cà chua, rau xanh.')], 'Nhìn vào xe đẩy của cô ấy.', 'Cô ấy đang mua gì?')],
    imageUrl=R6)
rw6b = section('open_answer', 'Part 6 (câu 5–6). Now write two sentences about the picture.', 'Nhìn tranh ở trên và viết hai câu tiếng Anh. Viết xong thì bấm **Câu mẫu** để so sánh.', [
    dict(id='w5', question='Sentence 1', hint='The boy in the yellow T-shirt is …ing …', sampleAnswer='The boy in the yellow T-shirt is pointing at flowers.', explanation='Bạn trai mặc áo phông vàng đang chỉ vào những bông hoa.'),
    dict(id='w6', question='Sentence 2', hint='The boy in the red jacket is standing …', sampleAnswer='The boy in the red jacket is standing near some boxes.', explanation='Bạn trai mặc áo khoác đỏ đang đứng gần mấy chiếc hộp.')])

voc_r1 = [
    W('road', 'con đường', '/rəʊd/', 'n.', R1['a road'], 'Cars and lorries travel on a road.', 'Ô tô và xe tải đi trên đường.', 'A2'),
    W('driver', 'người lái xe', '/ˈdraɪvə/', 'n.', R1['a driver'], 'The driver sits in the front of a car.', 'Người lái xe ngồi phía trước ô tô.', 'A2'),
    W('salad', 'sa-lát, rau trộn', '/ˈsæləd/', 'n.', R1['salad'], 'You make salad with lots of vegetables.', 'Em làm sa-lát từ nhiều loại rau.', 'A2'),
    W('goal', 'bàn thắng', '/ɡəʊl/', 'n.', R1['a goal'], 'People who score a goal are very happy.', 'Những người ghi được bàn thắng rất vui.', 'A2'),
    W('moon', 'mặt trăng', '/muːn/', 'n.', R1['the moon'], level='A2'),
    W('toothache', 'đau răng', '/ˈtuːθeɪk/', 'n.', R1['toothache'], 'When you have toothache, you must go to the dentist.', 'Khi đau răng, em phải đi khám nha sĩ.', 'A2'),
    W('player', 'cầu thủ, người chơi', '/ˈpleɪə/', 'n.', R1['a player'], level='A2'),
    W('email', 'thư điện tử', '/ˈiːmeɪl/', 'n.', R1['an email'], 'You need to have internet to send an email.', 'Phải có mạng thì mới gửi được thư điện tử.', 'A2')]
voc_r3 = [
    W('rabbit', 'con thỏ', '/ˈræbɪt/', 'n.', R3['rabbit'], 'Jim has got a new pet rabbit.', 'Jim có một chú thỏ cưng mới.', 'A2'),
    W('quiet', 'yên lặng', '/ˈkwaɪət/', 'adj.', R3['quiet'], 'Everything was quiet in the garden.', 'Mọi thứ trong vườn đều yên lặng.', 'A2'),
    W('plant', 'cây', '/plɑːnt/', 'n.', R3['plants'], 'Snow hopped away under the plants.', 'Snow nhảy vào dưới những cái cây.', 'A2'),
    W('wash', 'tắm, rửa', '/wɒʃ/', 'v.', R3['washing'], "He's washing the car.", 'Chú ấy đang rửa ô tô.'),
    W('quick', 'nhanh', '/kwɪk/', 'adj.', R3['quick'], level='A2'),
    W('feed', 'cho ăn', '/fiːd/', 'v.', R3['feed'], 'Would you like to feed him?', 'Cậu có muốn cho nó ăn không?', 'A2'),
    W('bird', 'con chim', '/bɜːd/', 'n.', R3['bird']),
    W('cage', 'cái lồng, chuồng', '/keɪdʒ/', 'n.', R3['cage'], "Let's put him back in his cage.", 'Mình cho nó về lại chuồng đi.', 'A2'),
    W('clever', 'thông minh', '/ˈklevə/', 'adj.', R3['cleverer'], "He's cleverer than my dog!", 'Nó thông minh hơn chó của tớ!', 'A2')]
reading = lesson('Movers 2 · Unit 4 – Reading & Writing (Đọc và Viết)', 'Một ngày ở biển, chú thỏ Snow, trung tâm mua sắm, chuyến dã ngoại trên núi', S5[2],
                 [('Words in Part 1 – Từ vựng phần 1', voc_r1), ('Words in Part 3 – Từ vựng phần 3', voc_r3)], [rw1, rw2, rw3, rw3b, rw4, rw5, rw6, rw6b])

# ================= SPEAKING =================
# Trang 112 in ngang. Xoay thẳng thì khung 1 (áo len, bản đồ) ở bên trái, đúng thứ tự lời thoại sách, nên khung 0 là tranh thứ hai.
# x, y đọc trên khung 0 đã xoay thẳng.
diffs = [
    (9, 23, 11, "There's a map on this wall, but here there's a picture of a rainbow on this wall.", 'Trên tường này có bản đồ, còn trên tường này có bức vẽ cầu vồng.'),
    (73, 83, 10, 'Here the boy is reading a comic, but here the boy is playing with a tablet.', 'Ở đây bạn trai đang đọc truyện tranh, còn ở đây bạn ấy đang chơi máy tính bảng.'),
    (86, 66.5, 9, 'This boy is hot, but this boy is sick.', 'Bạn trai này đang thấy nóng, còn bạn trai này bị ốm.'),
    (33, 85.5, 6.5, 'This girl has got a square rubber, but this one has got a round rubber.', 'Bạn gái này có cục tẩy hình vuông, còn bạn này có cục tẩy hình tròn.')]
sp1 = section('picture_find', 'Part 1. Find the differences.',
              'Hai tranh gần giống nhau. Chạm vào các chỗ **khác nhau** ở tranh thứ hai, rồi đọc to câu tiếng Anh hiện ra.',
              [dict(id='vd', isExample=True, x=81, y=25, r=8, explanation='Here the teacher is wearing a sweater, and here the teacher is wearing a scarf.\nỞ đây cô giáo mặc áo len, còn ở đây cô giáo quàng khăn.')]
              + [dict(id=f'd{i + 1}', x=x, y=y, r=r, explanation=f'{en}\n{vi}') for i, (x, y, r, en, vi) in enumerate(diffs)],
              imageUrl=pic(U, 's1a', 112, 1, (.5, .5, .5, .5), rotate=-90), imageUrl2=pic(U, 's1b', 112, 0, (.5, .5, .5, .5), rotate=-90))

# trim tính trên trang chưa xoay: trên = phần trắng bên phải tranh 1, dưới/phải = ô số thứ tự ở góc
st = [pic(U, f's2_{i + 1}', 113, b, tr, rotate=-90) for i, (b, tr) in enumerate([(2, (1, 15, 1, 9.5)), (3, (1, 1, 10.5, 1)), (1, (1, 1, 10.5, 1)), (0, (1, 1, 10.5, 1))])]
sp2 = section('open_answer', 'Part 2. Picture story: A trip to the mountain', 'Tranh 1 đã được kể mẫu. Nhìn tranh 2, 3, 4 và kể tiếp câu chuyện. Con có thể **nói to** hoặc **viết**, rồi bấm **Câu mẫu** để nghe.', [
    dict(id='p1', isExample=True, imageUrl=st[0], question='Picture 1', sampleAnswer='Peter is in the mountain with his dad. They are climbing up. They are having fun.', explanation='Peter đang ở trên núi cùng bố. Hai bố con đang leo lên. Họ rất vui.'),
    dict(id='p2', imageUrl=st[1], question="Where is Peter, now? Did he fall down? Is he all right? What's his dad doing? Why?", translation='Peter đang ở đâu? Bạn ấy bị ngã à? Bạn ấy có sao không? Bố đang làm gì? Vì sao?', hint='on the ground, fell down, hurt his arm, phone', sampleAnswer='Peter is on the ground now. He fell down and hurt his arm. His dad is calling for help on his phone.', explanation='Peter đang ngồi dưới đất. Bạn ấy bị ngã và đau tay. Bố đang gọi điện thoại nhờ giúp đỡ.'),
    dict(id='p3', imageUrl=st[2], question='What can you see, now? What is Peter doing? Who is with Peter?', translation='Bây giờ con thấy gì? Peter đang làm gì? Ai đi cùng Peter?', hint='helicopter, get into, doctor', sampleAnswer='A helicopter is here now. Peter is getting into it with his dad and a doctor.', explanation='Một chiếc trực thăng đã đến. Peter đang lên trực thăng cùng bố và một bác sĩ.'),
    dict(id='p4', imageUrl=st[3], question='Where is Peter now? What is the nurse bringing for him? Is he all right, now?', translation='Peter đang ở đâu? Cô y tá mang gì cho bạn ấy? Bạn ấy đã ổn chưa?', hint='in hospital, nurse, ice cream, smile', sampleAnswer='Peter is in hospital. He is in bed. A nurse is bringing him some ice cream. They are all smiling.', explanation='Peter đang ở bệnh viện. Bạn ấy nằm trên giường. Cô y tá mang kem cho bạn ấy. Mọi người đều mỉm cười.')])

sp3 = odd_task(U, 114, [
    ('C', "The bedroom is different. Writing, reading and working on the computer are things you do for homework. A bedroom isn't homework. It's a part of a house.", 'Phòng ngủ khác loại. Viết, đọc và dùng máy tính là những việc em làm khi học bài. Phòng ngủ không phải việc học, nó là một phần của ngôi nhà.'),
    ('B', 'The towel is different. A funfair, a circus and a cinema are all places. You go there for fun. You dry your body after a shower with a towel.', 'Khăn tắm khác loại. Khu vui chơi, rạp xiếc và rạp chiếu phim đều là nơi em đến để vui chơi. Em dùng khăn để lau người sau khi tắm.'),
    ('D', 'Going to sleep is different. Wake up, get dressed and have breakfast are all things you do in the morning. You go to sleep at night, not in the morning.', 'Đi ngủ khác loại. Thức dậy, mặc quần áo và ăn sáng đều là việc em làm vào buổi sáng. Em đi ngủ vào buổi tối, không phải buổi sáng.')],
    ('B', "The coat is different. Noodles, pancakes, and soup are all food. You eat them. You don't eat a coat. You wear it.", 'Áo khoác khác loại. Mì, bánh kếp và súp đều là đồ ăn. Em ăn chúng. Em không ăn áo khoác, em mặc nó.'))
pic(U, 's3_2', 114, 2, (2, 2, 4.5, 2), rotate=-90)  # khung 2 dính viền đen ở mép dưới, cắt sâu hơn

sp4 = section('open_answer', "Part 4. Let's talk about holidays.", 'Nghe câu hỏi (bấm loa) rồi trả lời về kỳ nghỉ của con.', [
    dict(id='t1', question='How many holidays do you have in a year?', speak='How many holidays do you have in a year?', translation='Một năm con có mấy kỳ nghỉ?', hint='I have four / six …', sampleAnswer='I have four holidays in a year.', explanation='Một năm con có bốn kỳ nghỉ.'),
    dict(id='t2', question='Where do you like to go on your holidays?', speak='Where do you like to go on your holidays?', translation='Con thích đi đâu vào kỳ nghỉ?', hint='to the beach / mountains / islands', sampleAnswer='I like to go to the beach.', explanation='Con thích đi biển.'),
    dict(id='t3', question='What do you like doing on your holidays?', speak='What do you like doing on your holidays?', translation='Con thích làm gì vào kỳ nghỉ?', hint='playing with my friends / doing sports / listening to music', sampleAnswer='I like playing with my friends and doing sports.', explanation='Con thích chơi với các bạn và chơi thể thao.'),
    dict(id='t4', question='Tell me about your last holiday.', speak='Tell me about your last holiday.', translation='Con hãy kể về kỳ nghỉ vừa rồi của con.', hint='We went to … We swam / went fishing … It was …', sampleAnswer='We went to a lake. We went fishing every day. It was brilliant. I want to do it again.', explanation='Nhà con đi đến một cái hồ. Ngày nào nhà con cũng đi câu cá. Tuyệt lắm. Con muốn đi lần nữa.')])

O = {i: f'{URL}/u{U}/s3_{i}.webp' for i in range(16)}
voc_s = [
    W('noodles', 'mì sợi', '/ˈnuːdlz/', 'n.', O[12], 'Noodles are food.', 'Mì sợi là đồ ăn.', 'A2'),
    W('coat', 'áo khoác', '/kəʊt/', 'n.', O[8], 'You wear a coat.', 'Em mặc áo khoác.'),
    W('pancake', 'bánh kếp', '/ˈpænkeɪk/', 'n.', O[4], 'Pancakes are food.', 'Bánh kếp là đồ ăn.', 'A2'),
    W('soup', 'súp, canh', '/suːp/', 'n.', O[0], 'Soup is food.', 'Súp là đồ ăn.'),
    W('write', 'viết', '/raɪt/', 'v.', O[13], 'She is writing.', 'Bạn ấy đang viết.'),
    W('read', 'đọc', '/riːd/', 'v.', O[9], 'She is reading.', 'Bạn ấy đang đọc.'),
    W('bedroom', 'phòng ngủ', '/ˈbedruːm/', 'n.', O[5], 'A bedroom is a part of a house.', 'Phòng ngủ là một phần của ngôi nhà.'),
    W('work on a computer', 'làm việc trên máy tính', '/wɜːk ɒn ə kəmˈpjuːtə/', 'v. phr.', O[1], 'She is working on a computer.', 'Bạn ấy đang làm việc trên máy tính.'),
    W('funfair', 'khu vui chơi, hội chợ', '/ˈfʌnfeə/', 'n.', O[14], 'You go to a funfair for fun.', 'Em đến khu vui chơi để giải trí.', 'A2'),
    W('towel', 'khăn tắm', '/ˈtaʊəl/', 'n.', O[10], 'You dry your body with a towel.', 'Em lau người bằng khăn tắm.', 'A2'),
    W('circus', 'rạp xiếc', '/ˈsɜːkəs/', 'n.', O[6], 'You go to a circus for fun.', 'Em đến rạp xiếc để giải trí.', 'A2'),
    W('cinema', 'rạp chiếu phim', '/ˈsɪnəmə/', 'n.', O[2], 'You go to a cinema for fun.', 'Em đến rạp chiếu phim để giải trí.'),
    W('wake up', 'thức dậy', '/weɪk ˈʌp/', 'v.', O[15], 'You wake up in the morning.', 'Em thức dậy vào buổi sáng.'),
    W('get dressed', 'mặc quần áo', '/ɡet ˈdrest/', 'v.', O[11], 'You get dressed in the morning.', 'Em mặc quần áo vào buổi sáng.', 'A2'),
    W('have breakfast', 'ăn sáng', '/hæv ˈbrekfəst/', 'v.', O[7], 'You have breakfast in the morning.', 'Em ăn sáng vào buổi sáng.'),
    W('go to sleep', 'đi ngủ', '/ɡəʊ tə ˈsliːp/', 'v.', O[3], 'You go to sleep at night.', 'Em đi ngủ vào buổi tối.')]
speaking = lesson('Movers 2 · Unit 4 – Speaking (Nói)', 'Tìm điểm khác nhau, kể chuyện theo tranh, chọn tranh khác loại, nói về kỳ nghỉ', st[2],
                  [('Words in the pictures – Từ vựng trong tranh', voc_s)], [sp1, sp2, sp3, sp4])

LESSONS = [listening, reading, speaking]
