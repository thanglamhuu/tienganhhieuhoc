đóng vai chuyên gia dev edtech có kinh nghiệm giáo trình, kì thi tiếng anh
mô tả dạng bài tập trong ảnh đính kèm để đưa vào vibe code. mô tả định dạng file để có thể import câu hỏi. tạo thành component mới gì để tránh  code file chính  là file LessonPage tăng thêm quá nhiều code


tách phần Import CSV , Import Json (Inline Choice) thành component mới, đưa cả logic tải file mẫu, Import lên, chú thích định dạng vào component đó để giảm tải cho LessonPage.


 Trong khóa học, bài học, bổ sung thêm Dạng bài: Match to make sentences (sentence matching) Dạng bài: Match to make sentences (Grammar sentence matching) Tạo component riêng: /components/exercises/SentenceMatchExercise.tsx không viết logic trong LessonPage
 Thêm component mới /components/exercises/QuizImportSentenceMatchExercise.tsx  để import bài tập dùng thumb /public/app/thumh_import_session_WordFindeExtra.jpg
 KHÔNG viết logic trong LessonPage
 JSON IMPORT FORMAT
 