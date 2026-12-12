<div align="center">

# 📅 BÀI TẬP 7: ỨNG DỤNG ĐẶT LỊCH DỊCH VỤ (`BookingApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-7C2D12?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-BookingApp-EA580C?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 2: Xây dựng giao diện ứng dụng với React Native · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai02 → Bt07`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `BookingApp`)

* **Link Expo Snack (`BookingApp`):** `https://snack.expo.dev/@tranvu1111/bookingapp` *(Cập nhật đúng URL Snack sau khi lưu Snack tên **`BookingApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC, MÀN HÌNH & COMPONENT BẮT BUỘC

Đáp ứng đầy đủ **4 màn hình bắt buộc** (`HomeScreen`, `ServiceDetailScreen`, `BookingScreen`, `ConfirmationScreen`) và **4 component bắt buộc** (`ServiceCard`, `DateSelector`, `TimeSlot`, `BookingSummary`) qua **Stack Navigation**:

```text
Bai02/Bt07/
├── App.js                        # Stack Navigator kết nối 4 màn hình đặt lịch
├── app.json & package.json       # Cấu hình Expo (name: BookingApp) + @react-navigation/native-stack
├── data/servicesData.js          # 6 dịch vụ (tên, ảnh, thời lượng, giá), AVAILABLE_DATES, TIME_SLOTS
├── styles/bookingStyles.js       # External StyleSheet (Platform.select, Border, Shadow, Transform)
├── components/
│   ├── ServiceCard.js            # Thẻ dịch vụ dùng Pressable + props (tên, ảnh, thời lượng, giá)
│   ├── DateSelector.js           # Chọn ngày hẹn (scale 1.03 khi active)
│   ├── TimeSlot.js               # Chọn khung giờ đặt lịch
│   └── BookingSummary.js         # Tóm tắt thông tin dịch vụ, ngày, giờ, khách hàng & giá
├── screens/
│   ├── HomeScreen.js             # Banner trang chủ + danh sách dịch vụ
│   ├── ServiceDetailScreen.js    # Chi tiết dịch vụ + nút Đặt lịch & Quay lại
│   ├── BookingScreen.js          # Chọn ngày/giờ, nhập tên khách hàng bằng TextInput (useState)
│   └── ConfirmationScreen.js     # Quay lại thay đổi lịch hẹn hoặc nhấn Xác nhận đặt lịch thành công
└── images/giao-dien-bookingapp.png
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện BookingApp trước và sau khi thiết kế](images/giao-dien-bookingapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Luồng Stack Navigation 4 màn hình (`App.js`)
```jsx
<Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#7C2D12' }, headerTintColor: '#FFFFFF' }}>
  <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ headerShown: false }} />
  <Stack.Screen name="ServiceDetailScreen" component={ServiceDetailScreen} options={{ title: 'Chi tiết dịch vụ' }} />
  <Stack.Screen name="BookingScreen" component={BookingScreen} options={{ title: 'Đặt lịch hẹn' }} />
  <Stack.Screen name="ConfirmationScreen" component={ConfirmationScreen} options={{ title: 'Xác nhận đặt lịch' }} />
</Stack.Navigator>
```

### 4.2. Component `ServiceCard.js` — Sử dụng `Pressable`, `props` & Viền nhấn đáy
```jsx
export default function ServiceCard({ service, onPress }) {
  return (
    <Pressable style={({ pressed }) => [styles.serviceCard, pressed && { opacity: 0.88 }]} onPress={() => onPress?.(service)}>
      <View style={styles.serviceImgWrap}>
        <Image source={{ uri: service.image }} style={styles.serviceImg} resizeMode="cover" />
        {service.badge ? <View style={styles.badgeFloat}><Text style={styles.badgeFloatText}>{service.badge}</Text></View> : null}
      </View>
      <View style={styles.serviceBody}>
        <Text style={styles.serviceName}>{service.name}</Text>
        <View style={styles.serviceMetaRow}>
          <Text style={styles.serviceDuration}>⏱ {service.duration}</Text>
          <Text style={styles.servicePrice}>{formatCurrency(service.price)}</Text>
        </View>
      </View>
    </Pressable>
  );
}
```

### 4.3. `DateSelector.js`, `TimeSlot.js` & `ConfirmationScreen.js` — Thay đổi lịch trước khi Xác nhận
```jsx
// ConfirmationScreen.js — Cho phép quay lại thay đổi lịch hẹn trước khi nhấn Xác nhận
{!confirmed ? (
  <>
    <Pressable style={styles.primaryBtn} onPress={() => setConfirmed(true)}>
      <Text style={styles.primaryBtnText}>✓ Xác nhận đặt lịch</Text>
    </Pressable>
    <Pressable style={styles.outlineBtn} onPress={() => navigation.goBack()}>
      <Text style={styles.outlineBtnText}>← Quay lại thay đổi lịch hẹn</Text>
    </Pressable>
  </>
) : (
  <View style={styles.successBanner}><Text style={styles.successTitle}>🎉 Đặt lịch thành công!</Text></View>
)}
```
