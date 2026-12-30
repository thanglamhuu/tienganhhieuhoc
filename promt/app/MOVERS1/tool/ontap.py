"""5 bài ôn tập tổng hợp (BH261230MV31–35), chia theo CHỦ ĐỀ của cả hai sách.
Từ và tranh lấy lại từ 30 bài đã dựng; câu đố, truyện, ngữ pháp, câu nói là nội dung viết mới (không có trong sách).
Ba phần nghe ở mỗi đề thi thử chép lại từ Unit cũ, đổi tiêu đề."""
import copy, random
from mv import gaps, mcq, choice_text, lesson, section

NO_ARTICLE = {'snow', 'rain', 'wind', 'soup', 'coffee', 'glasses', 'sailing', 'skiing', 'salad', 'pasta', 'cheese', 'tea', 'socks', 'boots', 'jeans', 'stairs'}


def make(done):
    index = {}
    for l in done:
        for w in l['words']:
            index[w['english'].lower(), int(l['id'][-2:])] = w

    def W(name, n):
        w = {k: v for k, v in index[name.lower(), n].items() if k not in ('id', 'sectionId')}
        return w

    def words(spec):
        """'whale 22, polar bear 22' = từ + số bài lấy tranh"""
        return [W(*(lambda a: (a[0], int(a[1])))(s.strip().rsplit(' ', 1))) for s in spec.split(',')]

    def bank(vocab):
        return {w['english'].lower(): w for _, ws in vocab for w in ws}

    def cap(name):
        return name if name in NO_ARTICLE else ('an ' if name[0] in 'aeiou' else 'a ') + name

    def riddle(B, options, rows):
        """rows: (từ, câu đố, dịch, gợi ý, giải thích); dòng đầu là ví dụ."""
        ids = 'ABCDEFGHIJ'; qs = []
        for i, (a, q, vi, hint, why) in enumerate(rows):
            x = dict(question=q, translation=vi, hint=hint, answer=ids[options.index(a)], explanation=f'{cap(a)}: {B[a]["vietnamese"]}. {why}')
            if i == 0: x.update(isExample=True, id='vd', hint='')
            qs.append(x)
        return section('picture_match', 'Phần 1. Đọc câu đố, chọn tranh', 'Đọc từng câu, rồi chạm vào tranh có từ đúng. Có một tranh không dùng đến. Bấm loa để nghe từ.', qs,
                       pictureOptions=[dict(id=ids[i], imageUrl=B[n]['thumbnail'], text=cap(n)) for i, n in enumerate(options)])

    def odd(B, rows, seed):
        """rows: (từ khác loại, [3 từ còn lại], câu tiếng Anh, dịch)"""
        rnd = random.Random(seed); qs = []
        for a, rest, en, vi in rows:
            four = [a] + rest; rnd.shuffle(four)
            qs.append(dict(question='Which one is different? Why?', answer='ABCD'[four.index(a)], explanation=f'{en}\n{vi}',
                           pictureOptions=[dict(id='ABCD'[i], imageUrl=B[n]['thumbnail']) for i, n in enumerate(four)]))
        return section('picture_choice', 'Phần 2. Tìm tranh khác loại', 'Chọn tranh **khác loại** với ba tranh còn lại, rồi nói vì sao.', qs)

    def talk(title, rows):
        return section('open_answer', title, 'Nghe câu hỏi (bấm loa) rồi trả lời. Con có thể **nói to** hoặc **viết**, sau đó bấm **Câu mẫu** để so sánh.',
                       [dict(question=q, speak=q, translation=vi, hint=h, sampleAnswer=s, explanation=e) for q, vi, h, s, e in rows])

    story_note = 'Đọc truyện, chạm vào một từ trong hộp rồi chạm vào chỗ trống. Có hai từ không dùng đến.'
    G = lambda a, why: ([a], why)
    out = []

    # ================= 1. Con vật, thời tiết, thiên nhiên =================
    V = [('Animals – Con vật', words('lion 1, snail 1, kangaroo 1, parrot 1, rabbit 26, giraffe 22, panda 21, polar bear 22, bat 17, bee 22')),
         ('Sea and sky – Biển và bầu trời', words('whale 22, dolphin 2, shark 20, penguin 9, moon 26, star 20, cloud 30, rainbow 29')),
         ('Weather and places – Thời tiết và cảnh vật', words('rain 20, snow 16, wind 12, mountain 29, river 10, lake 30, forest 10, island 9, waterfall 30, beach 19'))]
    B = bank(V)
    out.append(lesson('Ôn tập 1 · Animals, weather and nature (Con vật, thời tiết, thiên nhiên)', 'Ôn từ vựng và so sánh hơn, so sánh nhất qua tranh', B['giraffe']['thumbnail'], V, [
        riddle(B, ['whale', 'kangaroo', 'bat', 'bee', 'snail', 'moon', 'island', 'forest', 'snow', 'polar bear'], [
            ('kangaroo', 'This animal can jump very well, and the mother carries her baby in front of her body.', 'Con vật này nhảy rất giỏi, và con mẹ mang con ở phía trước bụng.', '', '"jump" = nhảy, "carries her baby" = mang con.'),
            ('snail', 'This animal moves very slowly and carries its house on its back.', 'Con vật này đi rất chậm và mang nhà trên lưng.', 'Con vật nào có vỏ xoắn trên lưng?', '"slowly" = chậm chạp, "on its back" = trên lưng.'),
            ('whale', 'This is the biggest animal in the sea.', 'Đây là con vật to nhất dưới biển.', 'Trong các tranh, con nào sống dưới biển?', '"the biggest" = to nhất, "in the sea" = dưới biển.'),
            ('bat', 'This small animal sleeps in the day and flies at night.', 'Con vật nhỏ này ngủ ban ngày và bay ban đêm.', 'Có hai con vật biết bay. Con nào hoạt động ban đêm?', '"flies at night" = bay vào ban đêm.'),
            ('bee', 'This animal is yellow and black, and it flies from flower to flower.', 'Con vật này màu vàng và đen, bay từ bông hoa này sang bông hoa khác.', 'Con vật nào có sọc vàng đen?', '"from flower to flower" = từ hoa này sang hoa khác.'),
            ('moon', 'You can see this in the sky at night. Sometimes it is round.', 'Em có thể thấy nó trên trời vào ban đêm. Có lúc nó tròn.', 'Nó ở trên trời và sáng về đêm.', '"in the sky at night" = trên trời vào ban đêm, "round" = tròn.'),
            ('island', 'This is a place with water all around it.', 'Đây là một nơi có nước bao quanh.', 'Muốn đến đây em thường phải đi thuyền.', '"water all around it" = nước ở khắp xung quanh.'),
            ('forest', 'There are lots and lots of trees in this place.', 'Nơi này có rất, rất nhiều cây.', 'Tìm tranh có nhiều cây nhất.', '"lots of trees" = nhiều cây.'),
            ('snow', 'This is white and very cold, and it falls from the sky.', 'Nó màu trắng, rất lạnh và rơi từ trên trời xuống.', 'Ở nước lạnh, trẻ em hay chơi ném nó vào mùa đông.', '"falls from the sky" = rơi từ trên trời. Gấu trắng cũng màu trắng nhưng không rơi từ trên trời.')]),
        odd(B, [
            ('lion', ['whale', 'dolphin', 'shark'], "The lion is different. The others live in the sea. The lion doesn't.", 'Sư tử khác loại. Các con còn lại sống dưới biển, sư tử thì không.'),
            ('snail', ['parrot', 'bat', 'bee'], "The snail is different. The others can fly. The snail can't fly.", 'Ốc sên khác loại. Các con còn lại biết bay, ốc sên không biết bay.'),
            ('moon', ['river', 'lake', 'waterfall'], 'The moon is different. The others are places with water. The moon is in the sky.', 'Mặt trăng khác loại. Các tranh còn lại là nơi có nước, mặt trăng ở trên trời.'),
            ('rabbit', ['rain', 'snow', 'wind'], 'The rabbit is different. The others are words for the weather. The rabbit is an animal.', 'Con thỏ khác loại. Các tranh còn lại nói về thời tiết, thỏ là con vật.'),
            ('forest', ['star', 'moon', 'cloud'], "The forest is different. The others are in the sky. The forest isn't.", 'Khu rừng khác loại. Các tranh còn lại ở trên trời, khu rừng thì không.')], 'ot1'),
        gaps('Phần 3. Đọc truyện, điền từ', '**A day in the mountains**\n\n' + story_note, [
            ('Last Saturday, Dad and I climbed a high [gap].', [G('mountain', '"climbed" = leo, "high" = cao: leo một ngọn núi cao.')], 'Người ta leo lên cái gì?', 'Thứ Bảy tuần trước, bố và tớ leo một … cao.'),
            ('There was a beautiful [gap]. The water fell down into a river.', [G('waterfall', '"The water fell down" = nước đổ xuống.')], 'Nước đổ từ trên cao xuống sông. Đó là gì?', 'Có một … rất đẹp. Nước đổ xuống dòng sông.'),
            ('It rained, and then we saw a [gap] with lots of colours in the sky.', [G('rainbow', '"lots of colours in the sky" = nhiều màu sắc trên trời, sau cơn mưa.')], 'Sau cơn mưa, trên trời có gì nhiều màu?', 'Trời mưa, rồi chúng tớ thấy một … nhiều màu trên trời.'),
            ("In the forest, a green [gap] said 'Hello!' to us. It was a very clever bird!", [G('parrot', '"a very clever bird" = một con chim rất thông minh, biết nói.')], 'Loài chim nào biết bắt chước tiếng người?', 'Trong rừng, một con … màu xanh nói "Xin chào!" với chúng tớ. Con chim thông minh thật!'),
            ('At lunch, I found a little [gap]. It was moving very slowly on a leaf.', [G('snail', '"moving very slowly" = bò rất chậm.')], 'Con vật nhỏ nào bò rất chậm?', 'Lúc ăn trưa, tớ thấy một con … nhỏ. Nó đang bò rất chậm trên chiếc lá.'),
            ('Then we sailed across the lake to a small [gap] with three trees on it.', [G('island', '"sailed across the lake to…" = đi thuyền qua hồ để đến hòn đảo.')], 'Đi thuyền qua hồ thì đến nơi nào có nước bao quanh?', 'Rồi chúng tớ đi thuyền qua hồ đến một … nhỏ có ba cái cây.'),
            ('When we went home at night, the [gap] was big and round.', [G('moon', '"at night… big and round" = ban đêm, to và tròn.')], 'Ban đêm, trên trời có gì to và tròn?', 'Khi chúng tớ về nhà vào buổi tối, … rất to và tròn.')],
            bank=['snail', 'moon', 'penguin', 'waterfall', 'island', 'parrot', 'shark', 'rainbow', 'mountain']),
        choice_text('Phần 4. Ngữ pháp: chọn từ đúng', '**Amazing animals** – Đọc bài về các con vật và chọn từ đúng.', [
            'A blue whale is ', (['big', 'bigger', 'biggest'], 'bigger', '"bigger than" = to hơn. Có "than" thì dùng so sánh hơn.'), ' than an elephant. The giraffe is the ',
            (['tall', 'taller', 'tallest'], 'tallest', '"the tallest" = cao nhất. Có "the … in the world" thì dùng so sánh nhất.'), ' animal in the world.\n\nPenguins are birds, but they ',
            (["can't", "mustn't", "aren't"], "can't", "can't fly = không biết bay. mustn't = không được phép."), ' fly. They swim very ',
            (['good', 'well', 'better'], 'well', '"swim well" = bơi giỏi. Đi với động từ thì dùng well, không dùng good.'), '.\n\nPolar bears live in cold places ',
            (['who', 'which', 'where'], 'where', '"places where…" = những nơi mà ở đó…'), " there is a lot of snow. Pandas don't eat ",
            (['many', 'much', 'some'], 'much', "meat không đếm được, câu phủ định: don't eat much meat = không ăn nhiều thịt."), ' meat. They love plants!\n\nBats sleep in the day and wake up ',
            (['at', 'in', 'on'], 'at', '"at night" = vào ban đêm.'), ' night.']),
        talk('Phần 5. Cùng nói về con vật và thời tiết', [
            ("What's your favourite animal?", 'Con vật con thích nhất là gì?', "My favourite animal is …", "My favourite animal is the dolphin because it's very clever.", 'Con thích nhất cá heo vì nó rất thông minh.'),
            ("What's the weather like today?", 'Thời tiết hôm nay thế nào?', "It's sunny / cloudy / rainy / windy.", "It's sunny and hot today.", 'Hôm nay trời nắng và nóng.'),
            ('What do you do when it rains?', 'Con làm gì khi trời mưa?', 'I read / watch / play …', 'When it rains, I read comics at home.', 'Khi trời mưa, con đọc truyện tranh ở nhà.'),
            ('Which is bigger, a lion or a rabbit?', 'Con nào to hơn, sư tử hay thỏ?', 'A … is bigger than a …', 'A lion is bigger than a rabbit.', 'Sư tử to hơn thỏ.')])]))

    # ================= 2. Đồ ăn, quần áo, đồ dùng =================
    V = [('Food and drinks – Đồ ăn, đồ uống', words('noodles 18, pancake 18, soup 18, salad 6, cheese 24, sandwich 5, chocolate cake 4, milkshake 15, coffee 15, sauce 17')),
         ('Clothes – Quần áo', words('coat 18, scarf 3, sweater 22, helmet 3, boots 7, glasses 7, swimsuit 20, socks 22, baseball cap 22, jeans 22')),
         ('Things we use – Đồ dùng', words('towel 8, toothbrush 14, blanket 29, laptop 17, map 17, roller skates 25, kite 16, balloon 28'))]
    B = bank(V)
    out.append(lesson('Ôn tập 2 · Food, clothes and things (Đồ ăn, quần áo, đồ dùng)', 'Ôn từ vựng và thì quá khứ đơn, some/any qua tranh', B['chocolate cake']['thumbnail'], V, [
        riddle(B, ['soup', 'sandwich', 'milkshake', 'coffee', 'glasses', 'helmet', 'towel', 'toothbrush', 'map', 'blanket'], [
            ('coffee', 'This is a hot, brown drink. Lots of mums and dads drink it in the morning.', 'Đây là đồ uống nóng, màu nâu. Nhiều bố mẹ uống nó vào buổi sáng.', '', '"hot, brown drink" = đồ uống nóng màu nâu.'),
            ('sandwich', 'You make this with bread, and you can put cheese or meat inside.', 'Em làm món này bằng bánh mì, và có thể kẹp phô mai hoặc thịt ở giữa.', 'Món nào có hai lát bánh mì?', '"bread" = bánh mì, "inside" = ở bên trong.'),
            ('soup', 'This is hot food. You eat it from a bowl with a spoon.', 'Đây là món nóng. Em ăn nó trong bát bằng thìa.', 'Tranh nào có bát đang bốc khói?', '"from a bowl with a spoon" = ăn từ bát bằng thìa.'),
            ('milkshake', 'This is a cold drink. You make it with milk and fruit or chocolate.', 'Đây là đồ uống lạnh. Người ta làm nó bằng sữa với hoa quả hoặc sô-cô-la.', 'Đồ uống nào lạnh và có ống hút?', '"cold drink" = đồ uống lạnh, "milk" = sữa.'),
            ('glasses', "People wear these on their face when they can't see very well.", 'Người ta đeo nó trên mặt khi nhìn không rõ.', 'Em đeo cái gì trước mắt?', '"can\'t see very well" = nhìn không rõ.'),
            ('helmet', 'You must wear this on your head when you ride a motorbike.', 'Em phải đội nó trên đầu khi đi xe máy.', 'Vật này cứng và bảo vệ đầu.', '"on your head" = trên đầu, "ride a motorbike" = đi xe máy.'),
            ('towel', 'You dry your body with this after a shower.', 'Em lau khô người bằng nó sau khi tắm.', 'Tắm xong em cần gì?', '"dry" = làm khô, "after a shower" = sau khi tắm. Chăn (blanket) để đắp khi ngủ.'),
            ('toothbrush', 'You clean your teeth with this in the morning and at night.', 'Em làm sạch răng bằng nó vào buổi sáng và buổi tối.', 'Vật nhỏ, dài, em cho vào miệng mỗi sáng.', '"clean your teeth" = đánh răng.'),
            ('map', "You look at this when you don't know the right road.", 'Em nhìn vào nó khi không biết đường nào đúng.', 'Vật này vẽ đường đi và các nơi.', '"don\'t know the right road" = không biết đường đúng.')]),
        odd(B, [
            ('helmet', ['soup', 'noodles', 'salad'], "The helmet is different. The others are food. You can't eat a helmet!", 'Mũ bảo hiểm khác loại. Các thứ còn lại là đồ ăn. Không ai ăn mũ bảo hiểm cả!'),
            ('toothbrush', ['socks', 'boots', 'jeans'], 'The toothbrush is different. You wear the others. You clean your teeth with a toothbrush.', 'Bàn chải khác loại. Các thứ còn lại để mặc, bàn chải để đánh răng.'),
            ('swimsuit', ['coat', 'scarf', 'sweater'], "The swimsuit is different. You wear the others when it's cold. You wear a swimsuit in the water.", 'Đồ bơi khác loại. Các thứ còn lại mặc khi trời lạnh, đồ bơi mặc khi xuống nước.'),
            ('kite', ['pancake', 'cheese', 'chocolate cake'], 'The kite is different. The others are food. The kite is a toy.', 'Cái diều khác loại. Các thứ còn lại là đồ ăn, diều là đồ chơi.'),
            ('socks', ['helmet', 'glasses', 'baseball cap'], 'The socks are different. You wear the others on your head or face. You wear socks on your feet.', 'Đôi tất khác loại. Các thứ còn lại đeo ở đầu hoặc mặt, tất đi ở chân.')], 'ot2'),
        gaps('Phần 3. Đọc truyện, điền từ', '**A day at the beach**\n\n' + story_note, [
            ('On Sunday, we went to the beach. I put on my new [gap] because I wanted to swim.', [G('swimsuit', '"wanted to swim" = muốn đi bơi nên mặc đồ bơi.')], 'Đi bơi thì mặc gì?', 'Chủ nhật, chúng tớ đi biển. Tớ mặc … mới vì tớ muốn bơi.'),
            ('My brother went there by bike, so he wore a [gap] on his head.', [G('helmet', '"by bike… on his head" = đi xe đạp thì đội mũ bảo hiểm.')], 'Đi xe đạp thì đội gì lên đầu?', 'Anh tớ đi xe đạp tới đó, nên anh ấy đội … trên đầu.'),
            ('For lunch, I ate a big [gap]. There was cheese and tomato between the bread.', [G('sandwich', '"between the bread" = ở giữa hai lát bánh mì.')], 'Món gì có phô mai và cà chua kẹp giữa bánh mì?', 'Bữa trưa, tớ ăn một cái … to. Có phô mai và cà chua kẹp giữa bánh mì.'),
            ('I was thirsty, so Mum bought me a cold banana [gap].', [G('milkshake', '"thirsty" = khát, "cold banana…" = sữa lắc chuối lạnh.')], 'Khát thì uống gì? Món này làm từ sữa.', 'Tớ khát nên mẹ mua cho tớ một cốc … chuối mát lạnh.'),
            ('After my swim, Dad gave me a [gap] to dry my hair.', [G('towel', '"to dry my hair" = để lau khô tóc.')], 'Dùng gì để lau khô tóc?', 'Tớ bơi xong, bố đưa cho tớ một cái … để lau khô tóc.'),
            ('In the evening, we were cold, so Mum made some hot vegetable [gap].', [G('soup', '"hot vegetable…" = súp rau nóng.')], 'Món nóng nấu từ rau, ăn bằng thìa.', 'Buổi tối, chúng tớ thấy lạnh nên mẹ nấu … rau nóng.'),
            ('Before I went to bed, I cleaned my teeth with my [gap].', [G('toothbrush', '"cleaned my teeth" = đánh răng.')], 'Đánh răng bằng gì?', 'Trước khi đi ngủ, tớ đánh răng bằng … của mình.')],
            bank=['towel', 'laptop', 'sandwich', 'toothbrush', 'swimsuit', 'soup', 'jeans', 'helmet', 'milkshake']),
        choice_text('Phần 4. Ngữ pháp: chọn từ đúng', '**My birthday** – Đọc bài kể về ngày sinh nhật và chọn từ đúng.', [
            'Last Friday ', (['is', 'was', 'were'], 'was', '"Last Friday" = thứ Sáu tuần trước, dùng quá khứ: was.'), ' my birthday. In the morning, Dad ',
            (['makes', 'made', 'making'], 'made', 'Quá khứ của make là made.'), " a chocolate cake.\n\nMum wanted to make sandwiches, but we didn't have ",
            (['some', 'any', 'a'], 'any', "Câu phủ định (didn't have) dùng any."), ' cheese, so I ', (['go', 'goed', 'went'], 'went', 'Quá khứ của go là went.'),
            ' to the shop with my sister.\n\nIn the afternoon, my friends came to my house. My aunt gave ', (['I', 'my', 'me'], 'me', '"gave me" = tặng cho tớ. Sau động từ dùng me.'),
            ' a red scarf and my grandparents ', (['buy', 'bought', 'buyed'], 'bought', 'Quá khứ của buy là bought.'), ' me some roller skates.\n\nIt was the ',
            (['good', 'better', 'best'], 'best', '"the best day" = ngày tuyệt nhất. Có "the" và "of the year" thì dùng so sánh nhất.'), ' day of the year!']),
        talk('Phần 5. Cùng nói về đồ ăn và quần áo', [
            ('What did you have for breakfast today?', 'Hôm nay con ăn sáng món gì?', 'I had …', 'I had noodles and a glass of milk.', 'Con ăn mì và uống một cốc sữa.'),
            ("What's your favourite food?", 'Món con thích nhất là gì?', 'My favourite food is …', 'My favourite food is pancakes.', 'Món con thích nhất là bánh kếp.'),
            ("What do you wear when it's cold?", 'Con mặc gì khi trời lạnh?', 'I wear a … and a …', 'I wear a coat and a scarf.', 'Con mặc áo khoác và quàng khăn.'),
            ('What are you wearing today?', 'Hôm nay con đang mặc gì?', "I'm wearing …", "I'm wearing a white T-shirt and blue jeans.", 'Con đang mặc áo phông trắng và quần bò xanh.')])]))

    # ================= 3. Nơi chốn, nghề nghiệp, thể thao =================
    V = [('Places – Nơi chốn', words('cinema 23, library 29, hospital 19, market 5, circus 27, funfair 27, farm 24, bus stop 21, car park 21, swimming pool 16')),
         ('People – Nghề nghiệp', words('dentist 8, nurse 15, farmer 17, cook 9, pop star 17, pirate 23, bus driver 7, teacher 7')),
         ('Home and sports – Trong nhà và thể thao', words('basement 25, balcony 29, stairs 13, tennis 10, football 10, baseball 10, climbing 10, sailing 10, skiing 6, roller skating 18'))]
    B = bank(V)
    out.append(lesson('Ôn tập 3 · Places, people and sports (Nơi chốn, nghề nghiệp, thể thao)', 'Ôn từ vựng và giới từ, must/mustn’t, who/where qua tranh', B['funfair']['thumbnail'], V, [
        riddle(B, ['dentist', 'cook', 'farmer', 'pirate', 'library', 'funfair', 'basement', 'sailing', 'car park', 'skiing'], [
            ('car park', 'Drivers leave their cars here when they go shopping.', 'Người lái xe để ô tô ở đây khi đi mua sắm.', '', '"leave their cars" = để xe lại.'),
            ('dentist', 'This person helps you when you have toothache.', 'Người này giúp em khi em bị đau răng.', 'Đau răng thì đi gặp ai?', '"toothache" = đau răng.'),
            ('cook', 'This person makes food for people in a café or at a school.', 'Người này nấu ăn cho mọi người ở quán hoặc ở trường.', 'Người này đội mũ cao và cầm đĩa thức ăn.', '"makes food" = nấu ăn.'),
            ('farmer', 'This person has cows and chickens and works in the fields.', 'Người này nuôi bò, gà và làm việc ngoài đồng.', 'Người này làm việc ở nông trại.', '"works in the fields" = làm việc ngoài đồng.'),
            ('pirate', 'In stories, this person sails on the sea and looks for treasure.', 'Trong truyện, người này đi thuyền trên biển và tìm kho báu.', 'Người này có miếng che mắt hoặc móc sắt.', '"treasure" = kho báu.'),
            ('library', 'You can read lots of books here, but you must be quiet.', 'Em có thể đọc nhiều sách ở đây, nhưng phải giữ yên lặng.', 'Nơi nào có thật nhiều sách?', '"books" = sách, "quiet" = yên lặng.'),
            ('funfair', 'You go to this place to have fun on fast and exciting rides.', 'Em đến nơi này để chơi những trò nhanh và thú vị.', 'Nơi này có tàu lượn.', '"have fun" = vui chơi.'),
            ('basement', 'This room is under the house.', 'Căn phòng này ở bên dưới ngôi nhà.', 'Phải đi xuống cầu thang mới tới.', '"under the house" = bên dưới ngôi nhà.'),
            ('sailing', 'You do this on the sea or on a lake, and you need wind.', 'Em làm việc này trên biển hoặc trên hồ, và cần có gió.', 'Môn này cần một chiếc thuyền có buồm.', '"on the sea… need wind" = trên biển và cần gió. Trượt tuyết (skiing) thì ở trên núi.')]),
        odd(B, [
            ('hospital', ['cinema', 'circus', 'funfair'], "The hospital is different. You go to the others to have fun. You go to hospital when you're ill.", 'Bệnh viện khác loại. Các nơi còn lại để vui chơi, bệnh viện là nơi đến khi bị ốm.'),
            ('farm', ['basement', 'balcony', 'stairs'], "The farm is different. The others are parts of a house. The farm isn't.", 'Nông trại khác loại. Các tranh còn lại là một phần của ngôi nhà, nông trại thì không.'),
            ('sailing', ['tennis', 'football', 'baseball'], "Sailing is different. You need a ball for the others. You don't need a ball for sailing.", 'Chèo thuyền buồm khác loại. Các môn còn lại cần bóng, chèo thuyền thì không.'),
            ('swimming pool', ['nurse', 'cook', 'teacher'], 'The swimming pool is different. The others are people. The swimming pool is a place.', 'Bể bơi khác loại. Các tranh còn lại là người, bể bơi là nơi chốn.'),
            ('library', ['tennis', 'climbing', 'roller skating'], 'The library is different. The others are sports. The library is a place with books.', 'Thư viện khác loại. Các tranh còn lại là môn thể thao, thư viện là nơi có sách.')], 'ot3'),
        gaps('Phần 3. Đọc truyện, điền từ', '**A busy day in town**\n\n' + story_note, [
            ('Yesterday, Mum and I waited at the [gap] and got on the number 10 bus.', [G('bus stop', '"waited… got on the bus" = đợi rồi lên xe buýt, nên ở trạm xe buýt.')], 'Đợi xe buýt ở đâu?', 'Hôm qua, mẹ và tớ đợi ở … rồi lên xe buýt số 10.'),
            ('First, we went to the [gap] because I wanted to take some books home.', [G('library', '"take some books home" = mượn sách về nhà.')], 'Mượn sách ở đâu?', 'Đầu tiên, chúng tớ đến … vì tớ muốn mượn vài quyển sách về nhà.'),
            ('Grandma was ill, so then we visited her in the [gap].', [G('hospital', '"was ill" = bị ốm, "visited her" = đến thăm bà.')], 'Người ốm thường nằm ở đâu?', 'Bà bị ốm, nên sau đó chúng tớ đến thăm bà ở ….'),
            ("A kind [gap] was helping Grandma. She said, 'Your grandma is better today.'", [G('nurse', '"was helping Grandma" = đang chăm sóc bà ở bệnh viện.')], 'Ai chăm sóc người bệnh trong bệnh viện?', 'Một … tốt bụng đang giúp bà. Cô ấy nói: "Hôm nay bà cháu đỡ hơn rồi."'),
            ('After that, we met Dad. His car was in the [gap] behind the supermarket.', [G('car park', '"His car was in…" = xe của bố ở bãi đỗ xe.')], 'Ô tô đỗ ở đâu?', 'Sau đó, chúng tớ gặp bố. Xe của bố ở … phía sau siêu thị.'),
            ('In the afternoon, we went to the [gap] and I swam for an hour.', [G('swimming pool', '"I swam" = tớ bơi.')], 'Bơi ở đâu?', 'Buổi chiều, chúng tớ đến … và tớ bơi một tiếng.'),
            ('In the evening, we laughed at the funny clowns at the [gap].', [G('circus', '"funny clowns" = những chú hề vui nhộn.')], 'Các chú hề biểu diễn ở đâu?', 'Buổi tối, chúng tớ cười vì những chú hề vui nhộn ở ….')],
            bank=['hospital', 'circus', 'farmer', 'bus stop', 'swimming pool', 'nurse', 'library', 'basement', 'car park']),
        choice_text('Phần 4. Ngữ pháp: chọn từ đúng', '**My town** – Đọc bài về thị trấn và chọn từ đúng.', [
            'There ', (['is', 'are', 'be'], 'are', '"lots of places" là số nhiều nên dùng There are.'), ' lots of places in my town. The cinema is ',
            (['between', 'on', 'inside'], 'between', '"between A and B" = ở giữa A và B.'), ' the library and the café. I love ',
            (['watch', 'watched', 'watching'], 'watching', 'Sau love dùng động từ thêm -ing: love watching.'), ' films there.\n\nIn the library, you ',
            (['must', "mustn't", 'could'], "mustn't", "mustn't shout = không được hét. Thư viện phải yên lặng."), ' shout. You must be quiet.\n\nMy brother Jack plays badminton at the sports centre. He is the boy ',
            (['who', 'which', 'where'], 'who', '"the boy who…" = cậu bé mà… Nói về người dùng who.'), ' always wins!\n\nWe go to school ',
            (['on', 'by', 'with'], 'by', '"by bus" = bằng xe buýt.'), ' bus. But on Saturdays, we ride our bikes ',
            (['because', 'but', 'or'], 'because', '"because" = bởi vì.'), ' the park is near our house.']),
        talk('Phần 5. Cùng nói về nơi con sống', [
            ('Where do you live?', 'Con sống ở đâu?', 'I live in …', 'I live in a small town near the river.', 'Con sống ở một thị trấn nhỏ gần sông.'),
            ('How do you go to school?', 'Con đi học bằng gì?', 'by bike / by bus / I walk', 'I go to school by bike.', 'Con đi học bằng xe đạp.'),
            ('What sports do you like?', 'Con thích môn thể thao nào?', 'I like …ing.', 'I like swimming and playing football.', 'Con thích bơi và đá bóng.'),
            ('What do you want to be one day?', 'Sau này con muốn làm nghề gì?', 'I want to be a …', 'I want to be a doctor because I like helping people.', 'Con muốn làm bác sĩ vì con thích giúp mọi người.')])]))

    # ================= 4. Đề thi thử nhỏ =================
    def listen(unit, part, title):
        q = copy.deepcopy([x for x in done[(unit - 1) * 3]['quizSections'] if x['id'].endswith(f'_p{part}')][0])
        q.pop('id'); q.pop('sortOrder'); q['title'] = title
        return q
    V = [('Health and every day – Sức khỏe và hằng ngày', words('headache 6, stomach-ache 6, cough 6, toothache 26, wake up 27, get dressed 27, have breakfast 27, go to sleep 27'))]
    B = bank(V)
    out.append(lesson('Ôn tập 4 · Mini test 1 (Đề thi thử nhỏ số 1)', 'Làm thử một đề nhỏ: nghe, đọc, viết và nói', done[0]['thumbnail'], V, [
        listen(3, 3, 'Listening 1. Listen and write a letter in each box.'),
        listen(8, 4, 'Listening 2. Listen and tick the box.'),
        listen(10, 5, 'Listening 3. Listen and colour and write.'),
        mcq('Reading 1. Read the text and choose the best answer.', 'Sam đang nói chuyện với Kim ở trường. Chọn câu trả lời đúng nhất của Sam.\n\n*Ví dụ: **Kim:** Hi, Sam. How are you? – **Sam:** I\'m fine, thanks.*', [
            ('Kim: What did you do at the weekend?', ["I'm going home.", 'I went to the funfair.', 'I do it every day.'], 'B', '"What did you do…?" hỏi việc đã làm, nên trả lời bằng quá khứ: I went…', 'Câu hỏi dùng "did". Tìm câu ở quá khứ.', 'Cuối tuần cậu đã làm gì?'),
            ('Kim: Who did you go with?', ['My cousins.', "At ten o'clock.", 'By car.'], 'A', '"Who" hỏi về người: anh chị em họ của tớ.', '"Who" hỏi về ai.', 'Cậu đi với ai?'),
            ('Kim: Was it exciting?', ['Yes, I do!', 'Yes, they were!', 'Yes, it was!'], 'C', 'Hỏi "Was it…?" thì trả lời "Yes, it was".', 'Lặp lại từ đầu tiên của câu hỏi.', 'Có thú vị không?'),
            ('Kim: Would you like to come to my house after school?', ['Yes, I did.', "I'd love to, thanks.", 'I like my house.'], 'B', '"Would you like to…?" là lời mời. "I\'d love to" = tớ rất muốn.', 'Đây là lời mời. Câu nào là đồng ý lịch sự?', 'Tan học cậu có muốn đến nhà tớ không?'),
            ('Kim: How about playing a board game?', ['Good idea!', "It's a long game.", 'I played with him.'], 'A', '"How about…?" là lời rủ. "Good idea!" = Ý hay đấy!', 'Đây là lời rủ. Câu nào là đồng ý?', 'Hay là mình chơi cờ bàn nhé?'),
            ('Kim: What time must you be home?', ['In the kitchen.', 'With my dad.', "At six o'clock."], 'C', '"What time" hỏi mấy giờ: lúc 6 giờ.', '"What time" hỏi về giờ.', 'Mấy giờ cậu phải về nhà?')]),
        choice_text('Reading 2. Read the text. Choose the right words.', '**Libraries** – Đọc bài về thư viện và chọn từ đúng.', [
            'Libraries are places ', (['who', 'which', 'where'], 'where', '"places where…" = những nơi mà ở đó…'), ' people can read books. Big libraries have ',
            (['more', 'most', 'many'], 'more', '"more than" = nhiều hơn.'), " than a million books!\n\nYou don't need ",
            (['buy', 'to buy', 'buying'], 'to buy', "Sau need dùng to + động từ: don't need to buy = không cần mua."), ' the books. You can take ',
            (['it', 'they', 'them'], 'them', '"the books" là số nhiều, đứng sau động từ nên dùng them.'), ' home and read them there.\n\nIn some libraries, children can listen ',
            (['to', 'at', 'for'], 'to', '"listen to" = nghe.'), ' stories. A long time ago, there ',
            (["wasn't", "weren't", "aren't"], "weren't", '"any computers" là số nhiều, "A long time ago" là quá khứ: weren\'t.'), ' any computers in libraries, but there are lots today.']),
        gaps('Reading 3. Read the story. Complete the sentences.', '''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

**A windy day**

Last Sunday, Tom and his sister Lily went to the park with their grandpa. Tom wore his new baseball cap. It was a present from his aunt, and he loved it.

They were flying a kite when the wind got very strong. Tom's cap flew off his head! It went up, up, up and over the trees. 'Oh no! My cap!' shouted Tom. They looked behind the trees and next to the lake, but they couldn't find it. Tom was very sad.

Then Lily started to laugh. 'Look at that duck!' she said. A big white duck was sitting on the grass, and it had Tom's cap on its head! Grandpa gave the duck some bread. The duck ate it, and Tom quickly took his cap.

'The duck looked better in it than you, Tom!' said Grandpa, and they all laughed.''', [
            ('Tom and Lily went to the [gap] with their grandpa.', [(['park'], '"went to the park with their grandpa": họ ra công viên với ông.')], 'Đọc câu đầu tiên của truyện.', 'Tom và Lily ra … với ông.'),
            ("Tom's cap was a present from [gap].", [(['his aunt', "Tom's aunt", 'aunt', 'his auntie'], '"It was a present from his aunt": đó là quà của cô cậu ấy.')], 'Ai tặng mũ cho Tom?', 'Chiếc mũ của Tom là quà của ….'),
            ('The wind got strong when they were flying [gap].', [(['a kite', 'the kite', 'their kite', 'kite'], '"They were flying a kite": họ đang thả diều.')], 'Họ đang thả cái gì?', 'Gió mạnh lên khi họ đang thả ….'),
            ("Tom was [gap] because he couldn't find his cap.", [(['very sad', 'sad'], '"Tom was very sad": Tom rất buồn.')], 'Tom cảm thấy thế nào?', 'Tom … vì không tìm thấy mũ.'),
            ("Lily laughed because a [gap] had Tom's cap on its head.", [(['big white duck', 'duck', 'white duck', 'big duck'], '"A big white duck… had Tom\'s cap on its head": con vịt trắng to đội mũ của Tom.')], 'Con vật nào đội mũ của Tom?', 'Lily cười vì một … đội mũ của Tom trên đầu.'),
            ('Grandpa gave the duck [gap] to eat.', [(['some bread', 'bread'], '"Grandpa gave the duck some bread": ông cho vịt ít bánh mì.')], 'Ông cho vịt ăn gì?', 'Ông cho con vịt ăn ….'),
            ('Grandpa said the cap looked better on [gap] than on Tom.', [(['the duck', 'that duck', 'a duck', 'the white duck', 'the big white duck'], '"The duck looked better in it than you": con vịt đội mũ trông đẹp hơn cháu.')], 'Đọc câu nói đùa của ông ở cuối truyện.', 'Ông nói … đội chiếc mũ trông đẹp hơn Tom.')]),
        talk("Speaking and writing. Let's talk about you.", [
            ('What time do you wake up?', 'Con thức dậy lúc mấy giờ?', "at six o'clock / at half past six", "I wake up at six o'clock.", 'Con thức dậy lúc 6 giờ.'),
            ('What did you do last weekend?', 'Cuối tuần trước con đã làm gì?', 'I went to … / I played …', 'I went to the park and played with my friends.', 'Con ra công viên và chơi với các bạn.'),
            ("Who's the funniest person in your family?", 'Ai vui tính nhất nhà con?', 'My … is the funniest.', 'My uncle is the funniest person in my family.', 'Chú con là người vui tính nhất nhà.'),
            ('What are you going to do this evening?', 'Tối nay con định làm gì?', "I'm going to …", "I'm going to read a book and go to bed early.", 'Con định đọc sách rồi đi ngủ sớm.')])]))

    # ================= 5. Đề thi thử nhỏ số 2 =================
    V = [('Things we do – Việc hay làm', words('read 27, write 27, work on a computer 27, dance 30, ride a bike 30, sail a boat 30, swimming 10, climbing 10'))]
    B = bank(V)
    out.append(lesson('Ôn tập 5 · Mini test 2 (Đề thi thử nhỏ số 2)', 'Làm thử đề nhỏ thứ hai: nghe, đọc, viết và nói', done[15]['thumbnail'], V, [
        listen(4, 1, 'Listening 1. Listen and draw lines.'),
        listen(9, 2, 'Listening 2. Listen and write.'),
        listen(2, 4, 'Listening 3. Listen and tick the box.'),
        mcq('Reading 1. Read the text and choose the best answer.', 'Ben đang nói chuyện với Lucy ở sân chơi. Chọn câu trả lời đúng nhất của Lucy.\n\n*Ví dụ: **Ben:** Hello, Lucy. Is that your new bike? – **Lucy:** Yes, it is.*', [
            ('Ben: It\'s great! When did you get it?', ['At the shop.', 'Last Saturday.', 'Every Saturday.'], 'B', '"When did you get it?" hỏi thời điểm đã nhận: Last Saturday = thứ Bảy tuần trước.', '"When" hỏi về thời gian. Việc này chỉ xảy ra một lần.', 'Đẹp quá! Cậu có nó khi nào?'),
            ('Ben: Who bought it for you?', ['My grandparents did.', 'It was for my sister.', 'I bought some bread.'], 'A', '"Who bought it…?" hỏi ai mua: ông bà tớ mua.', '"Who" hỏi về người đã mua.', 'Ai mua nó cho cậu?'),
            ('Ben: Do you often ride it to school?', ['No, I walked there.', "No, it isn't.", 'Yes, every day.'], 'C', '"often" hỏi mức độ thường xuyên: every day = ngày nào cũng đi.', 'Câu hỏi hỏi về việc thường làm, không phải việc đã qua.', 'Cậu có hay đi nó đến trường không?'),
            ('Ben: Can I ride it, please?', ["Yes, but you must wear a helmet.", 'Yes, I can ride it.', "Yes, you're riding."], 'A', '"Can I…?" là xin phép: được, nhưng cậu phải đội mũ bảo hiểm.', 'Ben đang xin phép. Câu nào là cho phép?', 'Tớ đi thử được không?'),
            ("Ben: Oh no, I haven't got one.", ['You got it.', "It's a red one.", "Don't worry. You can use mine."], 'C', '"You can use mine" = cậu dùng mũ của tớ cũng được.', 'Ben không có mũ. Lucy sẽ giúp thế nào?', 'Ôi không, tớ không có mũ.'),
            ('Ben: Thanks! Shall we go to the park after school?', ['Yes, we were.', 'Yes, great idea!', 'No, I went there.'], 'B', '"Shall we…?" là lời rủ: great idea = ý hay đấy.', 'Đây là lời rủ. Câu nào là đồng ý?', 'Cảm ơn cậu! Tan học mình ra công viên nhé?')]),
        choice_text('Reading 2. Read the text. Choose the right words.', '**Dolphins** – Đọc bài về cá heo và chọn từ đúng.', [
            'Dolphins live in the sea, but they ', (['are', "aren't", "isn't"], "aren't", '"but" = nhưng: sống ở biển nhưng không phải là cá.'), ' fish. They are very clever and they can swim ',
            (['quick', 'quickly', 'quicker'], 'quickly', '"swim quickly" = bơi nhanh. Đi với động từ thì thêm -ly.'), '.\n\nMost dolphins are smaller ',
            (['than', 'then', 'that'], 'than', '"smaller than" = nhỏ hơn.'), ' whales. They eat fish and they like ',
            (['play', 'plays', 'playing'], 'playing', 'Sau like dùng động từ thêm -ing: like playing.'), ' in the water. Sometimes they jump out ',
            (['of', 'at', 'on'], 'of', '"out of the water" = ra khỏi mặt nước.'), ' the water!\n\nA dolphin is an animal ',
            (['who', 'where', 'which'], 'which', '"an animal which…" = con vật mà… Nói về con vật dùng which.'), ' lots of people love.']),
        gaps('Reading 3. Read the story. Complete the sentences.', '''Đọc truyện, rồi viết **1, 2 hoặc 3 từ** vào mỗi chỗ trống.

**The noise in the basement**

It was Friday night and it was raining. Anna and her brother Nick were in the living room. Their parents were in the kitchen. Anna was doing a puzzle and Nick was reading a comic.

Suddenly, they heard a strange noise. It came from the basement! 'What was that?' asked Nick. He was afraid. 'I don't know,' said Anna, 'but I want to look.' She was very brave. She took a torch and they went slowly down the stairs.

It was dark in the basement. Something moved behind a big box! Nick wanted to run, but Anna looked behind the box and started to smile. There was their cat, Coco, with three small kittens!

'Mum! Dad! Come quickly!' the children shouted. Mum brought a warm blanket for the kittens and Dad gave Coco some milk. 'This is the best surprise!' said Nick. He wasn't afraid now.''', [
            ('The weather was bad because it was [gap].', [(['raining', 'rainy', 'wet'], '"It was Friday night and it was raining": trời đang mưa.')], 'Đọc câu đầu tiên của truyện.', 'Thời tiết xấu vì trời đang ….'),
            ('Nick was reading [gap] when they heard the noise.', [(['a comic', 'his comic', 'the comic', 'a comic book'], '"Nick was reading a comic": Nick đang đọc truyện tranh.')], 'Nick đang đọc cái gì?', 'Nick đang đọc … thì họ nghe thấy tiếng động.'),
            ('The strange noise came from [gap].', [(['the basement', 'their basement', 'basement'], '"It came from the basement": tiếng động phát ra từ tầng hầm.')], 'Tiếng động ở phòng nào?', 'Tiếng động lạ phát ra từ ….'),
            ('Anna and Nick went down [gap] slowly.', [(['the stairs', 'stairs'], '"they went slowly down the stairs": hai chị em đi chậm xuống cầu thang.')], 'Muốn xuống tầng hầm phải đi qua đâu?', 'Anna và Nick đi chậm xuống ….'),
            ('Coco and her kittens were behind [gap].', [(['a big box', 'the big box', 'a box', 'the box'], '"Anna looked behind the box… There was their cat": mèo ở sau cái hộp to.')], 'Có vật gì che trước con mèo?', 'Coco và các mèo con ở phía sau ….'),
            ('Mum brought [gap] to keep the kittens warm.', [(['a warm blanket', 'a blanket', 'the blanket', 'the warm blanket'], '"Mum brought a warm blanket for the kittens": mẹ mang chăn ấm cho mèo con.')], 'Mẹ mang gì để mèo con đỡ lạnh?', 'Mẹ mang … đến để giữ ấm cho mèo con.'),
            ('Dad gave some [gap] to Coco.', [(['milk'], '"Dad gave Coco some milk": bố cho Coco ít sữa.')], 'Bố cho Coco uống gì?', 'Bố cho Coco ít ….')]),
        talk("Speaking and writing. Let's talk about you.", [
            ('What do you do after school?', 'Tan học con làm gì?', 'I do my homework / I play …', 'After school, I do my homework and play badminton.', 'Tan học, con làm bài tập rồi chơi cầu lông.'),
            ('Who do you play with at the weekend?', 'Cuối tuần con chơi với ai?', 'I play with my …', 'I play with my cousins at the weekend.', 'Cuối tuần con chơi với anh chị em họ.'),
            ('Where did you go on your last holiday?', 'Kỳ nghỉ vừa rồi con đi đâu?', 'I went to …', 'I went to the beach with my family.', 'Con đi biển với gia đình.'),
            ('Tell me about your best friend.', 'Hãy kể về bạn thân nhất của con.', "My best friend is … He's / She's …", "My best friend is Nam. He's funny and he likes football.", 'Bạn thân nhất của con là Nam. Bạn ấy vui tính và thích bóng đá.')])]))
    return out
