Tạo  một component tính năng "Sắp xếp lại câu" (tên component ScrambledSentences)
Yêu cầu chi tiết như sau:
1. Kiến trúc Component & State:

- Nhận vào một prop `question` có cấu trúc dữ liệu dạng:
  {
    id: string;
    correctSentence: string; // Ví dụ: "I do the laundry."
    vietnameseMeaning: string; // Ví dụ: "Tớ giặt đồ."
  }
- Component cần có các state: 
  + `shuffledWords`: Mảng các từ đã bị xáo trộn (không được trùng với thứ tự đúng ban đầu), các từ được loại bỏ các dấu câu như ", . ? !"glm, tham khảo thuật toán Fisher-Yates Shuffle đẻ trộn.
  + `selectedWords`: Mảng các từ mà người dùng đã chọn để xếp thành câu.
  + `isCorrect`: Kiểu boolean | null (null: chưa check, true: đúng, false: sai).
  + `showHint`: boolean để ẩn/hiển thị gợi ý.

2. Trải nghiệm người dùng (UX) và Tương tác:
- Giao diện gồm 3 khu vực chính:
  a. Khu vực Đề bài: Hiển thị câu nghĩa tiếng Việt (vi) phóng to.
  b. Khu vực Kết quả : Một hàng chứa các ô trống. Khi người dùng click vào một từ ở khu vực xáo trộn, từ đó sẽ bay lên đây. Người dùng có thể click vào từ ở khu vực này để "hủy chọn" (từ đó sẽ bay ngược về khu vực xáo trộn).
  c. Khu vực Từ xáo trộn (Word Pool): Hiển thị các từ dưới dạng các "nút" (badges) để người dùng click. Từ nào đã chọn rồi thì đổi trạng thái sang disabled (hoặc mờ đi) ở khu vực này.
  d. có nút bỏ qua

3. Logic kiểm tra:khi người dùng đã xếp đủ số lượng từ
  + Nếu ĐÚNG: Hiện hiệu ứng border màu xanh lá (emerald-500), hiện text "Chính xác!" và nút "Tiếp tục".
  + Nếu SAI: Hiện hiệu ứng lắc nhẹ (animation shake) hoặc border màu đỏ (red-500), kèm nút "Thử lại" (Reset) để xếp lại từ đầu.
- Xử lý chuẩn hóa chuỗi khi so sánh: Bỏ qua dấu câu ở cuối câu (như dấu chấm, dấu hỏi) và không phân biệt chữ hoa chữ thường khi so sánh mảng kết quả với `correctSentence`.

4. Styling (Tailwind CSS):
- Giao diện hiện đại, bo góc mềm mại (`rounded-xl` hoặc `rounded-2xl`), shadow nhẹ.
- Đảm bảo hiển thị tốt trên cả Mobile (các từ tự động xuống hàng - flex-wrap).
Animation: dùng Framer Motion, để tạo hiệu ứng mượt mà khi các từ bay lên/bay xuống
Hãy viết code sạch, tách biệt logic hooks (nếu cần) và comment giải thích rõ ràng các hàm xử lý mảng (xáo trộn, thêm từ, xóa từ).

Phần Dashboard, ở phần Chuỗi ngày, trên số điểm thêm trường Số câu hỏi đã làm. Mỗi lần làm 1 câu hỏi trắc nghiệm , chính tả ngoài việc cộng điểm thì ghi nhận đã làm thêm 1 câu hỏi.

Phần SectionMauCau, để kiểm tra việc học của học sinh, nếu là người dùng đăng nhập là teacher, thì hiện 3 nút bấm tạo section thi
1. button Tạo trắc nghiệm Anh-Việt: thêm section trắc nghiệm với đề tạo tự động đề trắc nghiệm cho tất cả các câu, lần lượt các câu hỏi tiếng anh, các đáp án là nghĩa việt, xáo trộn thứ tự câu
2. button Tạo trắc nghiệm Anh-Việt: thêm section trắc nghiệm với đề tạo tự động đề trắc nghiệm cho tất cả các câu, lần lượt các câu hỏi tiếng việt, các đáp án là tiếng anh, xáo trộn thứ tự câu
3. button Tạo section Sắp xếp lại câu (Scrambled Sentences): Thêm Section ScrambledSentences vào cuối bài với đầu vào là sentencesData, lấy trường stt làm id, en làm correctSentence, vi là  vietnameseMeaning. Khi làm đến câu cuối thì ghi nhận tổng điểm số câu đã làm đúng vào Dashboard, và số điểm ghi nhận mỗi câu là 1.







button Tạo đề kiểm tra điền vào chỗ trống: tạo tự động đề trắc nghiệm cho tất cả các câu, lần lượt các câu hỏi tiếng anh, các đáp án là nghĩa việt, xáo trộn thứ tự câu
Điền vào chỗ trống (Cloze Test): Tập trung vào các động từ, giới từ quan trọng trong câu (ví dụ: turn on, wring out).

Dịch nghĩa phản xạ (Anh -> Việt / Việt -> Anh): Kiểm tra xem người học có hiểu đúng ngữ cảnh không.


Sắp xếp lại câu (Scrambled Sentences): Giúp nhớ cấu trúc ngữ pháp và trật tự từ mà không cần bắt họ phải gõ cả câu từ đầu.
Mô tả section mới: SectionDienChoTrongTN, là tập hợp các câu hỏi, mỗi câu hỏi có text chứa dấu ... là vị trí từ cần điền, và phần lựa chọn là các đáp án có thể điền (choice)