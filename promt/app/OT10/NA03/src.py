"""NA03 – Điền từ vào thông báo, quảng cáo (dạng câu 18–20 đề tham khảo Nghệ An 2025–2026, câu 33–35 đề Nghệ An 2026–2027).
Mỗi bài tập là MỘT văn bản ngắn có 3 chỗ trống. Chạy: python -X utf8 src.py  → de.json + gemini/BTn_gemini.json"""
import json, os

Q = "Chọn đáp án đúng cho chỗ trống ({})"
# (tiêu đề, loại văn bản, passage (dòng cách nhau bằng \n), [(phương án, đáp án)], nguồn, [(hint, explain, vi)])
B = []

B.append(("Cuộc thi nói tiếng Anh", "thông báo",
"""ENGLISH SPEAKING COMPETITION
Are you good at English? (1) ___ don't you join our school's annual English Speaking Contest? The competition is open to all 9th graders. Each contestant will give a three-minute talk (2) ___ a topic related to the environment. The winner will receive a valuable prize and a (3) ___ of achievement. Register by October 15th!""",
[(["Why", "Where", "What", "When"], "A"), (["in", "at", "about", "to"], "C"), (["ticket", "card", "paper", "certificate"], "D")],
"📌 Đề vào 10 Nghệ An 2026–2027, câu 33–35 (giữ nguyên).",
[("Câu hỏi \"___ don't you + V?\" ở đây là lời rủ rê, gợi ý; tìm từ để hỏi đi với cấu trúc này.",
  "Why don't you + V? = Sao bạn không…? – dùng để gợi ý, rủ rê. Where/What/When don't you join…? hỏi nơi chốn, sự vật, thời gian, không hợp với lời mời tham gia cuộc thi.",
  "Bạn có giỏi tiếng Anh không? Sao bạn không tham gia Cuộc thi Nói tiếng Anh thường niên của trường chúng tôi?"),
 ("Cụm \"give a talk ___ a topic\": bài nói về một chủ đề dùng giới từ chỉ nội dung.",
  "give a talk about / on a topic = trình bày về một chủ đề; trong bốn phương án chỉ có about chỉ nội dung. in, at, to không đi với talk để nói về chủ đề.",
  "Mỗi thí sinh sẽ trình bày một bài nói dài ba phút về một chủ đề liên quan đến môi trường."),
 ("Collocation \"a ___ of achievement\": thứ người thắng cuộc được trao để ghi nhận thành tích.",
  "a certificate of achievement = giấy chứng nhận thành tích. ticket (vé), card (thẻ), paper (giấy) không kết hợp với of achievement.",
  "Người chiến thắng sẽ nhận được một phần thưởng giá trị và giấy chứng nhận thành tích. Hãy đăng kí trước ngày 15 tháng 10!")]))

B.append(("Ngày hội thể thao", "thông báo",
"""ANNUAL SCHOOL SPORTS DAY ANNOUNCEMENT
All students (1) ___ by the school to participate in the Sports Day event scheduled for June 15. Each class should prepare a cheerleading routine. Each routine must not be longer than 3 minutes. Each class will (2) ___ two representatives for the relay race. (3) ___ you have any questions, please contact your sports teacher.""",
[(["are expected", "have expected", "expected", "expect"], "A"), (["select", "motivate", "attend", "participate"], "A"), (["Ought", "Should", "Would", "Could"], "B")],
"📌 Đề tham khảo vào 10 Nghệ An 2025–2026, câu 18–20.",
[("Sau chỗ trống có \"by the school\": học sinh là người chịu tác động, nên cần cấu trúc bị động be + V3.",
  "Chủ ngữ All students nhận hành động (được nhà trường mong đợi), có by the school → bị động hiện tại are expected. have expected, expected, expect đều là chủ động, lại không có tân ngữ.",
  "Tất cả học sinh được nhà trường mong đợi tham gia Ngày hội Thể thao diễn ra vào ngày 15 tháng 6."),
 ("Mỗi lớp cần làm gì với \"two representatives\" (hai người đại diện) cho cuộc chạy tiếp sức?",
  "select two representatives = chọn ra hai đại diện. motivate (thúc đẩy) sai nghĩa; attend (tham dự) và participate (cần in) không nhận tân ngữ chỉ người như thế.",
  "Mỗi lớp sẽ chọn hai đại diện cho cuộc thi chạy tiếp sức."),
 ("Câu điều kiện loại 1 đảo ngữ: bỏ If, đưa trợ động từ lên đầu, động từ chính giữ nguyên mẫu.",
  "Should you have any questions = If you have any questions (đảo ngữ điều kiện loại 1). Ought phải có to; Would và Could không dùng để đảo ngữ thay If.",
  "Nếu các em có bất kì câu hỏi nào, hãy liên hệ với giáo viên thể dục.")]))

B.append(("Tuần lễ trường xanh", "hướng dẫn",
"""GREEN SCHOOL WEEK
To help protect the environment, all students (1) ___ to join Green School Week. Please follow these instructions:
• Sign up for the activity (2) ___ the school website before Friday.
• Remember to (3) ___ a clear goal for your group before you start.
• Bring a reusable water bottle instead of buying plastic ones.
• Try to cut down on plastic waste by reusing bags and boxes.""",
[(["invite", "are invited", "have invited", "are inviting"], "B"), (["above", "to", "on", "by"], "C"), (["take", "send", "set", "do"], "C")],
"📌 Phỏng theo đề vào 10 Hà Nội 2026–2027, câu 17–20 (giữ chỗ trống 17, 18; chỗ trống (1) soạn thêm).",
[("Học sinh là người nhận lời mời của nhà trường, phía sau chỉ còn \"to join\": cần dạng bị động.",
  "Học sinh được mời tham gia → bị động are invited (to do sth). invite, have invited, are inviting là chủ động, đòi hỏi phải có tân ngữ chỉ người được mời.",
  "Để góp phần bảo vệ môi trường, tất cả học sinh được mời tham gia Tuần lễ Trường Xanh."),
 ("Đăng kí qua một trang web: giới từ đứng trước website.",
  "Dùng on với trang web, mạng: on the website, on the Internet. above (bên trên), to (hướng tới), by (bằng/bởi) không đi với website trong nghĩa này.",
  "Đăng kí tham gia hoạt động trên trang web của trường trước thứ Sáu."),
 ("Collocation với \"a goal\": động từ nghĩa là đặt ra mục tiêu.",
  "set a goal = đặt ra mục tiêu. take, send, do không kết hợp với goal.",
  "Nhớ đặt ra một mục tiêu rõ ràng cho nhóm trước khi bắt đầu.")]))

B.append(("Hội sách 2026", "quảng cáo",
"""BOOK FAIR 2026
Welcome to the International Book Fair 2026. This is the biggest (1) ___ event of the year for book lovers. Hundreds of famous publishers offer a wide variety (2) ___ books, from literature to science, with discounts of up to 50%. You will also have the chance to meet your favourite authors. The event (3) ___ at the city exhibition centre from June 25th to June 30th. We hope to see you there!""",
[(["sporting", "cultural", "musical", "historic"], "B"), (["at", "on", "for", "of"], "D"), (["will hold", "holds", "will be held", "has held"], "C")],
"📌 Phỏng theo đề vào 10 Quảng Ninh 2026–2027, câu 31–33 (rút gọn; chỗ trống (3) đổi thành bị động).",
[("Hội sách là sự kiện thuộc lĩnh vực nào: thể thao, văn hoá, âm nhạc hay lịch sử?",
  "Hội sách là sự kiện văn hoá → cultural event. sporting (thể thao), musical (âm nhạc), historic (mang tính lịch sử) không hợp với hội sách cho người yêu sách.",
  "Đây là sự kiện văn hoá lớn nhất trong năm dành cho những người yêu sách."),
 ("Cụm cố định \"a wide variety ___ + danh từ số nhiều\" = nhiều loại.",
  "a (wide) variety of + N số nhiều = nhiều loại… at, on, for không đi với variety.",
  "Hàng trăm nhà xuất bản nổi tiếng giới thiệu nhiều loại sách, từ văn học đến khoa học, với mức giảm giá lên tới 50%."),
 ("Sự kiện không tự tổ chức: chủ ngữ \"The event\" chịu tác động, cần bị động ở tương lai.",
  "The event được tổ chức → bị động tương lai will be held. will hold, holds, has held là chủ động, nghĩa là sự kiện tự tổ chức cái gì đó, sai nghĩa và thiếu tân ngữ.",
  "Sự kiện sẽ được tổ chức tại trung tâm triển lãm thành phố từ ngày 25 đến ngày 30 tháng 6. Mong được gặp bạn ở đó!")]))

B.append(("Vì sao chọn chúng tôi?", "quảng cáo",
"""WHY TRAVEL WITH US?
There are many good reasons to choose Asia Top Travel.
• Various kinds (1) ___ tours with the support of devoted and passionate experts.
• Professional, reliable staff who respond promptly and (2) ___ in touch with you during the whole tour.
• A flexible, individualized service that meets your (3) ___.
• Competitive prices.
Call us today and plan your next unforgettable holiday!""",
[(["at", "for", "of", "to"], "C"), (["bring", "keep", "lack", "lose"], "B"), (["requirements", "requiring", "require", "required"], "A")],
"📌 Đề vào 10 Bắc Ninh 2026–2027, câu 29–31.",
[("Cụm \"kinds ___ + danh từ\" chỉ các loại của cái gì.",
  "kinds of + N = các loại… at, for, to không đi với kinds theo nghĩa này.",
  "Nhiều loại tour du lịch với sự hỗ trợ của các chuyên gia tận tâm và nhiệt huyết."),
 ("Cụm \"___ in touch with sb\" mang nghĩa tích cực: duy trì liên lạc suốt chuyến đi.",
  "keep in touch with sb = giữ liên lạc với ai. lose touch là mất liên lạc (trái nghĩa, lại không dùng in); bring và lack không tạo cụm với in touch.",
  "Đội ngũ nhân viên chuyên nghiệp, đáng tin cậy, phản hồi nhanh chóng và giữ liên lạc với bạn trong suốt chuyến đi."),
 ("Sau tính từ sở hữu \"your\" cần một danh từ; \"meet one's ___\" = đáp ứng nhu cầu.",
  "Sau your cần danh từ → requirements (yêu cầu); meet sb's requirements = đáp ứng yêu cầu của ai. requiring, require, required là động từ / phân từ.",
  "Dịch vụ linh hoạt, theo từng cá nhân, đáp ứng các yêu cầu của bạn.")]))

B.append(("Chương trình tiếng Anh cho thiếu niên xanh", "thông báo",
"""ENGLISH PROGRAM FOR GREEN TEENS
The English Program for Green Teens is designed for secondary school students who want to improve their English while learning about environmental protection. The program (1) ___ place every Saturday morning at the City Youth Center, including speaking, reading and project-based activities. Students are encouraged to join the program to become confident and effective English (2) ___. All activities are carefully planned to ensure that learning is both effective and (3) ___.""",
[(["took", "has taken", "is taking", "takes"], "D"), (["users", "use", "useful", "usefully"], "A"), (["embarrassing", "engaging", "bustling", "damaging"], "B")],
"📌 Đề vào 10 Hải Phòng 2026–2027, câu 22–24 (rút gọn một câu; đảo thứ tự phương án câu 23, 24).",
[("\"every Saturday morning\" là lịch cố định lặp lại; \"___ place\" là cụm diễn ra.",
  "take place = diễn ra; lịch lặp lại hằng tuần (every Saturday) → hiện tại đơn takes. took (quá khứ), has taken (hiện tại hoàn thành), is taking (đang diễn ra lúc nói) không hợp với lịch cố định.",
  "Chương trình diễn ra vào mỗi sáng thứ Bảy tại Trung tâm Thanh thiếu niên Thành phố, gồm các hoạt động nói, đọc và học theo dự án."),
 ("Sau tính từ \"confident and effective English\" cần danh từ chỉ người, số nhiều vì chủ ngữ là Students.",
  "become + (adj) + N: Students → English users (người sử dụng tiếng Anh) số nhiều. use là động từ / danh từ chỉ việc, useful là tính từ, usefully là trạng từ.",
  "Học sinh được khuyến khích tham gia chương trình để trở thành người sử dụng tiếng Anh tự tin và hiệu quả."),
 ("Cần một tính từ tích cực đi với \"effective\" để mô tả việc học.",
  "engaging = lôi cuốn, hấp dẫn, đi cùng effective là hợp nghĩa. embarrassing (gây xấu hổ), damaging (gây hại) mang nghĩa tiêu cực; bustling (nhộn nhịp) dùng cho nơi chốn.",
  "Mọi hoạt động đều được lên kế hoạch kĩ lưỡng để bảo đảm việc học vừa hiệu quả vừa lôi cuốn.")]))

B.append(("Khoá học kĩ năng số", "thông báo",
"""DIGITAL SKILLS COURSE
A short Digital Skills Course will be held at the Youth Center from August 10th to 15th, 2026.
• The course aims to help participants use modern technology more (1) ___ in daily life.
• Trainers will support them in choosing suitable activities and setting (2) ___ learning goals.
• In addition, they will learn how to apply new knowledge to practical tasks.
For more information, please (3) ___ us at: digitalskills@center.org.""",
[(["confidently", "confidence", "confide", "confident"], "A"), (["theirs", "their", "them", "they"], "B"), (["come", "provide", "contact", "bring"], "C")],
"📌 Đề vào 10 Hưng Yên 2026–2027, câu 35–37 (đổi tiêu đề cho khớp nội dung).",
[("Chỗ trống bổ nghĩa cho động từ \"use\" (sau \"more\"), nên cần trạng từ.",
  "use technology more confidently: trạng từ bổ nghĩa cho động từ use. confidence là danh từ, confide là động từ, confident là tính từ.",
  "Khoá học nhằm giúp học viên sử dụng công nghệ hiện đại tự tin hơn trong đời sống hằng ngày."),
 ("Trước cụm danh từ \"learning goals\" cần tính từ sở hữu.",
  "Trước danh từ dùng tính từ sở hữu their (mục tiêu học tập của họ). theirs là đại từ sở hữu, đứng một mình; them là tân ngữ; they là chủ ngữ.",
  "Các huấn luyện viên sẽ hỗ trợ học viên chọn những hoạt động phù hợp và đặt ra mục tiêu học tập của mình."),
 ("Sau đó là địa chỉ email: động từ nghĩa là liên lạc với ai.",
  "contact sb = liên hệ với ai (không cần giới từ). come phải có to; provide (cung cấp) và bring (mang) sai nghĩa.",
  "Để biết thêm thông tin, vui lòng liên hệ với chúng tôi qua địa chỉ: digitalskills@center.org.")]))

B.append(("Khám phá thành phố", "quảng cáo",
"""CITY SIGHTSEEING ADVENTURE
Looking for an exciting way to spend your weekend? Join our City Sightseeing Adventure for teenagers! We will visit famous historical (1) ___, enjoy street food and take photos at the museum. This trip is ideal for students (2) ___ want to experience the fast-paced urban lifestyle. The journey begins at 7.30 a.m. this Sunday at the main square. Note that there are not (3) ___ tickets remaining. Grab yours now!""",
[(["landmarks", "suburbs", "mountains", "villages"], "A"), (["which", "who", "whom", "where"], "B"), (["much", "each", "little", "many"], "D")],
"📌 Phỏng theo đề vào 10 Ninh Bình 2026–2027, câu 13–16 (giữ 3 chỗ trống 13, 14, 16).",
[("Chuyến tham quan trong thành phố: chọn danh từ chỉ những công trình nổi tiếng.",
  "historical landmarks = các công trình, địa danh lịch sử nổi bật trong thành phố. suburbs (ngoại ô), mountains (núi), villages (làng) không hợp với chuyến tham quan thành phố.",
  "Chúng ta sẽ tham quan các địa danh lịch sử nổi tiếng, thưởng thức đồ ăn đường phố và chụp ảnh ở bảo tàng."),
 ("Danh từ đứng trước là người (students) và sau chỗ trống thiếu chủ ngữ của \"want\".",
  "Đại từ quan hệ thay cho người, làm chủ ngữ → who. which dùng cho vật; whom làm tân ngữ; where chỉ nơi chốn.",
  "Chuyến đi này rất lí tưởng cho những học sinh muốn trải nghiệm nhịp sống đô thị sôi động."),
 ("\"tickets\" là danh từ đếm được số nhiều, trong câu phủ định.",
  "not many + N đếm được số nhiều = không còn nhiều vé. much, little đi với danh từ không đếm được; each đi với danh từ số ít.",
  "Lưu ý là không còn nhiều vé. Hãy nhanh tay lấy vé ngay!")]))

B.append(("Câu lạc bộ giao tiếp tiếng Anh", "tờ rơi",
"""ENGLISH CONVERSATION CLUB
(1) ___ not come and practise speaking English with us?
Day: the first Wednesday of each month
Time: 1.30 p.m. – 3 p.m.
Venue: the Old Library on Muller Road
This is a free group for people (2) ___ do not speak English as their first language and want to improve their communication skills. Please (3) ___ us via bristol@learningcity.com.""",
[(["What", "How", "Why", "When"], "C"), (["whom", "whose", "which", "who"], "D"), (["pursue", "contact", "purchase", "accomplish"], "B")],
"📌 Phỏng theo đề vào 10 Gia Lai 2026–2027, câu 9–12 (chỗ trống (1) soạn thêm theo mẫu Nghệ An; bỏ chỗ trống liên từ).",
[("\"___ not + V nguyên mẫu?\" là cách rủ rê, gợi ý rất thường gặp trên tờ rơi.",
  "Why not + V? = Sao không…? (gợi ý, rủ rê). What, How, When không đi với not + V để tạo lời mời.",
  "Sao bạn không đến và luyện nói tiếng Anh cùng chúng tôi?"),
 ("Danh từ trước chỗ trống là \"people\", sau chỗ trống là động từ \"do not speak\" (thiếu chủ ngữ).",
  "who thay cho người và làm chủ ngữ của do not speak. whom làm tân ngữ; whose cần danh từ theo sau; which dùng cho vật.",
  "Đây là nhóm miễn phí dành cho những người không nói tiếng Anh như tiếng mẹ đẻ và muốn cải thiện kĩ năng giao tiếp."),
 ("Sau chỗ trống là \"us via\" + email: động từ nghĩa là liên lạc.",
  "contact sb via email = liên hệ với ai qua email. pursue (theo đuổi), purchase (mua), accomplish (hoàn thành) sai nghĩa.",
  "Vui lòng liên hệ với chúng tôi qua bristol@learningcity.com.")]))

B.append(("Ngày tình nguyện dọn vệ sinh", "quảng cáo",
"""VOLUNTEER CLEAN-UP DAY
Clean neighbourhood streets – Fresh air – Good people
• Gloves and bags (1) ___ – just come with a positive attitude!
• Take part (2) ___ our clean-up event and do something meaningful.
• Collect rubbish and help improve our neighbourhood's appearance together.
• It's a great way to strengthen neighbourhood bonds, learn teamwork and care for (3) ___.""",
[(["will provide", "will be provided", "provide", "are providing"], "B"), (["of", "on", "in", "to"], "C"), (["naturally", "natural", "unnatural", "nature"], "D")],
"📌 Phỏng theo đề vào 10 Khánh Hòa 2026–2027, câu 20–23 (chỗ trống (1) đổi thành bị động; bỏ chỗ trống mạo từ).",
[("Găng tay và túi không tự làm gì được; người tổ chức chuẩn bị chúng, nên chủ ngữ chịu tác động.",
  "Gloves and bags được cung cấp → bị động tương lai will be provided. will provide, provide, are providing là chủ động, thiếu tân ngữ và sai nghĩa (găng tay tự cung cấp).",
  "Găng tay và túi sẽ được phát sẵn – bạn chỉ cần mang theo một thái độ tích cực!"),
 ("Cụm cố định \"take part ___ sth\" = tham gia.",
  "take part in sth = tham gia vào cái gì. of, on, to không đi với take part.",
  "Hãy tham gia sự kiện dọn vệ sinh của chúng tôi và làm một việc ý nghĩa."),
 ("Sau giới từ \"for\" cần danh từ (care for + N).",
  "care for nature = chăm sóc, bảo vệ thiên nhiên; sau giới từ for cần danh từ nature. naturally là trạng từ; natural, unnatural là tính từ.",
  "Đây là cách tuyệt vời để gắn kết tình làng xóm, học cách làm việc nhóm và chăm sóc thiên nhiên.")]))

B.append(("Giảm rác thải nhựa ở trường", "thông báo",
"""REDUCING PLASTIC WASTE AT SCHOOL
Join us in a school project to keep our place clean. Let's (1) ___ our school better together!
Program highlights:
• Learn why plastic is bad for the environment.
• Bring your own water bottles, paper bags and lunch boxes.
• Collect plastic products and (2) ___ them to the recycling bin.
Details:
• Participants: Students who want to do (3) ___ activities for nature.
• Registration: Sign up by September 5. For more information, visit the school office.""",
[(["make", "do", "play", "get"], "A"), (["taking", "takes", "take", "to take"], "C"), (["use", "useful", "usefully", "usefulness"], "B")],
"📌 Phỏng theo đề vào 10 Cần Thơ 2026–2027, câu 18–22 (giữ 3 chỗ trống 18, 20, 21; đảo thứ tự phương án câu 20).",
[("Cấu trúc \"___ + sth + tính từ\" = khiến cái gì trở nên thế nào.",
  "make sth + adj = làm cho cái gì trở nên…: make our school better. do, play không có cấu trúc này; get sth better không tự nhiên.",
  "Hãy cùng nhau làm cho ngôi trường của chúng ta tốt đẹp hơn!"),
 ("\"and\" nối hai mệnh lệnh song song: động từ sau \"and\" có cùng dạng với \"Collect\".",
  "Collect … and take them …: hai động từ mệnh lệnh nối bằng and đều ở dạng nguyên mẫu không to. taking, takes, to take phá vỡ cấu trúc song song.",
  "Thu gom các sản phẩm nhựa và mang chúng đến thùng tái chế."),
 ("Trước danh từ \"activities\" cần một tính từ.",
  "useful activities = những hoạt động có ích; tính từ đứng trước danh từ. use là động từ / danh từ, usefully là trạng từ, usefulness là danh từ.",
  "Người tham gia: học sinh muốn làm những hoạt động có ích cho thiên nhiên.")]))

B.append(("Nội quy thư viện", "nội quy",
"""SCHOOL LIBRARY RULES
The library is open from 7 a.m. to 5 p.m., Monday to Friday. Students (1) ___ to show their student cards when they borrow books. Each student can borrow up to three books for two weeks. Please keep (2) ___ in the reading room and switch your phone to silent mode. Food and drinks are not allowed. (3) ___ you need help finding a book, please ask the librarian at the front desk.""",
[(["require", "are required", "have required", "requiring"], "B"), (["quietly", "quietness", "quiet", "quieten"], "C"), (["Unless", "Would", "Had", "Should"], "D")],
"📌 Soạn mới theo dạng câu 18–20 đề tham khảo Nghệ An 2025–2026.",
[("Học sinh là người phải tuân theo quy định do thư viện đặt ra, sau chỗ trống là \"to show\": cần bị động.",
  "be required to do sth = bị yêu cầu / bắt buộc phải làm gì → Students are required to show… require, have required là chủ động (cần tân ngữ), requiring thiếu trợ động từ.",
  "Học sinh phải xuất trình thẻ học sinh khi mượn sách."),
 ("\"keep\" ở đây là động từ nối, theo sau là tính từ (giữ trạng thái).",
  "keep + adj: keep quiet = giữ trật tự. quietly là trạng từ, quietness là danh từ, quieten là động từ.",
  "Vui lòng giữ trật tự trong phòng đọc và chuyển điện thoại sang chế độ im lặng."),
 ("Đây là đảo ngữ câu điều kiện loại 1, động từ \"need\" giữ nguyên mẫu sau chủ ngữ.",
  "Should you need help = If you need help. Unless (trừ khi) làm câu vô lí; Had dùng cho đảo ngữ loại 3 (Had + S + V3); Would không dùng để đảo ngữ thay If.",
  "Nếu bạn cần giúp tìm sách, hãy hỏi thủ thư ở quầy lễ tân.")]))

ex, notes, os_ = [], {}, os.makedirs("gemini", exist_ok=True)
for n, (title, kind, P, items, src, gm) in enumerate(B, 1):
    bid = f"BT{n}"
    for opts, a in items:
        assert len(set(opts)) == 4, opts
    words = len(P.replace("___", "").split())
    assert 45 <= words <= 95, (bid, words)
    ex.append({"id": bid, "kind": "mcq", "title": f"BT {n}. {title} ({kind})",
               "instruction": "Đọc văn bản rồi chọn đáp án đúng (A, B, C hoặc D) cho mỗi chỗ trống.",
               "passage": P.strip().replace("\n", "\n\n"),
               "items": [[Q.format(i), opts, a] for i, (opts, a) in enumerate(items, 1)]})
    notes[bid] = {"1": src}
    json.dump([{"n": i, "answer": items[i - 1][1], "check": "", "hint": h, "explain": e, "vi": v}
               for i, (h, e, v) in enumerate(gm, 1)],
              open(f"gemini/{bid}_gemini.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)

notes["BT2"]["2"] = "⚠️ Đề gốc có phương án *appoint*; *appoint two representatives* cũng chấp nhận được nên đổi thành *attend* để chỉ còn một đáp án."

d = {"lesson": "NA - Điền từ vào thông báo, quảng cáo",
     "description": "12 văn bản ngắn (thông báo, quảng cáo, tờ rơi, nội quy), mỗi văn bản 3 chỗ trống – dạng câu 18–20 đề Nghệ An",
     "pages": "đề Nghệ An 2025–2026, 2026–2027; đề các tỉnh 2026–2027; soạn mới",
     "exercises": ex,
     "notes": ["Văn bản lấy từ đề thật (Nghệ An, Hà Nội, Quảng Ninh, Bắc Ninh, Hải Phòng, Hưng Yên, Ninh Bình, Gia Lai, Khánh Hòa, Cần Thơ) hoặc soạn mới; bài phỏng theo có ghi rõ chỗ thay đổi."],
     "item_notes": notes, "hint_fix": {}, "alt_ok": {}}
json.dump(d, open("de.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(len(ex), sum(len(e["items"]) for e in ex))
