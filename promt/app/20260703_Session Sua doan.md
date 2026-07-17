Thêm cho tôi dạng session cho bài tập mới, không được nhồi thêm quá nhiều logic trực tiếp vào LessonPage mà hãy refactor theo hướng tạo component riêng cho từng dạng bài tập mới.

Hiện tôi muốn thêm 2 dạng bài tập tiếng Anh mới giống ảnh sách bài tập:

1. rewrite_correction
2. verb_form_gap_fill

Mục tiêu:
- Có thể import câu hỏi bằng file JSON.
- LessonPage chỉ đóng vai trò load dữ liệu và gọi component renderer.
- Logic render, nhập đáp án, check đáp án, hiển thị đáp án đúng, explanation phải nằm trong component riêng.
- Hỗ trợ teacher import JSON vào lesson giống các quiz section hiện có.

Dạng bài: Rewrite correctly. Change the words or phrases in bold.

Mô tả:
Học sinh nhìn một câu tiếng Anh có phần sai được in đậm. Nhiệm vụ là viết lại cả câu cho đúng.

Ví dụ trong sách:

My dad is often getting up late on Saturday mornings.

Trong đó phần in đậm là:
is often getting up

Học sinh phải viết:
My dad often gets up late on Saturday mornings.

Yêu cầu UI:
- Hiển thị section label, ví dụ: B
- Hiển thị instruction: Rewrite correctly. Change the words or phrases in bold.
- Mỗi câu có:
  - số thứ tự
  - câu gốc
  - phần cần sửa được in đậm
  - input hoặc textarea một dòng để học sinh viết lại câu đúng
- Sau khi học sinh submit:
  - nếu đúng: input viền xanh
  - nếu sai: input viền đỏ
  - hiển thị đáp án đúng
  - hiển thị explanation nếu có

Yêu cầu logic:
- Mỗi câu tính 1 điểm.
- So sánh đáp án học sinh với acceptedAnswers.
- Không phân biệt hoa/thường.
- Bỏ khoảng trắng thừa.
- Có thể bỏ qua dấu chấm cuối câu.
- Một câu có thể có nhiều acceptedAnswers vì có thể viết dạng đầy đủ hoặc viết tắt.

Dạng bài: Complete using the correct form of the verb in brackets.

Mô tả:
Học sinh nhìn câu có một chỗ trống và cụm gợi ý trong ngoặc. Nhiệm vụ là nhập dạng đúng của động từ/cụm động từ.

Ví dụ:

It’s the first time __________ (I / ever / eat) octopus!

Học sinh nhập:
I’ve ever eaten

hoặc:
I have ever eaten

Yêu cầu UI:
- Hiển thị section label, ví dụ: C
- Hiển thị instruction: Complete using the correct form of the verb in brackets.
- Mỗi câu có:
  - số thứ tự
  - phần trước chỗ trống
  - input inline
  - bracketPrompt trong ngoặc
  - phần sau chỗ trống
- Ví dụ hiển thị:
  It’s the first time [input] (I / ever / eat) octopus!
- Sau khi submit:
  - đúng: input viền xanh
  - sai: input viền đỏ
  - hiển thị đáp án đúng
  - hiển thị explanation nếu có

Yêu cầu logic:
- Mỗi câu có 1 gap chính.
- Mỗi câu tính 1 điểm.
- So sánh với acceptedAnswers.
- Không phân biệt hoa/thường.
- Bỏ khoảng trắng thừa.
- Cho phép nhiều acceptedAnswers.