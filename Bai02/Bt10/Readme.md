<div align="center">

# 🛍️ BÀI TẬP 10: ỨNG DỤNG GIỎ HÀNG MINI VỚI REDUX (`ShoppingApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-1E293B?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-8B5CF6?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-ShoppingApp-7C3AED?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 2: Xây dựng giao diện ứng dụng với React Native · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai02 → Bt10`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `ShoppingApp`)

* **Link Expo Snack (`ShoppingApp`):** `https://snack.expo.dev/@tranvu1111/shoppingapp` *(Cập nhật đúng URL Snack sau khi lưu Snack tên **`ShoppingApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC, REDUX STORE & 5 COMPONENT BẮT BUỘC

Ứng dụng mua sắm nhiều màn hình sử dụng **Redux Toolkit** (`@reduxjs/toolkit`, `react-redux`) quản lý giỏ hàng xuyên suốt giữa các màn hình cùng **5 component bắt buộc** (`ProductCard`, `ProductDetail`, `CartItem`, `CartBadge`, `CartSummary`):

```text
Bai02/Bt10/
├── App.js                           # <Provider store={store}> + Stack Navigator (4 màn hình)
├── app.json & package.json          # Cấu hình Expo (name: ShoppingApp) + Redux Toolkit & React Navigation
├── store/
│   ├── store.js                     # configureStore({ reducer: { cart: cartReducer } })
│   └── cartSlice.js                 # addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart
├── data/shopProducts.js             # 8 sản phẩm công nghệ (SP01–SP08) + formatCurrency
├── styles/shopStyles.js             # External StyleSheet
├── components/
│   ├── ProductCard.js               # Thẻ sản phẩm trong danh sách 8 sản phẩm
│   ├── ProductDetail.js             # Chi tiết sản phẩm + nút thêm vào giỏ
│   ├── CartItem.js                  # Sản phẩm trong giỏ với nút +, -, Xóa
│   ├── CartBadge.js                 # Biểu tượng giỏ hàng hiển thị tổng số lượng từ Redux
│   └── CartSummary.js               # Tự động tính tổng số lượng & tổng tiền từ Redux
├── screens/
│   ├── ShopHomeScreen.js            # Màn hình danh sách 8 sản phẩm
│   ├── DetailScreen.js              # Màn hình chi tiết sản phẩm
│   ├── CartScreen.js                # Màn hình giỏ hàng
│   └── CheckoutScreen.js            # Màn hình thanh toán giả lập & thông báo đặt hàng thành công
└── images/giao-dien-shoppingapp.png
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện ShoppingApp trước và sau khi tích hợp Redux](images/giao-dien-shoppingapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Quản lý trạng thái chung với Redux Toolkit (`store/cartSlice.js`)
```javascript
// store/cartSlice.js
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart: (state, action) => { ... },
    increaseQuantity: (state, action) => { ... },
    decreaseQuantity: (state, action) => { ... },
    removeFromCart: (state, action) => { ... },
    clearCart: (state) => { state.items = []; },
  },
});

export const selectCartTotalQuantity = (state) =>
  state.cart.items.reduce((sum, entry) => sum + entry.quantity, 0);
export const selectCartTotalPrice = (state) =>
  state.cart.items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
```

### 4.2. Component `CartBadge.js` & `CartSummary.js` — Tự động đồng bộ theo Redux `useSelector`
```jsx
// components/CartBadge.js
export default function CartBadge({ onPress }) {
  const totalQuantity = useSelector(selectCartTotalQuantity);
  return (
    <TouchableOpacity style={styles.cartBadgeBtn} onPress={onPress}>
      <Text style={styles.cartBadgeBtnText}>🛒 Giỏ</Text>
      <View style={styles.countBubble}><Text style={styles.countBubbleText}>{totalQuantity}</Text></View>
    </TouchableOpacity>
  );
}
```
