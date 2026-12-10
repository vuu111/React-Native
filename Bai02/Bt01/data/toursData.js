export const CATEGORIES = ['Tất cả', 'Biển đảo', 'Núi rừng', 'Di sản', 'Nghỉ dưỡng'];
export const DEPARTURE_DATES = ['20/12', '27/12', '03/01', '17/01'];

export const TOURS = [
  {
    id: 'ha-long',
    name: 'Du thuyền Vịnh Hạ Long',
    location: 'Quảng Ninh',
    region: 'Miền Bắc',
    category: 'Biển đảo',
    duration: '2 ngày 1 đêm',
    weather: '22°C – 27°C · Nắng dịu',
    bestSeason: 'Tháng 3 – Tháng 5 & 9 – 11',
    departure: 'Hà Nội · Xe Limousine cao tốc',
    accommodation: 'Du thuyền 5★ · Cabin ban công riêng',
    rating: 4.9,
    reviewCount: 342,
    price: 3490000,
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ha_Long_Bay,_Vietnam.jpg?width=800',
    summary:
      'Trải nghiệm nghỉ đêm trên du thuyền gỗ giữa hàng nghìn đảo đá vôi kỳ vĩ, chèo kayak xuyên hang Luồn và thưởng thức tiệc hải sản dưới ánh hoàng hôn.',
    highlights: [
      'Cabin ban công riêng hướng vịnh di sản thế giới',
      'Chèo thuyền kayak qua hang Luồn & leo đỉnh Ti Tốp',
      'Lớp học cuốn nem truyền thống & câu mực đêm trên tàu',
    ],
    cuisine: [
      'Chả mực giã tay Hạ Long: Thơm giòn ăn kèm xôi trắng hoặc bánh cuốn',
      'Sá sùng nướng muối ớt: Đặc sản biển quý hiếm vị ngọt thanh',
      'Ngán hấp sả gừng: Hải sản đặc trưng vùng vịnh Bắc Bộ',
    ],
    included: [
      'Xe Limousine đưa đón khứ hồi Hà Nội – Tuần Châu',
      '1 đêm phòng Suite ban công trên du thuyền 5★',
      '4 bữa ăn tiêu chuẩn (hải sản & buffet sáng)',
      'Vé tham quan vịnh, kayak, hướng dẫn viên song ngữ',
    ],
    itinerary: [
      {
        day: 'Ngày 1',
        title: 'Tuần Châu — Hang Sửng Sốt — Đảo Ti Tốp',
        detail:
          'Khởi hành từ Hà Nội qua cao tốc, làm thủ tục lên tàu, khám phá hang động lớn nhất vịnh và tắm biển tại đảo Ti Tốp.',
      },
      {
        day: 'Ngày 2',
        title: 'Bình minh trên vịnh — Làng chài — Trở về',
        detail:
          'Đón bình minh giữa vịnh đá vôi, tham quan khu vực nuôi ngọc trai và dùng bữa trưa sớm trước khi cập bến.',
      },
    ],
  },
  {
    id: 'hoi-an',
    name: 'Đêm Đèn Lồng Phố Cổ Hội An',
    location: 'Quảng Nam',
    region: 'Miền Trung',
    category: 'Di sản',
    duration: '3 ngày 2 đêm',
    weather: '25°C – 30°C · Khô ráo',
    bestSeason: 'Tháng 2 – Tháng 7',
    departure: 'Đà Nẵng / TP.HCM · Bay + Xe riêng',
    accommodation: 'Boutique Hotel phố cổ · Hồ bơi sân vườn',
    rating: 4.8,
    reviewCount: 289,
    price: 2890000,
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Thu_Bon_river,_Hoi_An.jpg?width=800',
    summary:
      'Dạo bước dưới ánh đèn lồng rực rỡ bên dòng sông Hoài, khám phá Chùa Cầu hơn 400 năm tuổi, trải nghiệm thuyền thúng rừng dừa Bảy Mẫu và ẩm thực di sản.',
    highlights: [
      'Thả hoa đăng cầu bình an trên thuyền gỗ sông Hoài',
      'Tham quan Chùa Cầu, Hội quán Phúc Kiến, Nhà cổ Tấn Ký',
      'Workshop làm đèn lồng thủ công & chèo thuyền thúng Cẩm Thanh',
    ],
    cuisine: [
      'Cao lầu Hội An: Sợi mì dai đặc trưng ăn cùng thịt xá xíu và rau Trà Quế',
      'Cơm gà Bà Buội: Cơm nấu nước luộc gà vàng óng thơm hành tây chua ngọt',
      'Bánh mì Phượng & Nước Mót: Thức uống thảo mộc thanh mát giữa phố cổ',
    ],
    included: [
      '2 đêm Boutique Hotel 4★ gần phố cổ kèm buffet sáng',
      'Vé tham quan trọn gói 5 điểm di tích phố cổ Hội An',
      'Thuyền thả hoa đăng & vé thuyền thúng rừng dừa Bảy Mẫu',
      'Xe đưa đón sân bay Đà Nẵng – Hội An & hướng dẫn viên',
    ],
    itinerary: [
      {
        day: 'Ngày 1',
        title: 'Phố Cổ Hội An — Sông Hoài — Đêm Hoa Đăng',
        detail:
          'Nhận phòng khách sạn, tản bộ qua những con hẻm tường vàng rêu phong và ngắm phố cổ lên đèn.',
      },
      {
        day: 'Ngày 2',
        title: 'Rừng dừa Bảy Mẫu — Làng gốm Thanh Hà',
        detail:
          'Khám phá hệ sinh thái dừa nước miền Trung và tự tay xoay bàn gốm cùng nghệ nhân làng Thanh Hà.',
      },
      {
        day: 'Ngày 3',
        title: 'Biển An Bàng — Chợ Hội An — Tiễn sân bay',
        detail:
          'Thư giãn uống cà phê sáng bên bãi biển An Bàng trước khi khởi hành ra sân bay.',
      },
    ],
  },
  {
    id: 'sapa',
    name: 'Săn Mây Đỉnh Fansipan & Sa Pa',
    location: 'Lào Cai',
    region: 'Miền Bắc',
    category: 'Núi rừng',
    duration: '3 ngày 2 đêm',
    weather: '14°C – 20°C · Se lạnh có mây',
    bestSeason: 'Tháng 9 – Tháng 11 & 3 – 5',
    departure: 'Hà Nội · Xe Cabin đôi VIP',
    accommodation: 'Khách sạn 4★ View thung lũng Mường Hoa',
    rating: 4.9,
    reviewCount: 418,
    price: 3150000,
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rice_terraces_in_Sa_Pa_02.jpg?width=800',
    summary:
      'Chinh phục nóc nhà Đông Dương bằng cáp treo Sun World, ngắm ruộng bậc thang Mường Hoa uốn lượn trong sương sớm và khám phá văn hóa bản Cát Cát.',
    highlights: [
      'Vé cáp treo 2 chiều chinh phục đỉnh Fansipan 3.143m',
      'Đi bộ qua ruộng bậc thang thung lũng Mường Hoa & bản Cát Cát',
      'Thưởng thức lẩu cá tầm, thịt lợn bản nướng & tắm lá thuốc Dao đỏ',
    ],
    cuisine: [
      'Lẩu cá hồi & cá tầm Sa Pa: Nước dùng chua thanh ăn kèm rau cải mèo tươi giòn',
      'Thắng cố & rượu ngô Bắc Hà: Hương vị truyền thống vùng cao Tây Bắc',
      'Đồ nướng chợ đêm Sa Pa: Cơm lam, trứng nướng, xiên thịt cuốn cải',
    ],
    included: [
      'Xe giường nằm Cabin đôi VIP khứ hồi Hà Nội – Sa Pa',
      '2 đêm khách sạn 4★ trung tâm view núi Hoàng Liên Sơn',
      'Vé cáp treo Fansipan 2 chiều & vé tham quan bản Cát Cát',
      '5 bữa ăn chính đặc sản Tây Bắc + 2 bữa sáng buffet',
    ],
    itinerary: [
      {
        day: 'Ngày 1',
        title: 'Hà Nội — Sa Pa — Bản Cát Cát',
        detail:
          'Di chuyển theo cao tốc Nội Bài – Lào Cai, nhận phòng và khám phá ngôi làng cổ đẹp nhất Tây Bắc.',
      },
      {
        day: 'Ngày 2',
        title: 'Đỉnh Fansipan 3.143m — Thung lũng Mường Hoa',
        detail:
          'Ngày trọng tâm săn biển mây trên dãy Hoàng Liên Sơn và tham quan quần thể tâm linh trên đỉnh núi.',
      },
      {
        day: 'Ngày 3',
        title: 'Đèo Ô Quy Hồ — Cổng Trời — Trở về',
        detail:
          'Ngắm toàn cảnh một trong tứ đại đỉnh đèo Việt Nam trước khi lên xe về lại Hà Nội.',
      },
    ],
  },
  {
    id: 'phu-quoc',
    name: 'Thiên Đường Biển Đảo Phú Quốc',
    location: 'Kiên Giang',
    region: 'Miền Nam',
    category: 'Biển đảo',
    duration: '3 ngày 2 đêm',
    weather: '27°C – 31°C · Nắng vàng biển êm',
    bestSeason: 'Tháng 11 – Tháng 4',
    departure: 'TP.HCM / Hà Nội · Bay thẳng',
    accommodation: 'Resort 4★ sát biển · Hồ bơi vô cực',
    rating: 4.9,
    reviewCount: 512,
    price: 4590000,
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Phu_Quoc,_Vietnam_2_(Unsplash).jpg?width=800',
    summary:
      'Nghỉ dưỡng bên bãi cát trắng mịn Bãi Sao, đi cano cao tốc khám phá 4 đảo Nam Phú Quốc, lặn ngắm san hô rực rỡ và ngắm hoàng hôn tại Cầu Hôn.',
    highlights: [
      'Tour cano 4 đảo: Hòn Móng Tay, Hòn Gầm Ghì, Hòn Mây Rút',
      'Cáp treo 3 dây Hòn Thơm vượt biển dài nhất thế giới',
      'Chụp ảnh flycam & ván SUP miễn phí tại đảo hoang',
    ],
    cuisine: [
      'Gỏi cá trích Phú Quốc: Cuốn bánh tráng cùng dừa nạo, rau rừng và nước chấm đậu phộng',
      'Bún quậy Kiến Xây: Chả tôm, chả cá tươi quậy trực tiếp cùng nước chấm tự pha',
      'Nhum biển nướng mỡ hành: Béo ngậy thơm lừng thưởng thức ngay tại làng chài Hàm Ninh',
    ],
    included: [
      '2 đêm Resort 4★ ven biển Dương Đông kèm buffet sáng',
      'Tour cano cao tốc 4 đảo + dụng cụ lặn ngắm san hô',
      'Vé cáp treo khứ hồi Hòn Thơm & công viên nước Aquatopia',
      'Xe du lịch đời mới đưa đón sân bay & suốt hành trình',
    ],
    itinerary: [
      {
        day: 'Ngày 1',
        title: 'Đảo Ngọc — Làng chài Hàm Ninh — Hoàng hôn Dinh Cậu',
        detail:
          'Nhận phòng resort sát biển, thưởng thức ghẹ Hàm Ninh và ngắm hoàng hôn trên biển Tây.',
      },
      {
        day: 'Ngày 2',
        title: 'Cano 4 Đảo Nam Phú Quốc — Cáp Treo Hòn Thơm',
        detail:
          'Trải nghiệm ngày biển trọn vẹn: lặn ngắm san hô tự nhiên, quay flycam trên ván SUP và đi cáp treo vượt biển.',
      },
      {
        day: 'Ngày 3',
        title: 'Bãi Sao — Nhà thùng nước mắm — Tiễn sân bay',
        detail:
          'Dạo bước trên cát trắng Bãi Sao và ghé cơ sở sản xuất nước mắm truyền thống trước khi về.',
      },
    ],
  },
  {
    id: 'da-lat',
    name: 'Đà Lạt Đồi Thông & Sương Sớm',
    location: 'Lâm Đồng',
    region: 'Miền Nam',
    category: 'Nghỉ dưỡng',
    duration: '3 ngày 2 đêm',
    weather: '16°C – 23°C · Mát mẻ quanh năm',
    bestSeason: 'Tháng 10 – Tháng 4',
    departure: 'TP.HCM · Xe Limousine giường phòng',
    accommodation: 'Villa gỗ đồi thông · Gần Hồ Tuyền Lâm',
    rating: 4.7,
    reviewCount: 274,
    price: 2590000,
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Da_Lat_-_Xuan_Huong_Lake.jpg?width=800',
    summary:
      'Tận hưởng không khí cao nguyên trong lành giữa rừng thông, chèo kayak trên hồ Tuyền Lâm buổi sáng sớm, săn mây Cầu Đất và thưởng thức cà phê rang xay.',
    highlights: [
      'Nghỉ dưỡng villa gỗ yên tĩnh giữa rừng thông Tuyền Lâm',
      'Săn biển mây bình minh tại đồi chè Cầu Đất & vườn hồng treo gió',
      'Thưởng thức tiệc nướng BBQ ngoài trời dưới ánh đèn rừng thông',
    ],
    cuisine: [
      'Lẩu gà lá é Tao Ngộ: Thơm cay vị lá é và ớt xiêm xanh ấm lòng buổi tối',
      'Bánh ướt lòng gà & Bánh căn: Ăn sáng chuẩn vị phố núi giữa tiết trời se lạnh',
      'Sữa đậu nành nóng & Khoai nướng: Món ăn vặt không thể thiếu quanh Hồ Xuân Hương',
    ],
    included: [
      'Xe Limousine cao cấp khứ hồi TP.HCM – Đà Lạt',
      '2 đêm phòng đôi tại Villa rừng thông kèm bữa sáng',
      'Vé tham quan đồi chè Cầu Đất, Ga Đà Lạt, Thác Datanla',
      '1 bữa tiệc tối BBQ rừng thông & chèo kayak hồ Tuyền Lâm',
    ],
    itinerary: [
      {
        day: 'Ngày 1',
        title: 'Hồ Xuân Hương — Ga Đà Lạt — Quảng trường Lâm Viên',
        detail:
          'Nhận phòng villa giữa rừng thông, tham quan kiến trúc Pháp cổ kính và dạo chợ đêm.',
      },
      {
        day: 'Ngày 2',
        title: 'Săn mây Cầu Đất — Hồ Tuyền Lâm — Thiền viện Trúc Lâm',
        detail:
          'Khởi hành sớm đón bình minh trên đồi chè và chèo thuyền kayak trên mặt hồ tĩnh lặng.',
      },
      {
        day: 'Ngày 3',
        title: 'Vườn dâu công nghệ cao — Quán cà phê thung lũng',
        detail:
          'Tự tay hái dâu tây, mua đặc sản mứt hoa quả và lên xe Limousine trở về.',
      },
    ],
  },
  {
    id: 'ninh-binh',
    name: 'Non Nước Tràng An — Ninh Bình',
    location: 'Ninh Bình',
    region: 'Miền Bắc',
    category: 'Di sản',
    duration: '2 ngày 1 đêm',
    weather: '23°C – 28°C · Mát mẻ',
    bestSeason: 'Tháng 1 – Tháng 6',
    departure: 'Hà Nội · Xe du lịch 16 chỗ',
    accommodation: 'Bungalow Tam Cốc · View núi đá vôi',
    rating: 4.8,
    reviewCount: 196,
    price: 2190000,
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Trang_An_Scenic_Landscape_Complex,_northern_Vietnam_(271)_(37805923344).jpg?width=800',
    summary:
      'Ngồi thuyền nan xuôi dòng sông Sào Khê xuyên qua hệ thống hang động xuyên thủy tại Di sản kép Tràng An và leo 486 bậc đá Hang Múa ngắm Tam Cốc.',
    highlights: [
      'Tuyến thuyền Tràng An qua hang Sáng, hang Tối & Phủ Khống',
      'Chinh phục đỉnh Ngọa Long – Hang Múa ngắm toàn cảnh Tam Cốc',
      'Đạp xe qua đường làng cổ & tham quan Cố đô Hoa Lư',
    ],
    cuisine: [
      'Cơm cháy chà bông & Dê núi: Thịt dê tái chanh, dê nướng tảng ăn kèm cơm cháy giòn tan',
      'Miến lươn Ninh Bình: Nước dùng đậm đà ninh từ xương lươn đồng',
      'Ốc núi Tam Điệp: Thịt giòn ngọt có hương vị thảo mộc tự nhiên',
    ],
    included: [
      'Xe du lịch đưa đón khứ hồi từ Phố Cổ Hà Nội',
      '1 đêm Bungalow Tam Cốc có hồ bơi hướng núi đá vôi',
      'Vé đò Tràng An, vé Cố đô Hoa Lư, vé Hang Múa & xe đạp',
      '3 bữa ăn chính đặc sản dê núi cơm cháy + 1 bữa sáng',
    ],
    itinerary: [
      {
        day: 'Ngày 1',
        title: 'Cố đô Hoa Lư — Quần thể Tràng An — Hang Múa',
        detail:
          'Khám phá di tích kinh đô đầu tiên của nhà nước phong kiến tập quyền và ngồi đò xuyên hang động.',
      },
      {
        day: 'Ngày 2',
        title: 'Chùa Bái Đính — Đạp xe làng quê Tam Cốc',
        detail:
          'Chiêm bái ngôi chùa có nhiều kỷ lục châu Á và đạp xe qua những cánh đồng thanh bình.',
      },
    ],
  },
  {
    id: 'da-nang',
    name: 'Đà Nẵng Biển Mỹ Khê & Bà Nà Hills',
    location: 'Đà Nẵng',
    region: 'Miền Trung',
    category: 'Nghỉ dưỡng',
    duration: '3 ngày 2 đêm',
    weather: '25°C – 30°C · Nắng đẹp',
    bestSeason: 'Tháng 3 – Tháng 9',
    departure: 'Hà Nội / TP.HCM · Bay + Xe du lịch',
    accommodation: 'Khách sạn 4★ mặt biển Mỹ Khê',
    rating: 4.8,
    reviewCount: 364,
    price: 3690000,
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dragon_Bridge_Da_Nang_1.jpg?width=800',
    summary:
      'Trải nghiệm thành phố đáng sống nhất Việt Nam: check-in Cầu Vàng trên đỉnh Bà Nà Hills, tắm biển Mỹ Khê, viếng Chùa Linh Ứng Sơn Trà và ngắm Cầu Rồng phun lửa.',
    highlights: [
      'Trọn gói vé cáp treo & buffet trưa tại Bà Nà Hills – Cầu Vàng',
      'Tham quan bán đảo Sơn Trà, Chùa Linh Ứng & Ngũ Hành Sơn',
      'Du thuyền sông Hàn ngắm Cầu Rồng và Cầu quay sông Hàn ban đêm',
    ],
    cuisine: [
      'Mì Quảng ếch & Bánh tráng cuốn thịt heo: Nước lèo đậm đà, mắm nêm cay nồng chuẩn vị Đà thành',
      'Bún chả cá Bà Lữ: Chả cá thu dai ngọt, nước dùng thanh ngọt từ xương cá',
      'Hải sản ven biển Võ Nguyên Giáp: Tôm hùm, mực lá nướng mọi tươi rói',
    ],
    included: [
      '2 đêm khách sạn 4★ view biển Mỹ Khê kèm buffet sáng',
      'Vé cáp treo Bà Nà Hills + Cầu Vàng + Buffet trưa 100 món',
      'Xe du lịch máy lạnh đón tiễn sân bay & tham quan theo lịch trình',
      'Vé tham quan Ngũ Hành Sơn & du thuyền sông Hàn buổi tối',
    ],
    itinerary: [
      {
        day: 'Ngày 1',
        title: 'Bán đảo Sơn Trà — Biển Mỹ Khê — Du thuyền Sông Hàn',
        detail:
          'Viếng Chùa Linh Ứng Bãi Bụt với tượng Phật Quan Thế Âm cao 67m và ngắm thành phố về đêm.',
      },
      {
        day: 'Ngày 2',
        title: 'Khu du lịch Bà Nà Hills — Cầu Vàng — Làng Pháp',
        detail:
          'Dành trọn ngày tận hưởng khí hậu 4 mùa trên đỉnh Núi Chúa, dạo bước trên Cầu Vàng nổi tiếng.',
      },
      {
        day: 'Ngày 3',
        title: 'Danh thắng Ngũ Hành Sơn — Chợ Hàn — Tiễn khách',
        detail:
          'Khám phá động Huyền Không, làng đá mỹ nghệ Non Nước và mua đặc sản chả bò, mực rim.',
      },
    ],
  },
  {
    id: 'hue',
    name: 'Di Sản Cố Đô Huế & Sông Hương',
    location: 'Thừa Thiên Huế',
    region: 'Miền Trung',
    category: 'Di sản',
    duration: '2 ngày 1 đêm',
    weather: '24°C – 28°C · Dịu nhẹ',
    bestSeason: 'Tháng 1 – Tháng 5 & 9 – 11',
    departure: 'Đà Nẵng / Huế · Xe riêng qua đèo Hải Vân',
    accommodation: 'Khách sạn 4★ ven sông Hương',
    rating: 4.8,
    reviewCount: 215,
    price: 2390000,
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ngo_Mon.jpg?width=800',
    summary:
      'Ngược dòng thời gian khám phá Hoàng Thành Huế uy nghi, lăng Khải Định tinh xảo, viếng chùa Thiên Mụ cổ kính và nghe Ca Huế trên thuyền rồng sông Hương.',
    highlights: [
      'Tham quan Đại Nội Huế – Ngọ Môn – Điện Thái Hòa',
      'Nghe Ca Huế truyền thống & thả đèn hoa đăng trên sông Hương',
      'Chinh phục cung đường ven biển Đèo Hải Vân & vịnh Lăng Cô',
    ],
    cuisine: [
      'Bún bò Huế chuẩn vị cố đô: Nước dùng thơm sả ruốc, giò heo mềm béo',
      'Cơm hến & Chè hẻm Huế: Đậm đà vị mắm ruốc, tóp mỡ giòn và 20 loại chè cung đình',
      'Bánh bèo – nậm – lọc: Món bánh truyền thống tinh tế ăn kèm nước mắm ngọt',
    ],
    included: [
      '1 đêm khách sạn 4★ trung tâm thành phố Huế kèm bữa sáng',
      'Vé tham quan Đại Nội, Lăng Khải Định & Lăng Minh Mạng',
      'Vé thuyền rồng nghe Ca Huế trên sông Hương buổi tối',
      '3 bữa ăn đặc sản cơm cung đình & ẩm thực cố đô',
    ],
    itinerary: [
      {
        day: 'Ngày 1',
        title: 'Đèo Hải Vân — Đại Nội Huế — Ca Huế Sông Hương',
        detail:
          'Vượt đèo Hải Vân ngắm vịnh Lăng Cô, khám phá Kinh thành triều Nguyễn và thưởng thức nghệ thuật nhã nhạc.',
      },
      {
        day: 'Ngày 2',
        title: 'Chùa Thiên Mụ — Lăng Khải Định — Chợ Đông Ba',
        detail:
          'Viếng ngôi chùa cổ hơn 400 năm bên bờ sông Hương, chiêm ngưỡng kiến trúc giao thoa Đông Tây tại Lăng Khải Định.',
      },
    ],
  },
];

export const formatPrice = (price) =>
  price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';
