<div align="center">

# 📓 BÀI TẬP 2: ỨNG DỤNG SỔ TAY CÁ NHÂN (`NotebookApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-NotebookApp-F59E0B?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 4: Cơ sở dữ liệu và lưu trữ trên thiết bị di động · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai04 → Bt02`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `NotebookApp`)

* **Link Expo Snack (`NotebookApp`):** `https://snack.expo.dev/@tranvu1111/notebookapp` *(Cập nhật đúng URL Snack sau khi lưu với tên **`NotebookApp`** trên tài khoản Expo của bạn)*

---

## 🗂️ 2. THIẾT KẾ LƯU TRỮ TỆP JSON (`notes.json` & `notes_backup.json`)

Ứng dụng sử dụng **`expo-file-system`** (`~18.0.0`) lưu trữ mảng ghi chú tại **`FileSystem.documentDirectory/notes.json`** và bản sao lưu tại **`FileSystem.documentDirectory/notes_backup.json`**:

| Trường dữ liệu | Kiểu | Mô tả |
| --- | --- | --- |
| **`code`** | `string` | Mã ghi chú duy nhất (VD: `NB01`, tự viết hoa, không cho phép trùng) |
| **`title`** | `string` | Tiêu đề ghi chú (bắt buộc) |
| **`content`** | `string` | Nội dung chi tiết ghi chú (bắt buộc) |
| **`category`** | `string` | Danh mục thuộc 1 trong 4 nhóm: `Học tập`, `Công việc`, `Cá nhân`, `Tài chính` |
| **`updatedAt`** | `string` | Ngày cập nhật gần nhất theo định dạng `DD/MM/YYYY` |

* **Dữ liệu kiểm thử khởi tạo sẵn (`data/sampleNotes.js`):** **10 ghi chú mẫu (`NB01`–`NB10`)** phân bổ trên 4 danh mục (**Học tập: 4**, **Công việc: 2**, **Cá nhân: 2**, **Tài chính: 2**). Khi mở ứng dụng lần đầu mà chưa có `notes.json`, app tự tạo sẵn 10 ghi chú này.

---

## 📂 3. CẤU TRÚC THƯ MỤC & CÁC COMPONENT

```text
Bai04/Bt02/
├── App.js                           # Kết xuất FlatList, CRUD, tìm kiếm, lọc danh mục, sao lưu & khôi phục
├── app.json & package.json          # Cấu hình Expo SDK 52 (name: NotebookApp, expo-file-system ~18.0.0)
├── data/
│   └── sampleNotes.js               # 4 danh mục & 10 ghi chú mẫu (NB01–NB10) phục vụ kiểm thử
├── services/
│   └── notesFileService.js          # Đọc / Ghi / Sao lưu / Khôi phục / Xóa tệp & kiểm tra JSON
├── styles/
│   └── notebookStyles.js            # External StyleSheet (Platform.select, Stats Grid, NoteCard)
├── components/
│   ├── Header.js                    # Thanh tiêu đề NotebookApp + bộ đếm notes.json
│   ├── CategoryStatsCard.js         # Thống kê số lượng từng danh mục + Sao lưu / Khôi phục / Xóa tệp
│   ├── NoteFormCard.js              # Form nhập Mã, Tiêu đề, Nội dung, Danh mục + nút "+ 10 mẫu"
│   └── NoteCard.js                  # Thẻ hiển thị từng ghi chú trong FlatList
└── images/
    └── giao-dien-notebookapp.png    # Hình minh họa thiết kế so sánh giao diện trước/sau & lỗi JSON
```

> **Lưu ý nền tảng Web:** Trên **Android/iOS (Expo Go / build native)**, `services/notesFileService.js` thao tác trực tiếp với tệp `notes.json` và `notes_backup.json` thông qua **`expo-file-system`**. Riêng tab **Web** (`Platform.OS === 'web'`), module tự dùng `localStorage` để bản xem trước vẫn hoạt động đầy đủ.

---

## 📷 4. HÌNH ẢNH MINH HỌA & SO SÁNH GIAO DIỆN

![So sánh giao diện NotebookApp trước và sau khi sử dụng expo-file-system](images/giao-dien-notebookapp.png)

*(Hình trên là minh họa thiết kế tổng hợp từ mã nguồn `NotebookApp` và số liệu thật trong `data/sampleNotes.js`. Bạn có thể bổ sung thêm ảnh chụp màn hình chạy thực tế trên Expo Go khi kiểm thử thiết bị nếu giảng viên yêu cầu.)*

---

## 💻 5. CÁC ĐOẠN CODE TIÊU BIỂU CỦA CÁC THÀNH PHẦN & COMPONENT

### 5.1. Đọc & kiểm tra tính hợp lệ của tệp `notes.json` (`services/notesFileService.js`)

Kiểm tra tệp có tồn tại bằng `FileSystem.getInfoAsync(NOTES_FILE_URI)` trước khi đọc; kiểm tra cấu trúc mảng và các trường bắt buộc trong `parseAndValidateNotes()` để phát hiện JSON hỏng và tránh văng ứng dụng.

```javascript
const parseAndValidateNotes = (rawText) => {
  const parsed = JSON.parse(rawText);
  if (!Array.isArray(parsed) || !parsed.every(isValidNoteItem)) {
    throw new Error('INVALID_NOTES_SCHEMA');
  }
  return parsed;
};

export const readNotesFile = async () => {
  try {
    const info = await FileSystem.getInfoAsync(NOTES_FILE_URI);
    if (!info.exists) {
      return { exists: false, notes: [], error: null };
    }
    const raw = await FileSystem.readAsStringAsync(NOTES_FILE_URI);
    const notes = parseAndValidateNotes(raw);
    return { exists: true, notes, error: null };
  } catch (err) {
    return {
      exists: true,
      notes: [],
      error: 'Không thể đọc hoặc dữ liệu trong notes.json không hợp lệ!',
    };
  }
};
```

### 5.2. Sao lưu, khôi phục & xóa tệp (`backupNotesFile`, `restoreNotesFromBackup`, `deleteNotesFile`)

```javascript
export const backupNotesFile = async () => {
  const info = await FileSystem.getInfoAsync(NOTES_FILE_URI);
  if (!info.exists) throw new Error('FILE_NOT_FOUND');
  const raw = await FileSystem.readAsStringAsync(NOTES_FILE_URI);
  parseAndValidateNotes(raw);
  await FileSystem.writeAsStringAsync(BACKUP_FILE_URI, raw);
  return true;
};

export const restoreNotesFromBackup = async () => {
  const backupInfo = await FileSystem.getInfoAsync(BACKUP_FILE_URI);
  if (!backupInfo.exists) throw new Error('BACKUP_NOT_FOUND');
  const raw = await FileSystem.readAsStringAsync(BACKUP_FILE_URI);
  const notes = parseAndValidateNotes(raw);
  await FileSystem.writeAsStringAsync(NOTES_FILE_URI, raw);
  return notes;
};
```

### 5.3. Thống kê theo từng danh mục (`components/CategoryStatsCard.js`)

* **Trước:** Không hiển thị số lượng ghi chú theo từng nhóm và không có nút thao tác sao lưu tệp.
* **Sau:** Đếm tự động từng danh mục (**Học tập**, **Công việc**, **Cá nhân**, **Tài chính**) và bố trí 3 nút **`⇪ Sao lưu tệp`**, **`↺ Khôi phục`**, **`✕ Xóa tệp`**:

```javascript
const counts = NOTEBOOK_CATEGORIES.reduce((acc, cat) => {
  acc[cat] = notes.filter((n) => n.category === cat).length;
  return acc;
}, {});
```

### 5.4. Kết xuất `FlatList` với `NoteCard.js` & lọc tìm kiếm (`App.js`)

* Hiển thị đầy đủ badge **`code`**, **`category`**, **`updatedAt`**, tiêu đề, nội dung và cặp nút **Sửa / Xóa** (trên mobile có `Alert.alert` xác nhận xóa).
* Hỗ trợ tìm kiếm theo **mã, tiêu đề hoặc nội dung** kết hợp lọc theo chip danh mục (**Tất cả**, **Học tập**, **Công việc**, **Cá nhân**, **Tài chính**).

---

## ✅ 6. DANH SÁCH CHỨC NĂNG ĐÁP ỨNG ĐỀ BÀI

- [x] Lưu trữ toàn bộ ghi chú xuống tệp **`notes.json`** bằng **`expo-file-system`** (`~18.0.0`).
- [x] Đầy đủ thao tác **thêm, sửa, xóa, hiển thị** ghi chú bằng **`FlatList`**.
- [x] Kiểm tra đầu vào rỗng và không cho phép **trùng mã ghi chú**.
- [x] Tìm kiếm theo mã / tiêu đề / nội dung và **lọc theo danh mục**.
- [x] Thống kê **tổng số ghi chú** và số lượng theo từng danh mục (**Học tập, Công việc, Cá nhân, Tài chính**).
- [x] **Sao lưu** (`notes_backup.json`), **khôi phục** từ bản sao lưu và **xóa tệp `notes.json`** (có xác nhận trên mobile).
- [x] Xử lý an toàn khi **tệp chưa tồn tại** hoặc **dữ liệu JSON không hợp lệ**.
- [x] Dữ liệu mẫu khởi tạo sẵn **10 ghi chú (`NB01`–`NB10`)** và nút **`+ 10 mẫu`** phục vụ kiểm thử nhanh.
- [x] Tách riêng tầng xử lý tệp (`services/notesFileService.js`), dữ liệu mẫu, style và từng component giao diện.

---

## 🚀 7. HƯỚNG DẪN CHẠY CỤC BỘ

```bash
cd Bai04/Bt02
npm install
npx expo start
```

Quét mã QR bằng **Expo Go** trên Android/iOS để kiểm thử trực tiếp việc đọc, ghi, sao lưu và khôi phục tệp **`notes.json`** bằng **`expo-file-system`**.
