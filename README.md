# Dự Án Demo SHA-256

Dự án demo SHA-256 sử dụng Express và EJS.

## Chạy dự án

```bash
npm install
npm start
```

Sau đó mở `http://localhost:3000`.

## Tính năng

- Băm văn bản bằng SHA-256
- Hỗ trợ thêm salt khi băm
- Kiểm tra giá trị SHA-256 có khớp với đầu vào hay không
- Tải file kết quả băm
- Giao diện đơn giản để demo trên lớp hoặc thuyết trình

## Ghi chú

- Demo này dùng cách nối `văn bản + salt` trước khi băm.
- Nếu thay đổi salt, kết quả SHA-256 cũng sẽ thay đổi.
