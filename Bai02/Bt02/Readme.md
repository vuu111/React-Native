<div align="center">

# 🎓 BÀI TẬP 2: THIẾT KẾ TRANG CHỦ ỨNG DỤNG HỌC TẬP (`LearningApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-312E81?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-LearningApp-F59E0B?style=for-the-badge&logo=expo&logoColor=black)](#)

**Bài 2: Xây dựng giao diện ứng dụng với React Native · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai02 → Bt02`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `LearningApp`)

* **Link Expo Snack (`LearningApp`):** *(Dán link sau khi tạo và bấm Save Snack tên `LearningApp` trên `@tranvu1111`: `https://snack.expo.dev/@tranvu1111/learningapp`)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & TÁCH 4 COMPONENT THEO YÊU CẦU

Trang **Home** kết hợp đầy đủ **4 component** theo đúng yêu cầu (`Header`, `StatCard`, `CourseCard`, `BottomMenu`) cùng dữ liệu và stylesheet tách riêng:

```text
Bai02/Bt02/
├── App.js                        # Render màn hình chính <Home />
├── app.json & package.json       # Cấu hình Expo (name: LearningApp)
├── data/
│   └── learningData.js           # Thông tin sinh viên, thống kê, 5 môn học & menu
├── styles/
│   └── learningStyles.js         # External StyleSheet (Platform.select, Border, Shadow, Transform)
├── components/
│   ├── Header.js                 # Lời chào, Avatar + chấm Online, thông tin sinh viên
│   ├── StatCard.js               # 3 thẻ thống kê khóa học (Khóa học, Hoàn thành, Điểm TB)
│   ├── CourseCard.js             # Thẻ môn học có thanh tiến độ, mã môn, trạng thái
│   ├── BottomMenu.js             # Thanh menu giả lập 4 tab ở cuối màn hình
│   └── Home.js                   # Trang Home kết hợp 4 component & bộ lọc trạng thái
└── images/
    └── giao-dien-tong-quan.png   # Ảnh so sánh giao diện trước và sau khi tạo kiểu
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện LearningApp trước và sau khi tạo kiểu](images/giao-dien-tong-quan.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Component `Header.js` — Nền Indigo đậm, Bo góc đáy & Avatar có chấm trạng thái (`position: 'absolute'`)
* **Thay đổi:** Nâng cấp từ thanh tiêu đề trắng phẳng thành header màu Indigo `#312E81` bo 2 góc dưới (`borderBottomLeftRadius: 24`, `borderBottomRightRadius: 24`), đổ bóng `cardShadow`, thêm `avatarBox` hình tròn kèm chấm xanh `onlineDot` định vị tuyệt đối (`position: 'absolute'`), và huy hiệu `LearningApp` xoay `-2deg` bằng `transform`.

```javascript
// styles/learningStyles.js
headerWrapper: {
  backgroundColor: '#312E81',
  borderBottomLeftRadius: 24,
  borderBottomRightRadius: 24,
  ...cardShadow,
},
onlineDot: {
  position: 'absolute',
  right: 1,
  bottom: 1,
  width: 12,
  height: 12,
  borderRadius: 6,
  backgroundColor: '#10B981',
  borderWidth: 2,
  borderColor: '#312E81',
},
appBadge: {
  backgroundColor: '#F59E0B',
  borderRadius: 10,
  transform: [{ rotate: '-2deg' }],
}
```

---

### 4.2. Component `StatCard.js` — Bố cục Flexbox 3 cột & Viền nhấn trên (`borderTopWidth`)
* **Thay đổi:** Chia đều 3 thẻ bằng Flexbox (`flexDirection: 'row'`, `flex: 1`, `gap: 10`), mỗi thẻ có viền nhấn phía trên `borderTopWidth: 4` theo màu riêng (`#4F46E5`, `#10B981`, `#F59E0B`) kết hợp `borderRadius: 16` và `cardShadow`.

```javascript
// components/StatCard.js & styles/learningStyles.js
statsRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  gap: 10,
},
statCard: {
  flex: 1,
  backgroundColor: '#FFFFFF',
  borderRadius: 16,
  borderTopWidth: 4,
  alignItems: 'center',
  ...cardShadow,
}
```

---

### 4.3. Component `CourseCard.js` — Viền trái màu môn (`borderLeftWidth: 5`) & Thanh tiến độ
* **Thay đổi:** Chuyển từ thẻ chữ đơn giản sang thẻ học phần có điểm nhấn `borderLeftWidth: 5` theo màu từng môn (`course.accentColor`), badge mã môn & số tín chỉ, pill trạng thái (`Đang học`, `Hoàn thành`), và thanh tiến độ trực quan (`progressTrack` + `progressFill` theo `course.progress%`).

```javascript
// components/CourseCard.js
<TouchableOpacity
  style={[styles.courseCard, { borderLeftColor: course.accentColor }]}
  onPress={() => onPress && onPress(course)}
>
  ...
  <View style={styles.progressTrack}>
    <View style={[styles.progressFill, { width: `${course.progress}%`, backgroundColor: course.accentColor }]} />
  </View>
</TouchableOpacity>
```

---

### 4.4. Component `BottomMenu.js` — Thanh menu giả lập bo góc trên & Active Pill
* **Thay đổi:** Tạo thanh menu đáy bo 2 góc trên (`borderTopLeftRadius: 20`, `borderTopRightRadius: 20`), đổ bóng hướng lên trên (`shadowOffset: { width: 0, height: -4 }`, `elevation: 10`) và làm nổi bật tab đang chọn bằng nền pill `#EEF2FF` (`menuItemActive`).

```javascript
// styles/learningStyles.js
bottomMenu: {
  flexDirection: 'row',
  backgroundColor: '#FFFFFF',
  borderTopLeftRadius: 20,
  borderTopRightRadius: 20,
  shadowOffset: { width: 0, height: -4 },
  shadowOpacity: 0.08,
  elevation: 10,
},
menuItemActive: {
  backgroundColor: '#EEF2FF',
}
```

---

## 🚀 5. CÁCH ĐƯA LÊN EXPO SNACK (`LearningApp`) & GITHUB (`vuu111/React-Native`)
1. Mở [https://snack.expo.dev/](https://snack.expo.dev/) → tạo Snack mới đặt tên **`LearningApp`**.
2. Tạo các file từ `C:\vu2222\Bai02\Bt02\` (`App.js`, `data/learningData.js`, `styles/learningStyles.js`, `components/*.js`) → bấm **Save** và dán đường link Expo vào Mục 1 của file `Readme.md` này.
3. Push thư mục `Bai02/Bt02` lên GitHub `https://github.com/vuu111/React-Native` và nộp link thư mục `Bt02` lên EduLab IT.
