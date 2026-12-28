import { Platform } from 'react-native';
import { SAMPLE_CLASSES, SAMPLE_STUDENTS } from '../data/sampleData';

/**
 * Module xử lý cơ sở dữ liệu tách riêng khỏi giao diện (Bai04 / Bt03 - StudentApp)
 * - Trên Android/iOS (Expo Go / build native): sử dụng `expo-sqlite` với truy vấn SQL có tham số (?)
 *   và ràng buộc khóa ngoại `PRAGMA foreign_keys = ON`.
 * - Trên Web (trình duyệt / tab Web trên Snack không hỗ trợ WASM SQLite COOP/COEP):
 *   dùng bộ lưu trữ tương đương trên `localStorage` để bản xem trước Web vẫn hoạt động đầy đủ.
 */

const DB_NAME = 'student_app.db';
const WEB_STORAGE_KEY = '@studentapp_sqlite_fallback_v1';

const isWeb = Platform.OS === 'web';
let dbPromise = null;

// ============================================================
// BỘ LƯU TRỮ WEB FALLBACK (CHỈ CHẠY KHI Platform.OS === 'web')
// ============================================================
const readWebStore = () => {
  try {
    const raw = globalThis?.localStorage?.getItem(WEB_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.classes) || !Array.isArray(parsed?.students)) {
      return null;
    }
    return parsed;
  } catch (_) {
    return null;
  }
};

const writeWebStore = (store) => {
  globalThis?.localStorage?.setItem(WEB_STORAGE_KEY, JSON.stringify(store));
};

const seedWebStore = () => {
  const classes = SAMPLE_CLASSES.map((name, idx) => ({
    id: idx + 1,
    name,
  }));
  const classMap = new Map(classes.map((c) => [c.name, c.id]));
  const students = SAMPLE_STUDENTS.map((s, idx) => ({
    id: idx + 1,
    class_id: classMap.get(s.className),
    code: s.code,
    fullname: s.fullname,
    email: s.email,
    phone: s.phone,
    score: s.score,
  }));
  const store = {
    nextClassId: classes.length + 1,
    nextStudentId: students.length + 1,
    classes,
    students,
  };
  writeWebStore(store);
  return store;
};

const ensureWebStore = () => {
  const existing = readWebStore();
  if (existing && (existing.classes.length > 0 || existing.students.length > 0)) {
    return existing;
  }
  return seedWebStore();
};

// ============================================================
// KẾT NỐI & KHỞI TẠO SQLITE (ANDROID / IOS)
// ============================================================
const getDatabase = async () => {
  if (isWeb) return null;
  if (!dbPromise) {
    dbPromise = (async () => {
      // Nạp động expo-sqlite chỉ trên native để tránh lỗi WASM trên Snack Web
      const SQLite = await import('expo-sqlite');
      const db = await SQLite.openDatabaseAsync(DB_NAME);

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

      // Chỉ tự động seed dữ liệu mẫu khi cả 2 bảng đang trống
      const classCountRow = await db.getFirstAsync(
        'SELECT COUNT(*) AS total FROM classes;'
      );
      const studentCountRow = await db.getFirstAsync(
        'SELECT COUNT(*) AS total FROM students;'
      );

      if ((classCountRow?.total ?? 0) === 0 && (studentCountRow?.total ?? 0) === 0) {
        await insertSampleRowsIntoSQLite(db);
      }

      return db;
    })();
  }
  return dbPromise;
};

const insertSampleRowsIntoSQLite = async (db) => {
  const classIdByName = new Map();

  for (const name of SAMPLE_CLASSES) {
    const result = await db.runAsync(
      'INSERT INTO classes (name) VALUES (?);',
      [name]
    );
    classIdByName.set(name, result.lastInsertRowId);
  }

  for (const s of SAMPLE_STUDENTS) {
    const classId = classIdByName.get(s.className);
    await db.runAsync(
      `INSERT INTO students (class_id, code, fullname, email, phone, score)
       VALUES (?, ?, ?, ?, ?, ?);`,
      [classId, s.code, s.fullname, s.email, s.phone, s.score]
    );
  }
};

/**
 * Khởi tạo cơ sở dữ liệu khi ứng dụng mở lên
 */
export const initDatabase = async () => {
  if (isWeb) {
    ensureWebStore();
    return { engine: 'web-localStorage' };
  }
  await getDatabase();
  return { engine: 'expo-sqlite' };
};

/**
 * Đặt lại dữ liệu mẫu (4 lớp, 24 sinh viên) để kiểm thử
 */
export const resetSampleData = async () => {
  if (isWeb) {
    seedWebStore();
    return true;
  }
  const db = await getDatabase();
  await db.execAsync('DELETE FROM students; DELETE FROM classes;');
  await insertSampleRowsIntoSQLite(db);
  return true;
};

// ============================================================
// NGHIỆP VỤ BẢNG classes (1) — CÓ THỐNG KÊ SỐ SV & ĐIỂM TB
// ============================================================
export const getClassesWithStats = async () => {
  if (isWeb) {
    const store = ensureWebStore();
    return store.classes
      .map((cls) => {
        const list = store.students.filter((s) => s.class_id === cls.id);
        const avg =
          list.length > 0
            ? list.reduce((sum, s) => sum + Number(s.score), 0) / list.length
            : null;
        return {
          id: cls.id,
          name: cls.name,
          student_count: list.length,
          avg_score: avg !== null ? Math.round(avg * 100) / 100 : null,
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  }

  const db = await getDatabase();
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
};

export const addClass = async (name) => {
  const cleanName = name.trim();
  if (isWeb) {
    const store = ensureWebStore();
    const exists = store.classes.some(
      (c) => c.name.toLowerCase() === cleanName.toLowerCase()
    );
    if (exists) {
      throw new Error(`Lớp "${cleanName}" đã tồn tại!`);
    }
    const newCls = { id: store.nextClassId++, name: cleanName };
    store.classes.push(newCls);
    writeWebStore(store);
    return newCls.id;
  }

  const db = await getDatabase();
  const duplicate = await db.getFirstAsync(
    'SELECT id FROM classes WHERE LOWER(name) = LOWER(?);',
    [cleanName]
  );
  if (duplicate) {
    throw new Error(`Lớp "${cleanName}" đã tồn tại!`);
  }
  const result = await db.runAsync(
    'INSERT INTO classes (name) VALUES (?);',
    [cleanName]
  );
  return result.lastInsertRowId;
};

export const updateClass = async (id, name) => {
  const cleanName = name.trim();
  if (isWeb) {
    const store = ensureWebStore();
    const exists = store.classes.some(
      (c) => c.id !== id && c.name.toLowerCase() === cleanName.toLowerCase()
    );
    if (exists) {
      throw new Error(`Tên lớp "${cleanName}" đã tồn tại!`);
    }
    store.classes = store.classes.map((c) =>
      c.id === id ? { ...c, name: cleanName } : c
    );
    writeWebStore(store);
    return true;
  }

  const db = await getDatabase();
  const duplicate = await db.getFirstAsync(
    'SELECT id FROM classes WHERE LOWER(name) = LOWER(?) AND id != ?;',
    [cleanName, id]
  );
  if (duplicate) {
    throw new Error(`Tên lớp "${cleanName}" đã tồn tại!`);
  }
  await db.runAsync('UPDATE classes SET name = ? WHERE id = ?;', [
    cleanName,
    id,
  ]);
  return true;
};

export const deleteClass = async (id) => {
  if (isWeb) {
    const store = ensureWebStore();
    const count = store.students.filter((s) => s.class_id === id).length;
    if (count > 0) {
      throw new Error(
        `Không thể xóa lớp vì vẫn còn ${count} sinh viên. Hãy chuyển hoặc xóa sinh viên trước.`
      );
    }
    store.classes = store.classes.filter((c) => c.id !== id);
    writeWebStore(store);
    return true;
  }

  const db = await getDatabase();
  const countRow = await db.getFirstAsync(
    'SELECT COUNT(*) AS total FROM students WHERE class_id = ?;',
    [id]
  );
  if ((countRow?.total ?? 0) > 0) {
    throw new Error(
      `Không thể xóa lớp vì vẫn còn ${countRow.total} sinh viên. Hãy chuyển hoặc xóa sinh viên trước.`
    );
  }
  await db.runAsync('DELETE FROM classes WHERE id = ?;', [id]);
  return true;
};

// ============================================================
// NGHIỆP VỤ BẢNG students (N) — TÌM KIẾM, LỌC, SẮP XẾP
// ============================================================
export const getStudents = async ({
  search = '',
  classId = null,
  sortBy = 'fullname',
  sortDir = 'ASC',
} = {}) => {
  const cleanSearch = search.trim().toLowerCase();
  const safeSortBy = sortBy === 'score' ? 'score' : 'fullname';
  const safeSortDir = sortDir === 'DESC' ? 'DESC' : 'ASC';

  if (isWeb) {
    const store = ensureWebStore();
    const classMap = new Map(store.classes.map((c) => [c.id, c.name]));

    let rows = store.students.map((s) => ({
      ...s,
      class_name: classMap.get(s.class_id) || 'Không rõ',
    }));

    if (classId !== null && classId !== undefined) {
      rows = rows.filter((s) => s.class_id === Number(classId));
    }
    if (cleanSearch) {
      rows = rows.filter(
        (s) =>
          s.code.toLowerCase().includes(cleanSearch) ||
          s.fullname.toLowerCase().includes(cleanSearch)
      );
    }

    rows.sort((a, b) => {
      if (safeSortBy === 'score') {
        const diff = Number(a.score) - Number(b.score);
        if (diff !== 0) return safeSortDir === 'DESC' ? -diff : diff;
        return a.fullname.localeCompare(b.fullname, 'vi');
      }
      const cmp = a.fullname.localeCompare(b.fullname, 'vi');
      return safeSortDir === 'DESC' ? -cmp : cmp;
    });
    return rows;
  }

  const db = await getDatabase();
  const conditions = [];
  const params = [];

  if (classId !== null && classId !== undefined) {
    conditions.push('s.class_id = ?');
    params.push(Number(classId));
  }
  if (cleanSearch) {
    const likePattern = `%${cleanSearch}%`;
    conditions.push('(LOWER(s.code) LIKE ? OR LOWER(s.fullname) LIKE ?)');
    params.push(likePattern, likePattern);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderClause =
    safeSortBy === 'score'
      ? `ORDER BY s.score ${safeSortDir}, s.fullname COLLATE NOCASE ASC`
      : `ORDER BY s.fullname COLLATE NOCASE ${safeSortDir}`;

  return db.getAllAsync(
    `
    SELECT
      s.id,
      s.class_id,
      s.code,
      s.fullname,
      s.email,
      s.phone,
      s.score,
      c.name AS class_name
    FROM students s
    INNER JOIN classes c ON c.id = s.class_id
    ${whereClause}
    ${orderClause};
    `,
    params
  );
};

export const addStudent = async ({
  class_id,
  code,
  fullname,
  email,
  phone,
  score,
}) => {
  const cleanCode = code.trim().toUpperCase();

  if (isWeb) {
    const store = ensureWebStore();
    const classExists = store.classes.some((c) => c.id === Number(class_id));
    if (!classExists) {
      throw new Error('Lớp học đã chọn không tồn tại!');
    }
    const duplicate = store.students.some(
      (s) => s.code.toLowerCase() === cleanCode.toLowerCase()
    );
    if (duplicate) {
      throw new Error(`Mã sinh viên "${cleanCode}" đã tồn tại!`);
    }
    const row = {
      id: store.nextStudentId++,
      class_id: Number(class_id),
      code: cleanCode,
      fullname: fullname.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      score: Number(score),
    };
    store.students.push(row);
    writeWebStore(store);
    return row.id;
  }

  const db = await getDatabase();
  const duplicate = await db.getFirstAsync(
    'SELECT id FROM students WHERE LOWER(code) = LOWER(?);',
    [cleanCode]
  );
  if (duplicate) {
    throw new Error(`Mã sinh viên "${cleanCode}" đã tồn tại!`);
  }

  const result = await db.runAsync(
    `INSERT INTO students (class_id, code, fullname, email, phone, score)
     VALUES (?, ?, ?, ?, ?, ?);`,
    [
      Number(class_id),
      cleanCode,
      fullname.trim(),
      email.trim().toLowerCase(),
      phone.trim(),
      Number(score),
    ]
  );
  return result.lastInsertRowId;
};

export const updateStudent = async (
  id,
  { class_id, code, fullname, email, phone, score }
) => {
  const cleanCode = code.trim().toUpperCase();

  if (isWeb) {
    const store = ensureWebStore();
    const classExists = store.classes.some((c) => c.id === Number(class_id));
    if (!classExists) {
      throw new Error('Lớp học đã chọn không tồn tại!');
    }
    const duplicate = store.students.some(
      (s) => s.id !== id && s.code.toLowerCase() === cleanCode.toLowerCase()
    );
    if (duplicate) {
      throw new Error(`Mã sinh viên "${cleanCode}" đã tồn tại ở bản ghi khác!`);
    }
    store.students = store.students.map((s) =>
      s.id === id
        ? {
            ...s,
            class_id: Number(class_id),
            code: cleanCode,
            fullname: fullname.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim(),
            score: Number(score),
          }
        : s
    );
    writeWebStore(store);
    return true;
  }

  const db = await getDatabase();
  const duplicate = await db.getFirstAsync(
    'SELECT id FROM students WHERE LOWER(code) = LOWER(?) AND id != ?;',
    [cleanCode, id]
  );
  if (duplicate) {
    throw new Error(`Mã sinh viên "${cleanCode}" đã tồn tại ở bản ghi khác!`);
  }

  await db.runAsync(
    `UPDATE students
     SET class_id = ?, code = ?, fullname = ?, email = ?, phone = ?, score = ?
     WHERE id = ?;`,
    [
      Number(class_id),
      cleanCode,
      fullname.trim(),
      email.trim().toLowerCase(),
      phone.trim(),
      Number(score),
      id,
    ]
  );
  return true;
};

export const deleteStudent = async (id) => {
  if (isWeb) {
    const store = ensureWebStore();
    store.students = store.students.filter((s) => s.id !== id);
    writeWebStore(store);
    return true;
  }

  const db = await getDatabase();
  await db.runAsync('DELETE FROM students WHERE id = ?;', [id]);
  return true;
};

/**
 * Thống kê tổng quan toàn trường
 */
export const getOverallStats = async () => {
  if (isWeb) {
    const store = ensureWebStore();
    const totalStudents = store.students.length;
    const avgScore =
      totalStudents > 0
        ? Math.round(
            (store.students.reduce((sum, s) => sum + Number(s.score), 0) /
              totalStudents) *
              100
          ) / 100
        : null;
    return {
      totalClasses: store.classes.length,
      totalStudents,
      avgScore,
    };
  }

  const db = await getDatabase();
  const classRow = await db.getFirstAsync('SELECT COUNT(*) AS total FROM classes;');
  const studentRow = await db.getFirstAsync(
    'SELECT COUNT(*) AS total, ROUND(AVG(score), 2) AS avg_score FROM students;'
  );
  return {
    totalClasses: classRow?.total ?? 0,
    totalStudents: studentRow?.total ?? 0,
    avgScore: studentRow?.avg_score ?? null,
  };
};
