<div align="center">

# 📅 BÀI TẬP 6: ỨNG DỤNG LỊCH HỌC TRONG TUẦN (`ScheduleApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-ScheduleApp-0284C7?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 2: Xây dựng giao diện ứng dụng với React Native · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai02 → Bt06`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `ScheduleApp`)

* **Link Expo Snack (`ScheduleApp`):** `https://snack.expo.dev/@tranvu1111/scheduleapp` *(Cập nhật đúng URL Snack sau khi lưu Snack tên **`ScheduleApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & THÀNH PHẦN

```text
Bai02/Bt06/
├── App.js                        # Thanh 7 ngày trong tuần (T2–CN) + lọc lịch học theo ngày + Empty State
├── app.json & package.json       # Cấu hình Expo (name: ScheduleApp)
├── data/scheduleData.js          # 7 ngày WEEK_DAYS + 7 lịch học SCHEDULE_DATA phân màu theo môn
├── styles/scheduleStyles.js      # External StyleSheet (Platform.select, Border, Drop Shadow, Transform)
├── components/
│   ├── Header.js                 # Header chứa tên ứng dụng ScheduleApp và tên sinh viên
│   └── ScheduleCard.js           # Thẻ lịch học: tên môn, phòng học, giờ học, giảng viên & màu phân biệt
└── images/giao-dien-scheduleapp.png
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện ScheduleApp trước và sau khi tạo kiểu](images/giao-dien-scheduleapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Component `Header.js` — Tên ứng dụng `ScheduleApp` & Tên sinh viên
* **Thay đổi:** Thiết kế Header nền `#0F172A` bo 2 góc dưới `24px`, huy hiệu `LỊCH HỌC` xoay `-2deg` (`transform`), hiển thị tên sinh viên và tổng số môn trong tuần.

```jsx
// components/Header.js
export default function Header({ totalClasses }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View>
          <View style={styles.brandRow}>
            <Text style={styles.appTitle}>ScheduleApp</Text>
            <View style={styles.appPill}><Text style={styles.appPillText}>LỊCH HỌC</Text></View>
          </View>
          <Text style={styles.studentText}>Sinh viên: Trần Huỳnh Vũ · CD-CNTT18B33</Text>
        </View>
        <View style={styles.summaryBadge}>
          <Text style={styles.summaryBadgeText}>{totalClasses} môn/tuần</Text>
        </View>
      </View>
    </View>
  );
}
```

### 4.2. Thanh 7 ngày trong tuần hàng ngang & Trạng thái không có lịch học (`App.js`)
* **Thay đổi:** Hiển thị `T2` → `CN` trên một hàng ngang bằng Flexbox (`flexDirection: 'row'`, `flex: 1`), ngày đang chọn nổi bật màu `#0284C7` phóng to nhẹ `scale: 1.05`, kèm `ListEmptyComponent` thông báo khi ngày được chọn không có lịch học (Thứ 7 / Chủ nhật).

```jsx
// App.js
<View style={styles.daysRow}>
  {WEEK_DAYS.map((day) => {
    const active = day.id === selectedDayId;
    return (
      <TouchableOpacity
        key={day.id}
        style={[styles.dayChip, active && styles.dayChipActive]}
        onPress={() => setSelectedDayId(day.id)}
      >
        <Text style={[styles.dayShort, active && styles.dayShortActive]}>{day.shortLabel}</Text>
        <Text style={[styles.dayNum, active && styles.dayNumActive]}>{day.dateNum}</Text>
      </TouchableOpacity>
    );
  })}
</View>
```

### 4.3. Component `ScheduleCard.js` — Phân biệt màu sắc theo từng môn học
* **Thay đổi:** Mỗi môn học có mã màu riêng (`item.color`, `item.bgLight`) gán cho viền trái `borderLeftWidth: 6`, mã môn học và giờ học; hiển thị đầy đủ tên môn, giờ học, phòng học và giảng viên.

```jsx
// components/ScheduleCard.js
<View style={[styles.scheduleCard, { borderLeftColor: item.color }]}>
  <View style={styles.cardTopRow}>
    <View style={[styles.codePill, { backgroundColor: item.bgLight }]}>
      <Text style={[styles.codeText, { color: item.color }]}>{item.code}</Text>
    </View>
    <View style={styles.typePill}><Text style={styles.typeText}>{item.type}</Text></View>
  </View>
  <Text style={styles.subjectName}>{item.subject}</Text>
  ...
</View>
```
