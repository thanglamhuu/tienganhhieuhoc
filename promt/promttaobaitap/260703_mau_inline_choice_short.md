
```text
Bạn hãy đọc file mẫu `mau_inline_choice.json` để hiểu cấu trúc JSON. Sau đó đọc ảnh bài tập tiếng Anh dạng “Circle the correct word or phrase” và tạo file JSON mới theo đúng cấu trúc file mẫu.

Yêu cầu:
- Giữ nguyên cấu trúc field của file mẫu.
- Mỗi câu là một object trong `questions`.
- Dùng `segments` để tách câu thành các đoạn `text` và `choice`.
- Mỗi cặp lựa chọn như “usually goes / is usually going” phải là một `choice` segment.
- Một câu có thể có nhiều nhóm lựa chọn. Ví dụ câu có 2 cặp lựa chọn thì phải tạo `q8_g1`, `q8_g2`, không được gộp lại.
- Đặt ID theo dạng: `q1`, `q1_g1`, `q1_g1_o1`.
- Tự xác định đáp án đúng và đánh dấu `isCorrect: true`.
- Mỗi choice group chỉ có 1 đáp án đúng.
- Viết `explanation` bằng tiếng Việt, ngắn gọn, dễ hiểu.
- Giữ nguyên nội dung tiếng Anh, dấu câu và thứ tự câu trong ảnh.
- Kiểm tra JSON hợp lệ rồi tạo file `.json` để tôi tải xuống.

Tên file đầu ra: `inline_choice_exercise.json`.