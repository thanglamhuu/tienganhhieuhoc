from mv import *

U = 2

# ================= LISTENING =================
L1 = """
Man: What have you got there, Zoe? || Cháu có gì đấy, Zoe?
Girl: Hi, Mr Friday. Look—it's a photo of my sister's dance class. Her name's Mary. || Cháu chào chú Friday. Chú xem này, đây là ảnh lớp nhảy của em gái cháu. Em ấy tên là Mary.
Man: Which one is she? || Em cháu là bạn nào?
Girl: She's the one wearing a white skirt. || Em ấy là bạn mặc chân váy trắng ạ.
Man: Oh, yes. And she's dancing with a tall boy. || À, chú thấy rồi. Em ấy đang nhảy với một bạn trai cao.
Girl: Yes. She's very good, you know. || Vâng. Em ấy nhảy giỏi lắm chú ạ.
# One
Man: Who's the woman playing the piano? In the red dress. || Cô đang chơi đàn piano là ai thế? Cô mặc váy đỏ ấy.
Girl: That's Jane. She plays music when the children dance. || Đó là cô Jane. Cô ấy chơi nhạc khi các bạn nhảy.
Man: Why is she laughing? || Sao cô ấy lại cười?
Girl: Because she's always happy. || Vì lúc nào cô ấy cũng vui ạ.
# Two
Man: That blond boy is asking a girl to dance. || Cậu bé tóc vàng kia đang mời một bạn gái nhảy.
Girl: You mean the one in the blue sweater? || Chú nói bạn mặc áo len màu xanh dương ạ?
Man: That's right. || Đúng rồi.
Girl: His name's Matt. He never speaks; he's very quiet. || Bạn ấy tên là Matt. Bạn ấy chẳng bao giờ nói gì, bạn ấy ít nói lắm.
Man: Oh, that's why the girl is so surprised! || À, thảo nào bạn gái kia ngạc nhiên thế!
Girl: Yes. || Vâng ạ.
# Three
Man: I think I know that girl. With the long black hair. || Chú nghĩ chú biết bạn gái kia. Bạn có mái tóc đen dài ấy.
Girl: The one dancing with the thin boy? || Bạn đang nhảy với bạn trai gầy ạ?
Man: Yes. She's called Sam. || Ừ. Bạn ấy tên là Sam.
Girl: Her hair is beautiful. || Tóc bạn ấy đẹp quá.
Man: Yes, it is. She's my friend's daughter. || Ừ, đẹp thật. Bạn ấy là con gái của bạn chú.
# Four
Man: Is that the dance teacher? || Kia có phải cô giáo dạy nhảy không?
Girl: The woman who's holding the box of hats? || Cô đang ôm hộp mũ ạ?
Man: Yes. || Ừ.
Girl: Yes, that's her—her name's Sally. || Vâng, đúng cô ấy ạ. Cô ấy tên là Sally.
Man: Why does she have so many hats? || Sao cô ấy có nhiều mũ thế?
Girl: Oh, they're for the children. Sometimes they dress up to dance. || À, mũ dành cho các bạn nhỏ ạ. Đôi khi các bạn hóa trang để nhảy.
# Five
Girl: And see that woman? || Chú có thấy cô kia không ạ?
Man: Where? || Ở đâu?
Girl: Near the piano. She's videoing the children. || Gần cây đàn piano ạ. Cô ấy đang quay phim các bạn.
Man: Oh yes. || À, thấy rồi.
Girl: That's Matt's mum. She's called Julia. She comes to every lesson. || Đó là mẹ của Matt. Cô ấy tên là Julia. Buổi học nào cô ấy cũng đến.
Man: Well, I think everyone enjoys that class! || Chú thấy ai cũng thích lớp học đó!
"""
part1 = label_task(U, 23, 0, (0.5, 2, 0.5, 0.5), ['Sally', 'Julia', 'Sam', 'Mary', 'Matt', 'Jane', 'Charlie'], [
    (72.8, 57.6, 'Mary', "She's wearing a white skirt and dancing with a tall boy.\nBạn mặc chân váy trắng, đang nhảy với bạn trai cao.", 'VD'),
    (89.6, 96.6, 'Jane', 'the woman playing the piano, in the red dress = cô mặc váy đỏ đang chơi đàn piano.'),
    (8.4, 93.7, 'Matt', 'the blond boy in the blue sweater = bạn trai tóc vàng mặc áo len xanh dương, đang mời bạn gái nhảy.'),
    (54, 38.8, 'Sam', 'long black hair, dancing with the thin boy = tóc đen dài, đang nhảy với bạn trai gầy.'),
    (12.4, 66.3, 'Sally', "the woman who's holding the box of hats = cô giáo đang ôm hộp mũ."),
    (53, 82.6, 'Julia', "near the piano, videoing the children = đứng gần đàn piano, đang quay phim các bạn."),
    (36.1, 40, '', ''), (88.6, 54.6, '', ''), (25.7, 95.1, '', '')], L1)

L2 = """
Woman: Everyone get on the boat, please. We're going to the island now. || Mời cả lớp lên thuyền. Bây giờ chúng ta đi ra đảo nhé.
Girl: Going on a trip is so exciting, Miss Wall! || Được đi chơi xa thích quá, cô Wall ơi!
Woman: Yes, it is. Do you like going by boat? || Ừ, thích thật. Em có thích đi thuyền không?
Girl: Yes, I love sailing—and boats! || Có ạ, em rất thích đi biển và thích cả thuyền nữa!
# One
Girl: What's the island called, Miss? || Hòn đảo tên là gì ạ, cô?
Woman: Bat Island. || Đảo Bat.
Girl: Pardon? What Island? || Cô nói lại được không ạ? Đảo gì ạ?
Woman: Bat. B-A-T—because a lot of them live there. || Bat. B-A-T, vì có rất nhiều dơi sống ở đó.
Girl: Oh! || Ồ!
# Two
Girl: Are there many kinds of animals on the island? || Trên đảo có nhiều loài vật không ạ?
Woman: Well, this book says 27 kinds of birds live on it. || Quyển sách này viết là có 27 loài chim sống trên đảo.
Girl: Twenty-seven different kinds? || Hai mươi bảy loài khác nhau ạ?
Woman: Yes. That means we can see hundreds of birds when we're there. || Ừ. Vậy là khi đến đó chúng ta có thể thấy hàng trăm con chim.
# Three
Girl: Are there any rabbits? || Có con thỏ nào không ạ?
Woman: Yes. || Có.
Girl: Can we play with them? || Chúng em chơi với thỏ được không ạ?
Woman: No, you can't. But you can take photos of them. || Không được. Nhưng các em có thể chụp ảnh chúng.
Girl: OK. I've got my new camera with me. It takes brilliant photos! || Vâng ạ. Em có mang máy ảnh mới. Máy chụp đẹp lắm ạ!
# Four
Girl: Can we go swimming, Miss Wall? || Chúng em đi bơi được không, cô Wall?
Woman: No! The water's too cold now. But we can watch the dolphins swimming. || Không! Bây giờ nước lạnh quá. Nhưng chúng ta có thể ngắm cá heo bơi.
Girl: Dolphins? Where? || Cá heo ạ? Ở đâu ạ?
Woman: At the beach. || Ở bãi biển.
Girl: Cool! I really want to go to the beach now! || Tuyệt quá! Em muốn ra bãi biển ngay bây giờ!
# Five
Girl: What about lunch? When can we eat? || Còn bữa trưa thì sao ạ? Khi nào chúng em được ăn?
Woman: Well, we can't eat on the island. || Chúng ta không được ăn trên đảo.
Girl: Oh, no! || Ôi, không!
Woman: Don't worry. We can go to the park for a picnic when we come back. We've got sandwiches and salad for everyone. || Đừng lo. Khi về chúng ta có thể ra công viên ăn dã ngoại. Có bánh mì kẹp và sa-lát cho cả lớp.
Girl: Great! Sandwiches and salad! My favourite! || Hay quá! Bánh mì kẹp và sa-lát! Món em thích nhất!
"""
part2 = gaps('Part 2. Listen and write.', '**Going to the island**\n\nNghe rồi viết một từ hoặc một số vào mỗi chỗ trống.\n\n*Ví dụ: Going to the island today by: **boat***', [
    ('Name of island: [gap]', [(['Bat', 'Bat Island'], 'Cô đánh vần B-A-T. Bat: con dơi.')], 'Nghe cô đánh vần từng chữ cái.', 'Tên hòn đảo'),
    ('Number of different kinds of birds: [gap]', [(['27', 'twenty-seven', 'twenty seven'], '27 kinds of birds live on it: có 27 loài chim. "Hundreds" (hàng trăm) là số con chim, không phải số loài.')], 'Câu trả lời là một con số.', 'Số loài chim khác nhau'),
    ('Can take photos of: [gap]', [(['rabbits', 'the rabbits'], 'Các bạn không được chơi với thỏ (rabbits), nhưng được chụp ảnh chúng.')], 'Con vật này có tai dài.', 'Có thể chụp ảnh con gì'),
    ('See dolphins from the: [gap]', [(['beach'], 'Dolphins? Where? – At the beach: ở bãi biển.')], 'Nơi này có cát và sóng.', 'Ngắm cá heo từ đâu'),
    ('Food at the picnic: [gap] and salad', [(['sandwiches', 'sandwich'], "We've got sandwiches and salad: có bánh mì kẹp và sa-lát.")], 'Món này làm từ bánh mì. Nhớ viết số nhiều.', 'Đồ ăn dã ngoại')],
    imageUrl=pic(U, 'l2', 24, 0, (1, 0.9, 1, 71.4)), audioUrl=audio(U, 2), transcript=script(L2))

L3 = """
Man: I like the pasta in this café – what do you think, Zoe? || Chú thích món mì Ý ở quán này. Cháu thấy sao, Zoe?
Girl: It's nice, Uncle Jack ... but my Dad's is better. He makes the best pasta in the world—with tomato sauce and meatballs! And he puts lots of cheese in it, too. It's soooo good! || Ngon ạ, chú Jack... nhưng mì của bố cháu ngon hơn. Bố cháu nấu mì Ý ngon nhất thế giới, có sốt cà chua và thịt viên! Bố còn cho thật nhiều phô mai nữa. Ngon ơi là ngon!
# grandmother
Man: What about your grandmother? She cooks for you at the weekends. What does she make well? || Còn bà cháu thì sao? Cuối tuần bà hay nấu cho cháu ăn. Bà làm món gì ngon?
Girl: That's easy—cakes! She makes carrot cake on Saturdays, and on my birthday she makes the best chocolate cake. She always puts coconut in it, and when she adds white chocolate on top, it's fantastic. || Dễ quá, bánh ngọt ạ! Thứ Bảy bà làm bánh cà rốt, còn sinh nhật cháu thì bà làm bánh sô-cô-la ngon nhất. Bà luôn cho dừa vào bánh, và khi bà thêm sô-cô-la trắng lên trên thì tuyệt vời.
Man: You're right! || Cháu nói đúng!
# brother
Girl: You know, my brother can cook really well, too, Uncle Jack. || Chú Jack ơi, anh trai cháu cũng nấu ăn giỏi lắm đấy.
Man: No, I didn't know that. || Thế à, chú không biết đấy.
Girl: Everyone likes the salads he makes. He likes putting lots of different vegetables in them—tomatoes most of all! But I think his pancakes are the best. They're brilliant. || Ai cũng thích món sa-lát anh ấy làm. Anh ấy thích cho nhiều loại rau củ khác nhau, nhiều nhất là cà chua! Nhưng cháu thấy bánh kếp của anh ấy là ngon nhất. Tuyệt lắm ạ.
Man: Really? || Thật à?
# aunt
Man: Your Aunt Julia is a terrible cook. || Cô Julia của cháu nấu ăn dở lắm.
Girl: I know. She gave me some noodles last week. They were really bad ... I couldn't eat them. || Cháu biết ạ. Tuần trước cô cho cháu ăn mì. Dở lắm... cháu không ăn nổi.
Man: Oh no... || Ôi không...
Girl: But she makes fantastic milkshakes. Last week, she made me one with mangoes, ice cream and milk, and she put it in a tall glass. It was the best. || Nhưng cô làm sữa lắc tuyệt vời. Tuần trước cô làm cho cháu một cốc có xoài, kem và sữa, rồi rót vào một chiếc cốc cao. Ngon nhất luôn ạ.
# mum
Girl: When I'm hungry, Mum can cook very quickly. || Khi cháu đói, mẹ cháu nấu nhanh lắm.
Man: What does she make best? || Mẹ cháu nấu món gì ngon nhất?
Girl: Vegetable soup! I love it! She always puts carrots and onions in it and sometimes she adds potatoes, too. I often have a big bowl with some lemon juice for dinner. || Súp rau củ ạ! Cháu thích lắm! Mẹ luôn cho cà rốt và hành tây, đôi khi thêm cả khoai tây. Bữa tối cháu hay ăn một bát to với chút nước chanh.
# friend
Girl: And when we go on a picnic, my friend Eva brings the best food. || Còn khi chúng cháu đi dã ngoại, bạn Eva của cháu mang đồ ăn ngon nhất.
Man: Does she? || Thế à?
Girl: Yes. She makes the best—and the biggest—sandwiches! With bread, sauce, tomatoes and meat. I bring the drinks and some fruit. Last Saturday, we had a picnic in the park. We had fun all day. || Vâng. Bạn ấy làm bánh mì kẹp ngon nhất và to nhất! Có bánh mì, sốt, cà chua và thịt. Cháu mang đồ uống và ít trái cây. Thứ Bảy vừa rồi chúng cháu đi dã ngoại ở công viên. Chúng cháu chơi vui cả ngày.
Man: It's great to know lots of people who can cook so well! || Quen nhiều người nấu ăn giỏi như vậy thì thích thật!
"""
people = [('her father', 'D', 'He makes the best pasta in the world: bố nấu mì Ý ngon nhất.'),
          ('her mum', 'A', 'Vegetable soup! Súp rau củ có cà rốt, hành tây và ăn cùng nước chanh.'),
          ('her grandmother', 'G', 'Bà làm bánh sô-cô-la có dừa, bên trên có sô-cô-la trắng (chocolate cake, coconut, white chocolate on top).'),
          ('her brother', 'C', 'I think his pancakes are the best: bánh kếp là ngon nhất. Sa-lát (salads) ai cũng thích nhưng Zoe không nói là ngon nhất.'),
          ('her aunt', 'F', 'She makes fantastic milkshakes: sữa lắc xoài trong cốc cao. Món mì (noodles) của cô thì rất dở.'),
          ('her friend', 'H', 'She makes the best sandwiches: Eva làm bánh mì kẹp ngon nhất.')]
Lp = {n: pic(U, 'l3_' + n.split()[-1], 25, i, (2, 2, 2, 2)) for i, (n, _, _) in enumerate(people)}
Lo = [pic(U, f'l3_{c}', 26, i, (1.5, 3, 1.5, 3)) for i, c in enumerate('ABCDEFGH')]
part3 = section('picture_match', 'Part 3. Listen and write a letter in each box.',
                '**Zoe is telling Uncle Jack about the people she knows and the food or drinks they make. What does each person make best?**\n\nZoe kể cho chú Jack nghe về những người bạn ấy quen và món ăn, đồ uống họ làm. Nghe rồi chạm vào từng người và chọn món mà người đó làm ngon nhất.',
                [dict(id=n.split()[-1], question=n, imageUrl=Lp[n], answer=a, explanation=e, **({'isExample': True} if n == 'her father' else {})) for n, a, e in people],
                pictureOptions=[dict(id=c, imageUrl=Lo[i]) for i, c in enumerate('ABCDEFGH')], audioUrl=audio(U, 3), transcript=script(L3))

L4 = """
# Which was the best cake at the party?
Girl: My parents had a party last week. || Tuần trước bố mẹ tớ tổ chức tiệc.
Boy: Cool! Did you have a cake? || Hay quá! Nhà cậu có bánh ngọt không?
Girl: Oh, we had three! A pear cake, a lime cake— || Ồ, có tận ba cái! Bánh lê, bánh chanh xanh...
Boy: A lime cake? || Bánh chanh xanh á?
Girl: Yes, it was very good. But I liked the coconut cake best. || Ừ, ngon lắm. Nhưng tớ thích bánh dừa nhất.
# One. Who is Mrs Grey's granddaughter?
Man: Are you enjoying the game, Mrs Grey? || Bà xem trận đấu có vui không, bà Grey?
Woman: Yes, thank you. That's my granddaughter, Daisy—with the long hair. || Vui lắm, cảm ơn anh. Kia là cháu gái tôi, Daisy, con bé tóc dài ấy.
Man: The girl holding the bat? || Cô bé đang cầm gậy ạ?
Woman: No. Her hair is curly. Daisy's hair is straight. || Không. Bạn ấy tóc xoăn. Tóc Daisy thẳng cơ.
Man: Oh, yes! She's pretty. || À, tôi thấy rồi! Cô bé xinh quá.
# Two. How does Pat's dad go to work?
Man: What does your dad do, Pat? || Bố cháu làm nghề gì, Pat?
Boy: He fixes cars. But he doesn't drive to work. || Bố cháu sửa ô tô ạ. Nhưng bố không lái xe đi làm.
Man: Oh? Does he take the bus? || Ồ? Bố cháu đi xe buýt à?
Boy: No. Buses are slow because the roads are always busy in the morning. He goes by train. || Không ạ. Xe buýt chậm lắm vì buổi sáng đường luôn đông. Bố cháu đi tàu hỏa.
Man: You're right. That's the best. || Cháu nói đúng. Đi tàu là tốt nhất.
# Three. Which swimsuit does Sally choose?
Woman: Sally, come on! Please choose a swimsuit! || Sally, nhanh lên con! Con chọn một bộ đồ bơi đi!
Girl: I don't know, Mum... I like the one with the dolphin on it. || Con không biết nữa, mẹ ơi... Con thích bộ có hình cá heo.
Woman: OK, then. || Được, vậy lấy bộ đó nhé.
Girl: No ... let's get this one. I don't like sharks—whales are cool! || Không... mình lấy bộ này đi mẹ. Con không thích cá mập, cá voi mới tuyệt!
Woman: Great! || Tốt quá!
# Four. Where did Jim's grandmother move?
Boy: My grandma moved last week! || Tuần trước bà tớ chuyển nhà!
Girl: Oh, did she get the house near the bus station? || Ồ, bà cậu mua ngôi nhà gần bến xe buýt à?
Boy: No, it had a lot of stairs. She can't climb them. || Không, nhà đó nhiều cầu thang lắm. Bà tớ không leo được.
Girl: The one near the hospital was nice. || Ngôi nhà gần bệnh viện cũng đẹp mà.
Boy: Yes, but she found a better one—with a nice big balcony. Next to the library. || Ừ, nhưng bà tìm được nhà tốt hơn, có ban công to đẹp. Ngay cạnh thư viện.
# Five. What is Lily's favourite sport?
Girl: Let's watch some sport on TV. || Mình xem thể thao trên ti vi đi.
Boy: What's on? Badminton? || Đang chiếu gì thế? Cầu lông à?
Girl: Yes. It's not my favourite, but I like it. || Ừ. Không phải môn tớ thích nhất, nhưng tớ cũng thích.
Boy: My favourite is tennis. || Tớ thích quần vợt nhất.
Girl: Mine too. It was hockey, but it changed. || Tớ cũng thế. Trước đây là khúc côn cầu, nhưng giờ khác rồi.
"""
def tick(qs):
    out = []
    for k, (page, first, q, vi, key, why) in enumerate(qs):
        out.append(dict(id=f'k{k}', question=q, translation=vi, answer=key, explanation=why,
                        pictureOptions=[dict(id=c, imageUrl=pic(U, f'l4_{k}{c}', page, first + i, (2, 2, 2, 2))) for i, c in enumerate('ABC')],
                        **({'isExample': True} if k == 0 else {})))
    return out
part4 = section('picture_choice', 'Part 4. Listen and tick the box.', 'Nghe từng đoạn hội thoại rồi chọn tranh đúng.', tick([
    (27, 0, 'Which was the best cake at the party?', 'Bánh nào ngon nhất ở bữa tiệc?', 'B', ''),
    (27, 3, "Who is Mrs Grey's granddaughter?", 'Ai là cháu gái của bà Grey?', 'B', "Daisy's hair is long and straight: tóc Daisy dài và thẳng. Bạn cầm gậy có tóc xoăn nên không phải Daisy."),
    (27, 6, "How does Pat's dad go to work?", 'Bố của Pat đi làm bằng gì?', 'A', 'He goes by train: đi bằng tàu hỏa. Bố không lái ô tô, cũng không đi xe buýt vì xe buýt chậm.'),
    (28, 0, 'Which swimsuit does Sally choose?', 'Sally chọn bộ đồ bơi nào?', 'A', "Whales are cool! Sally chọn bộ có hình cá voi. Lúc đầu bạn ấy thích cá heo nhưng đã đổi ý, còn cá mập thì bạn ấy không thích."),
    (28, 3, "Where did Jim's grandmother move?", 'Bà của Jim chuyển đến đâu?', 'C', 'with a nice big balcony, next to the library: nhà có ban công to, ở cạnh thư viện.'),
    (28, 6, "What is Lily's favourite sport?", 'Lily thích môn thể thao nào nhất?', 'A', '"My favourite is tennis." – "Mine too." Lily cũng thích quần vợt nhất. Khúc côn cầu là môn bạn ấy thích trước đây.')]),
    audioUrl=audio(U, 4), transcript=script(L4))

L5 = """
Woman: How about colouring this picture? It's a beautiful day at the beach. || Con tô màu bức tranh này nhé? Một ngày đẹp trời ở bãi biển.
Boy: Yes, I've got my pencils here. || Vâng, con có bút chì màu đây rồi.
Woman: There's a ball on the sand beside the boy. Colour that, please. || Có một quả bóng trên cát, cạnh bạn trai. Con tô quả bóng đó nhé.
Boy: OK. || Vâng ạ.
Woman: Make it green. || Con tô màu xanh lá cây.
# One
Woman: I'd like you to colour the towel now. || Bây giờ con tô chiếc khăn tắm nhé.
Boy: Which one? There are two. || Chiếc nào ạ? Có hai chiếc.
Woman: The one with the dolphin on it. Colour it yellow, please. || Chiếc có hình cá heo. Con tô màu vàng nhé.
Boy: Great! || Hay quá!
# Two
Boy: Can I colour a boat now? || Giờ con tô một chiếc thuyền được không ạ?
Woman: All right. Colour the one near the beach. || Được. Con tô chiếc ở gần bãi biển.
Boy: I'd like to make it purple, please. || Con muốn tô màu tím ạ.
Woman: Yes, that's a very nice colour. || Ừ, màu đó rất đẹp.
Boy: I've got a toy boat like that at home! || Ở nhà con có một chiếc thuyền đồ chơi giống thế!
# Three
Boy: Shall I do some writing? || Con viết chữ nhé?
Woman: Good idea! Write the word 'Star' on the boat. || Ý hay đấy! Con viết từ "Star" lên thuyền.
Boy: Which boat? || Thuyền nào ạ?
Woman: The big one, sailing out to sea. || Chiếc to, đang chạy ra khơi.
Boy: OK. || Vâng ạ.
# Four
Boy: The man has a really nice baseball cap. || Chú kia có chiếc mũ lưỡi trai đẹp thật.
Woman: Yes, but I'd like you to colour a bird now. || Ừ, nhưng bây giờ con tô một con chim nhé.
Boy: The one above the man's head? || Con ở trên đầu chú ấy ạ?
Woman: No, the one standing on the sand. Make it red. || Không, con đang đứng trên cát. Con tô màu đỏ.
Boy: OK. I'm doing that now. || Vâng. Con đang tô đây ạ.
# Five
Woman: And now colour the coconut. || Bây giờ con tô quả dừa.
Boy: Where? Oh, yes, next to the ball. Can I make it pink? || Ở đâu ạ? À, cạnh quả bóng. Con tô màu hồng được không ạ?
Woman: That's funny, but no. Colour it brown. || Nghe vui đấy, nhưng không. Con tô màu nâu nhé.
Boy: OK ... || Vâng ạ...
Woman: Good work! Well done! || Con làm tốt lắm! Giỏi quá!
"""
part5 = colour_task(U, 29, 0, [
    dict(isExample=True, answer='green', x=57.7, y=71.3, r=5, explanation=''),
    dict(answer='yellow', x=29, y=79.5, r=11, areas=[[(21.6,72.4),(25,72.1),(28,72.4),(31,73),(34.8,73.5),(35.6,74),(35.3,74.5),(35.9,76.3),(37,76.7),(38,78.5),(40,82),(41.3,84.3),(42.4,85.1),(41,85.5),(38,85.9),(36.6,85.8),(35.5,84.8),(34.3,85.3),(31,85.6),(27,86),(20,86.2),(17.7,85.9),(17.1,83.5),(17.5,80.5),(19.2,77.5),(20.8,74.7)]], explanation='the towel with the dolphin on it: chiếc khăn tắm có hình cá heo.'),
    dict(answer='purple', x=24.5, y=57.8, r=9.5, areas=[[(14.1,56.5),(15.9,54.9),(17.9,53.6),(17.5,53.1),(17.8,52.5),(18.2,51.8),(18.8,51.7),(19.1,52.3),(20,52.8),(20.3,53.4),(22.6,54),(24.8,55.1),(26.4,55.9),(27.2,55.6),(27.5,56.3),(28.7,56.6),(28.4,55.4),(31,55.2),(34.2,55.7),(34.8,56.1),(34,58),(33,59),(31.3,60.2),(30,60.7),(27,61),(25.5,60.7),(23,61.2),(21,61.5),(19.3,61.3),(18,60.8),(16.9,61),(15.5,59)]], explanation='the boat near the beach: chiếc thuyền nhỏ ở gần bãi biển.'),
    dict(kind='write', answer='STAR', acceptedAnswers=['star'], x=72, y=41.3, explanation="Write the word 'Star' on the big boat, sailing out to sea: viết lên chiếc thuyền to đang chạy ra khơi."),
    dict(answer='red', x=53, y=87.8, r=5.5, areas=[[(48.9,83.1),(50,83.4),(51,83.8),(52,84.7),(52.8,85.8),(53.7,86.8),(53.3,87.4),(52.5,88.1),(52.5,88.5),(53.1,88.6),(54,88.4),(55,88.9),(55.4,89.3),(55.6,88.2),(56,87.3),(56.5,87.4),(56.5,88.2),(57.2,87.9),(57.5,88.3),(57.3,88.9),(58.1,89),(58.2,89.4),(57.5,89.8),(56,89.9),(56.1,91),(55,91),(54.2,91.4),(53.5,91.3),(53,91.1),(52,91.2),(51,90.8),(50.2,90.1),(50,89.4),(50.3,88.9),(51,88.5),(50.5,88.1),(49.5,88),(48.8,87.4),(48.7,87),(49.1,86.2),(49.2,85.1),(48.3,85.2),(48.8,84.3),(49.2,83.8)]], explanation='the bird standing on the sand: con chim đang đứng trên cát, không phải con đang bay.'),
    dict(answer='brown', x=67.5, y=71.7, r=4.7, areas=[[(63.4,72.3),(63.6,71.5),(64.3,70.6),(65.2,69.9),(66.6,69.5),(68.5,69.4),(70,70),(71.2,70.7),(71.6,71),(71.5,71.8),(70.8,72.7),(70,73.3),(68.5,73.8),(67,74),(65.9,73.7),(64.8,73.2)]], explanation='the coconut next to the ball: quả dừa ở cạnh quả bóng.'),
], L5)

W = word
voc_people = [
    W('father', 'bố', '/ˈfɑːðə/', 'n.', Lp['her father'], 'Her father makes the best pasta.', 'Bố bạn ấy nấu mì Ý ngon nhất.'),
    W('mum', 'mẹ', '/mʌm/', 'n.', Lp['her mum'], 'Mum can cook very quickly.', 'Mẹ nấu ăn rất nhanh.'),
    W('grandmother', 'bà', '/ˈɡrænmʌðə/', 'n.', Lp['her grandmother'], 'Her grandmother makes cakes.', 'Bà của bạn ấy làm bánh ngọt.'),
    W('brother', 'anh trai, em trai', '/ˈbrʌðə/', 'n.', Lp['her brother'], 'My brother can cook really well.', 'Anh trai cháu nấu ăn rất giỏi.'),
    W('aunt', 'cô, dì, bác gái', '/ɑːnt/', 'n.', Lp['her aunt'], 'Your Aunt Julia is a terrible cook.', 'Cô Julia của cháu nấu ăn dở lắm.'),
    W('friend', 'bạn bè', '/frend/', 'n.', Lp['her friend'], 'My friend Eva brings the best food.', 'Bạn Eva của cháu mang đồ ăn ngon nhất.')]
voc_food = [
    W('vegetable soup', 'súp rau củ', '/ˈvedʒtəbl suːp/', 'n.', Lo[0], 'Vegetable soup! I love it!', 'Súp rau củ! Cháu thích lắm!'),
    W('noodles', 'mì sợi', '/ˈnuːdlz/', 'n.', Lo[1], 'She gave me some noodles last week.', 'Tuần trước cô cho cháu ăn mì.'),
    W('pancakes', 'bánh kếp', '/ˈpænkeɪks/', 'n.', Lo[2], 'I think his pancakes are the best.', 'Cháu thấy bánh kếp của anh ấy là ngon nhất.', 'A2'),
    W('pasta', 'mì Ý, nui', '/ˈpæstə/', 'n.', Lo[3], 'I like the pasta in this café.', 'Chú thích món mì Ý ở quán này.', 'A2'),
    W('salad', 'sa-lát, rau trộn', '/ˈsæləd/', 'n.', Lo[4], 'Everyone likes the salads he makes.', 'Ai cũng thích món sa-lát anh ấy làm.', 'A2'),
    W('milkshake', 'sữa lắc', '/ˈmɪlkʃeɪk/', 'n.', Lo[5], 'She makes fantastic milkshakes.', 'Cô làm sữa lắc tuyệt vời.', 'A2'),
    W('chocolate cake', 'bánh sô-cô-la', '/ˌtʃɒklət ˈkeɪk/', 'n.', Lo[6], 'She makes the best chocolate cake.', 'Bà làm bánh sô-cô-la ngon nhất.'),
    W('sandwich', 'bánh mì kẹp', '/ˈsænwɪdʒ/', 'n.', Lo[7], 'She makes the biggest sandwiches.', 'Bạn ấy làm bánh mì kẹp to nhất.')]
listening = lesson('Unit 2 – Listening (Nghe)', 'Lớp học nhảy, chuyến đi ra đảo, món ngon của cả nhà, một ngày ở bãi biển', pic(U, 'thumb_l', 24, 0, (10, 7, 40, 74)),
                   [('People – Mọi người', voc_people), ('Food and drinks – Đồ ăn, đồ uống', voc_food)], [part1, part2, part3, part4, part5])

# ================= READING & WRITING =================
names1 = ['a basement', 'the jungle', 'tea', 'a puppy', 'a sandwich', 'CDs', 'a market', 'homework']
R1 = {n: pic(U, 'r1_' + n.split()[-1].lower(), 30, i, (14 if i == 0 else 2, 2, 2, 20.5)) for i, n in enumerate(names1)}
rw1 = section('picture_match', 'Part 1. Look and read. Choose the correct words.', 'Đọc từng câu, rồi chạm vào tranh có từ đúng. Bấm loa để nghe từ.', [
    dict(id='vd', isExample=True, question='You do this after school to help you learn.', translation='Em làm việc này sau giờ học để học tốt hơn.', answer='H', explanation=''),
    dict(question='This very young pet has four legs and a tail.', translation='Con vật nuôi còn rất nhỏ này có bốn chân và một cái đuôi.', hint='Từ "pet" là vật nuôi trong nhà.', answer='D', explanation='a puppy: chó con. "very young pet" là con vật nuôi còn bé. Khỉ trong tranh rừng không phải vật nuôi.'),
    dict(question='You can listen to these and dance to the music.', translation='Em có thể nghe những thứ này và nhảy theo nhạc.', hint='"these" cho biết từ cần tìm ở số nhiều.', answer='F', explanation='CDs: đĩa CD. "these" đi với danh từ số nhiều.'),
    dict(question='Some people drink this with milk and sugar.', translation='Một số người uống thứ này với sữa và đường.', hint='Tìm một loại đồ uống.', answer='C', explanation='tea: trà. Trong các tranh chỉ có trà là đồ uống.'),
    dict(question='This is a part of a house where you put the things you do not need often.', translation='Đây là một phần của ngôi nhà, nơi em cất những thứ không hay dùng đến.', hint='Nơi này nằm ở dưới cùng của ngôi nhà.', answer='A', explanation='a basement: tầng hầm. "a part of a house" = một phần của ngôi nhà.'),
    dict(question='This is where you go to buy fruit and vegetables.', translation='Đây là nơi em đến để mua trái cây và rau củ.', hint='Nơi này có nhiều người bán hàng.', answer='G', explanation='a market: chợ. "where you go to buy" = nơi em đến để mua.')],
    pictureOptions=[dict(id='ABCDEFGH'[i], imageUrl=R1[n], text=n) for i, n in enumerate(names1)])

rw2 = mcq('Part 2. Read the text and choose the best answer.', 'Zoe đang nói chuyện với May. Chọn câu trả lời đúng nhất của May.\n\n*Ví dụ: **Zoe:** Hi May, do you want to sit here for lunch? – **May:** Hi, Zoe. Yes, thank you.*', [
    ("Zoe: It's hot today. Would you like some fruit juice?", ['Yes, I do.', 'Yes, I did.', 'Yes, please.'], 'C', '"Would you like…?" là lời mời. Nhận lời lịch sự thì nói "Yes, please."', 'Đây là lời mời uống nước.', 'Hôm nay nóng quá. Cậu uống nước trái cây không?'),
    ("Zoe: Let's go to the beach after school!", ['We are here.', 'What a good idea!', "Oh, it's not there."], 'B', '"Let\'s…" là lời rủ. Đáp lại: "What a good idea!" = Ý hay quá!', 'Zoe đang rủ May đi chơi.', 'Tan học mình ra bãi biển đi!'),
    ('Zoe: Have you got your swimsuit with you?', ['Yes, I had it last week.', "Yes, it's in my bag.", 'Yes, I had one at home.'], 'B', "Zoe hỏi bây giờ May có mang đồ bơi không. \"Yes, it's in my bag\" = Có, ở trong cặp tớ. Hai câu kia nói về quá khứ (had).", 'Zoe hỏi về lúc này, không hỏi về tuần trước.', 'Cậu có mang theo đồ bơi không?'),
    ('Zoe: Which bus goes to the beach?', ['Number thirty-two.', "Come on! Let's go!", 'We need a ticket.'], 'A', '"Which bus" hỏi xe buýt nào. Trả lời bằng số xe: "Number thirty-two" (xe số 32).', 'Các xe buýt khác nhau ở điểm gì?', 'Xe buýt nào đi ra bãi biển?'),
    ('Zoe: Would your sister like to come with us?', ["She didn't like it.", 'He would.', "Let's ask her."], 'C', '"Let\'s ask her" = Mình hỏi chị ấy đi. "sister" là nữ nên không dùng "He".', 'Từ "sister" chỉ bạn nữ. Câu hỏi nói về việc sắp tới.', 'Chị cậu có muốn đi cùng bọn mình không?'),
    ("Zoe: Let's phone our parents before we go.", ["No, I didn't tell them.", "No, they don't know.", "Oh, yes. We've got to tell them."], 'C', '"We\'ve got to tell them" = Mình phải nói với bố mẹ. Đây là câu đồng ý với ý kiến của Zoe.', 'May đồng ý với ý kiến của Zoe.', 'Mình gọi điện cho bố mẹ trước khi đi nhé.')],
    imageUrl=pic(U, 'r2', 32, 0, (0.5, 1, 0.5, 1)))

bank = ['surprised', 'angry', 'ate', 'building', 'stars', 'town centre', 'lift', 'weak', 'looking']
R3 = {n: pic(U, 'r3_' + n.replace(' ', '_'), 35, (x, y, 224, 127), (2, 2, 2, 2))
      for n, (x, y) in zip(bank, [(x, y) for y in (352, 557, 772) for x in (120, 397, 675)])}
rw3 = gaps('Part 3. Read the story. Choose a word from the box.', 'Đọc truyện, chạm vào một từ trong hộp rồi chạm vào chỗ trống. Có vài từ không dùng đến.', [
    ("My friend Charlie never goes to the library. So, I was surprised last Friday when he asked me where it was. 'It's in the [gap], near the square.", [(['town centre'], 'in the town centre, near the square: ở trung tâm thị trấn, gần quảng trường. Chỗ này cần một nơi chốn.')], '', ''),
    ("It's the big red [gap],' I said. He asked me to go with him and we rode our bikes there.\n\n", [(['building'], 'Sau "the big red" cần một danh từ. Thư viện là một tòa nhà (building).')], '', ''),
    ("'Wow! It's huge,' said Charlie when we went inside. 'This library is amazing,' he said when I showed him the computers in the back and the maps on the wall. Then, we started [gap] for books.", [(['looking'], 'started + V-ing. looking for books: tìm sách.')], '', ''),
    ("Charlie found one about aliens who live on the Moon and fly to the [gap]. 'This is a brilliant story,' he said.\n\n", [(['stars'], 'Người ngoài hành tinh bay đến các vì sao (stars).')], '', ''),
    ("Mrs Best, who works there, gave us a bag of sweets after Charlie chose the book he wanted. 'Those are for bringing a new person here', she said to me. Charlie and I [gap] them all on the ride home.", [(['ate'], '"them" là những chiếc kẹo (sweets). ate là quá khứ của eat: đã ăn.')], '', '')],
    bank=bank, bank_images=[R3[b] for b in bank], paragraph=True)
rw3b = mcq('Part 3 (câu 6). Now choose the best name for the story.', 'Chọn tên hay nhất cho câu chuyện ở trên.', [
    ('What is the best name for the story?', ["Charlie's bike", 'A trip to the library', 'Finding an alien'], 'B', 'Cả câu chuyện kể về lần hai bạn đi thư viện. Xe đạp chỉ được nhắc đến một chút, còn người ngoài hành tinh chỉ có trong sách.', 'Tên truyện phải nói được ý của cả câu chuyện.', 'Tên nào hay nhất cho câu chuyện?')])

rw4 = choice_text('Part 4. Read the text. Choose the right words.', '**Tigers** – Đọc bài về loài hổ và chọn từ đúng.\n\n*Ví dụ: Tigers are **very** big cats who live in the jungle or in forests.*', [
    'Tigers are very big cats who live in the jungle or in forests. They are the biggest of all the cats ',
    (['around', 'in', 'into'], 'in', 'the biggest … in the world: to nhất trên thế giới.'), ' the world.\n\nTigers are ',
    (['different', 'difference', 'difficult'], 'different', 'different from: khác với. "difference" là danh từ (sự khác nhau), "difficult" nghĩa là khó.'), ' from house cats and lions because they like to swim and play in water.\n\nThey often sit in rivers and lakes when the weather is ',
    (['cold', 'windy', 'hot'], 'hot', 'Trời nóng (hot) thì hổ xuống nước cho mát.'), '.\n\nBaby tigers live with their mother for about two years. She feeds them and teaches them ',
    (['often', 'never', 'how'], 'how', 'teach someone how to …: dạy ai cách làm gì. how to find food: cách tìm thức ăn.'), ' to find food.\n\nTigers can run very ',
    (['slowly', 'quickly', 'badly'], 'quickly', 'Hổ phải bắt con mồi nên chạy rất nhanh (quickly).'), ' because they need to catch the animals they eat. Tigers sometimes eat monkeys, crocodiles, snakes and lizards.'],
    imageUrl=pic(U, 'r4', 36, 1, (0.7, 1.5, 0.7, 2)))

S5 = [pic(U, f'r5_{i + 1}', 38 + i, 0, (0.7, 1.2, 0.7, 1.2)) for i in range(3)]
rw5 = gaps('Part 5. Read the story. Write some words to complete the sentences.', f'''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

### A visit to a farm

![Xuống xe buýt]({S5[0]})

Last Sunday Peter and his dad took the bus to go to a farm in the countryside. On the bus, they talked about things to do on the farm.

'I'd like to feed some animals—can we do that?' said Peter.

'I don't know. But you can ride a horse there,' his father said.

'Cool! I like horses!' Peter said. 'Oh, we're here, Dad. Let's go!'

![Ngã ngựa]({S5[1]})

At the farm, they saw many animals. There were ducks on the lake and lots of chickens in the fields. Then, Peter's father helped him get up on a horse.

'Be careful, Peter,' his father said.

'Don't worry, Dad!' said Peter.

Peter was very good at horse riding, but a chicken ran in front of the horse and it got frightened. The horse jumped back and Peter fell on the ground. He couldn't get up. His leg hurt.

![Mẹ đến đón]({S5[2]})

When Peter's father saw that his son couldn't walk, he phoned home. Peter's mother drove to the farm to pick them up, but Peter was very sad when he got in the car. His mum asked about his leg.

'It doesn't hurt a lot now, Mum,' Peter said.

'Good,' said his mother. 'Because that means you can come back on Friday and ride the horse again.'

'Hooray! You're the best parents in the world!' said Peter.

---

*Ví dụ: Peter and his father travelled **by bus** last Sunday. They went **outside** the city to a farm.*''', [
    ('Peter wanted to [gap] animals.', [(['feed some', 'feed the', 'feed'], "'I'd like to feed some animals': Peter muốn cho vài con vật ăn.")], 'Trên xe buýt, Peter nói bạn ấy muốn làm gì?', 'Peter muốn … con vật.'),
    ("Peter's dad told him he could [gap].", [(['ride a horse', 'ride horses', 'ride a horse there'], "'But you can ride a horse there': ở đó con có thể cưỡi ngựa.")], 'Bố nói ở trang trại Peter có thể làm gì?', 'Bố nói với Peter rằng bạn ấy có thể …'),
    ('When they went to the farm, they saw [gap] a lake.', [(['some ducks on', 'ducks on', 'the ducks on', 'many ducks on', 'some ducks in', 'ducks in'], 'There were ducks on the lake: có vịt trên hồ.')], 'Con vật nào ở trên hồ? Nhớ thêm từ "on".', 'Khi đến trang trại, họ thấy … một cái hồ.'),
    ('Peter [gap] a horse very well.', [(['could ride', 'can ride', 'rode'], 'Peter was very good at horse riding = Peter could ride a horse very well.')], '"was good at" nói cách khác là "could + động từ".', 'Peter … ngựa rất giỏi.'),
    ("Peter's horse was afraid of [gap].", [(['the chicken', 'a chicken'], 'a chicken ran in front of the horse and it got frightened: con gà chạy ra trước mặt làm ngựa sợ.')], 'Con gì chạy ra trước mặt con ngựa?', 'Con ngựa của Peter sợ …'),
    ("Peter's mum took [gap] to go to the farm.", [(['the car', 'her car', 'a car', 'their car'], "Peter's mother drove to the farm: mẹ lái ô tô đến trang trại.")], '"drove" là quá khứ của "drive".', 'Mẹ Peter đi bằng … đến trang trại.'),
    ('Peter can go [gap] at the farm again because his leg is better.', [(['horse riding', 'horse-riding', 'riding'], 'you can come back on Friday and ride the horse again: con có thể quay lại cưỡi ngựa. go horse riding: đi cưỡi ngựa.')], 'Sau "go" dùng động từ đuôi -ing.', 'Peter lại có thể đi … ở trang trại vì chân đã đỡ đau.')])

R6 = pic(U, 'r6', 41, 0, (0.5, 0.5, 0.5, 0.5))
def dots(*xs):
    return [x + d for x in xs for d in ('', '.')]
rw6 = gaps('Part 6. Look and read and write (câu 1–4).', "Nhìn tranh, hoàn thành câu và trả lời câu hỏi.\n\n*Ví dụ: Some ducks are swimming in the **lake**. – What's the girl eating? **a sandwich***", [
    ('The big brown dog is playing with a little [gap].', [(['puppy', 'dog', 'white puppy', 'white dog'], 'puppy: chó con.')], 'Con vật nhỏ màu trắng ở cạnh con chó nâu.', 'Con chó nâu to đang chơi với một … nhỏ.'),
    ('There is a rainbow in the [gap].', [(['sky', 'blue sky'], 'sky: bầu trời. Cầu vồng (rainbow) ở trên trời.')], 'Nhìn lên phía trên bức tranh.', 'Có một cầu vồng trên …'),
    ("What's the girl in the yellow dress doing? [gap]", [(dots("she's feeding the ducks", 'she is feeding the ducks', 'feeding the ducks', "she's looking at the ducks", 'she is looking at the ducks', 'looking at the ducks', "she's watching the ducks", 'she is watching the ducks', 'watching the ducks', "she's feeding ducks", 'she is feeding ducks', 'feeding ducks', "she's looking at ducks", 'she is looking at ducks', 'looking at ducks'), "She's feeding the ducks / She's looking at the ducks.")], 'Bắt đầu bằng "She\'s …ing". Trước mặt bạn ấy có mấy con vịt.', 'Bạn gái mặc váy vàng đang làm gì?'),
    ('Where is the boy with the baseball cap sitting? [gap]', [(dots('on the grass', "he's sitting on the grass", 'he is sitting on the grass', "he's on the grass", 'he is on the grass', 'on the ground', "he's sitting on the ground", 'he is sitting on the ground', "he's on the ground", 'he is on the ground', 'between two trees', 'between the trees', 'between the two trees', "he's sitting between two trees", 'he is sitting between two trees', "he's sitting between the trees", 'he is sitting between the trees', "he's between two trees", 'he is between two trees', 'on the grass between two trees', "he's sitting on the grass between two trees", 'he is sitting on the grass between two trees'), "He's sitting on the grass / on the ground / between two trees.")], 'Dùng "on the …" hoặc "between …".', 'Bạn trai đội mũ lưỡi trai đang ngồi ở đâu?')],
    imageUrl=R6)
rw6b = section('open_answer', 'Part 6 (câu 5–6). Now write two sentences about the picture.', 'Nhìn tranh ở trên và viết hai câu tiếng Anh. Viết xong thì bấm **Câu mẫu** để so sánh.', [
    dict(id='w5', question='Sentence 1', hint='The boy with the purple T-shirt is …', sampleAnswer='The boy with the purple T-shirt is asleep.', explanation='Bạn trai mặc áo phông tím đang ngủ.'),
    dict(id='w6', question='Sentence 2', hint='There are … birds …ing in the sky.', sampleAnswer='There are three birds flying in the sky.', explanation='Có ba con chim đang bay trên bầu trời.')])

voc_r1 = [
    W('basement', 'tầng hầm', '/ˈbeɪsmənt/', 'n.', R1['a basement'], 'A basement is a part of a house.', 'Tầng hầm là một phần của ngôi nhà.', 'A2'),
    W('jungle', 'rừng rậm', '/ˈdʒʌŋɡl/', 'n.', R1['the jungle'], 'Tigers live in the jungle.', 'Hổ sống trong rừng rậm.', 'A2'),
    W('tea', 'trà', '/tiː/', 'n.', R1['tea'], 'Some people drink tea with milk and sugar.', 'Một số người uống trà với sữa và đường.'),
    W('puppy', 'chó con', '/ˈpʌpi/', 'n.', R1['a puppy'], 'A puppy has four legs and a tail.', 'Chó con có bốn chân và một cái đuôi.', 'A2'),
    W('sandwich', 'bánh mì kẹp', '/ˈsænwɪdʒ/', 'n.', R1['a sandwich'], 'The girl is eating a sandwich.', 'Bạn gái đang ăn bánh mì kẹp.'),
    W('CD', 'đĩa CD', '/ˌsiː ˈdiː/', 'n.', R1['CDs'], 'You can listen to CDs.', 'Em có thể nghe đĩa CD.'),
    W('market', 'chợ', '/ˈmɑːkɪt/', 'n.', R1['a market'], 'You buy fruit and vegetables at a market.', 'Em mua trái cây và rau củ ở chợ.'),
    W('homework', 'bài tập về nhà', '/ˈhəʊmwɜːk/', 'n.', R1['homework'], 'You do homework after school.', 'Em làm bài tập về nhà sau giờ học.')]
voc_r3 = [
    W('surprised', 'ngạc nhiên', '/səˈpraɪzd/', 'adj.', R3['surprised'], 'I was surprised last Friday.', 'Thứ Sáu tuần trước tớ rất ngạc nhiên.', 'A2'),
    W('angry', 'tức giận', '/ˈæŋɡri/', 'adj.', R3['angry'], 'The girl is angry.', 'Bạn gái đang tức giận.'),
    W('eat (ate)', 'ăn (đã ăn)', '/iːt/ (/et/)', 'v.', R3['ate'], 'Charlie and I ate them all.', 'Charlie và tớ đã ăn hết chỗ kẹo.'),
    W('building', 'tòa nhà', '/ˈbɪldɪŋ/', 'n.', R3['building'], "It's the big red building.", 'Đó là tòa nhà to màu đỏ.'),
    W('star', 'ngôi sao', '/stɑː/', 'n.', R3['stars'], 'The aliens fly to the stars.', 'Người ngoài hành tinh bay đến các vì sao.', 'A2'),
    W('town centre', 'trung tâm thị trấn', '/ˌtaʊn ˈsentə/', 'n.', R3['town centre'], 'The library is in the town centre.', 'Thư viện ở trung tâm thị trấn.', 'A2'),
    W('lift', 'thang máy', '/lɪft/', 'n.', R3['lift'], 'The lift has got two doors.', 'Thang máy có hai cánh cửa.', 'A2'),
    W('weak', 'yếu', '/wiːk/', 'adj.', R3['weak'], "He can't lift it. He is weak.", 'Anh ấy không nhấc nổi. Anh ấy yếu.', 'A2'),
    W('look', 'nhìn', '/lʊk/', 'v.', R3['looking'], 'The boy is looking at a bee.', 'Bạn trai đang nhìn một con ong.')]
reading = lesson('Unit 2 – Reading & Writing (Đọc và Viết)', 'Rủ nhau ra bãi biển, chuyến đi thư viện, loài hổ, một ngày ở trang trại', S5[1],
                 [('Words in Part 1 – Từ vựng phần 1', voc_r1), ('Words in Part 3 – Từ vựng phần 3', voc_r3)], [rw1, rw2, rw3, rw3b, rw4, rw5, rw6, rw6b])

# ================= SPEAKING =================
# Trang 106 in ngang: sau khi xoay, khung 1 (dưới) là tranh thứ nhất, khung 0 (trên) là tranh thứ hai. Tọa độ tính trên khung 0 đã xoay.
sp1 = find_task(U, 106, (13, 57, 10, 'In this picture, there are leaves under the trees, but in this picture there are no leaves under the trees.', 'Tranh này có lá cây dưới gốc cây, còn tranh này không có lá cây nào.'), [
    (38, 37, 7, "There's some cheese in this picture, but there's a salad in this picture.", 'Tranh này có phô mai, còn tranh này có sa-lát.'),
    (52, 89, 12, "Here the boy has got a fish, but here he hasn't got a fish.", 'Ở đây bạn trai câu được cá, còn ở đây bạn ấy chưa câu được con nào.'),
    (48, 54, 8, 'Here the man has a beard, but here he has a moustache.', 'Ở đây người đàn ông có râu quai nón, còn ở đây chú ấy có ria mép.'),
    (67, 24, 9, "Here the woman is drinking tea, but here she's eating a sandwich.", 'Ở đây người phụ nữ đang uống trà, còn ở đây cô ấy đang ăn bánh mì kẹp.')])
sp1['imageUrl'] = pic(U, 's1a', 106, 1, (0.5, 0.5, 0.5, 0.5), rotate=-90)
sp1['imageUrl2'] = pic(U, 's1b', 106, 0, (0.5, 0.5, 0.5, 0.5), rotate=-90)

# Cắt bên phải (thành đáy sau khi xoay) để bỏ số thứ tự; khung 2 cắt thêm phần tên Peter, Jane ở trên.
st = [pic(U, f's2_{i + 1}', 107, b, tr, rotate=-90) for i, (b, tr) in enumerate([(2, (1, 23.5, 10.5, 1)), (3, (1, 1, 10.5, 1)), (1, (1, 1, 10.5, 1)), (0, (1, 1, 10.5, 1))])]
sp2 = section('open_answer', 'Part 2. Picture story: Finding a scarf on the beach', 'Tranh 1 đã được kể mẫu. Nhìn tranh 2, 3, 4 và kể tiếp câu chuyện. Con có thể **nói to** hoặc **viết**, rồi bấm **Câu mẫu** để nghe.', [
    dict(id='p1', isExample=True, imageUrl=st[0], question='Picture 1', sampleAnswer="It's a cold windy day. Peter and Jane are walking on the beach with their dog. The dog sees something in the sand and runs to it.", explanation='Hôm nay trời lạnh và nhiều gió. Peter và Jane đang đi dạo trên bãi biển cùng chú chó. Chú chó thấy vật gì đó trong cát và chạy tới.'),
    dict(id='p2', imageUrl=st[1], question='What does the dog find? Who does he show the scarf to? What does Peter do?', translation='Chú chó tìm thấy gì? Nó đưa khăn cho ai xem? Peter làm gì?', hint='a green scarf, show, a good dog', sampleAnswer='The dog finds a green scarf. He shows it to Peter. Peter tells him he is a good dog.', explanation='Chú chó tìm thấy một chiếc khăn quàng màu xanh lá cây. Nó đưa cho Peter xem. Peter khen nó là chú chó ngoan.'),
    dict(id='p3', imageUrl=st[2], question='Who is sitting on the rocks? Is she happy or sad?', translation='Ai đang ngồi trên tảng đá? Bạn ấy vui hay buồn?', hint='a girl, rocks, cry, cold', sampleAnswer='Peter and Jane see a girl sitting on some rocks. She is crying and she is cold.', explanation='Peter và Jane thấy một bạn gái ngồi trên mấy tảng đá. Bạn ấy đang khóc và bị lạnh.'),
    dict(id='p4', imageUrl=st[3], question="What does Peter and Jane's dog do? Why is the girl happy now?", translation='Chú chó của Peter và Jane làm gì? Vì sao bây giờ bạn gái vui?', hint='give, scarf, happy, because', sampleAnswer='Peter and Jane go to the girl, and their dog gives her the scarf. Now she is happy, because she has got her scarf back.', explanation='Peter và Jane đi đến chỗ bạn gái, và chú chó đưa khăn cho bạn ấy. Bây giờ bạn ấy vui vì đã có lại chiếc khăn.')])

sp3 = odd_task(U, 108, [
    ('C', "The stairs are different. The children in these pictures are all ill. This one has a cough, this one a headache and this a stomach-ache. The stairs are a part of a house. You climb them.", 'Cầu thang khác loại. Các bạn trong ba tranh kia đều bị ốm: bạn này bị ho, bạn này đau đầu, bạn này đau bụng. Cầu thang là một phần của ngôi nhà, để em leo lên.'),
    ('B', "This one is different, because the boy and girl are going to school. In these pictures, they are on holiday. Here they are at the beach, here they are skiing and here they're in the jungle, looking at the animals.", 'Tranh này khác loại vì hai bạn đang đi học. Trong các tranh kia hai bạn đang đi nghỉ: ở bãi biển, trượt tuyết và vào rừng ngắm thú.'),
    ('D', "The plate is different. The roof, balcony and basement are parts of a house. You don't put food on them. You put food on a plate to eat it.", 'Cái đĩa khác loại. Mái nhà, ban công và tầng hầm là các phần của ngôi nhà. Em không để đồ ăn lên đó. Em để đồ ăn lên đĩa để ăn.')],
    ('B', "The scarf is different. Pasta, salad and cheese are all food. You eat them. You don't eat a scarf. You wear it.", 'Khăn quàng khác loại. Mì Ý, sa-lát và phô mai là đồ ăn. Em không ăn khăn quàng, em quàng nó.'))
pic(U, 's3_7', 108, 7, (2, 2, 2, 5.5), rotate=-90)  # khung 7 dính dải trắng ở mép, cắt sâu hơn

sp4 = section('open_answer', "Part 4. Let's talk about your friends.", 'Nghe câu hỏi (bấm loa) rồi trả lời về bạn bè của con.', [
    dict(id='t1', question='What do you like to do with your friends?', speak='What do you like to do with your friends?', translation='Con thích làm gì cùng bạn bè?', hint='I like to play football / computer games …', sampleAnswer='I like to play football with my friends.', explanation='Con thích chơi bóng đá cùng các bạn.'),
    dict(id='t2', question='Where do you play with your friends?', speak='Where do you play with your friends?', translation='Con chơi với bạn bè ở đâu?', hint='in the park / in the playground', sampleAnswer='We play in the park.', explanation='Chúng con chơi ở công viên.'),
    dict(id='t3', question='What is your best friend called?', speak='What is your best friend called?', translation='Bạn thân nhất của con tên là gì?', hint="He's called … / She's called …", sampleAnswer="She's called Jane.", explanation='Bạn ấy tên là Jane.'),
    dict(id='t4', question='Tell me about your best friend.', speak='Tell me about your best friend.', translation='Hãy kể về bạn thân nhất của con.', hint='He helps me. / She makes me laugh.', sampleAnswer='She is very nice. She helps me and she makes me laugh.', explanation='Bạn ấy rất tốt. Bạn ấy giúp con và làm con cười.')])

O = {i: f'{URL}/u{U}/s3_{i}.webp' for i in range(16)}
voc_s = [
    W('cough', 'ho, cơn ho', '/kɒf/', 'n.', O[13], 'This boy has a cough.', 'Bạn trai này bị ho.', 'A2'),
    W('headache', 'đau đầu', '/ˈhedeɪk/', 'n.', O[9], 'This boy has a headache.', 'Bạn trai này bị đau đầu.', 'A2'),
    W('stomach-ache', 'đau bụng', '/ˈstʌmək eɪk/', 'n.', O[1], 'This boy has a stomach-ache.', 'Bạn trai này bị đau bụng.', 'A2'),
    W('stairs', 'cầu thang', '/steəz/', 'n.', O[5], 'The stairs are a part of a house.', 'Cầu thang là một phần của ngôi nhà.', 'A2'),
    W('beach', 'bãi biển', '/biːtʃ/', 'n.', O[14], 'Here they are at the beach.', 'Ở đây hai bạn đang ở bãi biển.'),
    W('go to school', 'đi học', '/ˌɡəʊ tə ˈskuːl/', 'v.', O[10], 'The boy and girl are going to school.', 'Bạn trai và bạn gái đang đi học.'),
    W('skiing', 'trượt tuyết', '/ˈskiːɪŋ/', 'n.', O[6], 'Here they are skiing.', 'Ở đây hai bạn đang trượt tuyết.', 'A2'),
    W('jungle', 'rừng rậm', '/ˈdʒʌŋɡl/', 'n.', O[2], "They're in the jungle, looking at the animals.", 'Hai bạn đang ở trong rừng ngắm thú.', 'A2'),
    W('roof', 'mái nhà', '/ruːf/', 'n.', O[15], 'The roof is a part of a house.', 'Mái nhà là một phần của ngôi nhà.', 'A2'),
    W('balcony', 'ban công', '/ˈbælkəni/', 'n.', O[11], 'The balcony is a part of a house.', 'Ban công là một phần của ngôi nhà.', 'A2'),
    W('basement', 'tầng hầm', '/ˈbeɪsmənt/', 'n.', O[7], 'The basement is a part of a house.', 'Tầng hầm là một phần của ngôi nhà.', 'A2'),
    W('plate', 'cái đĩa', '/pleɪt/', 'n.', O[3], 'You put food on a plate to eat it.', 'Em để đồ ăn lên đĩa để ăn.', 'A2'),
    W('pasta', 'mì Ý, nui', '/ˈpæstə/', 'n.', O[12], 'Pasta is food.', 'Mì Ý là đồ ăn.', 'A2'),
    W('salad', 'sa-lát, rau trộn', '/ˈsæləd/', 'n.', O[0], 'Salad is food.', 'Sa-lát là đồ ăn.', 'A2'),
    W('cheese', 'phô mai', '/tʃiːz/', 'n.', O[4], 'Cheese is food.', 'Phô mai là đồ ăn.', 'A2'),
    W('scarf', 'khăn quàng cổ', '/skɑːf/', 'n.', O[8], 'You wear a scarf.', 'Em quàng khăn.', 'A2')]
speaking = lesson('Unit 2 – Speaking (Nói)', 'Tìm điểm khác nhau, kể chuyện theo tranh, chọn tranh khác loại, nói về bạn bè', st[3],
                  [('Words in the pictures – Từ vựng trong tranh', voc_s)], [sp1, sp2, sp3, sp4])

LESSONS = [listening, reading, speaking]
