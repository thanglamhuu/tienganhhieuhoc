from mv import *

U = 8

# ================= LISTENING =================
L1 = """
Boy: Look at this photo, Uncle Jim. It's a trip I went on with my friend's family on Saturday. || Chú Jim xem bức ảnh này đi ạ. Đây là chuyến đi chơi của cháu với gia đình bạn cháu hôm thứ Bảy.
Man: What's your friend's name? || Bạn của cháu tên là gì?
Boy: It's Daisy. Can you see her? She's in front of the table. || Bạn ấy tên là Daisy ạ. Chú thấy bạn ấy không? Bạn ấy ở phía trước cái bàn.
Man: Is she wearing clothes like a pirate? || Bạn ấy mặc đồ giống cướp biển à?
Boy: That's right. She loves dressing up! || Đúng rồi ạ. Bạn ấy rất thích hóa trang!
# One
Man: Look at that boy throwing the basketball. || Nhìn bạn trai đang ném bóng rổ kìa.
Boy: That's Fred. || Đó là Fred ạ.
Man: He's very good at sports, I think. || Chú nghĩ bạn ấy chơi thể thao rất giỏi.
Boy: Yes, he loves playing sports. || Vâng, bạn ấy rất thích chơi thể thao.
# Two
Man: Is that boy your friend's brother? || Bạn trai kia là anh em của bạn cháu à?
Boy: Which boy? || Bạn nào ạ?
Man: He's standing under the tree. || Bạn đang đứng dưới gốc cây ấy.
Boy: Oh yes. He's playing with a bat. || À vâng. Bạn ấy đang chơi với cây gậy bóng chày.
Man: Yes. Who's he? || Ừ. Bạn ấy là ai thế?
Boy: That boy's name is Charlie. He's Daisy's cousin. || Bạn ấy tên là Charlie. Bạn ấy là anh em họ của Daisy.
# Three
Man: Who is that woman who's got glasses? || Cô đeo kính kia là ai?
Boy: You mean the one riding the bike? || Ý chú là cô đang đi xe đạp ạ?
Man: Yes, what's her name? || Ừ, cô ấy tên là gì?
Boy: She's Daisy's mum. Her name's Zoe. || Cô ấy là mẹ của Daisy. Cô ấy tên là Zoe.
Man: I like riding my bike! || Chú cũng thích đi xe đạp!
Boy: Me too! || Cháu cũng thế!
# Four
Man: And is that your friend's dad? || Còn kia có phải bố của bạn cháu không?
Boy: The one holding the lemonade? || Chú đang cầm cốc nước chanh ạ?
Man: Yes. || Ừ.
Boy: Yes, that's Daisy's dad. He's called Peter. || Vâng, đó là bố của Daisy. Chú ấy tên là Peter.
Man: There's lots of lemonade. || Có nhiều nước chanh thật.
Boy: I know. Everyone was thirsty! || Vâng ạ. Ai cũng khát nước mà!
# Five
Man: And look at that girl! || Nhìn bạn gái kia kìa!
Boy: Where? || Ở đâu ạ?
Man: She's in the centre of the picture. || Bạn ấy ở giữa bức ảnh.
Boy: Oh, that's Mary. She's dancing. We had some great music! || À, đó là Mary. Bạn ấy đang nhảy. Hôm đó có nhạc rất hay!
Man: What a nice trip! || Chuyến đi vui quá!
"""
part1 = label_task(U, 43, 0, (0, 0, 0, 0), ['Charlie', 'Fred', 'Peter', 'Mary', 'Daisy', 'Paul', 'Zoe'], [
    (35.5, 97.3, 'Daisy', "in front of the table, wearing clothes like a pirate.\nBạn gái mặc đồ cướp biển, ở trước cái bàn.", 'VD'),
    (8, 41.7, 'Fred', "throwing the basketball = đang ném bóng rổ. Bạn tóc nâu bên cạnh không ném bóng."),
    (75.3, 41.2, 'Charlie', "standing under the tree, playing with a bat = đứng dưới gốc cây, chơi với cây gậy bóng chày."),
    (63.3, 97.2, 'Zoe', "riding the bike = đang đi xe đạp. Người phụ nữ ngồi ở bàn cũng đeo kính nhưng không đi xe đạp."),
    (90, 77.7, 'Peter', "holding the lemonade = đang cầm cốc nước chanh."),
    (52, 67.6, 'Mary', "in the centre of the picture, dancing = ở giữa bức ảnh, đang nhảy."),
    (40.8, 35.2, '', ''), (39, 57, '', ''), (19, 92.3, '', '')], L1)

L2 = """
Woman: Peter, I want to plant some flowers in the garden. || Peter này, bà muốn trồng ít hoa trong vườn.
Boy: Can I help, Grandma? I love planting flowers. || Cháu giúp bà được không ạ? Cháu rất thích trồng hoa.
Woman: OK, let's go out to the garden. || Được chứ, bà cháu mình ra vườn nhé.
Boy: Great! || Tuyệt quá!
# One
Boy: Can we start with the blue flowers? || Mình trồng hoa màu xanh dương trước được không ạ?
Woman: Go and get a sweater first. || Cháu đi lấy áo len trước đã.
Boy: Why do I need a sweater? || Sao cháu cần áo len ạ?
Woman: Because it's very cold today. Go and put one on. || Vì hôm nay trời rất lạnh. Cháu đi mặc vào đi.
Boy: OK. || Vâng ạ.
# Two
Boy: What's this white flower called, Grandma? || Bông hoa màu trắng này tên là gì hả bà?
Woman: It's a daisy. || Đó là hoa cúc trắng (daisy).
Boy: Like the girl's name, Daisy? || Giống tên bạn gái, Daisy, phải không ạ?
Woman: Yes. D-A-I-S-Y. || Ừ. D-A-I-S-Y.
Boy: I have a friend in school with that name. || Ở trường cháu có một bạn tên như vậy.
# Three
Woman: Peter, how many yellow flowers did we plant? || Peter, bà cháu mình đã trồng bao nhiêu bông hoa màu vàng rồi?
Boy: OK. Let's see: one, two, three ... || Để cháu xem nào: một, hai, ba…
Woman: There are lots. || Nhiều lắm đấy.
Boy: Yes, we planted nineteen. || Vâng, mình đã trồng mười chín bông.
Woman: Nineteen yellow flowers! That is a lot. Well done! || Mười chín bông hoa vàng! Nhiều thật. Cháu giỏi lắm!
# Four
Boy: Grandma, I'm hungry now. || Bà ơi, cháu đói rồi.
Woman: OK. Let's go to the kitchen and have something to eat. || Được rồi. Bà cháu mình vào bếp ăn gì nhé.
Boy: Can we have burgers? || Mình ăn bánh burger được không ạ?
Woman: Sorry, I don't have any. I made some pasta this morning. || Tiếc quá, bà không có. Sáng nay bà nấu mì Ý rồi.
Boy: Wow, I love pasta! || Ôi, cháu rất thích mì Ý!
# Five
Woman: I made some pancakes, too. || Bà còn làm cả bánh kếp nữa.
Boy: You're the greatest Grandma in the world! || Bà là người bà tuyệt nhất trên đời!
Woman: I thought you didn't like them. || Bà tưởng cháu không thích bánh kếp.
Boy: Well, chocolate cake is my favourite but I like pancakes, too. || Dạ, cháu thích nhất là bánh sô-cô-la, nhưng cháu cũng thích bánh kếp ạ.
Woman: Come on, I'm hungry, too! Let's eat. || Nào, bà cũng đói rồi! Mình ăn thôi.
"""
part2 = gaps('Part 2. Listen and write.', '**Helping Grandma in the garden**\n\nNghe rồi viết một từ hoặc một số vào mỗi chỗ trống.\n\n*Ví dụ: Peter and Grandma want to: plant **flowers***', [
    ('Grandma tells Peter to get: a [gap]', [(['sweater'], "Go and get a sweater first: bà bảo Peter đi lấy áo len vì trời lạnh.")], 'Hôm nay trời rất lạnh nên Peter cần mặc thêm thứ này.', 'Bà bảo Peter đi lấy: một …'),
    ('Name of white flower: [gap]', [(['Daisy'], 'Bà đánh vần D-A-I-S-Y. Daisy: hoa cúc trắng, cũng là tên bạn gái.')], 'Nghe bà đánh vần từng chữ cái.', 'Tên bông hoa màu trắng'),
    ('Number of yellow flowers they planted: [gap]', [(['19', 'nineteen'], 'we planted nineteen: đã trồng 19 bông. "One, two, three" chỉ là lúc Peter bắt đầu đếm.')], 'Câu trả lời là một con số. Nghe đến khi Peter đếm xong.', 'Số bông hoa màu vàng đã trồng'),
    ('Food for lunch: [gap]', [(['pasta'], 'I made some pasta this morning: bà đã nấu mì Ý. Burger thì bà không có.')], 'Có một món Peter hỏi nhưng bà không có.', 'Món ăn trưa'),
    ("Peter's favourite cake: [gap]", [(['chocolate', 'chocolate cake'], 'chocolate cake is my favourite: thích nhất bánh sô-cô-la. Bánh kếp (pancakes) thì Peter cũng thích, nhưng không phải nhất.')], 'Chú ý từ "favourite".', 'Loại bánh Peter thích nhất')],
    imageUrl=pic(U, 'l2', 44, 0, (0.6, 0.6, 0.6, 70.5)), audioUrl=audio(U, 2), transcript=script(L2))

L3 = """
Man: Alice, every day you wear clothes with animals on them! || Alice này, ngày nào em cũng mặc đồ có hình con vật nhỉ!
Girl: Yes, you're right, Mr Coats. Today, I'm wearing a sweater with a polar bear on it. I went to the zoo last weekend and I bought it at the shop there. || Vâng, đúng rồi ạ, thầy Coats. Hôm nay em mặc áo len có hình gấu trắng. Cuối tuần trước em đi sở thú và mua nó ở cửa hàng trong đó.
# bees
Man: I think you had an animal on the T-shirt you wore yesterday, too. || Thầy nghĩ chiếc áo phông em mặc hôm qua cũng có hình con vật.
Girl: No, I didn't wear a T-shirt yesterday. It was a shirt with lots of bees on it. It's my favourite one. || Không ạ, hôm qua em không mặc áo phông. Đó là áo sơ mi có rất nhiều con ong. Đó là chiếc áo em thích nhất.
Man: Oh yes, it's really funny! || À ừ, chiếc áo đó ngộ nghĩnh thật!
# whale
Girl: And look down here, I've got animals on my socks, too! || Thầy nhìn xuống đây này, tất của em cũng có hình con vật!
Man: Wow! Where did you get those? || Ôi! Em mua chúng ở đâu thế?
Girl: They're from a clothes shop in the city centre. My dad likes whales so he bought them for me. My feet are never cold when I wear them. || Ở một cửa hàng quần áo trong trung tâm thành phố ạ. Bố em thích cá voi nên mua cho em. Đi đôi tất này chân em không bao giờ bị lạnh.
# dolphin
Man: Have you got something with your favourite animal on it? || Em có món đồ nào có hình con vật em thích nhất không?
Girl: Well, yesterday, I wanted to buy a baseball cap with a dolphin on it—that's my favourite animal—but I didn't have any money. || Dạ, hôm qua em muốn mua một chiếc mũ lưỡi trai có hình cá heo, đó là con vật em thích nhất, nhưng em không có tiền.
Man: But your scarf has one, doesn't it? || Nhưng khăn quàng của em có hình cá heo mà, phải không?
Girl: Yes, that's right. It was a present from my mum. || Vâng, đúng rồi ạ. Đó là quà mẹ tặng em.
# penguin
Man: You're the only person I know with penguins on their clothes! || Em là người duy nhất thầy biết có hình chim cánh cụt trên quần áo đấy!
Girl: Are you talking about my jeans? Yes, I really like them. I always wear them in winter when it's cold. || Thầy đang nói về quần bò của em ạ? Vâng, em rất thích nó. Mùa đông trời lạnh em luôn mặc nó.
Man: They're great! || Đẹp lắm!
# giraffe
Man: I don't see an animal on your jacket. || Thầy không thấy con vật nào trên áo khoác của em.
Girl: You're wrong, Mr Coats! Look, there's a picture of a giraffe on the back! I think all of my clothes have animals on them today! || Thầy nhầm rồi, thầy Coats! Thầy xem này, sau lưng áo có hình hươu cao cổ! Em nghĩ hôm nay tất cả quần áo của em đều có hình con vật!
Man: Oh, I see it now. || À, giờ thì thầy thấy rồi.
"""
animals = [('polar bear', 'B', 'a sweater with a polar bear on it: áo len có hình gấu trắng.'),
           ('whale', 'C', "I've got animals on my socks. My dad likes whales: hình cá voi ở trên đôi tất."),
           ('penguin', 'H', 'Are you talking about my jeans?: hình chim cánh cụt ở trên quần bò.'),
           ('bees', 'G', "It was a shirt with lots of bees on it: áo sơ mi có nhiều ong. Alice nói hôm qua không mặc áo phông (T-shirt)."),
           ('giraffe', 'F', 'there\'s a picture of a giraffe on the back: hươu cao cổ ở sau lưng áo khoác (jacket).'),
           ('dolphin', 'A', 'But your scarf has one: cá heo ở trên khăn quàng. Chiếc mũ có hình cá heo thì Alice chưa mua được.')]
Lp = {n: pic(U, f"l3_{n.replace(' ', '_')}", 45, i, (2, 2, 2, 2)) for i, (n, _, _) in enumerate(animals)}
Lo = [pic(U, f'l3_{c}', 46, i, (1, 1, 1, 1)) for i, c in enumerate('ABCDEFGH')]
part3 = section('picture_match', 'Part 3. Listen and write a letter in each box.',
                '**Alice is telling Mr Coats about the animals she has on her clothes. Which animal is there on each of her clothes?**\n\nAlice kể cho thầy Coats nghe về hình các con vật trên quần áo của mình. Nghe rồi chạm vào từng con vật và chọn món đồ có hình con vật đó.',
                [dict(id=n.replace(' ', '_'), question=n, imageUrl=Lp[n], answer=a, explanation=e, **({'isExample': True} if n == 'polar bear' else {})) for n, a, e in animals],
                pictureOptions=[dict(id=c, imageUrl=Lo[i]) for i, c in enumerate('ABCDEFGH')], audioUrl=audio(U, 3), transcript=script(L3))

L4 = """
# What did Lucy draw for homework?
Girl: Homework was fun today. Look, I drew a picture. || Bài tập về nhà hôm nay vui lắm. Cậu xem này, tớ vẽ một bức tranh.
Boy: Is that a snake? || Đó là con rắn à?
Girl: No, it's a toothbrush. || Không, đó là bàn chải đánh răng.
Boy: Oh, sorry, I thought that was a tail. || Ồ, xin lỗi, tớ tưởng đó là cái đuôi.
Girl: No, I've got one like that, with a funny monster on it. || Không phải, tớ có một cái giống thế, trên đó có con quái vật ngộ nghĩnh.
# One. How old is Charlie's house?
Boy: Dad, how old is our house? || Bố ơi, nhà mình bao nhiêu tuổi rồi ạ?
Man: Well, Charlie, it's older than me, and I'm 47. || À, Charlie, nhà mình nhiều tuổi hơn bố, mà bố 47 tuổi rồi.
Boy: Wow! Is it 100? || Ôi! Nhà mình 100 tuổi ạ?
Man: No, my dad built it—your grandpa. It's 70 years old. || Không, bố của bố xây đấy, là ông nội con. Nhà mình 70 tuổi.
# Two. Whose pencil was on the floor?
Man: Jim, I told you to be careful with your things. || Jim, thầy đã dặn em phải giữ gìn đồ đạc cẩn thận rồi mà.
Boy: No, Mr Sand. That's not Jim's pencil. It's mine. || Không ạ, thầy Sand. Đó không phải bút chì của Jim. Của em ạ.
Man: Well, Fred, I found it on the floor. || À, Fred, thầy nhặt được nó trên sàn.
Boy: Sorry. I dropped it when Matt asked me to help him with his drawing. || Em xin lỗi. Em làm rơi lúc Matt nhờ em giúp bạn ấy vẽ tranh.
Man: OK, here you are. || Được rồi, của em đây.
# Three. Who was Tom with at the beach?
Boy: Look at this photo I took, Aunt Sally. || Cô Sally ơi, cô xem bức ảnh cháu chụp này.
Woman: Wow, that's a really big bird! || Ôi, con chim to thật!
Boy: Yes, I saw it on the beach. I went there yesterday with my brother. || Vâng, cháu thấy nó ở bãi biển. Hôm qua cháu ra đó với em trai cháu.
Woman: Well done, Tom! Now, let's go. You have a football game at 2 o'clock with your friend Mary. || Giỏi lắm, Tom! Giờ mình đi thôi. Cháu có trận bóng đá lúc 2 giờ với bạn Mary đấy.
# Four. What did Anna get on her holidays?
Boy: Where did you find that alien, Anna? || Cậu tìm được bạn người ngoài hành tinh kia ở đâu thế, Anna?
Girl: In a nice little shop when I was on holidays. It was in the town centre. || Ở một cửa hàng nhỏ xinh lúc tớ đi nghỉ. Cửa hàng ở trung tâm thị trấn.
Boy: It's very cool! || Trông hay quá!
Girl: Thanks. It's something for holding my pens and pencils. I love it! || Cảm ơn cậu. Nó dùng để đựng bút mực và bút chì của tớ. Tớ thích lắm!
# Five. Where did Jane find the pen?
Girl: Look what I found, Uncle Peter! It's a pen. It's got stars on it! || Chú Peter xem cháu tìm thấy gì này! Một cây bút ạ. Trên bút có hình ngôi sao!
Man: Oh, where did you find that, Jane? On the street? || Ồ, cháu tìm thấy ở đâu thế, Jane? Ngoài đường à?
Girl: No, I played in the garden and then I went to the bathroom to wash my hands. I saw it in the bath. || Không ạ, cháu chơi ngoài vườn rồi vào phòng tắm rửa tay. Cháu thấy nó trong bồn tắm.
Man: I think it's your brother's. He always puts things in the wrong place. || Chú nghĩ nó là của anh cháu. Anh ấy toàn để đồ sai chỗ.
Girl: I think you're right. || Cháu nghĩ chú nói đúng.
"""
def tick(qs):
    out = []
    for k, (page, first, q, vi, key, why) in enumerate(qs):
        out.append(dict(id=f'k{k}', question=q, translation=vi, answer=key, explanation=why,
                        pictureOptions=[dict(id=c, imageUrl=pic(U, f'l4_{k}{c}', page, first + i, (1, 1, 1, 1))) for i, c in enumerate('ABC')],
                        **({'isExample': True} if k == 0 else {})))
    return out
part4 = section('picture_choice', 'Part 4. Listen and tick the box.', 'Nghe từng đoạn hội thoại rồi chọn tranh đúng.', tick([
    (47, 0, 'What did Lucy draw for homework?', 'Lucy vẽ gì trong bài tập về nhà?', 'A', ''),
    (47, 3, "How old is Charlie's house?", 'Nhà của Charlie bao nhiêu tuổi?', 'B', "It's 70 years old: 70 tuổi. 47 là tuổi của bố, còn 100 là Charlie đoán sai."),
    (47, 6, 'Whose pencil was on the floor?', 'Bút chì trên sàn là của ai?', 'C', "That's not Jim's pencil. It's mine: Fred nói bút của mình. Matt là bạn nhờ Fred giúp vẽ tranh."),
    (48, 0, 'Who was Tom with at the beach?', 'Tom đi biển với ai?', 'B', 'I went there yesterday with my brother: đi với em trai. Cô Sally chỉ xem ảnh, còn Mary sẽ chơi bóng đá cùng Tom.'),
    (48, 3, 'What did Anna get on her holidays?', 'Anna mua được gì trong kỳ nghỉ?', 'C', "It's something for holding my pens and pencils: đồ hình người ngoài hành tinh để đựng bút, không phải búp bê hay mấy cây bút."),
    (48, 6, 'Where did Jane find the pen?', 'Jane tìm thấy cây bút ở đâu?', 'A', 'I saw it in the bath: thấy trong bồn tắm. Vườn là nơi Jane chơi trước đó, còn đường phố là chú đoán sai.')]),
    audioUrl=audio(U, 4), transcript=script(L4))

L5 = """
Man: Let's colour this picture of a bathroom. || Chú cháu mình tô màu bức tranh phòng tắm này nhé.
Boy: OK. I think this is a picture of a family before they go to bed. Look, the girl's brushing her teeth. || Vâng ạ. Cháu nghĩ tranh vẽ một gia đình trước khi đi ngủ. Chú xem, bạn gái đang đánh răng.
Man: That's right. Do you see the towel the little boy has in his hand? || Đúng rồi. Cháu có thấy chiếc khăn tắm trong tay cậu bé không?
Boy: Yes. || Có ạ.
Man: Colour it purple, please. || Cháu tô nó màu tím nhé.
# One
Boy: Can I colour the chair now? || Giờ cháu tô cái ghế được không ạ?
Man: Yes, the one with the towels on it. || Được, cái ghế có mấy chiếc khăn tắm ở trên ấy.
Boy: Can I make it green? || Cháu tô màu xanh lá được không ạ?
Man: Yes, that's a nice colour for a chair. || Được, màu đó hợp với cái ghế đấy.
Boy: Thanks. || Cháu cảm ơn chú.
# Two
Man: Now, I'd like you to colour the toothbrush. || Bây giờ cháu tô bàn chải đánh răng nhé.
Boy: The one the girl is holding? || Cái bạn gái đang cầm ạ?
Man: No, the one in the cup. Colour it with your blue pencil, please. || Không, cái ở trong cốc. Cháu tô bằng bút chì màu xanh dương nhé.
Boy: OK. Look, there's a picture of a sun on the cup, too. || Vâng. Chú xem, trên cốc còn có hình mặt trời nữa.
Man: Yes, that's right. || Ừ, đúng rồi.
# Three
Boy: I like the woman's hair. It's very long. || Cháu thích mái tóc của cô ấy. Tóc dài quá.
Man: That's right. Now, I'd like you to colour the toy whale. || Đúng vậy. Bây giờ cháu tô con cá voi đồ chơi nhé.
Boy: The one near the woman's feet? || Con ở gần chân cô ấy ạ?
Man: No, the one on the chair. It's next to the boy. Colour it grey. || Không, con ở trên ghế. Nó ở cạnh cậu bé. Cháu tô màu xám.
Boy: OK. || Vâng ạ.
# Four
Boy: Can I do some writing? || Cháu viết chữ được không ạ?
Man: Yes. I'd like you to write the word 'shower'. || Được. Cháu viết từ "shower" nhé.
Boy: Where? On the shower door? || Viết ở đâu ạ? Trên cửa buồng tắm ạ?
Man: No. Write it on the wall above the window. || Không. Cháu viết lên tường, phía trên cửa sổ.
Boy: OK. || Vâng ạ.
# Five
Boy: Can I colour the boy's teddy bear? || Cháu tô con gấu bông của cậu bé được không ạ?
Man: OK. Would you like to make it yellow? || Được. Cháu muốn tô màu vàng không?
Boy: Can I make it brown? I've got one like that, too. || Cháu tô màu nâu được không ạ? Cháu cũng có một con như thế.
Man: OK. That's a good idea. || Được. Ý hay đấy.
Boy: Thanks. || Cháu cảm ơn chú.
"""
part5 = colour_task(U, 49, 0, [
    dict(isExample=True, answer='purple', x=8, y=64, r=5, explanation=''),
    dict(answer='green', x=15, y=88, r=14, areas=[
        [(3,76.6),(4,76.1),(5.5,76.3),(6.4,77),(6.6,77.6),(5.3,77.9),(4.9,80),(4.9,82),(5.2,83.6),(6.2,84),(6.2,86.3),(5.6,86.3),(5.4,87.5),(5.6,89),(6.3,89.2),(6.7,93),(7.1,99.7),(5.2,99.7),(4.7,95),(3.9,88),(3.1,80)],
        [(5.3,77.9),(6.6,77.5),(12,78.4),(19.4,79.9),(19.7,83),(20,86.6),(15,85.7),(9,84.5),(5.2,83.5),(4.8,81)],
        [(5.6,86.3),(12,87.5),(20.2,88.6),(20.5,91.9),(13,90.7),(5.6,89),(5.3,87.6)],
        [(19.4,79.3),(20.2,78.8),(21.4,78.7),(22.6,79.1),(23,79.7),(22.9,85),(22.8,91),(23.2,96),(23.5,99.7),(21.4,99.7),(20.7,93),(20,86),(19.5,81)],
        [(7,92.4),(9.9,90.6),(9.9,91.5),(9,92.2),(9.1,93.5),(9.4,94.2),(15,95.4),(21,96.6),(21.4,99.2),(16,98.3),(7.1,96.1)],
        [(30.5,89),(32.9,89.9),(32.8,91.3),(31.9,92.4),(23.5,98.4),(23.3,96),(31.2,90.4),(30.3,89.9)],
        [(29.8,94),(31.9,92.4),(31.8,99.6),(29.8,99.6)],
        [(16.4,98.4),(18,98.8),(18,99.6),(16.4,99.6)]], explanation='the chair with the towels on it: cái ghế có khăn tắm ở trên. Ghế kia có con cá voi.'),
    dict(answer='blue', x=95.5, y=47.5, r=4, areas=[[(95.4,44.6),(97.7,45.6),(96.9,47.2),(96.1,47.3),(95.7,47.9),(95.5,48.5),(95.4,49.3),(95,50.3),(94,50.3),(94.2,48.8),(95,48.1),(95.2,47.1),(94.9,47),(95.2,45.1)]], explanation='the toothbrush in the cup: bàn chải ở trong cốc, không phải cái bạn gái đang cầm.'),
    dict(answer='grey', x=40.5, y=59, r=7, areas=[[(35.3,53.6),(36,53.4),(37,54.4),(37.3,55.6),(37,56.3),(36.3,56.8),(36.8,57.6),(37.4,57.9),(38.5,58.1),(39.6,57.9),(41,57.2),(43,56.8),(44.5,56.9),(45.8,57.6),(46.6,58.6),(46.8,59.5),(46.6,61),(46,62.4),(45,63.3),(43.5,63.8),(42,63.7),(40,63.2),(38.6,62.7),(37.6,62.1),(36.5,62.1),(36.5,61.6),(36.7,61.2),(36,60.1),(35.5,59.2),(35.4,58),(35.1,57.4),(34.5,58),(33.7,58.2),(32.8,58),(32.1,57.3),(31.9,56.8),(33,56.9),(33.3,56.4),(34.2,56),(34.6,55.4),(35.4,54.9)]], explanation='the toy whale on the chair: con cá voi đồ chơi ở trên ghế, không phải con ở gần chân cô ấy.'),
    dict(kind='write', answer='SHOWER', acceptedAnswers=['shower'], x=48, y=6.3, explanation="Write 'shower' on the wall above the window: viết lên tường, phía trên cửa sổ."),
    dict(answer='brown', x=24.8, y=58, r=6, areas=[
        [(20.9,53.3),(20.3,53.15),(19.7,53.7),(19.8,54.3),(20.3,54.65),(20.8,54.6),(21.2,55.3),(22,55.95),(23,56.1),(24,55.9),(25,55.5),(26.1,54.9),(25.7,54.5),(25.8,54),(25.5,53.4),(25,52.9),(25.8,52.8),(26.1,52.2),(25.7,51.8),(25,51.55),(24.2,51.65),(23.9,51.9),(24,52.5),(23,52.4),(22,52.6),(21.3,53)],
        [(22.3,56),(24.2,55.8),(25,55.5),(25,56.2),(25.3,56.6),(25.85,56.7),(26,57.05),(26.7,57.05),(27.1,57.8),(27.7,57.85),(28.2,58.5),(28.6,59.6),(28.8,61),(28.9,62.8),(28.6,63.5),(28.2,63.7),(27.7,63.5),(27.2,62.8),(27,61.5),(27,59.7),(26.1,60),(26.4,61),(26.5,62.5),(26.2,64.1),(25.7,64.4),(24.8,64.2),(24.3,63.7),(24.4,62.6),(24.7,61.5),(24.95,60.1),(24.4,59.6),(23.5,58.7),(23.4,60.2),(23,60.4),(22.2,60),(21.95,59.6),(22.1,58)],
        [(28.7,56.85),(29.6,57.1),(30.3,57.7),(30.1,58.05),(29.4,57.9),(28.4,57.5)]], explanation="the boy's teddy bear: con gấu bông của cậu bé. Chú gợi ý màu vàng nhưng bạn nhỏ chọn màu nâu."),
], L5)

W = word
voc_animals = [
    W('polar bear', 'gấu trắng, gấu Bắc Cực', '/ˌpəʊlə ˈbeə/', 'n.', Lp['polar bear'], "I'm wearing a sweater with a polar bear on it.", 'Em mặc áo len có hình gấu trắng.', 'A2'),
    W('whale', 'cá voi', '/weɪl/', 'n.', Lp['whale'], 'My dad likes whales.', 'Bố em thích cá voi.', 'A2'),
    W('penguin', 'chim cánh cụt', '/ˈpeŋɡwɪn/', 'n.', Lp['penguin'], 'There are penguins on my jeans.', 'Trên quần bò của em có hình chim cánh cụt.', 'A2'),
    W('bee', 'con ong', '/biː/', 'n.', Lp['bees'], 'It was a shirt with lots of bees on it.', 'Đó là áo sơ mi có rất nhiều con ong.', 'A2'),
    W('giraffe', 'hươu cao cổ', '/dʒəˈrɑːf/', 'n.', Lp['giraffe'], "There's a picture of a giraffe on the back.", 'Sau lưng áo có hình hươu cao cổ.', 'A2'),
    W('dolphin', 'cá heo', '/ˈdɒlfɪn/', 'n.', Lp['dolphin'], 'The dolphin is my favourite animal.', 'Cá heo là con vật em thích nhất.', 'A2')]
voc_clothes = [
    W('scarf', 'khăn quàng cổ', '/skɑːf/', 'n.', Lo[0], 'The scarf was a present from my mum.', 'Khăn quàng là quà mẹ tặng em.', 'A2'),
    W('sweater', 'áo len', '/ˈswetə/', 'n.', Lo[1], "Today, I'm wearing a sweater.", 'Hôm nay em mặc áo len.'),
    W('socks', 'đôi tất (vớ)', '/sɒks/', 'n.', Lo[2], "I've got animals on my socks.", 'Tất của em có hình con vật.', 'A2'),
    W('baseball cap', 'mũ lưỡi trai', '/ˈbeɪsbɔːl kæp/', 'n.', Lo[3], 'I wanted to buy a baseball cap.', 'Em muốn mua một chiếc mũ lưỡi trai.', 'A2'),
    W('T-shirt', 'áo phông', '/ˈtiː ʃɜːt/', 'n.', Lo[4], "I didn't wear a T-shirt yesterday.", 'Hôm qua em không mặc áo phông.'),
    W('jacket', 'áo khoác', '/ˈdʒækɪt/', 'n.', Lo[5], "I don't see an animal on your jacket.", 'Thầy không thấy con vật nào trên áo khoác của em.'),
    W('shirt', 'áo sơ mi', '/ʃɜːt/', 'n.', Lo[6], 'It was a shirt with lots of bees on it.', 'Đó là áo sơ mi có rất nhiều con ong.'),
    W('jeans', 'quần bò (quần jean)', '/dʒiːnz/', 'n.', Lo[7], 'I always wear my jeans in winter.', 'Mùa đông em luôn mặc quần bò.')]
listening = lesson('Movers 2 · Unit 3 – Listening (Nghe)', 'Chuyến đi chơi cùng gia đình bạn, trồng hoa với bà, con vật trên quần áo', pic(U, 'thumb_l', 43, 0, (0.8, 6, 44, 60.5)),
                   [('Animals – Con vật', voc_animals), ('Clothes – Quần áo', voc_clothes)], [part1, part2, part3, part4, part5])

# ================= READING & WRITING =================
names1 = ['a coat', 'ice skates', 'a mountain', 'pasta', 'a temperature', 'a waterfall', 'a penguin', 'a pirate']
R1 = {n: pic(U, 'r1_' + n.split()[-1], 50, i, (2, 2, 2, 19)) for i, n in enumerate(names1)}
rw1 = section('picture_match', 'Part 1. Look and read. Choose the correct words.', 'Đọc từng câu, rồi chạm vào tranh có từ đúng. Bấm loa để nghe từ.', [
    dict(id='vd', isExample=True, question='You put these on your feet to help you move on ice.', translation='Em đi thứ này vào chân để di chuyển trên băng.', answer='B', explanation=''),
    dict(question="This black and white bird can't fly, but it can swim very well.", translation='Loài chim đen trắng này không biết bay nhưng bơi rất giỏi.', hint='Loài chim này sống ở nơi rất lạnh.', answer='G', explanation='a penguin: chim cánh cụt.'),
    dict(question='Some people like eating this with tomato sauce and cheese.', translation='Một số người thích ăn món này với sốt cà chua và phô mai.', hint='Đây là một món ăn của nước Ý.', answer='D', explanation='pasta: mì Ý.'),
    dict(question='When you have this, your body is very hot and you are ill.', translation='Khi em bị thế này, người em rất nóng và em bị ốm.', hint='Từ này hay đi với "have": have a …', answer='E', explanation='a temperature: sốt. have a temperature = bị sốt.'),
    dict(question='This is water that falls from a high place.', translation='Đây là nước đổ từ trên cao xuống.', hint='Chú ý hai từ "water" và "falls".', answer='F', explanation='a waterfall: thác nước. Tranh ngọn núi (a mountain) cũng cao nhưng không có nước đổ xuống.'),
    dict(question="You wear this on top of your clothes when it's very cold.", translation='Em mặc thứ này bên ngoài quần áo khi trời rất lạnh.', hint='"wear" cho biết đây là đồ để mặc.', answer='A', explanation='a coat: áo khoác dài.')],
    pictureOptions=[dict(id='ABCDEFGH'[i], imageUrl=R1[n], text=n) for i, n in enumerate(names1)])

rw2 = mcq('Part 2. Read the text and choose the best answer.', 'Jane đang nói chuyện với Zoe. Chọn câu trả lời đúng nhất của Zoe.\n\n*Ví dụ: **Jane:** Hi, Zoe. Why are you so happy today? – **Zoe:** I got a new bike!*', [
    ('Jane: Was it your birthday?', ["Yes. Let's get some presents.", 'Yes, and I got lots of beautiful things.', 'Yes, I want lots of presents.'], 'B', 'Sinh nhật đã qua ("Was"), nên Zoe kể đã nhận được nhiều món quà đẹp: I got lots of beautiful things.', '"Was" cho biết chuyện đã xảy ra rồi.', 'Hôm đó là sinh nhật cậu à?'),
    ('Jane: Cool! I got a red bike for my birthday last week, too.', ['My bike was old.', 'The blue one.', "That's great!"], 'C', 'Jane kể một tin vui, Zoe đáp "That\'s great!" = Tuyệt quá!', 'Khi bạn kể tin vui, em đáp lại thế nào?', 'Hay quá! Tuần trước tớ cũng được tặng một chiếc xe đạp đỏ vào sinh nhật.'),
    ('Jane: What colour is yours?', ["It's purple.", "I don't know.", "It isn't my favourite."], 'A', '"What colour" hỏi màu sắc: It\'s purple = Màu tím.', '"What colour" hỏi về điều gì?', 'Xe của cậu màu gì?'),
    ('Jane: Did you get a new helmet, too?', ["No, it's new.", 'My old one was green.', "Yes, it's really fantastic."], 'C', '"Did you…?" trả lời Yes hoặc No. "No, it\'s new" tự mâu thuẫn, nên chọn "Yes, it\'s really fantastic."', 'Câu trả lời phải hợp nghĩa cả hai phần.', 'Cậu có được mũ bảo hiểm mới nữa không?'),
    ('Jane: Can you ride it to school?', ["No, I don't.", 'Yes, I can.', "It's not about that."], 'B', 'Hỏi bằng "Can" thì trả lời bằng "can": Yes, I can. "No, I don\'t" dùng để trả lời "Do you…?".', 'Nhìn từ đầu tiên của câu hỏi.', 'Cậu đi xe đó đến trường được không?'),
    ("Jane: Let's ride our bikes in the park this afternoon.", ['OK, good idea!', "I think it's nice.", "I'm good at that."], 'A', '"Let\'s…" là lời rủ. Đồng ý thì nói "OK, good idea!" = Ừ, ý hay đấy!', '"Let\'s…" là lời rủ cùng làm gì đó.', 'Chiều nay mình cùng đạp xe trong công viên đi.')],
    imageUrl=pic(U, 'r2', 52, 0))

bank = ['roller skates', 'easy', 'laugh', 'practised', 'DVD', 'milkshakes', 'careful', 'surprised', 'cinema']
R3 = {n: pic(U, 'r3_' + n.replace(' ', '_'), 55, ((183, 437, 691)[i % 3], (395, 582, 779)[i // 3], 206, 116), (2, 2.5, 2, 2.5)) for i, n in enumerate(bank)}
rw3 = gaps('Part 3. Read the story. Choose a word from the box.', 'Đọc truyện, chạm vào một từ trong hộp rồi chạm vào chỗ trống. Có vài từ không dùng đến.', [
    ("My friend Holly came to my house last Saturday. I had new roller skates, but I didn't know how to skate. 'Skating is [gap],' said Holly, but I was afraid of falling down. Holly said 'Don't worry, Sally; I can teach you'.\n\n", [(['easy'], "is + tính từ. Sau đó Holly nói \"it's not very difficult\" (không khó lắm), nên từ đúng là easy (dễ).")], '', ''),
    ("I put on my skates and Holly showed me what to do. 'See, it's not very difficult,' she said. We [gap] all afternoon. 'You're really good now,' Holly said.", [(['practised'], 'Sau "We" cần động từ ở quá khứ: practised (đã luyện tập) cả buổi chiều nên giờ Sally trượt giỏi. "laugh" không ở thì quá khứ.')], '', ''),
    ("Then Mum came out to see us. She was [gap] that I could skate. 'Well done, both of you,' she said. 'But now let's do something different!'\n\n", [(['surprised'], 'was surprised that…: mẹ ngạc nhiên vì Sally đã biết trượt. careful (cẩn thận) không hợp nghĩa.')], '', ''),
    ("We got into the car and Mum drove us to the shopping centre. There, we ate burgers and drank [gap].", [(['milkshakes'], 'drank (đã uống) nên cần một đồ uống: milkshakes (sữa lắc).')], '', ''),
    ("Then, we watched a film at the [gap]. When we went back home, we were really tired, but we had an exciting day.", [(['cinema'], 'watched a film at the cinema: xem phim ở rạp chiếu phim. DVD không phải là nơi chốn.')], '', '')],
    bank=bank, bank_images=[R3[b] for b in bank], paragraph=True)
rw3b = mcq('Part 3 (câu 6). Now choose the best name for the story.', 'Chọn tên hay nhất cho câu chuyện ở trên.', [
    ('What is the best name for the story?', ['Shopping at the weekend', 'An evening skating', 'Having a fun day'], 'C', 'Hai bạn trượt patin, ăn burger rồi xem phim, và "had an exciting day". Các bạn trượt patin vào buổi chiều chứ không phải buổi tối, và cũng không đi mua sắm.', 'Tên truyện phải nói được ý của cả câu chuyện.', 'Tên nào hay nhất cho câu chuyện?')])

rw4 = choice_text('Part 4. Read the text. Choose the right words.', '**Cities** – Đọc bài về các thành phố và chọn từ đúng.\n\n*Ví dụ: Cities are busy and exciting places where a lot of people live and **work**.*', [
    'Cities are busy and exciting places where a lot of people live and work.\n\nThere are more tall buildings in a city ',
    (['then', 'than', 'there'], 'than', 'Có "more" nên dùng "than": more … than (nhiều hơn). "then" là "sau đó", viết gần giống nhưng khác nghĩa.'), ' in a town or a village.\n\nThere is often a city centre, ',
    (['when', 'where', 'which'], 'where', '"where" dùng cho nơi chốn: a city centre, where people go to work (trung tâm thành phố, nơi mọi người đến làm việc).'), ' people go to work or for shopping. In cities, you can find different kinds of buildings. There are hospitals, libraries, schools and cinemas.\n\n',
    (['Another', 'Every', 'More'], 'Another', 'Another good thing: một điều hay nữa. "More" không đi với danh từ số ít "thing".'), ' good thing about cities is that they have ',
    (['every', 'many', 'most'], 'many', 'many + danh từ số nhiều: many places (nhiều nơi). "every" đi với danh từ số ít.'), " places to do sports. There are swimming pools, sports centres and parks.\n\nIt's easy to travel in cities too, because there are ",
    (['only', 'sometimes', 'always'], 'always', 'Đi lại dễ vì lúc nào cũng có xe: always (luôn luôn). "sometimes" (thỉnh thoảng) thì không dễ.'), ' lots of buses and trains, and many car parks.'],
    imageUrl=pic(U, 'r4', 56, (329, 470, 660, 286)))

S5 = [pic(U, f'r5_{i + 1}', 58 + i, 0) for i in range(3)]
rw5 = gaps('Part 5. Read the story. Write some words to complete the sentences.', f'''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

### Peter's special day

![Trước cửa hàng đồ chơi]({S5[0]})

Last Saturday, Peter and his mum saw a model train in the window of a toy shop. Peter really wanted to get it.

'We can buy it for your birthday,' Peter's mum said.

Peter's birthday was on Wednesday, so on Tuesday, he and his mum caught the bus back into town. First, they went to a pet shop to buy food for his rabbit, but when they came to the toy shop, the train wasn't there!

Peter was really sad.

![Ở trường]({S5[1]})

On Wednesday, it was Peter's 10th birthday. At school, his teacher said 'Happy birthday, Peter!' but his friends said nothing.

Then, when it was break, they didn't play with him in the playground. They stood next to a wall and talked quietly about something.

"What's wrong?" Peter thought. He didn't understand why his friends didn't like him.

![Bất ngờ ở nhà]({S5[2]})

After school, Peter walked home slowly. When he opened the door, it was very quiet. But when he went into the living room, he was really surprised. All of his family and friends were there!

'Happy birthday, Peter!' they said.

Peter's mum brought a beautiful birthday cake and then Peter saw a big box on the table.

'That's for you,' said his dad. The model train was inside! It was a brilliant birthday!

---

*Ví dụ: Peter wanted to buy a **model train** from a toy shop. On Tuesday, they came into town by **bus**.*''', [
    ('They bought some rabbit food at a [gap].', [(['pet shop'], 'they went to a pet shop to buy food for his rabbit: cửa hàng thú cưng.')], 'Đọc lại đoạn 1: họ đến đâu trước tiên?', 'Họ mua thức ăn cho thỏ ở một …'),
    ("Peter was [gap] because the model train wasn't in the toy shop.", [(['really sad', 'sad', 'very sad'], 'Peter was really sad: Peter rất buồn.')], 'Không thấy tàu hỏa đồ chơi, Peter cảm thấy thế nào?', 'Peter … vì tàu hỏa mô hình không còn ở cửa hàng đồ chơi.'),
    ("Only Peter's [gap] said 'Happy birthday' to him.", [(['teacher'], "his teacher said 'Happy birthday, Peter!' but his friends said nothing: chỉ có thầy/cô giáo chúc mừng.")], 'Ở trường, ai đã chúc mừng Peter?', 'Chỉ có … của Peter chúc mừng sinh nhật bạn ấy.'),
    ("When it was break, Peter's friends stood near a [gap].", [(['wall'], 'They stood next to a wall: các bạn đứng cạnh bức tường.')], '"near" ở đây giống nghĩa với "next to" trong truyện.', 'Giờ ra chơi, các bạn của Peter đứng gần một …'),
    ("Peter's house was very [gap] when he came home.", [(['quiet'], 'When he opened the door, it was very quiet: trong nhà rất yên lặng.')], 'Khi Peter mở cửa, trong nhà thế nào?', 'Nhà của Peter rất … khi bạn ấy về.'),
    ("Peter's family and friends were in the [gap].", [(['living room'], 'when he went into the living room… All of his family and friends were there: ở phòng khách.')], 'Peter ngạc nhiên khi bước vào phòng nào?', 'Gia đình và bạn bè của Peter ở trong …'),
    ('On the table there was a [gap] for Peter.', [(['big box', 'box'], 'Peter saw a big box on the table: một chiếc hộp to. Tàu hỏa mô hình ở trong hộp.')], 'Peter nhìn thấy gì trên bàn?', 'Trên bàn có một … dành cho Peter.')])

R6 = pic(U, 'r6', 61, 0)
def full(*a):
    """Thêm dạng viết có dấu chấm cuối câu."""
    return [y for x in a for y in (x, x + '.')]
rw6 = gaps('Part 6. Look and read and write (câu 1–4).', 'Nhìn tranh, hoàn thành câu và trả lời câu hỏi.\n\n*Ví dụ: The girl with the red hair is playing with a toy **dolphin**. – What kind of shop is this? **a clothes shop***', [
    ('The man is holding [gap].', [(['a scarf', 'a red scarf', 'an orange scarf'], 'a scarf: một chiếc khăn quàng.')], 'Người đàn ông mặc áo đen đang cầm gì? Nhớ viết "a".', 'Người đàn ông đang cầm …'),
    ('The woman looking at the sweaters is wearing blue [gap].', [(['trousers', 'jeans'], 'blue trousers: quần dài màu xanh dương.')], 'Tìm cô đang cầm áo len màu vàng. Phần nào của bộ đồ có màu xanh dương?', 'Người phụ nữ đang xem áo len mặc … màu xanh dương.'),
    ('Where is the girl in the red coat standing? [gap]', [(full('in front of a mirror', 'in front of the mirror', "she's in front of a mirror", "she's in front of the mirror", 'she is in front of a mirror', 'she is in front of the mirror', "she's standing in front of a mirror", "she's standing in front of the mirror", 'she is standing in front of a mirror', 'she is standing in front of the mirror'), 'in front of a mirror: ở trước gương.')], 'Dùng "in front of".', 'Bạn gái mặc áo khoác đỏ đang đứng ở đâu?'),
    ('What does the woman in the grey coat want to buy? [gap]', [(full('a swimsuit', 'she wants to buy a swimsuit', 'she wants a swimsuit', 'swimsuits', 'a swimming costume', 'she wants to buy a swimming costume'), 'a swimsuit: đồ bơi. Cô ấy đang xem giá treo đồ bơi.')], 'Nhìn giá treo trước mặt cô ấy: đồ này mặc khi đi bơi.', 'Người phụ nữ mặc áo khoác xám muốn mua gì?')],
    imageUrl=R6)
rw6b = section('open_answer', 'Part 6 (câu 5–6). Now write two sentences about the picture.', 'Nhìn tranh ở trên và viết hai câu tiếng Anh. Viết xong thì bấm **Câu mẫu** để so sánh.', [
    dict(id='w5', question='Sentence 1', hint='The woman in the grey skirt wants to …', sampleAnswer='The woman in the grey skirt wants to buy a T-shirt.', explanation='Người phụ nữ mặc chân váy xám muốn mua một chiếc áo phông.'),
    dict(id='w6', question='Sentence 2', hint='The man is wearing …', sampleAnswer='The man is wearing brown shoes.', explanation='Người đàn ông đi giày màu nâu.')])

voc_r1 = [
    W('coat', 'áo khoác dài', '/kəʊt/', 'n.', R1['a coat'], "You wear a coat when it's very cold.", 'Em mặc áo khoác khi trời rất lạnh.'),
    W('ice skates', 'giày trượt băng', '/ˈaɪs skeɪts/', 'n.', R1['ice skates'], 'Ice skates help you move on ice.', 'Giày trượt băng giúp em di chuyển trên băng.', 'A2'),
    W('mountain', 'ngọn núi', '/ˈmaʊntən/', 'n.', R1['a mountain'], level='A2'),
    W('pasta', 'mì Ý', '/ˈpæstə/', 'n.', R1['pasta'], 'Some people like eating pasta with cheese.', 'Một số người thích ăn mì Ý với phô mai.', 'A2'),
    W('temperature', 'sốt; nhiệt độ', '/ˈtemprətʃə/', 'n.', R1['a temperature'], 'When you have a temperature, your body is very hot.', 'Khi em bị sốt, người em rất nóng.', 'A2'),
    W('waterfall', 'thác nước', '/ˈwɔːtəfɔːl/', 'n.', R1['a waterfall'], 'A waterfall is water that falls from a high place.', 'Thác nước là nước đổ từ trên cao xuống.', 'A2'),
    W('penguin', 'chim cánh cụt', '/ˈpeŋɡwɪn/', 'n.', R1['a penguin'], "A penguin can't fly, but it can swim very well.", 'Chim cánh cụt không biết bay nhưng bơi rất giỏi.', 'A2'),
    W('pirate', 'cướp biển', '/ˈpaɪrət/', 'n.', R1['a pirate'], level='A2')]
voc_r3 = [
    W('roller skates', 'giày trượt patin', '/ˈrəʊlə skeɪts/', 'n.', R3['roller skates'], 'I had new roller skates.', 'Tớ có đôi giày trượt patin mới.', 'A2'),
    W('easy', 'dễ', '/ˈiːzi/', 'adj.', R3['easy'], 'Skating is easy.', 'Trượt patin dễ lắm.'),
    W('laugh', 'cười', '/lɑːf/', 'v.', R3['laugh'], level='A2'),
    W('practise', 'luyện tập', '/ˈpræktɪs/', 'v.', R3['practised'], 'We practised all afternoon.', 'Chúng tớ luyện tập cả buổi chiều.', 'A2'),
    W('DVD', 'đĩa DVD, đĩa phim', '/ˌdiː viː ˈdiː/', 'n.', R3['DVD']),
    W('milkshake', 'sữa lắc', '/ˈmɪlkʃeɪk/', 'n.', R3['milkshakes'], 'We ate burgers and drank milkshakes.', 'Chúng tớ ăn burger và uống sữa lắc.', 'A2'),
    W('careful', 'cẩn thận', '/ˈkeəfl/', 'adj.', R3['careful'], level='A2'),
    W('surprised', 'ngạc nhiên', '/səˈpraɪzd/', 'adj.', R3['surprised'], 'She was surprised that I could skate.', 'Mẹ ngạc nhiên vì tớ đã biết trượt.', 'A2'),
    W('cinema', 'rạp chiếu phim', '/ˈsɪnəmə/', 'n.', R3['cinema'], 'We watched a film at the cinema.', 'Chúng tớ xem phim ở rạp.')]
reading = lesson('Movers 2 · Unit 3 – Reading & Writing (Đọc và Viết)', 'Chiếc xe đạp mới, một ngày vui, các thành phố, ngày đặc biệt của Peter', S5[2],
                 [('Words in Part 1 – Từ vựng phần 1', voc_r1), ('Words in Part 3 – Từ vựng phần 3', voc_r3)], [rw1, rw2, rw3, rw3b, rw4, rw5, rw6, rw6b])

# ================= SPEAKING =================
sp1 = find_task(U, 109, (13, 38.5, 12, 'Here there are apples in this shop, but here there are bottles in this shop.', 'Ở đây trong cửa hàng có táo, còn ở đây trong cửa hàng có chai.'), [
    (29, 68, 15, 'Here the young woman is riding a bike, but here she is riding a motorbike.', 'Ở đây cô gái đang đi xe đạp, còn ở đây cô ấy đang đi xe máy.'),
    (47.5, 53.5, 7, 'This boy is carrying some shopping bags, but this boy is wearing roller skates.', 'Bạn trai này đang xách túi mua hàng, còn bạn trai này đang đi giày trượt patin.'),
    (60.5, 46, 6.5, 'This girl has a plant, but this girl has flowers.', 'Bạn gái này có một chậu cây, còn bạn gái này có hoa.'),
    (85.5, 15, 12, 'There is a café in this picture, but there is a cinema in this picture.', 'Tranh này có một quán cà phê, còn tranh này có một rạp chiếu phim.'),
    (87, 62, 12, 'Here the car is red, but here the car is blue.', 'Ở đây chiếc ô tô màu đỏ, còn ở đây chiếc ô tô màu xanh dương.')])

st = [pic(U, f's2_{i + 1}', 110, b, tr, rotate=-90) for i, (b, tr) in enumerate([(2, (1, 20.5, 1, 1)), (3, (1, 1, 1, 1)), (1, (1, 1, 1, 1)), (0, (1, 1, 1, 1))])]
sp2 = section('open_answer', 'Part 2. Picture story: A boring film', 'Tranh 1 đã được kể mẫu. Nhìn tranh 2, 3, 4 và kể tiếp câu chuyện. Con có thể **nói to** hoặc **viết**, rồi bấm **Câu mẫu** để nghe.', [
    dict(id='p1', isExample=True, imageUrl=st[0], question='Picture 1', sampleAnswer="Jack is at the cinema with his mum and dad. It's 8 o'clock. They are waiting for the film to start. His mum is reading something.", explanation='Jack đang ở rạp chiếu phim với bố mẹ. Bây giờ là 8 giờ. Họ đang chờ phim bắt đầu. Mẹ bạn ấy đang đọc gì đó.'),
    dict(id='p2', imageUrl=st[1], question='What are they doing now? Is Jack OK? Is he enjoying the film?', translation='Bây giờ họ đang làm gì? Jack có ổn không? Bạn ấy có thích bộ phim không?', hint='watch the film, tired, boring', sampleAnswer='Jack and his parents are watching the film. Jack is tired. The film is boring.', explanation='Jack và bố mẹ đang xem phim. Jack thấy mệt. Bộ phim chán quá.'),
    dict(id='p3', imageUrl=st[2], question="What are Jack's parents doing? Who is enjoying the film? What is Jack doing?", translation='Bố mẹ Jack đang làm gì? Ai đang thích bộ phim? Jack đang làm gì?', hint='smile, enjoy the film, asleep', sampleAnswer='Mum and Dad are smiling. They are enjoying the film. Jack is asleep.', explanation='Mẹ và bố đang mỉm cười. Họ thích bộ phim. Jack thì ngủ mất rồi.'),
    dict(id='p4', imageUrl=st[3], question="What time is it? Is the film on? What is Jack's dad doing? Who is surprised? Why is he surprised?", translation='Mấy giờ rồi? Phim còn chiếu không? Bố của Jack đang làm gì? Ai ngạc nhiên? Vì sao bạn ấy ngạc nhiên?', hint="10 o'clock, the film ends, wake up, surprised", sampleAnswer="It's 10 o'clock. The film ends. Jack's dad wakes him up. Jack is very surprised that he slept in the cinema.", explanation='Bây giờ là 10 giờ. Bộ phim kết thúc. Bố đánh thức Jack dậy. Jack rất ngạc nhiên vì mình đã ngủ trong rạp.')])

sp3 = odd_task(U, 111, [
    ('D', 'The cheese is different. The sweater, the swimsuit and the coat are all clothes. You wear them. You eat cheese.', 'Phô mai khác loại. Áo len, đồ bơi và áo khoác đều là quần áo, em mặc chúng. Phô mai thì để ăn.'),
    ('D', "The tractor is different. You find a shower, a towel and a toothbrush in the bathroom. They help you get clean. You find a tractor on a farm.", 'Máy kéo khác loại. Vòi sen, khăn tắm và bàn chải đánh răng ở trong phòng tắm, giúp em sạch sẽ. Máy kéo thì ở trang trại.'),
    ('D', "The farm is different. Teeth, stomach and shoulder are all parts of the body. A farm is a place.", 'Trang trại khác loại. Răng, bụng và vai đều là bộ phận cơ thể. Trang trại là một nơi chốn.')],
    ('B', "The coat is different. Noodles, pancakes, and soup are all food. You eat them. You don't eat a coat. You wear it.", 'Áo khoác khác loại. Mì sợi, bánh kếp và súp đều là đồ ăn, em ăn chúng. Em không ăn áo khoác, em mặc nó.'))

sp4 = section('open_answer', "Part 4. Let's talk about sports.", 'Nghe câu hỏi (bấm loa) rồi trả lời về các môn thể thao của con.', [
    dict(id='t1', question='Do you do any sports?', speak='Do you do any sports?', translation='Con có chơi môn thể thao nào không?', hint='Yes, I play … / I sail / I ice skate …', sampleAnswer='Yes, I do. I play basketball.', explanation='Có ạ. Con chơi bóng rổ.'),
    dict(id='t2', question='Which sport do you like watching on TV?', speak='Which sport do you like watching on TV?', translation='Con thích xem môn thể thao nào trên ti vi?', hint='swimming / football / baseball', sampleAnswer='I like watching football on TV.', explanation='Con thích xem bóng đá trên ti vi.'),
    dict(id='t3', question='How often do you do sports at school?', speak='How often do you do sports at school?', translation='Ở trường con tập thể thao thường xuyên thế nào?', hint='on Mondays and … / every Monday', sampleAnswer='I do sports at school on Mondays and Wednesdays.', explanation='Con tập thể thao ở trường vào thứ Hai và thứ Tư.'),
    dict(id='t4', question='Tell me about a sport you want to try.', speak='Tell me about a sport you want to try.', translation='Hãy kể về một môn thể thao con muốn thử.', hint="I want to try … I think it's …", sampleAnswer="I want to try ice skating. I think it's exciting. I like doing sports when it's cold.", explanation='Con muốn thử trượt băng. Con nghĩ môn đó rất thú vị. Con thích chơi thể thao khi trời lạnh.')])

O = {i: f'{URL}/u{U}/s3_{i}.webp' for i in range(16)}
voc_s = [
    W('noodles', 'mì sợi', '/ˈnuːdlz/', 'n.', O[12], 'Noodles are food.', 'Mì sợi là đồ ăn.', 'A2'),
    W('pancake', 'bánh kếp', '/ˈpænkeɪk/', 'n.', O[4], 'You eat pancakes.', 'Em ăn bánh kếp.', 'A2'),
    W('soup', 'súp, canh', '/suːp/', 'n.', O[0], 'Soup is food.', 'Súp là đồ ăn.', 'A2'),
    W('coat', 'áo khoác dài', '/kəʊt/', 'n.', O[8], "You don't eat a coat. You wear it.", 'Em không ăn áo khoác, em mặc nó.'),
    W('sweater', 'áo len', '/ˈswetə/', 'n.', O[13], 'You wear a sweater.', 'Em mặc áo len.'),
    W('swimsuit', 'đồ bơi', '/ˈswɪmsuːt/', 'n.', O[9], 'You wear a swimsuit.', 'Em mặc đồ bơi.', 'A2'),
    W('cheese', 'phô mai', '/tʃiːz/', 'n.', O[1], 'You eat cheese.', 'Em ăn phô mai.', 'A2'),
    W('shower', 'vòi sen, buồng tắm', '/ˈʃaʊə/', 'n.', O[14], 'You find a shower in the bathroom.', 'Vòi sen ở trong phòng tắm.', 'A2'),
    W('towel', 'khăn tắm', '/ˈtaʊəl/', 'n.', O[10], 'You find a towel in the bathroom.', 'Khăn tắm ở trong phòng tắm.', 'A2'),
    W('toothbrush', 'bàn chải đánh răng', '/ˈtuːθbrʌʃ/', 'n.', O[6], 'A toothbrush helps you get clean.', 'Bàn chải đánh răng giúp em sạch sẽ.', 'A2'),
    W('tractor', 'máy kéo', '/ˈtræktə/', 'n.', O[2], 'You find a tractor on a farm.', 'Máy kéo ở trang trại.', 'A2'),
    W('teeth', 'răng (số nhiều của tooth)', '/tiːθ/', 'n.', O[15], 'Teeth are parts of the body.', 'Răng là bộ phận cơ thể.', 'A2'),
    W('stomach', 'bụng, dạ dày', '/ˈstʌmək/', 'n.', O[11], 'The stomach is a part of the body.', 'Bụng là một bộ phận cơ thể.', 'A2'),
    W('shoulder', 'vai', '/ˈʃəʊldə/', 'n.', O[7], 'The shoulder is a part of the body.', 'Vai là một bộ phận cơ thể.', 'A2'),
    W('farm', 'trang trại', '/fɑːm/', 'n.', O[3], 'A farm is a place.', 'Trang trại là một nơi chốn.')]
speaking = lesson('Movers 2 · Unit 3 – Speaking (Nói)', 'Tìm điểm khác nhau, kể chuyện theo tranh, chọn tranh khác loại, nói về thể thao', st[3],
                  [('Words in the pictures – Từ vựng trong tranh', voc_s)], [sp1, sp2, sp3, sp4])

LESSONS = [listening, reading, speaking]
