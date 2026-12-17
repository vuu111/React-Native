<div align="center">

# 📡 BÀI TẬP 5: ỨNG DỤNG GIÁM SÁT TRẠNG THÁI THIẾT BỊ (`DeviceStateApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-DeviceStateApp-0EA5E9?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 3: Sử dụng các API (Application Programming Interface) · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai03 → Bt05`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `DeviceStateApp`)

* **Link Expo Snack (`DeviceStateApp`):** `https://snack.expo.dev/@tranvu1111/devicestateapp` *(Cập nhật đúng URL Snack sau khi bấm Save với tên **`DeviceStateApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & CÁC COMPONENT

Ứng dụng sử dụng **`AppState`** (React Native) và **`NetInfo`** (`@react-native-community/netinfo`) để giám sát tự động trạng thái hoạt động, kết nối mạng (xanh khi có mạng, đỏ khi mất kết nối), loại kết nối, ghi nhận thời điểm chuyển sang **background** / **foreground**, lưu **5 sự kiện gần nhất** và hủy toàn bộ listener khi component bị unmount:

```text
Bai03/Bt05/
├── App.js                            # Đăng ký listener AppState & NetInfo, lưu 5 sự kiện & cleanup khi unmount
├── app.json & package.json           # Cấu hình Expo (name: DeviceStateApp, NetInfo 11.4.1, Expo SDK 52)
├── styles/
│   └── deviceStyles.js               # External StyleSheet (Platform.select, khung mạng xanh/đỏ, thẻ sự kiện)
├── components/
│   ├── Header.js                     # Thanh tiêu đề DeviceStateApp + trạng thái đang giám sát
│   ├── StatusMonitorCard.js          # Khối kết nối mạng xanh/đỏ, loại kết nối, AppState & mốc Background/Foreground
│   └── EventHistoryCard.js           # Danh sách tối đa 5 sự kiện gần nhất (NetInfo & AppState)
└── images/
    └── giao-dien-devicestateapp.png  # Ảnh so sánh giao diện trước/sau: Có mạng (Xanh) & Mất mạng (Đỏ)
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện DeviceStateApp khi có kết nối mạng màu xanh và mất kết nối màu đỏ](images/giao-dien-devicestateapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Component `StatusMonitorCard.js` — Đổi màu Xanh/Đỏ theo trạng thái mạng & Mốc Background/Foreground
* **Trước:** Chỉ hiển thị vài dòng text tĩnh, không phân biệt màu sắc khi có mạng hoặc mất mạng và không hiển thị loại kết nối.
* **Sau:** Khối banner tự động chuyển nền xanh (`#ECFDF5`, viền `#10B981`) khi `isConnected === true` và chuyển nền đỏ (`#FEF2F2`, viền `#EF4444`) khi mất kết nối, kèm loại kết nối (`Wi-Fi`, `Mạng di động`, `Không có mạng`), trạng thái `AppState` hiện tại và thời điểm **Background / Foreground**.

```jsx
// components/StatusMonitorCard.js
<View style={[styles.netBanner, isConnected ? styles.netBannerOnline : styles.netBannerOffline]}>
  <View style={styles.netTopRow}>
    <View style={[styles.netPill, isConnected ? styles.netPillOnline : styles.netPillOffline]}>
      <Text style={styles.netPillText}>
        {isConnected ? '● CÓ KẾT NỐI MẠNG' : '● MẤT KẾT NỐI MẠNG'}
      </Text>
    </View>
    <View style={styles.netTypeBadge}>
      <Text style={styles.netTypeText}>Loại: {networkInfo.typeLabel}</Text>
    </View>
  </View>
  <Text style={[styles.netHeadline, isConnected ? styles.netTextOnline : styles.netTextOffline]}>
    {isConnected ? `Thiết bị đang trực tuyến qua ${networkInfo.typeLabel}` : 'Thiết bị đang ngoại tuyến (Offline)'}
  </Text>
</View>
```

---

### 4.2. Lắng nghe tự động & Hủy Listener khi Component bị unmount trong `App.js`
* **Thay đổi:** Đăng ký đồng thời `AppState.addEventListener('change', ...)` và `NetInfo.addEventListener(...)` trong `useEffect`, cập nhật tự động mốc `lastBackgroundTime` / `lastForegroundTime` và **hủy listener trong hàm return cleanup** (`appStateSubscription.remove()` và `unsubscribeNetInfo()`).

```javascript
// App.js — Hủy listener AppState và NetInfo khi Component bị unmount
useEffect(() => {
  const appStateSubscription = AppState.addEventListener('change', (nextAppState) => {
    const prevState = appStateRef.current;
    const nowStr = getTimeString();

    if (prevState === 'active' && nextAppState.match(/inactive|background/)) {
      setLastBackgroundTime(nowStr);
      pushEvent({ source: 'AppState', title: 'Ứng dụng chuyển sang Background', detail: `...`, tone: 'amber' });
    } else if (prevState.match(/inactive|background/) && nextAppState === 'active') {
      setLastForegroundTime(nowStr);
      pushEvent({ source: 'AppState', title: 'Ứng dụng quay lại Foreground', detail: `...`, tone: 'green' });
    }

    appStateRef.current = nextAppState;
    setAppState(nextAppState);
  });

  return () => {
    appStateSubscription.remove();
  };
}, [pushEvent]);

useEffect(() => {
  NetInfo.fetch().then(handleNetChange);
  const unsubscribeNetInfo = NetInfo.addEventListener(handleNetChange);

  return () => {
    unsubscribeNetInfo();
  };
}, [pushEvent]);
```

---

### 4.3. Component `EventHistoryCard.js` — Lưu & hiển thị lịch sử 5 sự kiện gần nhất
* **Thay đổi:** Hàm `pushEvent` giới hạn mảng đúng 5 phần tử mới nhất (`[entry, ...prev].slice(0, 5)`), và `EventHistoryCard` kết xuất mỗi sự kiện với thanh viền trái đổi màu theo nguồn (`NetInfo` / `AppState`), mốc giờ và chi tiết sự kiện.

```javascript
// App.js — Giới hạn tối đa 5 sự kiện gần nhất
const MAX_EVENTS = 5;

const pushEvent = useCallback(({ source, title, detail, tone }) => {
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    source,
    title,
    detail,
    tone,
    timestamp: getTimeString(),
  };
  setEvents((prev) => [entry, ...prev].slice(0, MAX_EVENTS));
}, []);
```

---

### 4.4. Component `Header.js` & `styles/deviceStyles.js`
* **Thay đổi:** Thanh tiêu đề `DeviceStateApp` nền `#0F172A` bo góc đáy `26px`, badge **`LIVE API`** xoay `-2deg`, pill **`Đang giám sát`** cùng `Platform.select` cho bóng đổ và font chữ đa nền tảng.
