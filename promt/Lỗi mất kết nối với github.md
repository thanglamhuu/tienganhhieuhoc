1. Cho phép Cookie bên thứ ba (Third-party Cookies) và Pop-ups
Google AI Studio và GitHub cần trao đổi token với nhau qua cửa sổ popup. Nếu trình duyệt của bạn bảo mật quá kỹ, nó sẽ chặn luồng này.

Trên Chrome/Edge: Nhìn lên thanh địa chỉ (URL), chú ý góc bên phải xem có biểu tượng hình con mắt bị gạch chéo hoặc hình cửa sổ bị chặn (Pop-up blocked) không. Nếu có, bấm vào và chọn Luôn cho phép (Always allow).

Vào cài đặt trình duyệt, tạm thời bật "Allow third-party cookies" cho trang aistudio.google.com.

2. Sử dụng Chế độ Ẩn danh (Incognito Mode)
Đây là cách nhanh nhất để loại trừ nguyên nhân do xung đột Cache hoặc các Extension (tiện ích mở rộng) chặn script như Adblock, Ghostery, Privacy Badger.

Mở một cửa sổ ẩn danh mới.

Đăng nhập vào aistudio.google.com.

Bấm Sign in to GitHub và thực hiện lại thao tác liên kết.

Nếu cách này thành công, chứng tỏ một Extension nào đó trên trình duyệt thông thường của bạn đang "đá" mất script của Google hoặc GitHub.

3. Xóa trạng thái Authenticate cũ trên GitHub
Có thể phía GitHub ghi nhận ứng dụng Google AI Studio đã được cấp quyền (Authorized), nhưng phía Google AI Studio lại làm mất Session Token, dẫn đến việc hai bên "vênh" nhau khi bắt tay (handshake).

Truy cập vào GitHub của bạn -> Settings -> Applications -> Tab Authorized OAuth Apps.

Tìm Google AI Studio (hoặc Google Developers).

Bấm Revoke (Thu hồi quyền) để xóa kết nối lỗi hiện tại.

Quay lại Google AI Studio, bấm Sign in to GitHub để ứng dụng yêu cầu cấp quyền lại từ đầu.

4. Đăng nhập GitHub trên tab chính trước
Một mẹo nhỏ nhưng rất hiệu quả:

Mở một tab mới hoàn toàn trên cùng trình duyệt, truy cập github.com và đảm bảo bạn đã đăng nhập sẵn tài khoản của mình ở đó.

Quay lại tab Google AI Studio và bấm Sign in to GitHub. Lúc này popup hiện lên sẽ nhận diện được phiên đăng nhập có sẵn, bạn chỉ cần bấm nút xanh Authorize là luồng redirect sẽ mượt mà hơn, giảm thiểu lỗi treo popup.

Mẹo "chữa cháy" từ Vibe Code Expert:
Nếu bạn đang cần đẩy code gấp mà tính năng UI Publish của AI Studio vẫn "dở chứng", hãy tận dụng sức mạnh của Node.js/Git truyền thống:

Bấm vào nút Get Code hoặc tải file .json/.js từ AI Studio về máy.

Mở terminal tại thư mục project Node.js/ReactJS của bạn và gõ lệnh thần thánh:

Bash
git add .
git commit -m "feat: update prompt from ai studio"
git push origin main