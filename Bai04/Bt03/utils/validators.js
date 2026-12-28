const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[0-9]{9,11}$/;
const CODE_REGEX = /^[A-Z0-9_-]{3,20}$/;

/**
 * Kiểm tra dữ liệu tên lớp học
 */
export const validateClassName = (rawName) => {
  const name = (rawName || '').trim();
  if (!name) {
    return { valid: false, error: 'Vui lòng nhập tên lớp học.' };
  }
  if (name.length < 2) {
    return { valid: false, error: 'Tên lớp phải có ít nhất 2 ký tự.' };
  }
  return { valid: true, value: name };
};

/**
 * Kiểm tra toàn bộ dữ liệu sinh viên trước khi thêm/cập nhật
 */
export const validateStudentInput = ({
  classId,
  code,
  fullname,
  email,
  phone,
  score,
}) => {
  const cleanCode = (code || '').trim().toUpperCase();
  const cleanName = (fullname || '').trim();
  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanPhone = (phone || '').trim().replace(/\s+/g, '');
  const scoreRaw = String(score ?? '').trim().replace(',', '.');

  if (!classId) {
    return { valid: false, error: 'Vui lòng chọn lớp học cho sinh viên.' };
  }
  if (!cleanCode) {
    return { valid: false, error: 'Vui lòng nhập mã sinh viên.' };
  }
  if (!CODE_REGEX.test(cleanCode)) {
    return {
      valid: false,
      error: 'Mã sinh viên gồm 3–20 ký tự chữ in hoa, số, "-" hoặc "_" (không dấu cách).',
    };
  }
  if (cleanName.length < 2) {
    return { valid: false, error: 'Họ tên sinh viên phải có ít nhất 2 ký tự.' };
  }
  if (!EMAIL_REGEX.test(cleanEmail)) {
    return { valid: false, error: 'Email không đúng định dạng (VD: sv@student.edu.vn).' };
  }
  if (!PHONE_REGEX.test(cleanPhone)) {
    return { valid: false, error: 'Số điện thoại phải gồm 9–11 chữ số.' };
  }
  if (scoreRaw === '') {
    return { valid: false, error: 'Vui lòng nhập điểm trung bình (0–10).' };
  }

  const parsedScore = Number(scoreRaw);
  if (Number.isNaN(parsedScore) || parsedScore < 0 || parsedScore > 10) {
    return { valid: false, error: 'Điểm phải là số hợp lệ trong khoảng từ 0 đến 10.' };
  }

  return {
    valid: true,
    value: {
      class_id: Number(classId),
      code: cleanCode,
      fullname: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      score: Math.round(parsedScore * 100) / 100,
    },
  };
};

/**
 * Nhãn và màu xếp loại học lực dựa trên điểm số
 */
export const getScoreRank = (score) => {
  const num = Number(score);
  if (num >= 8.5) return { label: 'Xuất sắc', color: '#059669', bg: '#ECFDF5' };
  if (num >= 7.0) return { label: 'Khá / Giỏi', color: '#2563EB', bg: '#EFF6FF' };
  if (num >= 5.0) return { label: 'Trung bình', color: '#D97706', bg: '#FFFBEB' };
  return { label: 'Yếu', color: '#DC2626', bg: '#FEF2F2' };
};
