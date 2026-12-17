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

## 📂 2. CẤU TRÚC THƯ MỤC & CÁC COMPONENT

Ứng dụng sử dụng **`expo-file-system`** để lưu toàn bộ ghi chú (`code`, `title`, `content`, `category`, `updatedAt`) vào tệp **`notes.json`**, hiển thị bằng **`FlatList`**, thống kê số lượng theo từng danh mục, hỗ trợ **sao lưu / khôi phục (`notes_backup.json`)** và xử lý tệp không tồn tại / JSON không hợp lệ:

```text
Bai04/Bt02/
├── App.js                           # Kết xuất FlatList, thêm/sửa/xóa/tìm kiếm, sao lưu & khôi phục
├── app.json & package.json          # Cấu hình Expo (name: NotebookApp, expo-file-system ~18.0.0)
├── data/
│   └── sampleNotes.js               # 4 danh mục & 10 ghi chú mẫu (NB01–NB10) phục vụ kiểm thử
├── services/
│   └── notesFileService.js          # Đọc/Ghi/Sao lưu/Khôi phục/Xóa tệp notes.json & kiểm tra JSON
├── styles/
│   └── notebookStyles.js            # External StyleSheet (Platform.select, Stats Grid, NoteCard)
├── components/
│   ├── Header.js                    # Thanh tiêu đề NotebookApp + bộ đếm notes.json
│   ├── CategoryStatsCard.js         # Thống kê số lượng theo danh mục + nút Sao lưu / Khôi phục / Xóa tệp
│   ├── NoteFormCard.js              # Form nhập Mã, Tiêu đề, Nội dung, Danh mục + nút "+ 10 mẫu"
│   └── NoteCard.js                  # Thẻ hiển thị từng ghi chú trong FlatList
└── images/
    └── giao-dien-notebookapp.png    # Ảnh so sánh giao diện trước/sau & trạng thái lỗi tệp JSON
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện NotebookApp trước và sau khi sử dụng expo-file-system](images/giao-dien-notebookapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Đọc, ghi, sao lưu, khôi phục & kiểm tra lỗi tệp `notes.json` (`services/notesFileService.js`)
* **Thay đổi:** Kiểm tra `FileSystem.getInfoAsync(NOTES_FILE_URI)` trước khi đọc; kiểm tra cấu trúc mảng ghi chú trong `parseAndValidateNotes()` để phát hiện JSON hỏng/không hợp lệ và trả về thông báo lỗi an toàn.

```javascript
// services/notesFileService.js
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

---

### 4.2. Component `CategoryStatsCard.js` — Thống kê theo từng danh mục & Nút Sao lưu / Khôi phục
* **Trước:** Không hiển thị số lượng ghi chú từng nhóm và không có khu vực thao tác sao lưu tệp.
* **Sau:** Hiển thị lưới thống kê từng danh mục (**Học tập**, **Công việc**, **Cá nhân**, **Tài chính**) cùng bộ 3 nút **`⇪ Sao lưu tệp`**, **`↺ Khôi phục`**, **`✕ Xóa tệp`**.

---

### 4.3. Component `NoteCard.js` & `FlatList` trong `App.js`
* **Thay đổi:** Kết xuất danh sách bằng `FlatList` với `NoteCard` hiển thị đầy đủ badge **`code`**, **`category`**, **`updatedAt`**, tiêu đề, nội dung và nút Sửa / Xóa trực quan.
