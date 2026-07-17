Bạn hãy đóng vai chuyên gia EdTech + biên soạn giáo trình tiếng Anh + xử lý dữ liệu JSON cho bài tập tương tác.

Tôi sẽ cung cấp:
1. Một file mẫu tên `mau_inline_choice.json`
2. Một ảnh chụp bài tập tiếng Anh dạng “Circle the correct word or phrase.”

Nhiệm vụ của bạn:

Hãy đọc kỹ file mẫu `mau_inline_choice.json` để hiểu chính xác cấu trúc JSON cần tạo. Sau đó đọc nội dung trong ảnh bài tập và chuyển toàn bộ bài tập trong ảnh thành một file JSON mới có cấu trúc giống file mẫu.

Yêu cầu bắt buộc:

## 1. Giữ đúng cấu trúc file mẫu

File JSON đầu ra phải giữ cùng kiểu cấu trúc với file mẫu, gồm các trường chính như:

- `title`
- `type`
- `instruction`
- `questions`
- `id`
- `segments`
- `type: "text"`
- `type: "choice"`
- `choiceGroupId`
- `options`
- `id`
- `text`
- `isCorrect`
- `explanation`

Không được tự ý đổi tên field nếu file mẫu không đổi.

## 2. Dạng bài cần xử lý

Dạng bài là:

“Circle the correct word or phrase.”

Mỗi câu tiếng Anh có một hoặc nhiều nhóm lựa chọn nằm inline trong câu.

Ví dụ:

Elizabeth usually goes / is usually going to bed at around eleven o’clock.

Câu này cần được tách thành:

- text segment: “Elizabeth ”
- choice segment:
  - usually goes
  - is usually going
- text segment: “ to bed at around eleven o’clock.”

## 3. Xử lý câu có nhiều nhóm lựa chọn

Không được giả định mỗi câu chỉ có 1 nhóm lựa chọn.

Nếu một câu có nhiều cặp lựa chọn, phải tạo nhiều `choiceGroupId` riêng.

Ví dụ:

I don’t go / I’m not going out much during the week but I always try / I’m always trying to go out somewhere on Saturday night.

Câu này có 2 nhóm lựa chọn:

Nhóm 1:
- I don’t go
- I’m not going

Nhóm 2:
- I always try
- I’m always trying

JSON phải tách thành 2 choice segments độc lập:

- `q8_g1`
- `q8_g2`

Không được gộp cả câu thành một lựa chọn duy nhất.

## 4. Quy tắc đặt ID

Đặt ID thống nhất như sau:

- Question ID: `q1`, `q2`, `q3`, ...
- Choice group ID: `q1_g1`, `q1_g2`, ...
- Option ID: `q1_g1_o1`, `q1_g1_o2`, ...

Ví dụ:

```json
{
  "id": "q8_g2_o1",
  "text": "I always try",
  "isCorrect": true
}
5. Xác định đáp án đúng

Bạn cần tự xác định đáp án đúng dựa trên ngữ pháp/ngữ cảnh của câu.

Trường đúng phải có:

"isCorrect": true

Trường sai phải có:

"isCorrect": false

Với dạng bài về Present Simple và Present Continuous, cần chú ý:

Present Simple dùng cho thói quen, sự thật, lịch trình cố định, trạng thái chung.
Present Continuous dùng cho hành động đang xảy ra lúc nói, tình huống tạm thời, sự thay đổi đang diễn ra, hoặc hành động gây khó chịu với “always”.
6. Viết explanation

Mỗi câu hỏi cần có trường explanation bằng tiếng Việt.

Explanation phải:

ngắn gọn
dễ hiểu cho học sinh cấp 2/cấp 3
giải thích tại sao chọn đáp án đúng
không viết quá dài
bám sát ngữ pháp/ngữ cảnh của câu

Ví dụ:

"explanation": "usually + hiện tại đơn dùng để nói về thói quen lặp đi lặp lại."

Nếu câu có nhiều nhóm lựa chọn, explanation cần giải thích đủ các lựa chọn trong câu đó.

7. Giữ nguyên nội dung tiếng Anh

Khi chuyển từ ảnh sang JSON:

Giữ nguyên câu tiếng Anh trong ảnh.
Giữ đúng dấu câu.
Giữ đúng dấu nháy, dấu phẩy, dấu chấm.
Giữ đúng cụm từ lựa chọn.
Không tự ý thêm câu mới.
Không bỏ sót câu nào.
Nếu chữ nào không đọc rõ, ghi chú lại trước khi tạo JSON.
8. Output cần tạo

Hãy tạo một file .json hoàn chỉnh để tôi tải xuống.

Tên file gợi ý:

inline_choice_exercise.json

Ngoài file tải xuống, hãy trả lời ngắn gọn:

Đã tạo xong file JSON
Tổng số câu hỏi
Tổng số choice groups
Nhắc nếu có câu nào không đọc rõ
9. Kiểm tra trước khi xuất file

Trước khi tạo file, hãy tự kiểm tra:

JSON có hợp lệ không?
Có thiếu dấu phẩy không?
Có thiếu dấu ngoặc không?
Mỗi choice group có đúng ít nhất 2 options không?
Mỗi choice group có đúng 1 đáp án isCorrect: true không?
Câu có nhiều lựa chọn đã được tách thành nhiều choice groups chưa?
Có giữ đúng cấu trúc giống file mẫu không?

Sau khi kiểm tra xong, hãy tạo file JSON hoàn chỉnh để tải xuống.