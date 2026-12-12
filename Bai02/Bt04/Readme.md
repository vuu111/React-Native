<div align="center">

# 📱 BÀI TẬP 4: ỨNG DỤNG NHIỀU MÀN HÌNH (`MultiScreenApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-1E1B4B?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-MultiScreenApp-4F46E5?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 2: Xây dựng giao diện ứng dụng với React Native · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai02 → Bt04`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `MultiScreenApp`)

* **Link Expo Snack (`MultiScreenApp`):** `https://snack.expo.dev/@tranvu1111/multiscreenapp` *(Cập nhật đúng URL Snack sau khi bấm Save với tên **`MultiScreenApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & LUỒNG ĐIỀU HƯỚNG (`Stack` + `Tab Navigation`)

Ứng dụng thiết kế đầy đủ **3 màn hình chính** (`HomeScreen`, `ListScreen`, `DetailScreen`) kết hợp **Stack Navigation** (`@react-navigation/native-stack`) và **Tab Navigation** (`@react-navigation/bottom-tabs`) giữa **Trang chủ**, **Danh sách** và **Cá nhân** (`ProfileScreen`):

```text
Bai02/Bt04/
├── App.js                             # NavigationContainer + Root Stack (MainTabs + DetailScreen) + Bottom Tabs
├── app.json & package.json            # Cấu hình Expo (name: MultiScreenApp, Expo SDK 52 + React Navigation 6)
├── data/
│   ├── itemsData.js                   # 6 chuyên đề/sự kiện CNTT (EV01–EV06), CATEGORIES, STUDENT_PROFILE
│   └── AppContext.js                  # Chia sẻ trạng thái đăng ký chuyên đề giữa các màn hình
├── styles/
│   └── multiScreenStyles.js           # External StyleSheet (Platform.select, Border, Drop Shadow, Position, Transform)
├── screens/
│   ├── HomeScreen.js                  # Tab "Trang chủ": Banner, thống kê, chuyên đề nổi bật, điều hướng List/Detail
│   ├── ListScreen.js                  # Tab "Danh sách": Tìm kiếm, lọc danh mục, FlatList -> chạm để mở DetailScreen
│   ├── DetailScreen.js                # Stack Screen: Nhận route.params.item, thông tin 2x2, đăng ký & nút Quay lại
│   └── ProfileScreen.js               # Tab "Cá nhân": Hồ sơ sinh viên & danh sách chuyên đề đã đăng ký
└── images/
    └── giao-dien-multiscreenapp.png   # Ảnh so sánh giao diện trước và sau khi thiết kế đa màn hình
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT & MÀN HÌNH

![So sánh giao diện MultiScreenApp trước và sau khi thiết kế](images/giao-dien-multiscreenapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Cấu hình Stack Navigation & Tab Navigation (`App.js`)
* **Trước:** Giao diện chỉ nằm trên một màn hình duy nhất, không có thanh chuyển tab và không chuyển được sang màn hình chi tiết.
* **Sau:** Kết hợp `createNativeStackNavigator` và `createBottomTabNavigator` trong `NavigationContainer`:
  * `Tab.Navigator` (`MainTabs`) điều hướng giữa **Trang chủ** (`HomeScreen`), **Danh sách** (`ListScreen`) và **Cá nhân** (`ProfileScreen`).
  * `Stack.Navigator` quản lý `MainTabs` và `DetailScreen` (hiển thị tiêu đề động theo mục đang chọn và nút quay lại).

```jsx
// App.js — Tab Navigation (Trang chủ, Danh sách, Cá nhân) & Root Stack Navigation
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#4F46E5',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: { height: 62, backgroundColor: '#FFFFFF', borderTopColor: '#E0E7FF' },
        tabBarIcon: ({ focused }) => (
          <Text style={{ fontSize: focused ? 19 : 17, opacity: focused ? 1 : 0.7 }}>
            {TAB_ICONS[route.name]}
          </Text>
        ),
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ tabBarLabel: 'Trang chủ' }} />
      <Tab.Screen name="ListTab" component={ListScreen} options={{ tabBarLabel: 'Danh sách' }} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ tabBarLabel: 'Cá nhân' }} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#1E1B4B' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '800', fontSize: 16 },
          }}
        >
          <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
          <Stack.Screen
            name="DetailScreen"
            component={DetailScreen}
            options={({ route }) => ({
              title: route?.params?.item?.title || 'Chi tiết chuyên đề',
              headerBackTitle: 'Quay lại',
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
```

---

### 4.2. Màn hình `HomeScreen.js` — Header bo góc, Badge xoay `transform` & Thẻ nổi bật
* **Thay đổi:** Thiết kế Header nền `#1E1B4B` bo 2 góc dưới `24px`, nhãn `MultiScreenApp` xoay `-2deg` (`transform: [{ rotate: '-2deg' }]`), cụm 3 thẻ thống kê nhanh (`borderTopWidth: 3`), và thẻ **Chuyên đề nổi bật** có badge `★ NỔI BẬT` đặt nổi bằng `position: 'absolute'` + `transform: [{ rotate: '-3deg' }]`.

```jsx
// screens/HomeScreen.js — Chuyển sang DetailScreen hoặc tab Danh sách
<TouchableOpacity
  style={styles.featuredCard}
  activeOpacity={0.9}
  onPress={() => navigation.navigate('DetailScreen', { item: featuredItem })}
>
  <View style={styles.featuredImgWrap}>
    <Image source={{ uri: featuredItem.image }} style={styles.featuredImg} resizeMode="cover" />
    <View style={styles.floatingBadge}>
      <Text style={styles.floatingBadgeText}>★ {featuredItem.badge}</Text>
    </View>
    <View style={styles.ratingPill}>
      <Text style={styles.ratingPillText}>★ {featuredItem.rating}</Text>
    </View>
  </View>
  ...
</TouchableOpacity>
```

---

### 4.3. Màn hình `ListScreen.js` — Tìm kiếm, Lọc danh mục & `FlatList` mở `DetailScreen`
* **Thay đổi:** Nâng cấp danh sách thô thành thẻ ngang có ảnh thumbnail bo góc, chip danh mục phóng to nhẹ khi chọn (`transform: [{ scale: 1.04 }]`), trạng thái `✓ Đã đăng ký`, và bấm vào bất kỳ mục nào để gọi `navigation.navigate('DetailScreen', { item })`.

```jsx
// screens/ListScreen.js — Chọn một mục trong danh sách để xem chi tiết
const renderListItem = ({ item }) => (
  <TouchableOpacity
    style={styles.listCard}
    activeOpacity={0.88}
    onPress={() => navigation.navigate('DetailScreen', { item })}
  >
    <View style={styles.listCardRow}>
      <View style={styles.listThumbWrap}>
        <Image source={{ uri: item.image }} style={styles.listThumb} resizeMode="cover" />
      </View>
      <View style={styles.listCardBody}>
        <Text style={styles.listTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.listDesc} numberOfLines={2}>{item.shortDesc}</Text>
        <View style={styles.listFooter}>
          <Text style={styles.listDate}>🗓 {item.date}</Text>
          <View style={styles.detailChip}><Text style={styles.detailChipText}>Chi tiết ›</Text></View>
        </View>
      </View>
    </View>
  </TouchableOpacity>
);
```

---

### 4.4. Màn hình `DetailScreen.js` — Nhận `route.params`, Lưới thông tin 2×2 & Nút Quay lại
* **Thay đổi:** Hiển thị ảnh đầu trang kèm nút quay lại nổi `position: 'absolute'`, sheet nội dung bo góc tràn lên ảnh (`marginTop: -22`, `borderTopWidth: 4`), lưới 4 ô thông tin (Thời gian, Thời lượng, Địa điểm, Diễn giả), nút đăng ký tham gia đồng bộ `AppContext` và nút **`← Quay lại màn hình trước`** gọi `navigation.goBack()`.

```jsx
// screens/DetailScreen.js — Nhận dữ liệu qua route.params & nút Quay lại
export default function DetailScreen({ route, navigation }) {
  const item = route?.params?.item || ITEMS_DATA[0];
  return (
    <SafeAreaView style={styles.detailContainer}>
      <ScrollView>
        <View style={styles.detailHeroWrap}>
          <Image source={{ uri: item.image }} style={styles.detailHeroImg} />
          <TouchableOpacity style={styles.detailBackFloating} onPress={() => navigation.goBack()}>
            <Text style={styles.detailBackFloatingText}>← Quay lại</Text>
          </TouchableOpacity>
        </View>
        ...
        <TouchableOpacity style={styles.backBtnOutline} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnOutlineText}>← Quay lại màn hình trước</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
```

---

### 4.5. External StyleSheet (`styles/multiScreenStyles.js`) — `Platform.select` & Drop Shadow
```javascript
const cardShadow = Platform.select({
  ios: { shadowColor: '#1E1B4B', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.1, shadowRadius: 12 },
  android: { elevation: 4 },
  default: { shadowColor: '#1E1B4B', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.1, shadowRadius: 12 },
});
```

---

## 🚀 5. CÁCH ĐƯA LÊN EXPO SNACK (`MultiScreenApp`) & GITHUB (`React-Native/Bai02/Bt04`)
1. Mở [https://snack.expo.dev/](https://snack.expo.dev/) → tạo Snack mới đặt tên **`MultiScreenApp`** (chọn Expo SDK **v52.0.0**).
2. Nạp các file từ `C:\vu2222\Bai02\Bt04\` (`App.js`, `package.json`, `data/itemsData.js`, `data/AppContext.js`, `styles/multiScreenStyles.js`, `screens/HomeScreen.js`, `screens/ListScreen.js`, `screens/DetailScreen.js`, `screens/ProfileScreen.js`) vào Snack → bấm **Save** và cập nhật link Snack vào Mục 1 ở trên.
3. Push thư mục `Bai02/Bt04` lên GitHub `React-Native` và nộp link thư mục `Bt04`.
