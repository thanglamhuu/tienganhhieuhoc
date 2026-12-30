# Khóa Movers 1 – cách soạn một unit

Nguồn: `E:\eng\KhoDe\SKILL BUILDER MOVERS 1` (SB = sách học sinh, TB = sách giáo viên có đáp án, lời thoại, gợi ý nói).

## Dữ liệu đã chuẩn bị (`MV_SCAN`, tạo bằng `tool/render.py` rồi `tool/boxes.py`)
- `sb/NNN.jpg`, `tb/NNN.jpg`: ảnh trang PDF. `ov/NNN.jpg`: trang SB có khung tranh đánh số đỏ, số này dùng cho `pic(...)`.
- `grid/NNN_K.jpg`: tranh khung K có lưới % (vạch đậm mỗi 10%) để đọc tọa độ x, y.
- `ocr/sbNNN.txt`, `ocr/tbNNN.txt`: chữ OCR; TB theo hai cột. Chữ khá sạch nhưng phải soát với ảnh khi thấy lạ.

Unit u: SB trang 3+20(u-1) … 22+20(u-1), theo đúng thứ tự như Unit 1; Speaking SB trang 103+3(u-1) … 105+3(u-1). TB trang 19+6(u-1) … 24+6(u-1).

## Việc cần làm
Viết `tool/unit<u>.py` theo đúng cấu trúc `tool/unit1.py` (3 bài: listening 5 phần, reading 8 phần, speaking 4 phần) rồi chạy:

    MV_SCAN=<thư mục scan> PYTHONIOENCODING=utf8 python -X utf8 tool/build.py <u>

tới khi 0 lỗi, và xem ảnh `$MV_SCAN/check/u<u>_l1.jpg`, `_l5.jpg`, `_s1.jpg` để chắc điểm chạm, màu tô, vòng khác biệt nằm đúng vật.

## Quy tắc
- Đề và lời thoại tiếng Anh chép nguyên văn; bỏ câu "Now listen again", "Can you see the line?". Đủ mọi lượt lời, có bản dịch.
- Lời dịch tự nhiên, dễ hiểu với học sinh tiểu học Việt Nam; xưng hô hợp quan hệ nhân vật (mẹ–con, thầy–em, ông–cháu).
- Giải thích ngắn: nêu câu/từ làm căn cứ và vì sao phương án gây nhiễu sai. Gợi ý không được để lộ đáp án.
- Bài điền từ chấp nhận mọi cách viết hợp lý (số/chữ, có/không mạo từ khi đúng ngữ pháp, dạng viết tắt, có/không dấu chấm cuối).
- `r1` cắt bỏ dòng chữ dưới tranh bằng trim đáy 17 (kiểm tra bằng mắt). Khung chưa được dò thì truyền (x, y, w, h) pixel trên `sb/NNN.jpg`.
- Từ vựng: mọi từ có tranh trong L3, R1, R3 và Speaking Part 3; IPA giọng Anh; ví dụ lấy từ bài.
- Đáp án theo sách. Thấy sách sai hoặc mâu thuẫn thì ghi vào giải thích và báo lại.

## Movers 2 (unit 6–10 = Unit 1–5 của sách Movers 2)

- Sách `E:\eng\KhoDe\Skills Builder movers 2`, scan ở `MV_SCAN2` (cùng cấu trúc với `MV_SCAN`). Bố cục trang giống hệt Movers 1: dùng cùng công thức trang với u = số unit trong sách. Trong file `unit<N>.py`, đặt `U = 5 + u`; ID bài BH261230MV16…30.
- Tên bài: `Movers 2 · Unit <u> – Listening (Nghe)` (tương tự cho Reading & Writing, Speaking).
- `boxes.json` đã bỏ khung tiêu đề Unit nên số khung khớp Movers 1; trang truyện Part 3 (`015`, `035`…) xem `ov/` trước, khung nào không dò được thì truyền (x, y, w, h).
- Nhãn tên Part 1 đặt ngay dưới chân nhân vật, chừa ít nhất ~2,7% chiều cao mỗi phía, cách nhau ngang ít nhất 13% nếu cùng hàng.
- Nén: audio mp3 32 kbps mono 24 kHz (24 kbps làm mất dải 4–8 kHz của âm /s/, /f/); tranh webp mức 75, method 6.
- `yarn deploy` chạy `git reset --hard` ở kho web: tranh, audio mới phải commit và push trong kho `tienganhhieuhoc.github.io` TRƯỚC khi deploy, nếu không sẽ mất. `khoa_movers1.json` chỉ được ghi khi chạy `build.py` không kèm số unit.
- Chỗ `key.json` cố ý khác sách giáo viên Movers 2: Unit 5 Listening Part 4 câu 5 là B (Jane đi giày patin, ván trượt là của chị họ; sách in C). Unit 2 Listening Part 3 "rabbit" giữ D như sách nhưng chấm đúng cả C (audio nói "at the funfair").
- Bài ôn tập: `tool/ontap.py` (4 bài BH261230MV31–34), chỉ được dựng khi chạy `build.py` không kèm số unit.
