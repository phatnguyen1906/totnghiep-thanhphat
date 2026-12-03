# Thiệp mời tốt nghiệp

Thiệp mời tốt nghiệp cá nhân hóa bằng React và Vite. Đây là website frontend tĩnh, có thể deploy trên Vercel hoặc Replit.

## Chạy trên máy

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Tạo link riêng cho từng khách

Sau khi deploy, thêm tên người nhận vào query `to` của đường dẫn. Tên sẽ tự hiện ở lời mời trang đầu và dòng chào ở trang đếm ngược.

```text
https://your-domain.vercel.app/?to=Nguyễn%20Văn%20An
```

Mỗi khách dùng một tên trong link riêng, ví dụ:

```text
https://your-domain.vercel.app/?to=Trần%20Thị%20Bình
https://your-domain.vercel.app/?to=Lê%20Minh%20Khoa
```

Dấu tiếng Việt được hỗ trợ. Nếu bỏ `?to=...`, thiệp dùng tên mặc định `bạn`.

## Deploy Vercel

Import repository vào Vercel, chọn framework Vite, build command `npm run build`, output directory `dist`. Cấu hình rewrite trong `vercel.json` để URL có query hoặc path vẫn mở ứng dụng.

## Tùy chỉnh

Sửa tên người tốt nghiệp, ngày giờ và nội dung trong `src/App.jsx`; sửa kiểu chữ, màu sắc và bố cục trong `src/styles.css` và `src/graduation-decor.css`. Ảnh và nhạc dùng từ thư mục `public/`.

## Lá thư mở đầu

Khi mở thiệp, một lá thư bay vào; khách chạm để mở và đọc lời nhắn riêng, rồi bấm "Mở thiệp mời" để vào thiệp.
Lời nhắn cho từng khách nằm trong `src/messages.js` (key là tên trong `?to=`, không phân biệt hoa/thường).
Tên không có trong danh sách sẽ nhận lời nhắn mặc định.
