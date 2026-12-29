# Quy trình soạn một chuyên đề Nghệ An (NAxx), không qua Gemini

Đọc trước: `promt/app/OT10/BAN_GIAO_NgheAn.md`, gồm mục 2–6 về cấu trúc đề và yêu cầu từng bài.
Mẫu đã làm xong: `NA01/src.py` (sắp xếp) và các `CDxx/de.json` cũ (`CD25`: tìm lỗi sai; `CD28`: bài có đoạn văn; `CD29`: câu gần nghĩa).

## Nguồn

Thư mục `C:\Users\thanglh\AppData\Local\Temp\claude\s\127991882125\scratchpad\na\` (chỉ đọc):
- `bode_all.txt`: bộ đề thật vào 10 năm 2026–2027 của 34 tỉnh, có đáp án (các trang 103–110). Nghệ An là trang 50–53, đáp án ở trang 105.
- `na_2025_ref.txt`: đề tham khảo Nghệ An 2025–2026 (trang 11–15), không kèm đáp án.
- `30_CHUYỂN_ĐỀ_ÔN.txt`, `16-chuyen-đề-on-thi-.txt`, `PHẦN_1_-_LÝ_THUYẾT_T.txt`, `PHẦN_2_-_BÀI_TẬP_CÓ_.txt`: sách chuyên đề, có lí thuyết và bài tập kèm đáp án.

Nên lấy câu **thật** từ đề các tỉnh hoặc từ sách khi đúng dạng. Ghi nguồn ngắn trong `item_notes`, ví dụ `"📌 Đề vào 10 Nghệ An 2026–2027"`.
Thiếu thì soạn mới. Không chép nguyên văn cả trang sách. Mọi câu, dù lấy hay soạn, phải tự giải lại và bảo đảm có **đúng một** đáp án đúng.

## Tệp cần tạo trong `promt/app/OT10/NAxx/`

1. `src.py`: chạy bằng `python -X utf8 src.py` trong thư mục NAxx, sinh ra `de.json`:
   ```json
   {"lesson": "NA - <tên>", "description": "<1 dòng>", "pages": "soạn mới / nguồn",
    "exercises": [
      {"id": "BT1", "kind": "mcq", "title": "BT 1. …", "instruction": "Hướng dẫn (markdown)",
       "passage": "(tùy chọn) đoạn văn / thông báo dùng chung cho cả bài tập",
       "items": [["câu hỏi", ["A", "B", "C", "D"], "C"], …]}
    ],
    "notes": [], "item_notes": {"BT1": {"3": "📌 nguồn / ⚠️ ghi chú"}}, "hint_fix": {}, "alt_ok": {}}
   ```
   - Bốn phương án phải **khác nhau**. Trang sẽ bỏ phương án trùng, và `build.py` tìm đáp án đúng theo nội dung phương án.
   - Câu hỏi được phép xuống dòng (`\n`), ví dụ để tách các dòng a/b/c. Gạch chân dùng `<u>…</u>`.
   - Tìm lỗi sai theo mẫu CD25: `"Tìm phần SAI: … <u>A-text</u> …"`, phương án là chính các phần gạch chân.
   - Một đoạn văn, thông báo hoặc bài đọc là **một bài tập riêng**, có `passage`. Khi đó câu hỏi viết `"Chọn đáp án đúng cho chỗ trống (1)"` hoặc nêu câu hỏi đọc hiểu, và trong `passage` đánh dấu chỗ trống `(1) ___`.
2. `gemini/BTn_gemini.json`: mỗi bài tập một tệp. Tên tệp giữ chữ "gemini" để `build.py` đọc được, dù nội dung do bạn viết. Tệp là một mảng, mỗi câu một phần tử:
   `{"n": 1, "answer": "C", "check": "", "hint": "…", "explain": "…", "vi": "…"}`
   - `hint`: 1 câu tiếng Việt chỉ ra dấu hiệu hoặc quy tắc cần để ý. **Không** được nêu đáp án hay dạng đúng của từ, vì `leak.py` sẽ bắt.
   - `explain`: 2–3 câu tiếng Việt nói vì sao đáp án đúng và vì sao các phương án khác sai. Với tìm lỗi sai thì nêu cách sửa.
   - `vi`: bản dịch tiếng Việt tự nhiên của câu đã điền đáp án đúng. Với bài sắp xếp, dịch cả đoạn theo đúng thứ tự, mỗi câu một dòng. Với đọc hiểu, dịch câu hỏi kèm đáp án.
   - `answer` phải trùng đáp án trong `de.json`. `n` đánh số từ 1 trong từng bài tập.
3. `ly_thuyet.md`: lí thuyết ngắn, rõ, viết như các `CDxx/ly_thuyet.md` (xem `CD16`). Gồm:
   - khối trích dẫn đầu bài nêu **dạng đề** và **cách làm**;
   - các bảng tóm tắt;
   - ví dụ in nghiêng;
   - ⚠️ bẫy hay gặp, 💡 mẹo;
   - một bảng nhỏ cho biết dạng này nằm ở câu nào trong đề Nghệ An 2026–2027.

   Độ dài khoảng 2000–4000 kí tự.

## Kiểm tra (chạy trong `promt/app/OT10`)

```
python -X utf8 NAxx/src.py          # chạy trong thư mục NAxx: cd NAxx && python -X utf8 src.py
python -X utf8 tool/build.py NAxx   # sinh CSV + manifest.json; dừng nếu answer lệch
python -X utf8 tool/leak.py NAxx    # không được in dòng LEAK nào
```

Ngoài ra, tự rà lại từng câu: đúng ngữ pháp, chỉ một đáp án đúng, bốn phương án cùng từ loại hoặc cùng dạng (trừ dạng hỏi từ loại).

**Không** deploy, không mở trình duyệt, không đưa lên trang, không commit. Chỉ tạo tệp trong thư mục NAxx được giao.
