# Bài kiểm tra · React Native — Câu trả lời

## THÔNG TIN BÀI LÀM
- **Tên sinh viên:** TRẦN HUỲNH VŨ
- **Mã sinh viên:** CDCNTT18B33
- **Ngày thực hiện:** 12/12/2026
- **Mã lớp:** CDCNTT18B
- **Môi trường lập trình:** Expo Snack

---

## PHẦN 01 / 04 · Phân tích yêu cầu

### 1.1. Xác định dữ liệu đầu vào và những kết quả giao diện cần hiển thị
- **Dữ liệu đầu vào:**
  - Chuỗi văn bản do người dùng nhập vào ô nhập nội dung (`TextInput`).
  - Thao tác nhấn nút **Lưu** hoặc nút **Xóa**.
- **Kết quả giao diện cần hiển thị:**
  - Tiêu đề ứng dụng: `Ghi nhớ nhanh`.
  - Ô nhập liệu `TextInput`, nút **Lưu**, nút **Xóa**.
  - Vùng hiển thị kết quả (`Text`):
    - Khi mới mở ứng dụng hoặc sau khi nhấn **Xóa**: `"Chưa lưu nội dung"`.
    - Khi nhấn **Lưu** với chuỗi hợp lệ: `"Nội dung đã lưu: <giá trị>"` (đã loại bỏ khoảng trắng đầu và cuối).
    - Khi nhấn **Lưu** với chuỗi rỗng hoặc chỉ toàn khoảng trắng: giữ nguyên kết quả đã lưu trước đó, không ghi đè.

### 1.2. Nêu ít nhất hai giá trị state cần quản lý và vai trò của mỗi state
1. **`inputText` (giá trị khởi tạo `""`):**
   - Lưu nội dung hiện tại đang có trong ô `TextInput`. State này cập nhật liên tục qua `onChangeText` khi người dùng nhập và được đặt lại về `""` khi nhấn nút **Xóa**.
2. **`savedText` (giá trị khởi tạo `""`):**
   - Lưu nội dung hợp lệ đã được người dùng lưu (sau khi `.trim()`). State này quyết định nội dung vùng hiển thị kết quả (`"Chưa lưu nội dung"` nếu rỗng, hoặc `"Nội dung đã lưu: <savedText>"` nếu có dữ liệu).

### 1.3. Mô tả luồng xử lý khi nhập, nhấn Lưu và nhấn Xóa
- **Khi nhập:** Người dùng gõ vào `TextInput`, sự kiện `onChangeText` gọi `setInputText` để cập nhật giá trị mới vào state `inputText`.
- **Khi nhấn Lưu:**
  1. Lấy `inputText.trim()` để loại bỏ khoảng trắng ở đầu và cuối chuỗi.
  2. Nếu chuỗi sau khi `.trim()` khác rỗng (`!== ""`), gọi `setSavedText(trimmedText)` để hiển thị `"Nội dung đã lưu: <giá trị>"`.
  3. Nếu chuỗi sau khi `.trim()` rỗng, dừng hàm (`return`), không cập nhật `savedText` để giữ nguyên kết quả cũ.
- **Khi nhấn Xóa:**
  1. Gọi `setInputText('')` để làm trống ô nhập liệu.
  2. Gọi `setSavedText('')` để đưa vùng kết quả trở về trạng thái ban đầu `"Chưa lưu nội dung"`.

### 1.4. Chỉ ra một tình huống đầu vào không hợp lệ và cách xử lý
- **Tình huống:** Người dùng không nhập gì (`""`) hoặc chỉ nhập các ký tự khoảng trắng (`"   "`) rồi nhấn nút **Lưu**.
- **Cách xử lý:** Dùng `const trimmedText = inputText.trim();` và kiểm tra `if (trimmedText === '') return;`. Nếu chuỗi sau khi cắt khoảng trắng bị rỗng thì thoát hàm, không gọi `setSavedText`, đảm bảo kết quả cũ không bị ghi đè.

---

## PHẦN 02 / 04 · Lập trình ứng dụng

- **Tệp mã nguồn:** `App.js`
- **Link Expo Snack (tùy chọn):** [Dán link Expo Snack của bạn tại đây nếu có]
- **Ghi chú triển khai (tùy chọn):**
  - Ứng dụng chạy trên Expo Snack (hoặc Expo cục bộ), không cần API, đăng nhập hay cơ sở dữ liệu.
  - Đã đáp ứng đầy đủ các yêu cầu: tiêu đề `Ghi nhớ nhanh`, `TextInput`, nút `Lưu`, nút `Xóa`, `Text` hiển thị kết quả và xử lý chuẩn dữ liệu đầu vào.

---

## PHẦN 03 / 04 · Phát hiện và sửa lỗi

### 3.1. Xác định dòng có lỗi
- **Dòng 6:** `<Button title="Tăng" onPress={increase()} />` (lỗi tại biểu thức `onPress={increase()}`).

### 3.2. Giải thích hiện tượng có thể xảy ra và nguyên nhân
- **Nguyên nhân:** Prop `onPress` yêu cầu truyền vào một **tham chiếu hàm** (callback), nhưng đoạn mã lại viết `increase()` có dấu ngoặc tròn `()`, khiến hàm bị **gọi thực thi ngay lập tức** trong quá trình component render.
- **Hiện tượng có thể xảy ra:**
  1. Ngay khi component render lần đầu, `increase()` tự động chạy và gọi `setCount(count + 1)`.
  2. State thay đổi làm component re-render liên tục, mỗi lần re-render lại gọi tiếp `increase()`, gây ra **vòng lặp render vô hạn (infinite re-render loop)** và ứng dụng báo lỗi (`Too many re-renders`) hoặc bị treo.
  3. Ngoài ra, `increase()` trả về `undefined`, nên khi người dùng bấm nút `"Tăng"`, `onPress` không có hàm xử lý hợp lệ.

### 3.3. Viết cách sửa đúng (chỉ phần cần sửa)
```jsx
<Button title="Tăng" onPress={increase} />
```
*(Bỏ dấu ngoặc tròn `()` để truyền tham chiếu hàm `increase` cho `onPress`, đảm bảo hàm chỉ chạy khi người dùng nhấn nút.)*

---

## PHẦN 04 / 04 · Kiểm thử và giải thích

### T1 · Dữ liệu hợp lệ
- **Dữ liệu / trạng thái ban đầu:** Ứng dụng mới mở, ô nhập rỗng (`""`), vùng kết quả hiển thị `"Chưa lưu nội dung"`.
- **Hành động thực hiện:** Nhập chuỗi hợp lệ (ví dụ `"cdcntt18b"` như trong ảnh minh chứng, hoặc `"  Hoc React Native  "`) vào ô nhập và nhấn nút **Lưu**.
- **Kết quả mong đợi:** Vùng kết quả hiển thị `"Nội dung đã lưu: <giá trị>"` (đã loại bỏ khoảng trắng đầu và cuối).
- **Kết quả quan sát:** Trong ảnh minh chứng khi nhập `"cdcntt18b"` và nhấn **Lưu**, vùng kết quả hiển thị đúng `"Nội dung đã lưu: cdcntt18b"`. *(Chưa có ảnh chụp riêng cho trường hợp có khoảng trắng đầu/cuối.)*
- **Kết luận:** Đạt (đối với chuỗi hợp lệ `"cdcntt18b"`)

### T2 · Chuỗi rỗng
- **Dữ liệu / trạng thái ban đầu:** Vùng kết quả đang hiển thị `"Nội dung đã lưu: cdcntt18b"`, ô nhập đang rỗng (`""`).
- **Hành động thực hiện:** Không nhập gì vào ô nhập và nhấn nút **Lưu**.
- **Kết quả mong đợi:** Không ghi đè kết quả cũ; vùng kết quả vẫn hiển thị `"Nội dung đã lưu: cdcntt18b"`.
- **Kết quả quan sát:** Chưa kiểm chứng *(chưa có ảnh chụp riêng cho ca này)*
- **Kết luận:** Chưa kiểm chứng

### T3 · Chuỗi chỉ có khoảng trắng
- **Dữ liệu / trạng thái ban đầu:** Vùng kết quả đang hiển thị `"Nội dung đã lưu: cdcntt18b"`.
- **Hành động thực hiện:** Nhập chuỗi `"     "` (toàn khoảng trắng) vào ô nhập và nhấn nút **Lưu**.
- **Kết quả mong đợi:** Không ghi đè kết quả cũ; vùng kết quả vẫn giữ nguyên `"Nội dung đã lưu: cdcntt18b"`.
- **Kết quả quan sát:** Chưa kiểm chứng *(chưa có ảnh chụp riêng cho ca này)*
- **Kết luận:** Chưa kiểm chứng

### T4 · Thao tác Xóa
- **Dữ liệu / trạng thái ban đầu:** Ô nhập đang có nội dung `"cdcntt18b"` và vùng kết quả đang hiển thị `"Nội dung đã lưu: cdcntt18b"`.
- **Hành động thực hiện:** Nhấn nút **Xóa**.
- **Kết quả mong đợi:** Ô nhập bị làm rỗng (`""`) và vùng kết quả trở về `"Chưa lưu nội dung"`.
- **Kết quả quan sát:** Trong ảnh minh chứng sau khi nhấn **Xóa**, ô nhập trở về trống (hiện placeholder `"Nhập nội dung cần lưu..."`) và vùng kết quả hiển thị `"Chưa lưu nội dung"`.
- **Kết luận:** Đạt

---

## MINH CHỨNG KẾT QUẢ CHẠY THỬ

### Kết quả sau khi nhấn Lưu (T1)
![Kết quả Lưu](1796865633170_332827545643105187_4966533271515007441_c27b8526cb78a689c7aadcb3497f54ae.jpg)

### Kết quả sau khi nhấn Xóa (T4)
![Kết quả Xóa](1796865691528_332827545643105187_4966533271515007441_ba803db3ebb692755bf5fafbdcf63317.jpg)
