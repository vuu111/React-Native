<div align="center">

# 📋 BÀI TẬP 2: ỨNG DỤNG SAO CHÉP VĂN BẢN (`ClipboardApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-ClipboardApp-6366F1?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 3: Sử dụng các API (Application Programming Interface) · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai03 → Bt02`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `ClipboardApp`)

* **Link Expo Snack (`ClipboardApp`):** `https://snack.expo.dev/@tranvu1111/clipboardapp` *(Cập nhật đúng URL Snack sau khi bấm Save với tên **`ClipboardApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & CÁC COMPONENT

Ứng dụng sử dụng **`expo-clipboard`** (`Clipboard.setStringAsync`, `Clipboard.getStringAsync`) kết hợp **`Keyboard.dismiss()`** để sao chép, dán, xóa văn bản, đếm số ký tự theo thời gian thực và kiểm tra trường hợp người dùng chưa nhập nội dung:

```text
Bai03/Bt02/
├── App.js                           # Quản lý state nhập liệu, Clipboard API, Keyboard.dismiss() và kiểm tra rỗng
├── app.json & package.json          # Cấu hình Expo (name: ClipboardApp, Expo SDK 52, expo-clipboard)
├── styles/
│   └── clipboardStyles.js           # External StyleSheet (Platform.select, Card Shadow, Input error state)
├── components/
│   ├── Header.js                    # Thanh tiêu đề ClipboardApp + pill đếm số ký tự đang nhập
│   ├── TextInputCard.js             # Ô nhập văn bản, đếm số ký tự & số từ, banner cảnh báo lỗi khi rỗng
│   ├── ClipboardControls.js         # Bộ 3 nút Sao chép, Dán, Xóa + thanh trạng thái phản hồi
│   └── PastedOutputCard.js          # Khung hiển thị nội dung được dán từ Clipboard & thời gian dán
└── images/
    └── giao-dien-clipboardapp.png   # Ảnh so sánh giao diện trước/sau và trạng thái kiểm tra rỗng
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện ClipboardApp trước và sau khi tách component và tạo kiểu](images/giao-dien-clipboardapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Component `TextInputCard.js` — Ô nhập văn bản, đếm số ký tự & cảnh báo rỗng
* **Trước:** Ô `<TextInput>` đơn giản không có bộ đếm ký tự và không có giao diện báo lỗi khi người dùng bấm **Sao chép** lúc chưa nhập nội dung.
* **Sau:** Hiển thị pill **`{charCount} ký tự`** ở góc phải, đếm số từ bên dưới, đổi viền đỏ (`styles.textInputError`) và hiện banner cảnh báo lỗi khi `errorMsg` khác rỗng.

```jsx
// components/TextInputCard.js
<View style={styles.cardHeaderRow}>
  <Text style={styles.cardTitle}>Nội dung văn bản</Text>
  <View style={[styles.charBadge, charCount === 0 && styles.charBadgeEmpty]}>
    <Text style={[styles.charBadgeText, charCount === 0 && styles.charBadgeTextEmpty]}>
      {charCount} ký tự
    </Text>
  </View>
</View>

<TextInput
  style={[styles.textInput, errorMsg ? styles.textInputError : null]}
  value={value}
  onChangeText={onChangeText}
  placeholder="Nhập nội dung văn bản cần sao chép..."
  placeholderTextColor="#94A3B8"
  multiline
  textAlignVertical="top"
/>

{errorMsg ? (
  <View style={styles.errorBanner}>
    <Text style={styles.errorText}>! {errorMsg}</Text>
  </View>
) : null}
```

---

### 4.2. Component `ClipboardControls.js` — Bộ 3 nút `Sao chép`, `Dán`, `Xóa` & thanh trạng thái
* **Trước:** Ba nút màu xám xếp ngang không phân biệt vai trò.
* **Sau:** Chia đều 3 cột (`flex: 1`) với màu ngữ nghĩa rõ ràng (**Sao chép** `#0EA5E9`, **Dán** `#10B981`, **Xóa** `#EF4444`), đổ bóng `buttonShadow` và thanh `statusBanner` đổi màu theo trạng thái (`info`, `success`, `warn`, `error`).

```jsx
// components/ClipboardControls.js
<View style={styles.controlsRow}>
  <TouchableOpacity style={[styles.actionBtn, styles.copyBtn]} activeOpacity={0.85} onPress={onCopy}>
    <Text style={styles.btnIcon}>✓</Text>
    <Text style={styles.btnLabel}>Sao chép</Text>
  </TouchableOpacity>

  <TouchableOpacity style={[styles.actionBtn, styles.pasteBtn]} activeOpacity={0.85} onPress={onPaste}>
    <Text style={styles.btnIcon}>↓</Text>
    <Text style={styles.btnLabel}>Dán</Text>
  </TouchableOpacity>

  <TouchableOpacity style={[styles.actionBtn, styles.clearBtn]} activeOpacity={0.85} onPress={onClear}>
    <Text style={styles.btnIcon}>✕</Text>
    <Text style={styles.btnLabel}>Xóa</Text>
  </TouchableOpacity>
</View>
```

---

### 4.3. Xử lý `Clipboard` API, `Keyboard.dismiss()` & kiểm tra rỗng trong `App.js`
* **Thay đổi:** Khi nhấn **Sao chép**, ứng dụng tự động gọi **`Keyboard.dismiss()`** để ẩn bàn phím, kiểm tra `inputText.trim()` nếu rỗng thì cảnh báo, ngược lại lưu chuỗi vào Clipboard qua `Clipboard.setStringAsync(inputText)`. Khi nhấn **Dán**, đọc từ `Clipboard.getStringAsync()` và truyền vào `PastedOutputCard`.

```javascript
// App.js
const handleCopy = async () => {
  Keyboard.dismiss();

  if (!inputText.trim()) {
    notifyValidationError(
      'Chưa nhập nội dung',
      'Vui lòng nhập nội dung văn bản trước khi sao chép!'
    );
    return;
  }

  setErrorMsg('');
  fallbackClipboardRef.current = inputText;
  await Clipboard.setStringAsync(inputText);

  setStatusBanner({
    type: 'success',
    text: `✓ Đã sao chép ${inputText.length} ký tự vào Clipboard và tự động ẩn bàn phím.`,
  });
};
```

---

### 4.4. Component `PastedOutputCard.js` — Hiển thị nội dung được dán từ Clipboard
* **Trước:** Chỉ in một đoạn text phẳng bên dưới nút bấm.
* **Sau:** Khung card riêng biệt có viền nhấn `#10B981`, pill đếm số ký tự đã dán, trạng thái nét đứt khi trống và khung nền xanh nhạt `#ECFDF5` kèm nguồn và thời điểm dán khi có dữ liệu.

```jsx
// components/PastedOutputCard.js
<View style={[styles.pastedBox, !hasPasted && styles.pastedBoxEmpty]}>
  {hasPasted ? (
    <>
      <Text style={styles.pastedText}>{pastedText}</Text>
      <View style={styles.pastedMetaRow}>
        <Text style={styles.pastedMetaText}>Nguồn: Clipboard hệ thống</Text>
        <Text style={styles.pastedMetaText}>Lúc {pastedTime}</Text>
      </View>
    </>
  ) : (
    <Text style={styles.pastedPlaceholder}>
      Chưa có nội dung được dán. Nhấn "Sao chép" ở trên rồi nhấn "Dán" để hiển thị nội dung từ Clipboard.
    </Text>
  )}
</View>
```

---

### 4.5. Component `Header.js` & `styles/clipboardStyles.js`
* **Thay đổi:** Thanh tiêu đề `ClipboardApp` nền `#0F172A` bo góc đáy `26px`, badge **`CLIPBOARD API`** xoay `-2deg`, pill hiển thị trực tiếp `{charCount} ký tự` đang nhập, cùng `Platform.select` cho bóng đổ và font chữ đa nền tảng.
