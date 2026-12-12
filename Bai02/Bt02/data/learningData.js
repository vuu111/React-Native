export const STUDENT_INFO = {
  greeting: 'Chào buổi sáng 👋',
  name: 'Trần Huỳnh Vũ',
  mssv: 'CD-CNTT18B33',
  className: 'CĐ-CNTT18B',
  school: 'CĐ Kỹ thuật Công nghệ Nha Trang',
  avatarInitials: 'VŨ',
  semester: 'Học kỳ I · 2026',
};

export const COURSE_STATS = [
  { id: 'total', label: 'Khóa học', value: '05', sub: 'Đang đăng ký', color: '#4F46E5' },
  { id: 'done', label: 'Hoàn thành', value: '02', sub: 'Đã đạt chuẩn', color: '#10B981' },
  { id: 'avg', label: 'Điểm TB', value: '8.9', sub: 'Xếp loại Giỏi', color: '#F59E0B' },
];

export const COURSES = [
  {
    id: 'MOB102',
    title: 'Lập trình React Native',
    instructor: 'ThS. Ngọc Minh Trần',
    credits: 3,
    progress: 75,
    status: 'Đang học',
    accentColor: '#4F46E5',
    schedule: 'Thứ 3 & Thứ 5 · 07:30',
  },
  {
    id: 'WEB204',
    title: 'Lập trình Backend Node.js & Express',
    instructor: 'Khoa CNTT',
    credits: 4,
    progress: 100,
    status: 'Hoàn thành',
    accentColor: '#10B981',
    schedule: 'Đã hoàn thành · 9.5đ',
  },
  {
    id: 'DBI202',
    title: 'Cơ sở dữ liệu NoSQL MongoDB',
    instructor: 'Khoa CNTT',
    credits: 3,
    progress: 100,
    status: 'Hoàn thành',
    accentColor: '#0EA5E9',
    schedule: 'Đã hoàn thành · 9.0đ',
  },
  {
    id: 'MOB101',
    title: 'Thiết kế giao diện UI/UX Di động',
    instructor: 'Khoa CNTT',
    credits: 3,
    progress: 60,
    status: 'Đang học',
    accentColor: '#F59E0B',
    schedule: 'Thứ 6 · 13:30',
  },
  {
    id: 'PRJ301',
    title: 'Đồ án ứng dụng Đa nền tảng',
    instructor: 'Khoa CNTT',
    credits: 4,
    progress: 40,
    status: 'Sắp tới',
    accentColor: '#8B5CF6',
    schedule: 'Thứ 7 · 08:00',
  },
];

export const MENU_ITEMS = [
  { key: 'home', icon: '🏠', label: 'Trang chủ' },
  { key: 'courses', icon: '📚', label: 'Môn học' },
  { key: 'progress', icon: '📊', label: 'Tiến độ' },
  { key: 'profile', icon: '👤', label: 'Cá nhân' },
];
