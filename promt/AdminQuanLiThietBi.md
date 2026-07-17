Thêm tính năng Thống kê Truy cập & Thiết bị (User Session & Device Tracking) đã được xây dựng hoàn thiện nhằm mục đích theo dõi, quản lý, và phát hiện các trường hợp một tài khoản được sử dụng chung trên nhiều thiết bị hoặc từ các vị trí địa lý bất thường.
Dưới đây là mô tả chi tiết về cách thức hoạt động của hệ thống:
1. Cơ chế Thu thập Dữ liệu (Tracking)
Tự động & Xuyên suốt: Tích hợp một component ẩn (SessionTracker) chạy tự động mỗi khi người dùng đăng nhập vào hệ thống. Chỉ tiến hành thu thập khi người dùng đã xác thực (có UID).
Thu thập thông tin chi tiết:
Thiết bị: Nhận diện Hệ điều hành (Windows, macOS, iOS, Android...), Trình duyệt (Chrome, Safari, Firefox...) và Loại thiết bị (Desktop, Mobile, Tablet) thông qua User-Agent.
Vị trí: Ứng dụng tự động lấy địa chỉ IP công cộng và tra cứu vị trí (Thành phố, Quốc gia) thông qua các API Geolocation miễn phí (ipapi.co với fallback dự phòng).
Tối ưu chi phí CSDL: Phiên đăng nhập được ghi nhận và lưu trữ theo từng tháng (ví dụ: 2026-06). Ứng dụng sử dụng sessionStorage để đảm bảo trong cùng một ngày, trên cùng một trình duyệt, hệ thống chỉ ghi (write) dữ liệu lên Firestore 1 lần nhằm tiết kiệm chi phí đọc/ghi.
2. Cơ chế Bảo mật & Tự động Đăng xuất (Auto-Logout)
Hệ thống liên tục kiểm tra tính hợp lệ của phiên đăng nhập hiện tại để đảm bảo an toàn:
Giới hạn thời gian 1 tuần: Nếu phát hiện phiên làm việc (kể từ lần đăng nhập cuối cùng) đã trôi qua hơn 1 tuần, hệ thống sẽ thông báo hết hạn và tự động đăng xuất.
Phát hiện thiết bị/IP lạ: Hệ thống sẽ đối chiếu thiết bị và IP hiện tại với phiên đăng nhập được lưu gần nhất. Nếu phát hiện sự thay đổi (nghĩa là có người khác vừa đăng nhập tài khoản này trên thiết bị hoặc mạng WiFi/3G khác), hệ thống lập tức thông báo và buộc tài khoản ở thiết bị hiện tại phải đăng xuất.
Thiếu dữ liệu phiên: Nếu thông tin lastestLoginTime không tồn tại, hệ thống cũng yêu cầu đăng nhập lại.
3. Giao diện Quản trị viên (Admin Dashboard)
Với người dùng là teacher thì hiện submenu trong menu người dùng để mở màn hình Thống kê người dùng là một component mới
Một màn hình chuyên dụng (sử dụng CSS thuần, giao diện trực quan và chuyên nghiệp) dành riêng cho tài khoản Quản trị viên:
Bộ lọc theo tháng: Cho phép chọn xem dữ liệu của 12 tháng gần nhất.
Danh sách Cảnh báo (Cột trái):
Liệt kê toàn bộ người dùng đã truy cập trong tháng được chọn.
Tự động đếm số lượng thiết bị độc nhất (unique devices) mà mỗi người dùng đã sử dụng.
Sắp xếp thông minh: Những người dùng sử dụng nhiều thiết bị nhất sẽ được đẩy lên đầu danh sách.
Cảnh báo trực quan: Những tài khoản đăng nhập từ 3 thiết bị trở lên sẽ được đánh dấu màu đỏ (Warning) để Admin dễ dàng nhận diện dấu hiệu dùng chung tài khoản.
Lịch sử Chi tiết (Cột phải): Khi bấm vào một người dùng, Admin có thể xem chi tiết từng lần đăng nhập của họ: Thời gian chính xác, Địa chỉ IP, Hệ điều hành, Trình duyệt, và Vị trí (Thành phố, Quốc gia).
4. Quy tắc Bảo mật Dữ liệu (Firestore Rules)
Dữ liệu login_sessions được thiết lập bảo mật chặt chẽ:
Create: Người dùng chỉ được phép ghi log phiên đăng nhập cho chính UID của họ. Không ai được quyền sửa (update) hay xóa (delete) lịch sử đăng nhập.
Read: Người dùng thông thường chỉ đọc được lịch sử của chính họ. Chỉ Admin mới có quyền lấy toàn bộ dữ liệu để hiển thị lên bảng Thống kê.