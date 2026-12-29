"""NA01 – Sắp xếp hội thoại, đoạn văn và thư (soạn mới theo dạng câu 15–17, 32 đề Nghệ An).
Mỗi mục là danh sách câu theo ĐÚNG thứ tự; nhãn a, b, c… được xáo ngẫu nhiên (seed cố định),
3 phương án nhiễu lấy từ: đảo ngược, xoay 1 bước, xoay ngược 1 bước (luôn làm sai câu mở đầu / kết thúc)."""
import json, random

D1 = [  # BT1: hội thoại 3–4 lượt lời
 ["Tom: Hi Mai, are you free this Saturday?", "Mai: Yes, I am. Why?", "Tom: There's a music festival in the park. Would you like to go with me?"],
 ["Lan: Excuse me, how can I get to the city library?", "Man: Go straight ahead and turn left at the second corner.", "Lan: Thank you very much."],
 ["Nam: I've just passed my driving test!", "Hoa: Congratulations! Was it difficult?", "Nam: Not really. I practised a lot."],
 ["Teacher: Why are you late for class, Minh?", "Minh: I'm sorry. My bike had a flat tyre.", "Teacher: All right. Please sit down and open your book."],
 ["Customer: How much is this T-shirt?", "Shop assistant: It's 150,000 dong.", "Customer: OK, I'll take it."],
 ["Linh: What do you usually do in your free time?", "Ann: I often read books. What about you?", "Linh: I like playing badminton with my brother.", "Ann: That sounds fun. Can I join you some time?"],
 ["Peter: You look tired, Hung. What's wrong?", "Hung: I stayed up late to finish my project.", "Peter: You should go to bed earlier tonight.", "Hung: You're right. I will."],
 ["Mai: Would you like some more cake?", "Jane: No, thanks. I'm full.", "Mai: How about a glass of orange juice, then?", "Jane: Yes, please. That would be nice."],
 ["Ba: Could you lend me your dictionary?", "Nga: Sure. Here you are.", "Ba: Thanks. I'll give it back tomorrow."],
 ["Receptionist: Good morning, Green Hotel. How can I help you?", "Mr Long: I'd like to book a single room for two nights.", "Receptionist: Certainly. When will you arrive?", "Mr Long: Next Friday."],
 ["Kim: I'm going to Da Lat for my holiday.", "Nam: Really? When are you leaving?", "Kim: Next Monday, by coach."],
 ["Mum: Have you finished your homework, Tuan?", "Tuan: Not yet, Mum. I have one more exercise.", "Mum: Finish it before you watch TV.", "Tuan: OK, I'll do it now."],
 ["Huong: What do you think of the new school canteen?", "Lisa: I think the food is delicious and cheap.", "Huong: I agree. It's much better than the old one."],
 ["Phong: Hello, may I speak to Mr Hai, please?", "Secretary: I'm afraid he's in a meeting. Can I take a message?", "Phong: Yes. Please tell him to call me back after lunch.", "Secretary: Certainly. I'll give him your message."],
 ["Mary: I lost my wallet on the bus yesterday.", "Dung: Oh no! Did you report it to the bus company?", "Mary: Yes, and they found it this morning.", "Dung: What good news!"],
]
D2 = [  # BT2: hội thoại 5–6 lượt lời
 ["Lan: Hi, Nam. Where are you going?", "Nam: I'm going to the bookshop. I need a new English dictionary.", "Lan: Can I come with you? I want to buy some notebooks.", "Nam: Of course. Let's go together.", "Lan: Great. Wait a minute, I'll get my bag."],
 ["Doctor: What's the matter with you?", "Patient: I have a sore throat and a high temperature.", "Doctor: How long have you had it?", "Patient: Since yesterday evening.", "Doctor: I think you have the flu. Take this medicine and stay in bed for two days."],
 ["Anna: Have you heard about the school trip to Ha Long Bay?", "Minh: Yes. Are you going to join it?", "Anna: Of course! But I don't know how much it costs.", "Minh: About 800,000 dong, including meals.", "Anna: That's reasonable. When do we have to register?", "Minh: Before Friday. You can register with our form teacher."],
 ["Waiter: Are you ready to order?", "Customer: Yes. I'd like the fried rice with chicken, please.", "Waiter: Would you like anything to drink?", "Customer: A glass of lemon tea, please.", "Waiter: OK. Your meal will be ready in ten minutes."],
 ["Hoa: You look happy today, Ben.", "Ben: I am. I won the first prize in the English speaking contest.", "Hoa: Wow! Congratulations! What was the topic?", "Ben: Protecting the environment in our city.", "Hoa: That's an interesting topic. Were you nervous?", "Ben: A little, but I had practised a lot before the contest."],
 ["Son: Shall we go camping this weekend?", "Thu: I'd love to, but the weather forecast says it will rain.", "Son: Then how about going to the science museum instead?", "Thu: Good idea. It has a new exhibition about space.", "Son: Let's meet at the bus stop at 8 a.m."],
 ["Officer: Good afternoon. Can I see your passport, please?", "Traveller: Here you are.", "Officer: Thank you. What is the purpose of your visit?", "Traveller: I'm here on holiday.", "Officer: And how long is your holiday going to be?", "Traveller: About two weeks."],
 ["Librarian: Can I help you?", "Student: Yes. I'm looking for books about Vietnamese history.", "Librarian: They're on the second floor, next to the computer room.", "Student: Can I borrow them for a week?", "Librarian: Yes, but you need your student card."],
 ["Mai: I'm thinking of learning to play the guitar.", "Tom: That's a great idea! Are you going to take lessons?", "Mai: Yes, but I don't know any good teachers.", "Tom: My cousin teaches guitar at a music centre near our school.", "Mai: Really? Could you give me his phone number?", "Tom: Sure. I'll send it to you tonight."],
 ["Quang: Excuse me, does this bus go to the railway station?", "Driver: No, it doesn't. You need to take bus number 9.", "Quang: Where can I catch it?", "Driver: At the bus stop across the road.", "Quang: Thank you very much."],
]
D3 = [  # BT3: đoạn văn 5 câu
 ["Reading books brings us many benefits.", "First, it widens our knowledge about the world.", "Second, it improves our vocabulary and writing skills.", "Moreover, reading helps us relax after a long, tiring day.", "Therefore, we should spend at least thirty minutes reading every day."],
 ["Plastic waste is becoming a serious problem in many cities.", "Every day, people throw away millions of plastic bags and bottles.", "This waste takes hundreds of years to break down.", "As a result, it pollutes the soil and harms sea animals.", "To solve this problem, everyone should reduce the use of plastic products."],
 ["Tet is the most important festival in Viet Nam.", "Before Tet, people clean and decorate their houses.", "They also buy flowers and prepare special food such as banh chung.", "On the first day of the new year, children receive lucky money from adults.", "All in all, Tet is a time of joy and family reunion."],
 ["I was born in a small village near the Lam River.", "The village is surrounded by green rice fields and a long river bank.", "On that river bank, children often fly kites in the afternoon.", "Although I now live in the city, I still miss my village very much.", "I hope I can return there during my next summer holiday."],
 ["Last summer, my class joined a volunteer project in a mountain village.", "On the first day, we were given two tasks.", "The first task was to teach English to the children there.", "The second one was to help the villagers repair their old school.", "Although the work was tiring, it was the most meaningful summer of my life."],
 ["Online learning has both advantages and disadvantages.", "On the one hand, students can study anywhere and at any time.", "They can also watch the lessons again if they don't understand them.", "On the other hand, they may feel lonely because they don't meet their friends.", "In conclusion, online learning should be combined with classroom learning."],
 ["Planting a tree is easy if you follow these steps.", "First, dig a hole about twice as wide as the roots.", "Next, put the young tree into the hole and fill it with soil.", "Then, water the tree carefully.", "Finally, check it every day until it grows strong."],
 ["Many teenagers today spend too much time on their smartphones.", "They use them to chat, play games and watch videos for hours.", "This habit can cause serious health problems, such as poor eyesight and lack of sleep.", "It also makes them pay less attention to their studies.", "Parents, therefore, should help their children use smartphones wisely."],
 ["There are several simple ways to save water at home.", "One way is to turn off the tap while brushing your teeth.", "Another way is to take short showers instead of baths.", "In addition, you can reuse the water from washing vegetables to water plants.", "If every family does these things, we will save a large amount of water."],
 ["My best friend is Ngoc, and we have known each other since grade 6.", "She is tall and has long black hair.", "Not only is she beautiful, but she is also very kind.", "For example, she often helps weaker classmates with their homework.", "That is why everyone in our class likes her."],
]
D4 = [  # BT4: thư / email – (lời chào, 5 câu cần sắp xếp, lời kết)
 ("Dear Nam,", ["Thank you for your letter. I'm glad to hear you passed your exams.", "I'm writing to tell you about my new school.", "It is much bigger than my old one and has a modern library.", "My classmates are friendly, and they help me a lot.", "Please write back soon and tell me about your summer plans."], "Best wishes,\nLan"),
 ("Dear Mr Brown,", ["I am writing to apply for the part-time job as a tour guide that I saw in yesterday's newspaper.", "I am 18 years old and I can speak English fluently.", "Last summer, I worked as a volunteer guide at the city museum, so I have some experience.", "I am available at weekends and during the summer holiday.", "I look forward to hearing from you."], "Yours sincerely,\nTran Minh Duc"),
 ("Hi Tom,", ["How are you? I hope you're well.", "I'm having a birthday party next Saturday, and I'd like to invite you.", "The party will start at 6 p.m. at my house.", "There will be lots of food, music and games.", "Can you come? Let me know by Thursday."], "Love,\nMai"),
 ("Dear Sir or Madam,", ["I am writing to complain about the headphones I bought from your online shop last week.", "When they arrived, I found that the left side did not work.", "I tried them with two different phones, but the problem was the same.", "Therefore, I would like you to replace them or give me a refund.", "I hope you will deal with this matter quickly."], "Yours faithfully,\nLe Thu Ha"),
 ("Hi Jack,", ["Thanks for your email. It was great to hear from you.", "You asked me how Vietnamese people celebrate the Mid-Autumn Festival.", "On that night, children carry colourful lanterns and walk around the neighbourhood.", "After that, families sit together, eat mooncakes and watch the full moon.", "I'll send you some photos of my lantern next week."], "Bye for now,\nPhuong"),
 ("Dear Linh,", ["I'm sorry I couldn't come to your party last Sunday.", "My grandmother was ill, so my family had to visit her in the countryside.", "She is much better now, so don't worry.", "I've bought you a small present to say sorry.", "I'll give it to you when we meet at school on Monday."], "Your friend,\nHoa"),
 ("Dear Ms Smith,", ["I am writing to ask for some information about the summer English course at your centre.", "First, could you tell me when the course starts and how long it lasts?", "Second, I would like to know how many students there are in each class.", "Finally, please let me know the course fee.", "Thank you for your help, and I look forward to your reply."], "Yours sincerely,\nNguyen Van Tam"),
 ("Hi Daniel,", ["I've just come back from a trip to Hue with my family.", "We stayed there for three days and visited many old palaces and tombs.", "The most interesting place was the Imperial City.", "Unfortunately, it rained on the last day, so we couldn't take a boat trip on the Perfume River.", "Have you ever been to Hue? Write and tell me."], "Cheers,\nKhoa"),
 ("Dear Grandma,", ["Thank you so much for the lovely sweater you sent me for my birthday.", "It's my favourite colour, and it fits me perfectly.", "I wore it to school yesterday, and all my friends said it looked great.", "I miss you a lot and hope to visit you in the summer.", "Please take care of yourself."], "Lots of love,\nAn"),
 ("Dear Editor,", ["I am writing about the traffic problem near Le Loi Secondary School.", "Every morning, many cars and motorbikes park on the pavement in front of the school gate.", "As a result, students have to walk on the road, which is very dangerous.", "I suggest that the police check this area more often during rush hours.", "I hope the local authorities will take action soon."], "Yours faithfully,\nPham Thi Mai"),
]

rnd = random.Random(2026)
LAB = "abcdef"
def make(lines, head=None, tail=None):
    n = len(lines)
    perm = list(range(n)); rnd.shuffle(perm)          # perm[k] = vị trí đúng của câu mang nhãn k
    shown = sorted(range(n), key=lambda k: k)          # hiển thị theo nhãn a, b, c…
    lab_of = {perm[k]: LAB[k] for k in range(n)}       # vị trí đúng -> nhãn
    body = "\n".join(f"{LAB[k]}. {lines[perm[k]]}" for k in shown)
    q = (head + "\n" if head else "") + body + ("\n" + tail if tail else "")
    seq = lambda order: " – ".join(lab_of[i] for i in order)
    right = list(range(n))
    cands = [right[::-1], right[1:] + right[:1], right[-1:] + right[:-1]]
    opts = [seq(right)] + [seq(c) for c in cands]
    assert len(set(opts)) == 4, opts
    order = [0, 1, 2, 3]; rnd.shuffle(order)
    opts = [opts[i] for i in order]
    return [q, opts, "ABCD"[order.index(0)]]

ex = [
 {"id": "BT1", "kind": "mcq", "title": "BT 1. Sắp xếp hội thoại ngắn (3–4 lượt lời)",
  "instruction": "Chọn thứ tự đúng của các câu nói để tạo thành một đoạn hội thoại hợp lí.",
  "items": [make(x) for x in D1]},
 {"id": "BT2", "kind": "mcq", "title": "BT 2. Sắp xếp hội thoại dài (5–6 lượt lời)",
  "instruction": "Chọn thứ tự đúng của các câu nói để tạo thành một đoạn hội thoại hợp lí.",
  "items": [make(x) for x in D2]},
 {"id": "BT3", "kind": "mcq", "title": "BT 3. Sắp xếp câu thành đoạn văn",
  "instruction": "Chọn thứ tự đúng của các câu để tạo thành một đoạn văn hợp lí.",
  "items": [make(x) for x in D3]},
 {"id": "BT4", "kind": "mcq", "title": "BT 4. Sắp xếp câu thành lá thư / email",
  "instruction": "Lời chào và lời kết đã cho sẵn. Chọn thứ tự đúng của các câu ở giữa để tạo thành một lá thư hợp lí.",
  "items": [make(b, h, t) for h, b, t in D4]},
]
note = ("Đây là bài SẮP XẾP: mỗi câu hỏi gồm các câu có nhãn a, b, c…; phương án là các thứ tự. "
        "\"check\": tự sắp xếp lại KHÔNG nhìn đáp án, nếu có thứ tự khác cũng hợp lí hoặc có câu tiếng Anh sai thì ghi vào. "
        "\"hint\": chỉ ra câu mở đầu nên có đặc điểm gì hoặc từ nối / cặp hỏi–đáp cần để ý, KHÔNG nêu thứ tự. "
        "\"explain\": giải thích ngắn vì sao câu mở đầu, các cặp liên kết và câu kết như vậy, và vì sao 1–2 phương án sai bị loại. "
        "\"vi\": bản dịch tiếng Việt của cả đoạn theo thứ tự đúng, mỗi câu một dòng (dùng \\n).")
for e in ex: e["prompt_note"] = note
d = {"lesson": "NA - Sắp xếp hội thoại, đoạn văn và thư",
     "description": "Dạng câu 15–17 và 32 đề Nghệ An: sắp xếp hội thoại 3–6 lượt lời, sắp xếp câu thành đoạn văn và lá thư",
     "pages": "soạn mới", "exercises": ex, "notes": ["Câu hỏi soạn mới, không có trong sách scan; đáp án được Gemini giải độc lập để đối chiếu."],
     "item_notes": {}, "alt_ok": {}}
json.dump(d, open("de.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print("ok", [len(e["items"]) for e in ex])
