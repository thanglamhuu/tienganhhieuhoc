Trong khóa học, bài học, bổ sung thêm  Dạng bài: Word Formation (Use the word in capitals)

Mô tả:
Học sinh được cho một đoạn văn có nhiều chỗ trống (1), (2), (3)...

Ở cuối mỗi dòng có một từ viết IN HOA (base word).

Nhiệm vụ:
Biến đổi từ gốc (base word) thành dạng đúng (noun / verb / adjective / adverb)
để điền vào chỗ trống sao cho phù hợp ngữ pháp và ngữ cảnh.

Đặc điểm:
- Không có word bank trong câu
- Mỗi gap có 1 đáp án duy nhất
- Kiểm tra:
  + word family
  + prefix/suffix
  + grammar context
  + collocation

2. UI REQUIREMENTS
Layout
Hiển thị đoạn văn dạng từng dòng
Mỗi dòng có:
sentence với gap (1), (2), ...
base word IN CAPS ở cuối dòng (TOUR, ARRANGE...)
Ví dụ UI
It’s not always easy being a (1) [input] TOUR
You spend half your time making (2) [input] ARRANGE
Interaction
input inline cho mỗi gap
base word hiển thị bên phải (badge CAPS)
submit để check
UI states
empty → neutral
typing → active
correct → green
wrong → red + show correct answer
3. COMPONENT ARCHITECTURE (QUAN TRỌNG)

❌ KHÔNG viết logic trong LessonPage

THÊM COMPONENT MỚI
/components/exercises/WordFormationCapitalsExercise.tsx
/components/exercises/WordFormationImporter.tsx để import bài tập dùng thumb /public/app/thum2d_import_1Cau1Word1gap.jpg
4. JSON IMPORT FORMAT (CHUẨN HOÁ EDTECH)
{
  "id": "section_h",
  "sectionLabel": "H",
  "type": "word_formation_capitals",
  "instruction": "Use the word given in capitals to form a word that fits the gap.",
  "title": "Word Formation",
  "questions": [
    {
      "id": "h1",
      "number": 1,
      "textBeforeGap": "It’s not always easy being a",
      "textAfterGap": ". You spend half your time making",
      "textAfterGap2": ".",
      "gaps": [
        {
          "gapId": "h1_g1",
          "answer": "tourist",
          "baseWord": "TOUR"
        },
        {
          "gapId": "h1_g2",
          "answer": "arrangements",
          "baseWord": "ARRANGE"
        }
      ]
    }
  ]
}