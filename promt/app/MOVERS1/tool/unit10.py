from mv import *

U = 10  # Movers 2 · Unit 5

# ================= LISTENING =================
L1 = """
Girl: Look at this photo, Grandpa. It's from our school trip to a farm. || Ông ơi, ông xem bức ảnh này đi. Ảnh chụp chuyến đi nông trại của trường cháu đấy ạ.
Man: That's great. Who's that girl riding the horse? || Tuyệt quá. Bạn gái đang cưỡi ngựa kia là ai thế?
Girl: That's Sally. || Đó là Sally ạ.
Man: She's wearing a nice green helmet. || Bạn ấy đội chiếc mũ bảo hiểm màu xanh lá đẹp quá.
Girl: Yes. I want one like that! It's very nice. || Vâng. Cháu cũng muốn có một chiếc như thế! Nó đẹp lắm ạ.
# One
Man: That girl is giving a carrot to a sheep. || Bạn gái kia đang cho cừu ăn cà rốt.
Girl: That's Jane. She loves feeding the animals. || Đó là Jane ạ. Bạn ấy rất thích cho các con vật ăn.
Man: I think Jane made a new friend there. || Ông nghĩ ở đó Jane đã có thêm một người bạn mới rồi.
Girl: Oh, yes! || Ồ, đúng ạ!
# Two
Man: I think I know that man. With the moustache. || Hình như ông biết người đàn ông kia. Người có ria mép ấy.
Girl: The farmer who is showing a boy how to plant vegetables? || Bác nông dân đang chỉ cho một bạn trai cách trồng rau ạ?
Man: Yes! He's called Fred. || Đúng rồi! Bác ấy tên là Fred.
Girl: You're right. It's his farm. || Ông nói đúng ạ. Đó là nông trại của bác ấy.
Man: Yes, I know. I bought some vegetables from him at the market last week. || Ừ, ông biết. Tuần trước ông mua rau của bác ấy ở chợ.
# Three
Man: Is that your best friend? || Kia có phải bạn thân nhất của cháu không?
Girl: The blonde girl who is holding a carrot? || Bạn gái tóc vàng đang cầm củ cà rốt ạ?
Man: Yes. || Ừ.
Girl: Yes, that's Zoe. || Vâng, đó là Zoe ạ.
Man: Her hands are very dirty. || Tay bạn ấy bẩn quá.
Girl: Well, she did a lot of work that day. || Tại hôm đó bạn ấy làm nhiều việc lắm ạ.
# Four
Man: Is the boy with the blue cap in your class? || Bạn trai đội mũ lưỡi trai xanh dương học cùng lớp cháu à?
Girl: No, he's the farmer's grandson. || Không ạ, bạn ấy là cháu trai của bác nông dân.
Man: Ah, that's why he's learning how to plant vegetables. || À, thảo nào bạn ấy đang học cách trồng rau.
Girl: Yes. He's called Paul. He likes helping his grandad. || Vâng. Bạn ấy tên là Paul. Bạn ấy thích giúp ông của mình.
Man: That's nice. || Ngoan quá.
# Five
Man: And who's that boy near the chickens? || Còn bạn trai ở gần mấy con gà là ai?
Girl: That's Fred. He's getting eggs. || Đó là Fred ạ. Bạn ấy đang lấy trứng.
Man: What did you do with all those eggs? || Các cháu làm gì với ngần ấy trứng?
Girl: We made a cake. || Chúng cháu làm bánh ạ.
Man: What a great trip! || Chuyến đi tuyệt quá!
"""
FRED2 = '\n(Trong bài nghe có hai người cùng tên Fred: bác nông dân và bạn trai lấy trứng, nên tên Fred dùng hai lần.)'
part1 = label_task(U, 83, 0, (0, 1.6, 0, 0.3), ['Sally', 'Paul', 'Lily', 'Zoe', 'Fred', 'Charlie', 'Jane'], [
    (45.5, 37.2, 'Sally', "That girl riding the horse… a nice green helmet.\nBạn gái cưỡi ngựa, đội mũ bảo hiểm xanh lá.", 'VD'),
    (53, 79, 'Jane', "giving a carrot to a sheep = đang cho cừu ăn cà rốt. Zoe cũng cầm cà rốt nhưng không cho cừu ăn."),
    (11, 61.6, 'Fred', "that man with the moustache, the farmer = bác nông dân có ria mép, đang chỉ cách trồng rau." + FRED2),
    (91.8, 68, 'Zoe', "the blonde girl who is holding a carrot = bạn gái tóc vàng đang cầm cà rốt, tay lấm bẩn."),
    (35.6, 61, 'Paul', "the boy with the blue cap = bạn trai đội mũ xanh dương, đang học trồng rau cùng ông."),
    (32, 97, 'Fred', "that boy near the chickens, getting eggs = bạn trai ở gần mấy con gà, đang lấy trứng." + FRED2),
    (10, 27.2, '', ''), (84.5, 40.8, '', ''), (76.5, 97, '', '')], L1)
part1['instruction'] = ('Nghe rồi nối tên với đúng người trong tranh: chạm vào **tên**, sau đó chạm vào dấu **?** ngay dưới người đó. '
                        'Chú ý: trong tranh có **hai người cùng tên Fred**, nên tên **Fred** dùng **hai lần**. Có **hai tên** không dùng đến.')

L2 = """
Man: Hello, and thanks for coming to Vicky's party, Daisy. Come into the garden! || Chào cháu, cảm ơn cháu đã đến dự tiệc của Vicky, Daisy. Cháu vào vườn đi!
Girl: Wow! There's a clown here! || Ôi! Ở đây có chú hề!
Man: Yes. Vicky was so surprised when he came! || Ừ. Vicky ngạc nhiên lắm khi chú ấy đến!
Girl: Fantastic! I love clowns! || Tuyệt vời! Cháu rất thích chú hề!
# One
Girl: Where can I put Vicky's present, Mr Sweet? || Cháu để quà của Vicky ở đâu được ạ, chú Sweet?
Man: Can you put it on the table, please? || Cháu đặt lên bàn giúp chú nhé?
Girl: The one in the kitchen? || Cái bàn trong bếp ạ?
Man: No, the one in the garden. || Không, cái bàn ngoài vườn.
Girl: I see it! There are lots of presents there. || Cháu thấy rồi! Ở đó có nhiều quà quá.
# Two
Girl: The clown is very funny. What's his name? || Chú hề vui tính quá. Chú ấy tên là gì ạ?
Man: He's Mr Rainbow. || Chú ấy là chú Rainbow.
Girl: Sorry, Mr what? || Xin lỗi, chú gì cơ ạ?
Man: Mr Rainbow. R-A-I-N-B-O-W. || Chú Rainbow. Đánh vần là R-A-I-N-B-O-W.
Girl: That's a great name for a clown! || Tên đó hợp với chú hề quá!
# Three
Girl: There are lots of children in the garden! || Trong vườn có nhiều bạn nhỏ quá!
Man: Yes, they're all Vicky's friends from school. || Ừ, đều là bạn học của Vicky đấy.
Girl: I can see eighteen. || Cháu đếm được mười tám bạn.
Man: That's right. There are eighteen children. || Đúng rồi. Có mười tám bạn.
Girl: Wow! Vicky has many friends! || Ôi! Vicky có nhiều bạn thật!
# Four
Man: Would you like some cake, Daisy? || Cháu ăn bánh ngọt nhé, Daisy?
Girl: Can I have a burger first, please? || Cho cháu ăn bánh burger trước được không ạ?
Man: Yes, you can. How about some chips with your burger? || Được chứ. Cháu ăn thêm khoai tây chiên với burger nhé?
Girl: No, thanks. || Dạ không, cháu cảm ơn.
Man: Here you are. || Của cháu đây.
# Five
Girl: Is that a banana birthday cake? || Kia là bánh sinh nhật vị chuối ạ?
Man: No, it's not. It's pineapple. || Không phải. Bánh vị dứa đấy.
Girl: Pineapple cake! It's my favourite! || Bánh dứa! Cháu thích nhất bánh đó!
Man: Well then, let's get some for you. || Vậy thì để chú lấy cho cháu một ít.
Girl: Thanks! This is the best party in the world! || Cháu cảm ơn! Đây là bữa tiệc vui nhất trên đời!
"""
part2 = gaps('Part 2. Listen and write.', '**A fun birthday party**\n\nNghe rồi viết một từ hoặc một số vào mỗi chỗ trống.\n\n*Ví dụ: Vicky was surprised to see: the **clown***', [
    ('Table for presents is in: the [gap]', [(['garden'], 'No, the one in the garden: cái bàn ở ngoài vườn. Bàn trong bếp (kitchen) không đúng.')], 'Bạn nhỏ hỏi về một cái bàn, nhưng chú nói là cái bàn khác.', 'Bàn để quà ở đâu?'),
    ('Name of clown: Mr [gap]', [(['Rainbow'], 'Chú đánh vần R-A-I-N-B-O-W. Rainbow: cầu vồng.')], 'Nghe chú đánh vần từng chữ cái.', 'Tên của chú hề'),
    ('Number of children in the garden: [gap]', [(['18', 'eighteen'], 'There are eighteen children: có 18 bạn nhỏ.')], 'Câu trả lời là một con số.', 'Số bạn nhỏ ở trong vườn'),
    ('Food Daisy wants first: a [gap]', [(['burger'], 'Can I have a burger first, please? Daisy ăn burger trước, chưa ăn bánh ngọt, và không ăn khoai tây chiên.')], 'Chú ý từ "first".', 'Món Daisy muốn ăn trước'),
    ('Kind of birthday cake: [gap]', [(['pineapple', 'a pineapple cake', 'pineapple cake'], "It's pineapple: bánh vị dứa, không phải vị chuối (banana).")], 'Một loại quả. Loại quả đầu tiên em nghe thấy chưa đúng đâu.', 'Loại bánh sinh nhật')],
    imageUrl=pic(U, 'l2', 84, 0, (0.8, 0.7, 1, 71.7)), audioUrl=audio(U, 2), transcript=script(L2))

L3 = """
Girl: Miss Field, I can't find my toy. It's a pink alien. || Cô Field ơi, em không tìm thấy đồ chơi của em. Đó là một người ngoài hành tinh màu hồng.
Woman: Hello, Zoe. Is this it? I found it at the back of the class. It was on your desk. I found lots of toys after class today. Would you like to help me pick them up? || Chào Zoe. Có phải cái này không? Cô thấy nó ở cuối lớp. Nó nằm trên bàn học của em. Hôm nay sau giờ học cô tìm thấy nhiều đồ chơi lắm. Em giúp cô nhặt chúng lên nhé?
# doll
Girl: Yes, Miss! What can I do? || Vâng ạ! Em làm gì được ạ?
Woman: Do you see that doll on the rug? I found it there after Anna went outside. Please tell Anna to be more careful with her things. || Em thấy con búp bê trên tấm thảm kia không? Cô thấy nó ở đó sau khi Anna ra ngoài. Em nhắc Anna giữ đồ cẩn thận hơn nhé.
Girl: Yes, Miss Field. I can do that. || Vâng, thưa cô Field. Em sẽ nhắc bạn ạ.
# robot
Girl: That's a nice little robot, Miss. Where did you find it? || Con rô-bốt nhỏ kia đẹp quá, cô ơi. Cô tìm thấy nó ở đâu ạ?
Woman: Near the computer. Do you know whose it is? || Gần máy tính. Em có biết nó của ai không?
Girl: No, I don't. || Em không biết ạ.
Woman: It's OK. The last child at the computer was Jim. Let's put it next to the board. I can ask him in the morning. || Không sao. Bạn cuối cùng ngồi máy tính là Jim. Mình đặt nó cạnh cái bảng nhé. Sáng mai cô sẽ hỏi bạn ấy.
# balloon
Girl: Did you see a balloon? Mary had one this morning. It's her birthday today. || Cô có thấy quả bóng bay nào không ạ? Sáng nay Mary có một quả. Hôm nay là sinh nhật bạn ấy.
Woman: Oh, yes. I found it in the cupboard — the one where we have all the paper and pencils. She can get it in the morning, too. || À, có. Cô thấy nó trong tủ, cái tủ đựng giấy và bút chì của lớp mình ấy. Sáng mai bạn ấy cũng có thể đến lấy.
Girl: Oh, OK. || Vâng ạ.
# teddy bear
Woman: I found a teddy bear, too. || Cô còn tìm thấy một con gấu bông nữa.
Girl: Really? || Thật ạ?
Woman: Yes, I had to put the books back in the bookcase and I saw it by the window next to it. || Ừ, cô phải cất sách lại vào tủ sách và cô thấy nó ở chỗ cửa sổ bên cạnh.
Girl: Oh, it's Matt's. He often plays with it. || À, gấu của Matt đấy ạ. Bạn ấy hay chơi với nó.
# board game
Woman: And here's a board game. It's very big. || Còn đây là một bộ trò chơi bàn cờ. Nó to lắm.
Girl: Oh, did someone have that in the classroom? || Ồ, có bạn nào mang nó vào lớp ạ?
Woman: No. I found it outside the door in the hall ... where everyone puts on their coats. It was on the ground. || Không. Cô thấy nó ở ngoài cửa, trong hành lang... chỗ mọi người mặc áo khoác. Nó nằm dưới đất.
Girl: Oh, I don't think it's from our class. || Ồ, em nghĩ nó không phải của lớp mình đâu ạ.
"""
toys = [('alien', 'B', 'It was on your desk: nằm trên bàn học của Zoe.'),
        ('doll', 'A', 'that doll on the rug: con búp bê ở trên tấm thảm.'),
        ('teddy bear', 'G', 'I saw it by the window: ở chỗ cửa sổ. Tủ sách (bookcase) chỉ ở bên cạnh cửa sổ thôi.'),
        ('board game', 'H', 'outside the door in the hall: ở ngoài cửa, trong hành lang. Từ "board" ở đây là bàn cờ, không phải cái bảng.'),
        ('robot', 'D', 'Near the computer: gần máy tính. Cái bảng (board) là nơi cô để tạm con rô-bốt sau đó.'),
        ('balloon', 'F', 'I found it in the cupboard: ở trong tủ đựng giấy và bút chì.')]
Lp = {n: pic(U, f"l3_{n.replace(' ', '_')}", 85, i, (2, 2, 2, 2)) for i, (n, _, _) in enumerate(toys)}
Lo = [pic(U, f'l3_{c}', 86, i, (1, 1, 1, 1)) for i, c in enumerate('ABCDEFGH')]
part3 = section('picture_match', 'Part 3. Listen and write a letter in each box.',
                '**Miss Field is telling Zoe about all the toys she found after class and about where she found them. Which toy did she find in each place?**\n\nCô Field kể cho Zoe nghe về những món đồ chơi cô tìm thấy sau giờ học. Nghe rồi chạm vào từng món đồ chơi và chọn tranh nơi cô đã thấy nó.',
                [dict(id=n.replace(' ', '_'), question=n, imageUrl=Lp[n], answer=a, explanation=e, **({'isExample': True} if n == 'alien' else {})) for n, a, e in toys],
                pictureOptions=[dict(id=c, imageUrl=Lo[i]) for i, c in enumerate('ABCDEFGH')], audioUrl=audio(U, 3), transcript=script(L3))

L4 = """
# What did Grandma buy?
Boy: Did you go shopping, Grandma? || Bà đi mua sắm ạ, bà ơi?
Woman: Yes, in the morning. I wanted a new mirror. Look how nice it is. || Ừ, bà đi buổi sáng. Bà muốn mua một cái gương mới. Cháu xem nó đẹp chưa này.
Boy: Wow, it's great! Where did you get it? || Ôi, đẹp quá! Bà mua ở đâu ạ?
Woman: At the shop where I got the mat last year, on Park Street. || Ở cửa hàng mà năm ngoái bà mua tấm thảm, trên phố Park.
Boy: Oh, I know it! I got my radio there! || À, cháu biết chỗ đó! Cháu mua cái đài ở đấy mà!
# One. How many pencils are there in the box?
Boy: Mum, look at that big box of pencils in the shop window! || Mẹ ơi, nhìn hộp bút chì to trong tủ kính cửa hàng kìa!
Woman: Wow, what a lot of colours! How many do you think are in it — eighty? || Ôi, nhiều màu quá! Con nghĩ trong đó có bao nhiêu cái, tám mươi à?
Boy: No. Look, it says on the box that there are one hundred. Can I get it for my birthday, please? || Không ạ. Mẹ xem, trên hộp ghi là có một trăm cái. Mẹ mua cho con vào sinh nhật được không ạ?
Woman: Well, that's not for twelve days. Let's get them next week. || Ừm, còn mười hai ngày nữa mới đến sinh nhật con. Tuần sau mình mua nhé.
Boy: OK! Thanks, Mum! || Vâng! Con cảm ơn mẹ!
# Two. What was Jane's favourite food?
Woman: Would you like a cheese sandwich, Jane? || Cháu ăn bánh mì kẹp phô mai nhé, Jane?
Girl: No thanks, Aunt Julia. I don't like them. || Dạ không, cháu cảm ơn cô Julia. Cháu không thích món đó.
Woman: Really? I love them. What do you like eating for lunch? || Thật à? Cô thì rất thích. Bữa trưa cháu thích ăn gì?
Girl: My favourite food is salad. It was tomato soup, but I don't like that now. || Món cháu thích nhất là sa-lát. Trước đây là súp cà chua, nhưng giờ cháu không thích món đó nữa.
# Three. Where are the men?
Boy: What are those men doing outside, Aunt Clare? || Mấy chú kia đang làm gì ở ngoài thế ạ, cô Clare?
Woman: In the garden? They're building a swimming pool. || Ở trong vườn à? Các chú ấy đang xây bể bơi.
Boy: Wow! No more driving to the sports centre for you then! || Ôi! Vậy là cô không phải lái xe đến trung tâm thể thao nữa rồi!
Woman: Yes! Would you like to be the first person to take a swim in it? || Đúng vậy! Cháu có muốn là người đầu tiên bơi trong đó không?
Boy: I'd love to! Thanks, Aunt Clare! || Cháu thích lắm ạ! Cháu cảm ơn cô Clare!
# Four. When does Charlie play tennis?
Boy: Mum, I have to go now! I'm going to my tennis lesson! || Mẹ ơi, con phải đi đây! Con đi học quần vợt!
Woman: Oh dear! I wanted you to help me in the garden. || Ôi trời! Mẹ định nhờ con làm vườn giúp mẹ.
Boy: Sorry, Mum. I have tennis on Mondays, and on Tuesdays I play badminton. I can help you on Wednesday. || Con xin lỗi mẹ. Thứ Hai con học quần vợt, còn thứ Ba con chơi cầu lông. Thứ Tư con giúp mẹ được ạ.
Woman: OK. Thank you, Charlie! || Được rồi. Cảm ơn con, Charlie!
# Five. What did Jane do at the weekend?
Woman: Hi, Jane. Did you enjoy fishing at the weekend? || Chào Jane. Cuối tuần cháu đi câu cá có vui không?
Girl: No, Dad was ill, so we didn't go. || Không ạ, bố cháu bị ốm nên nhà cháu không đi.
Woman: Oh, I'm sorry. || Ôi, tiếc quá.
Girl: It's OK. Dad is fine now, and I had fun with my cousin. We skated. She rode on her skateboard, and I tried my new roller skates. || Không sao ạ. Giờ bố cháu khỏe rồi, và cháu chơi rất vui với chị họ. Bọn cháu đi trượt. Chị ấy trượt ván, còn cháu thử đôi giày trượt patin mới.
Woman: That's good. || Thế thì tốt quá.
"""
def tick(qs):
    out = []
    for k, (page, boxes, q, vi, key, why) in enumerate(qs):
        out.append(dict(id=f'k{k}', question=q, translation=vi, answer=key, explanation=why,
                        pictureOptions=[dict(id=c, imageUrl=pic(U, f'l4_{k}{c}', page, b, (1, 1, 1, 1))) for c, b in zip('ABC', boxes)],
                        **({'isExample': True} if k == 0 else {})))
    return out
part4 = section('picture_choice', 'Part 4. Listen and tick the box.', 'Nghe từng đoạn hội thoại rồi chọn tranh đúng.', tick([
    (87, (0, 1, 2), 'What did Grandma buy?', 'Bà đã mua gì?', 'C', ''),
    (87, (5, 3, 4), 'How many pencils are there in the box?', 'Trong hộp có bao nhiêu bút chì?', 'A', "It says on the box that there are one hundred: trên hộp ghi 100 cái. 80 là số mẹ đoán, 12 là số ngày còn lại đến sinh nhật."),
    (87, (6, 7, 8), "What was Jane's favourite food?", 'Trước đây món Jane thích nhất là gì?', 'B', 'Câu hỏi dùng "was" (trước đây). "It was tomato soup": trước đây là súp cà chua. Sa-lát là món bạn ấy thích bây giờ (is).'),
    (88, (0, 1, 2), 'Where are the men?', 'Các chú ấy đang ở đâu?', 'B', "In the garden: ở trong vườn, đang xây bể bơi. Trung tâm thể thao là nơi cô Clare hay lái xe đến để bơi."),
    (88, (3, 4, 5), 'When does Charlie play tennis?', 'Charlie chơi quần vợt vào thứ mấy?', 'A', 'I have tennis on Mondays: thứ Hai. Thứ Ba bạn ấy chơi cầu lông, thứ Tư bạn ấy giúp mẹ làm vườn.'),
    (88, (6, 7, 8), 'What did Jane do at the weekend?', 'Cuối tuần Jane đã làm gì?', 'B', "I tried my new roller skates: Jane đi giày trượt patin. Người trượt ván (skateboard) là chị họ của Jane, còn buổi đi câu cá thì không đi nữa.\n(Đáp án in ở cuối sách giáo viên ghi C, nhưng theo lời thoại thì tranh B mới đúng.)")]),
    audioUrl=audio(U, 4), transcript=script(L4))

L5 = """
Woman: Can you colour the picture of these people at work now? || Bây giờ cháu tô màu bức tranh những người đang làm việc này nhé?
Boy: Yes! That man's fixing the machine, I think. || Vâng ạ! Cháu nghĩ chú kia đang sửa máy.
Woman: That's right. He's wearing a cap. Colour that please. || Đúng rồi. Chú ấy đội mũ lưỡi trai. Cháu tô cái mũ nhé.
Boy: What colour? || Màu gì ạ?
Woman: Make it red. || Tô màu đỏ.
# One
Woman: Now, I'd like you to colour the computer keyboard. Can you see it? || Bây giờ cháu tô bàn phím máy tính nhé. Cháu có thấy nó không?
Boy: Yes! It's on the desk near the window. || Có ạ! Nó ở trên cái bàn gần cửa sổ.
Woman: That's right. Colour it with your grey pencil, please. || Đúng rồi. Cháu tô bằng bút chì màu xám nhé.
Boy: OK. || Vâng ạ.
Woman: Well done! That looks very nice! || Giỏi lắm! Trông rất đẹp!
# Two
Boy: Can I colour a tablet now? || Giờ cháu tô một chiếc máy tính bảng được không ạ?
Woman: All right. Colour the tablet that's on the chair. || Được. Cháu tô chiếc máy tính bảng ở trên ghế nhé.
Boy: Can I colour it black? || Cháu tô màu đen được không ạ?
Woman: Yes, that's a good idea. || Được, ý hay đấy.
Boy: Great! || Tuyệt!
# Three
Boy: The plants are nice. || Mấy cái cây đẹp quá ạ.
Woman: Yes they are. There's one behind the machine and one next to the window. || Ừ, đẹp thật. Có một cây ở phía sau cái máy và một cây ở cạnh cửa sổ.
Boy: Can I colour one of them? || Cháu tô một cây được không ạ?
Woman: Yes. Colour the one behind the machine, please. Make it green. || Được. Cháu tô cây ở phía sau cái máy nhé. Tô màu xanh lá.
Boy: OK. || Vâng ạ.
# Four
Boy: Can I write something, now? || Giờ cháu viết chữ được không ạ?
Woman: All right. Can you write the word 'city' on the wall? || Được. Cháu viết từ "city" lên tường nhé?
Boy: Where? Above the clock? || Ở đâu ạ? Phía trên đồng hồ ạ?
Woman: Yes, please. I think this picture is in one. || Ừ, đúng rồi. Cô nghĩ bức tranh này vẽ cảnh ở thành phố.
# Five
Woman: And now colour the phone, please. || Bây giờ cháu tô chiếc điện thoại nhé.
Boy: Which one? The one in the box? || Chiếc nào ạ? Chiếc ở trong hộp ạ?
Woman: Yes, that's right. || Ừ, đúng rồi.
Boy: Can I make it yellow? || Cháu tô màu vàng được không ạ?
Woman: That's a nice colour, but I'd like you to colour it orange. Thanks! || Màu đó đẹp đấy, nhưng cô muốn cháu tô màu cam. Cảm ơn cháu!
"""
plant = [
    [(5,54.8),(4.5,54.5),(3.7,54.7),(3.2,55.6),(3.6,56.7),(4.5,57.5),(5.5,57.8),(6.8,57.9),(8.3,57.4),(10,57.4),(9.3,56),(8,54.8),(6.4,54.1)],
    [(6.5,59),(7,58.2),(8.5,57.9),(10,58.1),(11.5,58.7),(12.5,59.6),(13.4,61.1),(12,60.7),(10.5,60.5),(8.5,60.9),(7,60.7),(6.2,60.1)],
    [(6.5,64),(7.2,63.9),(8.2,63.6),(9,63.9),(9.5,64.5),(10,65.4),(8.8,66),(7.5,65.5),(6.5,64.9),(6.4,64.3)],
    [(5.6,71.8),(6.5,71.1),(8,71),(9.5,71.5),(10.2,72.4),(10.7,73.4),(11.6,73.8),(10,73.6),(8.2,73.8),(7,74.1),(5.7,74),(4.9,73.6),(4.7,72.8),(4.9,72)],
    [(0.7,60.9),(1.6,61.2),(2.2,62),(2,63),(1.2,63.5),(0.7,63.6)],
    [(0.7,64.1),(1.6,64.2),(2.5,64.8),(2.8,65.6),(2.2,66.5),(1.2,67.2),(0.7,67.5)],
    [(0.7,74.5),(1.5,74.7),(2.7,74.5),(2.9,75),(2.4,76),(1.5,76.8),(0.7,77.1)],
    [(0.7,56.6),(1.7,56.9),(2.7,57.6),(3.3,58.6),(3.3,59.7),(4.3,60.6),(2.5,59.7),(0.7,59)],
    [(4.3,57.4),(5,57.7),(5.1,62.6),(5.3,66.1),(5.5,69),(5.7,71.6),(5,72),(4.7,68),(4.4,64)],
    [(4.9,73.8),(5.9,74),(6.2,75),(6.4,79),(5.8,79.5),(5.1,79),(5,75)],
    [(6.7,60.6),(5.9,61.2),(5.1,62.6),(5.2,63),(6.2,61.6),(7.2,60.9)],
    [(5.3,66.1),(6,65.4),(6.8,65),(7.1,65.3),(6.2,65.9),(5.5,67)],
    [(2.2,61.7),(3.6,61.9),(4.3,62.7),(4.3,64),(3.9,63),(3.2,62.3),(2.3,62.1)],
    [(2.6,65.4),(3.6,66.3),(4.5,67),(4.8,67.9),(3.6,66.9),(2.5,65.9)],
    [(2.8,74.5),(3.3,74.1),(4.2,73.8),(5,73.9),(5,74.3),(4,74.2),(3,74.7)]]
part5 = colour_task(U, 89, 0, [
    dict(isExample=True, answer='red', x=34, y=48, r=8, explanation=''),
    dict(answer='grey', x=22.5, y=41.5, r=6, areas=[[(15.8,40.8),(16.3,40.6),(26.5,40.5),(29.2,42),(28.8,42.2),(17.5,42.6),(17,42.3)]], explanation='the computer keyboard on the desk near the window: bàn phím trên bàn gần cửa sổ.'),
    dict(answer='black', x=80.5, y=49.7, r=7, areas=[[(72.9,50.4),(75,49.2),(80,47),(87.5,48.3),(87.9,48.9),(85,50.4),(80.6,52.3),(79.8,52.3),(73.2,50.9)]], explanation="the tablet that's on the chair: máy tính bảng ở trên ghế, không phải chiếc ở trên bàn."),
    dict(answer='green', x=6, y=65, r=11, areas=plant, explanation='the plant behind the machine: cái cây phía sau cái máy, không phải cây ở cạnh cửa sổ.'),
    dict(kind='write', answer='CITY', acceptedAnswers=['city'], x=19, y=15.2, explanation="Write the word 'city' on the wall, above the clock: viết lên tường, phía trên đồng hồ. City: thành phố."),
    dict(answer='orange', x=83.5, y=76.2, r=6, areas=[[(78.6,78.8),(78.7,78.4),(79.5,76.5),(80.1,75.6),(79.5,75.1),(79.4,74.6),(80,74.1),(81.5,73.6),(83,73.3),(84.5,73.25),(86.5,73.6),(88.5,74.1),(89.6,74.6),(90.2,75.2),(88.9,76),(87.2,76.9),(86.8,78),(86.8,79.2)]], explanation='the phone in the box: điện thoại trong hộp. Bạn nhỏ hỏi màu vàng nhưng cô muốn màu cam.'),
], L5)

W = word
voc_toys = [
    W('alien', 'người ngoài hành tinh', '/ˈeɪliən/', 'n.', Lp['alien'], "It's a pink alien.", 'Đó là một người ngoài hành tinh màu hồng.', 'A2'),
    W('doll', 'búp bê', '/dɒl/', 'n.', Lp['doll'], 'Do you see that doll on the rug?', 'Em thấy con búp bê trên tấm thảm kia không?', 'A2'),
    W('teddy bear', 'gấu bông', '/ˈtedi beə/', 'n.', Lp['teddy bear'], 'I found a teddy bear, too.', 'Cô còn tìm thấy một con gấu bông nữa.', 'A2'),
    W('board game', 'trò chơi bàn cờ', '/ˈbɔːd ɡeɪm/', 'n.', Lp['board game'], "Here's a board game.", 'Đây là một bộ trò chơi bàn cờ.', 'A2'),
    W('robot', 'rô-bốt', '/ˈrəʊbɒt/', 'n.', Lp['robot'], "That's a nice little robot.", 'Con rô-bốt nhỏ kia đẹp quá.', 'A2'),
    W('balloon', 'bóng bay', '/bəˈluːn/', 'n.', Lp['balloon'], 'Did you see a balloon?', 'Cô có thấy quả bóng bay nào không ạ?', 'A2')]
voc_places = [
    W('rug', 'tấm thảm', '/rʌɡ/', 'n.', Lo[0], 'The doll is on the rug.', 'Con búp bê ở trên tấm thảm.', 'A2'),
    W('desk', 'bàn học', '/desk/', 'n.', Lo[1], 'It was on your desk.', 'Nó nằm trên bàn học của em.'),
    W('board', 'cái bảng', '/bɔːd/', 'n.', Lo[2], "Let's put it next to the board.", 'Mình đặt nó cạnh cái bảng nhé.'),
    W('computer', 'máy tính', '/kəmˈpjuːtə/', 'n.', Lo[3], 'I found it near the computer.', 'Cô thấy nó gần máy tính.'),
    W('bookcase', 'tủ sách', '/ˈbʊkkeɪs/', 'n.', Lo[4], 'I put the books back in the bookcase.', 'Cô cất sách lại vào tủ sách.', 'A2'),
    W('cupboard', 'tủ đựng đồ', '/ˈkʌbəd/', 'n.', Lo[5], 'I found it in the cupboard.', 'Cô thấy nó trong tủ.', 'A2'),
    W('window', 'cửa sổ', '/ˈwɪndəʊ/', 'n.', Lo[6], 'I saw it by the window.', 'Cô thấy nó ở chỗ cửa sổ.'),
    W('hall', 'hành lang, sảnh', '/hɔːl/', 'n.', Lo[7], 'I found it in the hall.', 'Cô thấy nó ở hành lang.', 'A2')]
listening = lesson('Movers 2 · Unit 5 – Listening (Nghe)', 'Chuyến đi nông trại, tiệc sinh nhật, đồ chơi để quên ở lớp, văn phòng làm việc', pic(U, 'thumb_l', 83, 0, (0, 36.6, 62, 38)),
                   [('Toys – Đồ chơi', voc_toys), ('In the classroom – Trong lớp học', voc_places)], [part1, part2, part3, part4, part5])

# ================= READING & WRITING =================
names1 = ['a library', 'roofs', 'a rainbow', 'a circus', 'a blanket', 'a mistake', 'a website', 'a river']
R1 = {n: pic(U, 'r1_' + n.split()[-1], 90, i, (2, 3.5, 2, 20)) for i, n in enumerate(names1)}
rw1 = section('picture_match', 'Part 1. Look and read. Choose the correct words.', 'Đọc từng câu, rồi chạm vào tranh có từ đúng. Bấm loa để nghe từ.', [
    dict(id='vd', isExample=True, question='The tops of buildings are called this.', translation='Phần trên cùng của các tòa nhà được gọi là gì?', answer='B', explanation=''),
    dict(question='When you write something wrong, you make one of these.', translation='Khi em viết sai một điều gì đó, em mắc phải thứ này.', hint='Cô giáo hay gạch chân thứ này bằng bút đỏ.', answer='F', explanation='a mistake: lỗi sai. make a mistake: mắc lỗi.'),
    dict(question='This is a page on the internet where you can read texts or see pictures and videos.', translation='Đây là một trang trên mạng, nơi em có thể đọc bài hoặc xem tranh ảnh và video.', hint='Em mở nó bằng máy tính hoặc máy tính bảng.', answer='G', explanation='a website: trang web. "on the internet" là ở trên mạng. Thư viện (library) cũng có bài đọc nhưng không ở trên mạng.'),
    dict(question='This is something that you use when you are cold in your bed.', translation='Em dùng thứ này khi nằm trên giường mà thấy lạnh.', hint='Em đắp nó khi đi ngủ.', answer='E', explanation='a blanket: cái chăn.'),
    dict(question='You sometimes see this in the sky after rain.', translation='Đôi khi em nhìn thấy thứ này trên bầu trời sau cơn mưa.', hint='Nó có bảy màu.', answer='C', explanation='a rainbow: cầu vồng.'),
    dict(question='You can see clowns, elephants and horses here.', translation='Em có thể xem chú hề, voi và ngựa ở đây.', hint='Đây là nơi có biểu diễn trong một chiếc lều to.', answer='D', explanation='a circus: rạp xiếc.')],
    pictureOptions=[dict(id='ABCDEFGH'[i], imageUrl=R1[n], text=n) for i, n in enumerate(names1)])

rw2 = mcq('Part 2. Read the text and choose the best answer.', "Zoe đang nói chuyện với Mary. Chọn câu trả lời đúng nhất của Mary.\n\n*Ví dụ: **Zoe:** I didn't see you at school last week, Mary. – **Mary:** No, I was sick.*", [
    ('Zoe: Oh no! What was the matter?', ['I had a temperature.', "I didn't have any.", 'It was cold.'], 'A', '"What was the matter?" hỏi bạn bị làm sao. "I had a temperature": tớ bị sốt.', 'Zoe hỏi Mary bị ốm thế nào.', 'Ôi không! Cậu bị làm sao vậy?'),
    ('Zoe: Are you better now?', ['Yes, much better.', 'Thank you.', 'Yes, I was better.'], 'A', '"Are you… now?" hỏi về hiện tại. "Yes, much better": Ừ, tớ khỏe hơn nhiều rồi. Câu C dùng "was" (quá khứ) nên sai.', 'Câu hỏi có "Are" và "now" (bây giờ).', 'Giờ cậu khỏe hơn chưa?'),
    ('Zoe: Would you like to go skating, then?', ["I couldn't do it.", "Yes, I've got my skates here.", 'Shall I go, then?'], 'B', '"Would you like to…?" là lời rủ. Mary đồng ý: Có chứ, tớ mang giày trượt đây rồi.', 'Đây là lời rủ đi chơi.', 'Vậy cậu có muốn đi trượt băng không?'),
    ('Zoe: Can we go to my house first? I need to get mine.', ["OK, let's go.", "No, I don't like it.", 'We are not there.'], 'A', 'Zoe xin ghé nhà lấy giày trượt. Đồng ý thì nói "OK, let\'s go." = Được, mình đi thôi.', '"mine" ở đây là giày trượt của Zoe.', 'Mình ghé nhà tớ trước được không? Tớ cần lấy giày trượt của tớ.'),
    ('Zoe: My mum can make us some hot chocolate to drink.', ["No, I don't think so.", 'Wow! I love hot chocolate!', 'Mine is better.'], 'B', 'Zoe kể một tin vui, câu đáp hợp nhất là "Wow! I love hot chocolate!" = Ôi! Tớ rất thích sô-cô-la nóng!', 'Em sẽ nói gì khi được mời món mình thích?', 'Mẹ tớ có thể pha sô-cô-la nóng cho bọn mình uống.'),
    ('Zoe: Can my little brother come skating with us, too?', ['Yes, he did.', 'Yes, we can.', 'Yes, he can.'], 'C', 'Câu hỏi "Can my little brother…?" thì trả lời "Yes, he can." (my little brother = he).', '"my little brother" thay bằng từ nào: he, she hay we?', 'Em trai tớ đi trượt cùng bọn mình được không?')],
    imageUrl=pic(U, 'r2', 92, 0, (0.6, 0.8, 0.6, 1.2)))

bank = ['weekend', 'little', 'balcony', 'texted', 'buy', 'mountain', 'woke', 'tired', 'pretty']
XY3 = [(x, y) for y in (393, 580, 777) for x in (187, 440, 695)]
XY3[7] = (432, 777)
R3 = {n: pic(U, 'r3_' + n, 95, (x, y, 206, 115), (2, 3, 2, 3)) for n, (x, y) in zip(bank, XY3)}
rw3 = gaps('Part 3. Read the story. Choose a word from the box.', 'Đọc truyện, chạm vào một từ trong hộp rồi chạm vào chỗ trống. Có vài từ không dùng đến.', [
    ("Last weekend, my dad and I built a tree house in the old tree in our garden. It was very big and it took us all morning to make. We were very happy with it. When my mum saw it, she said 'Wow! It's [gap], but you must paint it, too!' 'That's a great idea!' said Dad.\n\n", [(['pretty'], "It's + tính từ. Mẹ khen nhà cây đẹp (pretty). Không chọn little vì ngôi nhà rất to (very big).")], '', ''),
    ("We went to the shops to [gap] some paint. 'We can paint it green,' I said. In the afternoon, we stood under our green tree house. 'It's so beautiful now,' said Mum.", [(['buy'], 'went to the shops to buy some paint: đến cửa hàng để mua sơn.')], '', ''),
    ("I took Dad's phone and [gap] my friend Peter to come and see it.\n\n", [(['texted'], "Bạn nhỏ lấy điện thoại của bố, nên là nhắn tin (texted) rủ Peter đến xem.")], '', ''),
    ("When Peter came to my house, we climbed up into the tree house. Inside, we saw my dad asleep. He was very [gap] from all the work.", [(['tired'], 'Bố ngủ vì làm nhiều việc: very tired from all the work = rất mệt.')], '', ''),
    ('When he [gap] up, Peter and I took him a cup of tea.', [(['woke'], 'wake up → woke up: thức dậy. Bố đang ngủ rồi thức dậy.')], '', '')],
    bank=bank, bank_images=[R3[b] for b in bank], paragraph=True)
rw3b = mcq('Part 3 (câu 6). Now choose the best name for the story.', 'Chọn tên hay nhất cho câu chuyện ở trên.', [
    ('What is the best name for the story?', ['My new treehouse', 'A cup of tea', "Dad can't sleep"], 'A', "Cả câu chuyện kể về ngôi nhà trên cây mới. Tách trà chỉ có ở cuối truyện, còn bố thì ngủ rất ngon nên \"Dad can't sleep\" là sai.", 'Tên truyện phải nói được ý của cả câu chuyện.', 'Tên nào hay nhất cho câu chuyện?')])

rw4 = choice_text('Part 4. Read the text. Choose the right words.', "**Holidays** – Đọc bài về những kỳ nghỉ và chọn từ đúng.\n\n*Ví dụ: Holidays are the days and weeks in the year **when** people don't have to go to school or work.*", [
    "Holidays are the days and weeks in the year when people don't have to go to school or work.\n\nMany people like going to different countries on holiday, and they travel ",
    (['up', 'by', 'along'], 'by', 'by plane, by train, by boat: bằng máy bay, tàu hỏa, thuyền. by + tên phương tiện.'), ' plane, train or boat.\n\nIn hot weather, ',
    (['most', 'more', 'any'], 'most', 'most people: hầu hết mọi người. "more" cần có so sánh với "than".'), ' people enjoy going to the beach. There, they can swim, eat ice cream or ',
    (['something', 'sometimes', 'someone'], 'sometimes', 'sometimes they can fish: đôi khi họ có thể câu cá. something: một thứ gì đó; someone: một người nào đó.'), ' they can fish.\n\nIn cold weather, some people go to the mountains for ',
    (['their', 'there', 'they'], 'their', 'their holidays: kỳ nghỉ của họ. Trước danh từ cần từ chỉ sự sở hữu.'), ' holidays. They do sports in the snow and ice.\n\nPeople often ',
    (['making', 'made', 'make'], 'make', 'Có "often" (thường) nên dùng thì hiện tại đơn: People make videos.'), ' videos or take photos to show their friends when they come home again.'],
    imageUrl=pic(U, 'r4', 96, 0, (6.2, 11.4, 6.5, 63.5)))

S5 = [pic(U, f'r5_{i + 1}', 98 + i, 0, (0.6, 1, 0.6, 1)) for i in range(3)]
rw5 = gaps('Part 5. Read the story. Write some words to complete the sentences.', f'''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

### A trip to the supermarket

![Lên xe buýt]({S5[0]})

Last Thursday, it was Clare's dad's birthday. After he went to work, Clare and her mum talked about it.

'How about making Dad's favourite food today? He loves pasta with tomato sauce!' Clare said. They looked in the cupboards, but they couldn't find any pasta.

'We have to go shopping,' Clare's mum said.

So, they caught the bus to the town centre and got off at a bus stop in front of the supermarket.

![Trong siêu thị]({S5[1]})

Inside the supermarket, Clare's mum got some of the food that she needed, but she couldn't find the pasta. Clare looked carefully and found it below the rice.

'Now, let's go home quickly to cook!' Clare's mum said.

On the bus, Clare's mum tried to call her dad, but he didn't answer.

'He's really busy today,' Clare said.

![Tin nhắn bất ngờ]({S5[2]})

When they got home, Clare put the things in the cupboard. Then, her mum got a message on her phone. It was from her dad.

'Can you go to the supermarket? But don't get pasta. I want to eat something nice for my birthday!' it said.

Clare's mum was so surprised that she dropped her phone. But Clare couldn't stop laughing.

'I think eating at a restaurant is a good idea!' she said.

---

*Ví dụ: Clare's dad had **his birthday** last Thursday. Clare wanted to make her dad's **favourite food**.*''', [
    ("There wasn't any pasta inside [gap].", [(['the cupboards', 'the cupboard', 'their cupboards', 'their cupboard'], "They looked in the cupboards, but they couldn't find any pasta: hai mẹ con tìm trong tủ bếp mà không có mì.")], 'Hai mẹ con đã tìm mì ở đâu trong nhà?', 'Không có chút mì nào ở trong …'),
    ('The [gap] was very near the supermarket.', [(['bus stop'], 'a bus stop in front of the supermarket: bến xe buýt ngay trước siêu thị.')], 'Hai mẹ con xuống xe ở đâu?', '… ở rất gần siêu thị.'),
    ('In the supermarket, the pasta was [gap] the rice.', [(['below', 'under'], 'Clare found it below the rice: ở phía dưới gạo.')], 'Một từ chỉ vị trí.', 'Trong siêu thị, mì ở … gạo.'),
    ("Clare's mum wanted to go home so they could [gap].", [(['cook', 'cook dinner', 'cook pasta', 'cook the pasta', 'cook the food', 'make pasta', 'make the pasta'], "let's go home quickly to cook: về nhà nhanh để nấu ăn.")], 'Đọc lại câu mẹ nói: "Now, let\'s go home quickly to …"', 'Mẹ Clare muốn về nhà để hai mẹ con có thể …'),
    ("They were on [gap] when Clare's mum phoned her dad.", [(['the bus', 'a bus'], "On the bus, Clare's mum tried to call her dad: mẹ gọi khi đang ở trên xe buýt.")], 'Có 2 từ. Hai mẹ con về nhà bằng gì?', 'Hai mẹ con đang ở trên … khi mẹ gọi cho bố.'),
    ("Clare's dad sent her mum [gap].", [(['a message', 'a text message', 'a text'], 'her mum got a message on her phone. It was from her dad: bố gửi tin nhắn.')], 'Điện thoại của mẹ nhận được gì?', 'Bố Clare gửi cho mẹ …'),
    ("Clare's mum [gap] because she was really surprised.", [(['dropped her phone', 'dropped the phone'], 'she was so surprised that she dropped her phone: mẹ ngạc nhiên đến mức làm rơi điện thoại.')], 'Có 3 từ, bắt đầu bằng động từ ở quá khứ.', 'Mẹ Clare … vì mẹ quá ngạc nhiên.')])

R6 = pic(U, 'r6', 101, 0, (0.4, 0.4, 0.4, 0.4))
rw6 = gaps('Part 6. Look and read and write (câu 1–4).', "Nhìn tranh, hoàn thành câu và trả lời câu hỏi.\n\n*Ví dụ: The woman is watching a **film**. – What's on the table? **some DVDs***", [
    ('The boy is wearing a green [gap].', [(['sweater', 'jumper', 'top', 'pullover'], 'a green sweater: áo len màu xanh lá.')], 'Bạn trai mặc gì ở phần trên của cơ thể?', 'Bạn trai đang mặc một chiếc … màu xanh lá.'),
    ('One cat is black and the other is [gap].', [(['white'], 'Một con mèo đen, con kia màu trắng (white).')], 'Nhìn con mèo ngồi gần ghế sofa.', 'Một con mèo màu đen, con kia màu …'),
    ("What's the man doing? [gap]", [(['reading a book', 'reading', 'reading a book.', 'reading.', "he's reading a book", "he's reading a book.", 'he is reading a book', 'he is reading a book.', "he's reading", "he's reading.", 'he is reading', 'he is reading.', 'reading a green book', "he's reading a green book", "he's reading a green book."], "He's reading (a book): chú ấy đang đọc sách.")], 'Bắt đầu bằng "He\'s …ing". Chú ấy đang cầm gì?', 'Người đàn ông đang làm gì?'),
    ("What's next to the sofa? [gap]", [(['a toy tractor', 'a toy', 'a tractor', 'toy tractor', 'a toy tractor.', 'a toy.', 'a tractor.', 'the toy tractor', 'a small tractor', "it's a toy tractor", "it's a toy tractor.", 'it is a toy tractor', "it's a toy", "it's a toy.", "it's a tractor", "it's a tractor.", 'there is a toy tractor', 'there is a toy tractor.', "there's a toy tractor", "there's a toy tractor.", 'a cat', 'a white cat', 'the white cat', 'a cat.', 'a white cat.'], 'a toy tractor: một chiếc máy kéo đồ chơi. (Con mèo trắng cũng ngồi gần ghế nên "a white cat" cũng được chấp nhận.)')], 'Nhìn xuống sàn, phía bên trái ghế sofa.', 'Cái gì ở cạnh ghế sofa?')],
    imageUrl=R6)
rw6b = section('open_answer', 'Part 6 (câu 5–6). Now write two sentences about the picture.', 'Nhìn tranh ở trên và viết hai câu tiếng Anh. Viết xong thì bấm **Câu mẫu** để so sánh.', [
    dict(id='w5', question='Sentence 1', hint='There is … / There are … on the wall.', sampleAnswer='There is a mirror on the wall.', explanation='Có một chiếc gương trên tường.'),
    dict(id='w6', question='Sentence 2', hint='The man is wearing …', sampleAnswer='The man is wearing glasses.', explanation='Người đàn ông đang đeo kính.')])

voc_r1 = [
    W('library', 'thư viện', '/ˈlaɪbrəri/', 'n.', R1['a library'], level='A2'),
    W('roof', 'mái nhà', '/ruːf/', 'n.', R1['roofs'], 'The tops of buildings are called roofs.', 'Phần trên cùng của các tòa nhà gọi là mái nhà.', 'A2'),
    W('rainbow', 'cầu vồng', '/ˈreɪnbəʊ/', 'n.', R1['a rainbow'], 'You sometimes see a rainbow after rain.', 'Đôi khi em thấy cầu vồng sau cơn mưa.', 'A2'),
    W('circus', 'rạp xiếc', '/ˈsɜːkəs/', 'n.', R1['a circus'], 'You can see clowns at a circus.', 'Em có thể xem chú hề ở rạp xiếc.', 'A2'),
    W('blanket', 'cái chăn', '/ˈblæŋkɪt/', 'n.', R1['a blanket'], 'You use a blanket when you are cold in your bed.', 'Em đắp chăn khi nằm trên giường thấy lạnh.', 'A2'),
    W('mistake', 'lỗi sai', '/mɪˈsteɪk/', 'n.', R1['a mistake'], 'You make a mistake when you write something wrong.', 'Em mắc lỗi khi viết sai điều gì đó.', 'A2'),
    W('website', 'trang web', '/ˈwebsaɪt/', 'n.', R1['a website'], 'You can see pictures and videos on a website.', 'Em có thể xem tranh ảnh và video trên trang web.', 'A2'),
    W('river', 'con sông', '/ˈrɪvə/', 'n.', R1['a river'], level='A2')]
voc_r3 = [
    W('weekend', 'cuối tuần', '/ˌwiːkˈend/', 'n.', R3['weekend'], 'Last weekend, my dad and I built a tree house.', 'Cuối tuần trước, bố và tớ dựng một ngôi nhà trên cây.'),
    W('little', 'nhỏ, bé', '/ˈlɪtl/', 'adj.', R3['little'], 'Can my little brother come, too?', 'Em trai tớ đi cùng được không?'),
    W('balcony', 'ban công', '/ˈbælkəni/', 'n.', R3['balcony'], level='A2'),
    W('text', 'nhắn tin', '/tekst/', 'v.', R3['texted'], 'I texted my friend Peter.', 'Tớ nhắn tin cho bạn Peter.', 'A2'),
    W('buy', 'mua', '/baɪ/', 'v.', R3['buy'], 'We went to the shops to buy some paint.', 'Bố con tớ đến cửa hàng để mua sơn.'),
    W('mountain', 'ngọn núi', '/ˈmaʊntən/', 'n.', R3['mountain'], 'Some people go to the mountains for their holidays.', 'Một số người đi nghỉ ở vùng núi.', 'A2'),
    W('wake up', 'thức dậy (quá khứ: woke up)', '/weɪk ˈʌp/', 'v.', R3['woke'], 'When he woke up, we took him a cup of tea.', 'Khi bố thức dậy, bọn tớ mang cho bố một tách trà.'),
    W('tired', 'mệt', '/ˈtaɪəd/', 'adj.', R3['tired'], 'He was very tired from all the work.', 'Bố rất mệt vì làm nhiều việc.'),
    W('pretty', 'xinh, đẹp', '/ˈprɪti/', 'adj.', R3['pretty'], "Wow! It's pretty!", 'Ôi! Nó đẹp quá!', 'A2')]
reading = lesson('Movers 2 · Unit 5 – Reading & Writing (Đọc và Viết)', 'Rủ nhau đi trượt băng, ngôi nhà trên cây, những kỳ nghỉ, chuyến đi siêu thị', S5[1],
                 [('Words in Part 1 – Từ vựng phần 1', voc_r1), ('Words in Part 3 – Từ vựng phần 3', voc_r3)], [rw1, rw2, rw3, rw3b, rw4, rw5, rw6, rw6b])

# ================= SPEAKING =================
sp1 = find_task(U, 115, (26, 10, 9, "Here it's a rainy day, but here there's a rainbow.", 'Ở đây trời đang mưa, còn ở đây có cầu vồng.'), [
    (38.5, 80, 7.5, 'Here there is one seat in the square, but here there are two seats.', 'Ở đây có một chiếc ghế dài trong quảng trường, còn ở đây có hai chiếc.'),
    (9, 67.5, 9, 'This is a sports centre, but this is a shopping centre.', 'Đây là trung tâm thể thao, còn đây là trung tâm mua sắm.'),
    (57, 17.5, 7, "There's a balcony on this building but there's a clock and window on this one.", 'Tòa nhà này có ban công, còn tòa nhà này có đồng hồ và cửa sổ.'),
    (53, 46.5, 12, "Here there's a bus in the street, but here there's a lorry.", 'Ở đây trên phố có xe buýt, còn ở đây có xe tải.')])

st = [pic(U, f's2_{i + 1}', 116, b, tr, rotate=-90) for i, (b, tr) in enumerate([(2, (1, 22.6, 1, 1)), (3, (1, 1, 1, 1)), (1, (1, 1, 1, 1)), (0, (1, 1, 1, 1))])]
sp2 = section('open_answer', 'Part 2. Picture story: More sandwiches for the picnic', 'Tranh 1 đã được kể mẫu. Nhìn tranh 2, 3, 4 và kể tiếp câu chuyện. Con có thể **nói to** hoặc **viết**, rồi bấm **Câu mẫu** để nghe.', [
    dict(id='p1', isExample=True, imageUrl=st[0], question='Picture 1', sampleAnswer='The family are in the garden. Daisy and her brother Jack are playing tennis. Mum and Dad are bringing food and drinks for a picnic.', explanation='Cả nhà đang ở trong vườn. Daisy và anh trai Jack đang chơi quần vợt. Bố mẹ đang mang đồ ăn và đồ uống ra cho buổi dã ngoại.'),
    dict(id='p2', imageUrl=st[1], question='Where is the tennis ball? Did it hit the sandwiches? Is Mum happy? Are the children happy?', translation='Quả bóng quần vợt ở đâu? Nó có rơi trúng bánh mì kẹp không? Mẹ có vui không? Các bạn nhỏ có vui không?', hint='hit the sandwiches, angry, sorry', sampleAnswer='The tennis ball hits the sandwiches. Mum is angry. The children are sorry.', explanation='Quả bóng quần vợt rơi trúng bánh mì kẹp. Mẹ giận. Hai bạn nhỏ thấy có lỗi.'),
    dict(id='p3', imageUrl=st[2], question='What are Daisy and Jack doing? What have they got?', translation='Daisy và Jack đang làm gì? Hai bạn có gì trong tay?', hint='make more sandwiches, bread, cheese', sampleAnswer='Daisy and Jack are making more sandwiches. Jack has got bread and Daisy has got cheese.', explanation='Daisy và Jack đang làm thêm bánh mì kẹp. Jack cầm bánh mì, còn Daisy cầm phô mai.'),
    dict(id='p4', imageUrl=st[3], question='Where is everyone, now? What are they doing? Are they happy now? Do they like the picnic?', translation='Bây giờ mọi người ở đâu? Họ đang làm gì? Giờ họ có vui không? Họ có thích buổi dã ngoại không?', hint='sit on the blanket, smile, enjoy the picnic', sampleAnswer='Everyone is sitting on the blanket. They are all smiling. They are enjoying the picnic.', explanation='Mọi người đang ngồi trên tấm chăn. Ai cũng mỉm cười. Cả nhà đang tận hưởng buổi dã ngoại.')])

sp3 = odd_task(U, 117, [
    ('D', "This one is different. Dancing, riding a bike, and sailing are all things you do. This is a cloud. You can't do it. You see it in the sky.", 'Tranh này khác loại. Nhảy múa, đi xe đạp và chèo thuyền buồm đều là những việc em làm. Đây là đám mây. Em không "làm" nó được, em nhìn thấy nó trên trời.'),
    ('D', "A waterfall, a lake and a river are all places with water. You see them in the countryside. This is a beard. It hasn't got water. A beard is hair on a man's face.", 'Thác nước, hồ và sông đều là nơi có nước. Em thấy chúng ở vùng quê. Đây là bộ râu. Nó không có nước. Râu là lông mọc trên mặt đàn ông.'),
    ('D', "A balcony, basement and stairs are all parts of a house. This is a penguin. It's a bird that can't fly. It doesn't live in a house.", 'Ban công, tầng hầm và cầu thang đều là các phần của ngôi nhà. Đây là chim cánh cụt. Nó là loài chim không biết bay. Nó không sống trong nhà.')],
    ('B', "The coat is different. Noodles, pancakes, and soup are all food. You eat them. You don't eat a coat. You wear it.", 'Áo khoác khác loại. Mì sợi, bánh kếp và súp đều là đồ ăn. Em ăn chúng. Em không ăn áo khoác, em mặc nó.'))

sp4 = section('open_answer', "Part 4. Let's talk about food.", 'Nghe câu hỏi (bấm loa) rồi trả lời về đồ ăn.', [
    dict(id='t1', question='What did you have for breakfast today?', speak='What did you have for breakfast today?', translation='Hôm nay con ăn sáng món gì?', hint='I had some milk / tea and pancakes / fruit.', sampleAnswer='I had some milk and pancakes.', explanation='Con uống sữa và ăn bánh kếp.'),
    dict(id='t2', question='Do you always eat dinner with your family?', speak='Do you always eat dinner with your family?', translation='Con có luôn ăn tối cùng gia đình không?', hint='Yes, I do. / No, I don\'t. / We have dinner with …', sampleAnswer='Yes. We have dinner with Grandma and Grandpa every day.', explanation='Có ạ. Nhà con ăn tối cùng ông bà mỗi ngày.'),
    dict(id='t3', question='What kind of food do you eat at school?', speak='What kind of food do you eat at school?', translation='Ở trường con ăn những món gì?', hint='sandwiches, vegetables, salads, milk', sampleAnswer='I eat sandwiches and vegetables at school.', explanation='Ở trường con ăn bánh mì kẹp và rau.'),
    dict(id='t4', question='Tell me about your favourite food.', speak='Tell me about your favourite food.', translation='Con hãy kể về món ăn con thích nhất.', hint='I like … best. My mum makes … with …', sampleAnswer='I like noodles best. My mum makes them with many vegetables and tomato sauce. We eat it every Friday.', explanation='Con thích mì nhất. Mẹ con nấu mì với nhiều rau và sốt cà chua. Nhà con ăn món đó vào mỗi thứ Sáu.')])

O = {i: f'{URL}/u{U}/s3_{i}.webp' for i in range(16)}
voc_s = [
    W('noodles', 'mì sợi', '/ˈnuːdlz/', 'n.', O[12], 'I like noodles best.', 'Con thích mì nhất.', 'A2'),
    W('coat', 'áo khoác dài', '/kəʊt/', 'n.', O[8], "You don't eat a coat. You wear it.", 'Em không ăn áo khoác, em mặc nó.'),
    W('pancake', 'bánh kếp', '/ˈpænkeɪk/', 'n.', O[4], 'I had some milk and pancakes.', 'Con uống sữa và ăn bánh kếp.', 'A2'),
    W('soup', 'súp, canh', '/suːp/', 'n.', O[0], 'Soup is food.', 'Súp là đồ ăn.'),
    W('dance', 'nhảy múa', '/dɑːns/', 'v.', O[13], 'They are dancing.', 'Họ đang nhảy múa.'),
    W('ride a bike', 'đi xe đạp', '/ˌraɪd ə ˈbaɪk/', 'v.', O[9], 'He is riding a bike.', 'Bạn ấy đang đi xe đạp.'),
    W('sail a boat', 'lái thuyền buồm', '/ˌseɪl ə ˈbəʊt/', 'v.', O[5], 'They are sailing a boat.', 'Họ đang lái thuyền buồm.', 'A2'),
    W('cloud', 'đám mây', '/klaʊd/', 'n.', O[1], 'You see a cloud in the sky.', 'Em nhìn thấy đám mây trên trời.', 'A2'),
    W('waterfall', 'thác nước', '/ˈwɔːtəfɔːl/', 'n.', O[14], 'A waterfall is a place with water.', 'Thác nước là nơi có nước.', 'A2'),
    W('lake', 'hồ nước', '/leɪk/', 'n.', O[10], 'You see a lake in the countryside.', 'Em thấy hồ nước ở vùng quê.', 'A2'),
    W('river', 'con sông', '/ˈrɪvə/', 'n.', O[6], 'You see a river in the countryside.', 'Em thấy con sông ở vùng quê.', 'A2'),
    W('beard', 'bộ râu', '/bɪəd/', 'n.', O[2], "A beard is hair on a man's face.", 'Râu là lông mọc trên mặt đàn ông.', 'A2'),
    W('balcony', 'ban công', '/ˈbælkəni/', 'n.', O[15], "There's a balcony on this building.", 'Tòa nhà này có ban công.', 'A2'),
    W('basement', 'tầng hầm', '/ˈbeɪsmənt/', 'n.', O[11], 'A basement is a part of a house.', 'Tầng hầm là một phần của ngôi nhà.', 'A2'),
    W('stairs', 'cầu thang', '/steəz/', 'n.', O[7], 'Stairs are a part of a house.', 'Cầu thang là một phần của ngôi nhà.', 'A2'),
    W('penguin', 'chim cánh cụt', '/ˈpeŋɡwɪn/', 'n.', O[3], "A penguin is a bird that can't fly.", 'Chim cánh cụt là loài chim không biết bay.', 'A2')]
speaking = lesson('Movers 2 · Unit 5 – Speaking (Nói)', 'Tìm điểm khác nhau, kể chuyện theo tranh, chọn tranh khác loại, nói về đồ ăn', st[3],
                  [('Words in the pictures – Từ vựng trong tranh', voc_s)], [sp1, sp2, sp3, sp4])

LESSONS = [listening, reading, speaking]
