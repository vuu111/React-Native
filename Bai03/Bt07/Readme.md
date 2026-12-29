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

## 🚀 2. ĐIỂM NÂNG CẤP SO VỚI PHIÊN BẢN TRƯỚC

| Hạng mục | Phiên bản cũ | Phiên bản nâng cấp |
| --- | --- | --- |
| **Chỉ số GPS theo thời gian thực** | 6 ô (`Lat`, `Lng`, `Độ chính xác`, `Giờ`, `Quãng đường`, `Số điểm`) | **8 ô**, bổ sung **Thời lượng hành trình (`MM:SS` / `HH:MM:SS`)** và **Tốc độ trung bình (`km/h`)** |
| **Vòng đời `AppState`** | Chỉ dừng watcher khi rời màn hình | Tự động tạm dừng **cả watcher lẫn bộ đếm thời lượng**, đồng thời hiển thị huy hiệu **`Tạm dừng nền`** màu vàng trên `Header` |
| **Chống lỗi & lưu trữ an toàn** | Có thể lưu tọa độ `(0, 0)` nếu chưa có GPS; bắt lỗi im lặng (`catch (_) {}`) | Chặn lưu chuyến đi khi chưa có tọa độ hợp lệ; dùng `tripsRef` tránh stale closure; báo lỗi trực quan trên thanh trạng thái đỏ |
| **Lịch sử hành trình (`TripHistoryCard`)** | Chỉ có nút sao chép & xóa toàn bộ | Bổ sung **thanh thống kê tổng hợp** (Số chuyến, Tổng quãng đường, Tổng điểm GPS), **Mở bản đồ Google Maps (`Linking.openURL`)**, **Sao chép kèm link bản đồ** và **Xóa từng chuyến** |

---

## 🗄️ 3. CẤU TRÚC DỮ LIỆU HÀNH TRÌNH (`AsyncStorage`)

Dữ liệu được lưu tại khóa **`@gpsapp_trip_history`** dưới dạng mảng JSON các đối tượng:

| Trường dữ liệu | Kiểu | Mô tả |
| --- | --- | --- |
| **`id`** | `string` | Mã duy nhất của chuyến đi (`TRIP-<timestamp>`) |
| **`dateLabel`** | `string` | Ngày ghi nhận (`DD/MM/YYYY`) |
| **`startTime` / `endTime`** | `string` | Giờ bắt đầu và giờ kết thúc (`HH:MM:SS`) |
| **`durationSeconds`** | `number` | Tổng thời lượng di chuyển thực tế khi app đang `active` (giây) |
| **`avgSpeedKmh`** | `number` | Tốc độ trung bình (`km/h`) tính từ quãng đường và thời lượng |
| **`distanceMeters`** | `number` | Tổng quãng đường (mét) theo công thức Haversine (đã lọc nhiễu `< 1.5 m`) |
| **`pointsCount`** | `number` | Tổng số điểm tọa độ ghi nhận trong hành trình |
| **`startCoord` / `lastCoord`** | `object` | Tọa độ điểm đầu và điểm cuối `{ latitude, longitude }` |

---

## 📂 4. CẤU TRÚC THƯ MỤC & CÁC COMPONENT

```text
Bai03/Bt07/
├── App.js                         # Xin quyền expo-location, watchPositionAsync, timer theo AppState, AsyncStorage
├── app.json & package.json        # Cấu hình Expo SDK 52 (name: GPSApp, quyền vị trí iOS/Android)
├── utils/
│   └── geoUtils.js                # Haversine, formatDistance, formatDuration, calculateAvgSpeedKmh, buildGoogleMapsUrl
├── styles/
│   └── gpsStyles.js               # External StyleSheet (Header paused badge, Error strip, Summary strip, Trip actions)
├── components/
│   ├── Header.js                  # Tiêu đề GPSApp + trạng thái: Đang chờ / Đang ghi hành trình / Tạm dừng nền
│   ├── TrackerCard.js             # Lưới 8 chỉ số GPS, điều khiển Bắt đầu/Kết thúc, Sao chép & UI từ chối quyền
│   └── TripHistoryCard.js         # Thống kê tổng hợp + danh sách hành trình (Sao chép, Bản đồ, Xóa từng chuyến)
└── images/
    └── giao-dien-gpsapp.png       # Hình minh họa nâng cấp & so sánh giao diện (Trước / Sau / Từ chối quyền)
```

---

## 📷 5. HÌNH ẢNH MINH HỌA & SO SÁNH GIAO DIỆN

![Minh họa nâng cấp và so sánh giao diện GPSApp sử dụng expo-location](images/giao-dien-gpsapp.png)

*(Hình trên là minh họa thiết kế tổng hợp từ mã nguồn `GPSApp` nâng cấp với số liệu ví dụ. Vui lòng bổ sung ảnh chụp màn hình thực tế từ Expo Go khi kiểm thử thiết bị GPS ngoài trời nếu giảng viên yêu cầu.)*

---

## 💻 6. CÁC ĐOẠN CODE TIÊU BIỂU CỦA PHIÊN BẢN NÂNG CẤP

### 6.1. Công thức Haversine, định dạng thời lượng, tốc độ TB & link Google Maps (`utils/geoUtils.js`)

```javascript
export const haversineDistanceMeters = (coordA, coordB) => {
  if (!coordA || !coordB) return 0;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371000;
  const dLat = toRad(coordB.latitude - coordA.latitude);
  const dLon = toRad(coordB.longitude - coordA.longitude);
  const lat1 = toRad(coordA.latitude);
  const lat2 = toRad(coordB.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const calculateAvgSpeedKmh = (distanceMeters, durationSeconds) => {
  if (!distanceMeters || !durationSeconds || durationSeconds <= 0) return 0;
  return (distanceMeters / 1000) / (durationSeconds / 3600);
};

export const buildGoogleMapsUrl = (latitude, longitude) =>
  `https://maps.google.com/?q=${Number(latitude).toFixed(6)},${Number(longitude).toFixed(6)}`;
```

### 6.2. Đồng bộ bộ đếm thời lượng & `watchPositionAsync` theo vòng đời `AppState` (`App.js`)

```javascript
// Chỉ chạy bộ đếm giây khi đang tracking VÀ ứng dụng đang ở chế độ active
useEffect(() => {
  if (!isTracking || appState !== 'active') return undefined;
  const timer = setInterval(() => {
    setElapsedSeconds((prev) => prev + 1);
  }, 1000);
  return () => clearInterval(timer);
}, [isTracking, appState]);

// Dừng watcher ngay khi app chuyển xuống nền để tiết kiệm pin
if (!isTracking || permissionStatus !== 'granted' || appState !== 'active') {
  stopWatcher();
  return stopWatcher;
}
```

### 6.3. Xử lý khi người dùng từ chối quyền vị trí (`components/TrackerCard.js`)

* Hiển thị hộp cảnh báo đỏ (`styles.deniedBox`) kèm nút **`Cấp lại quyền`** (gọi lại `requestForegroundPermissionsAsync()`) và **`Mở Cài đặt`** (`Linking.openSettings?.()`).

### 6.4. Thống kê tổng hợp, mở bản đồ & xóa từng chuyến (`components/TripHistoryCard.js`)

* Tính tổng số chuyến, tổng quãng đường và tổng số điểm GPS đã lưu.
* Mỗi thẻ hành trình hỗ trợ 3 nút: **`✓ Sao chép`** (kèm link Google Maps), **`↗ Bản đồ`** (`Linking.openURL`) và **`✕ Xóa`** (có hộp thoại `Alert.alert` xác nhận trên mobile).

---

## ✅ 7. DANH SÁCH CHỨC NĂNG ĐÁP ỨNG ĐỀ BÀI

- [x] Xin quyền vị trí với **`expo-location`** và xử lý trường hợp từ chối quyền (cảnh báo + nút cấp lại quyền / mở Cài đặt).
- [x] Chỉ theo dõi vị trí và đếm thời lượng khi ứng dụng đang **`active`** (`AppState`); tự tạm dừng khi xuống nền.
- [x] Hiển thị **8 chỉ số**: vĩ độ, kinh độ, độ chính xác, thời gian ghi nhận, tổng quãng đường, số điểm, thời lượng, tốc độ trung bình.
- [x] Tính khoảng cách bằng công thức **Haversine** và lọc nhiễu GPS (`< 1.5 m`).
- [x] Lưu lịch sử hành trình bền vững bằng **`AsyncStorage`** (chống lưu tọa độ rỗng `(0, 0)`, báo lỗi rõ ràng nếu ghi/đọc thất bại).
- [x] Thống kê tổng hợp lịch sử, **sao chép chia sẻ kèm link Google Maps (`Clipboard`)**, **mở bản đồ (`Linking`)** và **xóa từng chuyến / xóa tất cả (`Alert`)**.
- [x] Tách rõ module tiện ích (`utils/geoUtils.js`), stylesheet (`styles/gpsStyles.js`) và các component (`Header`, `TrackerCard`, `TripHistoryCard`).

---

## 🚀 8. HƯỚNG DẪN CHẠY CỤC BỘ

```bash
cd Bai03/Bt07
npm install
npx expo start
```

Quét mã QR bằng **Expo Go** trên thiết bị Android/iOS (nên bật GPS ngoài trời hoặc nơi thoáng đãng để kiểm thử `watchPositionAsync`, chuyển app xuống nền để kiểm tra **`Tạm dừng nền`** và thử từ chối quyền vị trí để xem giao diện cảnh báo).
