# BÀI KIỂM TRA THỬ REACT NATIVE — "GHI NHỚ NHANH"

- **Họ và tên:** Trần Huỳnh Vũ
- **MSSV:** CD-CNTT18B33
- **Lớp:** CĐ-CNTT18B
- **Thư mục bài làm:** `C:\vu2222\bài kiểm tra`

---

## Phần 01 / 04 — Phân tích yêu cầu (20 điểm)

### 1.1. Xác định dữ liệu đầu vào và những kết quả giao diện cần hiển thị

- **Dữ liệu đầu vào (Input):**
  - Chuỗi văn bản do người dùng nhập vào ô `TextInput` (có thể hợp lệ, có khoảng trắng ở đầu/cuối, chuỗi rỗng `""`, hoặc chuỗi chỉ chứa toàn khoảng trắng).
  - Sự kiện thao tác của người dùng từ hai nút bấm: nhấn **Lưu** và nhấn **Xóa**.
- **Kết quả giao diện cần hiển thị (Output):**
  - Tiêu đề ứng dụng: **“Ghi nhớ nhanh”**.
  - Ô nhập nội dung (`TextInput`) luôn phản ánh giá trị người dùng đang nhập theo thời gian thực.
  - Hai nút tương tác: **“Lưu”** và **“Xóa”**.
  - Vùng hiển thị kết quả (`Text`):
    - Trạng thái ban đầu hoặc sau khi nhấn **Xóa**: `Chưa lưu nội dung`.
    - Sau khi nhấn **Lưu** với nội dung hợp lệ: `Nội dung đã lưu: <giá trị>` (trong đó `<giá trị>` là chuỗi đã được loại khoảng trắng ở đầu và cuối bằng `.trim()`).
    - Khi nhấn **Lưu** với chuỗi rỗng hoặc chỉ toàn khoảng trắng: giữ nguyên kết quả đã hiển thị trước đó (không ghi đè).
  - Dòng cảnh báo ngắn (tùy chọn bổ trợ) khi nhấn **Lưu** với dữ liệu không hợp lệ: `"Vui lòng nhập nội dung hợp lệ. Kết quả cũ được giữ nguyên."` (hiển thị tách biệt, không làm thay đổi vùng kết quả).

### 1.2. Nêu ít nhất hai giá trị state cần quản lý và vai trò của mỗi state

1. `inputText` (kiểu `string`, giá trị khởi tạo `""`):
   - **Vai trò:** Quản lý nội dung hiện tại trong ô `TextInput` (controlled component). Mỗi khi người dùng gõ hoặc xóa ký tự, `onChangeText` cập nhật `inputText` để giao diện và dữ liệu luôn đồng bộ.
2. `savedText` (kiểu `string`, giá trị khởi tạo `""`):
   - **Vai trò:** Lưu trữ nội dung hợp lệ cuối cùng (đã qua `.trim()`) sau khi người dùng nhấn nút **Lưu**. Dùng để quyết định nội dung hiển thị ở vùng kết quả: nếu rỗng hiển thị `"Chưa lưu nội dung"`, ngược lại hiển thị `` `Nội dung đã lưu: ${savedText}` ``.
3. `feedback` (kiểu `string`, giá trị khởi tạo `""` — state bổ trợ):
   - **Vai trò:** Lưu thông báo lỗi/cảnh báo ngắn khi người dùng bấm **Lưu** với nội dung rỗng hoặc toàn khoảng trắng, và tự động xóa thông báo khi người dùng nhập lại, lưu hợp lệ hoặc nhấn **Xóa**.

### 1.3. Mô tả luồng xử lý khi nhập, nhấn Lưu và nhấn Xóa

- **Khi nhập nội dung vào `TextInput`:**
  1. Sự kiện `onChangeText(text)` được kích hoạt.
  2. Gọi `setInputText(text)` để cập nhật state `inputText` theo đúng chuỗi người dùng vừa nhập.
  3. Nếu đang có thông báo cảnh báo (`feedback !== ""`), gọi `setFeedback("")` để xóa cảnh báo.
  4. Component render lại, ô `TextInput` hiển thị giá trị mới.
- **Khi nhấn nút `Lưu` (`handleSave`):**
  1. Lấy giá trị `inputText` và loại bỏ khoảng trắng đầu/cuối: `const trimmedText = inputText.trim();`.
  2. Kiểm tra điều kiện: nếu `trimmedText === ""` (chuỗi rỗng hoặc chỉ toàn khoảng trắng) → **không** gọi `setSavedText`, giữ nguyên kết quả cũ và cập nhật `setFeedback("Vui lòng nhập nội dung hợp lệ. Kết quả cũ được giữ nguyên.")`, sau đó kết thúc hàm (`return`).
  3. Nếu `trimmedText !== ""` → gọi `setSavedText(trimmedText)`, xóa cảnh báo (`setFeedback("")`) và ẩn bàn phím (`Keyboard.dismiss()`).
  4. Component render lại, vùng kết quả hiển thị: `Nội dung đã lưu: <trimmedText>`.
- **Khi nhấn nút `Xóa` (`handleClear`):**
  1. Gọi `setInputText("")` để làm rỗng ô nhập.
  2. Gọi `setSavedText("")` để xóa nội dung đã lưu.
  3. Gọi `setFeedback("")` để xóa thông báo cảnh báo (nếu có) và gọi `Keyboard.dismiss()`.
  4. Component render lại, ô nhập rỗng và vùng kết quả trở về `"Chưa lưu nội dung"`.

### 1.4. Chỉ ra một tình huống đầu vào không hợp lệ và cách xử lý

- **Tình huống không hợp lệ:** Người dùng nhập một chuỗi chỉ toàn khoảng trắng (ví dụ `"     "` hoặc chỉ nhấn phím cách/tab/xuống dòng) rồi bấm nút **Lưu**, trong khi trước đó ứng dụng đã lưu giá trị `"Học React Native"`.
- **Cách xử lý:** Trong hàm `handleSave`, gọi `const trimmedText = inputText.trim();`. Do chuỗi chỉ có khoảng trắng nên `trimmedText` trở thành `""`. Ứng dụng kiểm tra `if (trimmedText === '')` → không gọi `setSavedText`, giữ nguyên kết quả cũ là `"Nội dung đã lưu: Học React Native"` (hoặc `"Chưa lưu nội dung"` nếu chưa từng lưu), đồng thời hiển thị dòng thông báo cảnh báo ngắn để người dùng biết dữ liệu chưa hợp lệ.

---

## Phần 02 / 04 — Lập trình ứng dụng (35 điểm)

- **Mã nguồn:** Đã lưu tại [App.js](./App.js) (tệp độc lập, chỉ sử dụng `react` và `react-native`, có thể dán trực tiếp vào Expo Snack hoặc chạy bằng Expo cục bộ).
- **Link Expo Snack (tùy chọn):** *(Chưa tạo — bổ sung link `https://snack.expo.dev/...` sau khi dán và lưu mã trên Expo Snack)*
- **Ghi chú triển khai:**
  - Ứng dụng đáp ứng đầy đủ các yêu cầu chức năng: tiêu đề `"Ghi nhớ nhanh"`, `TextInput` có kiểm soát state, nút `"Lưu"`, nút `"Xóa"`, `Text` hiển thị `"Chưa lưu nội dung"` hoặc `"Nội dung đã lưu: <giá trị>"`, cắt khoảng trắng đầu/cuối bằng `.trim()`, không ghi đè kết quả cũ khi nội dung rỗng hoặc toàn khoảng trắng.
  - Không dùng API, đăng nhập hay cơ sở dữ liệu; không cần cài thư viện bên thứ ba ngoài `react` và `react-native`.
  - Môi trường hiện tại chưa cài `node_modules` / chưa chạy Expo Go hay Expo Snack nên chưa có ảnh chụp màn hình chạy thử trong thư mục `evidence/`.

---

## Phần 03 / 04 — Phát hiện và sửa lỗi (25 điểm)

Đoạn mã cần phân tích:

```jsx
const [count, setCount] = useState(0);
const increase = () => setCount(count + 1);
return (
  <View>
    <Text>{count}</Text>
    <Button title="Tăng" onPress={increase()} />
  </View>
);
```

*(Ghi chú: Phần trả lời này dựa trên phân tích tĩnh mã nguồn, chưa chạy trực tiếp đoạn mã trên.)*

### 3.1. Xác định dòng có lỗi

Dòng có lỗi là:

```jsx
<Button title="Tăng" onPress={increase()} />
```

Cụ thể là biểu thức `onPress={increase()}`.

### 3.2. Giải thích hiện tượng có thể xảy ra và nguyên nhân

- **Nguyên nhân:** Việc viết kèm cặp dấu ngoặc tròn `()` khiến hàm `increase()` bị **gọi thực thi ngay trong quá trình render**, thay vì truyền tham chiếu hàm cho prop `onPress` để chờ người dùng bấm nút.
- **Hiện tượng có thể xảy ra:**
  1. Ngay khi component render, `increase()` lập tức chạy và gọi `setCount(count + 1)`.
  2. State `count` thay đổi khiến React re-render lại component.
  3. Trong lần render mới, `increase()` lại tiếp tục bị gọi ngay lập tức → tạo thành **vòng lặp render vô hạn**.
  4. React / React Native sẽ dừng và báo lỗi *"Too many re-renders. React limits the number of renders to prevent an infinite loop."* (hoặc ứng dụng bị treo/crash).
  5. Ngoài ra, `setCount(...)` trả về `undefined`, nên `onPress` thực chất nhận `undefined` chứ không phải một hàm xử lý sự kiện.

### 3.3. Viết cách sửa đúng (chỉ phần cần sửa)

```jsx
<Button title="Tăng" onPress={increase} />
```

- **Giải thích ngắn:** Bỏ dấu `()` để truyền tham chiếu hàm `increase` vào prop `onPress`. Khi đó hàm chỉ được thực thi mỗi khi người dùng nhấn nút **“Tăng”**.
- *(Ghi chú bổ sung tùy chọn)*: Nếu muốn tránh đọc giá trị `count` cũ khi có nhiều cập nhật liên tiếp, có thể đổi hàm `increase` thành `const increase = () => setCount((prev) => prev + 1);` và vẫn truyền `onPress={increase}`.

---

## Phần 04 / 04 — Kiểm thử và giải thích (20 điểm)

*(Trạng thái thực thi: Chưa chạy ứng dụng trên Expo Snack / Expo Go / máy ảo, nên cột **Kết quả quan sát** được ghi trung thực là **Chưa kiểm chứng** và chưa kết luận Đạt/Không đạt. Sau khi chạy thử trên Expo, vui lòng cập nhật lại kết quả quan sát, kết luận và bổ sung ảnh vào `evidence/`.)*

### T1 · Dữ liệu hợp lệ

- **Dữ liệu / trạng thái ban đầu:** Ứng dụng vừa mở; ô nhập trống (`""`), vùng kết quả hiển thị `"Chưa lưu nội dung"`.
- **Hành động thực hiện:** Nhập chuỗi `"  Học React Native  "` (có khoảng trắng ở đầu và cuối) vào ô `TextInput`, sau đó nhấn nút **Lưu**.
- **Kết quả mong đợi:** Vùng kết quả cập nhật thành `"Nội dung đã lưu: Học React Native"` (đã loại bỏ khoảng trắng ở đầu và cuối), không hiện thông báo lỗi.
- **Kết quả quan sát:** Chưa kiểm chứng
- **Kết luận:** Chưa kiểm chứng (cần chọn lại sau khi chạy trên Expo)

### T2 · Chuỗi rỗng

- **Dữ liệu / trạng thái ban đầu:** Trước đó đã lưu thành công `"Học React Native"` nên vùng kết quả đang hiển thị `"Nội dung đã lưu: Học React Native"`; ô nhập được xóa về chuỗi rỗng `""`.
- **Hành động thực hiện:** Để trống ô `TextInput` (`""`) và nhấn nút **Lưu**.
- **Kết quả mong đợi:** Không ghi đè kết quả cũ; vùng kết quả vẫn giữ nguyên `"Nội dung đã lưu: Học React Native"`. Hiện thông báo cảnh báo ngắn `"Vui lòng nhập nội dung hợp lệ. Kết quả cũ được giữ nguyên."`.
- **Kết quả quan sát:** Chưa kiểm chứng
- **Kết luận:** Chưa kiểm chứng (cần chọn lại sau khi chạy trên Expo)

### T3 · Chuỗi chỉ có khoảng trắng

- **Dữ liệu / trạng thái ban đầu:** Trước đó đã lưu thành công `"Học React Native"` nên vùng kết quả đang hiển thị `"Nội dung đã lưu: Học React Native"`.
- **Hành động thực hiện:** Nhập chuỗi chỉ gồm khoảng trắng `"     "` vào ô `TextInput`, sau đó nhấn nút **Lưu**.
- **Kết quả mong đợi:** Sau khi `.trim()`, chuỗi trở thành `""` nên không ghi đè kết quả cũ; vùng kết quả vẫn hiển thị `"Nội dung đã lưu: Học React Native"`. Hiện thông báo cảnh báo ngắn `"Vui lòng nhập nội dung hợp lệ. Kết quả cũ được giữ nguyên."`.
- **Kết quả quan sát:** Chưa kiểm chứng
- **Kết luận:** Chưa kiểm chứng (cần chọn lại sau khi chạy trên Expo)

### T4 · Thao tác Xóa

- **Dữ liệu / trạng thái ban đầu:** Ô nhập đang chứa văn bản (ví dụ `"Học React Native"`) và vùng kết quả đang hiển thị `"Nội dung đã lưu: Học React Native"`.
- **Hành động thực hiện:** Nhấn nút **Xóa**.
- **Kết quả mong đợi:** Ô `TextInput` trở về rỗng (`""`), thông báo cảnh báo (nếu có) bị xóa, vùng kết quả quay về trạng thái ban đầu `"Chưa lưu nội dung"`.
- **Kết quả quan sát:** Chưa kiểm chứng
- **Kết luận:** Chưa kiểm chứng (cần chọn lại sau khi chạy trên Expo)

---

## Thông tin nộp bài · GitHub

- **Đường link GitHub repository:** *(Cập nhật sau khi tạo repo và push)*
- **Mã commit cuối khi hết giờ (nếu có):** *(Cập nhật sau khi commit)*
- **Checklist:**
  - [x] Đã chuẩn bị `App.js` trong thư mục bài làm.
  - [x] Đã chuẩn bị `TRA_LOI.md` trong thư mục bài làm.
  - [x] Đã chuẩn bị `README.md` hướng dẫn chạy ứng dụng.
  - [ ] Đã kiểm thử thực tế trên Expo và cập nhật kết quả T1–T4 + ảnh `evidence/`.
  - [ ] Đã push mã nguồn và câu trả lời lên repository GitHub.
