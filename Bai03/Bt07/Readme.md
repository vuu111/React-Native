<div align="center">

# 📍 BÀI TẬP 7: ỨNG DỤNG NHẬT KÝ HÀNH TRÌNH GPS (`GPSApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-GPSApp-10B981?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 3: Sử dụng các API (Application Programming Interface) · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai03 → Bt07`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `GPSApp`)

* **Link Expo Snack (`GPSApp`):** `https://snack.expo.dev/@tranvu1111/gpsapp` *(Cập nhật đúng URL Snack sau khi lưu với tên **`GPSApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & CÁC COMPONENT

Ứng dụng tích hợp **`expo-location`**, **`AsyncStorage`**, **`AppState`**, **`Clipboard`** và **`Alert`** để xin quyền GPS, theo dõi tọa độ khi ứng dụng hoạt động, tính tổng quãng đường bằng công thức **Haversine**, lưu lịch sử hành trình, sao chép chia sẻ và xử lý từ chối cấp quyền vị trí:

```text
Bai03/Bt07/
├── App.js                         # Xin quyền expo-location, watchPositionAsync theo AppState, lưu AsyncStorage
├── app.json & package.json        # Cấu hình Expo (name: GPSApp, quyền vị trí iOS/Android, Expo SDK 52)
├── utils/
│   └── geoUtils.js                # Công thức Haversine tính quãng đường (m/km) & định dạng giờ
├── styles/
│   └── gpsStyles.js               # External StyleSheet (Platform.select, Denied Box, Metrics Grid)
├── components/
│   ├── Header.js                  # Thanh tiêu đề GPSApp + trạng thái Đang ghi hành trình / Đang chờ
│   ├── TrackerCard.js             # Hiển thị vĩ độ, kinh độ, độ chính xác, quãng đường & UI từ chối quyền
│   └── TripHistoryCard.js         # Danh sách hành trình đã lưu trên AsyncStorage & nút Sao chép chia sẻ
└── images/
    └── giao-dien-gpsapp.png       # Ảnh so sánh giao diện trước/sau & trạng thái từ chối quyền vị trí
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện GPSApp khi theo dõi GPS và khi từ chối quyền vị trí](images/giao-dien-gpsapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Xin quyền GPS & Theo dõi vị trí khi `AppState === 'active'` (`App.js`)
* **Thay đổi:** Gọi `Location.requestForegroundPermissionsAsync()`, xử lý nhánh `status !== 'granted'` hiển thị cảnh báo, và chỉ chạy `Location.watchPositionAsync` khi `isTracking && permissionStatus === 'granted' && appState === 'active'`.

```javascript
// App.js — Chỉ theo dõi GPS khi ứng dụng đang active & hủy watcher khi dừng/unmount
if (!isTracking || permissionStatus !== 'granted' || appState !== 'active') {
  stopWatcher();
  return stopWatcher;
}

const sub = await Location.watchPositionAsync(
  { accuracy: Location.Accuracy.High, timeInterval: 3000, distanceInterval: 3 },
  (loc) => {
    const nextCoord = {
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
      accuracy: loc.coords.accuracy,
      timeLabel: formatTime(loc.timestamp),
    };
    if (lastCoordRef.current) {
      const delta = haversineDistanceMeters(lastCoordRef.current, nextCoord);
      if (delta >= 1.5) setTotalDistance((prev) => prev + delta);
    }
    lastCoordRef.current = nextCoord;
    setCurrentLocation(nextCoord);
    setPointsCount((prev) => prev + 1);
  }
);
```

---

### 4.2. Component `TrackerCard.js` — Xử lý giao diện khi người dùng từ chối quyền vị trí
* **Thay đổi:** Hiển thị hộp cảnh báo đỏ (`styles.deniedBox`) kèm nút **`Cấp lại quyền`** và **`Mở Cài đặt`** (`Linking.openSettings()`) khi `permissionStatus === 'denied'`.

```jsx
// components/TrackerCard.js
{isDenied ? (
  <View style={styles.deniedBox}>
    <Text style={styles.deniedTitle}>Chưa được cấp quyền truy cập vị trí</Text>
    <Text style={styles.deniedDesc}>
      Bạn đã từ chối quyền GPS. Vui lòng cấp lại quyền hoặc mở Cài đặt thiết bị.
    </Text>
    <View style={styles.deniedActions}>
      <TouchableOpacity style={styles.retryPermBtn} onPress={onRequestPermission}>
        <Text style={styles.deniedBtnText}>Cấp lại quyền</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.settingsBtn} onPress={() => Linking.openSettings?.()}>
        <Text style={styles.deniedBtnText}>Mở Cài đặt</Text>
      </TouchableOpacity>
    </View>
  </View>
) : null}
```

---

### 4.3. Lưu lịch sử hành trình (`AsyncStorage`) & Chia sẻ qua `Clipboard` (`TripHistoryCard.js`)
* **Thay đổi:** Khi bấm **`■ Kết thúc hành trình`**, ứng dụng lưu đối tượng hành trình vào `AsyncStorage` và hiển thị trong `TripHistoryCard`, kèm nút **`✓ Sao chép thông tin chia sẻ`** gọi `Clipboard.setStringAsync`.
