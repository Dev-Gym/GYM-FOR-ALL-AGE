# Tập đúng từ đầu – Cẩm nang gym cho mọi lứa tuổi

Ứng dụng tiếng Việt cho Android, iOS và web. Nội dung gồm kỹ thuật tập, lịch mẫu 45 hoặc 60 phút, bài tập theo dụng cụ, vận động cho trẻ, chiều cao, ăn uống và nguồn tham khảo.

## Chạy trên máy

Cài Node.js 22.13+ thuộc dòng 22, 24.3+ thuộc dòng 24 hoặc Node.js 26+. Chạy tại thư mục repo.

```powershell
npm ci
npm run web
```

Mở URL mà Expo in ra. Để chạy trên điện thoại, dùng `npm start` rồi quét QR bằng Expo Go tương thích với SDK 58. Khi có trình giả lập đã cấu hình, dùng `npm run android` hoặc `npm run ios`. Trình giả lập iOS cần macOS.

### Chạy cùng API Node.js

Ứng dụng có dữ liệu đóng gói để tra cứu khi mất kết nối. Để lấy dữ liệu từ API, tạo `.env` rồi khởi động lại Expo.

```powershell
Copy-Item .env.example .env
npm run api
```

| Thiết bị | Giá trị `EXPO_PUBLIC_API_URL` trong `.env` |
| --- | --- |
| Web trên cùng máy | `http://localhost:3000` |
| Android Emulator | `http://10.0.2.2:3000` |
| Điện thoại thật trên cùng Wi-Fi | `http://<IP-LAN-của-máy>:3000` |

API cung cấp `GET /api/health` để kiểm tra tình trạng và `GET /api/v1/guide` để đọc cẩm nang. Cổng mặc định là `3000` và có thể thay đổi qua biến môi trường `PORT`. Dùng URL HTTPS khi cấu hình API cho bản phát hành. Công cụ ước lượng chiều cao tính trực tiếp trên thiết bị.

## Cấu trúc dự án

| Đường dẫn | Nội dung |
| --- | --- |
| `src/App.jsx`, `src/screens/` | Các màn hình, điều hướng, bộ lọc và công cụ ước lượng |
| `src/ui/` | Thành phần React Native và thành phần web dùng Bootstrap 5.3.9 |
| `src/training.mjs` | Chia thời gian buổi tập và công thức ước lượng |
| `content/guide.json` | Dữ liệu tiếng Việt dùng chung, gồm tọa độ hình minh họa |
| `server/index.mjs` | API đọc dữ liệu bằng Node.js |
| `index.html` | Bản web cũ để mở trực tiếp hoặc phục vụ cấu hình GitHub Pages trỏ vào thư mục gốc |

## Xuất bản web tĩnh

`npm run build:web` tạo thư mục `dist/`. Khi dùng GitHub Pages ở đường dẫn của repo, đặt tiền tố trước khi build rồi xuất bản **nội dung của `dist/`** qua GitHub Pages.

```powershell
$env:EXPO_BASE_URL = '/GYM-FOR-ALL-AGE'
npm run build:web
```

Nếu web tĩnh cần dùng API, triển khai API Node.js riêng và đặt `EXPO_PUBLIC_API_URL` lúc build. Khi chỉnh nội dung đóng gói, sửa `content/guide.json` rồi build lại.

## Đóng góp

Xem [CONTRIBUTING.md](CONTRIBUTING.md). Nội dung mang tính giáo dục và nên được đối chiếu với các nguồn tham khảo. Mã nguồn phát hành theo giấy phép [MIT](LICENSE).
