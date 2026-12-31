# Khóa "Ôn thi vào 10 (đại trà) – form Hà Nội 2026": đặc tả soạn bài

Thư mục gốc: `E:\eng\srcEng\promt\app\OT10T\`. Mỗi bài học là một thư mục con `<ID>\`.
Công cụ dùng chung nằm ở `E:\eng\srcEng\promt\app\OT10\tool\` (build.py, leak.py, mkprompt.py…). **Không sửa** các tệp trong đó.

## Nguồn (đã chuyển sẵn, chỉ đọc)
Scratchpad: `C:\Users\thanglh\AppData\Local\Temp\claude\s\127991882125\scratchpad\th10\`
- `rich\*.txt`: docx chuyển sang văn bản, **giữ định dạng**:
  - `<u>…</u>` là gạch chân;
  - `**…**` là in đậm;
  - `[[…]]` là tô màu / highlight, thường đánh dấu đáp án đúng trong bản giáo viên, nhưng tiêu đề màu cũng hiện như vậy, nên phải tự phán đoán;
  - `{IMG:tên}` là ảnh, tệp nằm ở `img\tên`.
- `txt\*.txt`: văn bản thô, gồm cả PDF (có dấu `=====PAGE n=====`). PDF bị mất gạch chân.
- `pages\*.png`: ảnh các trang PDF đáp án dạng scan.
  - `tc_key_01..07`: KEY của 50 đề thực chiến (Đề luyện số 1–50).
  - `mock_key_01..54`: KEY của 25 đề mock.
  - `hn2018_01..82`: sách "Hướng dẫn ôn tập và làm bài thi vào lớp 10 môn Tiếng Anh", NXB GDVN.
  - Đọc ảnh bằng tool Read.
- Cần xem một trang PDF thì tự render, ví dụ bằng `python -X utf8 -c "import fitz;…get_pixmap(dpi=120).save(...)"`, ra thư mục scratchpad của bạn.
- Tệp gốc nằm ở `E:\eng\OnThiVaoLop10Thuong\`.

## Định dạng `<ID>\de.json`
```json
{
 "lesson": "Tên bài học hiện trên web",
 "order": 101,
 "description": "1 câu mô tả",
 "source": "tệp nguồn + trang",
 "notes": ["ghi chú cho người tổng hợp"],
 "item_notes": {"E2": {"1": "📌 nguồn ...", "5": "⚠️ ..."}},
 "corrections": {"E6": {"3": "since → for"}},
 "exercises": [
  {"id":"E1","kind":"mcq","title":"…","instruction":"…","passage":"(tùy chọn, markdown)",
   "items":[["câu hỏi", ["A","B","C","D"], "B"], ...]}
 ]
}
```
- **mcq** (gần như mọi câu trong đề):
  - `items` = `[câu hỏi, [2–4 phương án], "A".."D"]`. Phương án **không có** chữ "A." ở đầu.
  - 4 phương án phải **khác nhau** (build so khớp theo chữ).
  - Nếu đề gốc có 2 phương án trùng chữ: sửa nhẹ cho khác nhau rồi ghi ⚠️ vào `item_notes`.
- Câu hỏi giữ số câu gốc ở đầu: `"Câu 5. Many children ___ to the city zoo last week."`. Chỗ trống viết `___`.
- **Gạch chân**: phát âm, tìm lỗi sai, từ in đậm hoặc gạch chân trong câu hỏi từ vựng. Dùng `<u>…</u>` **trong câu hỏi và trong phương án**, đúng phần gạch chân của đề gốc.
  - PDF mất gạch chân thì render trang ra xem.
  - Không xác định được thì ghi ⚠️ vào `item_notes`.
- **Ảnh**:
  - Câu biển báo hoặc thông báo dạng ảnh: chép ảnh vào `E:\eng\srcEng\public\img\ot10t\<ID>_<n>.<ext>` (tên ASCII, không dấu cách).
  - Ghi vào câu hỏi: `"Câu 29. What does the sign say?\n[img:/img/ot10t/TC01_29.png]"`.
  - Ảnh trong thông báo hoặc quảng cáo dùng làm đoạn văn: đặt trong `passage` bằng markdown `![](/img/ot10t/…)`.
  - Ảnh chỉ để trang trí (logo, watermark) thì bỏ.
- **Đoạn văn** (`passage`):
  - Dùng cho thông báo, đoạn văn điền từ, bài đọc, sắp xếp câu và điền câu vào đoạn.
  - Chỗ trống đánh số giữ nguyên dạng `(19) ___`. Tiêu đề in đậm bằng `**`.
  - Mỗi exercise có tối đa **một** passage. Câu nào cần đoạn văn thì nằm chung exercise với đoạn đó.
- **Câu sắp xếp** (a–e): phần a, b, c… đặt trong câu hỏi, mỗi ý một dòng (`\n`); phương án là chuỗi `"b – a – c"`.
- **Câu 37–40 dạng điền câu bị lược**: mỗi câu dùng chung 4 phương án A–D đó, câu hỏi viết `"Câu 37. Chỗ trống (37)"`.
- **Đáp án**:
  - Lấy theo KEY hoặc hướng dẫn chấm của nguồn.
  - **Tự giải lại từng câu** khi chưa xem KEY. Lệch với KEY thì xem kỹ:
    - KEY sai rõ ràng: sửa và ghi `⚠️ Đáp án gốc ghi X, đúng là Y vì …`;
    - hai đáp án đều được: chỉnh phương án nhiễu cho còn một đáp án, ghi ⚠️;
    - còn phân vân: giữ KEY, ghi ⚠️.
  - Nguồn không có đáp án: tự giải, ghi vào `notes`.
- `item_notes` câu 1 của **mỗi** exercise là dòng nguồn `📌 …` (ví dụ `📌 Đề thực chiến số 1 – bộ 50 đề form Hà Nội 2026`).
  - Câu có ⚠️ thì nối chung vào cùng chuỗi đó.
  - Câu có `item_notes` sẽ bỏ qua bước build so đáp án với Gemini, nên **chỉ ghi ⚠️ khi thật sự cần**.
  - Các câu khác của exercise không ghi 📌.

## Chia exercise cho một đề 40 câu (form Hà Nội 2026)
Theo **đầu mục hướng dẫn** của đề (dòng "Mark the letter…", "Read the following…"), mỗi nhóm một exercise. Ví dụ:

| id | Câu | Nội dung | Ghi chú |
|---|---|---|---|
| E1 | 1–4 | Phát âm và trọng âm | |
| E2 | 5–12 | Hoàn thành câu và giao tiếp | |
| E3 | 13–16 | Thông báo / quảng cáo | có passage |
| E4 | 17–18 | Sắp xếp câu thành đoạn văn | có passage |
| E5 | 19–24 | Đọc điền từ | có passage |
| E6 | 25–30 | Câu gần nghĩa, câu dựng từ gợi ý, biển báo | biển báo không cần passage |
| E7 | 31–36 | Đọc hiểu | có passage |
| E8 | 37–40 | Điền câu vào đoạn | có passage |

- Đề khác form thì chia theo đầu mục thật của đề.
- Không gộp hai đoạn văn vào một exercise.
- Tiêu đề exercise theo dạng `Câu 1–4. Ngữ âm (phát âm, trọng âm)` hoặc `Câu 31–36. Đọc hiểu: <tên bài>`.
- `instruction` là câu hướng dẫn tiếng Việt ngắn.

## Tên bài và nhãn
- **Đề thi chính thức hoặc đề do Sở GD&ĐT phát hành** (đề minh họa / đề mẫu / đề tham khảo của Sở): gắn nhãn `[Địa phương] [năm học]` ở đầu, ví dụ `[Hà Nội] [2026–2027] Đề mẫu số 1 – Sở GD&ĐT Hà Nội`.
  - Chỉ gắn nhãn khi đề gốc ghi rõ "SỞ GIÁO DỤC VÀ ĐÀO TẠO …" **kèm** năm (hoặc năm suy ra chắc chắn từ tài liệu).
  - Chỉ có mẫu tiêu đề Sở mà không chắc là đề thật của Sở thì **không** gắn nhãn, và ghi lý do vào `notes`.
- Đề khảo sát của trường hoặc quận: `Đề khảo sát THCS Dịch Vọng (Cầu Giấy) 2026–2027 – lần 1`, không dùng nhãn ngoặc vuông.
- Đề luyện:
  - `Đề tham khảo số 01`
  - `Đề mock số 01`
  - `Đề thực chiến số 01`
  - `Đề luyện tập tổng hợp số 01`
  - Hai chữ số.

## Lý thuyết `<ID>\ly_thuyet.md`
- **Bài chuyên đề CD01–CD14**: viết lại lý thuyết từ PHẦN 1 cho dễ hiểu (markdown, bảng, ví dụ, ⚠️ bẫy, 💡 mẹo), khoảng 2.000–5.000 ký tự. Không chép nguyên văn dài.
- **Bài đề thi**: 5–10 dòng gồm nguồn, thời gian 60 phút / 40 câu, bảng cấu trúc đề, mẹo làm bài ngắn.
  - Đề đã sửa câu nào thì nêu ngắn.

## Bài chuyên đề CD01–CD14
- Nguồn:
  - lý thuyết: `rich\14 CHUYÊN ĐỀ… PHẦN 1….txt`;
  - bài tập có đáp án: `rich\cd_baitap.txt` (bản giáo viên, đáp án thường nằm trong `[[…]]` hoặc ngay sau chỗ trống).
- Lấy **tất cả** bài tập của chuyên đề. Mỗi bài I, II, III… là một exercise BT1, BT2… với `id` = `BT1`…
  - Bài quá dài (trên 40 câu) thì tách đôi, tiêu đề ghi `(phần 1)`, `(phần 2)`.
- Kiểu:
  - trắc nghiệm → `mcq`;
  - điền dạng đúng của từ hoặc động từ, điền giới từ / liên từ → `fill`: `items` = `[câu có ___, ["đáp án mỗi chỗ trống"]]`, nhiều đáp án đúng ghi `"a/b"`;
  - viết lại câu → `rewrite`: `items` = `[câu gốc, "phần đầu cho sẵn", ["câu đúng đầy đủ", "biến thể khác"]]`, câu đúng phải bắt đầu bằng phần đầu;
  - xếp từ vào cột, đọc to, luyện nói → **bỏ** (ghi trong `notes`).
- `title` dạng `BT 1. Chọn từ có phần gạch chân phát âm khác`.
- `lesson`: `Chuyên đề 1: Phát âm`, … `Chuyên đề 14: Sắp xếp câu tạo thành đoạn văn`. `order` = số chuyên đề.

## `order` (thứ tự bài trong khóa)
| Nhóm | order |
|---|---|
| CD01–CD14 | 1–14 |
| Đề của Sở (SO…) | 101… |
| Đề khảo sát (KS…) | 201… |
| Đề tham khảo (TK01–25) | 301–325 |
| Đề mock (MK01–25) | 401–425 |
| Đề thực chiến (TC01–50) | 501–550 |
| Đề luyện tập tổng hợp (TT01–36) | 601–636 |
| Đề trong sách hướng dẫn ôn tập NXBGD (HD…) | 701… |

## Kiểm tra trước khi báo xong
Chạy với mỗi `<ID>` vừa làm (từ thư mục `E:\eng\srcEng\promt\app\OT10T`):
```
python -X utf8 ..\OT10\tool\check_de.py <ID>
```
Lệnh kiểm tra:
- JSON hợp lệ;
- mỗi câu mcq có 2–4 phương án khác nhau;
- đáp án là A–D và nằm trong số phương án;
- `fill`: số `___` bằng số đáp án;
- `rewrite`: câu đúng bắt đầu bằng phần đầu;
- tệp ảnh có thật.

Không chạy build.py (chưa có tệp gemini). Không mở trình duyệt, không deploy, không commit. Chỉ ghi vào thư mục `<ID>` của mình và `public\img\ot10t\`.

## Báo cáo cuối (ngắn)
- Danh sách ID đã làm, số exercise / câu của từng ID.
- Đề nào gắn nhãn chính thức và vì sao.
- Các câu ⚠️ (đáp án gốc sai hoặc mơ hồ, đã sửa gì).
- Câu bỏ qua vì không đọc được.
