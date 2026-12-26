# Soạn bài tập Unit 23 (Destination B2) bằng Antigravity

## Cách dùng

1. Mở Antigravity, chọn **Open Folder** và mở đúng thư mục này: `E:\eng\srcEng\promt\app\DB2_Unit23_Antigravity`.
   Agent của Antigravity sẽ tự đọc được ảnh trang sách (`anh_sach/`) và file mẫu (`file_mau/`).
2. Dán **Prompt chung** ở dưới vào khung chat của Agent, rồi dán lần lượt **từng prompt phần** (A, B, C…).
   Có thể dán nhiều phần một lần, nhưng làm từng phần thì dễ soát lỗi hơn.
3. Agent ghi kết quả vào thư mục `ket_qua/`, đúng tên file ghi trong từng phần.
4. Xong thì báo lại cho Claude. Claude sẽ kiểm tra file bằng logic của các thẻ import, so với đáp án sách,
   rồi upload lên bài Unit 23 và làm thử như với Review 11.

Thư mục:

| Thư mục / file | Nội dung |
|---|---|
| `anh_sach/trang_pdf_143.png`, `144` | Lý thuyết Unit 23 (trang sách 142–143) |
| `anh_sach/trang_pdf_145.png` … `148` | Bài tập A–K (trang sách 144–147) |
| `anh_sach/dap_an_trang_pdf_249.png`, `250` | Đáp án (trang sách 248–249) |
| `file_mau/` | File mẫu tải từ các thẻ import của app, và lý thuyết Unit 21 làm mẫu |

---

## Prompt chung (dán đầu tiên)

```
Bạn là giáo viên tiếng Anh, đang soạn bài tập cho khóa "Destination B2 Grammar & Vocabulary (Hướng dẫn học và giải chi tiết)"
trên web tienganhhieuhoc.com. Bài lần này: Unit 23 Relative clauses / participles.

Tài liệu trong workspace:
- anh_sach/trang_pdf_143.png, trang_pdf_144.png: phần lý thuyết.
- anh_sach/trang_pdf_145.png đến trang_pdf_148.png: bài tập A đến K.
- anh_sach/dap_an_trang_pdf_249.png, dap_an_trang_pdf_250.png: đáp án (mục "Unit 23").
- file_mau/: file mẫu đúng định dạng import của app.

Quy tắc chung cho mọi file:
1. Chép đề NGUYÊN VĂN từ ảnh sách (giữ dấu nháy, chữ in nghiêng thì viết bình thường). Không tự thêm hay bớt câu.
2. Đáp án phải đúng theo trang đáp án trong sách. Nếu sách cho nhiều đáp án (dấu / hoặc ngoặc), đưa hết vào acceptedAnswers.
3. Giữ đúng cấu trúc JSON của file mẫu tương ứng: cùng tên trường, cùng kiểu dữ liệu. File JSON phải hợp lệ (không comment, không dấu phẩy thừa).
4. "title" = chữ cái phần + đề tiếng Anh nguyên văn, ví dụ "A. Circle the correct word."
   "instruction" = hướng dẫn làm bài bằng tiếng Việt, một câu ngắn.
5. "explanation" viết bằng tiếng Việt theo mẫu:
   "Dịch nghĩa: <dịch cả câu sang tiếng Việt>\nGiải thích: <lý do chọn đáp án, nêu quy tắc ngữ pháp về mệnh đề quan hệ / phân từ>"
   Ngắn gọn, 1–3 câu cho phần Giải thích. Với câu đúng sẵn (tick), ghi rõ "Câu đúng (✓)." rồi giải thích vì sao đúng.
6. id đặt theo chữ cái phần + số câu: a1, a2…; b1, b2…
7. Chỉ ghi file vào thư mục ket_qua/, không sửa file khác. Ghi UTF-8.

Đọc kỹ các file mẫu trước khi làm. Trả lời "Đã sẵn sàng" và chờ tôi gửi từng phần.
```

---

## Lý thuyết → `ket_qua/ly_thuyet_unit23.md`

```
Đọc anh_sach/trang_pdf_143.png và trang_pdf_144.png (phần lý thuyết Unit 23 Grammar).
Viết lại toàn bộ lý thuyết dạng Markdown, đúng phong cách file_mau/vi_du_ly_thuyet_unit21.md:
- Tiêu đề mục: ### **<tiêu đề tiếng Anh>**<br>*(<dịch tiếng Việt>)*
- Mỗi gạch đầu dòng: câu tiếng Anh nguyên văn, sau đó <br>*(dịch tiếng Việt)*; ví dụ "eg ..." in nghiêng kèm dịch.
- Bảng (nếu có) viết bằng bảng Markdown, mỗi ô có dòng tiếng Việt in nghiêng bên dưới bằng <br>.
- Không bỏ sót mục nào, kể cả phần "Watch out!" / lưu ý.
Ghi ra ket_qua/ly_thuyet_unit23.md.
```

Dán vào app ở khung **Reading / Bài đọc → Chỉnh sửa** của bài Unit 23 (không phải thẻ import).

---

## Phần A → `ket_qua/A_inline_choice.json` (thẻ **Import Inline Choice**)

```
Phần A "Circle the correct word." (trang_pdf_145.png, 12 câu).
Làm theo đúng cấu trúc file_mau/mau_inline_choice.json:
mỗi câu là một question gồm "segments": đoạn text, rồi một "choice" với 2 option (hai từ cách nhau bởi dấu /), rồi đoạn text còn lại.
Đánh dấu isCorrect theo đáp án sách: 1 who, 2 where, 3 which, 4 why, 5 where, 6 whose, 7 which, 8 whom, 9 when, 10 whose, 11 which, 12 which.
title: "A. Circle the correct word."
Ghi ra ket_qua/A_inline_choice.json.
```

## Phần B → `ket_qua/B_verb_form_gap_fill.json` (thẻ **Import Verbform**)

```
Phần B "If a word in bold is correct, put a tick (✓). If it is incorrect, rewrite it correctly." (trang_pdf_145.png, 12 câu).
Làm theo file_mau/mau_verb_form_gap_fill.json:
- beforeGap = phần câu trước từ in đậm, afterGap = phần sau từ in đậm (giữ khoảng trắng ở mép), bracketPrompt = từ in đậm.
- Câu sai: acceptedAnswers = [từ đúng].
- Câu đúng: acceptedAnswers = ["✓", "tick", "correct", <chính từ in đậm>].
Đáp án sách: 1 when, 2 which, 3 ✓, 4 whose, 5 why, 6 which, 7 who, 8 ✓, 9 whom, 10 when, 11 who, 12 which.
title: "B. If a word in bold is correct, put a tick (✓). If it is incorrect, rewrite it correctly."
Ghi ra ket_qua/B_verb_form_gap_fill.json.
```

## Phần C → `ket_qua/C_key_word_transformation.json` (thẻ **Import Key Word Transformation**)

```
Phần C "Rewrite as one sentence using a relative clause." (trang_pdf_145.png và 146, câu 1–10; câu 1 là ví dụ đã có đáp án, vẫn đưa vào).
Làm theo file_mau/mau_key_word_transformation.json, nhưng vì phải viết lại CẢ câu:
- firstSentence = hai câu gốc, keyword = "" (chuỗi rỗng), secondSentenceTemplate = "______".
- answer = cả câu đáp án theo sách (có dấu phẩy bình thường).
- acceptedAnswers = cùng câu đó nhưng BỎ HẾT DẤU PHẨY (app tách đáp án theo dấu phẩy), thêm biến thể hợp lý nếu có (which/that…), cũng không có dấu phẩy.
Câu 1: "My friend, Simon, who has just released a CD, plays the guitar." Câu 2–10 lấy ở trang đáp án (Unit 23 mục C).
title: "C. Rewrite as one sentence using a relative clause."
instruction: "Nối hai câu thành một câu có mệnh đề quan hệ, viết lại cả câu."
Ghi ra ket_qua/C_key_word_transformation.json.
```

## Phần D → `ket_qua/D_one_word_gap_fill.json` (thẻ **Import One Word Gap Fill**)

```
Phần D "Write one word in each gap. Do not write that and do not leave any gaps blank." — đoạn văn "Find me a show that works" (trang_pdf_146.png, 12 chỗ trống).
Làm theo file_mau/mau_one_word_gap_fill.json: paragraphSegments xen kẽ "text" và "gap", text giữ số (1), (2)… trước chỗ trống như mẫu.
Mở đầu đoạn text đầu tiên bằng tiêu đề và tác giả: "Find me a show that works\nby our TV reviewer, Jeremy Platt\n".
Đáp án sách: 1 why, 2 which, 3 who, 4 which, 5 which, 6 whose, 7 whom, 8 who, 9 when, 10 who, 11 who, 12 which.
Không đưa "that" vào acceptedAnswers (đề cấm dùng that).
title: "D. Write one word in each gap. Do not write that and do not leave any gaps blank."
Ghi ra ket_qua/D_one_word_gap_fill.json.
```

## Phần E → `ket_qua/E_trac_nghiem.csv` (thẻ **1. Đề trắc nghiệm (.CSV)**)

```
Phần E "Tick (✓) the gaps in Exercise D which could be completed using that. Put a cross (✗) where that could not be used." (trang_pdf_146.png).
Làm thành 12 câu trắc nghiệm 2 lựa chọn, theo cấu trúc file_mau/mau_trac_nghiem.csv (cột question,correct,choiceA,choiceB,choiceC,choiceD,explanation; mọi ô để trong dấu ngoặc kép).
- question: "Gap (n): <trích nguyên mệnh đề chứa chỗ trống trong đoạn D, thay chỗ trống bằng _________>. Có thể điền 'that' vào chỗ trống không?"
- choiceA = "✓ Dùng được that", choiceB = "✗ Không dùng được that", choiceC và choiceD để trống "".
- correct = nguyên văn lựa chọn đúng (copy y hệt choiceA hoặc choiceB).
Đáp án sách: 1 ✓, 2 ✓, 3 ✓, 4 ✓, 5 ✓, 6 ✗, 7 ✗, 8 ✓, 9 ✓, 10 ✓, 11 ✗, 12 ✓.
explanation: nêu từ đúng ở D, vì sao that thay được (mệnh đề xác định) hoặc không thay được (sau giới từ, whose, mệnh đề không xác định…), kèm "Dịch nghĩa:".
Ghi ra ket_qua/E_trac_nghiem.csv (UTF-8, không BOM).
```

Sau khi upload, đổi tên đề thành `E. Tick the gaps in Exercise D which could be completed using that.` (thẻ CSV luôn đặt tên "Trắc nghiệm từ File CSV").

## Phần F → `ket_qua/F_trac_nghiem.csv` (thẻ **1. Đề trắc nghiệm (.CSV)**)

```
Phần F "Choose the correct answer." (trang_pdf_147.png, 8 câu hội thoại).
Theo file_mau/mau_trac_nghiem.csv. question = cả hai lượt thoại nguyên văn, chỗ trống ghi _________.
choiceA..choiceD theo đúng thứ tự A B C D trong sách; correct = nguyên văn lựa chọn đúng (copy y hệt từ cột choice).
Đáp án sách: 1 D, 2 D, 3 C, 4 A, 5 B, 6 A, 7 B, 8 D.
explanation có "Giải thích:" và "Dịch nghĩa:".
Ghi ra ket_qua/F_trac_nghiem.csv (UTF-8, không BOM).
```

Sau khi upload, đổi tên đề thành `F. Choose the correct answer.`

## Phần G → `ket_qua/G_grammar_tense_choice.json` (thẻ **Import Tense Contrast**)

```
Phần G "Circle the words in bold which are not necessary." (trang_pdf_147.png, đoạn văn có 13 từ in đậm).
Làm theo file_mau/mau_grammar_tense_choice.json: paragraphSegments xen kẽ "text" và "choice".
Mỗi từ in đậm là một choice có 2 option:
- option 1: chính từ in đậm (ví dụ "that");
- option 2: "(bỏ)" — nghĩa là từ này không cần thiết.
Từ KHÔNG cần thiết theo sách: (4) that, (6) which, (8) which, (9) that, (11) that, (12) which → option "(bỏ)" là isCorrect true.
Các từ còn lại (1)(2)(3)(5)(7)(10)(13) là cần thiết → option chính từ đó là isCorrect true.
Text giữ số (1), (2)… trước mỗi choice. Mỗi option có explanation tiếng Việt (vì sao bỏ được: đại từ quan hệ làm tân ngữ trong mệnh đề xác định; vì sao không bỏ được: làm chủ ngữ, sau giới từ, whose, mệnh đề không xác định…).
title: "G. Circle the words in bold which are not necessary."
instruction: "Chọn (bỏ) nếu từ in đậm không cần thiết, giữ nguyên từ nếu bắt buộc phải có."
Ghi ra ket_qua/G_grammar_tense_choice.json.
```

## Phần H → `ket_qua/H_inline_choice.json` (thẻ **Import Inline Choice**)

```
Phần H "Circle the correct word or phrase." (trang_pdf_147.png, 10 câu về phân từ).
Theo file_mau/mau_inline_choice.json, như phần A.
Đáp án sách: 1 meeting, 2 passing, 3 finished, 4 Looking, 5 having done, 6 Hearing, 7 Having lost, 8 Being, 9 Having missed, 10 making.
title: "H. Circle the correct word or phrase."
Ghi ra ket_qua/H_inline_choice.json.
```

## Phần I → `ket_qua/I_key_word_transformation.json` (thẻ **Import Key Word Transformation**)

```
Phần I "Complete the sentences so that the meaning remains the same." (trang_pdf_148.png, 8 câu, câu viết lại bắt đầu bằng từ cho sẵn: Waiting, Trying, Seeing…).
Theo file_mau/mau_key_word_transformation.json:
- firstSentence = câu gốc, keyword = "" , secondSentenceTemplate = "<từ bắt đầu> ______" (ví dụ "Waiting ______").
- answer = phần còn lại của câu theo đáp án sách (có dấu phẩy bình thường).
- acceptedAnswers = answer BỎ HẾT DẤU PHẨY, cộng biến thể nếu sách để trong ngoặc, ví dụ câu 4 "(that) he was going..." → có và không có "that". Cũng bỏ dấu phẩy.
Đáp án sách (mục I, trang 250): 1 for the bus, I suddenly remembered where I'd left my keys. 2 to run in the rain, I slipped. 3 Tim cry, I felt quite sorry for him. 4 (that) he was going to fail the exam, John was depressed. 5 quite tall, I'm quite good at basketball. 6 knowing any Japanese, Georgia used a phrase book when she was there. 7 a lot of money, Ed can afford three holidays abroad every year. 8 (that) she was lost, Maria began to worry.
title: "I. Complete the sentences so that the meaning remains the same."
instruction: "Viết tiếp câu bắt đầu bằng từ cho sẵn sao cho nghĩa không đổi."
Ghi ra ket_qua/I_key_word_transformation.json.
```

## Phần J → `ket_qua/J_key_word_transformation.json` (thẻ **Import Key Word Transformation**)

```
Phần J "Tick (✓) the correct sentences. If a sentence is incorrect, rewrite it correctly." (trang_pdf_148.png, 6 câu).
Theo file_mau/mau_key_word_transformation.json, viết lại cả câu:
- firstSentence = câu gốc, keyword = "", secondSentenceTemplate = "______".
- Câu sai: answer = câu đúng theo sách; acceptedAnswers = câu đó BỎ HẾT DẤU PHẨY.
- Câu đúng: answer = "✓"; acceptedAnswers = ["✓", "tick", "correct", <chính câu gốc bỏ dấu phẩy>].
Đáp án sách: 1 Looking through the window, I saw a plane passing overhead. 2 ✓ 3 Having examined me, the doctor gave me a prescription. 4 Turning on the television, I heard the newsreader say there had been an explosion. 5 ✓ 6 ✓
explanation: nêu lỗi "dangling participle" (chủ ngữ của mệnh đề phân từ phải trùng chủ ngữ câu chính).
title: "J. Tick (✓) the correct sentences. If a sentence is incorrect, rewrite it correctly."
instruction: "Gõ ✓ nếu câu đúng, nếu sai thì viết lại cả câu cho đúng."
Ghi ra ket_qua/J_key_word_transformation.json.
```

## Phần K → `ket_qua/K_extra_word_find.json` (thẻ **Import Find the Extra Word**)

```
Phần K "If a line is correct, put a tick (✓) next to the number. If there is an extra word in a line, write it next to the number." (trang_pdf_148.png, 10 dòng).
Theo file_mau/mau_extra_word_find.json: mỗi dòng sách là một question, "tokens" tách từng từ (dấu câu dính theo từ, ví dụ "you,"), giữ đúng thứ tự.
- Dòng có từ thừa: token đó có "isExtra": true, các token khác "isExtra": false; answer = từ thừa.
- Dòng đúng: không token nào isExtra true; answer = "✓"; explanation bắt đầu bằng "Dòng này đúng ngữ pháp, không có từ thừa."
Đáp án sách: 1 who, 2 ✓, 3 been, 4 it, 5 her, 6 ✓, 7 not, 8 which, 9 ✓, 10 he.
title: "K. If a line is correct, put a tick (✓) next to the number. If there is an extra word in a line, write it next to the number."
instruction: "Bấm vào từ thừa trong mỗi dòng; dòng nào đúng thì không chọn từ nào."
Ghi ra ket_qua/K_extra_word_find.json.
```

---

## Ghi chú cho người upload

- Bài Unit 23 chưa có trên web: tạo bài mới tên `Unit 23 Relative clauses / participles`, quyền Inbox, rồi mới upload.
- Thứ tự upload nên theo A → K để danh sách bài tập trên trang đúng thứ tự.
- Không dùng thẻ **Import Rewrite** cho câu viết lại có dấu phẩy: thẻ đó tách đáp án theo dấu phẩy nên câu đúng sẽ bị chấm sai. Vì vậy C, I, J dùng thẻ Key Word Transformation.
- Thẻ Key Word Transformation bỏ qua dấu câu khi chấm, nên học viên gõ có hay không có dấu phẩy đều được chấm đúng.
