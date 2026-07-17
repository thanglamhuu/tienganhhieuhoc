Dạng bài: Word bank paragraph gap-fill (Complete using the correct form of the words in the box)

Mô tả:
Học sinh đọc một đoạn văn hoàn chỉnh nhưng có nhiều chỗ trống được đánh số (1), (2), (3)...

Bên trên có một word bank chứa các từ gốc.
Học sinh phải:
- chọn từ đúng từ word bank
- chia đúng dạng (be, do, know → knows, knew, is known, etc.)
- điền vào từng gap trong đoạn văn

Đặc điểm quan trọng:
- Đây là dạng bài NGỮ CẢNH ĐOẠN VĂN (context-based)
- Một từ trong word bank có thể xuất hiện nhiều lần
- Mỗi gap chỉ có 1 đáp án đúng
- Có thể yêu cầu biến đổi từ (word form transformation)

Ví dụ:
Everyone (1) ______ that humans have been flying...

=> answer: knows (from "know")

---

## UI yêu cầu

- Word bank hiển thị dạng chip phía trên
- Bên dưới là 1 đoạn văn duy nhất
- Các gap hiển thị inline trong paragraph:
  (1) input
  (2) input
- Có thể click vào gap để chọn từ từ word bank
- Hỗ trợ fill bằng click hoặc typing

---

## Logic làm bài

- Mỗi gap = 1 scoring unit
- Gap có:
  - correctAnswer (đã transform đúng dạng)
  - baseWord (từ trong word bank)
- Word bank có thể reuse nhiều lần
- Có normalize khi chấm:
  - lowercase
  - trim
  - ignore punctuation