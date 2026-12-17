<div align="center">

# ⚙️ BÀI TẬP 1: ỨNG DỤNG CÀI ĐẶT CÁ NHÂN (`SettingsApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-SettingsApp-4F46E5?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 4: Cơ sở dữ liệu và lưu trữ trên thiết bị di động · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai04 → Bt01`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `SettingsApp`)

* **Link Expo Snack (`SettingsApp`):** `https://snack.expo.dev/@tranvu1111/settingsapp` *(Cập nhật đúng URL Snack sau khi lưu với tên **`SettingsApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & CÁC COMPONENT

Ứng dụng sử dụng **`@react-native-async-storage/async-storage`** và **`Switch`** để lưu toàn bộ cấu hình cá nhân (**họ tên, email, ngôn ngữ, cỡ chữ, chế độ sáng/tối, thông báo**), tự động khôi phục khi mở lại ứng dụng và xác nhận trước khi khôi phục cài đặt mặc định:

```text
Bai04/Bt01/
├── App.js                            # Lưu/khôi phục AsyncStorage, đổi Dark/Light & xác nhận đặt lại mặc định
├── app.json & package.json           # Cấu hình Expo (name: SettingsApp, AsyncStorage 1.23.1, Expo SDK 52)
├── styles/
│   └── settingsStyles.js             # External StyleSheet + bộ màu LIGHT_THEME & DARK_THEME
├── components/
│   ├── Header.js                     # Thanh tiêu đề SettingsApp + badge chế độ Sáng/Tối
│   ├── PersonalSettingsCard.js       # Cài đặt Họ tên, Email, Ngôn ngữ (Vi/En), Cỡ chữ & khung xem trước
│   ├── AppearanceSwitchCard.js       # Switch Sáng/Tối, Switch Thông báo & nút Lưu / Mặc định
│   └── WebConfirmModal.js            # Modal xác nhận khôi phục mặc định trên Web (Alert.alert trên mobile)
└── images/
    └── giao-dien-settingsapp.png     # Ảnh so sánh giao diện Sáng / Tối & hộp thoại xác nhận mặc định
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện SettingsApp ở chế độ Sáng và Tối](images/giao-dien-settingsapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Chuyển đổi Giao diện Sáng / Tối & Switch Thông báo (`AppearanceSwitchCard.js` & `settingsStyles.js`)
* **Trước:** Giao diện chỉ có một bảng màu cố định và không có nút gạt `Switch`.
* **Sau:** Định nghĩa 2 bảng màu `LIGHT_THEME` / `DARK_THEME` trong `styles/settingsStyles.js` và dùng **`Switch`** của React Native để bật/tắt **Chế độ tối** và **Nhận thông báo**, tự động lưu ngay vào `AsyncStorage`.

```jsx
// components/AppearanceSwitchCard.js
<Switch
  value={settings.isDarkMode}
  onValueChange={onToggleDarkMode}
  trackColor={{ false: '#CBD5E1', true: '#6366F1' }}
  thumbColor="#FFFFFF"
/>
<Switch
  value={settings.notificationsEnabled}
  onValueChange={onToggleNotifications}
  trackColor={{ false: '#CBD5E1', true: '#10B981' }}
  thumbColor="#FFFFFF"
/>
```

---

### 4.2. Component `PersonalSettingsCard.js` — Ngôn ngữ, Cỡ chữ & Xem trước trực tiếp
* **Thay đổi:** Áp dụng cỡ chữ động (`13`, `15`, `18`) lên các ô nhập liệu và khung **Xem trước cỡ chữ**, đồng thời đổi toàn bộ nhãn giao diện giữa **Tiếng Việt** và **English**.

---

### 4.3. Tự động khôi phục từ `AsyncStorage` & Xác nhận khôi phục mặc định (`App.js`)
* **Thay đổi:** `useEffect` đọc `AsyncStorage.getItem(SETTINGS_KEY)` khi khởi động để khôi phục nguyên vẹn mọi cấu hình đã lưu, và `handleRequestReset` hiển thị hộp thoại xác nhận qua `Alert.alert` trước khi đặt lại `DEFAULT_SETTINGS`.
