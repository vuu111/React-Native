<div align="center">

# ⚡ BÀI TẬP 5: ỨNG DỤNG THEO DÕI MỤC TIÊU CÓ HIỆU ỨNG (`AnimateApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-064E3B?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-AnimateApp-F59E0B?style=for-the-badge&logo=expo&logoColor=black)](#)

**Bài 2: Xây dựng giao diện ứng dụng với React Native · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai02 → Bt05`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `AnimateApp`)

* **Link Expo Snack (`AnimateApp`):** `https://snack.expo.dev/@tranvu1111/animateapp` *(Cập nhật đúng URL Snack sau khi bấm Save với tên **`AnimateApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & TÁCH 3 COMPONENT (`ProgressCard`, `ActionButton`, `AnimatedMessage`)

Ứng dụng theo dõi mục tiêu học tập & rèn luyện tách đầy đủ **3 component** theo đúng yêu cầu (`ProgressCard`, `ActionButton`, `AnimatedMessage`) sử dụng `Animated` API có sẵn của React Native:

```text
Bai02/Bt05/
├── App.js                        # Màn hình chính chọn mục tiêu, quản lý tiến độ và kết hợp 3 component
├── app.json & package.json       # Cấu hình Expo (name: AnimateApp, Expo SDK 52)
├── data/
│   └── goalsData.js              # 4 mục tiêu học tập & rèn luyện (G01–G04) + STUDENT_INFO
├── styles/
│   └── animateStyles.js          # External StyleSheet (Platform.select, Border, Drop Shadow, Transform)
├── components/
│   ├── ProgressCard.js           # Thẻ tiến độ thanh Animated.View trượt mượt + nảy phóng to khi đạt 100%
│   ├── ActionButton.js           # Nút bắt đầu / hoàn thành bước với hiệu ứng Animated.spring co giãn
│   └── AnimatedMessage.js        # Thông báo hoàn thành xuất hiện (opacity) + trượt lên (translateY) + phóng to (scale)
└── images/
    └── giao-dien-animateapp.png  # Ảnh so sánh giao diện trước và sau khi tạo kiểu + hiệu ứng Animated
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện AnimateApp trước và sau khi tạo kiểu](images/giao-dien-animateapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Component `ProgressCard.js` — Thanh tiến độ `Animated.timing` & Hiệu ứng nảy khi đạt 100%
* **Trước:** Thanh tiến độ chỉ dùng `<View>` tĩnh với `width` đổi đột ngột, thẻ vuông phẳng không hiệu ứng.
* **Sau:** Dùng `Animated.timing` nội suy chiều rộng (`0%` → `100%`) mượt trong 420ms, kết hợp `Animated.sequence` + `Animated.spring` làm thẻ phóng to nhẹ (`1.03`) rồi thu về (`1`) khi hoàn thành 100%, đổi màu viền & nền sang Emerald `#10B981`.

```jsx
// components/ProgressCard.js
useEffect(() => {
  Animated.timing(progressAnim, {
    toValue: progressRatio,
    duration: 420,
    useNativeDriver: false,
  }).start();

  if (isCompleted) {
    Animated.sequence([
      Animated.spring(cardScaleAnim, { toValue: 1.03, friction: 5, useNativeDriver: Platform.OS !== 'web' }),
      Animated.spring(cardScaleAnim, { toValue: 1, friction: 6, useNativeDriver: Platform.OS !== 'web' }),
    ]).start();
  }
}, [progressRatio, isCompleted]);

const widthInterpolate = progressAnim.interpolate({
  inputRange: [0, 1],
  outputRange: ['0%', '100%'],
});

return (
  <Animated.View style={[styles.progressCard, isCompleted && styles.progressCardCompleted, { transform: [{ scale: cardScaleAnim }] }]}>
    ...
    <View style={styles.trackBar}>
      <Animated.View style={[styles.fillBar, { width: widthInterpolate }]} />
    </View>
  </Animated.View>
);
```

---

### 4.2. Component `ActionButton.js` — Nút Bắt đầu co giãn đàn hồi (`Animated.spring`)
* **Trước:** Nút `<TouchableOpacity>` hoặc `<Button>` tĩnh không có phản hồi co giãn.
* **Sau:** Bọc trong `Animated.View` gắn `transform: [{ scale: scaleAnim }]`, thu nhẹ (`0.95`) khi chạm vào và bật phóng to (`1.05` → `1`) bằng `Animated.spring` khi nhấn.

```jsx
// components/ActionButton.js
const handlePress = () => {
  Animated.sequence([
    Animated.spring(scaleAnim, { toValue: 1.05, friction: 4, useNativeDriver: Platform.OS !== 'web' }),
    Animated.spring(scaleAnim, { toValue: 1, friction: 6, useNativeDriver: Platform.OS !== 'web' }),
  ]).start();
  onPress?.();
};

return (
  <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
    <TouchableOpacity
      style={[styles.actionBtn, isCompleted && styles.actionBtnDone]}
      onPressIn={() => animateTo(0.95)}
      onPressOut={() => animateTo(1)}
      onPress={handlePress}
    >
      <Text style={styles.actionBtnText}>{label}</Text>
    </TouchableOpacity>
  </Animated.View>
);
```

---

### 4.3. Component `AnimatedMessage.js` — Xuất hiện, Di chuyển & Phóng to (`Animated.parallel`)
* **Thay đổi:** Khi nhấn nút bắt đầu hoặc hoàn thành mục tiêu, thông báo dùng `Animated.parallel` chạy đồng thời 3 hiệu ứng:
  * **Xuất hiện:** `opacity` từ `0` → `1` (`Animated.timing`)
  * **Di chuyển:** `translateY` trượt từ `28` → `0` (`Animated.timing`)
  * **Phóng to đàn hồi:** `scale` từ `0.84` → `1` (`Animated.spring`)

```jsx
// components/AnimatedMessage.js
Animated.parallel([
  Animated.timing(opacityAnim, { toValue: 1, duration: 280, useNativeDriver: Platform.OS !== 'web' }),
  Animated.timing(translateYAnim, { toValue: 0, duration: 320, useNativeDriver: Platform.OS !== 'web' }),
  Animated.spring(scaleAnim, { toValue: 1, friction: 5, tension: 90, useNativeDriver: Platform.OS !== 'web' }),
]).start();

return (
  <Animated.View
    style={[
      styles.messageBox,
      isCompleted && styles.messageBoxDone,
      { opacity: opacityAnim, transform: [{ translateY: translateYAnim }, { scale: scaleAnim }] },
    ]}
  >
    ...
  </Animated.View>
);
```

---

### 4.4. Tạo kiểu Header, Chip chọn mục tiêu & Drop Shadow (`styles/animateStyles.js`)
* **Thay đổi:** Áp dụng `Platform.select` cho đổ bóng (`cardShadow`) và font tiêu đề (`displayFont`), Header nền `#064E3B` bo 2 góc đáy `26px`, badge `AnimateApp` xoay `-2deg` bằng `transform`, và chip chọn mục tiêu phóng to nhẹ (`scale: 1.03`) khi đang chọn.

```javascript
// styles/animateStyles.js
appBadge: {
  backgroundColor: '#F59E0B',
  borderRadius: 999,
  transform: [{ rotate: '-2deg' }],
},
goalChipActive: {
  backgroundColor: '#059669',
  borderColor: '#059669',
  transform: [{ scale: 1.03 }],
},
```

---

## 🚀 5. CÁCH ĐƯA LÊN EXPO SNACK (`AnimateApp`) & GITHUB (`React-Native/Bai02/Bt05`)
1. Mở [https://snack.expo.dev/](https://snack.expo.dev/) → tạo Snack mới và đặt tên **`AnimateApp`**.
2. Dán mã nguồn từ `C:\vu2222\Bai02\Bt05\` (`App.js`, `data/goalsData.js`, `styles/animateStyles.js`, `components/ProgressCard.js`, `components/ActionButton.js`, `components/AnimatedMessage.js`) vào Snack → bấm **Save** và cập nhật link Snack vào Mục 1 ở trên.
3. Push thư mục `Bai02/Bt05` lên GitHub `React-Native` và nộp link thư mục `Bt05`.
