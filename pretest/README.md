# Pre-test E1 · React Native — Ghi nhớ nhanh

## 1. Thông tin bài thực hành
- **Mã sinh viên / Họ và tên:** [Điền mã sinh viên ẩn danh của bạn, ví dụ: SV001]
- **Mã lớp:** [Điền mã lớp của bạn, ví dụ: CNTT-K...]
- **Ngày thực hiện:** 10/12/2026
- **Môi trường phát triển:** Expo Snack
- **Ngôn ngữ:** JavaScript
- **Loại ứng dụng:** React Native

---

## 2. Tổng quan ứng dụng
**Ghi nhớ nhanh** là ứng dụng hỗ trợ người dùng nhập và lưu trữ nội dung văn bản đơn giản. Ứng dụng sử dụng **state** (`useState`) để quản lý dữ liệu và tự động cập nhật giao diện khi có thay đổi.

**Các chức năng chính:**
- Nhập nội dung văn bản thông qua `TextInput`.
- Theo dõi và cập nhật dữ liệu nhập theo thao tác người dùng.
- Lưu nội dung sau khi loại bỏ khoảng trắng ở đầu và cuối (`.trim()`).
- Kiểm tra dữ liệu, không cho phép lưu nếu nội dung rỗng hoặc chỉ chứa khoảng trắng.
- Giữ nguyên kết quả cũ (không ghi đè) khi dữ liệu nhập không hợp lệ.
- Xóa nội dung ô nhập và khôi phục trạng thái ban đầu `"Chưa lưu nội dung"`.

---

## 3. Công nghệ và thành phần sử dụng

| Công nghệ / Thành phần | Vai trò / Chức năng |
| :--- | :--- |
| `React Native` | Xây dựng giao diện ứng dụng |
| `JavaScript` | Xử lý logic chương trình |
| `Expo Snack` | Môi trường chạy và kiểm thử ứng dụng |
| `useState` | Quản lý dữ liệu trạng thái (`inputText`, `savedText`) |
| `TextInput` | Ô nhập nội dung văn bản |
| `TouchableOpacity` | Thực hiện thao tác **Lưu** và **Xóa** |
| `Text` | Hiển thị tiêu đề, nhãn nút và kết quả |
| `View` | Tổ chức bố cục giao diện |

---

## 4. Cấu trúc thư mục dự án

```text
react-native-pretest/
├── App.js
├── README.md
├── TRA_LOI.md
└── evidence/
    ├── KetQua_Luu.png
    └── KetQua_Xoa.png
```

**Mô tả tệp:**
- `App.js`: Chứa mã nguồn chính của ứng dụng.
- `README.md`: Giới thiệu và hướng dẫn sử dụng, chạy dự án.
- `TRA_LOI.md`: Trình bày nội dung phân tích, sửa lỗi và kiểm thử trả lời câu hỏi.
- `evidence/`: Lưu trữ hình ảnh minh chứng kết quả thực hiện.

---

## 5. Cách khởi động chương trình

### Bước 1: Truy cập Expo Snack
Mở trình duyệt web và truy cập: `https://snack.expo.dev/`

### Bước 2: Nhập mã nguồn
- Mở tệp `App.js` trên Expo Snack.
- Sao chép mã nguồn đã hoàn thiện từ `App.js` vào trình chỉnh sửa.
- Kiểm tra việc sử dụng đầy đủ các thành phần (`useState`, `View`, `Text`, `TextInput`, `TouchableOpacity`, `StyleSheet`, `Keyboard`).

### Bước 3: Khởi chạy ứng dụng
- Chọn thiết bị xem trước trên Expo Snack (**Web**, **Android** hoặc **iOS**).
- Chờ hệ thống biên dịch và tải ứng dụng.
- Kiểm tra hiển thị giao diện ban đầu (`"Chưa lưu nội dung"`).

### Bước 4: Thử nghiệm chức năng
- Nhập một đoạn văn bản bất kỳ (ví dụ `"  Hoc React Native  "`), nhấn **Lưu** để kiểm tra kết quả.
- Thử lưu nội dung rỗng hoặc chỉ chứa khoảng trắng (`"   "`).
- Nhấn **Xóa** để kiểm tra khả năng khôi phục trạng thái ban đầu.

---

## 6. Minh chứng kết quả chạy thử

### Kết quả sau khi nhấn Lưu
![Kết quả Lưu](evidence/KetQua_Luu.png)

### Kết quả sau khi nhấn Xóa
![Kết quả Xóa](evidence/KetQua_Xoa.png)
