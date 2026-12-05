汉语生活馆 · HSK 1 Bài 8 — phiên bản 2

CÁCH CHẠY
1. Giải nén toàn bộ ZIP. Mở thư mục bai8-v2 trong VS Code.
2. Mở index.html và chọn Go Live (Live Server). Có thể đưa cả thư mục lên GitHub Pages.
3. Giữ nguyên index.html, style.css, data.js, game.js và thư mục assets.
Không cần npm, API key, thư viện ngoài hay tải ảnh từ mạng.

NỘI DUNG
Hai câu chuyện: 小猫在哪里？ (14 từ), 胡医生的一天 (10 từ).
Mỗi chuyện có 6 chặng, chọn tự do hoặc học lần lượt:
- 24 thẻ học từ có pinyin, nghĩa, câu mẫu và phát âm.
- 14 nhiệm vụ tìm trong tranh (8 + 6).
- 48 cặp từ Hán–Việt và Việt–Hán (28 + 20).
- 24 lượt nghe nhận diện (14 + 10).
- 24 câu điền từ (14 + 10).
- 24 câu ghép thẻ (14 + 10).
Tổng 134 nhiệm vụ luyện tập, không tính thẻ học. 48 câu luyện tập.
Mỗi lượt xáo trộn thứ tự và đáp án; mục sai hoặc dùng gợi ý có thể ôn riêng.
Điểm đúng lần đầu tính riêng, không cộng lại khi sửa đúng.
Tiến độ chặng hoàn thành lưu cục bộ nếu trình duyệt cho phép localStorage.
Không có tài khoản, bảng xếp hạng hoặc gửi dữ liệu học viên.

ÂM THANH VÀ HÌNH ẢNH
Bốn tranh WebP từ project cũ được đóng gói đầy đủ. Điểm chạm cố định trên tranh.
Nhạc nền là giai điệu tổng hợp bằng Web Audio, bật/tắt bằng nút Nhạc.
Giọng Mandarin dùng Web Speech của trình duyệt/thiết bị; không kèm bản thu âm.
Nếu không có giọng Trung, dùng nút hiện từ trong chặng nghe hoặc cài giọng Mandarin.

NỘI DUNG NGÔN NGỮ
Đủ 24 từ trong bảng Bài 8 đã cung cấp. Câu ngắn, dùng các mẫu và từ quen thuộc
trong các bài trước, tránh cấu trúc nâng cao. Chưa có danh sách giáo trình đầy đủ
Bài 1–5 để đối chiếu tuyệt đối. data.js chứa toàn bộ ngân hàng từ và câu để giáo viên sửa.

KIỂM TRA
Cú pháp JS đã kiểm tra bằng Node. Đã chạy kiểm thử tương tác 12 chặng bằng Chromium
với HTML/CSS/JS và ảnh nhúng trong trang kiểm thử do môi trường chặn điều hướng
file:// và localhost. Đã thử luồng sai, ôn lại, ghép thẻ và bố cục 390px.
Chưa kiểm tra giọng đọc thực tế, Live Server/GitHub Pages hoặc lưu tiến độ sau tải lại.
