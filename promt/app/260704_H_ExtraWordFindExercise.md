Trong khóa học, bài học, bổ sung thêm  Dạng bài: Find the extra word in each line

Mô tả:
Học sinh đọc từng câu/đoạn văn có chứa 1 từ thừa (extra word) trong mỗi dòng.

Nhiệm vụ:
- Tìm ra từ không cần thiết trong câu
- Chỉ chọn 1 từ sai trong mỗi dòng

Đặc điểm:
- Mỗi dòng có đúng 1 đáp án
- Từ sai có thể là:
  + trạng từ thừa (also, ever...)
  + trợ động từ sai
  + cấu trúc ngữ pháp dư
- Kiểm tra kỹ năng grammar + reading accuracy

Ví dụ:
I’ve been to travelling round Europe all summer.
→ extra word: to

---

# 2. UI REQUIREMENTS

## Layout

- Hiển thị title passage (ví dụ: “International friends”)
- Hiển thị danh sách câu theo từng dòng (1–10)
- Mỗi dòng có:
  - số thứ tự
  - đoạn text đầy đủ
  - học sinh click vào 1 từ trong dòng để chọn “extra word”

## Interaction

- click vào word → highlight chọn
- click lại → bỏ chọn
- mỗi dòng chỉ chọn 1 word
- submit để check

## UI states

- chưa chọn: normal
- selected: highlight vàng/xanh
- correct: green
- wrong: red + show correct word

---

# 3. COMPONENT ARCHITECTURE (KHÔNG VIẾT TRONG LESSONPAGE)

Tách component riêng:
/components/exercises/ExtraWordFindExercise.tsx để hiển thị
/components/exercises/importers/ExtraWordFindImporter.tsx để import bài tập dùng thumb /public/app/thumh_import_session_WordFindeExtra.jpg

#4. KHÔNG viết logic trong LessonPage
JSON IMPORT FORMAT
Thiết kế chuẩn token-based (QUAN TRỌNG)
{
  "id": "section_h",
  "sectionLabel": "H",
  "type": "extra_word_find",
  "instruction": "Find the extra word in each line.",
  "title": "International friends",
  "questions": [
    {
      "id": "h1",
      "number": 1,
      "tokens": [
        { "id": "h1_t1", "text": "I've" },
        { "id": "h1_t2", "text": "been" },
        { "id": "h1_t3", "text": "to", "isExtra": true },
        { "id": "h1_t4", "text": "travelling" },
        { "id": "h1_t5", "text": "round" },
        { "id": "h1_t6", "text": "Europe" },
        { "id": "h1_t7", "text": "all" },
        { "id": "h1_t8", "text": "summer." }
      ],
      "answer": "to"
    }
  ]
}