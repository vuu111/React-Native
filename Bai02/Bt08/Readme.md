<div align="center">

# 🌏 BÀI TẬP 8: ỨNG DỤNG KHÁM PHÁ ĐỊA ĐIỂM DU LỊCH (`TravellingApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F766E?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-TravellingApp-F59E0B?style=for-the-badge&logo=expo&logoColor=black)](#)

**Bài 2: Xây dựng giao diện ứng dụng với React Native · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai02 → Bt08`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `TravellingApp`)

* **Link Expo Snack (`TravellingApp`):** `https://snack.expo.dev/@tranvu1111/travellingapp` *(Cập nhật đúng URL Snack sau khi lưu Snack tên **`TravellingApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & ĐIỀU HƯỚNG (`Tab` + `Drawer` + `Stack Navigation`)

Kết hợp đầy đủ **3 kiểu điều hướng** (`Tab Navigation`, `Drawer Navigation`, `Stack Navigation`) và **5 component bắt buộc** (`TravelHeader`, `DestinationCard`, `CategoryList`, `FavoriteCard`, `ProfileInfo`) với **6 địa điểm du lịch**:

```text
Bai02/Bt08/
├── App.js                            # Drawer (Khám phá, Giới thiệu, Cài đặt, Liên hệ) + Stack + Bottom Tabs
├── app.json & package.json           # Cấu hình Expo (name: TravellingApp) + Stack/Tab/Drawer + GestureHandler
├── data/
│   ├── destinationsData.js           # 6 địa điểm du lịch Việt Nam (TR01–TR06), danh mục & hồ sơ
│   └── TravelContext.js              # Chia sẻ danh sách địa điểm Yêu thích giữa các màn hình
├── styles/travelStyles.js            # External StyleSheet (Platform.select, Border, Drop Shadow, Transform)
├── components/
│   ├── TravelHeader.js               # Thanh tiêu đề kèm nút ☰ mở Drawer Navigation & badge yêu thích
│   ├── CategoryList.js               # Lọc danh mục địa điểm theo hàng ngang
│   ├── DestinationCard.js            # Thẻ địa điểm 2 cột với nút tim ♥ nổi & đánh giá
│   ├── FavoriteCard.js               # Thẻ địa điểm yêu thích với nút Bỏ thích
│   └── ProfileInfo.js                # Thông tin cá nhân người dùng
├── screens/
│   ├── HomeScreen.js                 # Tab Trang chủ: Banner nổi bật + CategoryList + FlatList 2 cột
│   ├── FavoritesScreen.js            # Tab Yêu thích: Danh sách địa điểm đã lưu
│   ├── ProfileScreen.js              # Tab Cá nhân: Hồ sơ thành viên
│   ├── DestinationDetailScreen.js    # Stack Screen: Chi tiết địa điểm
│   └── DrawerInfoScreens.js          # 3 màn hình Drawer: Giới thiệu, Cài đặt, Liên hệ
└── images/giao-dien-travellingapp.png
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện TravellingApp trước và sau khi thiết kế](images/giao-dien-travellingapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Kết hợp `Drawer`, `Stack` và `Tab Navigation` (`App.js`)
```jsx
// App.js — Tab Navigation (Trang chủ, Yêu thích, Cá nhân) lồng trong Stack & Drawer
<GestureHandlerRootView style={{ flex: 1 }}>
  <TravelProvider>
    <NavigationContainer>
      <Drawer.Navigator screenOptions={{ headerShown: false, drawerActiveTintColor: '#0F766E' }}>
        <Drawer.Screen name="ExploreDrawer" component={TravelStack} options={{ drawerLabel: '🌏 Khám phá Du lịch' }} />
        <Drawer.Screen name="AboutDrawer" component={AboutScreen} options={{ drawerLabel: 'ℹ️ Giới thiệu' }} />
        <Drawer.Screen name="SettingsDrawer" component={SettingsScreen} options={{ drawerLabel: '⚙️ Cài đặt' }} />
        <Drawer.Screen name="ContactDrawer" component={ContactScreen} options={{ drawerLabel: '📞 Liên hệ' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  </TravelProvider>
</GestureHandlerRootView>
```

### 4.2. Component `TravelHeader.js` & `DestinationCard.js`
```jsx
// components/TravelHeader.js — Nút mở Drawer Navigation & Badge Yêu thích
<TouchableOpacity style={styles.menuBtn} onPress={onOpenDrawer}>
  <Text style={styles.menuBtnText}>☰</Text>
</TouchableOpacity>

// components/DestinationCard.js — Thẻ địa điểm bo góc bất đối xứng + tim nổi position: 'absolute'
<TouchableOpacity style={styles.destCard} onPress={() => onPress?.(item)}>
  <View style={styles.destImgWrap}>
    <Image source={{ uri: item.image }} style={styles.destImg} />
    <TouchableOpacity style={styles.heartBtn} onPress={() => onToggleFavorite?.(item.id)}>
      <Text style={styles.heartText}>{isFavorite ? '♥' : '♡'}</Text>
    </TouchableOpacity>
  </View>
  <View style={styles.destBody}>
    <Text style={styles.destLoc}>📍 {item.location}</Text>
    <Text style={styles.destName}>{item.name}</Text>
    <Text style={styles.destPrice}>{item.priceLabel}</Text>
  </View>
</TouchableOpacity>
```
