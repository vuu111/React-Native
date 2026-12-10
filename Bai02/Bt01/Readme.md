<div align="center">

# 📱 BÀI TẬP 1: THIẾT KẾ GIAO DIỆN REACT NATIVE (`MyApp_V2`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F766E?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-MyApp__V2-F59E0B?style=for-the-badge&logo=expo&logoColor=black)](#)

**Bài 2: Xây dựng giao diện ứng dụng với React Native · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai02 → Bt01`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `MyApp_V2`)

* **Phiên bản gốc (`MyApp_V1`):** [https://snack.expo.dev/@tranvu1111/myapp_v1](https://snack.expo.dev/@tranvu1111/myapp_v1)
* **Phiên bản nâng cấp (`MyApp_V2`):** *(Dán/mở link sau khi lưu Snack tên `MyApp_V2` trên `@tranvu1111`: `https://snack.expo.dev/@tranvu1111/myapp_v2`)*

---

## 📂 2. TỔ CHỨC MÃ NGUỒN & STYLE THEO BÀI 2

Thay vì viết toàn bộ 1.255 dòng vào một file `App.js` duy nhất như ở `MyApp_V1`, **`MyApp_V2`** được tách thành các **Component** và **External Stylesheet** rõ ràng:

```text
Bai02/Bt01/
├── App.js                        # Component gốc kết hợp 6 component con
├── package.json & app.json       # Cấu hình Expo (name: MyApp_V2)
├── data/
│   └── toursData.js              # Dữ liệu 8 tour Việt Nam, CATEGORIES, DEPARTURE_DATES, formatPrice
├── styles/
│   └── appStyles.js              # External StyleSheet + Platform.select (Font & Drop Shadow)
├── components/
│   ├── Header.js                 # Thanh tiêu đề Emerald bo góc đáy + pill MyApp_V2
│   ├── FeaturedBanner.js         # Banner nổi bật với badge absolute + transform rotate
│   ├── TourCard.js               # Thẻ tour 2 cột Flexbox + rating & heart badge nổi + shadow
│   ├── TourDetail.js             # Chi tiết hành trình với lưới 2x2 Flexbox + borderLeftWidth
│   ├── BookingCart.js            # Giỏ lịch trình đặt tour, chọn ngày & Modal xác nhận
│   └── BottomTabBar.js           # Thanh điều hướng đáy bo góc trên + active pill
└── images/
    ├── so-sanh-tong-quan.png     # Ảnh so sánh giao diện tổng thể V1 -> V2
    └── so-sanh-detail.png        # Ảnh so sánh component TourDetail V1 -> V2
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN (`MyApp_V1` → `MyApp_V2`)

### 3.1. Giao diện tổng thể (Header, Search/Category, FeaturedBanner, TourCard, BottomTabBar)
![So sánh tổng quan MyApp_V1 và MyApp_V2](images/so-sanh-tong-quan.png)

### 3.2. Component Chi tiết hành trình (`TourDetail.js`)
![So sánh component TourDetail V1 và V2](images/so-sanh-detail.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI CỦA TỪNG THÀNH PHẦN & COMPONENT

### 4.1. Áp dụng `Platform.select` & Drop Shadow dùng chung (`styles/appStyles.js`)
* **Thay đổi:** Ở `MyApp_V1`, các thẻ chỉ dùng viền phẳng `borderWidth: 1` không có bóng đổ và không phân biệt nền tảng. Ở `MyApp_V2`, sử dụng `Platform.select` để thiết lập đổ bóng (`shadowColor`/`shadowOffset`/`shadowOpacity`/`shadowRadius` cho iOS/Web và `elevation` cho Android) và font chữ theo từng hệ điều hành.

```javascript
// MyApp_V2 - styles/appStyles.js
const cardShadow = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  android: { elevation: 5 },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
});

const brandFont = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif-medium',
  default: 'Segoe UI',
});
```

---

### 4.2. Component `Header.js` — Nền Emerald, Bo góc đáy & Nhãn xoay `transform`
* **Trước (`MyApp_V1`):** `backgroundColor: '#FFFFFF'`, đường kẻ đáy `borderBottomWidth: 1`, nút `cartBadgeBtn` nền xanh chữ trắng.
* **Sau (`MyApp_V2`):** Chuyển sang nền `#0F766E`, bo 2 góc dưới `borderBottomLeftRadius: 22` / `borderBottomRightRadius: 22`, thêm `cardShadow`, và bổ sung pill `MyApp_V2` xoay nghiêng `transform: [{ rotate: '-2deg' }]`.

```javascript
// MyApp_V1 (App.js)
header: {
  backgroundColor: '#FFFFFF',
  borderBottomWidth: 1,
  borderBottomColor: '#E2E8F0',
}

// MyApp_V2 (styles/appStyles.js & components/Header.js)
header: {
  backgroundColor: '#0F766E',
  borderBottomLeftRadius: 22,
  borderBottomRightRadius: 22,
  ...cardShadow,
},
versionPill: {
  backgroundColor: '#F59E0B',
  borderRadius: 999,
  transform: [{ rotate: '-2deg' }],
}
```

---

### 4.3. Component `FeaturedBanner.js` — Vị trí `position: 'absolute'` & `transform`
* **Trước (`MyApp_V1`):** Chỉ có `Image` và thanh phủ đáy `featuredOverlay`.
* **Sau (`MyApp_V2`):** Tăng chiều cao `174`, `borderRadius: 20`, thêm viền nhấn `#99F6E4`, đổ bóng `cardShadow` và thêm nhãn nổi **`★ NỔI BẬT HÔM NAY`** định vị bằng `position: 'absolute'` (`top: 12, left: 12`) kết hợp `transform: [{ rotate: '-3deg' }]`.

```javascript
// MyApp_V2 - components/FeaturedBanner.js & styles/appStyles.js
featuredHotBadge: {
  position: 'absolute',
  top: 12,
  left: 12,
  backgroundColor: '#F59E0B',
  borderRadius: 8,
  transform: [{ rotate: '-3deg' }],
  zIndex: 2,
}
```

---

### 4.4. Component `TourCard.js` — Bo góc bất đối xứng, Badge nổi & Flexbox
* **Trước (`MyApp_V1`):** Thẻ vuông bo đều `borderRadius: 12`, biểu tượng tim và sao đánh giá nằm trong `cardBody` dạng chữ nhỏ.
* **Sau (`MyApp_V2`):**
  * Bo góc bất đối xứng (`borderTopLeftRadius: 18`, `borderBottomRightRadius: 22`) + viền nhấn đáy `borderBottomWidth: 3.5`, `borderBottomColor: '#0F766E'` + `cardShadow`.
  * Đưa badge đánh giá `★ 4.9` và nút yêu thích `♥` nổi trực tiếp lên góc ảnh bằng `position: 'absolute'`.
  * Thêm badge danh mục dùng `alignSelf: 'flex-start'` của Flexbox.

```javascript
// MyApp_V2 - styles/appStyles.js
card: {
  width: '48.5%',
  borderTopLeftRadius: 18,
  borderTopRightRadius: 18,
  borderBottomLeftRadius: 14,
  borderBottomRightRadius: 22,
  borderBottomWidth: 3.5,
  borderBottomColor: '#0F766E',
  ...cardShadow,
},
ratingFloatingPill: {
  position: 'absolute',
  bottom: 8,
  left: 8,
  borderRadius: 999,
},
cardCategoryBadge: {
  alignSelf: 'flex-start',
  backgroundColor: '#CCFBF1',
  borderRadius: 6,
}
```

---

### 4.5. Component `TourDetail.js` & `BookingCart.js` — `borderLeftWidth` Accent
* **Thay đổi:** Các ô thông số 2x2 (`infoBox` trong `TourDetail.js`), thẻ lịch trình (`dayCard`), và hộp xác nhận đặt tour (`confirmBox` trong `BookingCart.js`) được bổ sung `borderLeftWidth: 4` (màu `#0F766E` / `#F59E0B`) và `cardShadow`, tạo phân cấp thị giác rõ ràng hơn hẳn so với khung viền đều 1px của `MyApp_V1`.

```javascript
infoBox: {
  width: '48.5%',
  borderLeftWidth: 4,
  borderLeftColor: '#0F766E',
  borderRadius: 12,
  ...cardShadow,
},
dayCard: {
  borderLeftWidth: 4,
  borderLeftColor: '#F59E0B',
  borderRadius: 12,
}
```

---

### 4.6. Component `BottomTabBar.js` — Thanh điều hướng nổi & Active Pill
* **Trước (`MyApp_V1`):** Thanh ngang phẳng `borderTopWidth: 1`.
* **Sau (`MyApp_V2`):** Bo 2 góc trên (`borderTopLeftRadius: 20`, `borderTopRightRadius: 20`), đổ bóng hướng lên trên (`shadowOffset: { width: 0, height: -4 }`, `elevation: 10`), và tab đang chọn có nền pill `#CCFBF1` (`bottomTabActive`).

---

## 🚀 5. CÁCH ĐƯA LÊN EXPO SNACK (`MyApp_V2`) VÀ GITHUB (`vuu111/React-Native`)
1. Mở [https://snack.expo.dev/@tranvu1111/myapp_v1](https://snack.expo.dev/@tranvu1111/myapp_v1) → chọn **Save as...** (hoặc tạo Snack mới) đặt tên **`MyApp_V2`**.
2. Tạo các thư mục/file tương ứng (`data/toursData.js`, `styles/appStyles.js`, `components/*.js`, `App.js`) từ `C:\vu2222\Bai02\Bt01\` → bấm **Save** và dán đường link Expo `MyApp_V2` vào Mục 1 ở trên.
3. Push thư mục `Bai02/Bt01` lên GitHub `https://github.com/vuu111/React-Native` và nộp link thư mục `Bt01` lên EduLab IT.
