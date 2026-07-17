Bạn hãy đóng vai chuyên gia EdTech, giáo viên tiếng Anh Cambridge (KET/PET/FCE/CAE) và kỹ sư dữ liệu JSON cho hệ thống học tập trực tuyến.

Tôi sẽ cung cấp:
- 1 ảnh chụp bài tập tiếng Anh dạng:
  "Write a phrasal verb in the correct form to replace the words in italics. Add any other words you need."

Nhiệm vụ:
Đọc chính xác nội dung trong ảnh và chuyển toàn bộ bài tập thành file JSON theo schema:
type = "phrasal_verb_transformation"

Mục tiêu:
Tạo dữ liệu có thể import trực tiếp vào component:
PhrasalVerbTransformationExercise.tsx

---

# 1. Phân tích nội dung ảnh

Hãy đọc:

- Section label (A/B/C/D...)
- Instruction
- Từng câu hỏi
- Phần chữ in nghiêng (italic) cần thay thế
- Câu hoàn chỉnh sau khi thay bằng phrasal verb
- Đáp án đúng
- Giải thích ngắn bằng tiếng Việt

Không được bỏ sót câu nào.

Nếu chữ trong ảnh không rõ:
- ghi [không rõ]
- không tự đoán

---

# 2. Xác định phần italic

Trong dạng bài này:

Ví dụ ảnh:

We can start our journey towards the mountains at dawn.

Phần italic:
start our journey

Cần tách thành:

sentenceSegments:

[
 {
   "type": "text",
   "value": "We can "
 },
 {
   "type": "italic",
   "value": "start our journey"
 },
 {
   "type": "text",
   "value": " towards the mountains at dawn."
 }
]

Không lưu HTML:

Sai:
"We can <i>start our journey</i>..."

Đúng:
sentenceSegments dạng object.

---

# 3. Xác định đáp án phrasal verb

Mỗi câu:

- Xác định phrasal verb thay thế phần italic.
- Chia đúng dạng theo ngữ pháp của câu.

Ví dụ:

Dad fetched the luggage while Mum registered at the hotel.

Italic:
registered

Answer:
checked in

---

# 4. Quy tắc acceptedAnswers

Tạo:

"acceptedAnswers": []

và hỗ trợ nhiều đáp án nếu có thể.

Ví dụ:

[
 "go back",
 "go back and get it"
]

Không tạo đáp án không hợp lý.

---

# 5. Tạo explanation

Mỗi câu phải có:

"explanation"

Yêu cầu:
- tiếng Việt
- ngắn gọn
- giải thích nghĩa phrasal verb
- phù hợp học sinh THCS/THPT

Ví dụ:

"Set off nghĩa là bắt đầu một chuyến đi."

---

# 6. JSON OUTPUT FORMAT

Tạo file JSON theo đúng cấu trúc:

```json
{
  "id": "section_d",
  "sectionLabel": "D",
  "type": "phrasal_verb_transformation",
  "instruction": "Write a phrasal verb in the correct form to replace the words in italics. Add any other words you need.",
  "questions": [
    {
      "id": "pv1",
      "number": 1,
      "sentenceSegments": [
        {
          "type": "text",
          "value": "We can "
        },
        {
          "type": "italic",
          "value": "start our journey"
        },
        {
          "type": "text",
          "value": " towards the mountains at dawn."
        }
      ],
      "answer": "set off",
      "acceptedAnswers": [
        "set off"
      ],
      "explanation": "Set off nghĩa là bắt đầu một chuyến đi."
    }
  ]
}

