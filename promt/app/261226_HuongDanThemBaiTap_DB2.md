# Hướng dẫn thêm bài học / bài tập mới cho khóa Destination B2

Khóa: `KH260630_DB2` — http://localhost:3000/courses/KH260630_DB2
Nguồn: tài liệu Google Doc "Lệnh Tạo Bài Tập", sách `E:\eng\db2Book.pdf`, file backup
`E:\eng\backup_2026-12-25T20-25-15-166Z.json`, code `src/pages/LessonPage.tsx` và `src/components/exercises/*`.

## 1. Hiện trạng khóa

- 33 bài, `order` 0 → 32, bài cuối là **Unit 22 Money and shopping** (`BH260912220548`, order 32).
- **Chưa có Review 11 (Units 21 & 22)**. Sách còn: Review 11, Unit 23–28, Review 12–14, Progress Test 2.
- Mỗi bài: document `courses/KH260630_DB2/lessons/{id}` với các con
  - `words` — từ vựng (`english, vietnamese, partsOfSpeech, ipa, difficulty, example, exampleIpa, viexample, sectionId`)
  - `vocabSections` — nhóm từ vựng (`title`, `sortOrder` 0/100/200…), ví dụ "1 Topic vocabulary in contrast", "4 Word patterns", "5 Word formation"
  - `quizSections` — bài tập, trường `type` quyết định dạng bài
- Bài Grammar có `readingContent` (Markdown: lý thuyết tiếng Anh + dịch Việt in nghiêng). Bài Review không có lý thuyết, không có từ vựng.
- ID bài học dạng `BH` + `yyMMddHHmmss`, `accessType`: `free` / `inbox` (VIP).

## 2. Trang sách ↔ trang PDF

Trang PDF = trang sách + 1. Ví dụ Review 11 là trang sách 140–141 = PDF 141–142; Unit 23 bắt đầu trang sách 142 = PDF 143.
Đáp án nằm ở cuối sách: Review 11 và Unit 23 ở trang sách 248 (PDF 249).
Lớp chữ OCR của PDF khá nhiễu, nên chụp ảnh trang để chuyển đổi thay vì copy chữ.

## 3. Quy trình thêm một bài tập

1. Đăng nhập tài khoản teacher/tadmin, mở bài học, kéo xuống khung **"Quản lý trắc nghiệm"**.
2. Chọn thẻ import đúng dạng bài (bảng dưới), bấm **tải file mẫu**.
3. Gửi cho AI: file mẫu + ảnh bài tập trong sách + trang đáp án + prompt tương ứng trong Google Doc.
4. Kiểm tra JSON/CSV AI trả về (đáp án đối chiếu với answer key), rồi upload ở đúng thẻ đó.
5. Từ vựng: import CSV (cột bắt buộc `english, vietnamese`), sau đó bấm **Tự động Anh - Việt / Việt - Anh** để sinh trắc nghiệm và tạo bài sắp xếp câu.

## 4. Dạng bài trong sách → dạng bài trong app

| Đề trong sách | Thẻ import trong app | `type` | File |
|---|---|---|---|
| Choose the correct answer (A/B/C/D) | 1. Đề trắc nghiệm (.CSV) | `imported` | CSV `question,correct,choiceA..D,explanation` |
| Circle the correct word / phrase (từng câu) | Import Inline Choice | `inline_choice` | `mau_inline_choice.json` |
| Circle the correct word (cả đoạn văn) | Import Tense Contrast | `grammar_tense_choice` | `mau_grammar_tense_choice.json` |
| Rewrite correctly / sửa từ in đậm | Import Rewrite | `rewrite_correction` | `mau_rewrite_correction.json` |
| Complete using the correct form of the verb in brackets; tick nếu đúng / sửa nếu sai | Import Verbform | `verb_form_gap_fill` | `mau_verb_form_gap_fill.json` |
| Complete using the words in the box (từng câu) | Import Word Bank | `word_bank_gap_fill` | `mau_word_bank_gap_fill.json` |
| Complete using the words in the box (đoạn văn) | Import Word Bank Đoạn văn | `word_bank_gap_fill` (`isParagraphMode`) | `mau_word_bank_paragraph.json` |
| Match to make sentences | Import Grammar Sentence Matching | `sentence_matching` | `mau_sentence_matching.json` |
| Find the extra word in each line | Import Find the Extra Word | `extra_word_find` | `mau_extra_word_find.json` |
| Write one word in each gap (đoạn văn) | Import One Word Gap Fill | `one_word_gap_fill` | `mau_one_word_gap_fill.json` |
| Complete the second sentence using the word given / Rewrite as one sentence | Import Key Word Transformation | `key_word_transformation` | `mau_key_word_transformation.json` |
| Use the word given in capitals | Import Word Formation | `word_formation_capitals` | `mau_word_formation_capitals.json` |
| Write a phrasal verb to replace the words in italics | Phrasal Verb Transformation | `phrasal_verb_transformation` | `sample_phrasal_verb_transformation.json` |

Tên đề trong app giữ chữ cái và đề gốc, ví dụ `A. Circle the correct word.`; `instruction` là hướng dẫn tiếng Việt.

## 5. Bài kế tiếp: Review 11 (Units 21 & 22) — PDF 141–142

Tạo bài mới: title `Review 11 (Unit 21 & 22)`, order 33, accessType như các Review trước.

| Phần | Đề | Thẻ import | Đáp án (trang sách 248) |
|---|---|---|---|
| A (câu 1–10) | Use the word given in capitals… "Developing Countries" | Word Formation | poverty, wealthy, daily/everyday, luxuries, acceptable, assistance, economists, investment, (in)valuable, reality |
| B (11–18) | Match to make sentences | Grammar Sentence Matching | 11D 12A 13H 14F 15B 16E 17C 18G |
| C (19–27) | Complete the second sentence using the word given | Key Word Transformation | 19 was/got charged for … 27 I borrow some money from |
| D (28–34) | Choose the correct answer (ngữ pháp Unit 21) | Đề trắc nghiệm (.CSV) | 28B 29A 30D 31C 32D 33C 34C |
| E (35–41) | Choose the correct answer (từ vựng Unit 22) | Đề trắc nghiệm (.CSV) | 35B 36A 37C 38A 39D 40B 41C |

## 6. Sau đó: Unit 23 Relative clauses / participles — PDF 143–148

Unit 23 có lý thuyết và 11 phần A–K. Prompt chi tiết cho Antigravity: `DB2_Unit23_Antigravity/PROMPT_Antigravity.md`.

- Lý thuyết (PDF 143–144) → `readingContent` theo định dạng Unit 21.
- A Circle the correct word (12 câu) → Inline Choice
- B Tick nếu đúng / sửa từ in đậm → Verbform (cách Unit 21 phần B đang dùng)
- C Rewrite as one sentence using a relative clause → Key Word Transformation, viết lại cả câu
- D Write one word in each gap → One Word Gap Fill
- E Tick các gap ở D dùng được *that* → trắc nghiệm CSV 2 lựa chọn
- F Choose the correct answer → Đề trắc nghiệm (.CSV)
- G Circle the words in bold which are not necessary (đoạn văn) → Tense Contrast, lựa chọn "(bỏ)"
- H Circle the correct word or phrase (10 câu) → Inline Choice
- I Complete the sentences (bắt đầu bằng từ cho sẵn) → Key Word Transformation
- J Tick / rewrite cả câu → Key Word Transformation (thẻ Rewrite tách đáp án theo dấu phẩy nên không dùng được)
- K Extra word in each line → Find the Extra Word

## 7. Lưu ý về tài liệu Google Doc

- Mục **Tense Contrast** đang chép nhầm `instruction` của Word Formation ("Use the word given in capitals…"), cần sửa.
- Mục **Phrasal Verb Transformation** chưa có prompt.
- Prompt từ vựng lấy nghĩa từ `DestinationB2Otochan.pdf` (`E:\eng`), ví dụ câu từ `db2Book.pdf`.
- Trong repo `promt/app/` mới có 4 file mẫu (inline choice, rewrite, verb form, word bank); các mẫu còn lại tải từ nút "tải file mẫu" của từng thẻ import.
