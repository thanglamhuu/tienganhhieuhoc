from mv import *

U = 7  # Movers 2, Unit 2

# ================= LISTENING =================
L1 = """
Boy: Look, Mum. My friend's family are on holiday in the jungle. || Mẹ ơi, mẹ xem này. Gia đình bạn con đang đi nghỉ ở trong rừng.
Woman: That's exciting! Which one is your friend? || Thú vị quá! Bạn của con là bạn nào?
Boy: Can you see the boy in the yellow sweater? That's Jim. || Mẹ có thấy bạn mặc áo len màu vàng không? Đó là Jim ạ.
Woman: You mean the boy standing on the rock? || Ý con là bạn đang đứng trên tảng đá à?
Boy: Yes, that's right. || Vâng, đúng rồi ạ.
# One
Woman: That man has got a huge camera! || Chú kia có cái máy ảnh to quá!
Boy: Yes. That's my friend's dad. He's called Paul. || Vâng. Đó là bố của bạn con. Chú ấy tên là Paul.
Woman: Wow, look at the parrot in the tree above his head! || Ồ, con nhìn con vẹt trên cây, ngay phía trên đầu chú ấy kìa!
Boy: Yes, it's very beautiful. He took a photo of it. || Vâng, nó đẹp lắm ạ. Chú ấy đã chụp ảnh nó.
# Two
Woman: One woman is climbing. Is she your friend's mum? || Có một cô đang leo núi. Cô ấy là mẹ của bạn con à?
Boy: The woman wearing a blue helmet? || Cô đội mũ bảo hiểm màu xanh dương ạ?
Woman: Yes. || Ừ.
Boy: No, that's my friend's aunt, Jane. Climbing is her favourite hobby. || Không ạ, đó là cô Jane, cô của bạn con. Leo núi là sở thích của cô ấy.
# Three
Woman: Did that boy drop his glasses? || Bạn kia đánh rơi kính à?
Boy: Which boy? || Bạn nào ạ?
Woman: With the yellow hat. || Bạn đội mũ màu vàng ấy.
Boy: Oh, yes. His glasses are on the ground behind him. || À, đúng rồi ạ. Kính của bạn ấy ở dưới đất, phía sau bạn ấy.
Woman: Who is he? || Bạn ấy là ai?
Boy: His name's Charlie. He's my friend's brother. || Bạn ấy tên là Charlie. Bạn ấy là anh em của bạn con.
# Four
Woman: I think I know that woman. || Hình như mẹ biết cô kia.
Boy: The woman who's sitting on the ground? || Cô đang ngồi dưới đất ạ?
Woman: Yes, the one with the grey jacket. Her name's Lily. || Ừ, cô có áo khoác màu xám ấy. Cô ấy tên là Lily.
Boy: Oh, yes. I think she's taking it off because it's hot. || À, vâng. Con nghĩ cô ấy đang cởi áo ra vì trời nóng.
Woman: Well, it is the jungle! || Thì ở trong rừng nhiệt đới mà!
# Five
Woman: Why is that man frightened? || Sao chú kia lại sợ hãi thế?
Boy: Where? || Chú nào ạ?
Woman: He's near the car. || Chú ở gần chiếc ô tô ấy.
Boy: Oh, that's Jack, the driver. There's a spider in his hair. || À, đó là chú Jack, người lái xe. Có con nhện trên tóc chú ấy.
Woman: Well, that was an exciting trip! || Ôi, chuyến đi thật là thú vị!
"""
part1 = label_task(U, 23, 0, (0, 0, 0, 0), ['Lily', 'Paul', 'Jane', 'Peter', 'Jim', 'Jack', 'Charlie'], [
    (43.5, 63.3, 'Jim', "the boy in the yellow sweater, standing on the rock.\nBạn mặc áo len vàng, đang đứng trên tảng đá.", 'VD'),
    (63.7, 50.7, 'Paul', "a huge camera; the parrot in the tree above his head = máy ảnh rất to, có con vẹt trên cây phía trên đầu. Bạn nhỏ cũng có máy ảnh nhưng không phải là người lớn (man)."),
    (6.6, 51.4, 'Jane', "One woman is climbing, a blue helmet = một cô đang leo núi, đội mũ bảo hiểm xanh. Bạn gái tóc vàng cũng đội mũ xanh nhưng là trẻ em."),
    (56.5, 97.2, 'Charlie', "the yellow hat, his glasses are on the ground behind him = đội mũ vàng, kính rơi dưới đất phía sau. Bạn đội mũ vàng đang leo núi không làm rơi kính."),
    (82, 50.7, 'Lily', "sitting on the ground, taking off the grey jacket = ngồi dưới đất, đang cởi áo khoác xám."),
    (74, 97.2, 'Jack', "near the car, a spider in his hair = ở gần ô tô, có con nhện trên tóc."),
    (38.3, 32, '', ''), (8.2, 72.3, '', ''), (21, 90.2, '', '')], L1)

L2 = """
Man: Come on, Vicky! It's a beautiful day. Let's go for a walk. || Đi nào, Vicky! Hôm nay trời đẹp quá. Ông cháu mình đi dạo nhé.
Girl: OK, Grandpa. Where do you want to go? || Vâng, ông ơi. Ông muốn đi đâu ạ?
Man: To the lake. It's really nice on sunny days. || Ra hồ. Những ngày nắng ở đó đẹp lắm.
Girl: Great! I love going to the lake! || Tuyệt quá! Cháu rất thích ra hồ chơi!
# One
Girl: What's the name of this lake, Grandpa? || Hồ này tên là gì hả ông?
Man: It's Moon Lake. || Là hồ Moon (hồ Mặt Trăng).
Girl: Is that M-O-O-N? || Viết là M-O-O-N phải không ạ?
Man: Yes. Moon Lake. It's a good name, I think. || Đúng rồi. Hồ Moon. Ông thấy tên này hay đấy.
Girl: Yes, it is. || Vâng, hay thật ạ.
# Two
Girl: Oh, look! There are lots of rabbits in that field. || Ôi, ông nhìn kìa! Có rất nhiều thỏ trên cánh đồng kia.
Man: Where? || Đâu cháu?
Girl: There. Look at them. I can see fifteen rabbits. || Kia ạ. Ông nhìn chúng kìa. Cháu thấy mười lăm con thỏ.
Man: Fifteen! That is a lot. || Mười lăm con! Nhiều thật đấy.
Girl: Yes. They're all looking for carrots. || Vâng. Con nào cũng đang tìm cà rốt.
# Three
Girl: Did you bring any drinks, Grandpa? || Ông có mang đồ uống không ạ?
Man: Yes, I brought some lemonade and two glasses. || Có, ông mang nước chanh và hai cái cốc.
Girl: Can I have some, please? || Ông cho cháu uống một chút được không ạ?
Man: Here you are. I know it's not your favourite drink. || Của cháu đây. Ông biết đây không phải đồ uống cháu thích nhất.
Girl: Oh, lemonade is fine when I'm thirsty! || Ồ, khi khát thì nước chanh cũng ngon mà ông!
# Four
Man: It's such a sunny day! I think we can swim in the lake. || Trời nắng đẹp quá! Ông nghĩ mình có thể bơi ở hồ đấy.
Girl: But Grandpa, I don't have a swimsuit! || Nhưng ông ơi, cháu không có đồ bơi!
Man: Don't worry! I brought the yellow one from home for you. || Đừng lo! Ông đã mang bộ màu vàng từ nhà đi cho cháu rồi.
Girl: Oh, good. My old one is too small. I can only wear my yellow swimsuit now. || Ôi, hay quá. Bộ cũ của cháu chật quá rồi. Giờ cháu chỉ mặc vừa bộ màu vàng thôi.
Man: Well, you're so tall! || Ừ, cháu cao lớn quá rồi mà!
# Five
Girl: Can we eat something now, Grandpa? || Giờ mình ăn gì đó được không ông?
Man: Yes, there's a nice café near here. || Được chứ, gần đây có một quán cà phê rất ngon.
Girl: Great! Can we have a sandwich? || Tuyệt! Mình ăn bánh mì kẹp được không ạ?
Man: Yes, I think they have lots of sandwiches there. || Được, ông nghĩ ở đó có nhiều loại bánh mì kẹp lắm.
Girl: Come on, Grandpa! I'm hungry! || Đi thôi ông ơi! Cháu đói rồi!
"""
part2 = gaps('Part 2. Listen and write.', '**A walk with Grandpa**\n\nNghe rồi viết một từ hoặc một số vào mỗi chỗ trống.\n\n*Ví dụ: Going to the: **lake***', [
    ('Name of lake: [gap] Lake', [(['Moon'], 'Vicky đánh vần M-O-O-N. Moon: mặt trăng.')], 'Nghe Vicky đánh vần từng chữ cái.', 'Tên của hồ'),
    ('Number of rabbits in the field: [gap]', [(['15', 'fifteen'], 'I can see fifteen rabbits: cháu thấy mười lăm con thỏ. Chú ý fifteen (15), không phải fifty (50).')], 'Câu trả lời là một con số.', 'Số con thỏ trên cánh đồng'),
    ('Grandpa gives the girl some: [gap]', [(['lemonade'], 'I brought some lemonade: ông mang nước chanh.')], 'Một loại đồ uống có vị chua ngọt.', 'Ông cho bạn gái uống một ít …'),
    ('Which swimsuit Grandpa took: the [gap] one', [(['yellow'], 'I brought the yellow one from home: ông mang bộ màu vàng. Bộ cũ (old one) thì quá chật.')], 'Từ cần điền là một màu.', 'Ông mang bộ đồ bơi nào: bộ màu …'),
    ('Food at the café: [gap]', [(['sandwiches', 'sandwich', 'a sandwich', 'lots of sandwiches'], 'They have lots of sandwiches there: ở đó có nhiều bánh mì kẹp.')], 'Món này có hai lát bánh mì, ở giữa có nhân.', 'Đồ ăn ở quán cà phê')],
    imageUrl=pic(U, 'l2', 24, (158, 388, 768, 299)), audioUrl=audio(U, 2), transcript=script(L2))

L3 = """
Man: Hello, Jim! What are you doing there? || Chào Jim! Cháu đang làm gì đấy?
Boy: Hi, Uncle Fred. I'm putting all my toys in this box. Mum wants me to put them in my bedroom. Oh, look at this tractor! I got it when I went on a school trip to a farm. || Cháu chào chú Fred. Cháu đang xếp hết đồ chơi vào hộp này. Mẹ muốn cháu cất chúng trong phòng ngủ. Ồ, chú xem chiếc máy kéo này! Cháu có nó khi trường cháu đi tham quan trang trại.
# model plane
Boy: I really like this model plane, too. It was a lot of fun to make it. || Cháu cũng rất thích chiếc máy bay mô hình này. Lắp nó vui lắm ạ.
Man: Oh, I had one like that when I was young. || Ồ, hồi nhỏ chú cũng có một chiếc giống thế.
Boy: Did you get it in the supermarket in Green Street? That's where I got this one. They had a lot of different kinds, but I liked this one best. || Chú mua ở siêu thị phố Green ạ? Cháu mua chiếc này ở đó đấy. Ở đó có nhiều loại lắm, nhưng cháu thích chiếc này nhất.
Man: No, I think I got mine at a market. || Không, chú nhớ là chú mua ở chợ.
# clown nose
Man: Where did you get that clown nose, Jim? || Cháu có cái mũi hề kia ở đâu thế, Jim?
Boy: At the hospital. I went there last week to see my friend, Peter. I bought one for him and one for me. We had a lot of fun with them and laughed a lot. || Ở bệnh viện ạ. Tuần trước cháu đến đó thăm bạn Peter. Cháu mua một cái cho bạn ấy và một cái cho cháu. Chúng cháu chơi rất vui và cười nhiều lắm.
Man: Is Peter OK now? || Giờ Peter khỏe chưa?
Boy: Yes, he's out of hospital now. || Rồi ạ, bạn ấy ra viện rồi.
# roller skates
Man: I didn't know you like roller skating. || Chú không biết là cháu thích trượt patin đấy.
Boy: Yes, I love it! I put my roller skates on and practise in the park every weekend. I got these from the shopping centre. They're really good. || Vâng, cháu mê lắm! Cuối tuần nào cháu cũng đi giày patin ra công viên tập. Cháu mua đôi này ở trung tâm mua sắm. Đi thích lắm ạ.
Man: That's great! || Tuyệt quá!
# train
Man: That was a present from me! || Cái đó là quà của chú tặng cháu mà!
Boy: The toy train? Yes, I play with it a lot. || Đoàn tàu đồ chơi ạ? Vâng, cháu hay chơi nó lắm.
Man: We got it in the city on your birthday. || Chú cháu mình mua nó ở thành phố vào sinh nhật cháu.
Boy: No, Uncle Fred, that was a different trip! We got it when we went to see Grandma. She was on holiday on an island. || Không phải đâu chú Fred, đó là chuyến đi khác! Mình mua nó khi đi thăm bà. Lúc đó bà đang đi nghỉ trên một hòn đảo.
Man: Oh, yes! You're right! || À, ừ! Cháu nói đúng!
# rabbit
Boy: I got this toy rabbit when I was three. || Cháu có con thỏ đồ chơi này từ hồi ba tuổi.
Man: Really? Is it your oldest toy? || Thật à? Nó là món đồ chơi lâu nhất của cháu à?
Boy: Yes, and it's got a funny story. A little girl had one like it on a beach. I started to cry because I wanted it. So, Mum and Dad bought this for me at the funfair near there. And they got me some ice cream, too! I was so happy that day! || Vâng, và nó có một câu chuyện buồn cười lắm. Ở bãi biển, có một em gái có con thỏ giống thế này. Cháu òa khóc vì cũng muốn có. Thế là bố mẹ mua con này cho cháu ở khu vui chơi gần đó. Bố mẹ còn mua kem cho cháu nữa! Hôm đó cháu vui lắm!
Man: Oh, that's a nice story! || Ồ, câu chuyện dễ thương quá!
"""
toys = [('tractor', 'E', 'I got it when I went on a school trip to a farm: có khi đi tham quan trang trại.'),
        ('clown nose', 'G', 'At the hospital: Jim mua mũi hề ở bệnh viện khi đến thăm Peter.'),
        ('model plane', 'A', 'the supermarket in Green Street: mua ở siêu thị. Chợ (market) là nơi chú Fred mua chiếc của chú.'),
        ('train', 'H', 'She was on holiday on an island: mua khi đi thăm bà trên đảo. Chú Fred nói "in the city" là nhớ nhầm.'),
        ('rabbit', 'D', 'Chuyện xảy ra ở bãi biển (on a beach), nên sách chọn tranh bãi biển.\n(Trong bài nghe, Jim nói bố mẹ mua con thỏ ở khu vui chơi gần bãi biển: "at the funfair near there". Vì vậy chọn C – khu vui chơi cũng được tính đúng.)'),
        ('roller skates', 'B', 'I got these from the shopping centre: mua ở trung tâm mua sắm. Công viên là nơi Jim tập trượt.')]
Lp = {n: pic(U, 'l3_' + n.replace(' ', '_'), 25, i, (2, 2, 2, 2)) for i, (n, _, _) in enumerate(toys)}
Lo = [pic(U, f'l3_{c}', 26, i, (1, 1, 1, 1)) for i, c in enumerate('ABCDEFGH')]
part3 = section('picture_match', 'Part 3. Listen and write a letter in each box.',
                '**Jim is telling his Uncle Fred about his toys and about the different places where he got them. Which toy did he get in each place?**\n\nJim kể cho chú Fred nghe về các món đồ chơi và những nơi Jim có được chúng. Nghe rồi chạm vào từng món đồ chơi và chọn tranh nơi Jim đã có nó.',
                [dict(id=n.replace(' ', '_'), question=n, imageUrl=Lp[n], answer=a, explanation=e, **({'isExample': True} if n == 'tractor' else {'acceptedAnswers': ['C']} if n == 'rabbit' else {})) for n, a, e in toys],
                pictureOptions=[dict(id=c, imageUrl=Lo[i]) for i, c in enumerate('ABCDEFGH')], audioUrl=audio(U, 3), transcript=script(L3))

L4 = """
# When was Mary's birthday?
Girl: Did you know that it was Mary's birthday last week? || Cậu có biết tuần trước là sinh nhật Mary không?
Boy: Oh, yes! It was on the 7th, right? || À, có! Là ngày mùng 7, đúng không?
Girl: No, it was on the 8th of July, but she had her party on a different day? || Không, là ngày mùng 8 tháng Bảy, nhưng bạn ấy tổ chức tiệc vào hôm khác.
Boy: When did she have it? || Bạn ấy tổ chức hôm nào?
Girl: On the 10th. || Hôm mùng 10.
# One. Where did Julia go yesterday?
Woman: How's Peter, Julia? Did you see him? || Peter thế nào rồi, Julia? Con có gặp bạn ấy không?
Girl: Yes, I went to the hospital yesterday. He was in bed, but his leg is getting better. || Có ạ, hôm qua con đến bệnh viện. Bạn ấy nằm trên giường, nhưng chân đang đỡ dần rồi.
Woman: How did he hurt it? || Sao bạn ấy bị đau chân?
Girl: He fell when he was at the funfair. || Bạn ấy bị ngã khi chơi ở khu vui chơi ạ.
Woman: Oh dear! Let's go get him some comic books to read from the shopping centre. || Ôi trời! Mình ra trung tâm mua sắm mua vài quyển truyện tranh cho bạn ấy đọc nhé.
# Two. How much milk goes in the pancakes?
Woman: Charlie, how much milk have we got? I'm making breakfast. || Charlie, nhà mình còn bao nhiêu sữa? Mẹ đang làm bữa sáng.
Boy: How much do you need, Mum? || Mẹ cần bao nhiêu ạ?
Woman: Three glasses. Two glasses for the pancakes. And one glass for you to drink. || Ba cốc. Hai cốc để làm bánh kếp. Và một cốc cho con uống.
Boy: OK, then. There's lots. We have three bottles! || Thế thì đủ ạ. Còn nhiều lắm. Nhà mình có ba chai!
# Three. What's the matter with Fred?
Woman: Are you all right, Fred? You look sick. Is it a stomach-ache? || Con có sao không, Fred? Trông con có vẻ ốm. Con đau bụng à?
Boy: No, Mum. I think I have a temperature. || Không ạ, mẹ ơi. Con nghĩ là con bị sốt.
Woman: Oh dear! And your brother has a terrible cough! || Ôi trời! Mà em con thì đang ho nặng!
Boy: Do I need to go to the doctor? || Con có phải đi bác sĩ không ạ?
Woman: Yes. You both do! || Có. Cả hai đứa đều phải đi!
# Four. Where does Lily want to go in the afternoon?
Man: Let's go to the cinema this afternoon, Lily. || Chiều nay bố con mình đi xem phim nhé, Lily.
Girl: I have a better idea – let's go to the circus! || Con có ý hay hơn, mình đi xem xiếc đi ạ!
Man: But your brother doesn't like the circus! || Nhưng anh con không thích xiếc!
Girl: I know. He likes watching films but I think that's boring. || Con biết ạ. Anh ấy thích xem phim nhưng con thấy xem phim chán lắm.
Man: I know! You both like the zoo. Let's go there today! || Bố nghĩ ra rồi! Cả hai con đều thích sở thú. Hôm nay mình đến đó nhé!
# Five. How did Jane go to the supermarket?
Girl: Dad, I'm home! || Bố ơi, con về rồi!
Man: Oh, wow! Let me help you with those bags. Did you go to the supermarket? || Ồ! Để bố xách túi giúp con. Con đi siêu thị à?
Girl: Yes. Mum drove me to school in the morning and she asked me to get some things in the afternoon. || Vâng. Buổi sáng mẹ lái xe đưa con đến trường và mẹ nhờ con chiều mua vài thứ.
Man: But you didn't have your bike! || Nhưng con đâu có mang xe đạp!
Girl: That's OK, Dad. I took the bus. || Không sao đâu bố. Con đi xe buýt ạ.
"""
def tick(qs):
    out = []
    for k, (page, first, q, vi, key, why) in enumerate(qs):
        out.append(dict(id=f'k{k}', question=q, translation=vi, answer=key, explanation=why,
                        pictureOptions=[dict(id=c, imageUrl=pic(U, f'l4_{k}{c}', page, first + i, (1, 1, 1, 1))) for i, c in enumerate('ABC')],
                        **({'isExample': True} if k == 0 else {})))
    return out
part4 = section('picture_choice', 'Part 4. Listen and tick the box.', 'Nghe từng đoạn hội thoại rồi chọn tranh đúng.', tick([
    (27, 0, "When was Mary's birthday?", 'Sinh nhật Mary là hôm nào?', 'A', ''),
    (27, 3, 'Where did Julia go yesterday?', 'Hôm qua Julia đi đâu?', 'A', 'I went to the hospital yesterday: hôm qua Julia đến bệnh viện. Khu vui chơi là nơi Peter bị ngã, còn trung tâm mua sắm là nơi hai mẹ con sắp đến.'),
    (27, 6, 'How much milk goes in the pancakes?', 'Làm bánh kếp cần bao nhiêu sữa?', 'B', 'Two glasses for the pancakes: hai cốc để làm bánh. Cốc thứ ba là để Charlie uống.'),
    (28, 0, "What's the matter with Fred?", 'Fred bị làm sao?', 'A', 'I think I have a temperature: Fred bị sốt. Bạn ấy không đau bụng, còn người bị ho là em của Fred.'),
    (28, 3, 'Where does Lily want to go in the afternoon?', 'Buổi chiều Lily muốn đi đâu?', 'C', "let's go to the circus: Lily muốn đi xem xiếc. Rạp phim và sở thú là ý của bố."),
    (28, 6, 'How did Jane go to the supermarket?', 'Jane đi siêu thị bằng gì?', 'A', 'I took the bus: Jane đi xe buýt. Mẹ lái ô tô đưa Jane đến trường buổi sáng, còn xe đạp thì Jane không mang.')]),
    audioUrl=audio(U, 4), transcript=script(L4))

L5 = """
Man: Can you colour this picture of the countryside now? || Bây giờ cháu tô màu bức tranh vùng quê này nhé?
Girl: Yes! Those children went for a walk in the forest, I think. || Vâng ạ! Cháu nghĩ các bạn này vừa đi dạo trong rừng.
Man: That's right. The girl's got a map in her hand. I'd like you to colour that. || Đúng rồi. Bạn gái cầm tấm bản đồ trên tay. Cháu tô tấm bản đồ đó nhé.
Girl: All right. || Vâng ạ.
Man: Colour it blue. || Tô màu xanh dương.
# One
Man: Now, please colour the seat. Can you see it? || Bây giờ cháu tô cái ghế nhé. Cháu có thấy nó không?
Girl: Yes, it's under the tree. || Có ạ, nó ở dưới gốc cây.
Man: That's right. Can you make it orange? || Đúng rồi. Cháu tô nó màu cam được không?
Girl: OK! ... And there's a spider on it! || Được ạ! ... Có một con nhện trên ghế kìa!
Man: Yes, there is. || Ừ, đúng thế.
# Two
Girl: I'd like to colour a flower now. || Giờ cháu muốn tô một bông hoa.
Man: OK. Colour the flower that's got three leaves on it. || Được. Cháu tô bông hoa có ba chiếc lá nhé.
Girl: How about colouring it red? || Cháu tô màu đỏ được không ạ?
Man: Yes, that's a very good idea. || Được, ý hay lắm.
Girl: Great! || Tuyệt quá!
# Three
Girl: Look at that bear! It's playing with something. || Chú nhìn con gấu kìa! Nó đang nghịch cái gì đó.
Man: Yes, it is. But I'd like you to colour a rock now. || Ừ, đúng vậy. Nhưng bây giờ cháu tô một tảng đá nhé.
Girl: The one in the river? || Tảng đá ở giữa sông ạ?
Man: No. Colour the one at the top of the picture. It's in the field. Make it grey. || Không. Cháu tô tảng đá ở phía trên bức tranh. Nó ở trên cánh đồng. Tô màu xám nhé.
Girl: OK. || Vâng ạ.
# Four
Girl: Can I do some writing too? || Cháu viết chữ nữa được không ạ?
Man: Yes. Please write the word 'curly'. || Được. Cháu viết từ "curly" nhé.
Girl: Where? On the dog? || Viết ở đâu ạ? Trên con chó ạ?
Man: Yes please, on his coat. He's got that kind of hair! || Đúng rồi, trên áo của nó. Lông nó cũng xoăn như thế mà!
# Five
Man: Now, one last thing. Colour the boy's scarf. || Giờ còn một thứ cuối cùng. Cháu tô chiếc khăn quàng của bạn trai nhé.
Girl: All right. Shall I colour it purple? || Vâng ạ. Cháu tô màu tím nhé?
Man: That's a nice colour but I'd like you to make it green. || Màu đó đẹp đấy, nhưng chú muốn cháu tô màu xanh lá.
Girl: Oh! OK. || Ồ! Vâng ạ.
Man: Thank you! Well done! || Cảm ơn cháu! Cháu giỏi lắm!
"""
part5 = colour_task(U, 29, 0, [
    dict(isExample=True, answer='blue', x=48, y=60, r=7, explanation=''),
    dict(answer='orange', x=75.5, y=93, r=12, areas=[
        [(61.5,92.8),(63.7,91.4),(66.2,90.3),(68,89.4),(78,89.7),(89.5,90.2),(89.4,91.2),(87.8,93),(85.4,95.1),(73,94.5),(61.5,93.9)],
        [(65.2,94.1),(68.1,94.3),(69.8,95.2),(69.7,96),(67.2,98.9),(64.5,98.9),(64.4,97.7),(66,96.8)],
        [(78.9,94.8),(83,95),(83.6,95.7),(83.6,96.6),(81.5,99.3),(78.4,99.4),(78.4,98.2),(80,97.3)]], explanation="the seat under the tree: cái ghế dưới gốc cây, có con nhện ở trên."),
    dict(answer='red', x=6.5, y=88.5, r=5.2, areas=[
        [(3,86.4),(3.5,85.7),(4.7,85.5),(4.2,84.9),(5,84.5),(6.2,84.7),(6.9,85.3),(7.8,84.9),(8.9,84.7),(9.3,85.1),(8.9,85.7),(9.6,86.1),(9.4,86.7),(8.3,86.9),(8,87.6),(7.3,87.7),(6.6,87),(5.9,87.4),(5,87.8),(4.3,87.6),(4.1,87.1),(4.5,86.7),(3.7,86.8)]], explanation="the flower that's got three leaves on it: bông hoa có ba chiếc lá. Hai bông kia chỉ có hai lá và một lá."),
    dict(answer='grey', x=76.8, y=24.3, r=5.8, areas=[[(71.8,25),(72.1,23.9),(73,22.9),(74.4,22.1),(76,21.6),(77.5,21.4),(79,21.7),(80.2,22.3),(81.2,23.3),(81.8,24.5),(82,26),(81.5,27),(79,27.1),(76.5,27.1),(74.6,27),(73.2,26.4),(71.9,25.8)]], explanation="the rock at the top of the picture, in the field: tảng đá phía trên, ở cánh đồng, không phải tảng đá giữa sông."),
    dict(kind='write', answer='CURLY', acceptedAnswers=['curly'], x=42.5, y=84.8, explanation="Write the word 'curly' on the dog's coat: viết lên áo của chú chó. Curly: xoăn."),
    dict(answer='green', x=10, y=53, r=6.8, areas=[
        [(11,50),(11.6,49.6),(12.4,49.2),(12.6,50.2),(13.2,51),(14.2,51.4),(15.4,51.7),(17,51.8),(16.6,52.6),(15.9,53.2),(14.8,53.5),(13.8,53.6),(12.8,53.5),(12,53.1),(11.6,52.2),(11.3,51)],
        [(11,50),(9.5,50.6),(8,50.9),(5.2,51),(3.8,51.4),(3,52),(2.8,53),(3,54),(3.4,55),(3.1,56),(2.6,56.6),(4,56.9),(5.4,56.6),(6.3,56),(6.6,55.4),(6.3,54.9),(5.4,54.2),(5.3,53.6),(6,53),(7.2,52.4),(8.5,51.5),(10,50.8),(11,50.5)]], explanation="the boy's scarf: khăn quàng của bạn trai (bạn đi phía sau)."),
], L5)

W = word
voc_toys = [
    W('tractor', 'máy kéo', '/ˈtræktə/', 'n.', Lp['tractor'], 'Look at this tractor!', 'Chú xem chiếc máy kéo này!', 'A2'),
    W('clown nose', 'mũi chú hề', '/ˈklaʊn nəʊz/', 'n.', Lp['clown nose'], 'Where did you get that clown nose?', 'Cháu có cái mũi hề kia ở đâu thế?', 'A2'),
    W('model plane', 'máy bay mô hình', '/ˈmɒdl pleɪn/', 'n.', Lp['model plane'], 'I really like this model plane.', 'Cháu rất thích chiếc máy bay mô hình này.', 'A2'),
    W('train', 'tàu hỏa', '/treɪn/', 'n.', Lp['train'], 'The toy train? Yes, I play with it a lot.', 'Đoàn tàu đồ chơi ạ? Vâng, cháu hay chơi nó lắm.'),
    W('rabbit', 'con thỏ', '/ˈræbɪt/', 'n.', Lp['rabbit'], 'I got this toy rabbit when I was three.', 'Cháu có con thỏ đồ chơi này từ hồi ba tuổi.'),
    W('roller skates', 'giày trượt patin', '/ˈrəʊlə skeɪts/', 'n.', Lp['roller skates'], 'I put my roller skates on.', 'Cháu đi giày patin vào.', 'A2')]
voc_places = [
    W('supermarket', 'siêu thị', '/ˈsuːpəmɑːkɪt/', 'n.', Lo[0], 'Did you get it in the supermarket?', 'Chú mua nó ở siêu thị ạ?'),
    W('shopping centre', 'trung tâm mua sắm', '/ˈʃɒpɪŋ ˌsentə/', 'n.', Lo[1], 'I got these from the shopping centre.', 'Cháu mua đôi này ở trung tâm mua sắm.', 'A2'),
    W('funfair', 'khu vui chơi, hội chợ', '/ˈfʌnfeə/', 'n.', Lo[2], 'They bought this for me at the funfair.', 'Bố mẹ mua nó cho cháu ở khu vui chơi.', 'A2'),
    W('beach', 'bãi biển', '/biːtʃ/', 'n.', Lo[3], 'A little girl had one like it on a beach.', 'Ở bãi biển, một em gái có con giống thế.'),
    W('farm', 'trang trại', '/fɑːm/', 'n.', Lo[4], 'I went on a school trip to a farm.', 'Cháu đi tham quan trang trại cùng trường.'),
    W('market', 'chợ', '/ˈmɑːkɪt/', 'n.', Lo[5], 'I think I got mine at a market.', 'Chú nhớ là chú mua ở chợ.'),
    W('hospital', 'bệnh viện', '/ˈhɒspɪtl/', 'n.', Lo[6], "He's out of hospital now.", 'Bạn ấy ra viện rồi.'),
    W('island', 'hòn đảo', '/ˈaɪlənd/', 'n.', Lo[7], 'She was on holiday on an island.', 'Bà đang đi nghỉ trên một hòn đảo.', 'A2')]
listening = lesson('Movers 2 · Unit 2 – Listening (Nghe)', 'Kỳ nghỉ trong rừng, đi dạo với ông, đồ chơi và nơi chốn', pic(U, 'thumb_l', 23, 0, (34, 0, 8, 49)),
                   [('Toys – Đồ chơi', voc_toys), ('Places – Nơi chốn', voc_places)], [part1, part2, part3, part4, part5])

# ================= READING & WRITING =================
names1 = ['a bottle', 'a balcony', 'buildings', 'toothpaste', 'a swimsuit', 'stars', 'a shark', 'rain']
R1 = {n: pic(U, 'r1_' + n.split()[-1], 30, i, (2, 2, 2, 20.5)) for i, n in enumerate(names1)}
rw1 = section('picture_match', 'Part 1. Look and read. Choose the correct words.', 'Đọc từng câu, rồi chạm vào tranh có từ đúng. Bấm loa để nghe từ.', [
    dict(id='vd', isExample=True, question='People live and work in these, and there are more of them in cities than in the countryside.', translation='Mọi người sống và làm việc trong những nơi này, và ở thành phố có nhiều hơn ở nông thôn.', answer='C', explanation=''),
    dict(question='This is water that falls from the sky, and it helps plants and trees grow.', translation='Đây là nước rơi từ trên trời xuống, giúp cây cối lớn lên.', hint='Khi có thứ này, em cần mặc áo mưa hoặc che ô.', answer='H', explanation='rain: mưa. "water that falls from the sky" là nước rơi từ trên trời.'),
    dict(question='This huge fish has got big teeth and likes eating smaller fish!', translation='Loài cá khổng lồ này có răng to và thích ăn những con cá nhỏ hơn!', hint='Loài cá này sống ở biển và trông rất đáng sợ.', answer='G', explanation='a shark: cá mập.'),
    dict(question="Some people like to sit here when it's sunny.", translation='Một số người thích ngồi ở đây khi trời nắng.', hint='"here" cho biết đây là một nơi, thường ở trên tầng của ngôi nhà.', answer='B', explanation='a balcony: ban công. "sit here" (ngồi ở đây) nên từ cần tìm là một nơi.'),
    dict(question='Sometimes, you can see many of these in the sky at night.', translation='Đôi khi em có thể thấy rất nhiều thứ này trên bầu trời ban đêm.', hint='"these" cho biết từ cần tìm ở số nhiều. Chúng sáng lấp lánh.', answer='F', explanation='stars: các ngôi sao. "in the sky at night" là trên bầu trời ban đêm.'),
    dict(question='People use this to clean their teeth.', translation='Mọi người dùng thứ này để làm sạch răng.', hint='Em dùng nó cùng với bàn chải, sáng và tối.', answer='D', explanation='toothpaste: kem đánh răng.')],
    pictureOptions=[dict(id='ABCDEFGH'[i], imageUrl=R1[n], text=n) for i, n in enumerate(names1)])

rw2 = mcq('Part 2. Read the text and choose the best answer.', "Anna đang nói chuyện với Alex. Chọn câu trả lời đúng nhất của Alex.\n\n*Ví dụ: **Anna:** Hi, Alex. What are you doing? – **Alex:** I'm drawing a picture.*", [
    ("Anna: Oh, that's a nice picture of a horse!", ['It was a horse.', "It isn't a horse. It's a donkey.", "I don't like horses."], 'B', 'Anna tưởng là con ngựa. Alex sửa lại: "It isn\'t a horse. It\'s a donkey." = Không phải ngựa, là con lừa.', 'Alex muốn nói cho Anna biết đúng con vật trong tranh.', 'Ồ, bức tranh con ngựa đẹp quá!'),
    ('Anna: Why are you drawing that?', ["It's my picture.", 'I can do it.', "It's homework."], 'C', '"Why" hỏi lý do. "It\'s homework" = Đây là bài tập về nhà.', 'Câu hỏi bắt đầu bằng "Why" (tại sao).', 'Sao cậu lại vẽ nó?'),
    ('Anna: Which teacher asked you to do it?', ['Mr Sand.', "He's my teacher.", "I'm not doing it."], 'A', '"Which teacher" hỏi thầy cô nào, nên trả lời bằng tên: "Mr Sand".', '"Which teacher" hỏi thầy cô nào.', 'Thầy cô nào giao bài này cho cậu?'),
    ('Anna: Is he the one with the blond hair?', ['Yes, he has.', "Yes, he's it.", "Yes, that's him."], 'C', '"Is he…?" không trả lời bằng "he has". Nói "Yes, that\'s him." = Đúng, là thầy ấy.', 'Câu hỏi bắt đầu bằng "Is he…?".', 'Có phải thầy tóc vàng không?'),
    ("Anna: He's new. Do you like him?", ['Yes, he likes me.', "Yes, I'm funny.", "Yes, he's funny."], 'C', 'Anna hỏi Alex có thích thầy không. "Yes, he\'s funny." = Có, thầy ấy vui tính.', 'Câu trả lời cần nói về thầy, và cho biết vì sao Alex thích thầy.', 'Thầy ấy mới đến. Cậu có thích thầy không?'),
    ('Anna: Cool! I like teachers who make me laugh.', ['So, do I!', 'Do I?', "I'm all right."], 'A', '"So do I!" = Tớ cũng vậy! Dùng để đồng ý với câu có động từ thường (I like…).\n(Sách in "So, do I!", cách viết đúng là "So do I!", không có dấu phẩy.)', 'Alex cũng thích giống Anna.', 'Hay quá! Tớ thích những thầy cô làm tớ cười.')],
    imageUrl=pic(U, 'r2', 32, 0, (0.7, 1, 0.7, 1)))

bank = ['parents', 'cage', 'took', 'threw', 'lose', 'surprised', 'trip', 'building', 'falling']
R3 = {n: pic(U, 'r3_' + n, 35, ((196, 450, 704)[i % 3], (395, 582, 779)[i // 3], 205, 115), (1.5, 2, 1.5, 2)) for i, n in enumerate(bank)}
rw3 = gaps('Part 3. Read the story. Choose a word from the box.', 'Đọc truyện, chạm vào một từ trong hộp rồi chạm vào chỗ trống. Có vài từ không dùng đến.\n\n*Ví dụ: Last Sunday, my **parents** brought my little sister, Anna, and me to the zoo.*', [
    ("Last Sunday, my parents brought my little sister, Anna, and me to the zoo in our city. It was Anna's first [gap] to the zoo, so she was very happy.", [(['trip'], "first trip to the zoo: chuyến đi sở thú đầu tiên.")], '', ''),
    ("First, we bought our tickets and then we went inside.\n\nAnna really wanted to see the monkeys, so we went there first. All of the monkeys were inside a big [gap].", [(['cage'], 'a big cage: một cái chuồng lớn. Khỉ ở sở thú sống trong chuồng, không phải trong tòa nhà (building).')], '', ''),
    ("Anna stood in front of them and smiled at them. Then, a young monkey put its hand out and took Anna's hat! We were really [gap].", [(['surprised'], 'were really + tính từ. Con khỉ bất ngờ lấy mũ nên cả nhà rất ngạc nhiên (surprised).')], '', ''),
    ("'Give it back!' Anna said, but the monkey put the hat on its head and jumped up and down.\n\nNow, Anna was sad. She didn't want to [gap] her hat.", [(['lose'], 'want to + động từ nguyên thể. lose her hat: mất chiếc mũ.')], '', ''),
    ("'Look, I think that's the little monkey's mum!' Dad said. The mum monkey was very angry, so the little monkey [gap] the hat back to Anna. 'Sorry, little monkey', Anna said, 'but you mustn't take people's hats!'", [(['threw'], 'threw … back: ném trả lại. threw là quá khứ của throw. "took" (lấy) thì ngược nghĩa.')], '', '')],
    bank=bank, bank_images=[R3[b] for b in bank], paragraph=True)
rw3b = mcq('Part 3 (câu 6). Now choose the best name for the story.', 'Chọn tên hay nhất cho câu chuyện ở trên.', [
    ('What is the best name for the story?', ['Finding a monkey', 'Anna buys a hat', 'The naughty monkey'], 'C', 'Câu chuyện kể về chú khỉ nghịch ngợm lấy mũ của Anna. Không ai đi tìm khỉ, và Anna cũng không mua mũ.', 'Tên truyện phải nói được ý của cả câu chuyện.', 'Tên nào hay nhất cho câu chuyện?')])

rw4 = choice_text('Part 4. Read the text. Choose the right words.', '**Whales** – Đọc bài về loài cá voi và chọn từ đúng.\n\n*Ví dụ: Whales are **huge** animals that live in the sea.*', [
    'Whales are huge animals that live in the sea. There are more than 80 different kinds of whales, but the blue whale is the biggest of ',
    (['every', 'any', 'all'], 'all', 'the biggest of all: to nhất trong tất cả.'), '.\n\nWhales live in really big families and they ',
    (['travelling', 'travelled', 'travel'], 'travel', 'Nói về thói quen (all year round) nên dùng hiện tại đơn: they travel.'), " around the world all year round because they don't like cold waters.\n\nWhales make a lot ",
    (['of', 'from', 'in'], 'of', 'a lot of noise: rất nhiều tiếng ồn.'), " noise, too. They love singing, and their songs help them 'talk' to their families. They are the ",
    (['loud', 'louder', 'loudest'], 'loudest', 'the … in the world là so sánh nhất: the loudest (kêu to nhất).'), ' animals in the world.\n\nWhales are beautiful, and it is exciting to watch them ',
    (['which', 'what', 'when'], 'when', 'when they are swimming: khi chúng đang bơi.'), ' they are swimming in the sea.'],
    imageUrl=pic(U, 'r4', 36, (320, 503, 652, 249), (0.7, 1.5, 0.7, 1.5)))

S5 = [pic(U, f'r5_{i + 1}', 38 + i, 0, (0.7, 1, 0.7, 1)) for i in range(3)]
rw5 = gaps('Part 5. Read the story. Write some words to complete the sentences.', f'''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

### Mary goes shopping

![Mary và mẹ đi vào thị trấn]({S5[0]})

It was 9 am on Saturday, and Mary was asleep when her mum came into her room. 'Wake up, Mary,' she said. 'We need to go shopping.' 'All right, Mum,' said Mary. She didn't like shopping, but she got up and got dressed.

After breakfast, Mary put on her coat and hat and went outside with her mum. It was very cold, and they walked quickly to town.

![Trước cửa hàng quần áo]({S5[1]})

Mary and her mum went to a bookshop first. There, they bought three new books to read.

Then, they went to a clothes shop to buy presents for Mary's aunt. There, they got a new scarf and a pretty sweater. The shopping bags were big, but Mary wanted to carry them all.

'Can you carry all those, Mary?' asked her mother. 'Yes, Mum. I'm not tired,' said Mary.

![Chiếc váy xanh]({S5[2]})

When it started to rain, Mary and her mum ran inside another clothes shop. Buying clothes was very boring for Mary, so she sat down and her mum looked around.

'Look, Mary,' said her mum. She had a beautiful blue dress in her hands. 'That's so pretty,' said Mary. 'Let's buy it. You can wear it at Aunt Julia's birthday party,' her mum said.

'Thanks, Mum,' Mary said, 'Sometimes, shopping is fun!'

---

*Ví dụ: Mary was **asleep** at nine o'clock on Saturday morning. Mary's mother wanted to **go shopping**.*''', [
    ('Mary wore a [gap] when she went outside.', [(['coat and hat', 'coat and a hat', 'hat and coat', 'hat and a coat'], 'Mary put on her coat and hat: Mary mặc áo khoác và đội mũ.')], 'Đọc lại đoạn 2: Mary mặc và đội gì? Có hai thứ.', 'Mary mặc … khi ra ngoài.'),
    ('The weather was [gap] that morning.', [(['cold', 'very cold'], 'It was very cold: trời rất lạnh.')], 'Vì sao hai mẹ con đi nhanh?', 'Sáng hôm đó thời tiết …'),
    ('They bought [gap] in the first shop.', [(['three new books', '3 new books', 'books', 'new books', 'three books', '3 books', 'some books', 'some new books'], 'They went to a bookshop first. There, they bought three new books: ba quyển sách mới.')], 'Cửa hàng đầu tiên bán gì?', 'Ở cửa hàng đầu tiên họ mua …'),
    ("The scarf and sweater were [gap] for Mary's aunt.", [(['presents'], "to buy presents for Mary's aunt: mua quà cho cô của Mary.")], 'Mua đồ để tặng thì gọi là gì? Nhớ dùng số nhiều.', 'Khăn quàng và áo len là … cho cô của Mary.'),
    ('Mary carried all [gap] because she wanted to.', [(['the shopping bags', 'the bags', 'shopping bags', 'the big bags', 'of the bags', 'their shopping bags', 'their bags'], 'The shopping bags were big, but Mary wanted to carry them all: Mary muốn xách hết các túi.')], '"them all" trong bài là những thứ gì?', 'Mary xách tất cả … vì bạn ấy muốn thế.'),
    ('They ran inside a shop because it [gap].', [(['started to rain', 'rained', 'started raining', 'was raining', 'began to rain'], 'When it started to rain, Mary and her mum ran inside: trời bắt đầu mưa.')], 'Thời tiết thay đổi thế nào?', 'Họ chạy vào cửa hàng vì trời …'),
    ("Mary's mother found a [gap] for Mary.", [(['beautiful blue dress', 'dress', 'blue dress', 'beautiful dress', 'pretty dress', 'pretty blue dress'], 'She had a beautiful blue dress in her hands: mẹ cầm một chiếc váy xanh rất đẹp.')], 'Mẹ cầm gì trên tay? Mary sẽ mặc nó đến tiệc sinh nhật.', 'Mẹ tìm được một … cho Mary.')])

def forms(*a):
    return [x + d for x in a for d in ('', '.')]
rw6 = gaps('Part 6. Look and read and write (câu 1–4).', 'Nhìn tranh, hoàn thành câu và trả lời câu hỏi.\n\n*Ví dụ: The young boy is playing with **a toy train**. – What is the woman buying? **fruit and vegetables***', [
    ('The man with the beard is wearing a blue [gap].', [(['sweater', 'jumper', 'pullover'], 'a blue sweater: chiếc áo len màu xanh dương.')], 'Nhìn áo của người đàn ông có râu. Áo này mặc khi trời lạnh.', 'Người đàn ông có râu mặc một chiếc … màu xanh dương.'),
    ('The blonde woman has got two [gap].', [(['shopping bags', 'bags', 'white bags', 'big bags', 'plastic bags'], 'two shopping bags: hai túi đồ. Có "two" nên danh từ thêm -s.')], 'Cô ấy cầm gì ở hai tay? Nhớ dùng số nhiều.', 'Cô tóc vàng có hai …'),
    ("What's the small white dog doing? [gap]", [(forms('eating a sandwich', "it's eating a sandwich", 'it is eating a sandwich', "he's eating a sandwich", 'he is eating a sandwich', "it's eating", 'it is eating', 'eating', "the dog is eating a sandwich", "the small white dog is eating a sandwich", "it's eating the sandwich", 'it is eating the sandwich', 'eating the sandwich'), "It's eating a sandwich: nó đang ăn bánh mì kẹp.")], 'Bắt đầu bằng "It\'s …ing". Nhìn miệng của chú chó nhỏ.', 'Chú chó trắng nhỏ đang làm gì?'),
    ('Who has got cheese on the table? [gap]', [(forms('the woman with the red hair', 'the woman with red hair', 'the red-haired woman', 'the red haired woman', 'the woman with the red hair has', 'the woman with red hair has', 'the woman with the red hair has got cheese on the table', 'the woman with red hair has got cheese on the table', 'the woman with the red hair has got cheese', 'the woman with red hair has got cheese', 'the woman in the blue shirt', 'the woman with the short red hair', 'the woman with short red hair'), 'The woman with the red hair: cô bán hàng tóc đỏ.')], 'Ai đứng sau bàn có phô mai? Tả màu tóc: The woman with …', 'Ai có phô mai trên bàn?')],
    imageUrl=pic(U, 'r6', 41, 0, (0.5, 0.4, 0.5, 0.4)))
rw6b = section('open_answer', 'Part 6 (câu 5–6). Now write two sentences about the picture.', 'Nhìn tranh ở trên và viết hai câu tiếng Anh. Viết xong thì bấm **Câu mẫu** để so sánh.', [
    dict(id='w5', question='Sentence 1', hint='There is … / There are … on the table.', sampleAnswer='There are lots of bottles of sauce on the table.', explanation='Có rất nhiều chai nước sốt trên bàn.'),
    dict(id='w6', question='Sentence 2', hint='The boy has got … shoes.', sampleAnswer='The boy has got red and white shoes.', explanation='Bạn trai có đôi giày màu đỏ và trắng.')])

voc_r1 = [
    W('bottle', 'cái chai', '/ˈbɒtl/', 'n.', R1['a bottle'], 'We have three bottles of milk.', 'Nhà mình có ba chai sữa.', 'A2'),
    W('balcony', 'ban công', '/ˈbælkəni/', 'n.', R1['a balcony'], "Some people like to sit on a balcony when it's sunny.", 'Một số người thích ngồi ở ban công khi trời nắng.', 'A2'),
    W('building', 'tòa nhà', '/ˈbɪldɪŋ/', 'n.', R1['buildings'], 'People live and work in buildings.', 'Mọi người sống và làm việc trong các tòa nhà.', 'A2'),
    W('toothpaste', 'kem đánh răng', '/ˈtuːθpeɪst/', 'n.', R1['toothpaste'], 'People use toothpaste to clean their teeth.', 'Mọi người dùng kem đánh răng để làm sạch răng.', 'A2'),
    W('swimsuit', 'đồ bơi', '/ˈswɪmsuːt/', 'n.', R1['a swimsuit'], 'I can only wear my yellow swimsuit now.', 'Giờ cháu chỉ mặc vừa bộ đồ bơi màu vàng.', 'A2'),
    W('star', 'ngôi sao', '/stɑː/', 'n.', R1['stars'], 'You can see many stars in the sky at night.', 'Em có thể thấy nhiều ngôi sao trên trời vào ban đêm.', 'A2'),
    W('shark', 'cá mập', '/ʃɑːk/', 'n.', R1['a shark'], 'A shark has got big teeth.', 'Cá mập có răng to.', 'A2'),
    W('rain', 'mưa', '/reɪn/', 'n.', R1['rain'], 'Rain helps plants and trees grow.', 'Mưa giúp cây cối lớn lên.')]
voc_r3 = [
    W('parents', 'bố mẹ', '/ˈpeərənts/', 'n.', R3['parents'], 'My parents brought me to the zoo.', 'Bố mẹ đưa tớ đến sở thú.'),
    W('cage', 'cái chuồng, cái lồng', '/keɪdʒ/', 'n.', R3['cage'], 'The monkeys were inside a big cage.', 'Đàn khỉ ở trong một cái chuồng lớn.', 'A2'),
    W('take (took)', 'lấy (đã lấy)', '/teɪk/ (/tʊk/)', 'v.', R3['took'], "A young monkey took Anna's hat.", 'Một chú khỉ con lấy mũ của Anna.'),
    W('throw (threw)', 'ném (đã ném)', '/θrəʊ/ (/θruː/)', 'v.', R3['threw'], 'The little monkey threw the hat back to Anna.', 'Chú khỉ con ném trả mũ cho Anna.'),
    W('lose', 'làm mất', '/luːz/', 'v.', R3['lose'], "She didn't want to lose her hat.", 'Cô bé không muốn mất chiếc mũ.', 'A2'),
    W('surprised', 'ngạc nhiên', '/səˈpraɪzd/', 'adj.', R3['surprised'], 'We were really surprised.', 'Cả nhà tớ rất ngạc nhiên.', 'A2'),
    W('trip', 'chuyến đi', '/trɪp/', 'n.', R3['trip'], "It was Anna's first trip to the zoo.", 'Đó là chuyến đi sở thú đầu tiên của Anna.', 'A2'),
    W('building', 'tòa nhà', '/ˈbɪldɪŋ/', 'n.', R3['building'], 'There are more buildings in cities than in the countryside.', 'Ở thành phố có nhiều tòa nhà hơn ở nông thôn.', 'A2'),
    W('fall', 'rơi, ngã', '/fɔːl/', 'v.', R3['falling'], 'Rain falls from the sky.', 'Mưa rơi từ trên trời xuống.', 'A2')]
reading = lesson('Movers 2 · Unit 2 – Reading & Writing (Đọc và Viết)', 'Bức tranh con lừa, chú khỉ nghịch ngợm, loài cá voi, Mary đi mua sắm', S5[2],
                 [('Words in Part 1 – Từ vựng phần 1', voc_r1), ('Words in Part 3 – Từ vựng phần 3', voc_r3)], [rw1, rw2, rw3, rw3b, rw4, rw5, rw6, rw6b])

# ================= SPEAKING =================
# Trang 106 in ngang: tranh thứ nhất là khung 1 (một hòn đảo), tranh thứ hai là khung 0. Tọa độ đọc trên khung 0 đã xoay.
dif = [
    (18, 60, 17, "Here there's one island in the sea, but here there are two islands in the sea.", 'Ở đây có một hòn đảo trên biển, còn ở đây có hai hòn đảo trên biển.'),
    (70.5, 73, 8.5, 'Here the boy has straight black hair, but here the boy has curly blond hair.', 'Ở đây bạn trai có tóc đen thẳng, còn ở đây bạn trai có tóc vàng xoăn.'),
    (81, 87.5, 6, 'There is a kitten on the grass behind this boy, but there is a snail on the grass behind this boy.', 'Có một chú mèo con trên cỏ phía sau bạn này, còn phía sau bạn này có một con ốc sên trên cỏ.'),
    (8, 79, 10, 'This dog is thin, but this dog is fat.', 'Con chó này gầy, còn con chó này béo.'),
    (43, 86, 11, 'Here there is a dog and a ball on the blanket, but here there is a sandwich on the blanket.', 'Ở đây có một con chó và một quả bóng trên tấm thảm, còn ở đây có một chiếc bánh mì kẹp trên tấm thảm.')]
sp1 = section('picture_find', 'Part 1. Find the differences.',
              'Hai tranh gần giống nhau. Chạm vào các chỗ **khác nhau** ở tranh thứ hai, rồi đọc to câu tiếng Anh hiện ra.',
              [dict(id=f'd{i}' if i else 'vd', x=x, y=y, r=r, explanation=f'{en}\n{vi}', **({} if i else {'isExample': True})) for i, (x, y, r, en, vi) in enumerate(dif)],
              imageUrl=pic(U, 's1a', 106, 1, (.4, .4, .4, .4), rotate=-90), imageUrl2=pic(U, 's1b', 106, 0, (.4, .4, .4, .4), rotate=-90))

st = [pic(U, f's2_{i + 1}', 107, b, tr, rotate=-90) for i, (b, tr) in enumerate([(2, (1, 25.8, 1, 1)), (3, (1, 1, 1, 1)), (1, (1, 1, 1, 1)), (0, (1, 1, 1, 1))])]
sp2 = section('open_answer', 'Part 2. Picture story: The second present', 'Tranh 1 đã được kể mẫu. Nhìn tranh 2, 3, 4 và kể tiếp câu chuyện. Con có thể **nói to** hoặc **viết**, rồi bấm **Câu mẫu** để nghe.', [
    dict(id='p1', isExample=True, imageUrl=st[0], question='Picture 1', sampleAnswer="This is Julia's birthday party. She has a beautiful pink cake. Everyone is happy, and they are clapping for Julia.", explanation='Đây là tiệc sinh nhật của Julia. Bạn ấy có một chiếc bánh màu hồng rất đẹp. Mọi người đều vui và đang vỗ tay chúc mừng Julia.'),
    dict(id='p2', imageUrl=st[1], question="Are Julia's eyes open? What does she want? What is her mum doing?", translation='Mắt Julia có mở không? Bạn ấy muốn gì? Mẹ bạn ấy đang làm gì?', hint='closed, a bike, bring a present', sampleAnswer="Julia's eyes are closed. She wants a bike. Her mum is bringing a present for her.", explanation='Julia đang nhắm mắt. Bạn ấy muốn có một chiếc xe đạp. Mẹ đang mang quà đến cho bạn ấy.'),
    dict(id='p3', imageUrl=st[2], question='What is in the box? Is Julia happy?', translation='Trong hộp có gì? Julia có vui không?', hint='open the present, a doll, sad', sampleAnswer="Julia opens the present. It's a nice doll. Julia is sad.", explanation='Julia mở quà. Đó là một con búp bê xinh xắn. Julia buồn.'),
    dict(id='p4', imageUrl=st[3], question="What has Julia's dad got for Julia? What is Julia's second present? Is Julia sad now?", translation='Bố có gì cho Julia? Món quà thứ hai của Julia là gì? Bây giờ Julia còn buồn không?', hint='a second present, a bike, very happy', sampleAnswer="Julia's dad has a second present for her. It's a bike. Now Julia is very happy.", explanation='Bố có món quà thứ hai cho Julia. Đó là một chiếc xe đạp. Bây giờ Julia rất vui.')])

sp3 = odd_task(U, 108, [
    ('B', 'This one is different because the lion, panda, and kangaroo are all animals. You can see them in the zoo. But this is toothpaste. You clean your teeth with it.', 'Tranh này khác loại vì sư tử, gấu trúc và chuột túi đều là động vật. Em có thể thấy chúng ở sở thú. Còn đây là kem đánh răng, em dùng nó để đánh răng.'),
    ('A', "A city, village and town are places. People live in them. This is a cage. People don't live in a cage. They put some pets in one, like birds.", 'Thành phố, ngôi làng và thị trấn là những nơi mọi người sống. Còn đây là cái lồng. Con người không sống trong lồng. Họ nuôi thú cưng trong đó, ví dụ như chim.'),
    ('D', 'A bus stop, train station and car park are all places you can travel from. You can take the bus, a train or a car from them. This is a dentist. You see a dentist when you have a toothache.', 'Bến xe buýt, ga tàu và bãi đỗ xe đều là nơi em có thể bắt đầu chuyến đi bằng xe buýt, tàu hoặc ô tô. Còn đây là nha sĩ. Em đến gặp nha sĩ khi bị đau răng.')],
    ('B', "The coat is different. Noodles, pancakes, and soup are all food. You eat them. You don't eat a coat. You wear it.", 'Áo khoác khác loại. Mì, bánh kếp và súp đều là đồ ăn. Em ăn chúng. Em không ăn áo khoác, em mặc nó.'))

sp4 = section('open_answer', "Part 4. Let's talk about animals and pets.", 'Nghe câu hỏi (bấm loa) rồi trả lời về các con vật và thú cưng.', [
    dict(id='t1', question='Have you got a pet?', speak='Have you got a pet?', translation='Con có nuôi thú cưng không?', hint="Yes, I've got a puppy / kitten. / No, I haven't.", sampleAnswer="Yes, I've got a kitten.", explanation='Có ạ, con có một chú mèo con.'),
    dict(id='t2', question="What's your favourite animal?", speak="What's your favourite animal?", translation='Con thích con vật nào nhất?', hint='My favourite animal is the panda / dolphin / penguin …', sampleAnswer='My favourite animal is the panda.', explanation='Con thích nhất là gấu trúc.'),
    dict(id='t3', question='Which animal do you think is the most dangerous?', speak='Which animal do you think is the most dangerous?', translation='Theo con, con vật nào nguy hiểm nhất?', hint='I think the lion / shark / bat … is the most dangerous.', sampleAnswer='I think the shark is the most dangerous.', explanation='Con nghĩ cá mập là nguy hiểm nhất.'),
    dict(id='t4', question='Tell me about the animals that live in your country.', speak='Tell me about the animals that live in your country.', translation='Hãy kể về những con vật sống ở đất nước con.', hint="There are … here. I like … best. They're …", sampleAnswer="There are dolphins here. I like dolphins best. They're very clever!", explanation='Ở đây có cá heo. Con thích cá heo nhất. Chúng rất thông minh!')])

O = {i: f'{URL}/u{U}/s3_{i}.webp' for i in range(16)}
voc_s = [
    W('noodles', 'mì sợi', '/ˈnuːdlz/', 'n.', O[12], 'Noodles are food.', 'Mì là đồ ăn.', 'A2'),
    W('coat', 'áo khoác dài', '/kəʊt/', 'n.', O[8], "You don't eat a coat. You wear it.", 'Em không ăn áo khoác, em mặc nó.'),
    W('pancake', 'bánh kếp', '/ˈpænkeɪk/', 'n.', O[4], 'Pancakes are food.', 'Bánh kếp là đồ ăn.', 'A2'),
    W('soup', 'súp, canh', '/suːp/', 'n.', O[0], 'You eat soup.', 'Em ăn súp.'),
    W('lion', 'sư tử', '/ˈlaɪən/', 'n.', O[13], 'You can see a lion in the zoo.', 'Em có thể thấy sư tử ở sở thú.'),
    W('toothpaste', 'kem đánh răng', '/ˈtuːθpeɪst/', 'n.', O[9], 'You clean your teeth with toothpaste.', 'Em đánh răng bằng kem đánh răng.', 'A2'),
    W('panda', 'gấu trúc', '/ˈpændə/', 'n.', O[5], 'The panda is an animal.', 'Gấu trúc là động vật.', 'A2'),
    W('kangaroo', 'chuột túi', '/ˌkæŋɡəˈruː/', 'n.', O[1], 'You can see a kangaroo in the zoo.', 'Em có thể thấy chuột túi ở sở thú.', 'A2'),
    W('cage', 'cái lồng', '/keɪdʒ/', 'n.', O[14], "People don't live in a cage.", 'Con người không sống trong lồng.', 'A2'),
    W('city', 'thành phố', '/ˈsɪti/', 'n.', O[10], 'People live in a city.', 'Mọi người sống ở thành phố.'),
    W('village', 'ngôi làng', '/ˈvɪlɪdʒ/', 'n.', O[6], 'People live in a village.', 'Mọi người sống trong ngôi làng.'),
    W('town', 'thị trấn', '/taʊn/', 'n.', O[2], 'People live in a town.', 'Mọi người sống ở thị trấn.'),
    W('bus stop', 'bến xe buýt', '/ˈbʌs stɒp/', 'n.', O[15], 'You can take the bus from a bus stop.', 'Em có thể đi xe buýt từ bến xe buýt.'),
    W('train station', 'ga tàu', '/ˈtreɪn ˌsteɪʃn/', 'n.', O[11], 'You can take a train from a train station.', 'Em có thể đi tàu từ ga tàu.'),
    W('car park', 'bãi đỗ xe', '/ˈkɑː pɑːk/', 'n.', O[7], 'There are cars in the car park.', 'Có nhiều ô tô trong bãi đỗ xe.', 'A2'),
    W('dentist', 'nha sĩ', '/ˈdentɪst/', 'n.', O[3], 'You see a dentist when you have a toothache.', 'Em đến gặp nha sĩ khi bị đau răng.', 'A2')]
speaking = lesson('Movers 2 · Unit 2 – Speaking (Nói)', 'Tìm điểm khác nhau, kể chuyện theo tranh, chọn tranh khác loại, nói về con vật và thú cưng', st[3],
                  [('Words in the pictures – Từ vựng trong tranh', voc_s)], [sp1, sp2, sp3, sp4])

LESSONS = [listening, reading, speaking]
