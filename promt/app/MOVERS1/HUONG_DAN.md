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
