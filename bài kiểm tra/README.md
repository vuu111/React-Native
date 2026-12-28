# Ghi nhớ nhanh (React Native Pretest)

Ứng dụng React Native đơn giản cho phép nhập nội dung, bấm **Lưu** (tự động loại khoảng trắng ở đầu/cuối, không ghi đè kết quả cũ nếu rỗng hoặc chỉ toàn khoảng trắng) và bấm **Xóa** (đưa ô nhập và kết quả về trạng thái ban đầu `"Chưa lưu nội dung"`).

## Cấu trúc thư mục

```text
bài kiểm tra/
├── App.js          # Mã nguồn ứng dụng React Native (độc lập, dán thẳng vào Expo Snack)
├── TRA_LOI.md      # Câu trả lời Phần 1, 2, 3, 4
├── README.md       # Hướng dẫn chạy ứng dụng
├── package.json    # Cấu hình chạy Expo cục bộ
├── app.json        # Thông tin ứng dụng Expo
└── evidence/       # Nơi lưu ảnh chụp màn hình chạy thử (KetQua_Luu.png, KetQua_Xoa.png)
```

## Cách 1: Chạy trên Expo Snack (nhanh nhất)

1. Mở https://snack.expo.dev/
2. Mở tệp `App.js` trong trình soạn thảo Snack, xóa mã mặc định và dán toàn bộ nội dung từ tệp [App.js](./App.js).
3. Xem và tương tác trực tiếp ở tab **Web**, hoặc mở ứng dụng **Expo Go** trên điện thoại và quét mã QR ở tab **Android / iOS**.
4. Nhấn **Save** để lấy đường link Snack và ghi vào `TRA_LOI.md` (nếu cần).

## Cách 2: Chạy bằng Expo cục bộ

Yêu cầu đã cài Node.js.

```bash
cd "C:\vu2222\bài kiểm tra"
npm install
npx expo start
```

Sau đó:
- Nhấn `w` để mở trên trình duyệt Web, hoặc
- Dùng ứng dụng **Expo Go** trên điện thoại để quét mã QR hiển thị trên terminal.

## Ghi chú kiểm thử

- Cần tự kiểm tra đủ 4 ca kiểm thử (T1: dữ liệu hợp lệ có khoảng trắng đầu/cuối, T2: chuỗi rỗng, T3: chuỗi chỉ toàn khoảng trắng, T4: thao tác Xóa).
- Chụp ảnh minh chứng (nếu có) lưu vào thư mục `evidence/` với tên gợi ý:
  - `evidence/KetQua_Luu.png`
  - `evidence/KetQua_Xoa.png`
- Cập nhật lại cột **Kết quả quan sát** và **Kết luận** trong [TRA_LOI.md](./TRA_LOI.md) sau khi chạy thử thực tế.
