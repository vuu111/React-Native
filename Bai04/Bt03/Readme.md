<div align="center">

# 🎓 BÀI TẬP 3: ỨNG DỤNG QUẢN LÝ SINH VIÊN (`StudentApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20SQLite-StudentApp-2563EB?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 4: Cơ sở dữ liệu và lưu trữ trên thiết bị di động · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai04 → Bt03`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `StudentApp`)

* **Link Expo Snack (`StudentApp`):** *(Cập nhật đúng URL Snack sau khi lưu với tên **`StudentApp`** trên tài khoản Expo của bạn)*

---

## 🗄️ 2. THIẾT KẾ CƠ SỞ DỮ LIỆU (`classes` 1–N `students`)

Cơ sở dữ liệu SQLite (`student_app.db`) gồm hai bảng có quan hệ **một–nhiều** với ràng buộc khóa ngoại (`PRAGMA foreign_keys = ON`):

| Bảng | Các trường dữ liệu | Ràng buộc |
| --- | --- | --- |
| **`classes`** | `id`, `name` | `id` PRIMARY KEY AUTOINCREMENT, `name` NOT NULL UNIQUE (`COLLATE NOCASE`) |
| **`students`** | `id`, `class_id`, `code`, `fullname`, `email`, `phone`, `score` | `id` PRIMARY KEY AUTOINCREMENT, `code` NOT NULL UNIQUE (`COLLATE NOCASE`), `score` CHECK (`0 <= score <= 10`), `class_id` FOREIGN KEY → `classes(id) ON DELETE RESTRICT` |

* **Dữ liệu kiểm thử khởi tạo sẵn:** **4 lớp học** (`CĐ-CNTT18A`, `CĐ-CNTT18B`, `CĐ-TKĐH18A`, `CĐ-QTKD18A`) và **24 sinh viên** (`SV001`–`SV024`), chỉ nạp lần đầu khi cả 2 bảng trống để đảm bảo **không mất dữ liệu khi khởi động lại ứng dụng**.

---

## 📂 3. CẤU TRÚC THƯ MỤC & CÁC COMPONENT

```text
Bai04/Bt03/
├── App.js                        # Điều phối màn hình, tab Sinh viên / Lớp học, CRUD & xác nhận xóa
├── app.json & package.json       # Cấu hình Expo SDK 52 (name: StudentApp, expo-sqlite ~15.0.0)
├── data/
│   └── sampleData.js             # Dữ liệu mẫu: 4 lớp học và 24 sinh viên phục vụ kiểm thử
├── services/
│   └── studentDb.js              # Module xử lý CSDL tách riêng (SQL có tham số ?, CRUD, thống kê)
├── utils/
│   └── validators.js             # Kiểm tra dữ liệu đầu vào (tên lớp, mã SV, họ tên, email, SĐT, điểm 0–10)
├── styles/
│   └── studentStyles.js          # External StyleSheet đồng bộ phong cách Bài 4
├── components/
│   ├── Header.js                 # Tiêu đề StudentApp + tổng quan nhanh số lớp, số SV, điểm TB chung
│   ├── ClassStatsCard.js         # CRUD lớp học + thống kê số lượng SV & điểm TB từng lớp
│   ├── StudentFormCard.js        # Biểu mẫu thêm / sửa sinh viên + chọn lớp học bằng chip
│   ├── StudentToolbar.js         # Tìm kiếm (mã / họ tên), lọc theo lớp, sắp xếp (họ tên / điểm)
│   ├── StudentCard.js            # Thẻ sinh viên trong FlatList kèm huy hiệu điểm và xếp loại
│   └── WebConfirmModal.js        # Hộp thoại xác nhận xóa tương thích nền tảng Web
└── images/
    └── giao-dien-studentapp.png  # (Thêm ảnh chụp màn hình chạy thử trên Expo vào đây)
```

> **Lưu ý nền tảng Web:** Trên **Android/iOS (Expo Go / build native)**, `services/studentDb.js` chạy trực tiếp bằng **`expo-sqlite`** với truy vấn SQL có tham số (`?`). Riêng tab **Web** (nếu trình duyệt/Snack không cấp COOP/COEP header cho SQLite WASM), module tự chuyển sang bộ lưu trữ tương đương trên `localStorage` để bản xem trước Web vẫn hoạt động đầy đủ.

---

## 📷 4. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

*(Chụp ảnh giao diện thực tế sau khi chạy trên Expo Go / thiết bị ảo — gồm tab **Sinh viên**, tab **Lớp học & Thống kê**, thao tác tìm kiếm/lọc/sắp xếp và lưu vào `images/giao-dien-studentapp.png` rồi bỏ chú thích dòng bên dưới:)*

`<!-- ![Giao diện StudentApp sử dụng expo-sqlite](images/giao-dien-studentapp.png) -->`

---

## 💻 5. CÁC DÒNG CODE TIÊU BIỂU CỦA CÁC THÀNH PHẦN & COMPONENT

### 5.1. Khởi tạo bảng quan hệ 1–N và ràng buộc khóa ngoại (`services/studentDb.js`)

```javascript
await db.execAsync(`
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE COLLATE NOCASE
  );
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id INTEGER NOT NULL,
    code TEXT NOT NULL UNIQUE COLLATE NOCASE,
    fullname TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    score REAL NOT NULL CHECK (score >= 0 AND score <= 10),
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE RESTRICT
  );
`);
```

### 5.2. Thống kê số lượng sinh viên và điểm trung bình từng lớp (`getClassesWithStats`)

```javascript
return db.getAllAsync(`
  SELECT
    c.id,
    c.name,
    COUNT(s.id) AS student_count,
    ROUND(AVG(s.score), 2) AS avg_score
  FROM classes c
  LEFT JOIN students s ON s.class_id = c.id
  GROUP BY c.id, c.name
  ORDER BY c.name COLLATE NOCASE ASC;
`);
```

### 5.3. Tìm kiếm, lọc theo lớp và sắp xếp bằng truy vấn SQL có tham số (`getStudents`)

```javascript
if (classId !== null && classId !== undefined) {
  conditions.push('s.class_id = ?');
  params.push(Number(classId));
}
if (cleanSearch) {
  const likePattern = `%${cleanSearch}%`;
  conditions.push('(LOWER(s.code) LIKE ? OR LOWER(s.fullname) LIKE ?)');
  params.push(likePattern, likePattern);
}
```

### 5.4. Kiểm tra trùng mã sinh viên và thêm bản ghi (`addStudent`)

```javascript
const duplicate = await db.getFirstAsync(
  'SELECT id FROM students WHERE LOWER(code) = LOWER(?);',
  [cleanCode]
);
if (duplicate) {
  throw new Error(`Mã sinh viên "${cleanCode}" đã tồn tại!`);
}

await db.runAsync(
  `INSERT INTO students (class_id, code, fullname, email, phone, score)
   VALUES (?, ?, ?, ?, ?, ?);`,
  [Number(class_id), cleanCode, fullname.trim(), email.trim().toLowerCase(), phone.trim(), Number(score)]
);
```

### 5.5. Kiểm tra dữ liệu đầu vào (`utils/validators.js`)

* Kiểm tra tên lớp không rỗng (≥ 2 ký tự).
* Kiểm tra mã SV (3–20 ký tự, không dấu cách), họ tên (≥ 2 ký tự), email đúng định dạng, số điện thoại (9–11 chữ số), điểm hợp lệ trong khoảng `0–10` và đã chọn lớp học.

---

## ✅ 6. DANH SÁCH CHỨC NĂNG ĐÁP ỨNG ĐỀ BÀI

- [x] Thiết kế 2 bảng quan hệ 1–N: `classes(id, name)` và `students(id, class_id, code, fullname, email, phone, score)`.
- [x] Thêm, sửa, xóa và hiển thị danh sách lớp học (chặn xóa lớp khi vẫn còn sinh viên).
- [x] Thêm, sửa, xóa và hiển thị danh sách sinh viên.
- [x] Tìm kiếm sinh viên theo mã hoặc họ tên.
- [x] Lọc sinh viên theo lớp học (qua chip lọc hoặc bấm trực tiếp vào thẻ lớp).
- [x] Sắp xếp sinh viên theo họ tên (`A–Z` / `Z–A`) hoặc điểm (`Cao–Thấp` / `Thấp–Cao`).
- [x] Thống kê số lượng sinh viên và điểm trung bình của từng lớp.
- [x] Kiểm tra dữ liệu đầu vào và không cho phép trùng mã sinh viên.
- [x] Sử dụng truy vấn SQL có tham số (`?`).
- [x] Tách riêng module xử lý CSDL (`services/studentDb.js`) khỏi giao diện.
- [x] Sử dụng thư viện `expo-sqlite` (`~15.0.0`) và dữ liệu khởi tạo sẵn 4 lớp + 24 sinh viên (đáp ứng ≥ 3 lớp, ≥ 20 sinh viên).

## 🚀 7. HƯỚNG DẪN CHẠY CỤC BỘ

```bash
cd "C:\vu2222\Bai04\Bt03"
npm install
npx expo start
```

Quét mã QR bằng **Expo Go** trên Android/iOS để kiểm thử trực tiếp với **`expo-sqlite`**.
