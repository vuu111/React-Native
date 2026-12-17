<div align="center">

# 🔔 BÀI TẬP 1: ỨNG DỤNG XÁC NHẬN THAO TÁC (`AllertApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-AllertApp-0EA5E9?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 3: Sử dụng các API (Application Programming Interface) · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai03 → Bt01`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `AllertApp`)

* **Link Expo Snack (`AllertApp`):** `https://snack.expo.dev/@tranvu1111/allertapp` *(Cập nhật đúng URL Snack sau khi bấm Save với tên **`AllertApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & CÁC COMPONENT

Ứng dụng sử dụng **`Alert` API** (`Alert.alert`) của React Native để xử lý 3 thao tác **Lưu thông tin**, **Xóa dữ liệu**, **Thoát** và hiển thị trực tiếp **kết quả lựa chọn của người dùng** lên giao diện:

```text
Bai03/Bt01/
├── App.js                         # Quản lý state kết quả, nhật ký lựa chọn và gọi Alert.alert()
├── app.json & package.json        # Cấu hình Expo (name: AllertApp, Expo SDK 52)
├── styles/
│   └── alertStyles.js             # External StyleSheet (Platform.select, Card Shadow, Banner, Modal)
├── components/
│   ├── Header.js                  # Thanh tiêu đề AllertApp + badge trạng thái phiên làm việc
│   ├── ActionCard.js              # Bảng điều khiển chứa 3 nút: Lưu thông tin, Xóa dữ liệu, Thoát
│   ├── ResultBox.js               # Khung hiển thị kết quả lựa chọn & nhật ký thao tác
│   └── WebConfirmModal.js         # Modal xác nhận dự phòng cho nền tảng Web (giữ Alert.alert trên iOS/Android)
└── images/
    └── giao-dien-allertapp.png    # Ảnh so sánh giao diện trước/sau và hộp thoại xác nhận
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện AllertApp trước và sau khi tách component và tạo kiểu](images/giao-dien-allertapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Component `Header.js` — Thanh tiêu đề `AllertApp` & Trạng thái phiên làm việc
* **Trước:** Chỉ có dòng `<Text>` tiêu đề đơn sắc trên nền trắng.
* **Sau:** Nền Slate đậm `#0F172A`, bo 2 góc dưới `26px`, gắn badge **`ALERT API`** xoay `-2deg` và pill trạng thái **Phiên đang mở** / **Đã kết thúc phiên** cập nhật động theo `sessionEnded`.

```jsx
// components/Header.js
export default function Header({ sessionEnded }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <View style={styles.brandRow}>
          <Text style={styles.appTitle}>AllertApp</Text>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>ALERT API</Text>
          </View>
        </View>

        <View style={[styles.sessionPill, sessionEnded ? styles.sessionPillEnded : styles.sessionPillActive]}>
          <View style={[styles.sessionDot, { backgroundColor: sessionEnded ? '#FB7185' : '#34D399' }]} />
          <Text style={styles.sessionText}>
            {sessionEnded ? 'Đã kết thúc phiên' : 'Phiên đang mở'}
          </Text>
        </View>
      </View>

      <Text style={styles.headerSubtitle}>Ứng dụng xác nhận thao tác</Text>
    </View>
  );
}
```

---

### 4.2. Component `ActionCard.js` — Bộ 3 nút: `Lưu thông tin`, `Xóa dữ liệu`, `Thoát`
* **Trước:** Ba nút `<Button>` hoặc thẻ phẳng màu xám không có phân biệt trực quan giữa thao tác an toàn, thao tác nguy hiểm và thoát phiên.
* **Sau:** Tách thành component **`ActionCard`** nhận `props` (`onSave`, `onDelete`, `onExit`, `sessionEnded`). Mỗi nút có icon box, tiêu đề, mô tả ngắn, đổ bóng `buttonShadow` và màu ngữ nghĩa riêng (`#10B981` cho **Lưu thông tin**, `#EF4444` cho **Xóa dữ liệu**, `#1E293B` cho **Thoát**).

```jsx
// components/ActionCard.js
<TouchableOpacity style={[styles.actionBtn, styles.saveBtn]} activeOpacity={0.85} onPress={onSave}>
  <View style={styles.btnLeft}>
    <View style={styles.btnIconBox}><Text style={styles.btnIconText}>✓</Text></View>
    <View>
      <Text style={styles.btnLabel}>Lưu thông tin</Text>
      <Text style={styles.btnHint}>Hiển thị hộp thoại thông báo thành công</Text>
    </View>
  </View>
  <Text style={styles.btnArrow}>→</Text>
</TouchableOpacity>
```

---

### 4.3. Sử dụng `Alert.alert()` trong `App.js` — Xử lý Lưu, Xóa (`Đồng ý` / `Hủy bỏ`) và Thoát
* **Thay đổi:** Gọi **`Alert.alert`** từ `react-native` cho cả 3 luồng yêu cầu (kèm `WebConfirmModal` khi chạy trên Web preview để vẫn hiển thị đủ 2 nút lựa chọn):
  1. **Lưu thông tin:** Hiển thị thông báo thành công và cập nhật kết quả lên giao diện.
  2. **Xóa dữ liệu:** Hiển thị hộp thoại xác nhận với 2 lựa chọn **`Hủy bỏ`** (`style: 'cancel'`) và **`Đồng ý`** (`style: 'destructive'`).
  3. **Thoát:** Hiển thị hộp thoại xác nhận kết thúc phiên làm việc (`Hủy bỏ` / `Kết thúc phiên`).

```jsx
// App.js — Xử lý Alert.alert cho nút Xóa dữ liệu
const handleDelete = () => {
  showAlertDialog(
    'Xác nhận xóa dữ liệu',
    'Bạn có chắc chắn muốn xóa toàn bộ dữ liệu hiện tại? Thao tác này không thể hoàn tác.',
    [
      {
        text: 'Hủy bỏ',
        style: 'cancel',
        onPress: () =>
          recordChoice({
            status: 'cancel',
            actionName: 'Xóa dữ liệu',
            choiceLabel: 'Hủy bỏ',
            title: 'Đã hủy thao tác xóa dữ liệu',
            detail: 'Bạn đã chọn: Hủy bỏ — Dữ liệu hiện tại vẫn được giữ nguyên.',
          }),
      },
      {
        text: 'Đồng ý',
        style: 'destructive',
        onPress: () =>
          recordChoice({
            status: 'danger',
            actionName: 'Xóa dữ liệu',
            choiceLabel: 'Đồng ý',
            title: 'Đã xác nhận xóa dữ liệu',
            detail: 'Bạn đã chọn: Đồng ý — Toàn bộ dữ liệu đã được xóa.',
          }),
      },
    ]
  );
};
```

---

### 4.4. Component `ResultBox.js` — Hiển thị kết quả lựa chọn & Nhật ký thao tác
* **Trước:** Chỉ hiển thị một dòng text thô sau khi bấm nút.
* **Sau:** Đổi màu banner, thanh viền trái (`borderLeftWidth: 5`) và nhãn trạng thái động theo bảng ánh xạ `STATUS_META` (`success`, `danger`, `cancel`, `exit`), đồng thời ghi lại **Nhật ký lựa chọn** và cung cấp nút **Khởi động lại phiên làm việc** khi phiên đã kết thúc.

```jsx
// components/ResultBox.js
<View style={[styles.resultBanner, meta.bannerStyle]}>
  <View style={styles.resultTopLine}>
    <View style={[styles.choicePill, { backgroundColor: meta.pillColor }]}>
      <Text style={styles.choicePillText}>{meta.badgeText}</Text>
    </View>
    <Text style={styles.timeText}>{latestResult.timestamp}</Text>
  </View>
  <Text style={styles.resultTitle}>{latestResult.title}</Text>
  <Text style={styles.resultMessage}>{latestResult.detail}</Text>
</View>
```

---

### 4.5. Tạo kiểu ngoài `styles/alertStyles.js` — Bo góc bất đối xứng & `Platform.select`
* **Thay đổi:** Áp dụng `Platform.select` tách riêng thuộc tính bóng đổ (`shadow*` cho iOS/Web và `elevation` cho Android), bo góc bất đối xứng (`borderTopLeftRadius: 20`, `borderBottomRightRadius: 24`) và viền nhấn đáy `borderBottomColor: '#0EA5E9'` cho thẻ điều khiển.

```javascript
// styles/alertStyles.js
const cardShadow = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  android: { elevation: 5 },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
});
```
