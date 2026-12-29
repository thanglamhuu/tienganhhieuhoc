"""NA08 – Đề luyện tập tổng hợp: 3 đề × 40 câu.
Đề 1: đề chính thức Nghệ An 2026–2027 (mã 0108), chép từ bode_all.txt tr. 50–53, đáp án tr. 105, gạch chân đối chiếu PDF.
Đề 2: đề tham khảo Nghệ An 2025–2026 (na_2025_ref.txt tr. 11–15), đáp án tự giải.
Đề 3: soạn mới theo cấu trúc và thứ tự dạng của Đề 1.
Chạy: cd NA08 && python -X utf8 src.py"""
import json

U = lambda w: f"<u>{w}</u>"
INS_MIX = "Mỗi câu ghi rõ yêu cầu ở đầu câu. Chọn đáp án đúng A, B, C hoặc D."
INS_DLG = "Chọn thứ tự đúng của các câu nói để tạo thành một đoạn hội thoại hợp lí."
INS_READ = "Đọc đoạn văn rồi chọn đáp án đúng cho mỗi câu hỏi."
INS_GAP = "Đọc văn bản rồi chọn từ / cụm từ đúng nhất cho mỗi chỗ trống được đánh số."

def syn(n, s): return f"Câu {n}. Chọn từ / cụm từ GẦN NGHĨA nhất với phần gạch chân:\n{s}"
def ant(n, s): return f"Câu {n}. Chọn từ / cụm từ TRÁI NGHĨA với phần gạch chân:\n{s}"
def stress(n): return f"Câu {n}. Chọn từ có vị trí TRỌNG ÂM khác ba từ còn lại."
def pron(n): return f"Câu {n}. Chọn từ có phần gạch chân PHÁT ÂM khác ba từ còn lại."
def err(n, s): return f"Câu {n}. Tìm phần SAI cần sửa:\n{s}"
def comb(n, s): return f"Câu {n}. Chọn câu KẾT HỢP đúng nhất hai câu sau:\n{s}"
def close(n, s): return f"Câu {n}. Chọn câu GẦN NGHĨA nhất với câu đã cho:\n{s}"
def para(n, lines): return f"Câu {n}. Chọn thứ tự đúng để tạo thành đoạn văn hợp lí:\n" + "\n".join(lines)
def dlg(n, lines): return f"Câu {n}.\n" + "\n".join(lines)
def gap(n): return f"Câu {n}. Chọn đáp án đúng cho chỗ trống ({n})"
def q(n, s): return f"Câu {n}. {s}"
def p(w, part):  # gạch chân một phần của từ: p("bread","ea")
    i = w.index(part); return w[:i] + U(part) + w[i + len(part):]

# ======================= ĐỀ 1: chính thức NA 2026–2027 =======================
SRC1 = "Đề chính thức tuyển sinh 10 Nghệ An 2026–2027"
P1_READ = """**Teenagers and Screen Time**

In today's digital age, screen time has become an unavoidable part of teenagers' daily lives. Students use smartphones, tablets, and computers for various purposes, such as to study, communicate with friends, watch videos, and play interactive games. These activities can certainly be useful when they help students find educational information quickly or practise English through songs, films, and learning apps. The internet also allows young people to easily explore the world from the comfort of their own homes.

However, too much screen time may cause serious problems. Students who spend many hours online may have less time for homework, physical exercise, and face-to-face communication with their family members and friends. Furthermore, staring at screens for a long time can lead to physical issues like eye strain or headaches. Most importantly, using digital devices late at night can also make it harder for them to sleep well because the artificial light from screens keeps the brain awake. As a result, **they** may feel tired and find it difficult to concentrate at school the next day.

To use technology in a healthier way, teenagers should set clear limits on their screen time. For instance, they can take short breaks every hour to rest their eyes, strictly avoid using phones before bedtime, and spend more time on outdoor activities like playing sports or walking in the park. Parents can also help by establishing screen-free rules during family meals. Ultimately, technology is undeniably helpful, but it should be used **wisely** and in balance with other important parts of life.

*(Adapted from Raising Children Network – "Teenage screen time tips for balance")*"""
P1_NOTICE = """**ENGLISH SPEAKING COMPETITION**

Are you good at English? (33) ___ don't you join our school's annual English Speaking Contest? The competition is open to all 9th graders. Each contestant will give a three-minute talk (34) ___ a topic related to the environment. The winner will receive a valuable prize and a (35) ___ of achievement. Register by October 15th!"""
P1_CLOZE = """Tourism plays an (36) ___ role in the economic development of our province. Millions of visitors come here every year to explore its natural beauty and historical sites. These attractions range from ancient temples to spectacular mountains. However, the rapid increase in tourists has also caused some negative impacts. For example, widespread littering at popular tourist spots is becoming a serious (37) ___.

This heavily affects the habitats of local wildlife. To protect the environment, local authorities have launched a campaign to encourage eco-tourism. Tourists are strongly advised to bring reusable bags and (38) ___ throwing rubbish into the rivers or on the streets. Doing this will significantly help to reduce plastic waste in the local area. (39) ___, many hotels now offer convenient bicycle rentals so that guests can travel around without causing harmful air pollution. This also promotes a healthier lifestyle. If everyone takes small steps, we can successfully (40) ___ the natural beauty of our province for future generations.

*(Adapted from Ministry of Agriculture and Environment of Viet Nam – "Green transition in tourism")*"""

D1 = [
 {"id": "D1A", "title": f"Đề 1 – Câu 1–9. Từ gần nghĩa và hoàn thành câu ({SRC1}, mã đề 0108)", "items": [
  [syn(1, f"Eating plenty of fresh fruit and vegetables is {U('essential')} for maintaining a healthy body."), ["necessary", "ordinary", "expensive", "pleasant"], "A"],
  [q(2, "Please make sure your seatbelt is fastened securely and your tray table is stored before the plane _______."), ["turns up", "goes off", "takes off", "gets on"], "C"],
  [q(3, "She suggested _______ the homeless in the neighborhood."), ["helping", "help", "helped", "to help"], "A"],
  [q(4, "Joining English clubs helps students _______ confidence when speaking in public."), ["make", "take", "do", "gain"], "D"],
  [q(5, "While we _______ the historical site, it started to rain heavily."), ["visited", "were visiting", "are visiting", "have visited"], "B"],
  [q(6, "The local government has decided to _______ the ancient castle because several parts of it have been damaged."), ["discover", "restore", "replace", "decorate"], "B"],
  [q(7, "_______ you revise your lessons carefully, you won't pass the entrance exam."), ["Unless", "When", "If", "Because"], "A"],
  [q(8, "The student _______ painting won the first prize in the art competition is my cousin."), ["whose", "who", "whom", "that"], "A"],
  [q(9, "Foreign visitors were deeply impressed by the _______ of the Vietnamese people."), ["friend", "unfriendly", "friendliness", "friendly"], "C"],
 ]},
 {"id": "D1B", "title": "Đề 1 – Câu 10–15. Đọc hiểu: Teenagers and Screen Time", "instruction": INS_READ, "passage": P1_READ, "items": [
  [q(10, "What is the main idea of the passage?"), ["The main reasons why teenagers should stop studying online.", "The history and development of modern digital learning devices.", "The benefits and problems of screen time for teenagers.", "The strategies to design effective educational apps for students."], "C"],
  [q(11, "According to paragraph 1, teenagers can use digital devices to _______."), ["replace their teachers", "communicate with friends", "avoid all school subjects", "sleep better at night"], "B"],
  [q(12, f"The word {U('they')} in paragraph 2 refers to _______."), ["digital devices", "many hours", "students", "problems"], "C"],
  [q(13, "What may happen if students use digital devices late at night?"), ["They may concentrate better at school.", "They may sleep less well.", "They may exercise more often.", "They may finish homework earlier."], "B"],
  [q(14, f"The word {U('wisely')} in paragraph 3 mostly means _______."), ["suddenly and strangely", "cheaply and easily", "carefully and sensibly", "quickly and loudly"], "C"],
  [q(15, "Which of the following is best supported by the passage?"), ["Smartphones are useful only for playing games.", "Teenagers should use technology in a balanced way.", "All online activities are harmful to students.", "Students should never use computers for learning."], "B"],
 ]},
 {"id": "D1C", "title": "Đề 1 – Câu 16–18. Sắp xếp hội thoại", "instruction": INS_DLG, "items": [
  [dlg(16, ["a. Assistant: Yes, of course. The fitting room is over there.", "b. Customer: Excuse me, can I try this traditional dress on?", "c. Assistant: Sorry, it's the largest one we've got.", "d. Customer: It's a bit too tight. Do you have a larger size?"]), ["b – c – a – d", "b – a – d – c", "b – a – c – d", "a – b – c – d"], "B"],
  [dlg(17, ["a. Mary: You should see a doctor immediately.", "b. Tom: No, I haven't. What should I do?", "c. Mary: You don't look very well. What's the matter?", "d. Tom: I have a terrible headache and a high fever.", "e. Mary: You may have the flu. Have you taken any medicine?"]), ["c – d – a – e – b", "c – d – e – b – a", "d – c – e – b – a", "c – d – e – a – b"], "B"],
  [dlg(18, ["a. Nam: That sounds great! What time shall we meet?", "b. Lan: How about visiting the museum this Saturday?", "c. Lan: Let's meet at 8 a.m. at the school gate."]), ["b – a – c", "b – c – a", "c – b – a", "a – b – c"], "A"],
 ]},
 {"id": "D1D", "title": "Đề 1 – Câu 19–25. Trọng âm, tìm lỗi sai, phát âm", "items": [
  [stress(19), ["depend", "gather", "divide", "complain"], "B"],
  [stress(20), ["museum", "national", "chemical", "gallery"], "A"],
  [err(21, f"{U('Despite')} (A) it was {U('raining')} (B) hard, we still {U('went')} (C) to {U('school')} (D)."), ["Despite", "raining", "went", "school"], "A"],
  [err(22, f"Students should spend {U('less')} (A) time {U('to play')} (B) computer games and {U('more time')} (C) doing outdoor {U('activities')} (D)."), ["less", "to play", "more time", "activities"], "B"],
  [err(23, f"One of the {U('most')} (A) effective ways {U('to improve')} (B) your English {U('are')} (C) practising it {U('every day')} (D)."), ["most", "to improve", "are", "every day"], "C"],
  [pron(24), [p("bread", "ea"), p("head", "ea"), p("beach", "ea"), p("heavy", "ea")], "C"],
  [pron(25), ["map" + U("s"), "book" + U("s"), "can" + U("s"), "ticket" + U("s")], "C"],
 ]},
 {"id": "D1E", "title": "Đề 1 – Câu 26–32. Kết hợp câu, sắp xếp đoạn văn, câu gần nghĩa, cụm từ trái nghĩa", "items": [
  [comb(26, "The storm was very terrible. We couldn't go out."), ["The storm was too terrible that we couldn't go out.", "The storm was terrible enough for us to go out.", "It was such terrible storm that we couldn't go out.", "The storm was so terrible that we couldn't go out."], "D"],
  [comb(27, "The test was very difficult. Many students got high scores."), ["Although the test was very difficult, many students got high scores.", "The test was very difficult, so many students got high scores.", "Because the test was very difficult, many students got high scores.", "Despite the test was very difficult, many students got high scores."], "A"],
  [para(28, ["a. First, it provides a vast amount of information for learning and research.", "b. For these reasons, life without the internet is almost unimaginable today.", "c. Second, it offers various forms of entertainment such as movies and music.", "d. The internet has brought many benefits to our modern lives.", "e. Finally, it allows us to connect with friends and family around the world."]), ["d – c – a – e – b", "d – a – e – c – b", "d – a – c – e – b", "a – c – e – d – b"], "C"],
  [close(29, "People believe that the local government is planning to build a new bridge."), ["It was believed that the local government is planning to build a new bridge.", "The local government is believed to have planned to build a new bridge.", "It is believed that the local government was planning to build a new bridge.", "The local government is believed to be planning to build a new bridge."], "D"],
  [close(30, "\"Do you like traditional music?\" she asked me."), ["She asked me whether did I like traditional music.", "She asked me if I like traditional music.", "She asked me do I like traditional music.", "She asked me if I liked traditional music."], "D"],
  [close(31, "I don't have enough money, so I can't buy that English book."), ["I wish I have enough money to buy that English book.", "If I have enough money, I can buy that English book.", "If I had enough money, I could buy that English book.", "I wish I have had enough money to buy that English book."], "C"],
  [ant(32, f"The manager decided to {U('turn a blind eye to')} the employee's frequent lateness because he was the top salesperson."), ["show no interest in", "ignore completely", "make excuses for", "pay attention to"], "D"],
 ]},
 {"id": "D1F", "title": "Đề 1 – Câu 33–35. Điền từ vào thông báo", "instruction": INS_GAP, "passage": P1_NOTICE, "items": [
  [gap(33), ["Why", "Where", "What", "When"], "A"],
  [gap(34), ["in", "at", "about", "to"], "C"],
  [gap(35), ["ticket", "card", "paper", "certificate"], "D"],
 ]},
 {"id": "D1G", "title": "Đề 1 – Câu 36–40. Điền từ vào đoạn văn", "instruction": INS_GAP, "passage": P1_CLOZE, "items": [
  [gap(36), ["importance", "important", "unimportant", "importantly"], "B"],
  [gap(37), ["success", "benefit", "concern", "solution"], "C"],
  [gap(38), ["consider", "avoid", "mind", "suggest"], "B"],
  [gap(39), ["Therefore", "Furthermore", "Although", "However"], "B"],
  [gap(40), ["provide", "preserve", "damage", "discover"], "B"],
 ]},
]

# ======================= ĐỀ 2: tham khảo NA 2025–2026 =======================
SRC2 = "Đề tham khảo tuyển sinh 10 Nghệ An 2025–2026"
P2_NOTICE = """**ANNUAL SCHOOL SPORTS DAY ANNOUNCEMENT**

All students (18) ___ by the school to participate in the Sports Day event scheduled for June 15. Each class should prepare a cheerleading routine. Each routine must not be longer than 3 minutes. Each class will (19) ___ two representatives for the relay race. (20) ___ you have any questions, please contact your sports teacher."""
P2_CLOZE = """Exercising regularly is essential for maintaining good health. People (21) ___ exercise frequently have a lower risk of developing chronic illnesses. Regular physical activity strengthens the heart, improves circulation, and (22) ___ the immune system. It also helps control weight and reduces the risk of obesity. Besides, exercise is known to boost mental health by reducing stress and anxiety. It releases endorphins, which make people feel happier and more energetic. (23) ___ benefit of regular exercise is its role in improving sleep quality. When people exercise, they tend to fall asleep more easily and wake up feeling more refreshed. Moreover, physical activities can (24) ___ social bonds, as many people enjoy exercising with friends or in groups. All these factors contribute to a healthier and more (25) ___ lifestyle."""
P2_READ = """Thinking critically is really important. It means thinking carefully about information. It's like being a detective for your own thoughts! A good detective doesn't just accept everything they see or hear. Instead, they ask lots of questions, look for **clues** and think about different ideas.

Why is critical thinking so important? It helps you make good decisions. Imagine you want to buy a new phone. What should you do? A critical thinker will look at many different phones. They will read reviews and think about what they need before buying one. They won't just buy the first phone they see!

Critical thinking also helps you learn new things. When you read a book or listen to someone talk, critical thinking helps you understand the main ideas. It helps you decide what is important and what is not. It also helps you decide if the information is correct. You can even form your own opinions!

You can use critical thinking in many places. At school, it helps you understand new information and solve problems. At work, it helps you make good decisions and understand what other people think. In your personal life, it helps you make good choices about your health, your money and your friends.

How can you improve your critical thinking skills? It's easy! You can start by asking questions like "Why?" and "How?". Don't be afraid to ask questions about what you already believe. Look for answers to your questions. You can also try explaining your ideas to a friend. This helps you organize your thoughts and find any problems with your thinking."""

D2 = [
 {"id": "D2A", "title": f"Đề 2 – Câu 1–4. Phát âm và trọng âm ({SRC2})", "items": [
  [pron(1), ["watch" + U("ed"), "cook" + U("ed"), "danc" + U("ed"), "need" + U("ed")], "D"],
  [pron(2), [p("bear", "ea"), p("hear", "ea"), p("near", "ea"), p("clear", "ea")], "A"],
  [stress(3), ["advice", "service", "event", "machine"], "B"],
  [stress(4), ["elephant", "importance", "technical", "interesting"], "B"],
 ]},
 {"id": "D2B", "title": "Đề 2 – Câu 5–14. Hoàn thành câu, từ gần nghĩa và trái nghĩa", "items": [
  [q(5, "The company's profits _______ significantly since the new CEO took over."), ["increased", "increase", "have increased", "is increasing"], "C"],
  [q(6, "She had to leave early, _______?"), ["didn't she", "hadn't she", "doesn't she", "isn't she"], "A"],
  [q(7, "He is looking forward to _______ his family after the long trip."), ["see", "seeing", "seen", "saw"], "B"],
  [q(8, "The athlete's _______ dedication to her sport has earned her global recognition."), ["remarkable", "remarkably", "remark", "remarks"], "A"],
  [q(9, "The old building was _______ to ensure safety for its residents."), ["renovated", "demolished", "restricted", "adjusted"], "A"],
  [q(10, "Scientists claim that they have _______ in finding a cure for cancer."), ["managed", "succeeded", "accomplished", "achieved"], "B"],
  [q(11, "She continued to perform well _______ the pressure from the audience."), ["although", "because of", "in spite of", "because"], "C"],
  [q(12, "Due to the severe storm, they decided to _______ the picnic until next weekend."), ["put out", "put off", "take down", "take off"], "B"],
  [syn(13, f"The community organized an event to {U('support')} local wildlife."), ["ignore", "help", "stop", "avoid"], "B"],
  [ant(14, f"The building's interior design is very {U('modern')} and innovative."), ["outdated", "stylish", "updated", "creative"], "A"],
 ]},
 {"id": "D2C", "title": "Đề 2 – Câu 15–17. Sắp xếp hội thoại", "instruction": INS_DLG, "items": [
  [dlg(15, ["a. That's great! Staying active is so important.", "b. About three times a week.", "c. How often do you go to the gym?"]), ["a – b – c", "b – a – c", "a – c – b", "c – b – a"], "D"],
  [dlg(16, ["a. Have you chosen a destination for your summer vacation?", "b. That sounds fantastic! The beaches there are breathtaking, aren't they?", "c. Yes, we've decided to go to Bali this summer.", "d. Absolutely! I've seen photos, and the water is so clear and blue."]), ["a – c – b – d", "a – c – d – b", "a – b – c – d", "b – d – a – c"], "A"],
  [dlg(17, ["a. Have you tried the new Italian restaurant downtown?", "b. Not yet, but I heard it's really popular.", "c. You should definitely try their pasta. It's delicious! I think you'll love it!", "d. Where did you hear about it?", "e. I saw a review in the local paper, and it got a fantastic rating."]), ["a – b – d – e – c", "a – b – e – d – c", "a – c – b – d – e", "b – a – d – e – c"], "A"],
 ]},
 {"id": "D2D", "title": "Đề 2 – Câu 18–20. Điền từ vào thông báo", "instruction": INS_GAP, "passage": P2_NOTICE, "items": [
  [gap(18), ["are expected", "have expected", "expected", "expect"], "A"],
  [gap(19), ["select", "motivate", "compete", "participate"], "A"],
  [gap(20), ["Ought", "Should", "Would", "Could"], "B"],
 ]},
 {"id": "D2E", "title": "Đề 2 – Câu 21–25. Điền từ vào đoạn văn", "instruction": INS_GAP, "passage": P2_CLOZE, "items": [
  [gap(21), ["who", "whose", "whom", "which"], "A"],
  [gap(22), ["reduces", "decreases", "boosts", "raises"], "C"],
  [gap(23), ["Another", "The others", "Others", "Other"], "A"],
  [gap(24), ["strong", "strengthen", "strength", "strongly"], "B"],
  [gap(25), ["active", "passive", "relaxed", "chaotic"], "A"],
 ]},
 {"id": "D2F", "title": "Đề 2 – Câu 26–31. Đọc hiểu: Critical thinking", "instruction": INS_READ, "passage": P2_READ, "items": [
  [q(26, "What is the main topic of the passage?"), ["The importance of critical thinking", "How to develop critical thinking skills", "How to solve problems like a detective", "The benefits of being a good decision-maker"], "A"],
  [q(27, "According to the passage, which of the following is NOT a benefit of critical thinking?"), ["Making good decisions", "Understanding new information", "Accepting everything you hear", "Forming your own opinions"], "C"],
  [q(28, "The word \"clues\" in paragraph 1 is closest in meaning to _______."), ["hints", "questions", "signals", "tips"], "A"],
  [q(29, "Why does the author mention buying a new phone in the passage?"), ["To show how critical thinking can help make better choices", "To illustrate the importance of comparing options carefully", "To highlight common mistakes when making decisions", "To explain why critical thinking can be much more difficult"], "A"],
  [q(30, "Which of the following is recommended for improving critical thinking skills?"), ["Asking questions like \"Why?\" and \"How?\"", "Believing what you read without questioning", "Avoiding discussions with others about your ideas", "Focusing only on your existing beliefs"], "A"],
  [q(31, "What can be inferred about the relationship between critical thinking and personal life?"), ["Critical thinking is mainly useful for academic and work-related tasks.", "Critical thinking helps improve decisions about health and finances.", "Critical thinking can help people understand different perspectives in relationships.", "Critical thinking can improve communication skills in relationships."], "B"],
 ]},
 {"id": "D2G", "title": "Đề 2 – Câu 32–40. Sắp xếp đoạn văn, tìm lỗi sai, câu gần nghĩa, kết hợp câu", "items": [
  [para(32, ["a. Furthermore, eating healthy foods such as fruits, vegetables, and whole grains helps reduce the risk of chronic illnesses like heart disease and diabetes.", "b. For instance, a balanced diet helps maintain a healthy weight and provides the necessary nutrients for optimal body function.", "c. Developing healthy eating habits can significantly improve one's quality of life.", "d. In conclusion, making mindful food choices is essential for leading a healthier and more fulfilling life.", "e. As a result, by choosing foods which are rich in nutrients and low in harmful additives, people can support their long-term well-being."]), ["a – b – d – c – e", "a – b – c – d – e", "b – a – d – e – c", "c – b – a – e – d"], "D"],
  [err(33, f"{U('The police')} (A) are seeking an old man for {U('their')} (B) alleged {U('involvement')} (C) in international {U('terrorism')} (D)."), ["The police", "their", "involvement", "terrorism"], "B"],
  [err(34, f"She is {U('a')} (A) writer as {U('well')} (B) as a {U('distinguishable')} (C) modern {U('historian')} (D)."), ["a", "well", "distinguishable", "historian"], "C"],
  [err(35, f"His {U('first')} (A) book {U('is')} (B) published {U('in')} (C) association {U('with')} (D) British Heritage in 1990."), ["first", "is", "in", "with"], "B"],
  [close(36, "It is essential that all students attend the meeting."), ["All students don't have to attend the meeting.", "All students must attend the meeting.", "All students may attend the meeting.", "All students could attend the meeting."], "B"],
  [close(37, "The last time we met Peter was two years ago."), ["We haven't met Peter for two years.", "We didn't meet Peter two years ago.", "We haven't met Peter for the last time two years ago.", "We have met Peter for the last time two years ago."], "A"],
  [close(38, "My sister asked me, \"When will you be back from your trip?\""), ["My sister asked me when I will be back from my trip.", "My sister asked me when will I be back from my trip.", "My sister asked me when I would be back from my trip.", "My sister asked me when would I be back from my trip."], "C"],
  [comb(39, "The job interview was difficult. She managed to pass it."), ["Although the job interview was difficult, she passed it.", "She passed the job interview because it wasn't difficult.", "The job interview was difficult, so she didn't pass it.", "Despite the job interview being difficult, she failed it."], "A"],
  [comb(40, "The coffee was too hot. He waited before taking a sip."), ["He waited to sip the coffee because it was too hot.", "Although the coffee was too hot, he drank it immediately.", "He drank the coffee immediately despite it being too hot.", "The coffee was so hot that he didn't wait to sip it."], "A"],
 ]},
]

# ======================= ĐỀ 3: đề luyện tập soạn mới =======================
P3_READ = """**Teenagers and Volunteer Work**

Volunteering means giving your time to help others without being paid. In many countries, more and more teenagers are taking part in volunteer activities. They teach younger children, collect rubbish in parks, visit elderly people in care homes or raise money for families in need. Some schools even organise volunteer clubs so that students can work together on community projects.

Volunteering brings many benefits to young people. First, it helps them develop useful skills such as teamwork, communication and problem-solving. These skills are not always taught in the classroom, but **they** are very important for their future jobs. Second, volunteers often feel happier and more confident because they can see the positive results of their work. When a teenager helps an old woman carry her shopping or teaches a child to read, he or she feels proud and useful. In addition, volunteering gives students a chance to meet people from different backgrounds and make new friends.

However, volunteering also has some challenges. Some students find it hard to **balance** volunteer work with their studies, especially before important exams. Others may feel tired if they take on too many activities at once. Therefore, teenagers should choose activities that match their interests and plan their time carefully. A few hours a week is enough to make a real difference. In short, volunteering is a valuable experience that helps both the community and the volunteers themselves."""
P3_NOTICE = """**LOST: SCHOOL BAG**

A black school bag (33) ___ in the school library last Friday afternoon. It contains two maths books, a blue pencil case and a calculator. (34) ___ you find it, please take it to the school office in Room 105. Anyone who returns the bag will receive a small (35) ___ from its owner, Nam in class 9A."""
P3_CLOZE = """Water is one of the most (36) ___ resources on Earth, but many people still waste it every day. In some areas of our country, families do not have enough clean water for cooking and washing, especially in the dry season. Scientists warn that the shortage of fresh water may become more serious in the future (37) ___ the population is growing quickly and the climate is changing.

Fortunately, there are many simple ways to save water at home. For example, we should turn off the tap while brushing our teeth and (38) ___ broken pipes as soon as possible. Taking short showers instead of baths can also save a large amount of water. (39) ___, rainwater can be collected and used to water plants in the garden. Schools can help by teaching students about the value of water and encouraging them to (40) ___ good habits from an early age. If each of us does a small thing, together we can make a big difference."""

D3 = [
 {"id": "D3A", "title": "Đề 3 – Câu 1–9. Từ gần nghĩa và hoàn thành câu (Đề luyện tập theo cấu trúc Nghệ An 2026–2027)", "items": [
  [syn(1, f"Our teacher always encourages us to {U('take part in')} school activities."), ["watch", "organise", "join", "cancel"], "C"],
  [q(2, "Could you _______ the lights when you leave the room? We need to save electricity."), ["turn off", "turn up", "look after", "give up"], "A"],
  [q(3, "My parents let me _______ out with my friends at weekends."), ["to go", "going", "go", "went"], "C"],
  [q(4, "Volunteers _______ a great contribution to cleaning up the beach last Sunday."), ["did", "made", "took", "got"], "B"],
  [q(5, "My brother _______ in Ha Noi since he graduated from university."), ["lives", "lived", "is living", "has lived"], "D"],
  [q(6, "Many farmers in the area have to _______ their crops from heavy floods by building small walls."), ["protect", "produce", "prevent", "pollute"], "A"],
  [q(7, "_______ it rains tomorrow, we will put off the picnic."), ["Unless", "If", "Although", "So"], "B"],
  [q(8, "Nguyen Du, _______ wrote The Tale of Kieu, is a great Vietnamese poet."), ["that", "which", "who", "whose"], "C"],
  [q(9, "The _______ of the new bridge has made travelling much easier for local people."), ["construct", "construction", "constructive", "constructively"], "B"],
 ]},
 {"id": "D3B", "title": "Đề 3 – Câu 10–15. Đọc hiểu: Teenagers and Volunteer Work", "instruction": INS_READ, "passage": P3_READ, "items": [
  [q(10, "What is the passage mainly about?"), ["How schools teach problem-solving skills", "Why teenagers should get paid jobs", "Ways to raise money for poor families", "The benefits and challenges of volunteering for teenagers"], "D"],
  [q(11, "According to paragraph 1, teenagers can volunteer by _______."), ["visiting elderly people in care homes", "selling things in parks", "teaching at universities", "building new schools"], "A"],
  [q(12, f"The word {U('they')} in paragraph 2 refers to _______."), ["young people", "classrooms", "skills", "jobs"], "C"],
  [q(13, "Why do volunteers often feel happier and more confident?"), ["They can see the positive results of their work.", "They receive a lot of money.", "They do not have to study.", "They become famous in their town."], "A"],
  [q(14, f"The word {U('balance')} in paragraph 3 is closest in meaning to _______."), ["give up completely", "compare quickly", "pay for", "manage both well"], "D"],
  [q(15, "Which of the following is best supported by the passage?"), ["Volunteering is only useful for students who want good jobs.", "Teenagers should spend all their free time volunteering.", "Volunteering can be good for both the volunteers and the community.", "Students should stop all volunteer work before exams."], "C"],
 ]},
 {"id": "D3C", "title": "Đề 3 – Câu 16–18. Sắp xếp hội thoại", "instruction": INS_DLG, "items": [
  [dlg(16, ["a. Waiter: Certainly. And what would you like to drink?", "b. Waiter: Good evening. Are you ready to order?", "c. Customer: Just a glass of water, please.", "d. Customer: Yes. I'd like the grilled fish with rice, please."]), ["b – a – d – c", "b – d – c – a", "b – d – a – c", "d – b – a – c"], "C"],
  [dlg(17, ["a. Hoa: I'd love to, but I have to finish my science project first.", "b. Minh: OK. Let's meet at the sports centre at half past three, then.", "c. Minh: Hoa, would you like to play badminton with me this afternoon?", "d. Minh: When will you finish it?", "e. Hoa: Probably at about three o'clock."]), ["c – d – a – e – b", "c – a – d – e – b", "a – c – d – e – b", "c – a – e – d – b"], "B"],
  [dlg(18, ["a. Mai: Thanks a lot. I bought it at the night market.", "b. Lan: What a beautiful scarf you're wearing, Mai!", "c. Lan: Really? I should go there this weekend."]), ["a – b – c", "c – a – b", "b – c – a", "b – a – c"], "D"],
 ]},
 {"id": "D3D", "title": "Đề 3 – Câu 19–25. Trọng âm, tìm lỗi sai, phát âm", "items": [
  [stress(19), ["prefer", "happen", "visit", "answer"], "A"],
  [stress(20), ["holiday", "energy", "computer", "family"], "C"],
  [err(21, f"We {U('have lived')} (A) in this town {U('since')} (B) ten years, and we {U('really')} (C) {U('love')} (D) it."), ["have lived", "since", "really", "love"], "B"],
  [err(22, f"Lan {U('enjoys')} (A) {U('reading')} (B) books, and she has read {U('much')} (C) novels {U('this year')} (D)."), ["enjoys", "reading", "much", "this year"], "C"],
  [err(23, f"There {U('are')} (A) {U('a lot of')} (B) {U('interesting')} (C) places {U('visiting')} (D) in Nghe An."), ["are", "a lot of", "interesting", "visiting"], "D"],
  [pron(24), [p("cake", "a"), p("table", "a"), p("make", "a"), p("hat", "a")], "D"],
  [pron(25), ["want" + U("ed"), "play" + U("ed"), "need" + U("ed"), "decid" + U("ed")], "B"],
 ]},
 {"id": "D3E", "title": "Đề 3 – Câu 26–32. Kết hợp câu, sắp xếp đoạn văn, câu gần nghĩa, cụm từ trái nghĩa", "items": [
  [comb(26, "She is very young. She can't travel alone."), ["She is young enough to travel alone.", "She is too young to travel alone.", "She is so young that she can travel alone.", "She is such young that she can't travel alone."], "B"],
  [comb(27, "He studied hard. He wanted to pass the final exam."), ["Although he wanted to pass the final exam, he studied hard.", "He studied hard, but he wanted to pass the final exam.", "He studied hard because of he wanted to pass the final exam.", "He studied hard so that he could pass the final exam."], "D"],
  [para(28, ["a. Finally, a good book can help readers relax after a stressful day.", "b. Reading books has many advantages for students.", "c. Second, reading regularly improves their vocabulary and writing skills.", "d. Therefore, students should spend at least half an hour reading every day.", "e. First, it helps them widen their knowledge about the world."]), ["b – c – e – a – d", "e – b – c – a – d", "b – e – a – c – d", "b – e – c – a – d"], "D"],
  [close(29, "People say that this village was founded in the 15th century."), ["This village is said to be founded in the 15th century.", "It is said that this village is founded in the 15th century.", "This village is said to have been founded in the 15th century.", "It was said that this village had founded in the 15th century."], "C"],
  [close(30, "\"I am going to visit my grandparents tomorrow,\" Nam said."), ["Nam said that he is going to visit his grandparents tomorrow.", "Nam said that he was going to visit his grandparents the following day.", "Nam said that I was going to visit my grandparents the next day.", "Nam said that he is going to visit his grandparents the following day."], "B"],
  [close(31, "He doesn't do exercise, so he isn't healthy."), ["If he did exercise, he would be healthy.", "If he does exercise, he will be healthy.", "If he had done exercise, he would have been healthy.", "If he did exercise, he wouldn't be healthy."], "A"],
  [ant(32, f"After weeks of hard work, the students were {U('over the moon')} when they heard the exam results."), ["extremely happy", "very sad", "very surprised", "quite proud"], "B"],
 ]},
 {"id": "D3F", "title": "Đề 3 – Câu 33–35. Điền từ vào thông báo", "instruction": INS_GAP, "passage": P3_NOTICE, "items": [
  [gap(33), ["lost", "has lost", "was losing", "was lost"], "D"],
  [gap(34), ["Should", "Would", "Could", "Must"], "A"],
  [gap(35), ["price", "fine", "reward", "fee"], "C"],
 ]},
 {"id": "D3G", "title": "Đề 3 – Câu 36–40. Điền từ vào đoạn văn", "instruction": INS_GAP, "passage": P3_CLOZE, "items": [
  [gap(36), ["value", "valuably", "valuation", "valuable"], "D"],
  [gap(37), ["because", "although", "unless", "so"], "A"],
  [gap(38), ["repair", "break", "avoid", "waste"], "A"],
  [gap(39), ["However", "In addition", "Although", "Therefore"], "B"],
  [gap(40), ["develop", "destroy", "break", "lose"], "A"],
 ]},
]

ex = []
for e in D1 + D2 + D3:
    e = {"id": e["id"], "kind": "mcq", "title": e["title"], "instruction": e.get("instruction", INS_MIX),
         **({"passage": e["passage"]} if "passage" in e else {}), "items": e["items"]}
    for it in e["items"]:
        assert len(set(it[1])) == 4, (e["id"], it[0][:40]); assert it[2] in "ABCD"
    ex.append(e)
n = {k: sum(len(e["items"]) for e in ex if e["id"].startswith(k)) for k in ("D1", "D2", "D3")}
assert n == {"D1": 40, "D2": 40, "D3": 40}, n

def src(ids, txt): return {i: txt for i in ids}
item_notes = {
 "D2D": {"2": "⚠️ Đề gốc có cả *select* (A) và *appoint* (C), hai từ đều đúng (*appoint two representatives* = cử hai đại diện). Ở đây đã thay phương án C *appoint* bằng *compete* để chỉ còn một đáp án."},
}
d = {"lesson": "NA - Đề luyện tập tổng hợp",
     "description": "3 đề × 40 câu: đề chính thức Nghệ An 2026–2027, đề tham khảo 2025–2026 và một đề luyện tập soạn mới theo cấu trúc 2026–2027",
     "pages": "Đề 1: bode_all tr. 50–53 (đáp án tr. 105); Đề 2: đề tham khảo 2025–2026 tr. 11–15; Đề 3: soạn mới",
     "exercises": ex,
     "notes": ["Đề 1 chép nguyên văn đề chính thức tuyển sinh 10 Nghệ An 2026–2027, mã đề 0108; đáp án theo đáp án in, đã tự giải lại và khớp cả 40 câu. Phần gạch chân đối chiếu PDF gốc.",
               "Đề 2 là đề tham khảo của Sở GD&ĐT Nghệ An 2025–2026 (không kèm đáp án): đáp án tự giải. Câu 19 đổi phương án *appoint* → *compete*.",
               "Đề 3 là đề luyện tập soạn mới, cùng cấu trúc và thứ tự dạng với Đề 1, không phải đề của Sở.",
               "Thứ tự dạng năm 2026–2027 khác đề tham khảo 2025–2026: đọc hiểu lên câu 10–15, ngữ âm tách ra câu 19–20 và 24–25, điền thông báo và đoạn văn xuống cuối đề."],
     "corrections": {"D1D": {"3": "Despite → Although", "4": "to play → playing", "5": "are → is"},
                     "D2G": {"2": "their → his", "3": "distinguishable → distinguished", "4": "is → was"},
                     "D3D": {"3": "since → for", "4": "much → many", "5": "visiting → to visit"}},
     "item_notes": item_notes, "hint_fix": {}, "alt_ok": {}}
for e in ex:
    nt = d["item_notes"].setdefault(e["id"], {})
    tag = "📌 " + (SRC1 + ", mã đề 0108" if e["id"].startswith("D1") else SRC2 if e["id"].startswith("D2") else "Đề luyện tập soạn mới")
    nt["1"] = tag + ("\n" + nt["1"] if "1" in nt else "")  # nguồn ghi ở câu đầu mỗi bài tập
json.dump(d, open("de.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print("ok", n, [(e["id"], len(e["items"])) for e in ex])
from collections import Counter
for k in ("D1", "D2", "D3"): print(k, Counter(it[2] for e in ex if e["id"].startswith(k) for it in e["items"]))
