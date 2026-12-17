<div align="center">

# 👤 BÀI TẬP 4: ỨNG DỤNG HỒ SƠ CÁ NHÂN (`ProfileApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-ProfileApp-10B981?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 3: Sử dụng các API (Application Programming Interface) · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai03 → Bt04`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `ProfileApp`)

* **Link Expo Snack (`ProfileApp`):** `https://snack.expo.dev/@tranvu1111/profileapp` *(Cập nhật đúng URL Snack sau khi bấm Save với tên **`ProfileApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & CÁC COMPONENT

Ứng dụng sử dụng **`@react-native-async-storage/async-storage`** (`AsyncStorage.getItem`, `AsyncStorage.setItem`, `AsyncStorage.removeItem`) để lưu trữ bền vững thông tin **mã sinh viên, họ tên, lớp, email, sở thích**, tự động đọc lại khi mở ứng dụng, kiểm tra dữ liệu bắt buộc trước khi lưu và xác nhận trước khi xóa:

```text
Bai03/Bt04/
├── App.js                           # Load/Save/Update/Delete qua AsyncStorage & hộp thoại xác nhận xóa
├── app.json & package.json          # Cấu hình Expo (name: ProfileApp, AsyncStorage 1.23.1, Expo SDK 52)
├── styles/
│   └── profileStyles.js             # External StyleSheet (Platform.select, Form error states, Profile Card)
├── components/
│   ├── Header.js                    # Thanh tiêu đề ProfileApp + pill trạng thái Đã lưu / Chưa có hồ sơ
│   ├── ProfileForm.js               # Form nhập 5 trường bắt buộc + kiểm tra lỗi & nút Lưu / Cập nhật
│   ├── ProfileSummaryCard.js        # Thẻ hiển thị hồ sơ đọc từ AsyncStorage + nút Nạp vào form / Xóa hồ sơ
│   └── WebConfirmModal.js           # Modal xác nhận trước khi xóa trên Web (giữ Alert.alert trên iOS/Android)
└── images/
    └── giao-dien-profileapp.png     # Ảnh so sánh giao diện trước/sau, kiểm tra bắt buộc & thẻ hồ sơ
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện ProfileApp trước và sau khi tách component và kiểm tra AsyncStorage](images/giao-dien-profileapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Component `ProfileForm.js` — Form 5 trường & Hiển thị lỗi bắt buộc
* **Trước:** Các ô nhập liệu đơn giản không có dấu `*` bắt buộc, không đổi màu viền khi bỏ trống hay nhập sai định dạng email.
* **Sau:** Hiển thị nhãn có dấu `*` bắt buộc, đổi viền đỏ (`styles.inputError`) kèm dòng thông báo lỗi riêng dưới từng trường (`! Vui lòng nhập tên lớp.`), tự động chuyển nút chính giữa **`✓ Lưu hồ sơ`** và **`✓ Cập nhật hồ sơ`**.

```jsx
// components/ProfileForm.js
<TextInput
  style={[
    styles.input,
    field.multiline && styles.inputMultiline,
    hasError && styles.inputError,
  ]}
  value={formData[field.key]}
  onChangeText={(text) => onChangeField(field.key, text)}
  placeholder={field.placeholder}
  placeholderTextColor="#94A3B8"
/>

{hasError ? (
  <Text style={styles.fieldErrorText}>! {errors[field.key]}</Text>
) : null}
```

---

### 4.2. Tự động đọc, lưu & cập nhật bằng `AsyncStorage` trong `App.js`
* **Thay đổi:** Khi mở ứng dụng, `useEffect` gọi **`AsyncStorage.getItem(STORAGE_KEY)`** để tự động khôi phục và hiển thị hồ sơ đã lưu; khi nhấn Lưu/Cập nhật, hàm `validateForm()` kiểm tra 5 trường bắt buộc và định dạng email trước khi gọi **`AsyncStorage.setItem`**.

```javascript
// App.js — Tự động đọc hồ sơ khi mở lại ứng dụng
useEffect(() => {
  const loadProfile = async () => {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      setSavedProfile(parsed);
      setFormData({
        studentId: parsed.studentId || '',
        fullName: parsed.fullName || '',
        className: parsed.className || '',
        email: parsed.email || '',
        hobbies: parsed.hobbies || '',
      });
    }
    setIsLoading(false);
  };
  loadProfile();
}, []);
```

---

### 4.3. Component `ProfileSummaryCard.js` & Hộp thoại xác nhận trước khi xóa
* **Trước:** Không có thẻ hiển thị dữ liệu đã lưu và bấm xóa sẽ xóa ngay lập tức.
* **Sau:** Hiển thị thẻ hồ sơ hoàn chỉnh gồm avatar chữ viết tắt, đầy đủ 5 trường thông tin, thời gian cập nhật, nút **`✎ Nạp vào form sửa`** và nút **`✕ Xóa hồ sơ`** kích hoạt hộp thoại xác nhận (`Alert.alert` trên mobile / `WebConfirmModal` trên Web) trước khi gọi `AsyncStorage.removeItem(STORAGE_KEY)`.

```javascript
// App.js — Xác nhận trước khi xóa khỏi AsyncStorage
const handleRequestDelete = () => {
  if (Platform.OS === 'web') {
    setConfirmVisible(true);
    return;
  }

  Alert.alert(
    'Xác nhận xóa hồ sơ',
    'Bạn có chắc chắn muốn xóa hồ sơ cá nhân đã lưu trong AsyncStorage? Thao tác này không thể hoàn tác.',
    [
      { text: 'Hủy bỏ', style: 'cancel' },
      { text: 'Xóa hồ sơ', style: 'destructive', onPress: performDeleteProfile },
    ],
    { cancelable: true }
  );
};
```

---

### 4.4. Component `Header.js` & `styles/profileStyles.js`
* **Thay đổi:** Thanh tiêu đề `ProfileApp` nền `#0F172A` bo góc đáy `26px`, badge **`ASYNC STORAGE`** xoay `-2deg`, pill trạng thái **`Đã lưu hồ sơ`** / **`Chưa có hồ sơ`**, kết hợp `Platform.select` cho bóng đổ và font chữ đa nền tảng.
