# Quy ước soạn bài cho khóa Destination B2 (KH260630_DB2)

Tài liệu này dùng chung cho mọi bài còn lại của sách. Mỗi bài soạn vào một thư mục riêng
`E:\eng\srcEng\promt\app\DB2_<Tên>\` (ví dụ `DB2_Unit24`, `DB2_Review12`, `DB2_ProgressTest2`).

## Nguồn

- Sách gốc: `E:\eng\db2Book.pdf`. Trang PDF = trang sách + 1. Lớp chữ OCR nhiễu, **phải chụp ảnh trang để đọc**:
  `python -I -X utf8 -c "import fitz;d=fitz.open('E:/eng/db2Book.pdf');d[P-1].get_pixmap(dpi=150).save('<thư mục nháp>/p<P>.png')"`
  rồi mở ảnh bằng công cụ Read. Cần nhìn rõ hơn thì render dpi 200 và cắt vùng (`clip=fitz.Rect(...)`).
- Đáp án: cuối sách, PDF 249–256 (trang đáp án ghi theo tên bài: "Unit 23", "Review 12"…).
- Sách tiếng Việt `E:\eng\DestinationB2Otochan.pdf` (có lớp chữ đọc được bằng `page.get_text()`): nghĩa tiếng Việt từ vựng và bản dịch lý thuyết.
- Ảnh nháp ghi vào thư mục nháp riêng (không ghi vào repo).

| Bài | PDF sách gốc | Otochan |
|---|---|---|
| Unit 23 Relative clauses / participles (Grammar) | 143–148 | 136–140 |
| Unit 24 Entertainment (Vocabulary) | 149–152 | 141–147 |
| Review 12 (Units 23 & 24) | 153–154 | 147–148 |
| Unit 25 Unreal past, wishes / contrast (Grammar) | 155–160 | 149–153 |
| Unit 26 Fashion and design (Vocabulary) | 161–164 | 154–160 |
| Review 13 (Units 25 & 26) | 165–166 | 160 |
| Unit 27 Inversions / possessives (Grammar) | 167–172 | 161–165 |
| Unit 28 Work and business (Vocabulary) | 173–176 | 166–173 |
| Review 14 (Units 27 & 28) | 177–178 | 173–174 |
| Progress Test 2 (Units 15–28) | 179–182 | — |

## Kết quả cần có trong thư mục bài

1. Các file bài tập, mỗi phần (A, B, C…) của sách là **một file**, tên `<Chữ>_<card>.json` hoặc `<Chữ>_trac_nghiem.csv`.
2. `ly_thuyet.md` — chỉ bài Grammar (Unit 23, 25, 27).
3. `vocab_<n>.csv` — chỉ bài Vocabulary (Unit 24, 26, 28), mỗi nhóm từ một file.
4. `manifest.json`:

```json
{
  "lesson": { "title": "Unit 24 Entertainment", "accessType": "inbox", "description": "Giải trí" },
  "theory": "ly_thuyet.md",
  "vocab": [ { "section": "1 Topic vocabulary in contrast", "file": "vocab_1.csv" } ],
  "exercises": [
    { "letter": "A", "file": "A_trac_nghiem.csv", "card": "imported", "title": "A. Choose the correct answer." },
    { "letter": "B", "file": "B_inline_choice.json", "card": "inline_choice" }
  ],
  "answerKey": { "A": ["C", "A", "B"], "B": ["who", "where"] },
  "notes": ["những chỗ cần người kiểm tra lại, nếu có"]
}
```

- `theory` = null nếu không có; `vocab` = [] nếu không có.
- `exercises` theo đúng thứ tự A, B, C… trong sách. Với CSV phải có `title` (thẻ CSV không đọc title trong file).
- `answerKey`: **chép từ trang đáp án PDF**, độc lập với file bài tập, mỗi câu một phần tử theo thứ tự câu.
  Nhiều đáp án được chấp nhận ghi cách nhau bằng `|` (ví dụ `"daily|everyday"`). Câu đúng sẵn ghi `"✓"`.
  Trắc nghiệm ghi chữ cái `"A"`…`"D"`. Ghép câu ghi chữ cái vế phải. Với câu viết lại, ghi phần đáp án đúng như sách in.

5. Chạy kiểm tra cho tới khi **0 lỗi**: `node E:\eng\srcEng\promt\app\DB2_tool\validate.cjs <thư mục bài>`.
   Cảnh báo "sách cho thêm … mà file chưa chấp nhận" thì thêm biến thể đó vào acceptedAnswers (trừ thẻ chỉ nhận 1 đáp án: Word Formation, Inline Choice — khi đó ghi vào explanation và vào `notes`).

## Chọn thẻ import theo dạng đề

File mẫu của từng thẻ nằm trong `DB2_tool/file_mau/` (lấy thẳng từ code app). Giữ đúng tên trường, kiểu dữ liệu.
Ví dụ thật đã upload và chạy đúng: `promt/app/DB2_Review11/`.

| Đề trong sách | card / `type` | File mẫu |
|---|---|---|
| Choose the correct answer / Circle the correct answer (A–D) | `imported` (CSV) | `mau_trac_nghiem.csv` |
| Circle the correct word/phrase — từng câu | `inline_choice` | `mau_inline_choice.json` |
| Circle the correct word — đoạn văn liền | `grammar_tense_choice` | `mau_grammar_tense_choice.json` |
| Complete using the correct form of the verb/word in brackets; tick nếu đúng / sửa từ in đậm | `verb_form_gap_fill` | `mau_verb_form_gap_fill.json` |
| Complete using the words in the box — từng câu | `word_bank_gap_fill` | `mau_word_bank_gap_fill.json` |
| Complete using the words in the box — đoạn văn | `word_bank_gap_fill` + `isParagraphMode: true` | `mau_word_bank_paragraph.json` |
| Write one word in each gap — đoạn văn | `one_word_gap_fill` | `mau_one_word_gap_fill.json` |
| Write one word in each gap — từng câu rời | `word_bank_gap_fill` với `wordBank: []` | `mau_word_bank_gap_fill.json` |
| Match to make sentences / Match… | `sentence_matching` | `mau_sentence_matching.json` |
| Find the extra word / tick or extra word in each line | `extra_word_find` | `mau_extra_word_find.json` |
| Complete the second sentence using the word given / rewrite / tick-or-rewrite cả câu / begin with the words given | `key_word_transformation` | `mau_key_word_transformation.json` |
| Use the word given in capitals (đoạn văn, từ gốc cuối dòng) | `word_formation_capitals` | `mau_word_formation_capitals.json` |
| Complete the sentences by changing the form of the word in capitals (từng câu) | `verb_form_gap_fill` (bracketPrompt = TỪ GỐC) | `mau_verb_form_gap_fill.json` |
| Write a phrasal verb to replace the words in italics/bold | `phrasal_verb_transformation` | `mau_phrasal_verb_transformation.json` |
| Dạng không có thẻ riêng (tick/cross, true/false…) | `imported` (CSV 2–3 lựa chọn) | `mau_trac_nghiem.csv` |

Không dùng `rewrite_correction`: thẻ đó tách đáp án theo dấu phẩy, câu có dấu phẩy luôn bị chấm sai.

## Quy tắc nội dung

- Chép đề **nguyên văn** từ ảnh sách, đủ số câu, đúng thứ tự. Bỏ câu ví dụ đánh số 0; câu ví dụ đánh số 1 đã in sẵn đáp án thì vẫn đưa vào.
- Đáp án **theo đúng trang đáp án** của sách. Không tự đổi đáp án; thấy sách có vẻ sai thì vẫn theo sách và ghi vào `notes`.
- `title` = chữ cái phần + đề tiếng Anh nguyên văn: `"A. Circle the correct word."`
- `instruction` = hướng dẫn làm bài bằng tiếng Việt, một câu ngắn.
- `explanation` tiếng Việt, cho **mọi câu**, theo mẫu:
  `"Dịch nghĩa: <dịch cả câu hoàn chỉnh>\nGiải thích: <vì sao chọn đáp án, quy tắc ngữ pháp / từ vựng, phân biệt với phương án sai>"`.
  Viết như giáo viên luyện thi Cambridge/IELTS giảng cho học sinh Việt: ngắn, dễ hiểu.
  CSV: phần Giải thích trước, sau đó `\n\nDịch nghĩa: ...` (giống `DB2_Review11/D_choose_correct_answer.csv`).
- id: chữ thường của phần + số câu (`a1`, `b2`…). Word Formation: `gapId` = số thứ tự chỗ trống (số nguyên, dùng làm nhãn hiển thị).
- Câu đúng sẵn (tick): `acceptedAnswers: ["✓", "tick", "correct", <từ/câu gốc>]` và explanation bắt đầu "Câu đúng (✓)."
  extra_word_find: dòng đúng thì không token nào `isExtra: true`, `answer: "✓"`.
- **Dấu phẩy**: các thẻ verb_form, word_bank, key_word tách acceptedAnswers theo dấu phẩy.
  Với key_word_transformation: `answer` giữ dấu phẩy bình thường, còn **mọi phần tử acceptedAnswers phải bỏ dấu phẩy** (app bỏ qua dấu câu khi so). Thẻ verb_form/word_bank: không để đáp án có dấu phẩy.
- key_word_transformation: có từ khóa thì `keyword` IN HOA, `secondSentenceTemplate` có số `______` bằng số từ của đáp án chính; viết lại cả câu thì `keyword: ""`, template `"______"`; câu bắt đầu bằng từ cho sẵn thì template `"<Từ cho sẵn> ______"`.
- CSV trắc nghiệm: cột `question,correct,choiceA,choiceB,choiceC,choiceD,explanation`, mọi ô trong ngoặc kép, UTF-8 **không BOM**.
  `correct` = **nguyên văn** lựa chọn đúng (copy y hệt một ô choice), choice giữ đúng thứ tự A–D của sách, chỗ trống ghi `_________`.
  Câu trong đoạn văn: `question` là câu chứa chỗ trống, có số câu, đủ ngữ cảnh để làm được.
- sentence_matching: `rightItems` giữ chữ cái A, B, C… như sách; vế thừa (nếu sách có) vẫn đưa vào rightItems với `matchId: ""`.
- Bài Review/Progress Test có nhiều phần đánh số câu liên tục (1–50…) thì giữ `number` theo sách.

## Lý thuyết (Unit 23, 25, 27) → `ly_thuyet.md`

Theo đúng phong cách `DB2_tool/file_mau/vi_du_ly_thuyet_unit21.md`: tiêu đề `### **<English>**<br>*(<tiếng Việt>)*`,
mỗi ý: câu tiếng Anh nguyên văn rồi `<br>*(dịch)*`, ví dụ "eg …" in nghiêng kèm dịch, bảng Markdown có dòng dịch in nghiêng bằng `<br>`,
giữ cả các ô "Watch out!". Bản dịch dựa vào sách Otochan.

## Từ vựng (Unit 24, 26, 28) → `vocab_1.csv` … `vocab_5.csv`

Giống Unit 22 trên web: 5 nhóm `1 Topic vocabulary in contrast`, `2 Phrasal verbs`, `3 Phrases and collocations`, `4 Word patterns`, `5 Word formation`.
Lấy **đầy đủ mọi mục** trong các bảng từ vựng của bài (trang đầu của Unit, ví dụ PDF 149 cho Unit 24).

Cột (đúng tên, đúng thứ tự): `english,vietnamese,partsOfSpeech,ipa,difficulty,example,exampleIpa,viexample`
- `english`: đúng như sách (ví dụ `come (a)round`, `take part in sth/doing`, `(un)popular`). Phrases/collocations và word patterns: mỗi cụm một dòng (như Otochan tách).
- `vietnamese`: nghĩa theo sách Otochan (bảng tương ứng). Không có thì tự dịch sát nghĩa.
- `partsOfSpeech`: viết tắt tiếng Anh `n.`, `v.`, `adj.`, `adv.`, `phr v.`, `phr.`, `prep.`…
- `ipa`: phiên âm Anh–Anh dạng `/.../` (như `/ɛkspˈɛnsɪz/` trong Unit 22).
- `difficulty`: CEFR `B1`, `B2`, `C1`, `C2`.
- `example`: câu trong **bài tập của chính Unit đó** (db2Book) có chứa từ (đã điền đáp án hoàn chỉnh). Không có thì để trống.
- `exampleIpa`: IPA của câu example (trống nếu không có example). `viexample`: dịch câu example.
- CSV UTF-8 không BOM, mọi ô trong ngoặc kép.

## Không làm

- Không mở trình duyệt, không upload, không sửa code app, không git commit.
- Không ghi ra ngoài thư mục bài của mình (trừ thư mục nháp).
