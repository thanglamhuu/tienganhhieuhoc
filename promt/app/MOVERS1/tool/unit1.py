from mv import *

U = 1

# ================= LISTENING =================
L1 = """
Boy: Look, Mrs Lake. My friend's class is having a Comic Book Day. || Cô Lake ơi, cô xem này. Lớp của bạn cháu đang tổ chức Ngày hội Truyện tranh.
Woman: Oh, that's exciting! Which one is your friend? || Ồ, thú vị quá! Bạn của cháu là bạn nào?
Boy: He's the boy who's wearing a scarf—his name is Charlie. || Là bạn đang quàng khăn ạ, bạn ấy tên là Charlie.
Woman: Oh, you mean the boy putting a picture on the wall? || À, cháu muốn nói bạn đang treo tranh lên tường phải không?
Boy: Yes. That's him. Comic Book Day was his idea. || Vâng, đúng bạn ấy ạ. Ngày hội Truyện tranh là ý tưởng của bạn ấy.
# One
Woman: That girl is carrying a lot of comic books. || Bạn gái kia đang ôm rất nhiều truyện tranh.
Boy: Her name's Lily. || Bạn ấy tên là Lily ạ.
Woman: Oh dear! One of her comics is falling down. || Ôi! Một quyển truyện của bạn ấy đang rơi xuống kìa.
Boy: That's because she's moving very quickly. || Vì bạn ấy đi nhanh quá ạ.
Woman: I think you're right. || Cô nghĩ cháu nói đúng.
# Two
Woman: Is that girl your friend's sister? || Bạn gái kia là em gái của bạn cháu à?
Boy: Which girl? || Bạn nào ạ?
Woman: She's making a comic, I think. || Cô nghĩ bạn ấy đang làm truyện tranh.
Boy: You mean the girl with the pink pencil? || Cô nói bạn cầm bút chì màu hồng ạ?
Woman: Yes, that's right. || Ừ, đúng rồi.
Boy: She's called Daisy. And yes, she is Charlie's sister. || Bạn ấy tên là Daisy. Và đúng ạ, bạn ấy là em gái của Charlie.
# Three
Woman: I know that teacher—the one in the purple skirt. || Cô biết cô giáo kia, cô mặc chân váy màu tím ấy.
Boy: With the big comic book? || Cô cầm quyển truyện tranh to ạ?
Woman: Yes. Her name's Vicky. || Ừ. Cô ấy tên là Vicky.
Boy: She likes reading stories to us. || Cô ấy thích đọc truyện cho chúng cháu nghe.
Woman: That's nice. Children love stories. || Hay quá. Trẻ em rất thích nghe truyện.
# Four
Woman: The two boys who are moving the table are very strong. || Hai bạn trai đang khiêng bàn khỏe thật.
Boy: Oh, that one is my brother's best friend. || Ồ, bạn kia là bạn thân nhất của anh cháu.
Woman: Which one? || Bạn nào cơ?
Boy: The one with the black hair. || Bạn tóc đen ạ.
Woman: What's his name? || Bạn ấy tên là gì?
Boy: Matt. || Matt ạ.
# Five
Woman: What's that boy doing? || Bạn trai kia đang làm gì thế?
Boy: Which one? || Bạn nào ạ?
Woman: The one standing on the chair. || Bạn đang đứng trên ghế ấy.
Boy: That's Jim. He's putting some balloons on the wall for the day. || Đó là Jim. Bạn ấy đang treo bóng bay lên tường cho ngày hội.
Woman: Is he safe on that chair? || Bạn ấy đứng trên ghế có an toàn không?
Boy: He is, don't worry, Mrs Lake. || An toàn ạ, cô đừng lo, cô Lake.
"""
part1 = label_task(U, 3, 0, (0, 4.6, 0, 0), ['Jim', 'Lily', 'Charlie', 'Vicky', 'Daisy', 'Matt', 'Peter'], [
    (28, 38.9, 'Charlie', "The boy who's wearing a scarf.\nBạn trai quàng khăn, đang treo tranh.", 'VD'),
    (36, 67.1, 'Lily', "carrying a lot of comic books = ôm rất nhiều truyện tranh."),
    (16, 96.7, 'Daisy', "the girl with the pink pencil, making a comic = bạn gái cầm bút chì hồng, đang làm truyện tranh."),
    (93, 60.9, 'Vicky', "the teacher in the purple skirt = cô giáo mặc chân váy tím."),
    (62, 97.1, 'Matt', "moving the table, black hair = khiêng bàn và có tóc đen. Bạn kia tóc đỏ nên không phải Matt."),
    (78.5, 38, 'Jim', "standing on the chair = đứng trên ghế, đang treo bóng bay."),
    (17, 36.6, '', ''), (40, 97.1, '', ''), (92, 97.1, '', '')], L1)

L2 = """
Man: OK, everyone. The bus is here to take us to the sports centre. || Nào các em. Xe buýt đến đón chúng ta tới trung tâm thể thao rồi.
Boy: Coming, Mr Glass. The new sports centre is the best! I can't wait! || Em đến đây, thầy Glass. Trung tâm thể thao mới là tuyệt nhất! Em háo hức quá!
Man: Don't worry, Paul. The bus is very quick. || Đừng lo, Paul. Xe buýt chạy nhanh lắm.
Boy: Cool! || Tuyệt!
# One
Boy: I think the new sports centre is called something 'Hall'. Is that right, Mr Glass? || Em nghĩ trung tâm thể thao mới tên là gì đó "Hall". Đúng không ạ, thầy Glass?
Man: Yes, it's Island Hall. || Đúng, là Island Hall.
Boy: Pardon? What 'Hall'? || Thầy nói lại được không ạ? "Hall" gì ạ?
Man: Island. That's I-S-L-A-N-D. || Island. Đánh vần là I-S-L-A-N-D.
Boy: That's a good name. || Tên hay quá ạ.
# Two
Boy: How many sports do they do at the new sports centre? || Ở trung tâm thể thao mới có bao nhiêu môn thể thao ạ?
Man: A lot. I read about it, and it says they've got 27 different sports. || Nhiều lắm. Thầy đọc thấy ở đó có 27 môn thể thao khác nhau.
Boy: Twenty-seven different sports? Wow! || Hai mươi bảy môn khác nhau ạ? Ôi chao!
Man: Yes. We can try some of them today. || Ừ. Hôm nay chúng ta có thể thử vài môn.
# Three
Boy: Can we try baseball, Mr Glass? || Chúng em thử chơi bóng chày được không, thầy Glass?
Man: No, not today. || Không, hôm nay thì không.
Boy: What can we do? || Thế chúng em được chơi gì ạ?
Man: We can try ice skating first. || Đầu tiên chúng ta có thể thử trượt băng.
Boy: They have ice skates! Brilliant! || Họ có giày trượt băng! Tuyệt vời!
# Four
Boy: Can we eat lunch there, Mr Glass? || Chúng em ăn trưa ở đó được không, thầy Glass?
Man: Yes. At the sports centre café. || Được. Ở quán cà phê của trung tâm.
Boy: Great. What's for lunch, today? || Hay quá. Trưa nay ăn gì ạ?
Man: Pasta. It's really good. || Mì Ý. Ngon lắm.
Boy: I love pasta! || Em rất thích mì Ý!
Man: So do I. || Thầy cũng vậy.
# Five
Boy: Can we do another sport after lunch? || Sau bữa trưa chúng em chơi môn khác được không ạ?
Man: Yes, we can. || Được chứ.
Boy: Can we choose which one? || Chúng em được chọn môn nào ạ?
Man: Well, how about badminton? Would you like that? || Ừm, cầu lông thì sao? Các em có thích không?
Boy: Yes, please! Everyone in our class loves badminton. What a great school trip! || Có ạ! Cả lớp em ai cũng thích cầu lông. Chuyến đi thật tuyệt!
"""
part2 = gaps('Part 2. Listen and write.', '**Going to the Sports Centre**\n\nNghe rồi viết một từ hoặc một số vào mỗi chỗ trống.\n\n*Ví dụ: Going to the sports centre by: **bus***', [
    ('Name of sports centre: [gap] Hall', [(['Island'], 'Thầy đánh vần I-S-L-A-N-D. Island: hòn đảo.')], 'Nghe thầy đánh vần từng chữ cái.', 'Tên trung tâm thể thao'),
    ('Number of different sports: [gap]', [(['27', 'twenty-seven', 'twenty seven'], "they've got 27 different sports: có 27 môn thể thao.")], 'Câu trả lời là một con số.', 'Số môn thể thao'),
    ('Sport to try first: [gap]', [(['ice skating', 'ice-skating'], 'We can try ice skating first. Baseball bị thầy từ chối (not today).')], 'Chú ý từ "first". Có một môn thầy nói là hôm nay không chơi.', 'Môn chơi thử đầu tiên'),
    ("Today's lunch: [gap]", [(['pasta'], 'Pasta: mì Ý.')], 'Một món ăn của nước Ý.', 'Bữa trưa hôm nay'),
    ('Sport to do after lunch: [gap]', [(['badminton'], 'How about badminton? Badminton: cầu lông.')], 'Môn này dùng vợt và quả cầu.', 'Môn chơi sau bữa trưa')],
    imageUrl=pic(U, 'l2', 4, 0, (3.5, 2, 3.5, 70)), audioUrl=audio(U, 2), transcript=script(L2))

L3 = """
Woman: Hi, Sue! Did you take all the photos you needed for your homework? || Chào Sue! Con đã chụp đủ ảnh cho bài tập về nhà chưa?
Girl: Oh, yes! Look! I saw this puppy in the car park. He was behind a motorbike. He was very frightened, but I found his family and they took him home. || Rồi ạ! Mẹ xem này! Con thấy chú cún này ở bãi đỗ xe. Nó ở sau một chiếc xe máy. Nó sợ lắm, nhưng con tìm được gia đình nó và họ đưa nó về nhà.
# lion
Woman: That's a huge lion! Did you see it at the zoo? || Con sư tử to quá! Con thấy nó ở sở thú à?
Girl: No, not the zoo. It was in a cage in front of the circus. There were some clowns near it. They had big orange hair and red noses—they were funny! || Không phải sở thú ạ. Nó ở trong chuồng trước rạp xiếc. Gần đó có mấy chú hề. Họ có mái tóc cam to và mũi đỏ, buồn cười lắm!
Woman: Funny?! I think they're scary. || Buồn cười á?! Mẹ thấy họ đáng sợ.
# kangaroo
Woman: Oh wow! Is that a kangaroo?! || Ôi! Kia là chuột túi à?!
Girl: Yes. He's called Jumping Jack. He lives at Mr Pepper's farm. I saw him outside the animal hospital. He didn't want to go in because he doesn't like doctors. || Vâng. Nó tên là Jumping Jack. Nó sống ở trang trại của bác Pepper. Con thấy nó ở bên ngoài bệnh viện thú y. Nó không muốn vào vì nó không thích bác sĩ.
Woman: Oh dear. || Ôi trời.
# fly
Girl: And here's my best picture from today. || Còn đây là bức ảnh đẹp nhất hôm nay của con.
Woman: That's a fly! || Đó là một con ruồi!
Girl: Yes, it is. I went to the library and then to my favourite café. I had a cup of hot chocolate in my hands when this little thing jumped on my table. I put my drink down slowly and took the photo. || Vâng ạ. Con đến thư viện rồi đến quán cà phê yêu thích. Con đang cầm cốc sô-cô-la nóng thì con vật bé xíu này nhảy lên bàn. Con từ từ đặt cốc xuống và chụp ảnh.
Woman: Well done. || Giỏi lắm.
# snail
Girl: See this snail? I put it on a leaf... near the lake in the park. || Mẹ thấy con ốc sên này không? Con đặt nó lên một chiếc lá... gần hồ trong công viên.
Woman: Oh, why? || Ồ, sao vậy?
Girl: I found it at the cinema. When I went to get tickets for the new film on Saturday, it was on the ground in front of me. I carried it outside. || Con tìm thấy nó ở rạp chiếu phim. Hôm thứ Bảy khi con đi mua vé xem phim mới, nó nằm dưới đất ngay trước mặt con. Con mang nó ra ngoài.
Woman: That's nice. || Con tốt bụng quá.
# parrot
Woman: And whose is this parrot? || Còn con vẹt này của ai?
Girl: Oh, it's Matt's. He's my friend from school. I met him at the bus stop. We got on the 87 bus to go home. I told him about my homework and he said I could take a picture of his pet. || À, của Matt ạ. Bạn ấy học cùng trường con. Con gặp bạn ấy ở bến xe buýt. Chúng con lên xe số 87 về nhà. Con kể về bài tập và bạn ấy cho con chụp thú cưng của bạn ấy.
Woman: What a pretty bird! Why is its cage by the swimming pool? || Con chim đẹp quá! Sao lồng của nó lại ở cạnh bể bơi?
Girl: Because it's very hot now, Mum. || Vì bây giờ trời rất nóng, mẹ ạ.
"""
animals = [('puppy', 'F', 'I saw this puppy in the car park: thấy ở bãi đỗ xe.'),
           ('fly', 'H', 'Con ruồi nhảy lên bàn khi Sue ở quán cà phê (café). Thư viện chỉ là nơi bạn ấy đến trước đó.'),
           ('parrot', 'A', "Its cage is by the swimming pool: lồng vẹt ở cạnh bể bơi. Bến xe buýt là nơi Sue gặp Matt."),
           ('lion', 'B', 'It was in front of the circus: ở trước rạp xiếc, không phải sở thú.'),
           ('snail', 'D', 'I found it at the cinema: tìm thấy ở rạp chiếu phim, sau đó mới mang ra công viên.'),
           ('kangaroo', 'G', 'I saw him outside the animal hospital: thấy ở ngoài bệnh viện thú y. Trang trại là nhà của nó.')]
Lp = {n: pic(U, f'l3_{n}', 5, i, (2, 2, 2, 2)) for i, (n, _, _) in enumerate(animals)}
Lo = [pic(U, f'l3_{c}', 6, i, (1, 1, 1, 1)) for i, c in enumerate('ABCDEFGH')]
part3 = section('picture_match', 'Part 3. Listen and write a letter in each box.',
                '**Sue is telling her mum about the animals she saw in town. Where did she see each animal?**\n\nSue kể cho mẹ nghe về những con vật bạn ấy thấy trong thị trấn. Nghe rồi chạm vào từng con vật và chọn tranh nơi Sue đã thấy nó.',
                [dict(id=n, question=n, imageUrl=Lp[n], answer=a, explanation=e, **({'isExample': True} if n == 'puppy' else {})) for n, a, e in animals],
                pictureOptions=[dict(id=c, imageUrl=Lo[i]) for i, c in enumerate('ABCDEFGH')], audioUrl=audio(U, 3), transcript=script(L3))

L4 = """
# Where did Sue go at the weekend?
Man: Did you have fun at the weekend, Sue? || Cuối tuần cháu chơi vui không, Sue?
Girl: Oh, yes, Grandpa. The zoo was closed, so we went to the park. || Vui ạ, ông ơi. Sở thú đóng cửa nên nhà cháu đi công viên.
Man: I thought you went to the beach. || Ông tưởng cháu đi biển.
Girl: No, that was last Thursday. || Không ạ, đó là thứ Năm tuần trước.
# One. What's Clare doing?
Woman: Can you take this book to the library for me, Paul? || Con mang quyển sách này đến thư viện giúp mẹ được không, Paul?
Boy: I've got homework, Mum. Where's Clare? Can she do it? || Con có bài tập về nhà, mẹ ạ. Clare đâu rồi? Chị ấy làm được không?
Woman: She's in the park. || Clare đang ở công viên.
Boy: Oh, is she with her friend? || Ồ, chị ấy đi với bạn ạ?
Woman: No, she's with Aunt Mary. || Không, với cô Mary.
# Two. What's the matter with Kim?
Man: Oh, what's the matter, Kim? Do you have a stomach ache? || Ôi, em sao vậy Kim? Em đau bụng à?
Girl: No, Mr Box. || Không ạ, thầy Box.
Man: Why are you holding your head like that? || Sao em ôm đầu như thế?
Girl: I've got an earache. || Em bị đau tai ạ.
Man: OK, let's phone your mum. She must take you home. || Được rồi, gọi cho mẹ em nhé. Mẹ phải đưa em về nhà.
# Three. When was Jack's party?
Boy: Hi, Uncle Fred. I didn't see you at my birthday party last Saturday. || Chào chú Fred. Thứ Bảy vừa rồi cháu không thấy chú ở tiệc sinh nhật cháu.
Man: Oh, no! I'm sorry, Peter. Your birthday was on the 17th! || Ôi không! Chú xin lỗi, Peter. Sinh nhật cháu là ngày 17!
Boy: Yes, but we had the party on the 18th. || Vâng, nhưng nhà cháu tổ chức tiệc vào ngày 18.
Man: Well, come on! Let's go and buy you a present now. You're fifteen! || Nào, đi thôi! Chú cháu mình đi mua quà cho cháu. Cháu mười lăm tuổi rồi!
# Four. Whose is the bottle of water?
Girl: I'm so thirsty! Can I have some of your water, please? || Tớ khát quá! Cho tớ uống chút nước của cậu được không?
Boy: It's not mine. It's the new kids'. || Không phải của tớ. Của các bạn mới đấy.
Girl: What kids? || Bạn nào?
Boy: Kim and Jim; they're new in our dance class. Here—I have some tea. You can have it. || Kim và Jim, họ mới vào lớp nhảy của mình. Đây, tớ có ít trà. Cậu uống đi.
Girl: Thanks, Charlie. You're the best! || Cảm ơn Charlie. Cậu là nhất!
# Five. How much milk did Tom drink?
Woman: Would you like some juice, Tom? || Con uống nước ép không, Tom?
Boy: No, thanks, Mum. I had a lot of milk today. || Không ạ, cảm ơn mẹ. Hôm nay con uống nhiều sữa rồi.
Woman: Oh, that's good. || Ồ, tốt quá.
Boy: Yes. I had a glass for breakfast and two glasses at lunch. || Vâng. Con uống một cốc lúc ăn sáng và hai cốc lúc ăn trưa.
Woman: Three. Well done! || Ba cốc. Giỏi lắm!
"""
def tick(qs):
    out = []
    for k, (page, first, q, vi, key, why) in enumerate(qs):
        out.append(dict(id=f'k{k}', question=q, translation=vi, answer=key, explanation=why,
                        pictureOptions=[dict(id=c, imageUrl=pic(U, f'l4_{k}{c}', page, first + i, (1, 1, 1, 1))) for i, c in enumerate('ABC')],
                        **({'isExample': True} if k == 0 else {})))
    return out
part4 = section('picture_choice', 'Part 4. Listen and tick the box.', 'Nghe từng đoạn hội thoại rồi chọn tranh đúng.', tick([
    (7, 0, 'Where did Sue go at the weekend?', 'Cuối tuần Sue đi đâu?', 'C', ''),
    (7, 3, "What's Clare doing?", 'Clare đang làm gì?', 'A', "She's in the park with Aunt Mary: ở công viên với cô Mary, không phải với bạn, cũng không ở thư viện."),
    (7, 6, "What's the matter with Kim?", 'Kim bị làm sao?', 'C', "I've got an earache: bạn ấy bị đau tai, không phải đau bụng."),
    (8, 0, "When was Jack's party?", 'Bữa tiệc diễn ra hôm nào?', 'C', 'We had the party on the 18th. Ngày 17 là sinh nhật, ngày 18 mới là bữa tiệc.\n(Đề in tên Jack, trong bài nghe bạn này được gọi là Peter.)'),
    (8, 3, 'Whose is the bottle of water?', 'Chai nước là của ai?', 'B', "It's the new kids'. Kim and Jim: của hai bạn mới, một gái một trai."),
    (8, 6, 'How much milk did Tom drink?', 'Tom uống bao nhiêu sữa?', 'C', 'A glass for breakfast and two glasses at lunch: 1 + 2 = 3 cốc.')]),
    audioUrl=audio(U, 4), transcript=script(L4))

L5 = """
Man: Would you like to colour the picture of this funfair? || Cháu có muốn tô màu bức tranh khu vui chơi này không?
Boy: OK. These children are having fun, I think. || Vâng ạ. Cháu thấy các bạn này đang chơi vui lắm.
Man: Yes, they are. The boy driving the tractor is wearing a helmet. Colour that, please. || Đúng vậy. Bạn trai lái máy kéo đang đội mũ bảo hiểm. Cháu tô nó nhé.
Boy: What colour? || Màu gì ạ?
Man: Make it grey. || Tô màu xám.
# One
Man: I'd like you to colour a balloon now. || Bây giờ cháu tô một quả bóng bay nhé.
Boy: There are two balloons above the girls' heads. One is like a lion—your favourite animal. || Có hai quả bóng trên đầu các bạn gái. Một quả giống con sư tử, con vật chú thích nhất.
Man: Yes, it is. Colour that one brown, please. || Đúng rồi. Cháu tô quả đó màu nâu nhé.
Boy: OK. A bird is flying on top of it. || Vâng. Có một con chim đang bay phía trên nó.
Man: You're right. || Cháu nói đúng.
# Two
Boy: How about colouring a cup now? || Giờ tô một cái cốc được không ạ?
Man: All right. Colour the cup with the kitten on it. || Được. Cháu tô cái cốc có hình mèo con.
Boy: Shall I colour it orange? || Cháu tô màu cam nhé?
Man: Yes. That's a great idea. || Ừ. Ý hay đấy.
Boy: Cool! || Tuyệt!
# Three
Boy: Look at all the sandwiches that man has got! || Chú xem người kia có bao nhiêu là bánh mì kẹp!
Man: Yes, he's got a lot. Now, I'd like you to colour a milkshake. || Ừ, nhiều thật. Bây giờ cháu tô một cốc sữa lắc nhé.
Boy: The one in the girl's hand? || Cốc trong tay bạn gái ạ?
Man: No. Colour the one on the table next to the ice cream machine. Make it pink. || Không. Tô cốc ở trên bàn cạnh máy làm kem. Tô màu hồng.
Boy: OK. || Vâng ạ.
# Four
Man: Would you like to do some writing, too? || Cháu có muốn viết chữ nữa không?
Boy: OK. What can I write? || Vâng. Cháu viết gì ạ?
Man: Write the word 'Café'. || Cháu viết từ "Café".
Boy: I know! On the roof of that little place! || Cháu biết rồi! Trên mái của quán nhỏ kia!
Man: That's right. || Đúng rồi.
# Five
Man: And now, colour the scarf around the girl's neck. || Bây giờ cháu tô chiếc khăn quàng trên cổ bạn gái.
Boy: Can I colour it purple? || Cháu tô màu tím được không ạ?
Man: No. Make it blue, please. || Không. Cháu tô màu xanh dương nhé.
Boy: That's a nice colour, too. || Màu đó cũng đẹp ạ.
Man: What a great picture! Thank you. || Bức tranh đẹp quá! Cảm ơn cháu.
"""
part5 = colour_task(U, 9, 0, [
    dict(isExample=True, answer='grey', x=14, y=46, r=5, explanation=''),
    dict(answer='brown', x=91.5, y=33, r=7, areas=[[(87.2,30),(89,28.3),(92,27.4),(95,28.5),(96.5,31),(97,34),(95.8,36.5),(94,37.6),(95,40.5),(94,41.3),(92.4,40.5),(91.6,37.8),(90.5,38),(89.5,41),(88,41),(88,39.5),(89.5,37.2),(87.5,35.5),(86.8,33)]], explanation='the balloon like a lion: quả bóng hình sư tử.'),
    dict(answer='orange', x=69, y=85, r=9, areas=[[(59,79),(69,78),(79,79),(78.5,83),(77,89),(75.5,91.5),(69,92.3),(63.5,91.5),(61.5,87),(60,82.5)],[(59.3,80.8),(56,80),(52.5,81),(51.5,83),(53.5,86),(57.5,88),(61.5,89.5),(61.3,87.3),(57.5,86),(54.3,83.7),(54.8,82),(57,81.8),(60,83.5)]], explanation='the cup with the kitten on it: cái cốc có hình mèo con.'),
    dict(answer='pink', x=45, y=30, r=4.5, areas=[[(43,27.8),(45,26.8),(47.3,27.8),(46.8,30.5),(45.8,32.8),(44.2,32.8),(43.2,30.5)]], explanation='the milkshake on the table next to the ice cream machine: cốc sữa lắc trên bàn cạnh máy kem.'),
    dict(kind='write', answer='CAFÉ', acceptedAnswers=['cafe', 'café'], x=20.5, y=13.2, explanation="Write the word 'Café' on the roof: viết lên mái quán nhỏ."),
    dict(answer='blue', x=86.5, y=54, r=4.5, areas=[[(82.9,51.3),(85,51.8),(87,51),(87.3,52.4),(86.8,53),(88.3,56),(87,57.5),(85.5,56.5),(84.8,53.3),(83,52.5)]], explanation="the scarf around the girl's neck: khăn quàng trên cổ bạn gái."),
], L5)

W = word
voc_animals = [
    W('puppy', 'chó con', '/ˈpʌpi/', 'n.', Lp['puppy'], 'I saw this puppy in the car park.', 'Con thấy chú cún này ở bãi đỗ xe.', 'A2'),
    W('fly', 'con ruồi', '/flaɪ/', 'n.', Lp['fly'], "That's a fly!", 'Đó là một con ruồi!', 'A2'),
    W('parrot', 'con vẹt', '/ˈpærət/', 'n.', Lp['parrot'], 'Whose is this parrot?', 'Con vẹt này của ai?', 'A2'),
    W('lion', 'sư tử', '/ˈlaɪən/', 'n.', Lp['lion'], "That's a huge lion!", 'Con sư tử to quá!'),
    W('snail', 'ốc sên', '/sneɪl/', 'n.', Lp['snail'], 'I put the snail on a leaf.', 'Con đặt con ốc sên lên một chiếc lá.', 'A2'),
    W('kangaroo', 'chuột túi', '/ˌkæŋɡəˈruː/', 'n.', Lp['kangaroo'], 'Is that a kangaroo?', 'Kia là chuột túi à?', 'A2')]
voc_places = [
    W('swimming pool', 'bể bơi', '/ˈswɪmɪŋ puːl/', 'n.', Lo[0], 'The cage is by the swimming pool.', 'Cái lồng ở cạnh bể bơi.'),
    W('circus', 'rạp xiếc', '/ˈsɜːkəs/', 'n.', Lo[1], 'The lion was in front of the circus.', 'Con sư tử ở trước rạp xiếc.', 'A2'),
    W('farm', 'trang trại', '/fɑːm/', 'n.', Lo[2], "He lives at Mr Pepper's farm.", 'Nó sống ở trang trại của bác Pepper.'),
    W('cinema', 'rạp chiếu phim', '/ˈsɪnəmə/', 'n.', Lo[3], 'I found it at the cinema.', 'Con tìm thấy nó ở rạp chiếu phim.'),
    W('bus stop', 'bến xe buýt', '/ˈbʌs stɒp/', 'n.', Lo[4], 'I met him at the bus stop.', 'Con gặp bạn ấy ở bến xe buýt.'),
    W('car park', 'bãi đỗ xe', '/ˈkɑː pɑːk/', 'n.', Lo[5], 'I saw this puppy in the car park.', 'Con thấy chú cún này ở bãi đỗ xe.', 'A2'),
    W('animal hospital', 'bệnh viện thú y', '/ˈænɪml ˈhɒspɪtl/', 'n.', Lo[6], 'I saw him outside the animal hospital.', 'Con thấy nó ở ngoài bệnh viện thú y.', 'A2'),
    W('café', 'quán cà phê', '/ˈkæfeɪ/', 'n.', Lo[7], 'I went to my favourite café.', 'Con đến quán cà phê yêu thích.')]
listening = lesson('Unit 1 – Listening (Nghe)', 'Ngày hội truyện tranh, trung tâm thể thao, con vật và nơi chốn', pic(U, 'thumb_l', 3, 0, (0, 34, 46, 34)),
                   [('Animals – Con vật', voc_animals), ('Places – Nơi chốn', voc_places)], [part1, part2, part3, part4, part5])

# ================= READING & WRITING =================
names1 = ['neck', 'a dolphin', 'a poster', 'pancakes', 'a kangaroo', 'a supermarket', 'a beard', 'cheese']
R1 = {n: pic(U, 'r1_' + n.split()[-1], 10, i, (2, 2, 2, 17)) for i, n in enumerate(names1)}
rw1 = section('picture_match', 'Part 1. Look and read. Choose the correct words.', 'Đọc từng câu, rồi chạm vào tranh có từ đúng. Bấm loa để nghe từ.', [
    dict(id='vd', isExample=True, question='You can buy food, drinks and some things for the house in this place.', translation='Em có thể mua đồ ăn, đồ uống và vài thứ cho ngôi nhà ở nơi này.', answer='F', explanation=''),
    dict(question='Some people like to put this in their sandwich or on their pasta.', translation='Một số người thích cho thứ này vào bánh mì kẹp hoặc lên mì Ý.', hint='Món này làm từ sữa, thường có màu vàng.', answer='H', explanation='cheese: phô mai.'),
    dict(question='Some people like to eat these for breakfast, with honey or fruit.', translation='Một số người thích ăn món này vào bữa sáng, cùng mật ong hoặc trái cây.', hint='"these" cho biết từ cần tìm ở số nhiều.', answer='D', explanation='pancakes: bánh kếp. "these" đi với danh từ số nhiều.'),
    dict(question='This is the part of the body between the head and the shoulders.', translation='Đây là bộ phận cơ thể nằm giữa đầu và vai.', hint='Em quàng khăn ở đây.', answer='A', explanation='neck: cổ.'),
    dict(question='Sometimes this has got a picture of your favourite pop star or film star, and it goes on a wall.', translation='Đôi khi thứ này có hình ca sĩ hay diễn viên em yêu thích, và được treo trên tường.', hint='Làm bằng giấy, khổ to.', answer='C', explanation='a poster: tờ áp phích.'),
    dict(question='This animal has got very strong back legs, and it loves to hop and jump.', translation='Con vật này có hai chân sau rất khỏe và thích nhảy.', hint='Con vật này sống ở nước Úc và có túi trước bụng.', answer='E', explanation='a kangaroo: chuột túi.')],
    pictureOptions=[dict(id='ABCDEFGH'[i], imageUrl=R1[n], text=n) for i, n in enumerate(names1)])

rw2 = mcq('Part 2. Read the text and choose the best answer.', 'Clare đang nói chuyện với Jane. Chọn câu trả lời đúng nhất của Jane.\n\n*Ví dụ: **Clare:** Hi, Jane! Is this your new tablet? – **Jane:** Yes, it is.*', [
    ('Clare: When did you get it?', ['Last week, on my birthday.', 'Every morning.', 'At the shopping centre.'], 'A', '"When" hỏi thời điểm. "Last week, on my birthday": tuần trước, vào sinh nhật tớ.', 'Câu hỏi bắt đầu bằng "When" và "did" (quá khứ).', 'Cậu có nó khi nào?'),
    ("Clare: It's brilliant! Who gave it to you?", ["My aunt's very happy.", 'I gave it to my dad.', 'My grandmother did.'], 'C', '"Who gave" hỏi ai đã tặng. "My grandmother did" = Bà tớ đã tặng.', 'Tìm câu cho biết ai là người tặng.', 'Tuyệt quá! Ai tặng cậu vậy?'),
    ('Clare: But why do you look sad?', ["Because I can't do it.", 'Because it was dangerous.', "Because I don't know how it works."], 'C', "Jane buồn vì không biết dùng máy: I don't know how it works.", 'Jane đang nói về chiếc máy tính bảng mới.', 'Nhưng sao trông cậu buồn thế?'),
    ('Clare: Would you like me to help you with it?', ['Yes, I can.', 'Yes, please.', 'Yes, so do I.'], 'B', '"Would you like…?" là lời đề nghị. Đồng ý lịch sự thì nói "Yes, please."', 'Đây là lời đề nghị giúp đỡ.', 'Cậu có muốn tớ giúp không?'),
    ("Clare: Look—it's got a camera. How about taking a photo?", ["Don't worry.", "OK, let's take one.", "Yes, that's right."], 'B', '"How about + V-ing?" là lời rủ. Đồng ý: "OK, let\'s take one."', '"How about…?" là lời rủ cùng làm gì đó.', 'Xem này, nó có máy ảnh. Chụp một tấm nhé?'),
    ("Clare: Let's ask my brother to show you how the apps work.", ['Yes! Great idea!', 'See you!', "OK, that's my brother."], 'A', '"Let\'s…" là lời đề nghị. Đáp lại: "Great idea!" = Ý hay đấy!', 'Clare vừa đưa ra một ý kiến.', 'Hãy nhờ anh tớ chỉ cậu cách dùng các ứng dụng.')],
    imageUrl=pic(U, 'r2', 12, 0))

bank = ['food', 'boring', 'buy', 'inside', 'puppy', 'tractor', 'exciting', 'talking', 'game']
R3 = {n: pic(U, 'r3_' + n, 15, i + 1, (2, 2, 2, 2)) for i, n in enumerate(bank)}
rw3 = gaps('Part 3. Read the story. Choose a word from the box.', 'Đọc truyện, chạm vào một từ trong hộp rồi chạm vào chỗ trống. Có vài từ không dùng đến.', [
    ("Last Thursday, Mum said, 'Come on! We need to go shopping for food.' At the door of the supermarket, I stopped to say hello to a nice little [gap] waiting outside for someone.", [(['puppy'], 'Sau "a nice little" cần một danh từ. Đoạn cuối có "the small dog", nên đây là chú cún (puppy).')], '', ''),
    ('When we went [gap], we got cheese, eggs, milk and meat.\n\n', [(['inside'], 'went inside: đi vào trong siêu thị.')], '', ''),
    ("Then, my mother saw Mrs Brown. They started [gap] and laughing about everything.", [(['talking'], 'started + V-ing. talking and laughing: nói chuyện và cười.')], '', ''),
    ("'Go and buy a comic,' my mum said. 'You can read it outside and wait for me.' 'Thanks, Mum,' I said. I was happy because I think shopping is [gap].\n\n", [(['boring'], 'is + tính từ. Bạn ấy vui vì được ra ngoài, nên đi mua sắm là chán (boring), không phải exciting.')], '', ''),
    ("Going to the car to read my comic, I saw a boy playing with the small dog. We started to talk. The boy's name was Tom, and we played an exciting [gap] with his dog, Teddy. Then Tom said, 'Come to my house on Saturday, and we can play again.' Now I have a new friend!", [(['game'], 'play a game: chơi một trò chơi.')], '', '')],
    bank=bank, bank_images=[R3[b] for b in bank], paragraph=True)
rw3b = mcq('Part 3 (câu 6). Now choose the best name for the story.', 'Chọn tên hay nhất cho câu chuyện ở trên.', [
    ('What is the best name for the story?', ['My favourite pet', 'An afternoon at the supermarket', 'An exciting game'], 'B', 'Cả câu chuyện xảy ra khi hai mẹ con đi siêu thị. Trò chơi chỉ là một phần ở cuối, còn chú chó không phải của bạn nhỏ.', 'Tên truyện phải nói được ý của cả câu chuyện.', 'Tên nào hay nhất cho câu chuyện?')])

rw4 = choice_text('Part 4. Read the text. Choose the right words.', '**Horses** – Đọc bài về loài ngựa và chọn từ đúng.\n\n*Ví dụ: Horses are beautiful animals **that** live in the countryside.*', [
    'Horses are beautiful animals that live in the countryside. They only eat plants, like grass and vegetables, and they drink a lot of water ',
    (['never', 'after', 'every'], 'every', 'every day: mỗi ngày.'), " day.\n\nSome people don't know that horses have got ",
    (['big', 'bigger', 'biggest'], 'bigger', 'Có "than" nên dùng so sánh hơn: bigger … than (to hơn).'), ' eyes than most animals, but everyone knows that their legs are very long.\n\nHorses can sleep on the ground or standing ',
    (['up', 'out', 'near'], 'up', 'stand up: đứng lên. Ngựa có thể ngủ đứng.'), '!\n\nHorses are very strong. Before there were cars, buses, lorries or tractors, horses ',
    (['carrying', 'carry', 'carried'], 'carried', 'Chuyện ngày xưa (Before there were cars) nên dùng thì quá khứ: carried.'), ' people and things from place to place. Now, horses are often pets and people ride them ',
    (['after', 'above', 'along'], 'along', 'ride along the road: cưỡi dọc theo con đường.'), ' country roads and in the fields.'],
    imageUrl=pic(U, 'r4', 16, 0, (5.5, 11, 6, 62)))

S5 = [pic(U, f'r5_{i + 1}', 18 + i, 0) for i in range(3)]
rw5 = gaps('Part 5. Read the story. Write some words to complete the sentences.', f'''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

### Surprised by Grandpa

![Trên xe buýt]({S5[0]})

Last Saturday, Ben put on his best shirt and went to the bus station with his mum. They wanted to catch a bus to the village where his grandparents lived.

'Wow! There are so many people on the bus today!' said Ben.

'Yes. There are no seats for us,' his mum said.

'It's OK, Mum. I'm too happy to sit! I love going to see Grandpa and Grandma!' said Ben.

![Nhà ông bà]({S5[1]})

When his grandmother opened the door, Ben ran into her arms.

'Hello!' said Ben. 'Mum's got cakes for everyone. They're not from a shop—she made them!'

'Great! Let's go inside,' said his grandma.

They went into the living room to have tea and cakes. Then Grandfather said, 'What would you like for your birthday, Ben? It's on Thursday.'

'A new bike, please,' said Ben quickly.

![Chiếc xe đạp mới]({S5[2]})

'Come with me,' said Grandfather.

Ben and his grandpa went outside into the garden. There was a new red bike next to the wall!

'Whose is this, Grandpa?' asked Ben. He was really surprised.

'It's yours. Happy Birthday!' said Grandfather.

'Oh, wow! Thanks, Grandpa! That's the best present in the world!' said Ben. Then, he jumped on the bike and rode around the garden. He was the happiest boy in the village.

---

*Ví dụ: Ben wore his **best shirt** last Saturday. Ben and his mum took the **bus** to go and see his grandparents.*''', [
    ("His grandparents' home was in a [gap].", [(['village'], 'a bus to the village where his grandparents lived: ngôi làng nơi ông bà sống.')], 'Đọc lại đoạn 1: xe buýt đi đến đâu?', 'Nhà ông bà ở trong một …'),
    ("Ben and his mum didn't sit, because there were a [gap] on the bus.", [(['lot of people'], 'so many people = a lot of people: rất nhiều người.')], '"so many people" còn nói cách khác là "a … … …".', 'Ben và mẹ không ngồi vì trên xe có …'),
    ("The first person Ben saw at his grandparents' house was his [gap].", [(['grandma', 'grandmother'], 'his grandmother opened the door: bà ra mở cửa.')], 'Ai mở cửa cho Ben?', 'Người đầu tiên Ben gặp ở nhà ông bà là … của bạn ấy.'),
    ("Ben's mother didn't buy [gap] she brought with her.", [(['the cakes'], "They're not from a shop—she made them: mẹ tự làm bánh.")], 'Mẹ mang món gì đến?', 'Mẹ Ben không mua … mà mẹ mang theo.'),
    ("Ben's grandfather asked him what present he wanted because [gap] was on Thursday.", [(['his birthday', "Ben's birthday"], "What would you like for your birthday? It's on Thursday.")], 'Thứ Năm là ngày gì của Ben?', 'Ông hỏi Ben thích quà gì vì … là vào thứ Năm.'),
    ('When his grandfather took him outside, Ben saw a [gap] near the wall.', [(['new red bike', 'red bike', 'new bike', 'bike'], 'There was a new red bike next to the wall.')], 'Có 3 từ: hai tính từ và một danh từ.', 'Khi ông dẫn ra ngoài, Ben thấy một … gần bức tường.'),
    ('Ben told [gap] that his present was the best and then hopped on it.', [(['his grandfather', 'his grandpa'], "'Thanks, Grandpa! That's the best present…': Ben nói với ông.")], 'Ben nói câu đó với ai?', 'Ben nói với … rằng món quà là tuyệt nhất rồi nhảy lên xe.')])

R6 = pic(U, 'r6', 21, 0)
rw6 = gaps('Part 6. Look and read and write (câu 1–4).', 'Nhìn tranh, hoàn thành câu và trả lời câu hỏi.\n\n*Ví dụ: The people in this picture are in a **library**. – What\'s the girl between the bookcases wearing? **a red dress***', [
    ('Under the table there is [gap].', [(['a scarf', 'an orange scarf'], 'a scarf: một chiếc khăn quàng.')], 'Nhìn xuống sàn nhà: vật màu cam.', 'Dưới gầm bàn có …'),
    ('The man standing up and the boy sitting down are [gap].', [(['reading books', 'reading', 'reading a book'], 'are + V-ing: reading books (đang đọc sách).')], 'Cả hai người đang cầm gì? Dùng động từ đuôi -ing.', 'Người đàn ông đang đứng và bạn trai đang ngồi đang …'),
    ("What's the girl in the purple T-shirt doing? [gap]", [(["she's writing a letter", 'she is writing a letter', "she's writing a letter.", 'she is writing a letter.', 'writing a letter', "she's thinking", 'she is thinking', "she's thinking.", 'she is thinking.', 'thinking'], "She's writing a letter / She's thinking.")], 'Bắt đầu bằng "She\'s …ing". Trên bàn có giấy và phong bì.', 'Bạn gái mặc áo tím đang làm gì?'),
    ("Where's the CD? [gap]", [(['next to the bottle of water', 'next to a bottle of water', 'next to the bottle', "it's next to the bottle of water", "it's next to a bottle of water", "it's on the table, next to the bottle of water", "it's on the table next to the bottle of water", "it's on the table next to a bottle of water", "it's on the table", "it's on the table.", 'on the table', "it's next to the bottle of water.", "it's next to the bottle"], "It's on the table, next to the bottle of water.")], 'Dùng "on" hoặc "next to".', 'Chiếc đĩa CD ở đâu?')],
    imageUrl=R6)
rw6b = section('open_answer', 'Part 6 (câu 5–6). Now write two sentences about the picture.', 'Nhìn tranh ở trên và viết hai câu tiếng Anh. Viết xong thì bấm **Câu mẫu** để so sánh.', [
    dict(id='w5', question='Sentence 1', hint='There is … / There are … on the table.', sampleAnswer='There are three comics on the table.', explanation='Có ba quyển truyện tranh trên bàn.'),
    dict(id='w6', question='Sentence 2', hint='The girl in the red dress is …ing …', sampleAnswer='The girl in the red dress is looking for a book.', explanation='Bạn gái mặc váy đỏ đang tìm một quyển sách.')])

voc_r1 = [
    W('neck', 'cổ', '/nek/', 'n.', R1['neck'], 'The neck is between the head and the shoulders.', 'Cổ nằm giữa đầu và vai.', 'A2'),
    W('dolphin', 'cá heo', '/ˈdɒlfɪn/', 'n.', R1['a dolphin'], level='A2'),
    W('poster', 'áp phích', '/ˈpəʊstə/', 'n.', R1['a poster'], 'A poster goes on a wall.', 'Áp phích được treo trên tường.'),
    W('pancake', 'bánh kếp', '/ˈpænkeɪk/', 'n.', R1['pancakes'], 'Some people eat pancakes for breakfast.', 'Một số người ăn bánh kếp vào bữa sáng.', 'A2'),
    W('kangaroo', 'chuột túi', '/ˌkæŋɡəˈruː/', 'n.', R1['a kangaroo'], 'A kangaroo loves to hop and jump.', 'Chuột túi thích nhảy.', 'A2'),
    W('supermarket', 'siêu thị', '/ˈsuːpəmɑːkɪt/', 'n.', R1['a supermarket'], 'You can buy food in a supermarket.', 'Em có thể mua đồ ăn trong siêu thị.'),
    W('beard', 'bộ râu', '/bɪəd/', 'n.', R1['a beard'], level='A2'),
    W('cheese', 'phô mai', '/tʃiːz/', 'n.', R1['cheese'], 'Some people put cheese on their pasta.', 'Một số người cho phô mai lên mì Ý.')]
voc_r3 = [
    W('food', 'thức ăn', '/fuːd/', 'n.', R3['food'], 'We need to go shopping for food.', 'Chúng ta cần đi mua đồ ăn.'),
    W('boring', 'chán, nhàm chán', '/ˈbɔːrɪŋ/', 'adj.', R3['boring'], 'I think shopping is boring.', 'Tớ thấy đi mua sắm thật chán.'),
    W('buy', 'mua', '/baɪ/', 'v.', R3['buy'], 'Go and buy a comic.', 'Con đi mua một quyển truyện tranh đi.'),
    W('inside', 'bên trong', '/ˌɪnˈsaɪd/', 'adv.', R3['inside'], 'We went inside.', 'Chúng tớ đi vào trong.', 'A2'),
    W('puppy', 'chó con', '/ˈpʌpi/', 'n.', R3['puppy'], 'I said hello to a nice little puppy.', 'Tớ chào một chú cún xinh xắn.', 'A2'),
    W('tractor', 'máy kéo', '/ˈtræktə/', 'n.', R3['tractor'], level='A2'),
    W('exciting', 'thú vị, hào hứng', '/ɪkˈsaɪtɪŋ/', 'adj.', R3['exciting'], 'We played an exciting game.', 'Chúng tớ chơi một trò rất thú vị.'),
    W('talk', 'nói chuyện', '/tɔːk/', 'v.', R3['talking'], 'They started talking.', 'Họ bắt đầu nói chuyện.'),
    W('game', 'trò chơi', '/ɡeɪm/', 'n.', R3['game'], 'We played a game with his dog.', 'Chúng tớ chơi trò chơi với chú chó của bạn ấy.')]
reading = lesson('Unit 1 – Reading & Writing (Đọc và Viết)', 'Máy tính bảng mới, một buổi chiều ở siêu thị, loài ngựa, món quà của ông', S5[2],
                 [('Words in Part 1 – Từ vựng phần 1', voc_r1), ('Words in Part 3 – Từ vựng phần 3', voc_r3)], [rw1, rw2, rw3, rw3b, rw4, rw5, rw6, rw6b])

# ================= SPEAKING =================
sp1 = find_task(U, 103, (92, 78, 9, 'This girl is wearing a coat, but this girl is wearing a sweater.', 'Bạn gái này mặc áo khoác, còn bạn gái này mặc áo len.'), [
    (81, 44, 10, 'Here there are CDs on the shelf, but here there are comics on the shelf.', 'Ở đây trên giá có đĩa CD, còn ở đây trên giá có truyện tranh.'),
    (54, 35.5, 8, 'There are two parrots in this picture, but there are three parrots in this picture.', 'Tranh này có hai con vẹt, còn tranh này có ba con vẹt.'),
    (9, 80, 12, 'This boy is working on the computer, but this boy is reading a book.', 'Bạn trai này đang dùng máy tính, còn bạn trai này đang đọc sách.'),
    (55, 51, 8, 'Here the man has a map, and here he has tickets.', 'Ở đây người đàn ông cầm bản đồ, còn ở đây chú ấy cầm vé.')])

st = [pic(U, f's2_{i + 1}', 104, b, tr, rotate=-90) for i, (b, tr) in enumerate([(2, (0, 29, 0, 0)), (3, (1, 1, 1, 1)), (1, (1, 1, 1, 1)), (0, (1, 1, 1, 1))])]
sp2 = section('open_answer', 'Part 2. Picture story: Getting the ball back', 'Tranh 1 đã được kể mẫu. Nhìn tranh 2, 3, 4 và kể tiếp câu chuyện. Con có thể **nói to** hoặc **viết**, rồi bấm **Câu mẫu** để nghe.', [
    dict(id='p1', isExample=True, imageUrl=st[0], question='Picture 1', sampleAnswer='Lily and Paul are having a picnic with their parents. They are drinking lemonade. They are beside a lake.', explanation='Lily và Paul đang đi dã ngoại cùng bố mẹ. Họ đang uống nước chanh. Họ ở bên một cái hồ.'),
    dict(id='p2', imageUrl=st[1], question='What has Mum got? What is Dad doing? What are Lily and Paul doing?', translation='Mẹ có gì? Bố đang làm gì? Lily và Paul đang làm gì?', hint='book, sleep, play with a ball', sampleAnswer='Mum has got a book. Dad is sleeping under the tree. Lily and Paul are playing with a ball. Their dog is playing, too.', explanation='Mẹ có một quyển sách. Bố đang ngủ dưới gốc cây. Lily và Paul đang chơi bóng. Chú chó cũng đang chơi.'),
    dict(id='p3', imageUrl=st[2], question='Where is the ball now? What can they see?', translation='Quả bóng ở đâu rồi? Họ nhìn thấy gì?', hint='in the lake, a man in a boat', sampleAnswer='The ball is in the lake now. There is a man in a boat on the lake.', explanation='Quả bóng giờ ở dưới hồ. Có một người đàn ông trên thuyền ở giữa hồ.'),
    dict(id='p4', imageUrl=st[3], question='What is the man in the boat doing? Are Lily and Paul happy?', translation='Người đàn ông trên thuyền đang làm gì? Lily và Paul có vui không?', hint='throw the ball, happy', sampleAnswer='The man in the boat is throwing the ball to the children. They are happy.', explanation='Người đàn ông trên thuyền đang ném quả bóng cho hai bạn. Hai bạn rất vui.')])

sp3 = odd_task(U, 105, [
    ('C', "The dog is different. The whale, the shark and the dolphin live in the sea. A dog lives in a house.", 'Con chó khác loại. Cá voi, cá mập và cá heo sống ở biển. Chó sống trong nhà.'),
    ('B', "The star is different. Hockey, ice skating and swimming are sports. You see a star in the sky.", 'Ngôi sao khác loại. Khúc côn cầu, trượt băng và bơi là các môn thể thao. Ngôi sao ở trên trời.'),
    ('C', "The helmet is different. A bowl, a plate and a cup are things in a kitchen. You wear a helmet when you ride a bike.", 'Mũ bảo hiểm khác loại. Bát, đĩa và cốc là đồ dùng trong bếp. Em đội mũ bảo hiểm khi đi xe đạp.')],
    ('B', "The scarf is different. Pasta, salad and cheese are all food. You eat them. You don't eat a scarf. You wear it.", 'Khăn quàng khác loại. Mì Ý, sa-lát và phô mai là đồ ăn. Em không ăn khăn quàng, em quàng nó.'))

sp4 = section('open_answer', "Part 4. Let's talk about school.", 'Nghe câu hỏi (bấm loa) rồi trả lời về trường của con.', [
    dict(id='t1', question='How do you go to school?', speak='How do you go to school?', translation='Con đi học bằng gì?', hint='I go on the bus. / I walk to school.', sampleAnswer='I walk to school.', explanation='Con đi bộ đến trường.'),
    dict(id='t2', question="Who's your best friend at school?", speak="Who's your best friend at school?", translation='Bạn thân nhất ở trường của con là ai?', hint='My best friend is …', sampleAnswer='My best friend is Mark.', explanation='Bạn thân nhất của con là Mark.'),
    dict(id='t3', question='Which sports do you play at school?', speak='Which sports do you play at school?', translation='Ở trường con chơi môn thể thao nào?', hint='I play football / tennis …', sampleAnswer='I play tennis and football.', explanation='Con chơi quần vợt và bóng đá.'),
    dict(id='t4', question="What's the best thing about school?", speak="What's the best thing about school?", translation='Điều con thích nhất ở trường là gì?', hint='friends, sports, lessons', sampleAnswer='The best thing about school is my friends.', explanation='Điều con thích nhất ở trường là các bạn.')])

O = {i: f'{URL}/u{U}/s3_{i}.webp' for i in range(16)}
voc_s = [
    W('whale', 'cá voi', '/weɪl/', 'n.', O[13], 'The whale lives in the sea.', 'Cá voi sống ở biển.', 'A2'),
    W('shark', 'cá mập', '/ʃɑːk/', 'n.', O[9], 'The shark lives in the sea.', 'Cá mập sống ở biển.', 'A2'),
    W('dolphin', 'cá heo', '/ˈdɒlfɪn/', 'n.', O[1], 'The dolphin lives in the sea.', 'Cá heo sống ở biển.', 'A2'),
    W('dog', 'con chó', '/dɒɡ/', 'n.', O[5], 'A dog lives in a house.', 'Chó sống trong nhà.'),
    W('hockey', 'khúc côn cầu', '/ˈhɒki/', 'n.', O[14], 'Hockey is a sport.', 'Khúc côn cầu là một môn thể thao.'),
    W('ice skating', 'trượt băng', '/ˈaɪs skeɪtɪŋ/', 'n.', O[6], 'Ice skating is a sport.', 'Trượt băng là một môn thể thao.', 'A2'),
    W('swimming', 'bơi lội', '/ˈswɪmɪŋ/', 'n.', O[2], 'Swimming is a sport.', 'Bơi là một môn thể thao.'),
    W('star', 'ngôi sao', '/stɑː/', 'n.', O[10], 'You see a star in the sky.', 'Em nhìn thấy ngôi sao trên bầu trời.', 'A2'),
    W('bowl', 'cái bát', '/bəʊl/', 'n.', O[15], 'A bowl is a thing in a kitchen.', 'Bát là đồ dùng trong bếp.', 'A2'),
    W('plate', 'cái đĩa', '/pleɪt/', 'n.', O[11], 'You put food on a plate.', 'Em đặt đồ ăn lên đĩa.', 'A2'),
    W('cup', 'cái tách, cốc', '/kʌp/', 'n.', O[3], 'You put drinks in a cup.', 'Em rót đồ uống vào cốc.'),
    W('helmet', 'mũ bảo hiểm', '/ˈhelmɪt/', 'n.', O[7], 'You wear a helmet when you ride a bike.', 'Em đội mũ bảo hiểm khi đi xe đạp.', 'A2'),
    W('pasta', 'mì Ý, nui', '/ˈpæstə/', 'n.', O[12], 'Pasta is food.', 'Mì Ý là đồ ăn.', 'A2'),
    W('salad', 'sa-lát, rau trộn', '/ˈsæləd/', 'n.', O[0], 'Salad is food.', 'Sa-lát là đồ ăn.', 'A2'),
    W('cheese', 'phô mai', '/tʃiːz/', 'n.', O[4], 'Cheese is food.', 'Phô mai là đồ ăn.', 'A2'),
    W('scarf', 'khăn quàng cổ', '/skɑːf/', 'n.', O[8], 'You wear a scarf.', 'Em quàng khăn.', 'A2')]
speaking = lesson('Unit 1 – Speaking (Nói)', 'Tìm điểm khác nhau, kể chuyện theo tranh, chọn tranh khác loại, nói về trường học', st[3],
                  [('Words in the pictures – Từ vựng trong tranh', voc_s)], [sp1, sp2, sp3, sp4])

LESSONS = [listening, reading, speaking]
