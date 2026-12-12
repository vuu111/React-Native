export const STUDENT_PROFILE = {
  name: 'Trần Huỳnh Vũ',
  mssv: 'CD-CNTT18B33',
  className: 'CĐ-CNTT18B',
  department: 'Khoa Công nghệ Thông tin',
  school: 'CĐ Kỹ thuật Công nghệ Nha Trang',
  avatarText: 'VŨ',
};

export const CATEGORIES = ['Tất cả', 'Mobile', 'UI/UX', 'Backend', 'AI & Data'];

export const ITEMS_DATA = [
  {
    id: 'EV01',
    title: 'Workshop React Native Navigation',
    category: 'Mobile',
    badge: 'NỔI BẬT',
    rating: 4.9,
    date: '20/12/2026 · 08:30',
    location: 'Phòng Lab A204 - Nha Trang',
    mentor: 'ThS. Nguyễn Minh Khoa',
    duration: '3 giờ thực hành',
    shortDesc: 'Làm chủ Stack & Tab Navigation, truyền params và tối ưu luồng đa màn hình.',
    fullDesc:
      'Buổi thực hành chuyên sâu hướng dẫn xây dựng ứng dụng nhiều màn hình trong React Native với React Navigation: kết hợp Native Stack Navigator và Bottom Tab Navigator, truyền dữ liệu qua route.params và quản lý trạng thái điều hướng chuẩn thực tế.',
    highlights: [
      'Cấu hình NavigationContainer, Stack & Tab lồng nhau',
      'Truyền dữ liệu an toàn qua route.params',
      'Tùy biến Header, Badge và nút Quay lại mượt mà',
    ],
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'EV02',
    title: 'Thiết kế UI/UX Mobile hiện đại',
    category: 'UI/UX',
    badge: 'MỚI',
    rating: 4.8,
    date: '22/12/2026 · 14:00',
    location: 'Hội trường B1 - CNTT',
    mentor: 'Cô Lê Thảo Vy',
    duration: '2.5 giờ',
    shortDesc: 'Nguyên tắc phân cấp thị giác, bo góc, bóng đổ Platform.select và phối màu.',
    fullDesc:
      'Khám phá cách chuyển đổi từ giao diện khung dây thô sang giao diện di động chuyên nghiệp bằng Flexbox, hệ thống khoảng cách 8pt, đổ bóng đa nền tảng iOS/Android/Web và tạo điểm nhấn với position & transform.',
    highlights: [
      'Thiết kế Card & Badge nổi với position: absolute',
      'Đổ bóng chuẩn iOS/Android qua Platform.select',
      'Tối ưu trải nghiệm chạm trên màn hình nhỏ',
    ],
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'EV03',
    title: 'Kết nối REST API & Firebase với Expo',
    category: 'Backend',
    badge: 'HOT',
    rating: 4.9,
    date: '25/12/2026 · 09:00',
    location: 'Phòng Lab B302',
    mentor: 'ThS. Phạm Quốc Bảo',
    duration: '4 giờ',
    shortDesc: 'Gọi API bất đồng bộ với fetch/axios, xử lý loading, lỗi và đồng bộ dữ liệu.',
    fullDesc:
      'Hướng dẫn kết nối ứng dụng React Native Expo với dịch vụ Backend RESTful và Firebase Realtime/Firestore, hiển thị trạng thái tải mượt mà bằng FlatList và lưu trữ dữ liệu cục bộ.',
    highlights: [
      'Tích hợp fetch API & xử lý lỗi mạng',
      'Phân trang và kéo để làm mới (Pull-to-Refresh)',
      'Lưu phiên người dùng an toàn trên thiết bị',
    ],
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'EV04',
    title: 'Tích hợp AI Chatbot vào App Mobile',
    category: 'AI & Data',
    badge: 'TREND',
    rating: 4.8,
    date: '27/12/2026 · 13:30',
    location: 'Trung tâm Đổi mới sáng tạo',
    mentor: 'KS. Trần Gia Huy',
    duration: '3.5 giờ',
    shortDesc: 'Xây dựng trợ lý ảo hỗ trợ học tập và gợi ý nội dung thông minh trên di động.',
    fullDesc:
      'Thực hành thiết kế giao diện hội thoại AI trên React Native, gửi prompt đến API mô hình ngôn ngữ, định dạng phản hồi và cá nhân hóa trải nghiệm học tập cho sinh viên CNTT.',
    highlights: [
      'Thiết kế khung chat KeyboardAvoidingView chuẩn',
      'Xử lý luồng phản hồi nhanh & hiển thị trạng thái đang nhập',
      'Gợi ý câu hỏi nhanh theo ngữ cảnh màn hình',
    ],
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'EV05',
    title: 'Tối ưu hiệu năng FlatList & Animation',
    category: 'Mobile',
    badge: null,
    rating: 4.7,
    date: '29/12/2026 · 08:30',
    location: 'Phòng Lab A204',
    mentor: 'ThS. Nguyễn Minh Khoa',
    duration: '3 giờ',
    shortDesc: 'Giảm giật lag khi cuộn danh sách dài và tạo chuyển động mượt 60fps.',
    fullDesc:
      'Tìm hiểu cơ chế virtualized list của FlatList, sử dụng React.memo, useCallback, keyExtractor đúng cách và tạo hiệu ứng chuyển cảnh mượt mà giữa các màn hình.',
    highlights: [
      'Tối ưu renderItem với React.memo',
      'Cấu hình initialNumToRender & windowSize',
      'Hiệu ứng chuyển màn hình Native Stack 60fps',
    ],
    image:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'EV06',
    title: 'Đóng gói & Phát hành Expo App',
    category: 'Backend',
    badge: 'PRO',
    rating: 4.9,
    date: '02/01/2027 · 15:00',
    location: 'Hội trường A - CNTT',
    mentor: 'KS. Đặng Hoàng Nam',
    duration: '2.5 giờ',
    shortDesc: 'Triển khai ứng dụng qua Expo Snack, EAS Build và chia sẻ QR Expo Go.',
    fullDesc:
      'Hướng dẫn quy trình kiểm thử ứng dụng trên Web, Android và iOS bằng Expo Snack / Expo Go, cấu hình app.json, biểu tượng ứng dụng và đóng gói bản cài đặt APK/AAB bằng EAS Build.',
    highlights: [
      'Quản lý cấu hình app.json & package.json chuẩn Expo SDK',
      'Kiểm thử đa thiết bị qua QR Expo Go',
      'Xuất bản mã nguồn chuyên nghiệp lên GitHub',
    ],
    image:
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=700&q=80',
  },
];
