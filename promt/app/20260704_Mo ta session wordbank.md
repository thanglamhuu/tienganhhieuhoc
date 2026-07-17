Dạng bài: Word bank gap-fill (Complete using the words in the box)

Mô tả:
Học sinh nhìn một đoạn văn hoặc câu có nhiều chỗ trống. Bên trên có một “word bank” chứa danh sách từ cho sẵn (already, before, ever, for, just, rarely, since, so, still, yet...).

Nhiệm vụ:
Học sinh kéo hoặc nhập từ đúng từ word bank vào từng chỗ trống trong câu.

Đặc điểm:
- Mỗi từ trong word bank có thể dùng 1 lần hoặc nhiều lần tùy cấu hình bài.
- Mỗi câu có nhiều blank (gap).
- Đây là dạng bài kiểm tra:
  + collocation
  + trạng từ
  + thì hiện tại hoàn thành
  + liên kết câu

Ví dụ:
Have you ____ dreamed of winning the lottery?

I haven’t worked out how to set the timer on the video ____.

=> Học sinh phải chọn từ đúng từ word bank: already, ever, yet...

---

## UI yêu cầu

- Hiển thị word bank dạng “chip row” ở trên cùng
- Các từ có thể:
  - click để chọn
  - click vào blank để điền
  - hoặc drag & drop (optional nâng cao)
- Mỗi blank là một input inline trong câu
- Blank chỉ nhận 1 từ
- Có thể highlight nếu đúng/sai sau khi submit

---

## Logic làm bài

- Mỗi blank là 1 “gap”
- Mỗi gap có correctAnswer (1 từ)
- Word bank có thể:
  - reuseAllowed: true/false
- Chấm điểm theo từng gap
- Normalize khi so sánh:
  - lowercase
  - trim
  - bỏ khoảng trắng thừa

---

# 2. ĐỀ XUẤT TÁCH COMPONENT (QUAN TRỌNG)

KHÔNG viết logic trong LessonPage.

Tạo component riêng:

## Core architecture
