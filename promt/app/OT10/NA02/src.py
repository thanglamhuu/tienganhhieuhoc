"""NA02 – Chọn từ, cụm từ cố định và từ dễ nhầm (dạng câu 9, 22, 25, 34 đề Nghệ An).
Mỗi mục: (câu, [A, B, C, D], đáp án đúng theo NỘI DUNG, nguồn). Chữ cái đáp án được tính tự động.
Câu tìm lỗi sai viết phần gạch chân trong [[...]]; phương án là các phần gạch chân theo thứ tự xuất hiện."""
import json, re

NA26 = "📌 Đề vào 10 Nghệ An 2026–2027"
NA25 = "📌 Đề tham khảo Nghệ An 2025–2026"
def de(t): return f"📌 Đề vào 10 {t} 2026–2027"
NEW = ""

# BT1: chọn từ theo nghĩa (cùng từ loại, khác nghĩa)
B1 = [
 ("The local government has decided to _______ the ancient castle because several parts of it have been damaged.",
  ["discover", "restore", "replace", "decorate"], "restore", NA26 + " (câu 6)"),
 ("The old building was _______ to ensure safety for its residents.",
  ["renovated", "demolished", "restricted", "adjusted"], "renovated", NA25 + " (câu 9)"),
 ("Chọn từ GẦN NGHĨA nhất với từ gạch chân: Eating plenty of fresh fruit and vegetables is <u>essential</u> for maintaining a healthy body.",
  ["necessary", "ordinary", "expensive", "pleasant"], "necessary", NA26 + " (câu 1)"),
 ("If everyone takes small steps, we can successfully _______ the natural beauty of our province for future generations.",
  ["provide", "preserve", "damage", "discover"], "preserve", NA26 + " (câu 40, tách từ bài điền đoạn văn)"),
 ("Widespread littering at popular tourist spots is becoming a serious _______.",
  ["success", "benefit", "concern", "solution"], "concern", NA26 + " (câu 37, tách từ bài điền đoạn văn)"),
 ("The local government is trying its best to _______ the traditional craft villages.",
  ["invent", "discover", "explore", "preserve"], "preserve", de("Quảng Ninh") + " (câu 21)"),
 ("Teaching young children can be a _______ job because it requires energy, creativity, and patience.",
  ["demanding", "private", "simple", "hard-working"], "demanding", de("Hà Nội") + " (câu 22)"),
 ("Her grandson has taken a coding course to _______ his dream of becoming a software developer.",
  ["carry", "win", "pursue", "make"], "pursue", de("Hà Nội") + " (câu 25)"),
 ("The view of Vietnam from outer space is _______ and breathtaking.",
  ["frustrating", "optimistic", "magnificent", "traditional"], "magnificent", de("Hải Phòng") + " (câu 13; bỏ chữ “country” sau Vietnam)"),
 ("Do you think that the “ao dai” (long dress) _______ the beauty of Vietnamese women?",
  ["symbolises", "pursues", "accomplishes", "contributes"], "symbolises", de("Hải Phòng") + " (câu 16)"),
 ("Ha Long Bay is a popular travel _______ for both local and international tourists.",
  ["location", "departure", "address", "destination"], "destination", de("Hưng Yên") + " (câu 17)"),
 ("Tourists who can’t visit the museum in person can take a _______ tour on its website.",
  ["virtual", "direct", "physical", "foreign"], "virtual", de("Huế") + " (câu 19)"),
 ("We’re going camping this weekend, so we need a/an _______ stove that we can easily pack and transport.",
  ["cheap", "ancient", "huge", "portable"], "portable", de("Huế") + " (câu 23)"),
 ("The town’s reliable public transportation makes it a _______ place for its residents.",
  ["dangerous", "liveable", "remote", "confident"], "liveable", de("Đà Nẵng") + " (câu 3)"),
 ("Overfishing is a big _______ to the ecological balance of the ocean.",
  ["resource", "habit", "decision", "threat"], "threat", de("Khánh Hòa") + " (câu 2)"),
 ("If everybody _______ the traffic rules, the roads will be much safer for travelling.",
  ["completes", "performs", "obeys", "controls"], "obeys", de("Khánh Hòa") + " (câu 7)"),
 ("Choosing a _______ that you love is essential for a happy life.",
  ["salary", "office", "passion", "career"], "career", de("An Giang") + " (câu 7)"),
 ("Her teacher was very proud of her because she made a great _______ in her studies.",
  ["discovery", "limitation", "dependence", "improvement"], "improvement", de("Quảng Ninh") + " (câu 20)"),
 ("The Lunar New Year holiday is the most important _______ for Vietnamese people.",
  ["interaction", "religion", "decoration", "celebration"], "celebration", de("Quảng Ninh") + " (câu 17)"),
 ("The article seemed balanced at first, but its conclusion was clearly _______ toward one side of the argument.",
  ["careful", "biased", "cautious", "practical"], "biased", de("Hà Tĩnh") + " (câu 21; phương án A gốc là discerning, đổi thành careful cho vừa trình độ lớp 9)"),
 ("My sister lives in a _______ street which is full of people and vehicles moving around.",
  ["bustling", "quiet", "calm", "empty"], "bustling", de("Gia Lai") + " (câu 2)"),
 ("Some animals are in danger of extinction because people continue to _______ their habitats.",
  ["destroy", "preserve", "explore", "protect"], "destroy", de("Phú Thọ") + " (câu 11)"),
 ("Doing household chores is necessary for children to develop a sense of _______.",
  ["responsibility", "humour", "identity", "security"], "responsibility", de("Phú Thọ") + " (câu 15)"),
 ("Skilled _______ in my village made these beautiful crafts.",
  ["doctors", "artisans", "singers", "pilots"], "artisans", de("Thanh Hóa") + " (câu 24)"),
 ("My mother bought this shirt because it was good in quality and _______ in price.",
  ["reasonable", "valuable", "comfortable", "enjoyable"], "reasonable", de("Đồng Nai") + " (câu 5)"),
]

# BT2: cụm cố định / collocation
B2 = [
 ("Joining English clubs helps students _______ confidence when speaking in public.",
  ["make", "take", "do", "gain"], "gain", NA26 + " (câu 4)"),
 ("Regular physical activity strengthens the heart, improves circulation, and _______ the immune system.",
  ["reduces", "decreases", "boosts", "raises"], "boosts", NA25 + " (câu 22, tách từ bài điền đoạn văn)"),
 ("Doing sports and walking every day help us have a healthier and more _______ lifestyle.",
  ["active", "passive", "lazy", "chaotic"], "active", NA25 + " (câu 25, phỏng theo; phương án relaxed đổi thành lazy để chỉ còn một đáp án)"),
 ("Scientists claim that they have _______ in finding a cure for cancer.",
  ["managed", "succeeded", "accomplished", "achieved"], "succeeded", NA25 + " (câu 10)"),
 ("The leaders of the city are trying to _______ awareness of the importance of energy saving.",
  ["run", "put", "raise", "make"], "raise", de("Hải Phòng") + " (câu 14)"),
 ("Daisy _______ a good impression on my parents. She was so polite.",
  ["played", "made", "built", "caused"], "made", de("Đà Nẵng") + " (câu 9)"),
 ("I get quite depressed when I think about the damage we are _______ to the environment.",
  ["taking", "putting", "causing", "giving"], "causing", de("Quảng Ninh") + " (câu 16)"),
 ("The idea to _______ a visit to the local museum was welcomed by all the visitors.",
  ["walk", "go", "do", "pay"], "pay", de("Hưng Yên") + " (câu 20)"),
 ("In the future, technology will play an important _______ in education.",
  ["job", "work", "role", "task"], "role", de("Thanh Hóa") + " (câu 25)"),
 ("In the evenings, I _______ my homework and prepare my new lessons.",
  ["get", "make", "take", "do"], "do", de("Ninh Bình") + " (câu 8)"),
 ("She tries not to _______ mistakes when writing essays.",
  ["do", "get", "make", "take"], "make", de("Thái Nguyên") + " (câu 19)"),
 ("The students in my school are _______ every effort to pass the entrance exam.",
  ["doing", "taking", "making", "having"], "making", de("Quảng Ngãi") + " (câu 10; đổi hai phương án do / make thành taking / having)"),
 ("Teenagers should _______ enough sleep to improve their concentration before the final exams.",
  ["keep", "get", "take", "bring"], "get", de("An Giang") + " (câu 8)"),
 ("My mother _______ the responsibility for running the household.",
  ["runs", "takes", "makes", "puts"], "takes", de("Lào Cai") + " (câu 16)"),
 ("Good time management may help students _______ better results at school.",
  ["appear", "revise", "achieve", "ignore"], "achieve", de("Hà Nội") + " (câu 11, tách từ bài điền đoạn văn)"),
 ("His father is really keen _______ watching football on TV.",
  ["at", "on", "about", "of"], "on", de("Hà Tĩnh") + " (câu 9)"),
 ("Minh won the first prize in the English Speaking competition, so his parents are very _______ of him.",
  ["fond", "proud", "keen", "interested"], "proud", de("Sơn La") + " (câu 5)"),
 ("Are you interested _______ joining our school’s green club this weekend?",
  ["in", "at", "with", "on"], "in", de("Sơn La") + " (câu 6)"),
 ("As more tourists travel to one place, it's difficult to keep a _______ between economic development and conservation of heritage sites.",
  ["landscape", "priority", "destination", "balance"], "balance", de("Hải Phòng") + " (câu 15)"),
 ("You should _______ more attention to what your teacher explains.",
  ["make", "get", "set", "pay"], "pay", "📌 Sách 16 chuyên đề ôn thi (bài tập từ vựng, câu 43)"),
]

# BT3: từ dễ nhầm – trắc nghiệm và tìm phần SAI ([[...]] = phần gạch chân)
B3 = [
 ("Riding a bicycle is an _______ way to travel because it costs almost nothing.",
  ["economic", "economical", "economy", "economically"], "economical", "📌 Soạn mới (ý từ bài đọc đề Hưng Yên: “Cars are usually an economical way to travel”)"),
 ("My little sister is very _______. She cries whenever someone says something unkind to her.",
  ["sensible", "sensitive", "senseless", "sensational"], "sensitive", NEW),
 ("The sun always _______ in the east and sets in the west.",
  ["raises", "rises", "is raising", "raised"], "rises", NEW),
 ("Please _______ the books on the table carefully. Don’t throw them.",
  ["lie", "lying", "lay", "lain"], "lay", NEW),
 ("I _______ him for his honesty.",
  ["respective", "respectful", "respectable", "respect"], "respect", "📌 Sách 16 chuyên đề ôn thi (bài tập từ loại, câu 42)"),
 ("The temple is now under repair, so it is _______ to the public.",
  ["accessible", "inaccessible", "accessibly", "access"], "inaccessible", de("Quảng Ninh") + " (câu 22)"),
 ("Could you _______ me your dictionary until Friday? I left mine at home.",
  ["borrow", "lend", "borrowed", "lent"], "lend", NEW),
 ("Because of his hard work and determination, he will become a _______ businessman.",
  ["successive", "successfully", "success", "successful"], "successful", de("Phú Thọ") + " (câu 7; phương án A gốc là succeed, đổi thành successive)"),
 ("She [[is]] a writer [[as well as]] a [[distinguishable]] modern [[historian]].",
  None, "distinguishable", NA25 + " (câu 34; bản scan mất vạch gạch chân, vị trí A–D được phục dựng)"),
 ("I wish I [[could]] do a project [[on]] a [[traditionally]] festival [[of]] Khmer people.",
  None, "traditionally", de("Đồng Nai") + " (câu 10)"),
 ("[[Taking]] the bus [[to school]] is more [[economic]] than going [[by taxi]].",
  None, "economic", NEW),
 ("The price of vegetables [[has raised]] [[sharply]] [[since]] the storm [[last month]].",
  None, "has raised", NEW),
 ("After lunch, my grandfather [[usually]] [[lays down]] [[on the sofa]] [[for an hour]].",
  None, "lays down", NEW),
 ("It [[was]] very [[sensitive]] of you [[to bring]] an umbrella [[because]] it rained all afternoon.",
  None, "sensitive", NEW),
 ("The film [[was so]] [[bored]] that many students [[fell asleep]] [[before]] the end.",
  None, "bored", NEW),
]
FIX3 = {"has raised": "has risen", "economic": "economical", "lays down": "lies down", "sensitive": "sensible",
        "bored": "boring", "distinguishable": "distinguished", "traditionally": "traditional"}

L = "ABCD"
def mk(rows, bt, notes, corr=None):
    items = []
    for i, (q, opts, ans, src) in enumerate(rows, 1):
        if opts is None:
            opts = re.findall(r"\[\[(.+?)\]\]", q)
            q = "Tìm phần SAI: " + re.sub(r"\[\[(.+?)\]\]", r"<u>\1</u>", q)
            corr[str(i)] = f"{ans} → {FIX3[ans]}"
        assert len(opts) == 4 and len(set(opts)) == 4, (bt, i, opts)
        assert ans in opts, (bt, i, ans)
        items.append([q, opts, L[opts.index(ans)]])
        if src: notes[str(i)] = src
    return items

NOTES = {"BT1": {}, "BT2": {}, "BT3": {}}
CORR = {"BT3": {}}
ex = [
 {"id": "BT1", "kind": "mcq", "title": "BT 1. Chọn từ theo nghĩa trong câu",
  "instruction": "Bốn phương án cùng từ loại, chỉ khác nghĩa. Đọc cả câu, tìm từ khóa chỉ nghĩa rồi chọn từ hợp nghĩa nhất.",
  "items": mk(B1, "BT1", NOTES["BT1"])},
 {"id": "BT2", "kind": "mcq", "title": "BT 2. Cụm từ cố định và kết hợp từ (collocation)",
  "instruction": "Chọn từ tạo thành cụm cố định đúng: *make / do / take / have / gain / pay + danh từ*, *tính từ / động từ + giới từ*.",
  "items": mk(B2, "BT2", NOTES["BT2"])},
 {"id": "BT3", "kind": "mcq", "title": "BT 3. Từ dễ nhầm (trắc nghiệm và tìm lỗi sai)",
  "instruction": "Câu 1–8: chọn đáp án đúng. Câu 9–15: mỗi câu có **một** phần gạch chân sai; chọn phần sai, lời giải cho biết cách sửa.",
  "items": mk(B3, "BT3", NOTES["BT3"], CORR["BT3"])},
]
d = {"lesson": "NA - Chọn từ, cụm từ cố định và từ dễ nhầm",
     "description": "Dạng câu 9, 22, 25 và 34 đề Nghệ An: chọn từ theo nghĩa, cụm cố định (gain confidence, boost the immune system, keen on…) và cặp từ dễ nhầm",
     "pages": "đề vào 10 các tỉnh 2026–2027, đề tham khảo Nghệ An 2025–2026, sách 16 chuyên đề; một số câu soạn mới",
     "exercises": ex, "notes": [], "item_notes": NOTES, "corrections": CORR, "hint_fix": {}, "alt_ok": {}}
json.dump(d, open("de.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print("ok", [len(e["items"]) for e in ex])
