Trong khóa học, bài học, bổ sung thêm  Dạng bài: Write one word in each gap (Cloze test)

Mô tả:
Học sinh đọc một đoạn văn hoàn chỉnh nhưng có nhiều chỗ trống đánh số (1), (2), (3)...

Nhiệm vụ:
Điền đúng MỘT TỪ duy nhất vào mỗi gap để hoàn thành đoạn văn có nghĩa và đúng ngữ pháp.

Đặc điểm:
- Không có word bank
- Mỗi gap chỉ được 1 từ
- Kiểm tra:
  + grammar (tenses, articles, prepositions)
  + collocations
  + linking words
  + pronouns
- Đây là dạng bài đọc hiểu + ngữ pháp nâng cao

Ví dụ:
You've (1) ______ looking at that timetable...

→ answer: been

---

2. UI REQUIREMENTS

## Layout

- Hiển thị title (ví dụ: “Holiday Blues”)
- Hiển thị đoạn văn dạng paragraph
- Mỗi gap hiển thị inline input nhỏ

Ví dụ UI:

You’ve [input] looking at that timetable...

- gap inline giống sách
- số gap có thể hiển thị nhỏ phía trên input

---

## Interaction

- click vào gap → focus input
- nhập 1 từ duy nhất
- auto block space (optional)
- submit để check

---

## UI states

- empty → gray underline
- typing → active blue
- correct → green
- wrong → red + show correct answer

---

3. COMPONENT ARCHITECTURE (QUAN TRỌNG)

KHÔNG viết trong LessonPage

## THÊM COMPONENT MỚI
/components/exercises/OneWordGapFill.tsx để hiển thị
/components/exercises/QuizImportOneWordGapFill.tsx để import bài tập dùng thumb /public/app/ thumi_import_1Word1gap.jpg


4. JSON IMPORT FORMAT
{
  "id": "section_i",
  "sectionLabel": "I",
  "type": "one_word_gap_fill",
  "title": "Holiday Blues",
  "instruction": "Write one word in each gap.",
  "paragraphSegments": [
    { "type": "text", "value": "You've " },
    { "type": "gap", "id": "i1", "answer": "been" },
    { "type": "text", "value": " looking at that timetable for the last ten minutes. " },
    { "type": "gap", "id": "i2", "answer": "not" },
    { "type": "text", "value": " it can't be that confusing!" }
  ]
}