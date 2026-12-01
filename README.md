# Tập đúng từ đầu – Cẩm nang gym cho mọi lứa tuổi

Trang web tĩnh (một file HTML) về kỹ thuật tập, lịch tập, cách tăng tạ, ăn uống và phát triển chiều cao cho trẻ em. Viết bằng tiếng Việt.

> **Lưu ý:** nội dung chỉ chính xác khoảng 80–90%. Đây là tài liệu giáo dục, không thay thế bác sĩ hay huấn luyện viên có chứng chỉ. Rất mong mọi người góp ý để sửa sai.

## Nội dung
- **Người lớn:** 3 trình độ (mới tập, có kinh nghiệm, lão làng), buổi tập mẫu 45 hoặc 60 phút, bài tập có và không dụng cụ.
- **Trẻ em:** 4 nhóm tuổi, lý do nên tập, bàn chân bẹt, gù lưng, võng lưng.
- **Chiều cao:** ước lượng theo chiều cao bố mẹ, lịch tuần, mốc tuổi ngừng cao, khi nào đi khám.
- **Ăn uống** và **Nguồn tham khảo**.

## Chạy thử
Mở `index.html` bằng trình duyệt. Không cần cài đặt hay build. Chỉ có Google Fonts được tải từ mạng.

## Đưa lên mạng miễn phí (GitHub Pages)
1. Tạo repo trên GitHub và đẩy các file này lên.
2. Vào **Settings → Pages**, chọn nhánh `main` và thư mục `/ (root)`.
3. Sau ít phút trang chạy tại `https://<tên-bạn>.github.io/<tên-repo>/`.

## Cấu trúc dữ liệu
Toàn bộ nội dung nằm trong phần `<script>` của `index.html`, dạng mảng JavaScript, nên sửa nội dung không cần biết lập trình nhiều:

| Biến | Nội dung |
|---|---|
| `ADULT` | Trình độ người lớn: mục tiêu, lịch, tăng tạ, kỹ thuật, bài tập |
| `KID` | Nhóm tuổi trẻ em |
| `COND` | Bàn chân bẹt, gù lưng, võng lưng, chiều cao |
| `WK`, `HX0`, `SRC` | Lịch tuần, bài tập chiều cao, nguồn đọc thêm |
| `Q`, `KM` | Hình người que (tọa độ khớp) và từ khóa gắn hình với bài tập |

## Nguyên tắc nội dung
- Thông tin y tế phải kèm nguồn uy tín (WHO, Viện Nhi khoa, bệnh viện, tạp chí khoa học).
- Nói rõ giới hạn, tránh hứa hẹn kiểu "chắc chắn cao thêm".
- Link video hiện là kết quả tìm kiếm YouTube. Nếu bạn muốn gắn video cụ thể, hãy chọn video của người có chuyên môn.

## Đóng góp
Xem [CONTRIBUTING.md](CONTRIBUTING.md). Mở Issue để báo sai sót hoặc đề xuất bài tập, nguồn, tính năng.

## Giấy phép
Mã nguồn: MIT (xem `LICENSE`).
