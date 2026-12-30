from mv import *

U = 3

# ================= LISTENING =================
L1 = """
Girl: Look, Mrs Rock. We went to the lake last weekend. || Cô Rock ơi, cô xem này. Cuối tuần trước nhà cháu đi chơi hồ.
Woman: Oh, that's nice. Who's the man in the blue boat? || Ồ, thích quá. Người đàn ông trên chiếc thuyền màu xanh là ai thế?
Girl: That's my dad. His name's Peter. || Đó là bố cháu ạ. Bố cháu tên là Peter.
Woman: He's fishing. || Bố cháu đang câu cá.
Girl: Yes. Dad loves fishing. But he never catches a fish. || Vâng. Bố cháu rất thích câu cá. Nhưng bố chẳng bao giờ câu được con nào.
# One
Woman: There are two boys swimming in the lake. || Có hai bạn trai đang bơi trong hồ.
Girl: Yes. The one near the island is Paul. He's my big brother. || Vâng. Bạn ở gần hòn đảo là Paul. Anh ấy là anh trai cháu.
Woman: You mean the one with red hair? || Cháu muốn nói bạn tóc đỏ à?
Girl: That's right. He's got red hair, like our dad. || Đúng rồi ạ. Anh ấy tóc đỏ giống bố cháu.
# Two
Woman: Is that boy your brother, too? || Bạn trai kia cũng là anh em của cháu à?
Girl: Which one? || Bạn nào ạ?
Woman: The boy in the grey sweater. || Bạn mặc áo len màu xám ấy.
Girl: The one who's feeding a rabbit? || Bạn đang cho thỏ ăn ạ?
Woman: Yes. || Ừ.
Girl: No, that's Jack. He's my brother's friend. || Không ạ, đó là Jack. Anh ấy là bạn của anh trai cháu.
# Three
Woman: I know your Mum! || Cô biết mẹ cháu đấy!
Girl: Oh, do you? || Ồ, thật ạ?
Woman: Yes. That's her under the tree! Sitting on the blue blanket. || Ừ. Mẹ cháu ở dưới gốc cây kìa! Đang ngồi trên tấm thảm màu xanh.
Girl: You're right. That's Mum. Her name's Lily. || Đúng rồi ạ. Đó là mẹ cháu. Mẹ cháu tên là Lily.
Woman: Did she bring a nice picnic? || Mẹ cháu có mang đồ ăn dã ngoại ngon không?
Girl: Yes, the chicken and the potato salad were great. || Có ạ, món gà và sa-lát khoai tây ngon tuyệt.
# Four
Woman: I like that boy's kite. It's like a dolphin. || Cô thích con diều của bạn trai kia. Nó giống con cá heo.
Girl: That's Fred's kite. It's purple like his sweater. || Đó là diều của Fred. Nó màu tím giống áo len của bạn ấy.
Woman: I can see that! || Cô thấy rồi!
Girl: He always wears something purple. || Lúc nào bạn ấy cũng mặc đồ gì đó màu tím.
Woman: That's nice. || Hay nhỉ.
# Five
Woman: What a sweet little dog! || Chú chó nhỏ dễ thương quá!
Girl: That's my cousin's pet. || Đó là thú cưng của em họ cháu.
Woman: Is your cousin the girl throwing the ball? || Em họ cháu là bạn gái đang ném bóng phải không?
Girl: Yes. Her name's Daisy. She's teaching the dog to catch. || Vâng. Em ấy tên là Daisy. Em ấy đang dạy chú chó bắt bóng.
Woman: Well, that was an exciting trip! || Chà, chuyến đi thú vị thật!
"""
part1 = label_task(U, 43, 0, (0.3, 1.9, 0.3, 0.3), ['Peter', 'Lily', 'Paul', 'Vicky', 'Daisy', 'Jack', 'Fred'], [
    (87.8, 42.7, 'Peter', "The man in the blue boat.\nNgười đàn ông trên thuyền màu xanh, đang câu cá.", 'VD'),
    (92.7, 58.3, 'Paul', "near the island, red hair = ở gần hòn đảo và có tóc đỏ. Bạn đang bơi kia tóc nâu nên không phải Paul."),
    (65.9, 96.8, 'Jack', "the boy in the grey sweater, feeding a rabbit = bạn trai mặc áo len xám, đang cho thỏ ăn."),
    (7.8, 38.1, 'Lily', "under the tree, sitting on the blue blanket = ở dưới gốc cây, ngồi trên tấm thảm xanh."),
    (43, 83.1, 'Fred', "The kite is like a dolphin, and his sweater is purple = diều hình cá heo, áo len màu tím. (Bài nghe nói con diều màu tím, nhưng trong tranh cá heo màu xanh đậm.)"),
    (15.2, 97.7, 'Daisy', "the girl throwing the ball to the little dog = bạn gái đang ném bóng cho chú chó nhỏ."),
    (74.8, 51.1, '', ''), (64.9, 30.9, '', ''), (25.2, 66, '', '')], L1)

L2 = """
Woman: Wake up, Vicky. Do you know what day it is? || Dậy thôi, Vicky. Cháu biết hôm nay là thứ mấy không?
Girl: Oh, good morning, Aunt Jane. Yes, it's Sunday. || Ồ, cháu chào dì Jane. Có ạ, hôm nay là Chủ nhật.
Woman: That's right. Sunday! || Đúng rồi. Chủ nhật!
Girl: Oh, yes! We're going to the zoo! Hooray! || À, đúng rồi! Dì cháu mình đi sở thú! Hoan hô!
# One
Girl: How do we go to the zoo, Aunt Jane? || Mình đi sở thú bằng gì ạ, dì Jane?
Woman: By bus. The number 60. || Bằng xe buýt. Xe số 60.
Girl: Sixty? || Sáu mươi ạ?
Woman: Yes, it goes straight to the zoo from here. || Ừ, xe chạy thẳng từ đây đến sở thú.
Girl: OK. || Vâng ạ.
# Two
Woman: OK, let's walk to the bus stop now. || Nào, bây giờ mình đi bộ ra bến xe buýt nhé.
Girl: Which bus stop? The one opposite the bookshop? || Bến nào ạ? Bến đối diện hiệu sách ạ?
Woman: No, the one near the library. || Không, bến gần thư viện.
Girl: Near the library? Oh, yes, I know it. || Gần thư viện ạ? À vâng, cháu biết bến đó.
# Three
Girl: I think the zoo has a famous shark. || Cháu nghĩ sở thú có một con cá mập nổi tiếng.
Woman: That's right. He's called Fish Pirate. || Đúng rồi. Nó tên là Fish Pirate.
Girl: Sorry? Fish what? || Dì nói lại được không ạ? Fish gì ạ?
Woman: Pirate. P-I-R-A-T-E. || Pirate. Đánh vần là P-I-R-A-T-E.
Girl: Oh, that's a brilliant name! || Ồ, tên hay tuyệt!
# Four
Girl: Can I buy a T-shirt at the zoo? I want one with a panda on it. || Cháu mua một chiếc áo phông ở sở thú được không ạ? Cháu muốn áo có hình gấu trúc.
Woman: But you have a T-shirt like that! || Nhưng cháu có một chiếc như thế rồi mà!
Girl: Yes, but it's too small now. || Vâng, nhưng giờ nó chật quá rồi ạ.
Woman: OK, then. You can get a new one. With a panda on it. || Thế thì được. Cháu có thể mua áo mới. Có hình gấu trúc.
Girl: You're the best aunt in the world! || Dì là người dì tuyệt nhất trên đời!
# Five
Girl: What's your favourite animal, Aunt Jane? || Dì thích con vật nào nhất, dì Jane?
Woman: Oh, that's a difficult question... but I think it's the whale. || Ồ, câu này khó đấy... nhưng dì nghĩ là cá voi.
Girl: The whale? || Cá voi ạ?
Woman: Yes. Why are you surprised? || Ừ. Sao cháu ngạc nhiên thế?
Girl: That's Mum's favourite animal, too! || Đó cũng là con vật mẹ cháu thích nhất!
"""
part2 = gaps('Part 2. Listen and write.', '**Going to the zoo**\n\nNghe rồi viết một từ hoặc một số vào mỗi chỗ trống.\n\n*Ví dụ: Going to zoo on: **Sunday***', [
    ('Number of bus: [gap]', [(['60', 'sixty'], 'By bus. The number 60: xe buýt số 60.')], 'Câu trả lời là một con số.', 'Số xe buýt'),
    ('Bus stop to go to: near the [gap]', [(['library'], 'the one near the library: bến gần thư viện. Bến đối diện hiệu sách (bookshop) thì dì nói "No".')], 'Vicky hỏi về một bến, nhưng dì nói "No" rồi nói nơi khác.', 'Bến xe buýt cần đến: gần …'),
    ('Name of famous shark: Fish [gap]', [(['Pirate'], 'Dì đánh vần P-I-R-A-T-E. Pirate: cướp biển.')], 'Nghe dì đánh vần từng chữ cái.', 'Tên con cá mập nổi tiếng: Fish …'),
    ('Vicky wants T-shirt with: a [gap]', [(['panda'], 'I want one with a panda on it: áo có hình gấu trúc.')], 'Con vật này có lông đen và trắng.', 'Vicky muốn áo phông có hình …'),
    ("Aunt Jane's favourite animal: [gap]", [(['whale', 'the whale', 'a whale', 'whales'], "I think it's the whale: dì thích cá voi nhất.")], 'Con vật này rất to và sống ở biển.', 'Con vật dì Jane thích nhất')],
    imageUrl=pic(U, 'l2', 44, (100, 345, 837, 338)), audioUrl=audio(U, 2), transcript=script(L2))

L3 = """
Man: Hello, Sally. Did you have a good day in the city centre? || Chào Sally. Hôm nay cháu đi trung tâm thành phố vui không?
Girl: Yes, Grandpa. I had a lot to do, and you know... everyone I met wore something blue! First, I went to the dentist, Mrs White. She was very nice, and she had a pretty blue scarf today. She wears a different one around her neck every day. || Vui ạ, ông ơi. Cháu có nhiều việc lắm, mà ông biết không... ai cháu gặp cũng mặc thứ gì đó màu xanh! Đầu tiên cháu đến gặp nha sĩ, cô White. Cô rất tốt bụng, và hôm nay cô quàng một chiếc khăn xanh rất đẹp. Mỗi ngày cô quàng một chiếc khác nhau trên cổ.
Man: Oh. || Ồ.
# the bus driver
Girl: When I got on the bus, the driver had a blue baseball cap—like mine! You know, the one I wear at the school games when it's sunny. || Khi cháu lên xe buýt, bác tài xế đội mũ bóng chày màu xanh, giống mũ của cháu! Ông biết đấy, cái mũ cháu đội khi thi đấu thể thao ở trường lúc trời nắng.
Man: Oh, you mean the one with the little dolphin on it? || À, ý cháu là cái có hình chú cá heo nhỏ ấy à?
Girl: No, Grandpa! That's my beach hat. I'm talking about the cap I wear at sports! || Không phải, ông ơi! Đó là mũ đi biển của cháu. Cháu đang nói cái mũ cháu đội khi chơi thể thao cơ!
Man: Oh, yes! || À, ông nhớ rồi!
# the film star
Girl: Then, I saw a man wearing a long blue coat walking along the street. || Sau đó, cháu thấy một chú mặc áo khoác dài màu xanh đi dọc trên phố.
Man: A coat? In this weather? It's too hot! || Áo khoác á? Thời tiết này á? Nóng quá đi chứ!
Girl: Yes. You know why? He was Jack Beard, the film star! I think he wore that—and sunglasses—to hide from people. Famous people do that sometimes. || Vâng. Ông biết vì sao không? Chú ấy là Jack Beard, ngôi sao điện ảnh! Cháu nghĩ chú ấy mặc áo đó và đeo kính râm để mọi người không nhận ra. Người nổi tiếng thỉnh thoảng làm thế ạ.
# the teacher
Girl: After that, I saw my teacher in the little square across from the library. || Sau đó, cháu gặp cô giáo cháu ở quảng trường nhỏ đối diện thư viện.
Man: Did you? || Thế à?
Girl: Yes. She stopped to talk to me. She had new glasses—blue ones! They were pretty. She needed a new pair because she couldn't see very well with the old ones. || Vâng. Cô dừng lại nói chuyện với cháu. Cô có kính mới, màu xanh ạ! Kính đẹp lắm. Cô cần kính mới vì đeo kính cũ cô nhìn không rõ.
# the farmer
Man: You're right, Sally. You saw a lot of people wearing blue today. || Cháu nói đúng, Sally. Hôm nay cháu gặp nhiều người mặc đồ xanh thật.
Girl: I know! And I saw Mr Green, the farmer, riding his motorbike, too. He wore a blue helmet. It was so cool! It had a shark on it! I want one like that! || Đúng thế ạ! Cháu còn thấy bác Green, bác nông dân, đang đi xe máy nữa. Bác đội mũ bảo hiểm màu xanh. Ngầu lắm! Trên mũ có hình cá mập! Cháu muốn một cái như thế!
Man: Well, it's good to be safe when you're riding your bike. || Ừ, đi xe thì phải an toàn là tốt.
# the cook
Girl: And then there was the cook! || Rồi còn chú đầu bếp nữa!
Man: Which cook? || Đầu bếp nào?
Girl: The one at the café. When I got hungry, I went there for something to eat. He had blue boots. They made a lot of noise when he walked around in them because they were new. || Chú ở quán cà phê ấy ạ. Khi đói bụng, cháu vào đó ăn. Chú đi đôi ủng màu xanh. Khi chú đi lại, đôi ủng kêu to lắm vì chúng còn mới.
"""
people = [('the dentist', 'D', 'She had a pretty blue scarf: cô quàng chiếc khăn xanh rất đẹp.'),
          ('the film star', 'A', 'He wore a long blue coat and sunglasses: mặc áo khoác dài màu xanh và đeo kính râm.'),
          ('the cook', 'E', 'He had blue boots: chú đi đôi ủng xanh, kêu to vì còn mới.'),
          ('the bus driver', 'F', 'The driver had a blue baseball cap: bác tài xế đội mũ bóng chày xanh. Hình cá heo là ở mũ đi biển của Sally.'),
          ('the farmer', 'B', 'He wore a blue helmet with a shark on it: bác đội mũ bảo hiểm xanh có hình cá mập.'),
          ('the teacher', 'G', 'She had new glasses, blue ones: cô có kính mới màu xanh.')]
Lp = {n: pic(U, 'l3_' + n.split()[-1], 45, i, (2, 2, 2, 2)) for i, (n, _, _) in enumerate(people)}
Lo = [pic(U, f'l3_{c}_', 46, i, (1, 1, 1, 1)) for i, c in enumerate('ABCDEFGH')]
part3 = section('picture_match', 'Part 3. Listen and write a letter in each box.',
                '**Sally is telling her grandfather about the people she saw today and about their clothes. What did each person wear?**\n\nSally kể cho ông nghe về những người bạn ấy gặp hôm nay và đồ họ mặc. Nghe rồi chạm vào từng người và chọn tranh món đồ của người đó.',
                [dict(id=n.split()[-1], question=n, imageUrl=Lp[n], answer=a, explanation=e, **({'isExample': True} if n == 'the dentist' else {})) for n, a, e in people],
                pictureOptions=[dict(id=c, imageUrl=Lo[i]) for i, c in enumerate('ABCDEFGH')], audioUrl=audio(U, 3), transcript=script(L3))

L4 = """
# How often does Vicky cook with her mum?
Girl: I made dinner with my Mum yesterday. Pasta with tomato sauce and cheese! || Hôm qua tớ nấu bữa tối cùng mẹ. Mì Ý với sốt cà chua và phô mai!
Boy: Cool! Do you cook with her often? || Tuyệt! Cậu có hay nấu ăn với mẹ không?
Girl: Every Friday. My big brother helps her on Saturdays, and Dad on Sundays. || Thứ Sáu nào cũng nấu. Anh trai tớ giúp mẹ vào thứ Bảy, còn bố giúp vào Chủ nhật.
Boy: Wow! || Ôi chao!
# One. What is Alex's book about?
Man: Alex, would you like to watch TV? || Alex, con có muốn xem ti vi không?
Boy: No, thanks, Dad. I'm reading a brilliant book. || Không ạ, cảm ơn bố. Con đang đọc một quyển sách rất hay.
Man: What's it about? || Sách nói về gì thế?
Boy: It's a story about a boy and his bike. || Đó là truyện về một bạn trai và chiếc xe đạp của bạn ấy.
Man: Oh! || Ồ!
# Two. Where were the sweets?
Man: Did you have fun at Paul's house? || Con chơi ở nhà Paul vui không?
Boy: Yes. His mum had an idea for a game. She hid some sweets, and we had to run to find them. || Vui ạ. Mẹ bạn ấy nghĩ ra một trò chơi. Cô giấu kẹo, và chúng con phải chạy đi tìm.
Man: Oh! And did you find them? || Ồ! Thế các con có tìm thấy không?
Boy: Yes! We looked in all the rooms and out the windows. They were behind the sofa! || Có ạ! Chúng con tìm khắp các phòng và nhìn cả ra ngoài cửa sổ. Kẹo ở sau ghế sofa!
Man: Great! || Giỏi quá!
# Three. How did Jack go to his grandfather's house?
Man: Did you see your grandfather today, Jack? || Hôm nay cháu có đến thăm ông không, Jack?
Boy: Yes. I went with my cousin, Alice. || Có ạ. Cháu đi cùng chị họ Alice.
Man: Oh, does she have a car? || Ồ, chị ấy có ô tô à?
Boy: No, a motorbike! I wore a helmet, and it was brilliant! I didn't want to get off. || Không ạ, xe máy! Cháu đội mũ bảo hiểm, thích lắm! Cháu chẳng muốn xuống xe.
Man: Well, I don't like motorbikes. I think they're dangerous. || Chà, bác thì không thích xe máy. Bác thấy xe máy nguy hiểm.
# Four. What did Clare dream about?
Woman: What's the matter, Clare? || Con sao thế, Clare?
Girl: Oh Mum, I had a terrible dream. I was a circle and a square fell on me. I couldn't move! || Ôi mẹ ơi, con mơ thấy ác mộng. Con là một hình tròn và một hình vuông rơi lên người con. Con không cử động được!
Woman: Oh dear. || Ôi trời.
Girl: I was so frightened. || Con sợ lắm.
Woman: Well, don't worry now. It was only a dream. || Thôi, giờ con đừng lo nữa. Chỉ là mơ thôi mà.
# Five. What did Julia's dad buy for her?
Man: Did Julia like the present I got her? || Julia có thích món quà anh mua cho con không?
Woman: Yes! She practises with it every day. || Có! Ngày nào con cũng tập với nó.
Man: I looked for the tennis racket and the guitar she wanted, but they didn't have them at the shop. || Anh đã tìm vợt tennis và đàn ghi-ta con muốn, nhưng cửa hàng không có.
Woman: Well, she loves her skateboard. || Con thích chiếc ván trượt lắm.
Man: That's great! || Tuyệt quá!
"""
def tick(qs):
    out = []
    for k, (page, first, q, vi, key, why) in enumerate(qs):
        out.append(dict(id=f'k{k}', question=q, translation=vi, answer=key, explanation=why,
                        pictureOptions=[dict(id=c, imageUrl=pic(U, f'l4_{k}{c}', page, first + i, (1, 1, 1, 1))) for i, c in enumerate('ABC')],
                        **({'isExample': True} if k == 0 else {})))
    return out
part4 = section('picture_choice', 'Part 4. Listen and tick the box.', 'Nghe từng đoạn hội thoại rồi chọn tranh đúng.', tick([
    (47, 0, 'How often does Vicky cook with her mum?', 'Vicky nấu ăn với mẹ vào những hôm nào?', 'A', 'Every Friday: thứ Sáu nào cũng nấu. Thứ Bảy là anh trai giúp mẹ, Chủ nhật là bố giúp.'),
    (47, 3, "What is Alex's book about?", 'Quyển sách của Alex nói về gì?', 'A', "It's a story about a boy and his bike: truyện về một bạn trai và chiếc xe đạp. Tranh B là bạn gái, tranh C là bạn trai đang đọc sách."),
    (47, 6, 'Where were the sweets?', 'Kẹo ở đâu?', 'A', 'They were behind the sofa: ở sau ghế sofa. Các phòng và cửa sổ là chỗ hai bạn đi tìm nhưng không thấy.'),
    (48, 0, "How did Jack go to his grandfather's house?", 'Jack đến nhà ông bằng gì?', 'A', 'No, a motorbike! Jack đi xe máy với chị họ Alice, không đi ô tô.'),
    (48, 3, 'What did Clare dream about?', 'Clare mơ thấy gì?', 'C', 'I was a circle and a square fell on me: hình vuông rơi lên trên hình tròn. Ở tranh B thì ngược lại, hình tròn đè lên hình vuông.'),
    (48, 6, "What did Julia's dad buy for her?", 'Bố Julia mua gì cho bạn ấy?', 'A', "She loves her skateboard: ván trượt. Cửa hàng không có vợt tennis và đàn ghi-ta.")]),
    audioUrl=audio(U, 4), transcript=script(L4))

L5 = """
Man: Can you colour this picture of a farm? || Cháu tô màu bức tranh nông trại này được không?
Girl: Oh, yes! Look at all the animals! || Được ạ! Chú xem có bao nhiêu là con vật kìa!
Man: Yes, they're great. There's a goat behind the tree. Colour it brown, please. || Ừ, chúng đáng yêu quá. Có một con dê ở sau cái cây. Cháu tô nó màu nâu nhé.
Girl: OK. It looks happy because it's eating some grass. || Vâng ạ. Trông nó vui vì đang được ăn cỏ.
# One
Man: Now, I'd like you to colour the leaves on a tree. || Bây giờ cháu tô lá của một cái cây nhé.
Girl: Which tree? There are many! || Cây nào ạ? Có nhiều cây lắm!
Man: The one next to the house. With the bird above it. || Cây ở cạnh ngôi nhà. Cây có con chim ở phía trên.
Girl: OK! What colour? || Vâng! Màu gì ạ?
Man: Green. || Màu xanh lá cây.
# Two
Girl: Can I colour the door now? || Giờ cháu tô cánh cửa được không ạ?
Man: Of the house? Between the two windows? || Cửa của ngôi nhà à? Ở giữa hai cửa sổ?
Girl: Yes, that one. I'd like to make it red. || Vâng, cửa đó ạ. Cháu muốn tô màu đỏ.
Man: All right. || Được chứ.
Girl: Great. || Tuyệt quá.
# Three
Girl: That's funny! The horse looks surprised to see that cow. || Buồn cười quá! Con ngựa trông ngạc nhiên khi thấy con bò kia.
Man: Yes, it does. Now, look at the girl near the horse. || Ừ, đúng thật. Bây giờ cháu nhìn bạn gái ở gần con ngựa nhé.
Girl: Oh, yes! She's got a flower in front of her face. || À, vâng! Bạn ấy có một bông hoa ở trước mặt.
Man: That's right. Colour her T-shirt yellow, please. || Đúng rồi. Cháu tô áo phông của bạn ấy màu vàng nhé.
Girl: OK. || Vâng ạ.
# Four
Man: I'd like you to do some writing, too. || Chú muốn cháu viết chữ nữa.
Girl: Great! What shall I write? || Hay quá! Cháu viết gì ạ?
Man: Write the word 'farm' above the door of the house. || Cháu viết từ "farm" ở phía trên cửa ngôi nhà.
Girl: Below the roof? || Ở dưới mái nhà ạ?
Man: That's right. || Đúng rồi.
# Five
Girl: I'd like to colour one more thing. || Cháu muốn tô thêm một thứ nữa.
Man: You're right. You need to colour the sun. || Cháu nói đúng. Cháu cần tô mặt trời.
Girl: Can I do it yellow? || Cháu tô màu vàng được không ạ?
Man: Yellow is my favourite colour, but I'd like you to make it orange, please. || Màu vàng là màu chú thích nhất, nhưng chú muốn cháu tô màu cam nhé.
Girl: OK. There! It looks nice! || Vâng. Xong rồi ạ! Trông đẹp quá!
"""
part5 = colour_task(U, 49, 0, [
    dict(isExample=True, answer='brown', x=92, y=76, r=6, explanation="There's a goat behind the tree. Colour it brown.\nCon dê ở sau cái cây: tô màu nâu."),
    dict(answer='green', x=48.5, y=19, r=18, areas=[[(50.7,32),(52,33),(54.3,33.8),(56.5,33),(58.5,31.8),(60,30.6),(62,29.8),(64.2,28.3),(65,27),(66,25),(66.5,23.8),(68,22.7),(67.6,20.5),(68.3,19),(67.8,17.5),(66.5,16),(67.5,14.8),(66.3,13),(64.5,12.2),(61.5,11.7),(61.3,10.8),(60.6,9.5),(59,8.2),(57,6.8),(55,5.9),(53,5.9),(51.8,8),(50.5,8.6),(49,9),(48,7.6),(47,7.4),(45,8),(43,8.8),(41,9),(39,9.4),(36,9.8),(34.8,11.3),(33,12.6),(31,14.3),(30.1,16),(29,17.5),(28.5,19),(29,20.7),(28.8,22.5),(29.2,24.8),(30.3,26),(33,27),(34,28.7),(35.5,30.3),(38,31.5),(40.5,32),(44,32.7),(46,33),(47.3,32),(46.2,29.2),(45.2,27.5),(44.5,25.4),(46.4,25.1),(48.2,25.2),(49.6,23.5),(51,24.8),(51.6,25.9),(53.3,26.7),(52.3,29)]], explanation="the leaves on the tree next to the house: lá của cái cây cạnh ngôi nhà, phía trên có con chim."),
    dict(answer='red', x=23.6, y=46.8, r=5, areas=[[(19.7,41.5),(27.3,41.5),(27.6,52.1),(19.9,51.8)]], explanation='the door between the two windows: cánh cửa ở giữa hai cửa sổ.'),
    dict(answer='yellow', x=21, y=70.3, r=4, areas=[[(19.2,68.1),(20.5,68.3),(21.8,68),(22.8,68.8),(23.8,69.3),(23.1,70.4),(23.7,72.2),(22,72.4),(20.4,72.3),(18.9,71.8),(18.1,70.9),(18,69.9),(18.4,68.9)]], explanation="the T-shirt of the girl with a flower in front of her face: áo của bạn gái có bông hoa trước mặt."),
    dict(kind='write', answer='FARM', acceptedAnswers=['farm'], x=23.6, y=40.3, explanation="Write the word 'farm' above the door: viết ở phía trên cửa, dưới mái nhà."),
    dict(answer='orange', x=83.8, y=23.5, r=8, areas=[[(83,16.8),(84.1,19.2),(86.3,17.3),(86.4,19.6),(89,18.3),(87.8,20.5),(92.2,19.9),(89,22),(92.1,22.7),(89.3,23.7),(92.9,25.6),(88.7,25.3),(90.2,27.6),(87.4,26.7),(88.1,30),(85.4,27.7),(84.4,30.1),(82.8,27.7),(80.8,30.7),(81,27.2),(78.1,28.5),(79.2,25.9),(75,26.7),(78.3,24.2),(75.2,23.6),(78.3,22.7),(75,20.9),(79.1,21.1),(77,18.7),(80.2,19.9),(79.9,17.4),(82.5,19.2)]], explanation='You need to colour the sun… make it orange: tô mặt trời màu cam. Bạn gái xin tô màu vàng nhưng chú muốn màu cam.'),
], L5)

W = word
voc_people = [
    W('dentist', 'nha sĩ', '/ˈdentɪst/', 'n.', Lp['the dentist'], 'First, I went to the dentist.', 'Đầu tiên cháu đến gặp nha sĩ.', 'A2'),
    W('film star', 'ngôi sao điện ảnh', '/ˈfɪlm stɑː/', 'n.', Lp['the film star'], 'He was Jack Beard, the film star!', 'Chú ấy là Jack Beard, ngôi sao điện ảnh!', 'A2'),
    W('cook', 'đầu bếp', '/kʊk/', 'n.', Lp['the cook'], 'The cook had blue boots.', 'Chú đầu bếp đi đôi ủng màu xanh.', 'A2'),
    W('bus driver', 'tài xế xe buýt', '/ˈbʌs draɪvə/', 'n.', Lp['the bus driver'], 'The bus driver had a blue baseball cap.', 'Bác tài xế xe buýt đội mũ bóng chày màu xanh.', 'A2'),
    W('farmer', 'bác nông dân', '/ˈfɑːmə/', 'n.', Lp['the farmer'], 'I saw Mr Green, the farmer.', 'Cháu thấy bác Green, bác nông dân.', 'A2'),
    W('teacher', 'giáo viên', '/ˈtiːtʃə/', 'n.', Lp['the teacher'], 'I saw my teacher in the little square.', 'Cháu gặp cô giáo cháu ở quảng trường nhỏ.')]
voc_clothes = [
    W('coat', 'áo khoác dài', '/kəʊt/', 'n.', Lo[0], 'I saw a man wearing a long blue coat.', 'Cháu thấy một chú mặc áo khoác dài màu xanh.'),
    W('helmet', 'mũ bảo hiểm', '/ˈhelmɪt/', 'n.', Lo[1], 'He wore a blue helmet.', 'Bác đội mũ bảo hiểm màu xanh.', 'A2'),
    W('bag', 'cái túi', '/bæɡ/', 'n.', Lo[2], 'The bag has a dolphin on it.', 'Cái túi có hình cá heo.'),
    W('scarf', 'khăn quàng cổ', '/skɑːf/', 'n.', Lo[3], 'She had a pretty blue scarf.', 'Cô quàng một chiếc khăn xanh rất đẹp.', 'A2'),
    W('boots', 'đôi ủng, bốt', '/buːts/', 'n.', Lo[4], 'He had blue boots.', 'Chú đi đôi ủng màu xanh.'),
    W('baseball cap', 'mũ bóng chày', '/ˈbeɪsbɔːl kæp/', 'n.', Lo[5], 'The driver had a blue baseball cap.', 'Bác tài xế đội mũ bóng chày màu xanh.'),
    W('glasses', 'kính đeo mắt', '/ˈɡlɑːsɪz/', 'n.', Lo[6], 'She had new glasses.', 'Cô có kính mới.'),
    W('sweater', 'áo len', '/ˈswetə/', 'n.', Lo[7], 'The boy in the grey sweater is Jack.', 'Bạn trai mặc áo len xám là Jack.', 'A2')]
listening = lesson('Unit 3 – Listening (Nghe)', 'Chuyến dã ngoại bên hồ, đi sở thú với dì, mọi người và trang phục, bức tranh nông trại', pic(U, 'thumb_l', 43, 0, (0, 15, 50, 55)),
                   [('People – Mọi người', voc_people), ('Clothes – Quần áo, đồ mang trên người', voc_clothes)], [part1, part2, part3, part4, part5])

# ================= READING & WRITING =================
names1 = ['a cinema', 'a bus station', 'shoulder', 'fields', 'DVDs', 'pasta', 'a towel', 'a dentist']
R1 = {n: pic(U, 'r1_' + n.split()[-1].lower(), 50, i, (2, 2, 2, 19)) for i, n in enumerate(names1)}
rw1 = section('picture_match', 'Part 1. Look and read. Choose the correct words.', 'Đọc từng câu, rồi chạm vào tranh có từ đúng. Bấm loa để nghe từ.', [
    dict(id='vd', isExample=True, question='You go to this place to watch a film.', translation='Em đến nơi này để xem phim.', answer='A', explanation='a cinema: rạp chiếu phim.'),
    dict(question='This is the part of your body between your neck and your arm.', translation='Đây là bộ phận cơ thể nằm giữa cổ và cánh tay của em.', hint='Em đeo quai cặp sách ở đây.', answer='C', explanation='shoulder: vai.'),
    dict(question='Some people put tomato sauce and cheese on this before they eat it.', translation='Một số người cho sốt cà chua và phô mai lên món này trước khi ăn.', hint='Đây là một món ăn của nước Ý.', answer='F', explanation='pasta: mì Ý, nui.'),
    dict(question='There are a lot of buses in this place.', translation='Ở nơi này có rất nhiều xe buýt.', hint='"place" cho biết từ cần tìm chỉ một nơi chốn.', answer='B', explanation='a bus station: bến xe buýt lớn, nơi có nhiều xe buýt.'),
    dict(question='This person helps you when your teeth hurt.', translation='Người này giúp em khi em bị đau răng.', hint='"person" cho biết từ cần tìm chỉ một người.', answer='H', explanation='a dentist: nha sĩ. teeth: răng.'),
    dict(question='You use this to get dry after a shower or a swim.', translation='Em dùng thứ này để lau khô người sau khi tắm hoặc bơi.', hint='Thứ này làm bằng vải, thường treo trong phòng tắm.', answer='G', explanation='a towel: khăn tắm. get dry: làm cho khô.')],
    pictureOptions=[dict(id='ABCDEFGH'[i], imageUrl=R1[n], text=n) for i, n in enumerate(names1)])

rw2 = mcq('Part 2. Read the text and choose the best answer.', 'Paul đang nói chuyện với Lily trong thư viện. Chọn câu trả lời đúng nhất của Lily.\n\n*Ví dụ: **Paul:** Did you find a good book, Lily? – **Lily:** Yes, I did.*', [
    ("Paul: What's it about?", ["It's about a polar bear in the snow.", "It's above the flowers.", "It's around there."], 'A', '"What\'s it about?" hỏi quyển sách nói về gì. "It\'s about a polar bear": sách nói về một chú gấu trắng. "above" (phía trên) và "around" (xung quanh) chỉ vị trí.', 'Paul hỏi nội dung quyển sách, không hỏi sách ở đâu.', 'Sách nói về gì thế?'),
    ("Paul: Cool! I'd like to read it after you.", ['OK, he could.', 'OK, I gave it to you.', 'OK, you can.'], 'C', 'Paul muốn đọc sau Lily, nên Lily đồng ý với Paul: "OK, you can." (Ừ, cậu đọc được mà). Câu A nói về "he" (bạn ấy), câu B nói chuyện đã đưa rồi.', 'Lily đang nói với chính Paul, về việc sau này.', 'Tuyệt! Tớ muốn đọc nó sau cậu.'),
    ('Paul: Have they got any other good books here?', ['Yes, there are lots.', 'Yes, it was good.', "No, I haven't."], 'A', 'Paul hỏi ở đây còn sách hay nào khác không. "there are lots" = có nhiều lắm. Câu C sai vì câu hỏi dùng "they", không hỏi "you".', '"any other good books": hỏi về nhiều quyển sách khác.', 'Ở đây còn quyển sách hay nào khác không?'),
    ('Paul: How about going for an ice cream after you get your books?', ["You can't eat it.", "I can't. My mum is waiting for me.", 'I can read them all.'], 'B', '"How about + V-ing?" là lời rủ. Lily từ chối và nói lý do: mẹ đang đợi tớ.', '"How about…?" là lời rủ. Có thể đồng ý hoặc từ chối kèm lý do.', 'Cậu lấy sách xong mình đi ăn kem nhé?'),
    ("Paul: Shall I help you carry those books to your mum's car?", ["You can't, thanks.", "I'd like that, thanks.", 'Thanks, I did it before.'], 'B', '"Shall I help you…?" là lời đề nghị giúp đỡ. Đồng ý lịch sự: "I\'d like that, thanks."', 'Đây là lời đề nghị giúp đỡ, nên trả lời thật lịch sự.', 'Tớ giúp cậu mang chỗ sách đó ra xe của mẹ cậu nhé?'),
    ('Paul: Is that your mum sitting in the blue car?', ["She's not there.", 'She never sits quietly.', "Yes, that's her."], 'C', 'Câu hỏi "Is that your mum…?" trả lời: "Yes, that\'s her." = Đúng, mẹ tớ đấy.', 'Đây là câu hỏi Yes/No bắt đầu bằng "Is that…?".', 'Người ngồi trong chiếc xe màu xanh có phải mẹ cậu không?')],
    imageUrl=pic(U, 'r2', 52, 0))

bank = ['weekend', 'moving', 'balcony', 'carried', 'rained', 'cloudy', 'idea', 'basement', 'dream']
# Trang 055 chưa dò được từng tranh: tọa độ mép tranh đo trên ảnh trang
tiles = [(140, 347, 222, 123), (417, 349, 222, 121), (695, 348, 221, 122),
         (140, 551, 221, 123), (418, 551, 221, 123), (695, 551, 221, 123),
         (140, 767, 221, 122), (417, 767, 222, 123), (694, 767, 222, 124)]
R3 = {n: pic(U, 'r3_' + n, 55, t, (1, 1, 1, 1)) for n, t in zip(bank, tiles)}
rw3 = gaps('Part 3. Read the story. Choose a word from the box.', 'Đọc truyện, chạm vào một từ trong hộp rồi chạm vào chỗ trống. Có vài từ không dùng đến.', [
    ('Zoe and her sister, Clare, went to their grandparents for the weekend. When they got there, it was wet and [gap].', [(['cloudy'], 'was + tính từ. wet and cloudy: trời ướt và nhiều mây. "rained" là động từ nên không đứng sau "it was".')], '', ''),
    ("The girls were sad. 'I don't like rain,' said Clare. 'I can't play outside in the garden. It's so boring in the house!'\n\nWhen Grandpa came into the room, he smiled. 'I've got something for you girls.' Zoe jumped up. 'Where is it? I want to see!' she said. 'Downstairs. In the [gap],' Grandpa said.\n\n", [(['basement'], 'Downstairs: ở tầng dưới. basement: tầng hầm. "balcony" (ban công) không ở dưới nhà.')], '', ''),
    ("The girls ran down the stairs quickly and saw a big box. 'Oh! It's [gap]!' said Clare.", [(['moving'], "It's moving: nó đang chuyển động, vì trong hộp có mèo con.")], '', ''),
    ("When the girls looked in the box they shouted. 'Kittens!' said Zoe and picked up an orange one.\n\nThe girls [gap] the kittens upstairs to show Grandpa.", [(['carried'], 'carried the kittens upstairs: bế các chú mèo con lên tầng. carried là quá khứ của carry.')], '', ''),
    ("'My friend's cat had babies,' he said. 'Grandma and I got two. You can play with them when you're here, but you must give them names first.' Zoe looked at Clare. 'Let's ask Grandma to help.' 'Good [gap],' said Clare.", [(['idea'], 'Good idea: Ý hay đấy! Dùng khi đồng ý với một lời đề nghị.')], '', '')],
    bank=bank, bank_images=[R3[b] for b in bank], paragraph=True)
rw3b = mcq('Part 3 (câu 6). Now choose the best name for the story.', 'Chọn tên hay nhất cho câu chuyện ở trên.', [
    ('What is the best name for the story?', ["Grandpa's new pets", 'Grandparents on holidays', "Zoe's favourite animals"], 'A', 'Truyện kể về hai chú mèo con mà ông bà mới nhận nuôi (Grandma and I got two). Ông bà không đi nghỉ, và truyện không nói Zoe thích con vật nào nhất.', 'Trong chiếc hộp có gì, và chúng là của ai?', 'Tên nào hay nhất cho câu chuyện?')])

rw4 = choice_text('Part 4. Read the text. Choose the right words.', '**Film stars** – Đọc bài về các ngôi sao điện ảnh và chọn từ đúng.\n\n*Ví dụ: **Everyone** knows their names.*', [
    'Film stars are the famous people we see in films. Everyone knows their names and wants to read about them ',
    (['on', 'in', 'at'], 'on', 'on the internet: trên mạng. "internet" đi với "on".'), ' the internet.\n\nFilm stars ',
    (['changed', 'change', 'changing'], 'change', 'Bài kể việc thường làm nên dùng hiện tại đơn. "Film stars" là số nhiều nên dùng change.'), ' their hair and clothes to look different in ',
    (['another', 'any', 'every'], 'every', 'in every film: trong mỗi bộ phim. Phim nào họ cũng đổi kiểu tóc và quần áo.'), ' film. They often look beautiful but ',
    (['sometimes', 'something', 'someone'], 'sometimes', 'sometimes: thỉnh thoảng. "something" là một vật gì đó, "someone" là một người nào đó.'), ' they dress up to look ugly.\n\nThey do exciting and scary things, like flying planes or jumping from tall buildings. They have to be strong and brave, because what they do looks ',
    (['easiest', 'easier', 'easy'], 'easy', "looks + tính từ: looks easy (trông có vẻ dễ). Không có \"than\" nên không dùng easier."), ", but it really isn't. Being a film star is fun, but their work can be difficult and dangerous."],
    imageUrl=pic(U, 'r4', 56, (309, 486, 710, 271)))

S5 = [pic(U, f'r5_{i + 1}', 58 + i, 0) for i in range(3)]
rw5 = gaps('Part 5. Read the story. Write some words to complete the sentences.', f'''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

### Kim's day at school

![Cầu vồng trên sân trường]({S5[0]})

When Kim got to school on Monday the sky was cloudy, but she was happy because they had spelling games in the first lesson. Kim wrote her words very carefully.

'That's eleven correct answers, Kim,' said the teacher. 'Well done!'

At the break, the children went outside to play and were surprised when they looked at the sky.

'Look how beautiful that rainbow is!' Kim said to her friends, Mark and Tom.

![Mark cho Kim xem ảnh chú chó]({S5[1]})

Kim's friend, Mark, showed her a picture of his pet dog, Curly.

'What a lovely big dog!' Kim said. 'I've got a pet, too—a parrot.'

'Cool! I'd like to see it!' said Mark.

'Come to my house after school and you can,' said Kim.

'All right. I'd like that,' Mark said.

Then Miss Flower, Kim's teacher, called all the class inside for their computer lesson.

![Trong phòng máy tính]({S5[2]})

In the computer room, Miss Flower taught them how to find things on the internet first. Then they had to write a story. Miss Flower asked Kim about her story.

'It's about a blue parrot that went to the city from the jungle. I got the idea from my pet,' said Kim.

'That's really good work, Kim,' Miss Flower said.

---

*Ví dụ: There were **clouds** in the sky on Monday morning. Kim likes classes with **spelling games**.*''', [
    ('Kim wrote [gap] words.', [(['eleven correct', '11 correct'], "That's eleven correct answers: Kim viết đúng mười một từ.")], 'Viết 2 từ: một con số và một từ có nghĩa là "đúng".', 'Kim đã viết … từ.'),
    ('When the children went outside, they saw a [gap] in the sky.', [(['rainbow', 'beautiful rainbow'], 'Look how beautiful that rainbow is! rainbow: cầu vồng.')], 'Kim nói gì với Mark và Tom khi nhìn lên trời?', 'Khi ra ngoài, các bạn thấy một … trên bầu trời.'),
    ("Mark's dog is called [gap].", [(['Curly'], 'his pet dog, Curly: chú chó tên là Curly.')], 'Tên riêng, viết hoa chữ cái đầu.', 'Chú chó của Mark tên là …'),
    ('Kim invited Mark [gap] to show him her parrot.', [(['to her house', 'to her home'], '"Come to my house after school": Kim nói "my house", khi kể lại đổi thành "her house".')], 'Viết 3 từ. Khi kể lại, "my" của Kim đổi thành gì?', 'Kim mời Mark … để cho bạn ấy xem con vẹt.'),
    ('[gap] break, the class had a computer lesson.', [(['After the', 'After'], 'Giờ ra chơi xong, cô Flower gọi cả lớp vào học máy tính. After the break: sau giờ ra chơi.')], 'Lớp học máy tính trước hay sau giờ ra chơi?', '… giờ ra chơi, cả lớp có tiết học máy tính.'),
    ('The children wrote a story after [gap] how to look for things on the internet.', [(['they learnt', 'they learned', 'learning', 'they had learnt', 'they had learned'], 'Cô dạy cách tìm thông tin trước (first), rồi các bạn mới viết truyện. Cô dạy (taught) nghĩa là các bạn học (learnt).')], 'Cô "taught", còn các bạn thì làm gì? Dùng quá khứ của "learn".', 'Các bạn viết truyện sau khi … cách tìm thông tin trên mạng.'),
    ("The [gap] was happy with Kim's story.", [(['teacher'], "Miss Flower, Kim's teacher, nói: That's really good work.")], 'Miss Flower là ai?', '… hài lòng với câu chuyện của Kim.')])

def dot(*answers):
    """Chấp nhận cả khi có dấu chấm cuối câu."""
    return [a + d for a in answers for d in ('', '.')]
R6 = pic(U, 'r6', 61, 0, (0.4, 0.5, 0.6, 0.6))
where = ['under the plant', 'under the leaves', 'under a plant', 'under some leaves', 'under the big leaves', 'under the green leaves', 'under the green plant', 'under a green plant', 'under the big plant', 'under a big plant']
birds = ['some parrots', 'parrots', 'the parrots', 'three parrots', 'some birds', 'birds', 'the birds', 'three birds']
rw6 = gaps('Part 6. Look and read and write (câu 1–4).', "Nhìn tranh, hoàn thành câu và trả lời câu hỏi.\n\n*Ví dụ: The kangaroos are jumping over some **rocks**. – What's the panda eating? **some leaves***", [
    ('The man in the green shirt has black hair and a [gap].', [(['moustache', 'black moustache', 'mustache', 'black mustache'], 'a moustache: ria mép, phần râu ở trên miệng.')], 'Nhìn phía trên miệng của người đàn ông.', 'Người đàn ông áo xanh có mái tóc đen và …'),
    ('The giraffe is looking at the [gap].', [(['panda', 'panda bear'], 'the panda: gấu trúc đen trắng đang ngồi ăn lá.')], 'Đầu con hươu cao cổ hướng về con vật nào?', 'Hươu cao cổ đang nhìn …'),
    ('What is the boy taking a photo of? [gap]', [(dot(*birds, *[f"he's taking a photo of {b}" for b in birds], *[f'he is taking a photo of {b}' for b in birds]), 'some parrots: mấy con vẹt đậu trên cây.')], 'Nhìn lên cành cây trước mặt bạn trai áo đỏ.', 'Bạn trai đang chụp ảnh gì?'),
    ('Where is the green and yellow snake? [gap]', [(dot(*where, *[f"it's {w}" for w in where], *[f'it is {w}' for w in where]), 'under the plant / under the leaves: ở dưới cái cây có lá to.')], 'Dùng "under". Thứ gì ở phía trên đầu con rắn?', 'Con rắn màu xanh và vàng ở đâu?')],
    imageUrl=R6)
rw6b = section('open_answer', 'Part 6 (câu 5–6). Now write two sentences about the picture.', 'Nhìn tranh ở trên và viết hai câu tiếng Anh. Viết xong thì bấm **Câu mẫu** để so sánh.', [
    dict(id='w5', question='Sentence 1', hint='The woman in the purple shirt is …ing …', sampleAnswer='The woman in the purple shirt is drinking a milkshake.', explanation='Người phụ nữ mặc áo tím đang uống sữa lắc.'),
    dict(id='w6', question='Sentence 2', hint='The baby is …ing an …', sampleAnswer='The baby is holding an ice cream.', explanation='Em bé đang cầm một cây kem.')])

voc_r1 = [
    W('cinema', 'rạp chiếu phim', '/ˈsɪnəmə/', 'n.', R1['a cinema'], 'You go to a cinema to watch a film.', 'Em đến rạp chiếu phim để xem phim.', 'A2'),
    W('bus station', 'bến xe buýt lớn', '/ˈbʌs steɪʃn/', 'n.', R1['a bus station'], 'There are a lot of buses in a bus station.', 'Ở bến xe có rất nhiều xe buýt.', 'A2'),
    W('shoulder', 'vai', '/ˈʃəʊldə/', 'n.', R1['shoulder'], 'Your shoulder is between your neck and your arm.', 'Vai nằm giữa cổ và cánh tay.', 'A2'),
    W('field', 'cánh đồng', '/fiːld/', 'n.', R1['fields'], 'There are fields in the countryside.', 'Ở nông thôn có những cánh đồng.', 'A2'),
    W('DVD', 'đĩa DVD', '/ˌdiː viː ˈdiː/', 'n.', R1['DVDs'], 'You can watch a film on a DVD.', 'Em có thể xem phim bằng đĩa DVD.', 'A2'),
    W('pasta', 'mì Ý, nui', '/ˈpæstə/', 'n.', R1['pasta'], 'Some people put tomato sauce and cheese on pasta.', 'Một số người cho sốt cà chua và phô mai lên mì Ý.', 'A2'),
    W('towel', 'khăn tắm', '/ˈtaʊəl/', 'n.', R1['a towel'], 'You use a towel to get dry.', 'Em dùng khăn tắm để lau khô người.', 'A2'),
    W('dentist', 'nha sĩ', '/ˈdentɪst/', 'n.', R1['a dentist'], 'A dentist helps you when your teeth hurt.', 'Nha sĩ giúp em khi em bị đau răng.', 'A2')]
voc_r3 = [
    W('weekend', 'cuối tuần', '/ˌwiːkˈend/', 'n.', R3['weekend'], 'They went to their grandparents for the weekend.', 'Hai bạn đến nhà ông bà chơi cuối tuần.'),
    W('move', 'chuyển động, cử động', '/muːv/', 'v.', R3['moving'], "Oh! It's moving!", 'Ôi! Nó đang chuyển động!', 'A2'),
    W('balcony', 'ban công', '/ˈbælkəni/', 'n.', R3['balcony'], 'The house has a balcony.', 'Ngôi nhà có ban công.', 'A2'),
    W('carry', 'mang, bê, bế', '/ˈkæri/', 'v.', R3['carried'], 'The girls carried the kittens upstairs.', 'Hai bạn gái bế các chú mèo con lên tầng.', 'A2'),
    W('rain', 'mưa', '/reɪn/', 'v.', R3['rained'], 'It rained at the weekend.', 'Cuối tuần trời mưa.'),
    W('cloudy', 'nhiều mây', '/ˈklaʊdi/', 'adj.', R3['cloudy'], 'It was wet and cloudy.', 'Trời ướt và nhiều mây.', 'A2'),
    W('idea', 'ý tưởng, ý kiến', '/aɪˈdɪə/', 'n.', R3['idea'], "'Good idea,' said Clare.", 'Clare nói: "Ý hay đấy."', 'A2'),
    W('basement', 'tầng hầm', '/ˈbeɪsmənt/', 'n.', R3['basement'], 'The box is in the basement.', 'Chiếc hộp ở dưới tầng hầm.', 'A2'),
    W('dream', 'giấc mơ, mơ', '/driːm/', 'n.', R3['dream'], 'It was only a dream.', 'Chỉ là một giấc mơ thôi.', 'A2')]
reading = lesson('Unit 3 – Reading & Writing (Đọc và Viết)', 'Ở thư viện, thú cưng mới của ông, ngôi sao điện ảnh, một ngày ở trường của Kim', S5[0],
                 [('Words in Part 1 – Từ vựng phần 1', voc_r1), ('Words in Part 3 – Từ vựng phần 3', voc_r3)], [rw1, rw2, rw3, rw3b, rw4, rw5, rw6, rw6b])

# ================= SPEAKING =================
sp1 = find_task(U, 109, (36, 66, 14, 'In this picture, there is a cinema near the café, but in this picture there is a bus station near the café.', 'Tranh này có rạp chiếu phim gần quán cà phê, còn tranh này có bến xe buýt gần quán cà phê.'), [
    (9, 60, 9.5, "There's a circus in this park, but there's a funfair in this park.", 'Công viên này có rạp xiếc, còn công viên này có khu vui chơi.'),
    (22, 9, 14, "There is a car park behind this hospital, but there's a market behind this hospital.", 'Sau bệnh viện này là bãi đỗ xe, còn sau bệnh viện này là khu chợ.'),
    (87, 91, 7, 'There is a bus outside the café in this picture, but there is a tractor outside the café in this one.', 'Tranh này có xe buýt ở ngoài quán cà phê, còn tranh này có máy kéo ở ngoài quán cà phê.'),
    (80, 12, 14, "Here there's a supermarket opposite the library, but here there's a sports centre opposite the library.", 'Ở đây đối diện thư viện là siêu thị, còn ở đây đối diện thư viện là trung tâm thể thao.')])

st = [pic(U, f's2_{i + 1}', 110, b, tr, rotate=-90) for i, (b, tr) in enumerate([(2, (0.5, 29.2, 1, 0.5)), (3, (1, 1, 1, 1)), (1, (1, 1, 1, 1)), (0, (1, 1, 1, 1))])]
sp2 = section('open_answer', 'Part 2. Picture story: Roller skating in the supermarket', 'Tranh 1 đã được kể mẫu. Nhìn tranh 2, 3, 4 và kể tiếp câu chuyện. Con có thể **nói to** hoặc **viết**, rồi bấm **Câu mẫu** để nghe.', [
    dict(id='p1', isExample=True, imageUrl=st[0], question='Picture 1', sampleAnswer='Jack and Zoe are going to the supermarket with their mother. Another boy, who is wearing roller skates, is going to the supermarket, too.', explanation='Jack và Zoe đang đi siêu thị cùng mẹ. Một bạn trai khác đi giày trượt patin cũng đang đến siêu thị.'),
    dict(id='p2', imageUrl=st[1], question='Where are Jack and Zoe now? What are they doing? What about their mother?', translation='Jack và Zoe đang ở đâu? Hai bạn đang làm gì? Còn mẹ thì sao?', hint='inside the supermarket, roller skates, come nearer, look at', sampleAnswer='Jack and Zoe are inside the supermarket now. The boy with the roller skates is coming nearer them. Their mum is not looking at them.', explanation='Jack và Zoe đã ở trong siêu thị. Bạn trai đi giày trượt đang lao đến gần hai bạn. Mẹ không nhìn hai bạn.'),
    dict(id='p3', imageUrl=st[2], question='Where is the boy on the roller skates now? Where are the fruit and vegetables? Where is Jack?', translation='Bạn trai đi giày trượt ở đâu rồi? Trái cây và rau ở đâu? Jack ở đâu?', hint='fall on, fruit and vegetables, on the floor', sampleAnswer='The boy with the roller skates falls on the fruit and vegetables, and then falls on Jack. The vegetables are now on the floor and Jack is on the floor, too.', explanation='Bạn trai đi giày trượt ngã vào quầy rau quả, rồi ngã vào Jack. Rau rơi xuống sàn và Jack cũng ngã xuống sàn.'),
    dict(id='p4', imageUrl=st[3], question="What is Zoe doing? What is the boy on the roller skates doing? What about Jack and Zoe's mother?", translation='Zoe đang làm gì? Bạn trai đi giày trượt đang làm gì? Còn mẹ của Jack và Zoe?', hint='help … to get up, cry, angry', sampleAnswer="Zoe is helping Jack to get up. The boy in the roller skates is crying. Jack and Zoe's mum is angry.", explanation='Zoe đang giúp Jack đứng dậy. Bạn trai đi giày trượt đang khóc. Mẹ của Jack và Zoe đang tức giận.')])

sp3 = odd_task(U, 111, [
    ('D', "The penguin is different because it's an animal. A neck, a back and a shoulder are parts of the body.", 'Chim cánh cụt khác loại vì nó là con vật. Cổ, lưng và vai là các bộ phận cơ thể.'),
    ('A', "The road is different. A road is a part of a town and you drive on it. A farmer, a cook and a pop star are all people. You don't drive on people.", 'Con đường khác loại. Đường là một phần của thị trấn và xe chạy trên đó. Bác nông dân, đầu bếp và ngôi sao nhạc pop đều là người. Xe không chạy trên người.'),
    ('D', 'The doctor is different. The island, river and forest are places in the countryside. A doctor is a person.', 'Bác sĩ khác loại. Hòn đảo, dòng sông và khu rừng là các nơi ở vùng quê. Bác sĩ là người.')],
    ('B', "The scarf is different. Pasta, salad and cheese are all food. You eat them. You don't eat a scarf. You wear it.", 'Khăn quàng khác loại. Mì Ý, sa-lát và phô mai là đồ ăn. Em không ăn khăn quàng, em quàng nó.'))

sp4 = section('open_answer', "Part 4. Let's talk about what you do after school.", 'Nghe câu hỏi (bấm loa) rồi trả lời về một ngày của con.', [
    dict(id='t1', question='What time do you go to school?', speak='What time do you go to school?', translation='Con đi học lúc mấy giờ?', hint='I go to school at …', sampleAnswer='I go to school at 8 am.', explanation='Con đi học lúc 8 giờ sáng.'),
    dict(id='t2', question='What do you like to do after school?', speak='What do you like to do after school?', translation='Con thích làm gì sau giờ học?', hint='I like to play tennis / football …', sampleAnswer='I like to play football.', explanation='Con thích chơi bóng đá.'),
    dict(id='t3', question='When do you do your homework?', speak='When do you do your homework?', translation='Con làm bài tập về nhà khi nào?', hint='after school / in the evening', sampleAnswer='I do my homework in the evening.', explanation='Con làm bài tập về nhà vào buổi tối.'),
    dict(id='t4', question='When do you eat dinner?', speak='When do you eat dinner?', translation='Con ăn tối lúc nào?', hint='I eat dinner at …', sampleAnswer='I eat dinner at 7 pm.', explanation='Con ăn tối lúc 7 giờ.')])

O = {i: f'{URL}/u{U}/s3_{i}.webp' for i in range(16)}
voc_s = [
    W('neck', 'cổ', '/nek/', 'n.', O[13], 'A neck is a part of the body.', 'Cổ là một bộ phận cơ thể.', 'A2'),
    W('back', 'lưng', '/bæk/', 'n.', O[9], 'A back is a part of the body.', 'Lưng là một bộ phận cơ thể.', 'A2'),
    W('shoulder', 'vai', '/ˈʃəʊldə/', 'n.', O[5], 'A shoulder is a part of the body.', 'Vai là một bộ phận cơ thể.', 'A2'),
    W('penguin', 'chim cánh cụt', '/ˈpeŋɡwɪn/', 'n.', O[1], 'The penguin is an animal.', 'Chim cánh cụt là một con vật.', 'A2'),
    W('road', 'con đường', '/rəʊd/', 'n.', O[14], 'You drive on a road.', 'Xe chạy trên đường.', 'A2'),
    W('farmer', 'bác nông dân', '/ˈfɑːmə/', 'n.', O[10], 'A farmer works on a farm.', 'Bác nông dân làm việc ở nông trại.', 'A2'),
    W('cook', 'đầu bếp', '/kʊk/', 'n.', O[6], 'The cook has got some pasta.', 'Chú đầu bếp có một đĩa mì Ý.', 'A2'),
    W('pop star', 'ngôi sao nhạc pop', '/ˈpɒp stɑː/', 'n.', O[2], 'The pop star is singing.', 'Ngôi sao nhạc pop đang hát.', 'A2'),
    W('island', 'hòn đảo', '/ˈaɪlənd/', 'n.', O[15], 'There is a tree on the island.', 'Trên đảo có một cái cây.', 'A2'),
    W('river', 'dòng sông', '/ˈrɪvə/', 'n.', O[11], 'The river is in the countryside.', 'Dòng sông ở vùng quê.', 'A2'),
    W('forest', 'khu rừng', '/ˈfɒrɪst/', 'n.', O[7], 'There are a lot of trees in the forest.', 'Trong rừng có rất nhiều cây.', 'A2'),
    W('doctor', 'bác sĩ', '/ˈdɒktə/', 'n.', O[3], 'A doctor is a person.', 'Bác sĩ là người.', 'A2'),
    W('pasta', 'mì Ý, nui', '/ˈpæstə/', 'n.', O[12], 'Pasta is food.', 'Mì Ý là đồ ăn.', 'A2'),
    W('salad', 'sa-lát, rau trộn', '/ˈsæləd/', 'n.', O[0], 'Salad is food.', 'Sa-lát là đồ ăn.', 'A2'),
    W('cheese', 'phô mai', '/tʃiːz/', 'n.', O[4], 'Cheese is food.', 'Phô mai là đồ ăn.', 'A2'),
    W('scarf', 'khăn quàng cổ', '/skɑːf/', 'n.', O[8], 'You wear a scarf.', 'Em quàng khăn.', 'A2')]
speaking = lesson('Unit 3 – Speaking (Nói)', 'Tìm điểm khác nhau, kể chuyện theo tranh, chọn tranh khác loại, nói về việc con làm sau giờ học', st[1],
                  [('Words in the pictures – Từ vựng trong tranh', voc_s)], [sp1, sp2, sp3, sp4])

LESSONS = [listening, reading, speaking]
