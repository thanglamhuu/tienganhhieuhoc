# Rà bộ đề vào 10 năm 2026–2027 (26 tỉnh) để bổ sung bài tập cho 14 chuyên đề "NA."

## Nguồn

- Văn bản: `C:\Users\thanglh\AppData\Local\Temp\claude\s\127991882125\scratchpad\na\bode_all.txt`. Mỗi trang mở đầu bằng `=== PAGE n`.
  Đáp án ở trang 103–110, gồm cả đáp án phần tự luận.
- PDF gốc: `E:\eng\KhoDe\KhoOnThiVao10\Bo de thi vao lop 10 mon Tieng Anh 2026-2027.pdf`.
  Bản văn bản làm mất phần gạch chân và hình ảnh. Với câu cần xem gạch chân (ví dụ tìm lỗi sai), render trang thành PNG bằng PyMuPDF (`fitz`), lưu vào `...\scratchpad\na\img\`, rồi dùng công cụ Read để xem ảnh.

## 14 chuyên đề nhận câu (mã → nội dung)

| Mã | Nội dung |
|---|---|
| CD02 | Thì |
| CD03 | Câu phức (mệnh đề trạng ngữ thời gian when/while/as soon as/before/after/until) |
| CD04 | Cụm động từ |
| CD06 | Câu gián tiếp |
| CD09 | Câu bị động, kể cả It is said that… / S is said to… |
| CD12 | Từ chỉ định lượng: some/any/much/many/a few/a little/another/other/the others… |
| CD13 | Câu điều kiện, unless, đảo ngữ Should/Were/Had |
| CD15 | Mệnh đề quan hệ |
| CD16 | Despite / Although / In spite of |
| CD17 | Dạng của động từ: to V / V-ing / V nguyên mẫu, suggest + V-ing, used to… |
| CD19 | Câu hỏi đuôi |
| CD20 | Quá khứ đơn ↔ hiện tại hoàn thành (the last time…, It's … since…, haven't … for…) |
| CD21 | Cấu tạo từ (word form) |
| CD24 | Giới từ, kể cả tính từ / động từ + giới từ (keen on, succeed in…) |

## Lấy câu nào

Lấy **mọi câu đứng riêng lẻ** của các tỉnh được giao mà trọng tâm thuộc một trong 14 chuyên đề trên:

- Trắc nghiệm hoàn thành câu.
- Tìm lỗi sai.
- Câu gần nghĩa / viết lại câu: tense, bị động, gián tiếp, điều kiện, wish thì xếp theo trọng tâm. Wish xếp vào CD13.
- Kết hợp câu: although → CD16, relative → CD15, if/unless → CD13.
- Tự luận chia động từ, cho dạng đúng của từ, viết lại câu.

Mỗi câu chỉ xếp vào **một** chuyên đề, là chuyên đề sát nhất với trọng tâm.

**Bỏ qua:**
- Phát âm, trọng âm, từ đồng nghĩa / trái nghĩa.
- Sắp xếp câu, đọc hiểu, giao tiếp.
- Từ vựng thuần nghĩa và collocation không có giới từ.
- Câu thuộc dạng của các bài NA - mới (động từ khuyết thiếu, đại từ…).
- **Mọi chỗ trống nằm trong đoạn văn hoặc thông báo**, vì chúng cần ngữ cảnh của cả đoạn.

**Nghệ An (trang 50–53) đã nằm trong bài đề tổng hợp.** Vẫn lấy các câu của Nghệ An thuộc 14 chuyên đề nếu tỉnh này nằm trong phần bạn được giao.

## Kết quả

Ghi một tệp JSON là mảng các câu vào `C:\Users\thanglh\AppData\Local\Temp\claude\s\127991882125\scratchpad\na\de34\<phan>.json`. `<phan>` do người giao việc đặt.

Mỗi phần tử có một trong ba dạng sau.

```json
{"cd": "CD09", "src": "Hà Nội 2026–2027, câu 12", "kind": "mcq",
 "q": "The bridge _______ last year.", "opts": ["built", "was built", "is built", "has built"], "answer": "B",
 "hint": "...", "explain": "...", "vi": "...", "check": ""}

{"cd": "CD21", "src": "Thanh Hóa 2026–2027, câu 11 (tự luận)", "kind": "fill",
 "q": "We should eat ___ food to stay fit. (HEALTH)", "answers": ["healthy"], "explain": ["giải thích cho từng chỗ trống"],
 "hint": "...", "vi": "...", "check": ""}

{"cd": "CD16", "src": "Thanh Hóa 2026–2027, câu 45 (tự luận)", "kind": "rewrite",
 "q": "He worked late last night. He didn't feel tired.", "start": "However late", "answer": "However late he worked last night, he didn't feel tired.",
 "alt": ["các cách viết khác cũng đúng, bắt đầu bằng start"], "explain": "...", "hint": "...", "vi": "...", "check": ""}
```

Quy tắc:
- `mcq`:
  - `opts` gồm 2–4 phương án, **khác nhau**, viết như trong đề nhưng bỏ chữ "A." ở đầu.
  - Câu tìm lỗi sai viết `"Tìm phần SAI: <câu có <u>phần gạch chân</u>>"`, còn `opts` là các phần gạch chân.
  - Câu đề tự luận có từ gợi ý trong ngoặc (*(HEALTH)*, *(watch)*) thì giữ nguyên phần ngoặc trong `q`.
- `answer` lấy theo đáp án của bộ đề. Bạn phải tự giải lại từng câu. Nếu thấy đáp án của bộ đề sai, hoặc câu có hơn một đáp án đúng, thì ghi rõ vào `check` (bằng tiếng Việt) và vẫn giữ `answer` gốc. Người tổng hợp sẽ quyết định.
- `hint`: 1 câu tiếng Việt chỉ dấu hiệu hoặc quy tắc, **không** nêu đáp án hay dạng đúng của từ.
- `explain`: 2–3 câu tiếng Việt nói vì sao đáp án đúng và vì sao các phương án khác sai. Với tìm lỗi sai thì nêu cách sửa. Với `fill`, `explain` là mảng gồm một chuỗi cho mỗi chỗ trống.
- `vi`: bản dịch tiếng Việt của câu đúng hoàn chỉnh.
- `src`: tỉnh + năm + số câu trong đề. Thêm "(tự luận)" nếu là câu tự luận.

**Chỉ** ghi tệp JSON của phần mình. Không sửa tệp nào khác, không deploy, không mở trình duyệt.

Báo lại:
- số câu theo từng chuyên đề;
- danh sách câu có `check` khác rỗng;
- các câu bỏ qua vì không đọc được.
