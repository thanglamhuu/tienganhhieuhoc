Trong khóa học, bài học, bổ sung thêm  Dạng bài: Dạng bài: Key word transformation (Complete each second sentence using the word given)

Mô tả:
Học sinh được cho:
- 1 câu gốc (first sentence)
- 1 câu thứ hai bị thiếu (second sentence)
- 1 “keyword” bắt buộc phải dùng

Nhiệm vụ:
Viết lại câu thứ hai sao cho:
- giữ nguyên nghĩa với câu thứ nhất
- phải sử dụng keyword đã cho
- câu trả lời nằm trong giới hạn 2–5 từ

Đặc điểm:
- Kiểm tra ngữ pháp nâng cao + paraphrasing
- Keyword KHÔNG được thay đổi
- Học sinh phải biến đổi cấu trúc câu

Ví dụ:
What’s the price of the tickets? → HOW
→ How much do the tickets cost?

---

# 2. UI REQUIREMENTS

## Layout

Mỗi câu gồm 3 phần:

1. First sentence (câu gốc)
2. Keyword (in đậm / highlight)
3. Second sentence (gap input)

---

## Ví dụ UI:

What’s the price of the tickets, Jimmy?

HOW

How ______ ______ ______ ______ ______ , Jimmy?

→ input box (1–5 words)

---

## Interaction

- học sinh nhập từ 2–5 words
- keyword hiển thị cố định (không được sửa)
- submit để check

---

## UI states

- empty → neutral
- typing → active
- correct → green
- wrong → red + show correct answer

---

# 3. COMPONENT ARCHITECTURE (QUAN TRỌNG)

KHÔNG viết logic trong LessonPage

## THÊM COMPONENT MỚI


/components/exercises/KeyWordTransformation.tsx
/components/exercises/QuizImportKeyWordTransformation.tsx

4. JSON IMPORT FORMAT
{
  "id": "section_j",
  "sectionLabel": "J",
  "type": "key_word_transformation",
  "instruction": "Viết lại câu thứ hai mà giữ nguyên nghĩa với câu đầu bằng keyword đã cho, câu trả lời nằm trong giới hạn 2–5 từ",
  "questions": [
    {
      "id": "j1",
      "number": 1,
      "firstSentence": "What’s the price of the tickets, Jimmy?",
      "keyword": "HOW",
      "secondSentenceTemplate": "How ______ ______ ______ ______ ______ , Jimmy?",
      "answer": "How much do the tickets cost"
    },
    {
      "id": "j2",
      "number": 2,
      "firstSentence": "Are these your trainers?",
      "keyword": "TO",
      "secondSentenceTemplate": "Do ______ ______ ______ you?",
      "answer": "Do these belong to you"
    }
  ]
}