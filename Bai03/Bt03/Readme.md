<div align="center">

# 📱 BÀI TẬP 3: ỨNG DỤNG NHẬN DIỆN KÍCH THƯỚC MÀN HÌNH (`ScreenApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-ScreenApp-0EA5E9?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 3: Sử dụng các API (Application Programming Interface) · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai03 → Bt03`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `ScreenApp`)

* **Link Expo Snack (`ScreenApp`):** `https://snack.expo.dev/@tranvu1111/screenapp` *(Cập nhật đúng URL Snack sau khi bấm Save với tên **`ScreenApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & CÁC COMPONENT

Ứng dụng sử dụng hook **`useWindowDimensions()`** của React Native để tự động cập nhật chiều rộng, chiều cao vùng hiển thị, xác định chế độ **Dọc (Portrait)** hay **Ngang (Landscape)** và chuyển đổi bố cục **6 thẻ sản phẩm** từ **1 cột** (màn hình hẹp) sang **2 cột** hoặc **3 cột** (màn hình rộng):

```text
Bai03/Bt03/
├── App.js                         # Dùng useWindowDimensions() tính số cột (1 / 2 / 3) & render FlatList
├── app.json & package.json        # Cấu hình Expo (name: ScreenApp, orientation: default hỗ trợ xoay ngang/dọc)
├── data/
│   └── productsData.js            # Mảng 6 sản phẩm công nghệ (P01–P06) & hàm formatCurrency
├── styles/
│   └── screenStyles.js            # External StyleSheet (Platform.select, layout 1 cột ngang & lưới 2-3 cột)
├── components/
│   ├── ScreenInfoBanner.js        # Hiển thị Chiều rộng, Chiều cao, chế độ Ngang/Dọc & số cột hiện tại
│   └── ProductCard.js             # Component thẻ sản phẩm tách riêng, tự thích ứng 1 cột hoặc 2-3 cột
└── images/
    └── giao-dien-screenapp.png    # Ảnh so sánh giao diện trước/sau ở chế độ Dọc (1 cột) & Ngang (3 cột)
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện ScreenApp ở chế độ Dọc 1 cột và chế độ Ngang 3 cột](images/giao-dien-screenapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Tự động nhận diện kích thước & đổi số cột trong `App.js` (`useWindowDimensions`)
* **Trước:** Danh sách sản phẩm dùng 1 cột cố định, không lắng nghe sự thay đổi kích thước cửa sổ hay xoay màn hình.
* **Sau:** Dùng **`useWindowDimensions()`** để tự động cập nhật `width`, `height`, xác định `isLandscape = width > height`, tính số cột `getColumnCount(width)` (`1` cột khi `< 520px`, `2` cột khi `520–859px`, `3` cột khi `>= 860px`) và truyền `key={`grid-${numColumns}`}` cho `FlatList` để đổi cột mượt mà không lỗi.

```jsx
// App.js — Tự động cập nhật khi kích thước cửa sổ / xoay màn hình thay đổi
const getColumnCount = (width) => {
  if (width >= 860) return 3;
  if (width >= 520) return 2;
  return 1;
};

const { width, height } = useWindowDimensions();
const isLandscape = width > height;
const numColumns = getColumnCount(width);

<FlatList
  key={`grid-${numColumns}`}
  data={PRODUCTS}
  keyExtractor={(item) => item.id}
  numColumns={numColumns}
  columnWrapperStyle={numColumns > 1 ? styles.rowWrapper : undefined}
  renderItem={({ item }) => (
    <View style={numColumns === 1 ? styles.singleColWrap : { flex: 1 }}>
      <ProductCard product={item} numColumns={numColumns} onPress={handleSelectProduct} />
    </View>
  )}
/>
```

---

### 4.2. Component `ScreenInfoBanner.js` — Hiển thị thông số vùng hiển thị & chế độ Ngang/Dọc
* **Thay đổi:** Hiển thị trực quan 3 thẻ thông số (**Chiều rộng**, **Chiều cao**, **Bố cục lưới `1/2/3 cột`**) cùng badge trạng thái **`Chế độ Ngang (Landscape)`** (màu xanh ngọc) hoặc **`Chế độ Dọc (Portrait)`** (màu chàm).

```jsx
// components/ScreenInfoBanner.js
<View style={[styles.orientationPill, isLandscape ? styles.orientationLandscape : styles.orientationPortrait]}>
  <View style={[styles.orientationDot, { backgroundColor: isLandscape ? '#34D399' : '#818CF8' }]} />
  <Text style={styles.orientationText}>
    {isLandscape ? 'Chế độ Ngang (Landscape)' : 'Chế độ Dọc (Portrait)'}
  </Text>
</View>

<View style={styles.metricsRow}>
  <View style={styles.metricBox}>
    <Text style={styles.metricLabel}>Chiều rộng</Text>
    <Text style={styles.metricValue}>{Math.round(width)} px</Text>
  </View>
  <View style={styles.metricBox}>
    <Text style={styles.metricLabel}>Chiều cao</Text>
    <Text style={styles.metricValue}>{Math.round(height)} px</Text>
  </View>
  <View style={styles.metricBox}>
    <Text style={styles.metricLabel}>Bố cục lưới</Text>
    <Text style={[styles.metricValue, styles.metricAccent]}>{numColumns} cột</Text>
  </View>
</View>
```

---

### 4.3. Component `ProductCard.js` — Tự thích ứng 1 cột (nằm ngang) & 2–3 cột (lưới dọc)
* **Trước:** Thẻ sản phẩm viết cứng một kiểu khung duy nhất.
* **Sau:** Tách thành component riêng **`ProductCard`**, tự động chuyển sang `flexDirection: 'row'` (`styles.productCardSingle`) với ảnh bên trái khi `numColumns === 1` (vùng hẹp), và chuyển về dạng thẻ dọc (`imageWrapGrid`) khi hiển thị `2` hoặc `3` cột trên vùng rộng.

```jsx
// components/ProductCard.js
const isSingleCol = numColumns === 1;

<TouchableOpacity
  style={[
    styles.productCard,
    isSingleCol && styles.productCardSingle,
    { borderBottomColor: product.accentColor || '#0EA5E9' },
  ]}
  activeOpacity={0.88}
  onPress={() => onPress?.(product)}
>
  <View style={isSingleCol ? styles.imageWrapSingle : styles.imageWrapGrid}>
    <Image source={{ uri: product.image }} style={styles.productImage} resizeMode="cover" />
    {product.badge ? (
      <View style={styles.promoBadge}>
        <Text style={styles.promoBadgeText}>{product.badge}</Text>
      </View>
    ) : null}
    <View style={styles.ratingBadge}>
      <Text style={styles.ratingText}>★ {product.rating}</Text>
    </View>
  </View>
  ...
</TouchableOpacity>
```

---

### 4.4. Cấu hình cho phép xoay màn hình trong `app.json` & `styles/screenStyles.js`
* **Thay đổi:** Đặt `"orientation": "default"` trong `app.json` để Expo hỗ trợ xoay màn hình Ngang/Dọc trên thiết bị thật, kết hợp `Platform.select` cho bóng đổ và font chữ trong `styles/screenStyles.js`.
