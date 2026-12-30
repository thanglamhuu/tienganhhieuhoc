from mv import *

U = 4


def dot(*answers):
    """Chấp nhận thêm dạng có dấu chấm cuối câu."""
    return [a + e for a in answers for e in ('', '.')]


# ================= LISTENING =================
L1 = """
Woman: Nice photo! || Bức ảnh đẹp quá!
Girl: Hi, Miss Sand. We went to the train station yesterday. || Em chào cô Sand. Hôm qua nhà em ra ga tàu ạ.
Woman: Oh, why? || Ồ, để làm gì vậy?
Girl: To say goodbye to Uncle Fred. || Để tạm biệt chú Fred ạ.
Woman: Is that the man with the moustache? || Có phải người đàn ông có ria mép không?
Girl: Yes, that's him, holding his ticket. || Vâng, đúng chú ấy ạ, chú đang cầm vé.
# One
Woman: Oh dear! That man's bag is huge. || Ôi trời! Túi của người đàn ông kia to quá.
Girl: You mean the man with the beard? || Cô nói người đàn ông có râu ạ?
Woman: Yes. || Ừ.
Girl: Oh, that's not his bag. || À, đó không phải túi của bố đâu ạ.
Woman: How do you know? || Sao em biết?
Girl: Because that's my dad. His name's Peter, and he's helping my uncle close it. || Vì đó là bố em. Bố em tên là Peter, bố đang giúp chú em đóng túi lại.
# Two
Woman: So, is that boy your brother? || Thế bạn trai kia là anh em của em à?
Girl: The one buying a book? Yes, that's Jim. || Bạn đang mua sách ạ? Vâng, đó là Jim.
Woman: Why has he got a box of chocolates under his arm? || Sao bạn ấy kẹp hộp sô-cô-la dưới cánh tay thế?
Girl: They're a present for my uncle. || Đó là quà tặng chú em ạ.
# Three
Woman: Where's your mum? || Mẹ em đâu?
Girl: She's the woman with the curly blonde hair. || Mẹ em là người có mái tóc vàng xoăn ạ.
Woman: Oh, yes, I see her. What's her name? || À, cô thấy rồi. Mẹ em tên là gì?
Girl: Julia. She's trying to take a picture of the family. || Julia ạ. Mẹ đang cố chụp ảnh cả nhà.
Woman: Yes, I can see her camera. || Ừ, cô thấy máy ảnh của mẹ em rồi.
# Four
Woman: Oh! I know the woman who's getting on the train! || Ồ! Cô biết người phụ nữ đang lên tàu!
Girl: Really? The woman with the yellow scarf? || Thật ạ? Cô quàng khăn vàng ấy ạ?
Woman: Yes, her name is Pat. She's my friend's granddaughter. || Ừ, cô ấy tên là Pat. Cô ấy là cháu gái của bạn cô.
Girl: She was the first person on the train. || Cô ấy là người đầu tiên lên tàu ạ.
# Five
Woman: Who's the woman in the pink hat? || Người phụ nữ đội mũ hồng là ai vậy?
Girl: That's my grandmother. She's called Sue. || Đó là bà em. Bà tên là Sue.
Woman: Is she giving sandwiches to your uncle? || Bà đang đưa bánh mì kẹp cho chú em à?
Girl: That's right. She's the best cook! || Đúng ạ. Bà em nấu ăn ngon nhất!
Woman: Oh, that's sweet! || Ôi, đáng yêu quá!
"""
part1 = label_task(U, 63, 0, (0.3, 2.9, 0.3, 0.6), ['Fred', 'Helen', 'Jim', 'Pat', 'Julia', 'Peter', 'Sue'], [
    (36.1, 84.2, 'Fred', "the man with the moustache, holding his ticket.\nNgười đàn ông có ria mép, đang cầm vé.", 'VD'),
    (49, 88.8, 'Peter', "the man with the beard = người đàn ông có râu, đang đóng chiếc túi to. Túi đó là của chú Fred."),
    (25.6, 52.9, 'Jim', "buying a book, a box of chocolates under his arm = đang mua sách, kẹp hộp sô-cô-la dưới cánh tay."),
    (6.8, 98.9, 'Julia', "curly blonde hair, trying to take a picture = tóc vàng xoăn, đang chụp ảnh."),
    (53, 66.9, 'Pat', "getting on the train, the yellow scarf = đang lên tàu, quàng khăn vàng."),
    (23.7, 84.4, 'Sue', "the woman in the pink hat, giving sandwiches = bà đội mũ hồng, đang đưa bánh mì kẹp cho chú Fred. Cô ở cửa tàu cũng đội mũ nhưng quàng khăn vàng, đó là Pat."),
    (42.5, 66.2, '', ''), (15.7, 80.6, '', ''), (29.1, 68.7, '', ''), (59.9, 61.8, '', '')], L1)

L2 = """
Boy: Dad, come on! The hockey game starts at 3. || Bố ơi, nhanh lên! Trận khúc côn cầu bắt đầu lúc 3 giờ.
Man: OK, OK! How about going by bike? || Được rồi, được rồi! Mình đi bằng xe đạp nhé?
Boy: By bike? All right. || Bằng xe đạp ạ? Vâng.
Man: Good. Let's go then. || Tốt. Vậy đi thôi.
# One
Boy: So, where's the game? || Thế trận đấu ở đâu ạ?
Man: It's at Rainbow Gardens. || Ở Rainbow Gardens.
Boy: Sorry, what Gardens? || Bố nói lại đi ạ, Gardens gì cơ?
Man: Rainbow. R-A-I-N-B-O-W. || Rainbow. Đánh vần là R-A-I-N-B-O-W.
Boy: Oh, that's near where Grandpa lives. || Ồ, chỗ đó gần nhà ông.
# Two
Boy: Do you think Grandpa would like to come too? || Bố nghĩ ông có muốn đi cùng không ạ?
Man: I don't think so. Your grandfather is old now. || Bố nghĩ là không. Giờ ông già rồi.
Boy: How old is he then? || Thế ông bao nhiêu tuổi ạ?
Man: He's 77. || Ông 77 tuổi.
Boy: 77? Oh, wow, that is old! || 77 ạ? Ôi, già thật!
# Three
Man: You know, we can go and see Grandpa after the hockey game. || Này, sau trận khúc côn cầu mình có thể đến thăm ông.
Boy: Great! Can we bring him a chocolate cake? || Tuyệt! Mình mang cho ông một cái bánh sô-cô-la được không ạ?
Man: We don't need to bring any presents, Matt! || Mình không cần mang quà đâu, Matt!
Boy: I know. But Grandpa really loves chocolate cake. || Con biết. Nhưng ông rất thích bánh sô-cô-la.
Man: Well ... OK, then. || Ừm... Thôi được.
# Four
Boy: Do you think Grandma is there, too? || Bố nghĩ bà có ở đó không ạ?
Man: Today is Friday, so, no. || Hôm nay là thứ Sáu nên bà không có ở đó.
Boy: Why? Where does she go on Fridays? || Sao vậy ạ? Thứ Sáu bà đi đâu?
Man: To the village, to see her sister. || Bà về làng thăm em gái của bà.
Boy: The village on the mountain? Cool! || Ngôi làng trên núi ạ? Hay quá!
# Five
Boy: I need to buy water before the game. || Con cần mua nước trước trận đấu.
Man: Are you thirsty? || Con khát à?
Boy: Yes, I am. || Vâng ạ.
Man: Can you get me a bottle of water too, please? || Con mua cho bố một chai nước nữa nhé?
Boy: OK. I can't wait to see this game! || Vâng. Con háo hức xem trận này quá!
"""
part2 = gaps('Part 2. Listen and write.', '**Going to the hockey game**\n\nNghe rồi viết một từ hoặc một số vào mỗi chỗ trống.\n\n*Ví dụ: Going to the hockey game by: **bike***', [
    ('Game is at: [gap] Gardens', [(['Rainbow'], 'Bố đánh vần R-A-I-N-B-O-W. Rainbow: cầu vồng.')], 'Nghe bố đánh vần từng chữ cái.', 'Trận đấu ở'),
    ("Grandfather's age: [gap]", [(['77', 'seventy-seven', 'seventy seven'], "He's 77: ông 77 tuổi. Số 3 là giờ bắt đầu trận đấu.")], 'Câu trả lời là một con số.', 'Tuổi của ông'),
    ('Kind of cake Grandpa loves: [gap] cake', [(['chocolate'], 'Grandpa really loves chocolate cake: ông rất thích bánh sô-cô-la.')], 'Vị bánh này ngọt và thường có màu nâu.', 'Loại bánh ông thích'),
    ('On Friday Grandma goes to: the [gap]', [(['village'], 'To the village, to see her sister: bà về làng thăm em gái. Ngôi làng này ở trên núi.')], 'Nơi em gái của bà sống.', 'Thứ Sáu bà đến'),
    ('Need to buy: [gap]', [(['water', 'some water', 'a bottle of water', 'bottles of water', 'two bottles of water'], 'I need to buy water before the game: con cần mua nước.')], 'Bạn nhỏ đang khát.', 'Cần mua')],
    imageUrl=pic(U, 'l2', 64, (109, 351, 834, 325)), audioUrl=audio(U, 2), transcript=script(L2))

L3 = """
Woman: Are you enjoying your holidays, Paul? || Kỳ nghỉ của cháu có vui không, Paul?
Boy: Yes, Grandma. I can do more sports now. Today I went to the river with Mum. I put on my new swimsuit and swam. It was sunny, and the water was really nice. I think swimming is my favourite sport. || Vui ạ, bà ơi. Giờ cháu chơi được nhiều môn thể thao hơn. Hôm nay cháu ra sông với mẹ. Cháu mặc đồ bơi mới và bơi. Trời nắng, nước rất thích. Cháu nghĩ bơi là môn cháu thích nhất.
# the lake
Boy: And last week, I went to the lake! || Còn tuần trước cháu đi ra hồ!
Woman: Really? || Thật à?
Boy: Yes! I had a sailing lesson with Mr Kite's grandson. He has a boat, and he teaches children how to sail on Thursdays. It was exciting because it was very windy, but it was great fun! || Vâng! Cháu học lái thuyền buồm với cháu trai của ông Kite. Anh ấy có một chiếc thuyền và dạy trẻ em lái thuyền buồm vào thứ Năm. Hồi hộp lắm vì gió rất to, nhưng vui cực kỳ!
# the field
Boy: You know the field near us, right? || Bà biết cánh đồng gần nhà cháu chứ ạ?
Woman: Yes. || Bà biết.
Boy: My friend Peter came yesterday, and we played football there. The grass was short and dry, so it was easy to play on. Dad put a net there for us. I scored three goals! || Hôm qua bạn Peter của cháu đến và chúng cháu đá bóng ở đó. Cỏ ngắn và khô nên dễ chơi. Bố dựng khung lưới cho chúng cháu. Cháu ghi ba bàn!
Woman: Well done! || Giỏi lắm!
# the sports centre
Boy: Did I tell you about the sports centre, Grandma? I went there with my sister every day last week. || Cháu kể bà nghe về trung tâm thể thao chưa nhỉ? Tuần trước ngày nào cháu cũng đến đó với chị cháu.
Woman: Oh, that's nice. Did you play baseball? I know you like that. || Ồ, hay quá. Các cháu chơi bóng chày à? Bà biết cháu thích môn đó.
Boy: No, we played tennis. Baseball is Clare's favourite sport. She's the best player in the school, and she got a new bat for her birthday. || Không ạ, chúng cháu chơi quần vợt. Bóng chày là môn Clare thích nhất. Chị ấy chơi giỏi nhất trường, và được tặng một cây gậy mới vào sinh nhật.
Woman: Oh, yes. || À, ừ nhỉ.
# the forest
Boy: And at the weekend, Mum and I went to the forest. It was so big and quiet. || Còn cuối tuần, mẹ và cháu vào rừng. Khu rừng rất rộng và yên tĩnh.
Woman: Oh, did you have a picnic? || Ồ, hai mẹ con đi dã ngoại à?
Boy: No, we went running. We took bottles of water, a map and our phones. Mum put on her new running shoes and I wore the shorts you gave me. || Không ạ, mẹ con cháu chạy bộ. Chúng cháu mang mấy chai nước, một tấm bản đồ và điện thoại. Mẹ đi đôi giày chạy mới, còn cháu mặc quần soóc bà tặng.
Woman: Well, I'm happy you liked them. || Bà vui vì cháu thích nó.
# the mountain
Boy: Dad likes being outside, too, so he took me to the mountain! || Bố cũng thích ở ngoài trời nên bố đưa cháu lên núi!
Woman: Oh? || Thế à?
Boy: Yes, we practised climbing. We wore our climbing boots and helmets, and we were very careful. At the top, we stopped and took a photo. And on the way down, we saw a lot of small animals: frogs, snails, lizards and rabbits! It was fantastic, Grandma! || Vâng, bố con cháu tập leo núi. Bố con cháu đi giày leo núi, đội mũ bảo hiểm và rất cẩn thận. Lên đến đỉnh, bố con cháu dừng lại chụp ảnh. Lúc đi xuống, cháu thấy nhiều con vật nhỏ: ếch, ốc sên, thằn lằn và thỏ! Tuyệt lắm bà ạ!
Woman: Oh, I can't wait to see your photos! || Ôi, bà háo hức muốn xem ảnh của cháu quá!
"""
places = [('the river', 'C', 'I put on my new swimsuit and swam: mặc đồ bơi và bơi ở sông.'),
          ('the field', 'A', 'We played football there. I scored three goals: đá bóng và ghi ba bàn.'),
          ('the mountain', 'H', 'We practised climbing: tập leo núi, đội mũ bảo hiểm.'),
          ('the lake', 'F', 'I had a sailing lesson: học lái thuyền buồm. Paul bơi ở sông, không phải ở hồ.'),
          ('the forest', 'G', 'We went running: chạy bộ. Bà hỏi có đi dã ngoại không thì Paul nói "No".'),
          ('the sports centre', 'D', 'We played tennis: chơi quần vợt. Bóng chày là môn Clare thích.')]
Lp = {n: pic(U, 'l3_' + n[4:].replace(' ', '_'), 65, i, (2, 2, 2, 2)) for i, (n, _, _) in enumerate(places)}
Lo = [pic(U, f'l3_{c}', 66, i, (1, 1, 1, 1)) for i, c in enumerate('ABCDEFGH')]
part3 = section('picture_match', 'Part 3. Listen and write a letter in each box.',
                '**Paul is telling his grandmother about the places he went to on his holiday and about the sports he did there. Which sport did he do in each place?**\n\nPaul kể cho bà nghe về những nơi bạn ấy đến trong kỳ nghỉ và các môn thể thao bạn ấy chơi ở đó. Nghe rồi chạm vào từng nơi và chọn tranh môn thể thao Paul đã chơi.',
                [dict(id=n[4:].replace(' ', '_'), question=n, imageUrl=Lp[n], answer=a, explanation=e, **({'isExample': True} if n == 'the river' else {})) for n, a, e in places],
                pictureOptions=[dict(id=c, imageUrl=Lo[i]) for i, c in enumerate('ABCDEFGH')], audioUrl=audio(U, 3), transcript=script(L3))

L4 = """
# What is Matt buying?
Boy: Hello. I'd like to buy something I can read my e-books on. || Cháu chào chú. Cháu muốn mua thứ gì đó để đọc sách điện tử ạ.
Man: Would you like to see a laptop? || Cháu có muốn xem máy tính xách tay không?
Boy: No, I'd like something smaller, but not a phone. || Không ạ, cháu muốn thứ nhỏ hơn, nhưng không phải điện thoại.
Man: OK. How about a tablet? You can add apps on it, surf the internet and send emails with it. || Được. Máy tính bảng thì sao? Cháu có thể cài ứng dụng, lướt mạng và gửi thư điện tử.
Boy: Great! I'd like one, please. || Tuyệt quá! Cho cháu một chiếc ạ.
# One. When did Charlie go swimming?
Man: Why is your hair wet, Charlie? || Sao tóc con ướt thế, Charlie?
Boy: Hi, Dad. Classes stopped at 2 o'clock today, so I went swimming at 4. || Con chào bố. Hôm nay tan học lúc 2 giờ nên con đi bơi lúc 4 giờ.
Man: I thought you had hockey after school? || Bố tưởng con có buổi khúc côn cầu sau giờ học?
Boy: No, we practiced at 9 in the morning today. || Không ạ, hôm nay chúng con tập lúc 9 giờ sáng rồi.
Man: Oh, OK then. || À, ra vậy.
# Two. Which animal did Daisy see at the beach?
Boy: My holidays were great! I saw a lot of parrots on the island. || Kỳ nghỉ của tớ tuyệt lắm! Tớ thấy rất nhiều vẹt trên đảo.
Girl: Oh, I love parrots! || Ôi, tớ thích vẹt lắm!
Boy: They're brilliant! Where did you go? || Chúng tuyệt lắm! Cậu đi đâu?
Girl: To the beach. And I saw a bat! It was like a mouse that could fly. || Tớ ra bãi biển. Và tớ thấy một con dơi! Nó giống một con chuột biết bay.
Boy: Wow! || Ôi chao!
# Three. How many people were at Alice's party?
Woman: Hi Ben, did you enjoy Alice's party? || Chào Ben, tiệc của Alice có vui không cháu?
Boy: Yes, but it was very loud. || Vui ạ, nhưng ồn lắm.
Woman: Oh? How many people were there? More than fifteen? || Thế à? Có bao nhiêu người? Hơn mười lăm người à?
Boy: Yes—twenty-five! And twelve of them were babies. Now I've got a headache! || Vâng, hai mươi lăm người ạ! Mười hai người trong số đó là em bé. Giờ cháu đau đầu quá!
Woman: Oh dear! || Ôi trời!
# Four. What can Mary do?
Boy: Let's play a computer game, Mary. || Mình chơi trò chơi trên máy tính đi, Mary.
Girl: Sorry, I can't. I hurt my shoulder playing tennis. || Xin lỗi, tớ không chơi được. Tớ bị đau vai khi chơi quần vợt.
Boy: Oh, no! || Ôi không!
Girl: Yes. I can't move a mouse or use the keyboard. I can only watch videos on the computer. || Ừ. Tớ không di chuột hay gõ bàn phím được. Tớ chỉ xem được video trên máy tính thôi.
Boy: That's terrible! || Tệ quá!
# Five. Who is Vicky's grandmother?
Girl: Look, Miss Forest. I took a photo of my grandmother and her friends. || Cô Forest ơi, cô xem này. Em chụp ảnh bà em và các bạn của bà.
Woman: Oh! Which one is she? || Ồ! Bà em là người nào?
Girl: That woman, with the round face. || Người có khuôn mặt tròn ạ.
Woman: And the glasses? || Và đeo kính phải không?
Girl: No, the one next to her. With the blue eyes. || Không ạ, người bên cạnh cơ. Bà có đôi mắt xanh.
Woman: Oh, yes. She's beautiful! || À, đây rồi. Bà em đẹp quá!
"""
def tick(qs):
    out = []
    for k, (page, first, q, vi, key, why) in enumerate(qs):
        out.append(dict(id=f'k{k}', question=q, translation=vi, answer=key, explanation=why,
                        pictureOptions=[dict(id=c, imageUrl=pic(U, f'l4_{k}{c}', page, first + i, (1, 1, 1, 1))) for i, c in enumerate('ABC')],
                        **({'isExample': True} if k == 0 else {})))
    return out
part4 = section('picture_choice', 'Part 4. Listen and tick the box.', 'Nghe từng đoạn hội thoại rồi chọn tranh đúng.', tick([
    (67, 0, 'What is Matt buying?', 'Matt đang mua gì?', 'B', ''),
    (67, 3, 'When did Charlie go swimming?', 'Charlie đi bơi lúc mấy giờ?', 'C', 'I went swimming at 4: đi bơi lúc 4 giờ. 2 giờ là lúc tan học, 9 giờ là lúc tập khúc côn cầu.'),
    (67, 6, 'Which animal did Daisy see at the beach?', 'Daisy thấy con vật nào ở bãi biển?', 'B', 'I saw a bat: bạn ấy thấy con dơi. Dơi chỉ giống con chuột, còn vẹt là con vật bạn trai thấy trên đảo.'),
    (68, 0, "How many people were at Alice's party?", 'Có bao nhiêu người ở bữa tiệc của Alice?', 'A', 'Twenty-five: 25 người. 12 là số em bé, 15 là số cô đoán.'),
    (68, 3, 'What can Mary do?', 'Mary có thể làm gì?', 'A', 'I can only watch videos on the computer: chỉ xem được video. Bạn ấy đau vai nên không dùng được chuột và bàn phím.'),
    (68, 6, "Who is Vicky's grandmother?", 'Bà của Vicky là ai?', 'A', 'The round face, the blue eyes: mặt tròn, mắt xanh và không đeo kính. Bà ở tranh C cũng mắt xanh nhưng mặt dài.')]),
    audioUrl=audio(U, 4), transcript=script(L4))

L5 = """
Woman: Here's a picture of a kitchen. Would you like to colour it? || Đây là bức tranh một căn bếp. Cháu có muốn tô màu không?
Girl: Yes! The family are having breakfast. || Có ạ! Cả nhà đang ăn sáng.
Woman: That's right. Can you colour the cheese? In the girl's hand. || Đúng rồi. Cháu tô miếng phô mai nhé? Miếng trên tay bạn gái ấy.
Girl: OK. || Vâng ạ.
Woman: Make it yellow. || Cháu tô màu vàng nhé.
# One
Woman: Now, I'd like you to colour the dog, please. || Bây giờ cháu tô con chó nhé.
Girl: Oh, I see it. It's under the table. || À, cháu thấy rồi. Nó ở dưới gầm bàn.
Woman: That's right. Colour it black. || Đúng rồi. Cháu tô nó màu đen.
Girl: OK. Oh, look! It's got a toy in its mouth. || Vâng. Ôi, cô xem này! Nó đang ngậm một món đồ chơi.
Woman: Yes, it has. || Ừ, đúng vậy.
# Two
Girl: Can I colour a plate now? || Giờ cháu tô một cái đĩa được không ạ?
Woman: All right. Colour the plate in front of the man. || Được. Cháu tô cái đĩa trước mặt người đàn ông.
Girl: I'd like to make it blue. || Cháu muốn tô nó màu xanh dương.
Woman: OK, that's a good idea. || Được, ý hay đấy.
Girl: Nice! || Hay quá!
# Three
Girl: I love the big cup. It has a picture of a cat on it. || Cháu thích cái cốc to. Trên cốc có hình con mèo.
Woman: Yes, it's nice. Now, colour the flowers, please. || Ừ, đẹp nhỉ. Bây giờ cháu tô những bông hoa nhé.
Girl: OK. The ones on the table? || Vâng. Hoa ở trên bàn ạ?
Woman: No, the ones by the window. Make them pink. || Không, hoa cạnh cửa sổ. Cháu tô màu hồng.
Girl: OK. || Vâng ạ.
# Four
Girl: Can I do some writing? || Cháu viết chữ được không ạ?
Woman: OK. Write the word 'Bread'. || Được. Cháu viết từ "Bread".
Girl: Where? On the box, under the cupboard? || Viết ở đâu ạ? Trên cái hộp dưới tủ ạ?
Woman: Yes, that's right. I think the family put their bread into it. || Đúng rồi. Cô nghĩ gia đình này để bánh mì trong đó.
Girl: I think you're right. || Cháu cũng nghĩ vậy.
# Five
Woman: And now, colour the girl's dress. || Bây giờ cháu tô chiếc váy của bạn gái.
Girl: All right. Can I colour it red? || Vâng. Cháu tô màu đỏ được không ạ?
Woman: That's a good colour, but I'd like you to make it green, please. || Màu đó đẹp, nhưng cô muốn cháu tô màu xanh lá cây.
Girl: OK, that's nice, too. || Vâng, màu đó cũng đẹp ạ.
Woman: Very good. Thank you! || Giỏi lắm. Cảm ơn cháu!
"""
part5 = colour_task(U, 69, 0, [
    dict(isExample=True, answer='yellow', x=74.5, y=56.5, r=5, explanation=''),
    dict(answer='black', x=57, y=88.5, r=9, areas=[[(51.9,83.3),(53.1,82),(54.9,81.5),(56.7,81.8),(58.5,83.2),(60,83),(61.9,83.4),(63.6,84.3),(64.2,85.6),(63.9,86.7),(62.8,87),(61.4,86.5),(60,85.2),(58.8,84.8),(58.8,87.3),(59.3,87.3),(60.2,88.1),(60,88.7),(61.9,89.3),(63.3,90.4),(64.4,92.4),(66.1,92.4),(67.4,91.7),(67.5,92.4),(66.4,93.2),(64.6,93.3),(64,94.7),(62.8,95.2),(60.5,95.2),(60,95),(59.6,93.9),(58.9,93.1),(58.6,94.3),(57.2,95.2),(56.1,95),(54.7,94.2),(54.8,93.7),(56.3,93.7),(56.3,92.1),(55.7,90.4),(55,90.1),(55.3,89.1),(54.7,88.4),(53.9,88.2),(51.9,89.1),(50.6,89),(49.9,88.1),(50,87.5),(51,87.2),(51.1,86.4),(51.9,85.5),(51.9,84.3),(51.1,84),(50,84.9),(48.1,85.5),(46.3,85.3),(45.8,84.9),(46.1,84.1),(48.1,83.3),(50.3,82.9)]], explanation='the dog under the table: con chó dưới gầm bàn.'),
    dict(answer='blue', x=37.5, y=67.8, r=7.5, areas=[[(29.1,68),(29.6,67),(32.2,65.9),(35.5,65.1),(40,64.8),(43.4,65),(45,65.4),(45,66),(45.6,66.8),(45.8,67.4),(43.1,68.6),(42.5,69.7),(40,70.7),(35.8,71),(34,70.7),(34.1,70.1),(33.4,69.9),(32.8,70),(32.7,69.6),(30.2,69)]], explanation='the plate in front of the man: cái đĩa trước mặt người đàn ông, không phải đĩa trước mặt bạn trai.'),
    dict(answer='pink', x=59, y=8.5, r=8.5, areas=[[(55.2,1.9),(55.6,.8),(56.4,.3),(57.4,.8),(57.7,1.9),(57.6,3),(59,2.1),(60.1,1.9),(60.7,2.6),(60.1,3.6),(58,4.4),(59.5,4.8),(61,5.7),(60.6,4.2),(61.1,3.2),(61.9,3),(62.8,3.4),(63,4.5),(62.7,5.7),(64.1,5.1),(65.4,5.1),(65.8,5.7),(65.2,6.7),(64.1,7.1),(65.1,8.4),(64.9,9.6),(66.6,9),(67.8,9.6),(67.6,10.6),(66.1,11.2),(64.9,11.2),(66.3,12.8),(66.5,14.2),(65.6,14.9),(64.4,14.4),(63.3,12.5),(62.8,14),(61.4,14.9),(60.5,15.6),(59.5,15.3),(57.9,13.8),(57.8,15.3),(56.4,16.3),(55.5,15.5),(55.5,13.7),(54.5,14.5),(53.4,14.9),(52.5,14.3),(53.4,12.5),(52.8,11.5),(52.9,10.2),(54,9),(52.4,8.6),(51.2,7.1),(51.9,6.3),(52.8,6.3),(54.8,5),(52.9,4.5),(51.8,3.1),(52.8,2.3),(55.2,3.1)]], explanation='the flowers by the window: hoa cạnh cửa sổ, không phải hoa trên bàn.'),
    dict(kind='write', answer='BREAD', acceptedAnswers=['bread'], x=89, y=33.7, explanation="Write the word 'Bread' on the box under the cupboard: viết lên cái hộp dưới tủ."),
    dict(answer='green', x=90, y=68, r=6.5, areas=[[(93.4,62.2),(93.6,60.5),(94.2,61.6),(95.3,62),(95.4,63.4),(94.7,66.2),(94.3,66.9),(94.7,67.8),(94.8,68.5),(93.9,70.3),(92.2,71.8),(90,72.6),(88.2,72.8),(86.9,73.4),(85.6,73.1),(82.3,67.4),(86.7,66.8),(87.4,66),(87.7,64.2),(90,63.8),(92.4,62.9)]], explanation="the girl's dress: chiếc váy của bạn gái. Bạn nhỏ hỏi màu đỏ, nhưng cô muốn màu xanh lá cây."),
], L5)

W = word
voc_places = [
    W('river', 'con sông', '/ˈrɪvə/', 'n.', Lp['the river'], 'I went to the river with Mum.', 'Cháu ra sông với mẹ.', 'A2'),
    W('field', 'cánh đồng', '/fiːld/', 'n.', Lp['the field'], 'You know the field near us, right?', 'Bà biết cánh đồng gần nhà cháu chứ ạ?', 'A2'),
    W('mountain', 'ngọn núi', '/ˈmaʊntən/', 'n.', Lp['the mountain'], 'He took me to the mountain!', 'Bố đưa cháu lên núi!'),
    W('lake', 'cái hồ', '/leɪk/', 'n.', Lp['the lake'], 'Last week, I went to the lake!', 'Tuần trước cháu đi ra hồ!'),
    W('forest', 'khu rừng', '/ˈfɒrɪst/', 'n.', Lp['the forest'], 'Mum and I went to the forest.', 'Mẹ và cháu vào rừng.'),
    W('sports centre', 'trung tâm thể thao', '/ˈspɔːts sentə/', 'n.', Lp['the sports centre'], 'Did I tell you about the sports centre?', 'Cháu kể bà nghe về trung tâm thể thao chưa nhỉ?', 'A2')]
voc_sports = [
    W('football', 'bóng đá', '/ˈfʊtbɔːl/', 'n.', Lo[0], 'We played football there.', 'Chúng cháu đá bóng ở đó.'),
    W('baseball', 'bóng chày', '/ˈbeɪsbɔːl/', 'n.', Lo[1], "Baseball is Clare's favourite sport.", 'Bóng chày là môn Clare thích nhất.'),
    W('swimming', 'bơi lội', '/ˈswɪmɪŋ/', 'n.', Lo[2], 'I think swimming is my favourite sport.', 'Cháu nghĩ bơi là môn cháu thích nhất.'),
    W('tennis', 'quần vợt', '/ˈtenɪs/', 'n.', Lo[3], 'We played tennis.', 'Chúng cháu chơi quần vợt.'),
    W('badminton', 'cầu lông', '/ˈbædmɪntən/', 'n.', Lo[4], level='A2'),
    W('sailing', 'chèo thuyền buồm', '/ˈseɪlɪŋ/', 'n.', Lo[5], 'I had a sailing lesson.', 'Cháu học lái thuyền buồm.', 'A2'),
    W('running', 'chạy bộ', '/ˈrʌnɪŋ/', 'n.', Lo[6], 'We went running.', 'Mẹ con cháu chạy bộ.'),
    W('climbing', 'leo núi', '/ˈklaɪmɪŋ/', 'n.', Lo[7], 'We practised climbing.', 'Bố con cháu tập leo núi.', 'A2')]
listening = lesson('Unit 4 – Listening (Nghe)', 'Tiễn chú ở ga tàu, xem khúc côn cầu, thể thao trong kỳ nghỉ, bữa sáng trong bếp', pic(U, 'thumb_l', 63, 0, (0, 52, 42, 13)),
                   [('Places – Nơi chốn', voc_places), ('Sports – Thể thao', voc_sports)], [part1, part2, part3, part4, part5])

# ================= READING & WRITING =================
names1 = ['a whale', 'stairs', 'snow', 'a moustache', 'a coat', 'a swimsuit', 'a fly', 'teeth']
R1 = {n: pic(U, 'r1_' + n.split()[-1], 70, i, (2, 2, 2, 20)) for i, n in enumerate(names1)}
rw1 = section('picture_match', 'Part 1. Look and read. Choose the correct words.', 'Đọc từng câu, rồi chạm vào tranh có từ đúng. Bấm loa để nghe từ.', [
    dict(id='vd', isExample=True, question='People wear this in cold weather.', translation='Mọi người mặc thứ này khi trời lạnh.', answer='E', explanation=''),
    dict(question='This is the biggest animal that lives in the sea.', translation='Đây là con vật lớn nhất sống ở biển.', hint='Tìm một con vật sống dưới nước.', answer='A', explanation='a whale: cá voi. Con ruồi (a fly) cũng là con vật nhưng rất nhỏ và không sống ở biển.'),
    dict(question='These help you to eat your food, and you have to clean them every day.', translation='Những thứ này giúp em ăn, và em phải làm sạch chúng hằng ngày.', hint='"These" cho biết từ cần tìm ở số nhiều. Chúng ở trong miệng.', answer='H', explanation='teeth: răng (một cái răng là "a tooth").'),
    dict(question='People go up or down on these inside a building.', translation='Mọi người đi lên hoặc đi xuống bằng thứ này trong tòa nhà.', hint='Em bước từng bậc để lên tầng trên.', answer='B', explanation='stairs: cầu thang. go up or down: đi lên hoặc đi xuống.'),
    dict(question='This is what you wear to swim in the sea or in a swimming pool.', translation='Đây là đồ em mặc để bơi ở biển hoặc bể bơi.', hint='Tìm một thứ để mặc, nhưng không phải khi trời lạnh.', answer='F', explanation='a swimsuit: đồ bơi. "a coat" là áo khoác mặc khi trời lạnh.'),
    dict(question="This falls from the sky when it's very cold outside.", translation='Thứ này rơi từ trên trời xuống khi ngoài trời rất lạnh.', hint='Nó màu trắng.', answer='C', explanation='snow: tuyết. falls from the sky: rơi từ trên trời xuống.')],
    pictureOptions=[dict(id='ABCDEFGH'[i], imageUrl=R1[n], text=n) for i, n in enumerate(names1)])

rw2 = mcq('Part 2. Read the text and choose the best answer.', 'Charlie đang nói chuyện với Peter. Chọn câu trả lời đúng nhất của Peter.\n\n*Ví dụ: **Charlie:** Well done, Peter. That was a great goal! – **Peter:** Thanks, Charlie!*', [
    ("Charlie: What's the matter? Did you hurt your leg?", ['Yes, it was.', 'Yes, I did.', 'Yes, I do.'], 'B', 'Câu hỏi "Did you…?" trả lời bằng "Yes, I did." "Yes, I do" là thì hiện tại.', 'Nhìn từ đầu tiên của câu hỏi thứ hai.', 'Cậu sao thế? Cậu bị đau chân à?'),
    ('Charlie: Would you like to go to the school nurse?', ["I can't walk there.", 'I liked her.', 'She was a nurse.'], 'A', "Peter đau chân nên không đi đến chỗ cô y tá được: I can't walk there.", 'Nhớ lại Peter đang bị làm sao.', 'Cậu có muốn đến phòng y tá của trường không?'),
    ('Charlie: I can ask her to come here.', ['Yes, she does.', 'She came on Monday.', 'Yes, good idea. Thanks.'], 'C', 'Charlie đưa ra ý kiến hay, Peter đồng ý và cảm ơn: "Yes, good idea. Thanks."', 'Charlie vừa đề nghị giúp Peter.', 'Tớ có thể nhờ cô ấy đến đây.'),
    ('Charlie: Do you want me to call your dad?', ['Yes, please.', 'Yes, it is.', 'So do I.'], 'A', 'Khi ai đó đề nghị giúp, em đồng ý lịch sự bằng "Yes, please."', 'Đây là lời đề nghị giúp đỡ.', 'Cậu có muốn tớ gọi cho bố cậu không?'),
    ('Charlie: How about sitting on that seat? Can you walk to it?', ['You can do it.', 'Yes, I can.', "He'd like that."], 'B', 'Câu hỏi "Can you…?" trả lời bằng "Yes, I can."', 'Nhìn từ đầu tiên của câu hỏi thứ hai.', 'Cậu ngồi lên ghế kia nhé? Cậu đi đến đó được không?'),
    ('Charlie: Here comes the teacher now. I think the nurse is with him.', ["It's all right.", "Yes, that's right.", 'Fine, thank you.'], 'B', '"I think…" là điều Charlie nghĩ. Peter thấy đúng nên nói "Yes, that\'s right." "Fine, thank you" dùng khi được hỏi thăm sức khỏe.', 'Peter xác nhận điều Charlie nghĩ là đúng.', 'Thầy giáo đến rồi kìa. Tớ nghĩ cô y tá đi cùng thầy.')],
    imageUrl=pic(U, 'r2', 72, 0))

bank = ['hungry', 'thirsty', 'taking', 'forest', 'bringing', 'blanket', 'city', 'windy']
R3xy = dict(picnic=(121, 353), hungry=(399, 354), thirsty=(676, 355), taking=(120, 557), forest=(397, 558), bringing=(675, 559),
            blanket=(119, 772), city=(387, 774), windy=(673, 775))
R3 = {n: pic(U, 'r3_' + n, 75, (x, y, 226, 128), (2, 2, 2, 2)) for n, (x, y) in R3xy.items()}
rw3 = gaps('Part 3. Read the story. Choose a word from the box.', 'Đọc truyện, chạm vào một từ trong hộp rồi chạm vào chỗ trống. Có vài từ không dùng đến.', [
    ("Last week, Charlie's family went for a picnic in the countryside. In the car, the children pointed at the things they saw. 'Look at those mountains!' Charlie's sister Jane said. 'Yes, and that [gap] is huge!' said Charlie.\n\n", [(['forest'], 'Sau "that" cần một danh từ số ít. Cả nhà đang ở miền quê (countryside), nên là khu rừng (forest), không phải thành phố (city).')], '', ''),
    ("They stopped next to a lake. Then Charlie's parents took out the food and a big [gap] to put on the grass. 'Let's sit over there,' said Mum. 'Near the water.'\n\n", [(['blanket'], 'to put on the grass: để trải lên cỏ. blanket: tấm chăn.')], '', ''),
    ("Mum and Dad sat on the ground and talked, and Charlie and his sister walked around. 'There's a duck over there! It's looking at us!' said Jane. 'I think it's [gap]. Let's give it something,' Charlie said and gave it some bread.\n\n", [(['hungry'], 'Charlie cho vịt ăn bánh mì vì nghĩ nó đói (hungry). thirsty là khát.')], '', ''),
    ("Then it got [gap] and Mum's scarf flew into the lake.", [(['windy'], 'Khăn của mẹ bay xuống hồ vì trời nổi gió (windy).')], '', ''),
    ("Dad got up to try to get it back, but Charlie stopped him. 'Look—the duck is [gap] it to us!' he said. 'What a clever little duck you are! Thank you!' Dad said.", [(['bringing'], 'is + V-ing. bring it to us: mang nó đến cho chúng ta. taking là lấy đi, nên bố sẽ không cảm ơn.')], '', '')],
    bank=bank, bank_images=[R3[b] for b in bank], paragraph=True)
rw3b = mcq('Part 3 (câu 6). Now choose the best name for the story.', 'Chọn tên hay nhất cho câu chuyện ở trên.', [
    ('What is the best name for the story?', ['A dangerous picnic', 'A walk in the mountains', 'A picnic at the lake'], 'C', 'Cả nhà đi dã ngoại bên hồ. Không có gì nguy hiểm, và họ chỉ nhìn thấy núi từ trong xe.', 'Cả nhà làm gì và dừng lại ở đâu?', 'Tên nào hay nhất cho câu chuyện?')])

rw4 = choice_text('Part 4. Read the text. Choose the right words.', '**Mice** – Đọc bài về loài chuột và chọn từ đúng.\n\n*Ví dụ: Mice are small clever animals **that** live outside in fields and forests.*', [
    "Mice are small clever animals that live outside in fields and forests. They live in families, and they have lots of babies. Some mice live in people's houses and ",
    (['hid', 'hide', 'hiding'], 'hide', 'Cùng thì hiện tại với "live": mice live … and hide (chuột sống và trốn).'), ' under the floor. Then, ',
    (['in', 'at', 'near'], 'at', 'at night: vào ban đêm.'), ' night they come out to find food.\n\nMice really like cheese and chocolate, but they eat ',
    (['everything', 'everyone', 'every'], 'every', 'every kind of food: mọi loại thức ăn. Trước danh từ "kind" dùng "every".'), ' kind of food. Sometimes they eat books, paper and clothes, too.\n\nMice are not dangerous, but many people are ',
    (['awake', 'afraid', 'asleep'], 'afraid', 'be afraid of: sợ. awake là thức, asleep là đang ngủ.'), " of them. Mice don't like to live where there are cats, ",
    (['because', 'but', 'when'], 'because', 'because: vì. Phần sau nêu lý do: mèo bắt và ăn chuột.'), ' cats try to catch them and eat them.'],
    imageUrl=pic(U, 'r4', 76, (312, 491, 709, 268)))

S5 = [pic(U, f'r5_{i + 1}', 78 + i, 0, (.5, .5, .5, .5)) for i in range(3)]
rw5 = gaps('Part 5. Read the story. Write some words to complete the sentences.', f'''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

### A day at the lake

![Đạp xe quanh hồ]({S5[0]})

Last weekend, Tony and his best friend Alex rode their bikes around a huge lake in the countryside.

'What a cool parrot,' Tony said when he saw a bird flying above them.

Alex didn't stop, but Tony got off his bike. He wanted to take a photo. When Tony turned his head, he couldn't see his friend. He started to look for him.

![Dưới gốc cây trong mưa]({S5[1]})

Tony couldn't find his friend. 'I don't know where I am and I didn't bring my phone,' Tony said.

When he got tired, he sat down under a tree. It was so quiet that he fell asleep. When he woke up, it was evening. It started to rain and Tony was cold and afraid. 'I don't know what to do now,' Tony said.

![Chiếc trực thăng]({S5[2]})

Tony waited under the tree in the cold wet weather. Then, he was surprised by a noise—it was a helicopter! It came down in the field and the door opened.

Tony's mum and dad jumped out. 'There you are!' said his mother.

'Alex told us that he lost you,' said his father.

'Yes, I was silly. I stopped for a photo. I'm so happy you're here now!' Tony said.

---

*Ví dụ: **Alex** is Tony's best friend. The lake the boys went to was in **the countryside**.*''', [
    ('A parrot flew near the [gap].', [(['boys', 'two boys', '2 boys'], 'a bird flying above them: con vẹt bay phía trên họ. "them" là hai bạn trai Tony và Alex.')], '"a bird flying above them": "them" là những ai?', 'Một con vẹt bay gần …'),
    ('Tony stopped because he wanted to [gap].', [(['take a photo', 'take a picture', 'take photos', 'take pictures', 'take some photos'], 'He wanted to take a photo: bạn ấy muốn chụp ảnh.')], 'Tony xuống xe để làm gì? Đọc đoạn 1.', 'Tony dừng lại vì bạn ấy muốn …'),
    ("Tony couldn't call home because he didn't have his [gap] with him.", [(['phone', 'mobile phone'], "I didn't bring my phone: tớ không mang điện thoại.")], 'Cần thứ gì để gọi về nhà?', 'Tony không gọi về nhà được vì không mang theo …'),
    ('Tony was cold because it [gap] after he woke up.', [(['started to rain', 'started raining', 'was raining', 'rained'], 'When he woke up… It started to rain: trời bắt đầu mưa.')], 'Thời tiết thế nào khi Tony tỉnh dậy? Dùng thì quá khứ.', 'Tony lạnh vì … sau khi bạn ấy tỉnh dậy.'),
    ('When a helicopter came near, Tony was surprised by [gap].', [(['a noise', 'the noise', 'its noise', 'noise'], 'he was surprised by a noise: bạn ấy ngạc nhiên vì một tiếng động.')], 'Tony nghe thấy gì trước khi nhìn thấy trực thăng?', 'Khi trực thăng đến gần, Tony ngạc nhiên vì …'),
    ('The people in the helicopter were his [gap].', [(['parents', 'mum and dad', 'mom and dad', 'mother and father', 'dad and mum', 'father and mother'], "Tony's mum and dad jumped out: bố mẹ Tony nhảy ra.")], 'Ai nhảy ra khỏi trực thăng?', 'Những người trên trực thăng là … của bạn ấy.'),
    ('Tony was [gap] to see his parents again.', [(['happy', 'so happy', 'very happy', 'really happy'], "I'm so happy you're here now: con rất vui vì bố mẹ ở đây.")], 'Đọc câu cuối cùng Tony nói.', 'Tony … khi gặp lại bố mẹ.')])

R6 = pic(U, 'r6', 81, 0)
sand = [f'{v}{s}' for v in ('bringing', 'carrying', 'holding') for s in
        (' sandwiches', ' some sandwiches', ' the sandwiches', ' a plate of sandwiches', ' a plate of some sandwiches', ' sandwiches on a plate')]
near = [f'{p} {t} tree' for p in ('near', 'next to', 'by', 'under', 'beside', 'in front of') for t in ('the', 'a')] + ['in the garden', 'on the grass']
rw6 = gaps('Part 6. Look and read and write (câu 1–4).', "Nhìn tranh, hoàn thành câu và trả lời câu hỏi.\n\n*Ví dụ: There's a kitten looking down from the **balcony**. – What's the boy washing his hands wearing? **white shorts***", [
    ('The woman drinking tea is wearing a green [gap].', [(['scarf'], 'scarf: khăn quàng cổ.')], 'Nhìn cổ của người phụ nữ tóc đỏ.', 'Người phụ nữ uống trà đang quàng một chiếc … màu xanh lá.'),
    ('One kitten is orange and one kitten is [gap].', [(['white'], 'white: màu trắng.')], 'Tìm chú mèo con thứ hai ở gần hàng rào.', 'Một chú mèo con màu cam và một chú mèo con …'),
    ("What's the woman in the purple skirt doing? [gap]", [(dot(*[p + s for s in sand for p in ("she's ", 'she is ', '')]), "She's bringing (some) sandwiches: cô ấy đang mang bánh mì kẹp ra.\n(Sách ghi váy tím, nhưng trong tranh váy cô ấy trông giống màu hồng.)")], 'Đó là cô tóc nâu đang bê đĩa. Trả lời bằng "She\'s …ing".', 'Người phụ nữ mặc chân váy tím đang làm gì?'),
    ('Where is the white kitten? [gap]', [(dot(*[p + s for s in near for p in ("it's ", 'it is ', '')]), "It's near / next to the tree: nó ở gần cái cây.")], 'Dùng "near" hoặc "next to". Bên cạnh nó có gì cao và nhiều lá?', 'Chú mèo con màu trắng ở đâu?')],
    imageUrl=R6)
rw6b = section('open_answer', 'Part 6 (câu 5–6). Now write two sentences about the picture.', 'Nhìn tranh ở trên và viết hai câu tiếng Anh. Viết xong thì bấm **Câu mẫu** để so sánh.', [
    dict(id='w5', question='Sentence 1', hint='The boy in the yellow shirt is …ing …', sampleAnswer='The boy in the yellow shirt is dancing under the balcony.', explanation='Bạn trai mặc áo vàng đang nhảy múa dưới ban công.'),
    dict(id='w6', question='Sentence 2', hint='The girl in the pink hat got …', sampleAnswer='The girl in the pink hat got roller skates for her birthday.', explanation='Bạn gái đội mũ hồng được tặng giày trượt patin vào ngày sinh nhật.')])

voc_r1 = [
    W('whale', 'cá voi', '/weɪl/', 'n.', R1['a whale'], 'A whale is the biggest animal that lives in the sea.', 'Cá voi là con vật lớn nhất sống ở biển.', 'A2'),
    W('stairs', 'cầu thang', '/steəz/', 'n.', R1['stairs'], 'People go up or down on the stairs.', 'Mọi người đi lên hoặc đi xuống cầu thang.', 'A2'),
    W('snow', 'tuyết', '/snəʊ/', 'n.', R1['snow'], 'Snow falls from the sky.', 'Tuyết rơi từ trên trời xuống.'),
    W('moustache', 'ria mép', '/məˈstɑːʃ/', 'n.', R1['a moustache'], 'Is that the man with the moustache?', 'Có phải người đàn ông có ria mép không?', 'A2'),
    W('coat', 'áo khoác', '/kəʊt/', 'n.', R1['a coat'], 'People wear a coat in cold weather.', 'Mọi người mặc áo khoác khi trời lạnh.'),
    W('swimsuit', 'đồ bơi', '/ˈswɪmsuːt/', 'n.', R1['a swimsuit'], 'You wear a swimsuit to swim in the sea.', 'Em mặc đồ bơi để bơi ở biển.', 'A2'),
    W('fly', 'con ruồi', '/flaɪ/', 'n.', R1['a fly'], level='A2'),
    W('teeth', 'răng (số nhiều)', '/tiːθ/', 'n.', R1['teeth'], 'You have to clean your teeth every day.', 'Em phải đánh răng hằng ngày.')]
voc_r3 = [
    W('picnic', 'buổi dã ngoại', '/ˈpɪknɪk/', 'n.', R3['picnic'], "Charlie's family went for a picnic.", 'Gia đình Charlie đi dã ngoại.'),
    W('hungry', 'đói', '/ˈhʌŋɡri/', 'adj.', R3['hungry'], "I think it's hungry.", 'Tớ nghĩ nó đói.'),
    W('thirsty', 'khát nước', '/ˈθɜːsti/', 'adj.', R3['thirsty'], 'Are you thirsty?', 'Con khát à?'),
    W('take', 'lấy, cầm đi', '/teɪk/', 'v.', R3['taking']),
    W('forest', 'khu rừng', '/ˈfɒrɪst/', 'n.', R3['forest'], 'That forest is huge!', 'Khu rừng kia rộng quá!'),
    W('bring', 'mang đến', '/brɪŋ/', 'v.', R3['bringing'], 'The duck is bringing it to us!', 'Con vịt đang mang nó đến cho chúng ta!'),
    W('blanket', 'tấm chăn', '/ˈblæŋkɪt/', 'n.', R3['blanket'], 'They put a big blanket on the grass.', 'Họ trải một tấm chăn to lên cỏ.'),
    W('city', 'thành phố', '/ˈsɪti/', 'n.', R3['city']),
    W('windy', 'có gió, lộng gió', '/ˈwɪndi/', 'adj.', R3['windy'], "It got windy and Mum's scarf flew into the lake.", 'Trời nổi gió và khăn của mẹ bay xuống hồ.')]
reading = lesson('Unit 4 – Reading & Writing (Đọc và Viết)', 'Peter bị đau chân, buổi dã ngoại bên hồ, loài chuột, một ngày đạp xe quanh hồ', S5[0],
                 [('Words in Part 1 – Từ vựng phần 1', voc_r1), ('Words in Part 3 – Từ vựng phần 3', voc_r3)], [rw1, rw2, rw3, rw3b, rw4, rw5, rw6, rw6b])

# ================= SPEAKING =================
# Trang 112 in ngang. Lời thoại sách bắt đầu từ tranh trời mưa (khung 1), nên tranh trời nắng (khung 0) là tranh thứ hai.
# x, y đọc trên tranh trời nắng đã xoay thẳng.
diffs = [
    (66.5, 60, 8, 'Here the bus driver is a man, but here the driver is a woman.', 'Ở đây tài xế xe buýt là đàn ông, còn ở đây tài xế là phụ nữ.'),
    (49.5, 8, 12, "It's raining in this picture, but in this one it's sunny.", 'Tranh này trời đang mưa, còn tranh này trời nắng.'),
    (82, 26, 13, "There's a balcony on this building in this picture, but there's no balcony in this one.", 'Tranh này tòa nhà có ban công, còn tranh này không có ban công.'),
    (52.5, 67, 8, "Here this woman is wearing a coat, but here she's wearing a sweater.", 'Ở đây cô này mặc áo khoác, còn ở đây cô ấy mặc áo len.'),
    (25.5, 54.5, 6.5, "Here this man isn't wearing glasses, but here he's wearing glasses.", 'Ở đây chú này không đeo kính, còn ở đây chú ấy đeo kính.')]
sp1 = section('picture_find', 'Part 1. Find the differences.',
              'Hai tranh gần giống nhau. Chạm vào các chỗ **khác nhau** ở tranh thứ hai, rồi đọc to câu tiếng Anh hiện ra.',
              [dict(id='vd', isExample=True, x=40, y=79.5, r=8, explanation="In this picture, the boy is reading a comic book, but in this picture he's reading a map.\nTranh này bạn trai đang đọc truyện tranh, còn tranh này bạn ấy đang xem bản đồ.")]
              + [dict(id=f'd{i + 1}', x=x, y=y, r=r, explanation=f'{en}\n{vi}') for i, (x, y, r, en, vi) in enumerate(diffs)],
              imageUrl=pic(U, 's1a', 112, 1, (.4, .4, .4, .4), rotate=-90), imageUrl2=pic(U, 's1b', 112, 0, (.4, .4, .4, .4), rotate=-90))

# trim tính trên trang chưa xoay: trên = phần trắng bên phải tranh 1, dưới = ô số thứ tự ở góc
st = [pic(U, f's2_{i + 1}', 113, b, tr, rotate=-90) for i, (b, tr) in enumerate([(2, (1, 23.8, 1, 8)), (3, (1, 1, 1, 10.5)), (1, (1, 1, 1, 10.5)), (0, (1, 1, 1, 10.5))])]
sp2 = section('open_answer', 'Part 2. Picture story: Frightened on the farm', 'Tranh 1 đã được kể mẫu. Nhìn tranh 2, 3, 4 và kể tiếp câu chuyện. Con có thể **nói to** hoặc **viết**, rồi bấm **Câu mẫu** để nghe.', [
    dict(id='p1', isExample=True, imageUrl=st[0], question='Picture 1', sampleAnswer='Vicky and her grandmother are on the farm. They are outside, near the chickens. They are picking up eggs.', explanation='Vicky và bà đang ở trang trại. Hai bà cháu ở ngoài sân, gần đàn gà. Họ đang nhặt trứng.'),
    dict(id='p2', imageUrl=st[1], question='Where is Vicky now? What is she doing? Who is this man? What is he doing?', translation='Vicky đang ở đâu? Bạn ấy đang làm gì? Người đàn ông này là ai? Ông đang làm gì?', hint='find eggs, grandpa, close the door', sampleAnswer="Vicky wants to find more eggs. She goes into the building where the animals live. She finds some eggs, but her grandpa doesn't see her. He closes the door.", explanation='Vicky muốn tìm thêm trứng. Bạn ấy vào khu nhà nuôi gà. Bạn ấy tìm được vài quả trứng, nhưng ông không nhìn thấy bạn ấy. Ông đóng cửa lại.'),
    dict(id='p3', imageUrl=st[2], question='What is Vicky doing now? Is she OK? Why? Why not?', translation='Vicky đang làm gì? Bạn ấy có ổn không? Vì sao?', hint="can't open, frightened, hit the door, noise", sampleAnswer="Vicky can't open the door and she is very frightened. She hits the door and makes a lot of noise.", explanation='Vicky không mở được cửa và rất sợ. Bạn ấy đập cửa và làm ồn thật to.'),
    dict(id='p4', imageUrl=st[3], question='Who opens the door? Is Vicky all right now? What has she got in her hands?', translation='Ai mở cửa? Bây giờ Vicky ổn chưa? Bạn ấy cầm gì trong tay?', hint='grandmother, open the door, happy, eggs', sampleAnswer="Vicky's grandmother comes and opens the door. Vicky is happy now, and she has a lot of eggs, too.", explanation='Bà của Vicky đến và mở cửa. Giờ Vicky vui rồi, và bạn ấy còn có rất nhiều trứng nữa.')])

sp3 = odd_task(U, 114, [
    ('B', "The message is different. You send it to another person. The other pictures all show the weather. Here it's windy, here it's snowing and here it's raining.", 'Tin nhắn khác loại. Em gửi nó cho người khác. Các tranh còn lại đều nói về thời tiết: trời có gió, trời có tuyết và trời mưa.'),
    ('D', "The cup is different. It's a thing from the kitchen. You drink from a cup. A parrot, a fly and a bat are all things that can fly.", 'Cái tách khác loại. Nó là đồ dùng trong bếp, dùng để uống. Vẹt, ruồi và dơi đều biết bay.'),
    ('D', 'The mountain is different. A road, a shopping centre and a square are places in a town or city. A mountain is in the countryside.', 'Ngọn núi khác loại. Con đường, trung tâm mua sắm và quảng trường là những nơi trong thị trấn hoặc thành phố. Núi ở vùng quê.')],
    ('B', "The scarf is different. Pasta, salad and cheese are all food. You eat them. You don't eat a scarf. You wear it.", 'Khăn quàng khác loại. Mì Ý, sa-lát và phô mai là đồ ăn. Em không ăn khăn quàng, em quàng nó.'))

sp4 = section('open_answer', "Part 4. Let's talk about your family.", 'Nghe câu hỏi (bấm loa) rồi trả lời về gia đình của con.', [
    dict(id='t1', question='Do you have brothers or sisters?', speak='Do you have brothers or sisters?', translation='Con có anh chị em không?', hint='Yes, I have … / No, I don\'t.', sampleAnswer='Yes, I have two brothers.', explanation='Có, con có hai anh em trai.'),
    dict(id='t2', question='Who is the oldest person in your family?', speak='Who is the oldest person in your family?', translation='Ai lớn tuổi nhất trong gia đình con?', hint='My grandmother / grandfather. She / He is …', sampleAnswer='My grandmother. She is 80.', explanation='Bà của con. Bà 80 tuổi.'),
    dict(id='t3', question='What do you like to do at the weekends with your family?', speak='What do you like to do at the weekends with your family?', translation='Cuối tuần con thích làm gì cùng gia đình?', hint='We go fishing / sailing / shopping …', sampleAnswer='We go shopping.', explanation='Nhà con đi mua sắm.'),
    dict(id='t4', question="What is your mum's name?", speak="What is your mum's name?", translation='Mẹ con tên là gì?', hint="It's …", sampleAnswer="It's Mary.", explanation='Mẹ con tên là Mary.')])

O = {i: f'{URL}/u{U}/s3_{i}.webp' for i in range(16)}
voc_s = [
    W('wind', 'gió', '/wɪnd/', 'n.', O[13], "Here it's windy.", 'Ở đây trời có gió.'),
    W('message', 'tin nhắn', '/ˈmesɪdʒ/', 'n.', O[9], 'You send a message to another person.', 'Em gửi tin nhắn cho người khác.'),
    W('snow', 'tuyết', '/snəʊ/', 'n.', O[5], "Here it's snowing.", 'Ở đây trời có tuyết.'),
    W('rain', 'mưa', '/reɪn/', 'n.', O[1], "Here it's raining.", 'Ở đây trời đang mưa.'),
    W('parrot', 'con vẹt', '/ˈpærət/', 'n.', O[14], 'A parrot can fly.', 'Con vẹt biết bay.', 'A2'),
    W('fly', 'con ruồi', '/flaɪ/', 'n.', O[10], 'A fly can fly.', 'Con ruồi biết bay.', 'A2'),
    W('bat', 'con dơi', '/bæt/', 'n.', O[6], 'A bat can fly.', 'Con dơi biết bay.', 'A2'),
    W('cup', 'cái tách, cốc', '/kʌp/', 'n.', O[2], 'You drink from a cup.', 'Em uống bằng tách.'),
    W('road', 'con đường', '/rəʊd/', 'n.', O[15], 'There is a road in the city.', 'Có một con đường trong thành phố.'),
    W('shopping centre', 'trung tâm mua sắm', '/ˈʃɒpɪŋ sentə/', 'n.', O[11], 'A shopping centre is a place in a town or city.', 'Trung tâm mua sắm là một nơi trong thị trấn hoặc thành phố.', 'A2'),
    W('square', 'quảng trường', '/skweə/', 'n.', O[7], 'A square is a place in a town or city.', 'Quảng trường là một nơi trong thị trấn hoặc thành phố.', 'A2'),
    W('mountain', 'ngọn núi', '/ˈmaʊntən/', 'n.', O[3], 'A mountain is in the countryside.', 'Núi ở vùng quê.'),
    W('pasta', 'mì Ý, nui', '/ˈpæstə/', 'n.', O[12], 'Pasta is food.', 'Mì Ý là đồ ăn.', 'A2'),
    W('scarf', 'khăn quàng cổ', '/skɑːf/', 'n.', O[8], 'You wear a scarf.', 'Em quàng khăn.', 'A2'),
    W('cheese', 'phô mai', '/tʃiːz/', 'n.', O[4], 'Cheese is food.', 'Phô mai là đồ ăn.', 'A2'),
    W('salad', 'sa-lát, rau trộn', '/ˈsæləd/', 'n.', O[0], 'Salad is food.', 'Sa-lát là đồ ăn.', 'A2')]
speaking = lesson('Unit 4 – Speaking (Nói)', 'Tìm điểm khác nhau, kể chuyện theo tranh, chọn tranh khác loại, nói về gia đình', st[3],
                  [('Words in the pictures – Từ vựng trong tranh', voc_s)], [sp1, sp2, sp3, sp4])

LESSONS = [listening, reading, speaking]
