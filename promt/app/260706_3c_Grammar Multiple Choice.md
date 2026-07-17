Trong khóa học, bài học, bổ sung thêm  Dạng bài: Grammar Multiple Choice - Tense Contrast

Dạng bài: Circle the correct word or phrase (Grammar Multiple Choice - Tense Contrast)

Mô tả:
Học sinh đọc một đoạn văn hoặc email có nhiều chỗ trống.

Mỗi chỗ trống có 2 lựa chọn động từ/cụm động từ (ví dụ: went / had gone).

Nhiệm vụ:
Chọn đáp án đúng dựa trên:
- ngữ cảnh thời gian
- trình tự sự kiện (sequence of tenses)
- sự khác nhau giữa Past Simple vs Past Perfect

Đặc điểm:
- mỗi gap có đúng 2 options
- có thể có nhiều gaps trong 1 câu/đoạn
- kiểm tra narrative tense logic

2. UI REQUIREMENTS
Layout
hiển thị đoạn văn dạng paragraph/email
mỗi gap inline dạng:
(1) [ went | had gone ]
Interaction
click option để chọn
mỗi gap chỉ chọn 1 option
highlight selected option
UI states
chưa chọn → neutral
selected → blue highlight
correct → green
wrong → red + show correct answer
3. COMPONENT ARCHITECTURE (QUAN TRỌNG)

❌ KHÔNG viết trong LessonPage

THÊM COMPONENT MỚI
/components/exercises/GrammarTenseChoiceExercise.tsx  để hiển thị
/components/exercises/QuizImportGrammarTenseChoiceExercise.tsx để import bài tập dùng thumb /public/app/thum3c_import_Grammar_Multiple_Choice.jpg


4. JSON IMPORT FORMAT (CHUẨN HOÁ)

👉 Thiết kế theo “segment + choiceGroup” để render linh hoạt

{
  "id": "section_c",
  "sectionLabel": "C",
  "type": "grammar_tense_choice",
  "instruction": "Circle the correct word or phrase.",
  "title": "Dear Lisa",
  "paragraphSegments": [
    {
      "type": "text",
      "value": "Dear Lisa, Thanks for your letter. I "
    },
    {
      "type": "choice",
      "choiceGroupId": "c1",
      "options": [
        { "id": "c1_o1", "text": "just left", "isCorrect": false },
        { "id": "c1_o2", "text": "had just left", "isCorrect": true }
      ]
    },
    {
      "type": "text",
      "value": " for school when I saw the postman..."
    },
    {
      "type": "choice",
      "choiceGroupId": "c2",
      "options": [
        { "id": "c2_o1", "text": "gave", "isCorrect": true },
        { "id": "c2_o2", "text": "had given", "isCorrect": false }
      ]
    }
  ]
}