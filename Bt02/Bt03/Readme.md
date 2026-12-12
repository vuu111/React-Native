<div align="center">

# 🛒 BÀI TẬP 3: DANH SÁCH SẢN PHẨM TÁI SỬ DỤNG (`ProductApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-ProductApp-0EA5E9?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 2: Xây dựng giao diện ứng dụng với React Native · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai02 → Bt03`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `ProductApp`)

* **Link Expo Snack (`ProductApp`):** `https://snack.expo.dev/@tranvu1111/productapp` *(Cập nhật đúng URL Snack sau khi bấm Save với tên **`ProductApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & TÁCH COMPONENT (`ProductCard` + `FlatList`)

Ứng dụng bán **8 thiết bị công nghệ** (vượt yêu cầu tối thiểu 6 sản phẩm) gồm đầy đủ **tên, hình ảnh, giá và mô tả**, sử dụng component **`ProductCard`** nhận dữ liệu qua **`props`** và kết xuất lưới 2 cột bằng **`FlatList`**:

```text
Bai02/Bt03/
├── App.js                        # Kết xuất FlatList + tìm kiếm + lọc danh mục + Modal chi tiết & giỏ hàng
├── app.json & package.json       # Cấu hình Expo (name: ProductApp, Expo SDK 52)
├── data/
│   └── productsData.js           # Mảng 8 sản phẩm công nghệ (P01–P08), PRODUCT_CATEGORIES, formatCurrency
├── styles/
│   └── productStyles.js          # External StyleSheet (Platform.select, Border, Drop Shadow, Position, Transform)
├── components/
│   ├── Header.js                 # Thanh tiêu đề TechStore + badge ProductApp + nút mở giỏ hàng
│   └── ProductCard.js            # Component tái sử dụng nhận props (product, onSelect, onAddToCart)
└── images/
    └── giao-dien-productapp.png  # Ảnh so sánh giao diện trước và sau khi tạo kiểu
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện ProductApp trước và sau khi tạo kiểu](images/giao-dien-productapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Tách Component `ProductCard.js` nhận `props` & Kết xuất lưới 2 cột bằng `FlatList`
* **Trước (danh sách thô 1 cột):** Toàn bộ sản phẩm viết lặp thủ công bằng thẻ `<View>` đơn giản xếp dọc 1 cột, không tách component và không có hiệu ứng thẻ.
* **Sau (component tái sử dụng + `FlatList`):** Tạo component **`ProductCard`** nhận `{ product, onSelect, onAddToCart }` qua `props`, hiển thị đầy đủ hình ảnh, nhãn khuyến mãi, đánh giá, danh mục, tên, mô tả, giá và nút `+ Thêm vào giỏ`; kết xuất bằng `FlatList` với `numColumns={2}`.

```jsx
// components/ProductCard.js — Nhận dữ liệu qua props
export default function ProductCard({ product, onSelect, onAddToCart }) {
  return (
    <TouchableOpacity
      style={styles.productCard}
      activeOpacity={0.88}
      onPress={() => onSelect?.(product)}
    >
      <View style={styles.imageContainer}>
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

      <View style={styles.cardBody}>
        <View style={styles.categoryPill}>
          <Text style={styles.categoryText}>{product.category}</Text>
        </View>
        <Text style={styles.productName} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.productDesc} numberOfLines={2}>{product.description}</Text>
        <Text style={styles.productPrice}>{formatCurrency(product.price)}</Text>
        <TouchableOpacity style={styles.buyBtn} onPress={() => onAddToCart?.(product)}>
          <Text style={styles.buyBtnText}>+ Thêm vào giỏ</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
```

```jsx
// App.js — Kết xuất danh sách bằng FlatList 2 cột
<FlatList
  data={filteredProducts}
  keyExtractor={(item) => item.id}
  numColumns={2}
  columnWrapperStyle={styles.columnWrapper}
  contentContainerStyle={styles.listContent}
  renderItem={({ item }) => (
    <ProductCard
      product={item}
      onSelect={setSelectedProduct}
      onAddToCart={handleAddToCart}
    />
  )}
/>
```

---

### 4.2. Tạo kiểu thẻ `ProductCard` — Bo góc bất đối xứng, Viền nhấn đáy & Drop Shadow (`Platform.select`)
* **Thay đổi:** Áp dụng bo góc bất đối xứng (`borderTopLeftRadius: 18`, `borderBottomRightRadius: 22`), viền nhấn đáy `borderBottomWidth: 3.5` (`#0EA5E9`), và bóng đổ đa nền tảng `Platform.select` (`cardShadow` dùng `shadow*` cho iOS/Web và `elevation` cho Android).

```javascript
// styles/productStyles.js
const cardShadow = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  android: { elevation: 4 },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
});

productCard: {
  width: '48.5%',
  backgroundColor: '#FFFFFF',
  borderTopLeftRadius: 18,
  borderTopRightRadius: 18,
  borderBottomLeftRadius: 14,
  borderBottomRightRadius: 22,
  borderWidth: 1,
  borderColor: '#E2E8F0',
  borderBottomWidth: 3.5,
  borderBottomColor: '#0EA5E9',
  overflow: 'hidden',
  ...cardShadow,
},
```

---

### 4.3. Nhãn khuyến mãi & Đánh giá nổi trên ảnh (`position: 'absolute'` + `transform`)
* **Thay đổi:** Đặt badge `promoBadge` (góc trên trái, xoay `-3deg` bằng `transform: [{ rotate: '-3deg' }]`) và `ratingBadge` (góc dưới phải) nổi trực tiếp trên khung ảnh sản phẩm bằng `position: 'absolute'`.

```javascript
// styles/productStyles.js
imageContainer: {
  position: 'relative',
  width: '100%',
  height: 124,
  backgroundColor: '#E2E8F0',
},
promoBadge: {
  position: 'absolute',
  top: 8,
  left: 8,
  backgroundColor: '#F59E0B',
  paddingHorizontal: 7,
  paddingVertical: 3,
  borderRadius: 6,
  transform: [{ rotate: '-3deg' }],
},
ratingBadge: {
  position: 'absolute',
  bottom: 8,
  right: 8,
  backgroundColor: 'rgba(15, 23, 42, 0.8)',
  paddingHorizontal: 7,
  paddingVertical: 3,
  borderRadius: 999,
},
```

---

### 4.4. Component `Header.js` — Nền Slate đậm `#0F172A`, bo góc đáy & nhãn `ProductApp`
* **Trước:** Thanh tiêu đề chữ đen nền trắng phẳng.
* **Sau:** Chuyển sang nền `#0F172A`, bo 2 góc dưới `22px`, chọn font chữ theo nền tảng bằng `Platform.select`, gắn badge **`ProductApp`** xoay `-2deg` và nút giỏ hàng màu `#0EA5E9` mở Modal giỏ hàng.

```jsx
// components/Header.js
export default function Header({ totalProducts, cartCount, onPressCart }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View>
          <View style={styles.brandRow}>
            <Text style={styles.brandTitle}>TechStore</Text>
            <View style={styles.brandBadge}>
              <Text style={styles.brandBadgeText}>ProductApp</Text>
            </View>
          </View>
          <Text style={styles.brandSub}>
            Trần Huỳnh Vũ · CD-CNTT18B33 · {totalProducts} thiết bị công nghệ
          </Text>
        </View>
        <TouchableOpacity style={styles.cartPill} onPress={onPressCart} activeOpacity={0.85}>
          <Text style={styles.cartPillText}>🛒 Giỏ ({cartCount})</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
```

```javascript
// styles/productStyles.js
header: {
  backgroundColor: '#0F172A',
  paddingHorizontal: 16,
  paddingTop: 14,
  paddingBottom: 16,
  borderBottomLeftRadius: 22,
  borderBottomRightRadius: 22,
  ...cardShadow,
},
brandBadge: {
  backgroundColor: '#0EA5E9',
  paddingHorizontal: 8,
  paddingVertical: 2,
  borderRadius: 8,
  transform: [{ rotate: '-2deg' }],
},
```

---

### 4.5. Thanh tìm kiếm, Bộ lọc danh mục (`transform`) & Modal Chi tiết / Giỏ hàng
* **Thay đổi:** Thêm `TextInput` tìm kiếm theo tên/mô tả, thanh `ScrollView` ngang chọn danh mục (chip đang chọn phóng to nhẹ `transform: [{ scale: 1.03 }]`), `Modal` xem chi tiết sản phẩm, `Modal` giỏ hàng tăng/giảm số lượng và `toastBanner` thông báo thêm giỏ hàng hoạt động mượt trên cả Web lẫn Expo Go.

```javascript
// styles/productStyles.js
catChipActive: {
  backgroundColor: '#0EA5E9',
  borderColor: '#0EA5E9',
  transform: [{ scale: 1.03 }],
},
```

---

## 🚀 5. CÁCH ĐƯA LÊN EXPO SNACK (`ProductApp`) & GITHUB (`React-Native/Bai02/Bt03`)
1. Mở [https://snack.expo.dev/](https://snack.expo.dev/) → tạo Snack mới và đặt tên **`ProductApp`**.
2. Dán mã nguồn từ `C:\vu2222\Bai02\Bt03\` (`App.js`, `components/Header.js`, `components/ProductCard.js`, `data/productsData.js`, `styles/productStyles.js`) vào Snack → bấm **Save** và cập nhật link Snack vào Mục 1 ở trên.
3. Tạo/push lên repository GitHub cá nhân **`React-Native`** theo đúng cấu trúc `React-Native/Bai02/Bt03` và nộp đường link thư mục `Bt03` trên GitHub.
