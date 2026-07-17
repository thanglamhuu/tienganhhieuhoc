Trong khóa học, bài học, bổ sung thêm  Dạng bài: 
1. Dạng bài: One Word Gap Fill - Phrases and Collocations

Mô tả:
Học sinh được cho một danh sách câu tiếng Anh có các chỗ trống.
Mỗi câu có một gap cần điền đúng MỘT từ duy nhất.

Nhiệm vụ:
Điền từ còn thiếu để hoàn thành cụm từ/collocation đúng trong tiếng Anh.

Ví dụ:If you buy your plane ticket ______ advance, it’s often cheaper.
Answer: in
Complete phrase: in advance

Đặc điểm:
- Mỗi câu chỉ có một đáp án đúng.
  + giới từ (in, on, at, by...)
  + particle trong phrasal expression
  + từ trong fixed collocation
- Không có word bank.
- Học sinh phải dựa vào cụm từ cố định và ngữ cảnh.

2. UI REQUIREMENTS
Layout

Mỗi câu hiển thị:

1. The speed ______ in towns is 50 km/h and you shouldn't go faster than that.

Gap là input inline.

Interaction

Học sinh: nhập đúng 1 từ không nhập nhiều từ
UI State
Empty: gray underline
Typing: blue border

Correct: green
Wrong: red + show answer
3. COMPONENT ARCHITECTURE

Không thêm logic vào: LessonPage.tsx

Tạo component riêng:
src/components/exercises/OneWordCollocationGapFill.tsx
src/components/exercises/QuizImportOneWordCollocation.tsx

5. JSON IMPORT FORMAT

Schema:

{
  "id": "section_e",
  "sectionLabel": "E",
  "type": "one_word_collocation_gap_fill",
  "instruction": "Write one word in each gap.",
  "title": "Phrases and collocations",

  "questions": [
    {
      "id": "e1",
      "number": 1,

      "segments": [
        {
          "type": "text",
          "value": "The speed "
        },
        {
          "type": "gap",
          "gapId": "e1_g1",
          "answer": "limit"
        },
        {
          "type": "text",
          "value": " in towns is 50 km/h and you shouldn't go faster than that."
        }
      ],

      "acceptedAnswers": [
        "limit"
      ],

      "explanation": "Speed limit là cụm từ cố định nghĩa là giới hạn tốc độ."
    }
  ]
}