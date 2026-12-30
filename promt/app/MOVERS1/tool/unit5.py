from math import cos, sin, pi
from mv import *

U = 5

# ================= LISTENING =================
L1 = """
Boy: Look, Aunt Jill. We went to the zoo for our school trip today. || Cô Jill xem này. Hôm nay trường cháu tổ chức đi chơi sở thú đấy ạ.
Woman: You did? Let's see... who's that boy? || Thế à? Để cô xem nào... bạn trai kia là ai?
Boy: The one with the green hat? || Bạn đội mũ xanh lá ạ?
Woman: Yes... and who's climbing up those stairs. || Ừ... bạn đang leo lên cầu thang ấy.
Boy: He's called Paul. He wanted to take a photo of the panda. || Bạn ấy tên là Paul. Bạn ấy muốn chụp ảnh con gấu trúc.
# One
Woman: I think I know that man. || Hình như cô biết chú kia.
Boy: You mean the man with the map? || Cô nói chú cầm bản đồ ạ?
Woman: Yes. And the red beard. || Ừ. Chú có bộ râu đỏ ấy.
Boy: You're right! He was the clown at my birthday party! || Đúng rồi ạ! Chú ấy đóng vai chú hề ở tiệc sinh nhật cháu!
Woman: Oh, yes! Jack—that's his name! He looks different in this photo. || À, phải rồi! Jack, tên chú ấy là Jack! Trong ảnh này trông chú ấy khác quá.
Boy: Yes, he does. || Vâng, khác thật ạ.
# Two
Boy: Can you see that girl on the balcony? || Cô có thấy bạn gái trên ban công không ạ?
Woman: The blond one? || Bạn tóc vàng à?
Boy: Yes. The one who's waving at the kangaroos. || Vâng. Bạn đang vẫy tay với mấy con chuột túi ấy ạ.
Woman: I see her. Is she your friend? || Cô thấy rồi. Bạn của cháu à?
Boy: No, that's my best friend's little sister. Her name's Zoe. She loves kangaroos. || Không ạ, đó là em gái của bạn thân cháu. Em ấy tên là Zoe. Em ấy rất thích chuột túi.
# Three
Woman: Oh, dear. The boy in the green sweater is near the lions. || Ôi trời. Bạn trai mặc áo len xanh lá đứng gần sư tử kìa.
Boy: That's Jim. || Đó là Jim ạ.
Woman: He must be more careful. || Bạn ấy phải cẩn thận hơn chứ.
Boy: Don't worry, Aunt. The lions are down below, and there's a river between them. || Cô đừng lo ạ. Sư tử ở tít bên dưới, lại còn có con sông ở giữa nữa.
Woman: Well... OK then. || Ừm... thế thì được.
# Four
Woman: Is that your teacher? || Kia có phải cô giáo của cháu không?
Boy: Where? || Ở đâu ạ?
Woman: There. The woman with all the bags of fruit. || Kia kìa. Người xách mấy túi trái cây ấy.
Boy: And the long brown hair? No, that's Miss Mary. She helps our teacher. || Có mái tóc nâu dài ạ? Không ạ, đó là cô Mary. Cô ấy giúp đỡ cô giáo của cháu.
Woman: Oh, that's nice. || Ồ, tốt quá.
# Five
Woman: What is the second girl on the balcony doing? || Bạn gái thứ hai trên ban công đang làm gì thế?
Boy: The girl with the phone? || Bạn cầm điện thoại ạ?
Woman: Yes. || Ừ.
Boy: Her name's Vicky. She's videoing the parrots for our school website. || Bạn ấy tên là Vicky. Bạn ấy đang quay phim mấy con vẹt cho trang web của trường.
Woman: What a great idea! || Ý tưởng hay quá!
"""
part1 = label_task(U, 83, 0, (0.4, 4.2, 0.4, 0.4), ['Jack', 'Jim', 'Mary', 'Paul', 'Peter', 'Zoe', 'Vicky'], [
    (33.6, 41.9, 'Paul', "The one with the green hat, climbing up the stairs.\nBạn trai đội mũ xanh lá, đang leo cầu thang.", 'VD'),
    (10.3, 61.4, 'Jack', "the man with the map and the red beard = chú cầm bản đồ, có bộ râu đỏ."),
    (53, 50, 'Zoe', "blond, waving at the kangaroos = bạn tóc vàng, đang vẫy tay với chuột túi. Bạn cầm điện thoại đứng bên cạnh là người khác."),
    (41.1, 99, 'Jim', "the boy in the green sweater, near the lions = bạn trai mặc áo len xanh lá, đứng gần sư tử."),
    (29.2, 99, 'Mary', "bags of fruit, long brown hair = xách túi trái cây, tóc nâu dài. Cô tóc vàng đeo kính không phải Mary."),
    (65.4, 49.5, 'Vicky', "the second girl on the balcony, with the phone, videoing the parrots = bạn gái thứ hai trên ban công, cầm điện thoại quay phim vẹt."),
    (10.3, 86.5, '', ''), (17.8, 89.5, '', '')], L1)

L2 = """
Man: Daisy, I'm going to the vegetable market now. || Daisy, bây giờ bố đi chợ rau đây.
Girl: Can I come, too, Dad? || Con đi cùng được không, bố?
Man: OK. Put on your shoes. I'm going out to start the car. || Được. Con đi giày vào. Bố ra nổ máy xe ô tô đây.
Girl: We're going by car? Great! || Mình đi bằng ô tô ạ? Thích quá!
# One
Girl: How many vegetables are we buying? || Mình mua bao nhiêu loại rau ạ?
Man: A lot! Twelve different kinds of vegetables. || Nhiều lắm! Mười hai loại rau khác nhau.
Girl: Twelve? That is a lot. || Mười hai ạ? Nhiều thật.
Man: Well, they're for Sunday lunch with your grandparents. || Ừ, để nấu bữa trưa Chủ nhật với ông bà mà.
Girl: Oh, that's right. || À, đúng rồi ạ.
# Two
Girl: So, where are we going? Which market? || Thế mình đi đâu ạ? Chợ nào ạ?
Man: To the new one—the Green Farmer Market. || Đến chợ mới, chợ Green Farmer.
Girl: Pardon? The Green 'what' Market? || Bố nói lại được không ạ? Chợ Green "gì" ạ?
Man: Farmer. That's F-A-R-M-E-R. || Farmer. Đánh vần là F-A-R-M-E-R.
Girl: OK. || Vâng ạ.
# Three
Girl: What's your favourite fruit, Dad? || Bố thích trái cây nào nhất ạ?
Man: Well, I love pineapple. || Ừm, bố rất thích dứa.
Girl: Pineapple? We must get some then! || Dứa ạ? Thế thì mình phải mua thôi!
Man: Yes, let's do that. || Ừ, mua nhé.
# Four
Girl: Can we get something to eat at the market? || Mình mua gì ăn ở chợ được không bố?
Man: Are you hungry? || Con đói à?
Girl: Yes, I didn't have breakfast. || Vâng, con chưa ăn sáng.
Man: That's not good! OK, you can have an egg sandwich. || Thế thì không tốt đâu! Được rồi, con có thể ăn bánh mì kẹp trứng.
Girl: An egg sandwich—great! || Bánh mì kẹp trứng, tuyệt quá!
# Five
Girl: Where's Mum? She always comes with us to the market. || Mẹ đâu rồi ạ? Mẹ lúc nào cũng đi chợ cùng mình mà.
Man: She went to bed because she had a terrible headache. || Mẹ đi nằm rồi vì mẹ bị đau đầu lắm.
Girl: Oh no! Mum has a headache? || Ôi không! Mẹ bị đau đầu ạ?
Man: Don't worry, she's only tired. || Con đừng lo, mẹ chỉ mệt thôi.
Girl: All right... I don't like it when Mum's sick. || Vâng... Con không thích khi mẹ bị ốm đâu.
"""
part2 = gaps('Part 2. Listen and write.', '**Going to the vegetable market**\n\nNghe rồi viết một từ hoặc một số vào mỗi chỗ trống.\n\n*Ví dụ: Going to the vegetable market by: **car***', [
    ('Number of different kinds of vegetables to buy: [gap]', [(['12', 'twelve'], 'Twelve different kinds of vegetables: mười hai loại rau khác nhau.')], 'Câu trả lời là một con số.', 'Số loại rau cần mua'),
    ('Going to which market: the Green [gap] Market', [(['Farmer'], 'Bố đánh vần F-A-R-M-E-R. Farmer: bác nông dân.')], 'Nghe bố đánh vần từng chữ cái.', 'Đi chợ nào'),
    ("Dad's favourite fruit: [gap]", [(['pineapple', 'pineapples'], 'I love pineapple: bố rất thích dứa.')], 'Loại quả này có vỏ sần và lá nhọn trên đầu.', 'Trái cây bố thích nhất'),
    ('Can eat at the market: an [gap] sandwich', [(['egg'], 'you can have an egg sandwich: bánh mì kẹp trứng.')], 'Trước chỗ trống là "an", nên từ này bắt đầu bằng nguyên âm.', 'Có thể ăn gì ở chợ'),
    ('Mum went to bed because: she had a [gap].', [(['headache', 'terrible headache'], 'she had a terrible headache: mẹ bị đau đầu dữ dội.')], 'Mẹ bị đau ở đâu?', 'Mẹ đi nằm vì mẹ bị …')],
    imageUrl=pic(U, 'l2', 84, 0, (1, 0.9, 1, 71.6)), audioUrl=audio(U, 2), transcript=script(L2))

L3 = """
Girl: Hi, Miss Field. I'm looking for my model plane. I think it's here. || Em chào cô Field. Em đang tìm chiếc máy bay mô hình của em. Em nghĩ nó ở đây ạ.
Woman: Oh, hello, Zoe. We always find lots of toys and things after classes, and we put them in this box. Let me have a look. Is this it? I found it on a seat at the back of the classroom. It was behind a desk. || Ồ, chào Zoe. Sau giờ học các cô hay tìm thấy nhiều đồ chơi và đồ đạc, rồi để vào chiếc hộp này. Để cô xem nào. Có phải cái này không? Cô thấy nó trên một chiếc ghế ở cuối lớp. Nó ở sau một cái bàn.
Girl: Yes, that's it! Thank you. || Vâng, đúng rồi ạ! Em cảm ơn cô.
# roller skates
Girl: Oh, those are my friend Anna's roller skates! || Ồ, kia là đôi giày trượt của bạn Anna!
Woman: Are they? I found them near the stairs! Please tell your friend that she must be more careful. Roller skating inside the school building is dangerous! She mustn't do it again. || Thế à? Cô thấy đôi giày ở gần cầu thang! Em nhắc bạn phải cẩn thận hơn nhé. Trượt patin trong trường nguy hiểm lắm! Bạn ấy không được làm thế nữa.
Girl: Yes, Miss Field. || Vâng, thưa cô Field.
# DVD
Woman: And look at that—a DVD about whales. || Em xem kìa, một chiếc DVD về cá voi.
Girl: Oh! Where was it? || Ồ! Nó ở đâu vậy cô?
Woman: At the bottom of the cupboard. I opened it to put the crayons in, and it was under the yellow paper. Look—it has a name on it, but the writing is not very good. Can you read it? || Ở dưới đáy tủ. Cô mở tủ để cất bút sáp màu thì thấy nó nằm dưới tờ giấy vàng. Em xem này, trên đĩa có tên nhưng chữ viết không rõ lắm. Em đọc được không?
Girl: I'm sorry, no. || Em xin lỗi, em không đọc được ạ.
# comic book
Girl: What about this comic book? Where did you find it? || Còn quyển truyện tranh này ạ? Cô thấy nó ở đâu?
Woman: Oh, that one was on the floor. I didn't see it when I went out of the room. I saw it when I came back. It was under the mat, by the door. It's a good thing I didn't walk on it. || À, quyển đó ở dưới sàn nhà. Lúc ra khỏi phòng cô không thấy. Lúc quay lại cô mới thấy. Nó ở dưới tấm thảm, cạnh cửa ra vào. May mà cô không giẫm lên nó.
Girl: Yes, it is. || Vâng, may thật ạ.
# toy tractor
Woman: Today I found this toy tractor, too. || Hôm nay cô còn tìm thấy chiếc máy kéo đồ chơi này nữa.
Girl: Oh, it's really nice. || Ồ, đẹp quá ạ.
Woman: It was near the computer. The one by the board. It was between the mouse and the keyboard. I think the last child working there was Jim. I can ask him in the morning. || Nó ở gần máy tính. Chiếc máy cạnh bảng ấy. Nó nằm giữa con chuột và bàn phím. Cô nghĩ bạn dùng máy cuối cùng là Jim. Sáng mai cô sẽ hỏi bạn ấy.
Girl: I think you're right, Miss Field. He wants to be a farmer. || Em nghĩ cô nói đúng ạ. Bạn ấy muốn làm nông dân mà.
# tablet
Girl: What's this? A tablet? Cool! || Đây là gì ạ? Máy tính bảng ạ? Tuyệt quá!
Woman: Oh, yes. I went to the library to look for something on the internet. Then I saw this in the bookcase. It was above the story books for young children. || À, ừ. Cô đến thư viện để tìm thông tin trên mạng. Rồi cô thấy nó trong tủ sách. Nó ở phía trên mấy quyển truyện cho các em nhỏ.
Girl: Oh, no. Someone lost it! || Ôi không. Có bạn làm mất rồi!
Woman: Don't worry. It's safe here. || Em đừng lo. Để ở đây thì an toàn rồi.
"""
things = [('the model plane', 'plane', 'B', 'on a seat, behind a desk: trên ghế, sau cái bàn.'),
          ('the toy tractor', 'tractor', 'C', 'It was between the mouse and the keyboard: ở giữa con chuột và bàn phím máy tính. Cái bảng chỉ là vật ở gần đó.'),
          ('the tablet', 'tablet', 'D', 'I saw this in the bookcase: thấy trong tủ sách ở thư viện.'),
          ('the comic book', 'comic', 'G', 'It was under the mat, by the door: ở dưới tấm thảm, cạnh cửa ra vào.'),
          ('the roller skates', 'skates', 'E', 'I found them near the stairs: thấy ở gần cầu thang.'),
          ('the DVD', 'dvd', 'H', 'At the bottom of the cupboard: ở dưới đáy tủ.')]
Lp = {f: pic(U, f'l3_{f}', 85, i, (2, 2, 2, 2)) for i, (_, f, _, _) in enumerate(things)}
Lo = [pic(U, f'l3_{c}', 86, i, (1, 1, 1, 1)) for i, c in enumerate('ABCDEFGH')]
part3 = section('picture_match', 'Part 3. Listen and write a letter in each box.',
                "**Miss Field is telling Zoe about all the children's things she found at school. Where did she find each thing?**\n\nCô Field kể cho Zoe nghe về những đồ vật của các bạn mà cô tìm thấy ở trường. Nghe rồi chạm vào từng đồ vật và chọn tranh nơi cô đã tìm thấy nó.",
                [dict(id=f, question=n, imageUrl=Lp[f], answer=a, explanation=e, **({'isExample': True} if f == 'plane' else {})) for n, f, a, e in things],
                pictureOptions=[dict(id=c, imageUrl=Lo[i]) for i, c in enumerate('ABCDEFGH')], audioUrl=audio(U, 3), transcript=script(L3))

L4 = """
# What did Jim eat for lunch?
Boy: The food at the new café is so good, Mum! || Đồ ăn ở quán cà phê mới ngon lắm, mẹ ạ!
Woman: Is it? || Thế à con?
Boy: Yes. Peter and I had lunch there. I got a bowl of noodles with vegetables. || Vâng. Con với Peter ăn trưa ở đó. Con gọi một bát mì với rau.
Woman: What did Peter have? || Peter ăn gì?
Boy: A cheese sandwich and a salad. || Bánh mì kẹp phô mai và sa-lát ạ.
# One. What does Vicky need to buy?
Woman: You're travelling on Saturday. Are you ready? || Thứ Bảy này cháu đi du lịch rồi. Cháu chuẩn bị xong chưa?
Girl: No, I need to go shopping, Mrs Cook. || Chưa ạ, cháu cần đi mua đồ, cô Cook ạ.
Woman: What are you getting—a coat or a sweater? || Cháu định mua gì, áo khoác hay áo len?
Girl: No, it's nice and sunny at the village now. I need a swimsuit. || Không ạ, bây giờ ở làng trời nắng đẹp. Cháu cần một bộ đồ bơi.
Woman: Great. Have fun on your holiday! || Tuyệt. Chúc cháu đi nghỉ vui nhé!
# Two. What was the weather like at the lake?
Woman: Did you have fun at the lake, Paul? || Cháu đi chơi hồ có vui không, Paul?
Boy: Yes! Mum worried about the weather. It was cloudy in the morning. || Vui ạ! Mẹ cháu cứ lo về thời tiết. Buổi sáng trời nhiều mây.
Woman: Did it rain, then? || Thế trời có mưa không?
Boy: No. When we got there, it was windy, so the clouds went away. || Không ạ. Khi nhà cháu đến nơi thì trời có gió nên mây bay đi hết.
Woman: Great! || Tuyệt quá!
# Three. How old is Jane's grandfather?
Boy: My uncle is the oldest in our family. He's 59! || Bác tớ là người lớn tuổi nhất nhà tớ. Bác ấy 59 tuổi!
Girl: That's not old. My grandmother is 87. || Thế chưa già đâu. Bà tớ 87 tuổi.
Boy: Wow! And how old is your grandfather? || Ôi! Thế ông cậu bao nhiêu tuổi?
Girl: He's 85. He's younger. || Ông tớ 85 tuổi. Ông trẻ hơn bà.
Boy: Wow! || Ôi chao!
# Four. Where did Zoe go on holidays?
Girl: I went on holiday with my grandparents. || Tớ đi nghỉ với ông bà tớ.
Boy: Did you go to the beach, or did you stay in town? || Cậu đi biển hay ở lại thị trấn?
Girl: No, we went to a farm! It was brilliant! So many animals! And a tractor! || Không, nhà tớ đến một trang trại! Tuyệt lắm! Bao nhiêu là con vật! Có cả máy kéo nữa!
Boy: Cool! || Thích thế!
# Five. How often does Paul go shopping?
Boy: I have to go home now. Mum needs help with the shopping. || Tớ phải về nhà đây. Mẹ cần tớ giúp đi mua đồ.
Girl: Oh, how often do you do that? || Ồ, cậu có hay làm thế không?
Boy: Every Thursday. It's so boring! || Thứ Năm nào cũng làm. Chán lắm!
Girl: Mum and I go on Mondays and Fridays. || Tớ với mẹ đi vào thứ Hai và thứ Sáu.
Boy: Two days every week? That's terrible! || Mỗi tuần hai ngày á? Khổ quá!
"""
def tick(qs):
    out = []
    for k, (page, first, q, vi, key, why) in enumerate(qs):
        out.append(dict(id=f'k{k}', question=q, translation=vi, answer=key, explanation=why,
                        pictureOptions=[dict(id=c, imageUrl=pic(U, f'l4_{k}{c}', page, first + i, (1, 1, 1, 1))) for i, c in enumerate('ABC')],
                        **({'isExample': True} if k == 0 else {})))
    return out
part4 = section('picture_choice', 'Part 4. Listen and tick the box.', 'Nghe từng đoạn hội thoại rồi chọn tranh đúng.', tick([
    (87, 0, 'What did Jim eat for lunch?', 'Jim đã ăn gì vào bữa trưa?', 'A', ''),
    (87, 3, 'What does Vicky need to buy?', 'Vicky cần mua gì?', 'C', 'I need a swimsuit: cần một bộ đồ bơi. Cô Cook hỏi áo khoác hay áo len nhưng Vicky nói "No" vì trời nắng.'),
    (87, 6, 'What was the weather like at the lake?', 'Thời tiết ở hồ như thế nào?', 'A', 'When we got there, it was windy: lúc đến nơi thì trời có gió. Trời nhiều mây là buổi sáng, trước khi đến hồ. Trời không mưa.'),
    (88, 0, "How old is Jane's grandfather?", 'Ông của Jane bao nhiêu tuổi?', 'A', "He's 85: ông 85 tuổi. 87 là tuổi của bà, 59 là tuổi bác của bạn trai."),
    (88, 3, 'Where did Zoe go on holidays?', 'Zoe đã đi nghỉ ở đâu?', 'B', 'We went to a farm: đến một trang trại, có nhiều con vật và máy kéo. Bạn trai hỏi biển hay thị trấn nhưng Zoe nói "No".'),
    (88, 6, 'How often does Paul go shopping?', 'Paul đi mua đồ vào hôm nào?', 'B', 'Every Thursday: thứ Năm hằng tuần. Thứ Hai và thứ Sáu là ngày bạn gái đi với mẹ.')]),
    audioUrl=audio(U, 4), transcript=script(L4))

L5 = """
Man: Would you like to colour this picture? || Cháu có muốn tô màu bức tranh này không?
Girl: OK. The children are having lots of fun in the garden! || Vâng ạ. Các bạn đang chơi trong vườn vui quá!
Man: Yes, they are. Do you see the two little birds on top of the tree? Colour them, please. || Đúng vậy. Cháu có thấy hai con chim nhỏ trên ngọn cây không? Cháu tô chúng nhé.
Girl: What colour? || Màu gì ạ?
Man: Make them brown. || Tô màu nâu.
# One
Man: Now, I'd like you to colour the radio. Do you see it? || Bây giờ cháu tô chiếc đài nhé. Cháu có thấy nó không?
Girl: Yes, it's between the two boys. || Có ạ, nó ở giữa hai bạn trai.
Man: That's right. Under the trees. Make it blue. || Đúng rồi. Ở dưới mấy cái cây. Tô màu xanh dương nhé.
Girl: OK. That's easy. || Vâng. Dễ quá ạ.
# Two
Girl: I like the kites. Can I colour one now? || Cháu thích mấy cái diều. Giờ cháu tô một cái được không ạ?
Man: Yes. Colour the kite in the sky. || Được. Cháu tô cái diều trên trời nhé.
Girl: Can I make it yellow? || Cháu tô màu vàng được không ạ?
Man: All right. That's a nice colour. || Được chứ. Màu đó đẹp đấy.
Girl: Yes, it is. || Vâng, đẹp ạ.
# Three
Girl: Those girls are running quickly. I think they're playing a game. || Mấy bạn gái kia chạy nhanh quá. Cháu nghĩ các bạn đang chơi trò chơi.
Man: I think you're right. Can you colour a ball now, please? || Chú nghĩ cháu nói đúng. Bây giờ cháu tô một quả bóng nhé?
Girl: The one in front of the radio? || Quả ở trước chiếc đài ạ?
Man: No, the one next to the sad boy. It's near the wall. Make it orange. || Không, quả ở cạnh bạn trai đang buồn ấy. Nó ở gần bức tường. Tô màu cam nhé.
Girl: OK. || Vâng ạ.
# Four
Man: And now colour the girl's hair. The girl wearing trousers. || Bây giờ cháu tô tóc của bạn gái. Bạn mặc quần dài ấy.
Girl: All right. Can I colour it red? || Vâng. Cháu tô màu đỏ được không ạ?
Man: Well, that's a nice idea. But I'd like you to make it black. || Ừm, ý đó cũng hay. Nhưng chú muốn cháu tô màu đen.
Girl: OK. || Vâng ạ.
# Five
Man: Can you do some writing now? || Bây giờ cháu viết chữ nhé?
Girl: Yes. What can I write? || Vâng. Cháu viết gì ạ?
Man: Can you write the word 'Sport' on the happy boy's T-shirt? || Cháu viết từ "Sport" lên áo phông của bạn trai đang vui nhé?
Girl: The boy sitting on the ground? || Bạn đang ngồi dưới đất ạ?
Man: That's right. Good work! || Đúng rồi. Giỏi lắm!
"""
ball = [(round(82.6 + 5.1 * cos(k * pi / 14), 1), round(73.75 + 3.95 * sin(k * pi / 14), 1)) for k in range(28)]
hair = [
    # tóc trên đầu và lọn trước tai
    [(44.2,69.6),(45.5,68.4),(47,67.9),(48.5,67.8),(50,68),(51.7,68.7),(52.6,69.8),(53.1,71.2),(53.2,72.2),(52.8,73.5),(52,74.8),(51.7,75.1),(50.7,74.6),(49.9,73.8),(50.5,73),(50.4,72.2),(49.9,71.9),(49.2,72.1),(48.7,72.8),(49.1,74.5),(49,76.8),(49.2,77.7),(48.5,78.4),(48.2,77.5),(48.4,75.2),(47.9,73.9),(47,73.2),(46.6,73.4),(47,74.8),(46.4,74.5),(45.9,73.4),(46.3,71.9),(45.9,70.8),(45,69.9)],
    # tóc bên kia khuôn mặt
    [(43.4,71),(42,72.1),(40.4,73.5),(39.5,74.8),(39.1,76),(39.4,77.2),(40.1,78),(40.7,78),(42.9,77),(41.9,76.2),(41.4,75),(41.6,74),(42.2,73.2),(43.3,72.6)],
    # tóc đuôi ngựa
    [(52.6,68.7),(53.3,67.7),(54.5,67.2),(56,67),(58,67.5),(60,68.5),(62,70),(64,71.1),(66,72.1),(69,72.7),(72.8,72.5),(73.6,73),(70.5,73.7),(68,73.9),(65,73.8),(62,73),(60,72.1),(58,71.1),(56,70.8),(54.5,70.7),(53.3,70.1),(53.3,69.3)]]
part5 = colour_task(U, 89, 0, [
    dict(isExample=True, answer='brown', x=29.5, y=5, r=7, explanation=''),
    dict(answer='blue', x=34.5, y=62.3, r=5.5, areas=[
        [(30.9,60.2),(32,60),(33.6,60),(36.8,60.3),(37.5,60.3),(38.4,60.9),(38.7,61.5),(38.9,65),(38.7,65.4),(37,65.7),(35.5,65.4),(34.1,65.1),(32.5,64.1),(30.4,63.7),(30.3,62),(30.6,60.6)],
        [(33.6,60),(34.1,58.8),(34.8,58.7),(37.4,59),(37.8,59.2),(37.3,60.3),(36.7,60.2),(37.1,59.2),(34.8,58.9),(34.1,59.9)]],
        explanation='the radio between the two boys: chiếc đài ở giữa hai bạn trai, dưới mấy cái cây.'),
    dict(answer='yellow', x=92, y=10, r=8, areas=[[(86,3.1),(86.4,3.1),(90,4.9),(93,6),(95,7.2),(96,8.3),(96.7,9.7),(97.3,12),(98,14.5),(99.2,17.6),(95,16.1),(91.5,15),(86.8,13.8),(86.3,9)]],
         explanation='the kite in the sky: cái diều trên trời. Cái diều kia ở gần mặt đất, sau lưng bạn gái.'),
    dict(answer='orange', x=82.6, y=73.7, r=6, areas=[ball], explanation='the ball next to the sad boy, near the wall: quả bóng cạnh bạn trai đang buồn. Quả bóng trước chiếc đài thì không tô.'),
    dict(answer='black', x=52, y=71, r=13, areas=hair, explanation="the hair of the girl wearing trousers: tóc của bạn gái mặc quần dài. Hai bạn gái kia mặc váy."),
    dict(kind='write', answer='SPORT', acceptedAnswers=['sport'], x=17.9, y=57.2, explanation="Write the word 'Sport' on the happy boy's T-shirt: viết lên áo phông của bạn trai đang cười, ngồi dưới đất."),
], L5)

W = word
voc_things = [
    W('model plane', 'máy bay mô hình', '/ˈmɒdl pleɪn/', 'n.', Lp['plane'], "I'm looking for my model plane.", 'Em đang tìm chiếc máy bay mô hình của em.', 'A2'),
    W('toy tractor', 'máy kéo đồ chơi', '/tɔɪ ˈtræktə/', 'n.', Lp['tractor'], 'I found this toy tractor.', 'Cô tìm thấy chiếc máy kéo đồ chơi này.', 'A2'),
    W('tablet', 'máy tính bảng', '/ˈtæblət/', 'n.', Lp['tablet'], "What's this? A tablet?", 'Đây là gì ạ? Máy tính bảng ạ?', 'A2'),
    W('comic book', 'truyện tranh', '/ˈkɒmɪk bʊk/', 'n.', Lp['comic'], 'Where did you find this comic book?', 'Cô thấy quyển truyện tranh này ở đâu?', 'A2'),
    W('roller skates', 'giày trượt patin', '/ˈrəʊlə skeɪts/', 'n.', Lp['skates'], "Those are my friend Anna's roller skates!", 'Kia là đôi giày trượt của bạn Anna!', 'A2'),
    W('DVD', 'đĩa DVD', '/ˌdiː viː ˈdiː/', 'n.', Lp['dvd'], 'Look at that—a DVD about whales.', 'Em xem kìa, một chiếc DVD về cá voi.')]
voc_places = [
    W('board', 'cái bảng', '/bɔːd/', 'n.', Lo[0], 'The computer is by the board.', 'Chiếc máy tính ở cạnh cái bảng.'),
    W('desk', 'bàn học', '/desk/', 'n.', Lo[1], 'It was behind a desk.', 'Nó ở sau một cái bàn.'),
    W('computer', 'máy tính', '/kəmˈpjuːtə/', 'n.', Lo[2], 'The toy tractor was near the computer.', 'Chiếc máy kéo đồ chơi ở gần máy tính.'),
    W('bookcase', 'tủ sách', '/ˈbʊkkeɪs/', 'n.', Lo[3], 'I saw this in the bookcase.', 'Cô thấy nó trong tủ sách.', 'A2'),
    W('stairs', 'cầu thang', '/steəz/', 'n.', Lo[4], 'I found them near the stairs.', 'Cô thấy đôi giày ở gần cầu thang.', 'A2'),
    W('playground', 'sân chơi', '/ˈpleɪɡraʊnd/', 'n.', Lo[5], level='A2'),
    W('mat', 'tấm thảm chùi chân', '/mæt/', 'n.', Lo[6], 'It was under the mat, by the door.', 'Nó ở dưới tấm thảm, cạnh cửa ra vào.', 'A2'),
    W('cupboard', 'cái tủ', '/ˈkʌbəd/', 'n.', Lo[7], 'It was at the bottom of the cupboard.', 'Nó ở dưới đáy tủ.', 'A2')]
listening = lesson('Unit 5 – Listening (Nghe)', 'Chuyến đi sở thú, đi chợ rau, đồ vật bỏ quên ở trường', pic(U, 'thumb_l', 83, 0, (42, 27, 4, 38)),
                   [('Things at school – Đồ vật ở trường', voc_things), ('Places – Nơi chốn', voc_places)], [part1, part2, part3, part4, part5])

# ================= READING & WRITING =================
names1 = ['a toothbrush', 'plants', 'a bowl', 'a town', 'a helmet', 'treasure', 'an e-book', 'leaves']
R1 = {n: pic(U, 'r1_' + n.split()[-1], 90, i, (2, 2, 2, 20)) for i, n in enumerate(names1)}
rw1 = section('picture_match', 'Part 1. Look and read. Choose the correct words.', 'Đọc từng câu, rồi chạm vào tranh có từ đúng. Bấm loa để nghe từ.', [
    dict(id='vd', isExample=True, question='Most people put their soup in this.', translation='Hầu hết mọi người đựng súp trong vật này.', answer='C', explanation=''),
    dict(question='This place is smaller than a city and bigger than a village.', translation='Nơi này nhỏ hơn thành phố và lớn hơn làng quê.', hint='Trong tranh có rất nhiều ngôi nhà.', answer='D', explanation='a town: thị trấn. Thị trấn lớn hơn làng nhưng nhỏ hơn thành phố.'),
    dict(question='You can wear this on your head when you ride your bike.', translation='Em có thể đội thứ này trên đầu khi đi xe đạp.', hint='Vật này giúp bảo vệ đầu của em.', answer='E', explanation='a helmet: mũ bảo hiểm.'),
    dict(question='Some people put lots of these on their balconies and in their houses.', translation='Một số người đặt nhiều thứ này trên ban công và trong nhà.', hint='"these" cho biết từ cần tìm ở số nhiều. Người ta tưới nước cho chúng.', answer='B', explanation='plants: cây cảnh. "leaves" cũng ở số nhiều, nhưng người ta trồng cả cây chứ không chỉ đặt lá.'),
    dict(question='You need this to clean your teeth.', translation='Em cần thứ này để làm sạch răng.', hint='Em dùng vật này mỗi sáng và mỗi tối.', answer='A', explanation='a toothbrush: bàn chải đánh răng.'),
    dict(question='In some stories, pirates hide this on an island, and everyone tries to find it.', translation='Trong một số câu chuyện, cướp biển giấu thứ này trên đảo và ai cũng cố tìm nó.', hint='Thứ này thường có vàng và đồ quý.', answer='F', explanation='treasure: kho báu.')],
    pictureOptions=[dict(id='ABCDEFGH'[i], imageUrl=R1[n], text=n) for i, n in enumerate(names1)])

rw2 = mcq('Part 2. Read the text and choose the best answer.', 'Jane đang nói chuyện với Mary. Chọn câu trả lời đúng nhất của Mary.\n\n*Ví dụ: **Jane:** Hi, Mary. How are you? – **Mary:** Fine, thanks. And you?*', [
    ("Jane: I didn't see you at school last week. Were you ill?", ["It's all right.", 'Yes, so do I.', 'Yes, I was.'], 'C', '"Were you…?" thì trả lời "Yes, I was." = Ừ, tớ bị ốm.', 'Câu hỏi bắt đầu bằng "Were you". Câu trả lời ngắn dùng động từ nào?', 'Tuần trước tớ không thấy cậu ở trường. Cậu bị ốm à?'),
    ('Jane: Oh, no! Did you have a temperature?', ['No, you had a stomach-ache.', 'No, I had a stomach-ache.', 'No, I have a stomach-ache.'], 'B', 'Mary nói về mình (I) và chuyện tuần trước (had): I had a stomach-ache = Tớ bị đau bụng.', 'Mary nói về chính mình, và chuyện đã xảy ra tuần trước.', 'Ôi không! Cậu có bị sốt không?'),
    ("Jane: That's terrible! Did you see a doctor?", ['Yes, I must see one.', 'Yes, I went to the hospital.', 'Yes, I could see a doctor.'], 'B', '"Did you…?" hỏi chuyện đã xảy ra. "I went to the hospital": tớ đã đến bệnh viện.', 'Tìm câu kể một việc đã làm rồi (quá khứ).', 'Tệ quá! Cậu có đi khám bác sĩ không?'),
    ("Jane: Well, I'm happy you're well now.", ['Thanks, Jane. Me too.', 'Thanks, so do I.', "Thanks, that's great."], 'A', '"Me too" = Tớ cũng vậy (tớ cũng vui). "So do I" không đi với "I\'m happy".', 'Mary cảm ơn và nói mình cũng vui như vậy.', 'Ừm, tớ mừng là giờ cậu khỏe rồi.'),
    ('Jane: How about going ice skating on Saturday? At the sports centre?', ["OK, I'd like that.", "Yes, that's it.", 'I liked it a lot.'], 'A', '"How about + V-ing?" là lời rủ. Đồng ý: "OK, I\'d like that." = Được, tớ thích đấy.', 'Đây là lời rủ cho thứ Bảy sắp tới.', 'Thứ Bảy đi trượt băng nhé? Ở trung tâm thể thao?'),
    ('Jane: Great! My dad can take us.', ["OK, that's him.", 'OK, I can.', 'OK. See you, Jane!'], 'C', 'Hai bạn đã hẹn xong nên Mary chào: "See you, Jane!" = Hẹn gặp cậu, Jane!', 'Đây là câu cuối của cuộc trò chuyện.', 'Tuyệt! Bố tớ có thể chở chúng mình đi.')],
    imageUrl=pic(U, 'r2', 92, 0, (0.4, 0.4, 0.4, 0.4)))

bank = ["o'clock", 'website', 'text', 'laughed', 'wrong', 'shouting', 'driver', 'undressed', 'bus stop']
xy = [(139, 353), (416, 353), (694, 352), (139, 557), (416, 557), (694, 556), (139, 773), (407, 773), (695, 772)]
R3 = {n: pic(U, 'r3_' + n.replace("'", '').replace(' ', '_'), 95, p + (226, 128), (2, 2, 2, 2)) for n, p in zip(bank, xy)}
rw3 = gaps('Part 3. Read the story. Choose a word from the box.', 'Đọc truyện, chạm vào một từ trong hộp rồi chạm vào chỗ trống. Có vài từ không dùng đến.', [
    ("Fred got up at 8 o'clock, as he does most days. He put on his school clothes and went downstairs. 'Mum, where are you? I'm going to school now,' he said. There was no answer. He ate his breakfast quickly and ran to the [gap] to catch the bus.\n\n", [(['bus stop'], 'to catch the bus: để bắt xe buýt, nên Fred chạy ra bến xe buýt (bus stop).')], '', ''),
    ('On the bus, he took out his homework and read a [gap] about forest animals. It was a little difficult and he wanted to read it again.\n\n', [(['text'], 'read a text: đọc một bài đọc trong bài tập về nhà. Fred không dùng máy tính nên không phải website.')], '', ''),
    ("He got to school at 9 o'clock, as he always did. But the school building was quiet and the door was closed. 'Where is everyone? Something's [gap],' said Fred.\n\n", [(['wrong'], "Something's wrong: có gì đó không ổn. Trường vắng và cửa đóng.")], '', ''),
    ("He took out his phone and called his mother. 'Oh dear,' she said and [gap]. 'I think you're too tired, Fred. It's Saturday. No school today.'\n\n", [(['laughed'], 'said and + động từ quá khứ: laughed (cười). "shouting" có đuôi -ing nên không hợp.')], '', ''),
    ('At home, Fred got [gap] and went back to bed. He never made that mistake again after that day!', [(['undressed'], 'got undressed: thay đồ ra. Fred cởi quần áo đi học rồi đi ngủ tiếp.')], '', '')],
    bank=bank, bank_images=[R3[b] for b in bank], paragraph=True)
rw3b = mcq('Part 3 (câu 6). Now choose the best name for the story.', 'Chọn tên hay nhất cho câu chuyện ở trên.', [
    ('What is the best name for the story?', ['Saturday again!', 'School closed for a day', 'A difficult school day'], 'A', 'Fred đến trường vào thứ Bảy vì nhầm ngày. Trường không đóng cửa bất thường, và hôm đó cũng không phải ngày đi học.', 'Vì sao trường vắng tanh? Đọc lại lời mẹ nói.', 'Tên nào hay nhất cho câu chuyện?')])

rw4 = choice_text('Part 4. Read the text. Choose the right words.', '**Kangaroos** – Đọc bài về loài chuột túi và chọn từ đúng.\n\n*Ví dụ: Kangaroos are large animals that are very good **at** jumping and hopping.*', [
    "Kangaroos are large animals that are very good at jumping and hopping. That's because their back legs are ",
    (['strong', 'stronger', 'strongest'], 'stronger', 'Có "than" nên dùng so sánh hơn: stronger than (khỏe hơn).'), ' than their front legs.\n\nKangaroo babies are very, very small and they ',
    (['really', 'never', 'only'], 'only', 'only drink milk: chỉ uống sữa.'), " drink milk. When they get older, kangaroos don't eat meat—only grass, leaves and ",
    (['more', 'most', 'no'], 'most', 'most plants: hầu hết các loại cây. "more" cần có vật để so sánh.'), " plants. They don't need to drink a lot of water, because they get some from ",
    (['their', 'they', 'the'], 'their', 'their food: thức ăn của chúng. Trước danh từ dùng "their", không dùng "they".'), " food.\n\nKangaroos eat their food at night, and then they sleep in the day under trees. They can swim, but they don't like going ",
    (['on', 'to', 'into'], 'into', 'go into water: đi xuống nước, vào trong nước.'), ' water.'],
    imageUrl=pic(U, 'r4', 96, 0, (6.2, 11.8, 6.2, 62.2)))

S5 = [pic(U, f'r5_{i + 1}', 98 + i, 0, (0.5, 0.6, 0.5, 0.6)) for i in range(3)]
rw5 = gaps('Part 5. Read the story. Write some words to complete the sentences.', f'''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

### Finding treasure on the beach

![Charlie và Pirate trên bãi biển]({S5[0]})

When Charlie took his dog, Pirate, for a walk on the beach last Saturday, it was a cold and sunny day.

'Catch!' Charlie said, and threw the ball. Pirate ran on the sand, caught the ball and brought it back quickly.

'Well done,' Charlie said, and threw it again. They played like that, and Pirate was always quick to bring the ball back to Charlie.

'You're a brilliant dog, Pirate!' he said.

![Chiếc đồng hồ trong cát]({S5[1]})

Then, Charlie saw his dog put his nose in the sand. 'Did you find treasure, Pirate? Show me,' said Charlie and picked something up—it was a beautiful watch.

'We must find the person who lost this', he said to Pirate. When Charlie couldn't see another person on the beach, they went to a café by the water to ask about the watch.

![Người phụ nữ cảm ơn Charlie]({S5[2]})

Outside the café, they saw a woman looking for something. 'I think that this is her watch!' said Charlie and ran to her.

'Excuse me! Are you looking for this? My dog found it on the beach,' said Charlie. The woman looked up and smiled.

'Yes! I lost it yesterday!' said the woman. 'You're both amazing!' she said and then she bought Charlie an ice cream to thank him.

---

*Ví dụ: Charlie went **to the beach** last Saturday. The weather was **sunny** and cold.*''', [
    ('Pirate caught the ball that Sam threw and [gap] back.', [(['brought it', 'brought the ball', 'quickly brought it'], 'caught the ball and brought it back quickly: bắt bóng rồi mang nó về.\n(Sách in tên Sam, nhưng trong truyện người ném bóng là Charlie.)')], 'Sau khi bắt được bóng, Pirate làm gì? Động từ ở quá khứ.', 'Pirate bắt quả bóng mà bạn nhỏ ném và … về.'),
    ('Charlie thought that Pirate was a [gap] dog.', [(['brilliant'], "'You're a brilliant dog, Pirate!': Mày là chú chó tuyệt vời.")], 'Charlie khen Pirate bằng từ nào?', 'Charlie nghĩ Pirate là một chú chó …'),
    ('The dog found something in [gap], and Charlie took it in his hands.', [(['the sand', 'sand'], 'his dog put his nose in the sand: chú chó dúi mũi vào cát.')], 'Pirate dúi mũi vào đâu?', 'Chú chó tìm thấy một thứ trong …, và Charlie cầm nó lên.'),
    ('The boy and his dog went [gap] near the beach to ask about the watch.', [(['to a café', 'to a cafe', 'to the café', 'to the cafe'], 'they went to a café by the water: họ đến một quán cà phê cạnh bờ biển.')], 'Có 3 từ, bắt đầu bằng "to".', 'Bạn nhỏ và chú chó đi … gần bãi biển để hỏi về chiếc đồng hồ.'),
    ('Charlie went quickly [gap] because he thought the watch was hers.', [(['to the woman', 'to a woman', 'to her'], "'I think that this is her watch!' said Charlie and ran to her. \"her\" ở đây là người phụ nữ (the woman).")], '"ran to her": "her" là ai?', 'Charlie đi nhanh … vì bạn ấy nghĩ chiếc đồng hồ là của cô ấy.'),
    ('The woman thought Charlie and Pirate were [gap].', [(['amazing', 'both amazing'], "'You're both amazing!': Cả hai đều thật tuyệt vời.")], 'Cô ấy nói "You\'re both …".', 'Người phụ nữ nghĩ Charlie và Pirate thật …'),
    ('She got Charlie [gap] to say thank you.', [(['an ice cream', 'an ice-cream', 'ice cream'], 'she bought Charlie an ice cream to thank him. got = bought: mua.')], 'Nhìn tranh cuối: Charlie đang cầm gì?', 'Cô ấy mua cho Charlie … để cảm ơn.')])

def full(*answers):
    """Chấp nhận cả câu có dấu chấm cuối."""
    return [a + d for a in answers for d in ('', '.')]
R6 = pic(U, 'r6', 101, 0, (0.5, 0.5, 0.7, 0.7))
rw6 = gaps('Part 6. Look and read and write (câu 1–4).', "Nhìn tranh, hoàn thành câu và trả lời câu hỏi.\n\n*Ví dụ: This farm is in the **mountains**. – What's the cow eating? **some grass***", [
    ("There's a rainbow in the [gap].", [(['sky', 'blue sky'], 'in the sky: trên bầu trời.')], 'Ngẩng đầu lên thì em thấy nó.', 'Có một chiếc cầu vồng trên …'),
    ('The cat is grey and the horse is [gap].', [(['brown'], 'brown: màu nâu.')], 'Điền một từ chỉ màu sắc.', 'Con mèo màu xám và con ngựa màu …'),
    ("What's the girl doing? [gap]", [(full('riding a horse', "she's riding a horse", 'she is riding a horse', "she's riding the horse", 'she is riding the horse', 'riding the horse', 'riding a brown horse', "she's riding a brown horse", 'she is riding a brown horse', "the girl's riding a horse", 'the girl is riding a horse'), "She's riding a horse: bạn ấy đang cưỡi ngựa.")], 'Dùng động từ đuôi -ing. Bạn ấy đang ngồi trên con vật nào?', 'Bạn gái đang làm gì?'),
    ("Where's the sheep? [gap]", [(full(*[p + a for p in ('', "it's ", 'it is ', "the sheep is ") for a in ('behind the girl', 'behind the horse', 'behind the girl and the horse', 'behind the cow', 'on the grass', 'on the hill', 'in the field', 'near the trees')]), "It's behind the girl: nó ở phía sau bạn gái.")], 'Con cừu ở phía trước hay phía sau bạn gái?', 'Con cừu ở đâu?')],
    imageUrl=R6)
rw6b = section('open_answer', 'Part 6 (câu 5–6). Now write two sentences about the picture.', 'Nhìn tranh ở trên và viết hai câu tiếng Anh. Viết xong thì bấm **Câu mẫu** để so sánh.', [
    dict(id='w5', question='Sentence 1', hint='The man has got …', sampleAnswer='The man has got a moustache and a beard.', explanation='Người đàn ông có ria mép và râu.'),
    dict(id='w6', question='Sentence 2', hint='The cat is …ing behind …', sampleAnswer='The cat is hiding behind a tree.', explanation='Con mèo đang trốn sau một cái cây.')])

voc_r1 = [
    W('toothbrush', 'bàn chải đánh răng', '/ˈtuːθbrʌʃ/', 'n.', R1['a toothbrush'], 'You need a toothbrush to clean your teeth.', 'Em cần bàn chải để làm sạch răng.', 'A2'),
    W('plant', 'cây cảnh, cây trồng', '/plɑːnt/', 'n.', R1['plants'], 'Some people put plants on their balconies.', 'Một số người đặt cây cảnh trên ban công.'),
    W('bowl', 'cái bát', '/bəʊl/', 'n.', R1['a bowl'], 'Most people put their soup in a bowl.', 'Hầu hết mọi người đựng súp trong bát.', 'A2'),
    W('town', 'thị trấn', '/taʊn/', 'n.', R1['a town'], 'A town is smaller than a city.', 'Thị trấn nhỏ hơn thành phố.'),
    W('helmet', 'mũ bảo hiểm', '/ˈhelmɪt/', 'n.', R1['a helmet'], 'You wear a helmet when you ride your bike.', 'Em đội mũ bảo hiểm khi đi xe đạp.', 'A2'),
    W('treasure', 'kho báu', '/ˈtreʒə/', 'n.', R1['treasure'], 'Pirates hide treasure on an island.', 'Cướp biển giấu kho báu trên đảo.', 'A2'),
    W('e-book', 'sách điện tử', '/ˈiː bʊk/', 'n.', R1['an e-book'], level='A2'),
    W('leaf (leaves)', 'chiếc lá', '/liːf/ (/liːvz/)', 'n.', R1['leaves'], 'Kangaroos eat grass and leaves.', 'Chuột túi ăn cỏ và lá cây.', 'A2')]
voc_r3 = [
    W("o'clock", 'giờ đúng', '/əˈklɒk/', 'adv.', R3["o'clock"], "Fred got up at 8 o'clock.", 'Fred dậy lúc 8 giờ.'),
    W('website', 'trang web', '/ˈwebsaɪt/', 'n.', R3['website'], "She's videoing the parrots for our school website.", 'Bạn ấy đang quay phim mấy con vẹt cho trang web của trường.'),
    W('text', 'bài đọc, đoạn văn', '/tekst/', 'n.', R3['text'], 'He read a text about forest animals.', 'Bạn ấy đọc một bài về động vật trong rừng.'),
    W('laugh', 'cười', '/lɑːf/', 'v.', R3['laughed'], "'Oh dear,' she said and laughed.", '"Ôi trời," mẹ nói rồi cười.', 'A2'),
    W('wrong', 'sai, không ổn', '/rɒŋ/', 'adj.', R3['wrong'], "Something's wrong.", 'Có gì đó không ổn.'),
    W('shout', 'hét, la to', '/ʃaʊt/', 'v.', R3['shouting'], level='A2'),
    W('driver', 'người lái xe', '/ˈdraɪvə/', 'n.', R3['driver']),
    W('get undressed', 'cởi quần áo', '/ɡet ʌnˈdrest/', 'v. phr.', R3['undressed'], 'Fred got undressed and went back to bed.', 'Fred cởi quần áo đi học rồi đi ngủ tiếp.', 'A2'),
    W('bus stop', 'bến xe buýt', '/ˈbʌs stɒp/', 'n.', R3['bus stop'], 'He ran to the bus stop.', 'Bạn ấy chạy ra bến xe buýt.')]
reading = lesson('Unit 5 – Reading & Writing (Đọc và Viết)', 'Bạn Mary bị ốm, Fred đi học nhầm ngày, loài chuột túi, kho báu trên bãi biển', S5[2],
                 [('Words in Part 1 – Từ vựng phần 1', voc_r1), ('Words in Part 3 – Từ vựng phần 3', voc_r3)], [rw1, rw2, rw3, rw3b, rw4, rw5, rw6, rw6b])

# ================= SPEAKING =================
sp1 = find_task(U, 115, (52, 57, 7, "In this picture, this woman is holding a toothbrush, but in this picture she's holding toothpaste.", 'Ở tranh này cô ấy cầm bàn chải đánh răng, còn ở tranh này cô ấy cầm kem đánh răng.'), [
    (90, 56, 14, "Here this man is buying cheese, but here he's buying fish.", 'Ở đây chú này mua phô mai, còn ở đây chú ấy mua cá.'),
    (64.5, 72, 5, "In this picture this boy has got a bottle of water, but in this one he's got a bottle of lemonade.", 'Ở tranh này bạn trai có một chai nước, còn ở tranh này bạn ấy có một chai nước chanh.'),
    (21, 89, 11, 'Here there are vegetables behind the woman, but here there is fruit behind her.', 'Ở đây sau lưng cô ấy có rau củ, còn ở đây sau lưng cô ấy có trái cây.'),
    (60, 91, 10.5, "Here the floor is grey, but here it's blue.", 'Ở đây sàn nhà màu xám, còn ở đây sàn nhà màu xanh dương.')])

# Trang in ngang: cắt mép phải 11% để bỏ ô số thứ tự; khung 2 (tranh 1) cắt thêm phần trên có tên nhân vật
st = [pic(U, f's2_{i + 1}', 116, b, tr, rotate=-90) for i, (b, tr) in enumerate([(2, (1, 24, 11, 1)), (3, (1, 1, 11, 1)), (1, (1, 1, 11, 1)), (0, (1, 1, 11, 1))])]
sp2 = section('open_answer', 'Part 2. Picture story: The brothers catch a fish', 'Tranh 1 đã được kể mẫu. Nhìn tranh 2, 3, 4 và kể tiếp câu chuyện. Con có thể **nói to** hoặc **viết**, rồi bấm **Câu mẫu** để nghe.', [
    dict(id='p1', isExample=True, imageUrl=st[0], question='Picture 1', sampleAnswer='Jim and his brother Charlie are going fishing. They are walking beside a big river. They are both happy.', explanation='Hai anh em Jim và Charlie đang đi câu cá. Họ đang đi bên một con sông lớn. Cả hai đều vui.'),
    dict(id='p2', imageUrl=st[1], question='Where are the two brothers now? What are they doing? Are they happy?', translation='Hai anh em đang ở đâu? Họ đang làm gì? Họ có vui không?', hint='sit and wait, by the river, no fish, boring', sampleAnswer='The brothers sit and wait by the river, but there are no fish. They start to think that fishing is boring.', explanation='Hai anh em ngồi đợi bên bờ sông nhưng không có con cá nào. Họ bắt đầu thấy câu cá thật chán.'),
    dict(id='p3', imageUrl=st[2], question='What are the boys doing now? What have they got? What are they trying to do?', translation='Bây giờ hai bạn đang làm gì? Họ câu được gì? Họ đang cố làm gì?', hint='a huge fish, get it out of the water, strong and heavy', sampleAnswer="Then, Charlie and Jim catch a huge fish. They are both trying to get it out of the water because it's very strong and heavy. Fishing is exciting now!", explanation='Rồi Charlie và Jim câu được một con cá khổng lồ. Cả hai cố kéo nó lên khỏi mặt nước vì nó rất khỏe và nặng. Bây giờ câu cá thú vị quá!'),
    dict(id='p4', imageUrl=st[3], question="Where are the boys now? Who is with them? Where's the fish? Are they happy in the end?", translation='Hai bạn đang ở đâu? Ai ở cùng họ? Con cá đâu rồi? Cuối cùng họ có vui không?', hint='go home, cook the fish, have dinner, happy', sampleAnswer='The two brothers go home. Their mother cooks the fish and they all have it for dinner. The family enjoys the food and everyone is happy.', explanation='Hai anh em về nhà. Mẹ nấu con cá và cả nhà cùng ăn bữa tối. Cả gia đình ăn rất ngon và ai cũng vui.')])

sp3 = odd_task(U, 117, [
    ('C', "The shark is different. It lives in the sea. The cloud, the star and the moon are things we see in the sky. They're not animals.", 'Con cá mập khác loại. Nó sống ở biển. Đám mây, ngôi sao và mặt trăng là những thứ ta thấy trên trời. Chúng không phải con vật.'),
    ('D', "The shower is different. It's a place inside a building. A supermarket, a library and a hospital are all buildings in a city or town.", 'Phòng tắm vòi sen khác loại. Nó là một chỗ ở bên trong tòa nhà. Siêu thị, thư viện và bệnh viện đều là các tòa nhà trong thành phố hoặc thị trấn.'),
    ('D', "The nurse is different. She's a person who works in a hospital. Coffee, milkshake and tea are all things you can drink.", 'Cô y tá khác loại. Cô ấy là người làm việc ở bệnh viện. Cà phê, sữa lắc và trà đều là đồ uống.')],
    ('B', "The scarf is different. Pasta, salad and cheese are all food. You eat them. You don't eat a scarf. You wear it.", 'Khăn quàng khác loại. Mì Ý, sa-lát và phô mai là đồ ăn. Em không ăn khăn quàng, em quàng nó.'))

sp4 = section('open_answer', "Part 4. Let's talk about your house.", 'Nghe câu hỏi (bấm loa) rồi trả lời về ngôi nhà của con.', [
    dict(id='t1', question='Where do you live?', speak='Where do you live?', translation='Con sống ở đâu?', hint='I live in … (tên phố, làng, thành phố)', sampleAnswer='I live in Apple Street.', explanation='Con sống ở phố Apple.'),
    dict(id='t2', question='How many rooms are in your house?', speak='How many rooms are in your house?', translation='Nhà con có mấy phòng?', hint='There are three / four … rooms.', sampleAnswer='There are four rooms in my house.', explanation='Nhà con có bốn phòng.'),
    dict(id='t3', question='Which room do you like best?', speak='Which room do you like best?', translation='Con thích phòng nào nhất?', hint='my bedroom, the living room, the kitchen', sampleAnswer='I like my bedroom best.', explanation='Con thích phòng ngủ của con nhất.'),
    dict(id='t4', question='Tell me about your bedroom.', speak='Tell me about your bedroom.', translation='Hãy kể về phòng ngủ của con.', hint="It's got a bed / bookcase / desk …", sampleAnswer="It's got a bed, a bookcase and a desk.", explanation='Phòng con có một cái giường, một tủ sách và một cái bàn học.')])

O = {i: f'{URL}/u{U}/s3_{i}.webp' for i in range(16)}
voc_s = [
    W('cloud', 'đám mây', '/klaʊd/', 'n.', O[13], 'We see clouds in the sky.', 'Ta nhìn thấy mây trên trời.', 'A2'),
    W('star', 'ngôi sao', '/stɑː/', 'n.', O[9], 'We see stars in the sky.', 'Ta nhìn thấy sao trên trời.', 'A2'),
    W('shark', 'cá mập', '/ʃɑːk/', 'n.', O[5], 'The shark lives in the sea.', 'Cá mập sống ở biển.', 'A2'),
    W('moon', 'mặt trăng', '/muːn/', 'n.', O[1], 'We see the moon in the sky.', 'Ta nhìn thấy mặt trăng trên trời.', 'A2'),
    W('supermarket', 'siêu thị', '/ˈsuːpəmɑːkɪt/', 'n.', O[14], 'A supermarket is a building in a town.', 'Siêu thị là một tòa nhà trong thị trấn.'),
    W('library', 'thư viện', '/ˈlaɪbrəri/', 'n.', O[10], 'A library is a building in a town.', 'Thư viện là một tòa nhà trong thị trấn.'),
    W('hospital', 'bệnh viện', '/ˈhɒspɪtl/', 'n.', O[6], 'A nurse works in a hospital.', 'Y tá làm việc ở bệnh viện.'),
    W('shower', 'phòng tắm vòi sen', '/ˈʃaʊə/', 'n.', O[2], 'A shower is a place inside a building.', 'Phòng tắm vòi sen ở bên trong tòa nhà.'),
    W('coffee', 'cà phê', '/ˈkɒfi/', 'n.', O[15], 'You can drink coffee.', 'Người ta uống cà phê.'),
    W('milkshake', 'sữa lắc', '/ˈmɪlkʃeɪk/', 'n.', O[11], 'You can drink a milkshake.', 'Em có thể uống sữa lắc.', 'A2'),
    W('tea', 'trà', '/tiː/', 'n.', O[7], 'You can drink tea.', 'Em có thể uống trà.'),
    W('nurse', 'y tá', '/nɜːs/', 'n.', O[3], 'The nurse works in a hospital.', 'Cô y tá làm việc ở bệnh viện.'),
    W('pasta', 'mì Ý, nui', '/ˈpæstə/', 'n.', O[12], 'Pasta is food.', 'Mì Ý là đồ ăn.', 'A2'),
    W('scarf', 'khăn quàng cổ', '/skɑːf/', 'n.', O[8], 'You wear a scarf.', 'Em quàng khăn.', 'A2'),
    W('cheese', 'phô mai', '/tʃiːz/', 'n.', O[4], 'Cheese is food.', 'Phô mai là đồ ăn.'),
    W('salad', 'sa-lát, rau trộn', '/ˈsæləd/', 'n.', O[0], 'Salad is food.', 'Sa-lát là đồ ăn.')]
speaking = lesson('Unit 5 – Speaking (Nói)', 'Tìm điểm khác nhau, kể chuyện theo tranh, chọn tranh khác loại, nói về ngôi nhà', st[2],
                  [('Words in the pictures – Từ vựng trong tranh', voc_s)], [sp1, sp2, sp3, sp4])

LESSONS = [listening, reading, speaking]
