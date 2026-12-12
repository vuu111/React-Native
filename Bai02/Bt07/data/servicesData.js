export const SERVICES = [
  {
    id: 'SV01',
    name: 'Cắt tóc & Tạo kiểu Premium',
    category: 'Chăm sóc tóc',
    duration: '45 phút',
    price: 180000,
    rating: 4.9,
    badge: 'PHỔ BIẾN',
    description:
      'Tư vấn kiểu tóc phù hợp khuôn mặt, gội thư giãn tinh dầu bạc hà và tạo kiểu bằng sáp cao cấp.',
    image:
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'SV02',
    name: 'Spa Chăm sóc da chuyên sâu',
    category: 'Thư giãn & Spa',
    duration: '60 phút',
    price: 350000,
    rating: 4.8,
    badge: 'MỚI',
    description:
      'Làm sạch sâu, xông hơi thảo mộc, đắp mặt nạ cấp ẩm và massage bấm huyệt thư giãn vùng mặt.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'SV03',
    name: 'Vệ sinh & Bảo dưỡng Laptop',
    category: 'Kỹ thuật IT',
    duration: '40 phút',
    price: 150000,
    rating: 4.9,
    badge: 'HOT',
    description:
      'Tháo máy vệ sinh bụi quạt tản nhiệt, thay keo tản nhiệt MX-4 và kiểm tra sức khỏe SSD/Pin.',
    image:
      'https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'SV04',
    name: 'Huấn luyện Yoga & Giãn cơ 1:1',
    category: 'Sức khỏe',
    duration: '50 phút',
    price: 280000,
    rating: 4.8,
    badge: null,
    description:
      'Bài tập điều hòa nhịp thở, cải thiện cột sống cổ vai gáy dành cho dân văn phòng & sinh viên IT.',
    image:
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'SV05',
    name: 'Chụp ảnh chân dung Studio',
    category: 'Media',
    duration: '60 phút',
    price: 490000,
    rating: 4.9,
    badge: 'ƯU ĐÃI',
    description:
      'Chụp ảnh CV / Profile cá nhân chuyên nghiệp tại studio ánh sáng chuẩn, chỉnh sửa 10 ảnh gốc.',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'SV06',
    name: 'Sửa chữa & Cài đặt Phần mềm',
    category: 'Kỹ thuật IT',
    duration: '30 phút',
    price: 120000,
    rating: 4.7,
    badge: null,
    description:
      'Cài đặt môi trường lập trình, tối ưu hệ điều hành và sao lưu dữ liệu an toàn.',
    image:
      'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=700&q=80',
  },
];

export const AVAILABLE_DATES = [
  { id: 'D1', label: 'Hôm nay', date: '12/12/2026' },
  { id: 'D2', label: 'Ngày mai', date: '13/12/2026' },
  { id: 'D3', label: 'Thứ 2', date: '14/12/2026' },
  { id: 'D4', label: 'Thứ 3', date: '15/12/2026' },
  { id: 'D5', label: 'Thứ 4', date: '16/12/2026' },
];

export const TIME_SLOTS = ['08:30', '10:00', '13:30', '15:00', '16:30', '18:00'];

export const formatCurrency = (amount) =>
  amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
