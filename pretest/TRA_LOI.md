# Pre-test E1 · React Native — Câu trả lời chi tiết

## PHẦN 01 / 04 · Phân tích yêu cầu

### 1.1. Xác định dữ liệu đầu vào và những kết quả giao diện cần hiển thị
- **Dữ liệu đầu vào:**
  - Chuỗi ký tự do người dùng nhập vào ô nhập nội dung (`TextInput`).
  - Sự kiện tương tác từ người dùng khi nhấn nút **Lưu** hoặc nút **Xóa**.
- **Kết quả giao diện cần hiển thị:**
  - Tiêu đề ứng dụng: `Ghi nhớ nhanh`.
  - Ô nhập liệu `TextInput`, nút **Lưu**, nút **Xóa**.
  - Vùng hiển thị kết quả (`Text`):
    - Khi mới mở ứng dụng hoặc sau khi nhấn **Xóa**: hiển thị `"Chưa lưu nội dung"`.
    - Khi nhấn **Lưu** với nội dung hợp lệ: hiển thị `"Nội dung đã lưu: <giá trị>"` (đã loại bỏ khoảng trắng đầu/cuối).
    - Khi nhấn **Lưu** với chuỗi rỗng hoặc toàn khoảng trắng: giữ nguyên kết quả đã hiển thị trước đó, không ghi đè.

### 1.2. Nêu ít nhất hai giá trị state cần quản lý và vai trò của mỗi state
1. **`inputText` (giá trị khởi tạo `""`):**
   - Vai trò: Lưu trữ nội dung hiện tại đang có trong ô `TextInput`. Giá trị này thay đổi liên tục khi người dùng gõ qua `onChangeText` và được đặt lại về `""` khi nhấn nút **Xóa**.
2. **`savedText` (giá trị khởi tạo `""`):**
   - Vai trò: Lưu trữ giá trị hợp lệ đã được người dùng xác nhận lưu (sau khi `.trim()`). State này quyết định nội dung vùng kết quả hiển thị (`"Chưa lưu nội dung"` nếu rỗng, hoặc `"Nội dung đã lưu: <savedText>"` nếu có dữ liệu).

### 1.3. Mô tả luồng xử lý khi nhập, nhấn Lưu và nhấn Xóa
- **Khi nhập:** Người dùng nhập văn bản vào `TextInput` -> sự kiện `onChangeText` kích hoạt và gọi `setInputText` để cập nhật giá trị mới vào state `inputText`.
- **Khi nhấn Lưu:**
  1. Lấy `inputText` và dùng `.trim()` để loại bỏ khoảng trắng ở đầu và cuối chuỗi.
  2. Kiểm tra điều kiện: nếu chuỗi sau khi `.trim()` khác rỗng (`trimmedText !== ""`), gọi `setSavedText(trimmedText)` để cập nhật vùng kết quả thành `"Nội dung đã lưu: <giá trị>"`.
  3. Nếu chuỗi sau khi `.trim()` là rỗng, dừng xử lý (`return`), không cập nhật `savedText` để giữ nguyên kết quả cũ.
- **Khi nhấn Xóa:**
  1. Gọi `setInputText('')` để làm trống ô nhập liệu.
  2. Gọi `setSavedText('')` để đưa vùng kết quả trở về trạng thái ban đầu `"Chưa lưu nội dung"`.

### 1.4. Chỉ ra một tình huống đầu vào không hợp lệ và cách xử lý
- **Tình huống đầu vào không hợp lệ:** Người dùng không nhập gì (`""`) hoặc chỉ nhập các ký tự khoảng trắng (`"   "`) rồi nhấn nút **Lưu**.
- **Cách xử lý:** Trước khi lưu, gọi `const trimmedText = inputText.trim();` và kiểm tra `if (trimmedText === '') return;`. Nếu chuỗi sau khi cắt khoảng trắng bị rỗng thì thoát khỏi hàm, không gọi `setSavedText`, giúp kết quả hợp lệ trước đó không bị ghi đè.

---

## PHẦN 03 / 04 · Phát hiện và sửa lỗi

### 3.1. Xác định dòng có lỗi
- **Dòng 6:** `<Button title="Tăng" onPress={increase()} />` (lỗi tại biểu thức `onPress={increase()}`).

### 3.2. Giải thích hiện tượng có thể xảy ra và nguyên nhân
- **Nguyên nhân:** Prop `onPress` của `Button` yêu cầu truyền vào một **tham chiếu hàm** (function reference / callback) để React Native chỉ gọi khi người dùng nhấn nút. Tuy nhiên, đoạn mã lại viết `increase()` có dấu ngoặc tròn `()`, khiến hàm bị **gọi thực thi ngay lập tức** trong quá trình component render.
- **Hiện tượng có thể xảy ra:**
  1. Ngay khi component render lần đầu, `increase()` tự động chạy và gọi `setCount(count + 1)`.
  2. Việc gọi `setCount` làm state thay đổi và kích hoạt component re-render lại. Trong lần re-render tiếp theo, `increase()` lại tiếp tục bị gọi -> tạo thành **vòng lặp render vô hạn (infinite re-render loop)** và ứng dụng sẽ báo lỗi (`Too many re-renders`) hoặc bị treo.
  3. Giá trị trả về của `increase()` là `undefined`, nên khi người dùng thực sự nhấn nút `"Tăng"`, `onPress` không có hàm callback hợp lệ để xử lý.

### 3.3. Viết cách sửa đúng (chỉ phần cần sửa)
```jsx
<Button title="Tăng" onPress={increase} />
