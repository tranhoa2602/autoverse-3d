// Extended real-world Vietnamese car-buying & driving knowledge base for Minh Anh (AutoVerse Sales AI).
// Each matcher returns a warm, consultative reply (using "anh/chị" placeholders that route.ts adapts to "anh" or "chị").

export function matchExtendedSalesTopic(q: string): string | null {
  // 1. Drivetrain: FWD vs RWD vs AWD/4WD
  if (/\bfwd\b|\brwd\b|\bawd\b|\b4wd\b|dẫn động|cầu trước|cầu sau|2 cầu|4 bánh/.test(q)) {
    return (
      "Dạ em giải thích nhanh 3 kiểu dẫn động để anh/chị dễ chọn theo gu lái nhé:\n" +
      "• **Cầu trước (FWD):** tối ưu không gian cabin, tiết kiệm xăng và chi phí bảo dưỡng thấp — rất hợp đi phố hàng ngày.\n" +
      "• **Cầu sau (RWD — đặc trưng BMW, Mercedes, xe thể thao):** phân bổ trọng lượng cân bằng, ôm cua đầm và cảm giác lái cực kỳ phấn khích.\n" +
      "• **4 bánh toàn thời gian (AWD / 4WD — Subaru, Audi quattro, Volvo, Land Cruiser):** bám đường xuất sắc khi trời mưa trơn, leo đèo hay đi địa hình xấu.\n\n" +
      "Anh/chị hay đi phố bình thường hay thích cảm giác bám đường chắc chắn kiểu AWD/cầu sau ạ?"
    );
  }

  // 2. Turbo vs Naturally Aspirated (NA)
  if (/turbo|tăng áp|hút khí tự nhiên/.test(q) && /bền|khác|nên|tốt|sao|hơn/.test(q)) {
    return (
      "Dạ sự khác biệt giữa **động cơ Turbo (tăng áp)** và **hút khí tự nhiên** rất rõ khi cầm lái ạ:\n" +
      "• **Turbo tăng áp:** dung tích nhỏ nhưng cực bốc, đạt lực kéo mạnh ở vòng tua thấp nên vượt xe trên cao tốc rất khỏe và tiết kiệm xăng (chỉ cần đổ đúng xăng RON 95 và thay nhớt tổng hợp đúng hạn).\n" +
      "• **Hút khí tự nhiên:** ga lên mượt mà tuyến tính, cấu tạo đơn giản, siêu bền và ít nhạy cảm với chất lượng xăng.\n\n" +
      "Anh/chị thích cảm giác đạp ga bốc kiểu **Turbo** hay êm mượt lành tính kiểu **hút khí tự nhiên** ạ?"
    );
  }

  // 3. Mountain passes / steep hills (Đà Lạt, Tây Bắc, đèo Bảo Lộc)
  if (/đèo|dốc|đà lạt|tây bắc|sa pa|bảo lộc|leo núi/.test(q) && !/7 chỗ|6 người/.test(q)) {
    return (
      "Dạ nếu anh/chị hay đi **đèo dốc (Đà Lạt, Tây Bắc, đèo Bảo Lộc)** thì nên ưu tiên xe có 3 trang bị này để đi cực kỳ nhàn và an toàn:\n" +
      "• **Mô-men xoắn cao ở vòng tua thấp** (động cơ Turbo, Hybrid, máy dầu hoặc AWD) để leo dốc đủ tải không bị ì máy.\n" +
      "• **Lẫy chuyển số sau vô-lăng / chế độ số tay (M/S)** và **hỗ trợ đổ đèo (HDC)** giúp hãm xe bằng động cơ, tránh rà phanh quá nhiều gây nóng má phanh.\n" +
      "• **Khung gầm chắc + cân bằng điện tử ESP** để ôm cua đèo không bị văng đuôi.\n\n" +
      "Anh/chị đang nhắm tầm giá khoảng bao nhiêu để em chọn vài mẫu SUV/Crossover leo đèo cực khỏe cho mình nhé?"
    );
  }

  // 4. Golf bags / baby stroller / big trunk space
  if (/gậy golf|đánh golf|chơi golf|cốp rộng|xe đẩy|hành lý nhiều|chở nhiều đồ/.test(q)) {
    return (
      "Dạ nếu anh/chị hay chở **bộ gậy golf, xe đẩy em bé hoặc nhiều vali gia đình**, mình nên ưu tiên các xe có **dung tích cốp từ 480 – 650 lít trở lên** và cửa cốp mở điện rảnh tay (đá cốp):\n" +
      "• **SUV hạng C–D–E** (Tucson, Teramont, BMW X5, Audi Q8, Volvo XC60, Lexus LX) để ngang 2–3 bộ gậy golf thoải mái.\n" +
      "• **Touring / Wagon thể thao** (BMW M3 Touring, Audi RS 6 Avant, Volvo V60, Skoda Octavia/Superb Combi) vừa lái sướng như sedan vừa có cốp siêu rộng!\n\n" +
      "Anh/chị thích dáng **SUV cao ráo** hay **Touring/Sedan cốp rộng** và tầm ngân sách khoảng bao nhiêu ạ?"
    );
  }

  // 5. Pets in the car
  if (/thú cưng|chở chó|chở mèo|cún|boss/.test(q)) {
    return (
      "Dạ nhà có **thú cưng** hay đi chơi cùng thì anh/chị chọn xe rất nên chú ý 3 điểm nhỏ này:\n" +
      "• **Ghế da cao cấp tối màu** kết hợp tấm lót ghế chống trầy để dễ lau lông và bảo vệ da ghế.\n" +
      "• **SUV / Hatchback / Touring có khoang sau thoáng** và điều hòa có cửa gió hàng ghế sau + lọc không khí để các bé ngồi mát mẻ.\n\n" +
      "Anh/chị đang nhắm dòng SUV gọn hay 7 chỗ rộng rãi cho cả nhà và các bé ạ?"
    );
  }

  // 6. Quiet cabin / soundproofing
  if (/cách âm|chống ồn|êm ái|ồn lốp|ít ồn/.test(q)) {
    return (
      "Dạ nếu anh/chị rất chú trọng **độ êm ái và cách âm khoang lái** (đóng cửa lại tách biệt hoàn toàn với tiếng xe máy bên ngoài), em gợi ý 3 nhóm xuất sắc nhất:\n" +
      "• **Xe thuần điện & Hybrid:** không tiếng nổ động cơ khi đi phố, êm gần như tuyệt đối.\n" +
      "• **Xe sang nổi tiếng cách âm đỉnh:** **Lexus (ES/NX/LX)**, **Mercedes-Benz (Maybach/S-Class/C-Class)**, **Volvo (S90/XC60)** và **Audi** (nhiều mẫu trang bị kính 2 lớp cách âm).\n" +
      "• **Tầm phổ thông êm tốt:** *Toyota Camry Hybrid* hoặc *Volkswagen / Skoda* nhờ khung gầm Đức dày dặn.\n\n" +
      "Anh/chị đang nhắm tầm tài chính bao nhiêu để em lọc vài mẫu cách âm tốt nhất cho mình ạ?"
    );
  }

  // 7. Apple CarPlay / Android Auto / sound system
  if (/carplay|android auto|kết nối điện thoại|màn hình|dàn loa|âm thanh|loa hay|nghe nhạc/.test(q)) {
    return (
      "Dạ gần như toàn bộ các mẫu xe đời **2021–2026** tại **AutoVerse Sài Gòn** đều hỗ trợ **Apple CarPlay & Android Auto** (nhiều mẫu kết nối không dây + sạc không dây) để anh/chị dẫn đường Google Maps và nghe nhạc cực tiện ạ!\n" +
      "• Đặc biệt nếu anh/chị mê nghe nhạc trên xe, các dòng xe sang bên em có sẵn dàn loa hàng hiệu như **Burmester** (Mercedes), **Harman Kardon** (BMW), **Bowers & Wilkins** (Volvo), **Mark Levinson** (Lexus) hay **Bang & Olufsen** (Audi) nghe cực kỳ đã tai.\n\n" +
      "Anh/chị thích trải nghiệm mẫu nào để em kiểm tra chi tiết cấu hình giải trí cho mình nhé?"
    );
  }

  // 8. Frequent highway / long-distance driving
  if (/cao tốc|đường trường|đi tỉnh nhiều|hay đi xa|liên tỉnh/.test(q) && !/5 chỗ|7 chỗ|xì lốp|nổ lốp|thủng lốp/.test(q)) {
    return (
      "Dạ hay chạy **cao tốc & đường trường** thì cảm giác đầm chắc ở tốc độ 100–120 km/h và tính năng hỗ trợ lái là quan trọng nhất ạ!\n" +
      "• Nên ưu tiên **Sedan hạng C–D–E hoặc SUV khung gầm chắc** (xe Đức như VW, Skoda, BMW, Mercedes, Audi hoặc Toyota Camry, Volvo, Lexus).\n" +
      "• Có sẵn **ga tự động thích ứng (Adaptive Cruise Control)** và **giữ làn đường** giúp chạy 200–300 km vẫn rất khỏe, không mỏi chân.\n" +
      "• Về nhiên liệu: **Hybrid hoặc máy xăng/dầu** sẽ tiện nhất vì đổ nhiên liệu chỉ mất 3 phút, không phải canh trạm sạc.\n\n" +
      "Anh/chị đang nhắm tầm giá khoảng bao nhiêu để em tư vấn vài mẫu chạy cao tốc cực đầm ạ?"
    );
  }

  // 9. Tight alley / narrow apartment parking
  if (/hẻm nhỏ|ngõ nhỏ|hầm chung cư|chỗ đậu hẹp|đậu xe chật|quay đầu/.test(q)) {
    return (
      "Dạ nhà trong **hẻm nhỏ hoặc hầm chung cư chật** thì anh/chị nên ưu tiên xe có **chiều dài dưới 4,6m**, bán kính quay vòng gọn, gương gập điện và đặc biệt là **Camera 360° + cảm biến trước/sau** để căn góc chuẩn từng centimet ạ!\n" +
      "• Các dòng **Hatchback / CUV cỡ B–C** (như *Wuling Macaron*, *Hyundai i20 / Creta / Kona*, *Audi Q3*, *BMW X1*, *VW Virtus*) xoay trở trong hẻm cực kỳ nhẹ nhàng.\n\n" +
      "Hẻm nhà anh/chị rộng khoảng mấy mét và tầm ngân sách mình dự định là bao nhiêu ạ?"
    );
  }

  // 10. Young buyer / student / gift car
  if (/sinh viên|người trẻ|mới đi làm|tặng (vợ|chồng|người yêu|con)|quà tặng/.test(q) && !/\d{4}/.test(q)) {
    return (
      "Dạ mua xe cho **người trẻ / làm quà tặng** thì tiêu chí vừa **ngoại hình thời trang, nhiều công nghệ**, vừa **dễ lái và tiết kiệm chi phí sử dụng** là đẹp nhất ạ!\n" +
      "• **Tầm 300 – 700 triệu:** xe điện mini cực dễ thương (*Wuling Macaron*) hoặc Sedan/Hatchback trẻ trung (*Hyundai i20, Elantra, Skoda Octavia*).\n" +
      "• **Tầm 700 triệu – 1,3 tỷ:** CUV gầm cao cá tính (*Hyundai Creta, Kona N Line, Tucson Hybrid, VW Virtus*).\n" +
      "• **Tầm xe sang nổi bật:** *Mercedes CLA, BMW 330i, Audi Q3, Lexus NX*.\n\n" +
      "Anh/chị đang dự trù tầm tài chính khoảng bao nhiêu để em gợi ý vài mẫu 3D thật ấn tượng ạ?"
    );
  }

  // 11. German / luxury spare parts availability
  if (/phụ tùng|đồ thay|sửa chữa.*(đắt|khó|lâu)|đồ xe đức|linh kiện/.test(q)) {
    return (
      "Dạ trước đây nhiều người hay ngại phụ tùng xe Đức/xe sang khó kiếm, nhưng hiện tại ở **TP.HCM và Hà Nội** thì khác hẳn rồi anh/chị ạ:\n" +
      "• Các hạng mục tiêu hao (lọc nhớt, má phanh, bugi, giảm xóc, lốp) của **BMW, Mercedes, Audi, VW, Volvo, Lexus** đều **có sẵn thay ngay trong ngày** tại cả đại lý chính hãng lẫn hệ thống gara chuyên xe Đức uy tín.\n" +
      "• Riêng đồ thân vỏ đặc thù của các dòng siêu xe hiếm có thể cần đặt hãng khoảng 1–2 tuần (bảo hiểm thân vỏ chi trả).\n\n" +
      "Anh/chị đang quan tâm cụ thể hãng xe nào để em chia sẻ kỹ hơn về độ sẵn phụ tùng ạ?"
    );
  }

  // 12. Gasoline vs Diesel comparison
  if (/máy xăng/.test(q) && /máy dầu|diesel/.test(q)) {
    return (
      "Dạ so sánh nhanh **máy xăng** và **máy dầu (Diesel)** để anh/chị dễ chọn theo nhu cầu:\n" +
      "• **Máy dầu (Diesel):** cực kỳ khỏe khi chở đủ tải/leo đèo và **tiết kiệm chi phí nhiên liệu** rõ rệt nếu mỗi tháng anh/chị đi trên 1.500–2.000 km (rất hợp SUV 7 chỗ, MPV lớn, Bán tải).\n" +
      "• **Máy xăng (hoặc Hybrid):** nổ êm hơn, tăng tốc mượt hơn, không có mùi dầu trong gara kín — cực hợp đi phố hằng ngày.\n\n" +
      "Trung bình mỗi tháng anh/chị đi khoảng bao nhiêu km ạ?"
    );
  }

  // 13. Flat tire / spare tire / Run-flat / roadside assistance
  if (/xì lốp|nổ lốp|thủng lốp|lốp dự phòng|run.?flat|cứu hộ/.test(q)) {
    return (
      "Dạ anh/chị yên tâm về tình huống xì lốp giữa đường ạ:\n" +
      "• Đa số xe phổ thông và SUV cỡ lớn đều trang bị sẵn **lốp dự phòng + bộ kích** trong cốp.\n" +
      "• Nhiều dòng xe sang (BMW, Mercedes, Audi...) dùng **lốp chống xịt Run-flat** — lỡ cán đinh xì hết hơi vẫn chạy an toàn tiếp được **~80 km ở tốc độ 80 km/h** tới tiệm vá mà không cần tự thay lốp giữa đường.\n" +
      "• Ngoài ra mua xe tại AutoVerse đều có hỗ trợ **cứu hộ 24/7** qua hotline showroom và bảo hiểm.\n\n" +
      "Anh/chị còn băn khoăn gì về vận hành hay an toàn xe nữa không ạ?"
    );
  }

  // 14. Wedding car / special event
  if (/xe hoa|đám cưới|quà cưới|sự kiện/.test(q)) {
    return (
      "Dạ nếu dùng làm **xe hoa / đi sự kiện sang trọng**, bên showroom em có cực kỳ nhiều lựa chọn nổi bật như **Mercedes-Maybach S 680**, **BMW 750Li**, **Lexus ES/LS**, hoặc nhóm **Coupe / Mui trần** (Porsche 911 Cabriolet, Audi S5 Cabriolet, Lexus LC 500 Convertible) lên hình cực kỳ đẳng cấp ạ!\n\n" +
      "Anh/chị đang muốn xem hướng **Sedan sang trọng** hay **Mui trần thể thao** ạ?"
    );
  }

  // 15. New car smell / kids / air quality
  if (/mùi xe mới|dị ứng|trẻ nhỏ|em bé|lọc không khí|pm2\.5/.test(q)) {
    return (
      "Dạ nhà có **trẻ nhỏ hoặc nhạy cảm mùi xe mới** thì anh/chị nên ưu tiên các mẫu có **hệ thống lọc không khí bụi mịn PM2.5 / ion âm** (rất mạnh trên Volvo, Lexus, Mercedes, Hyundai/Kia đời mới) và ghế da cao cấp ít mùi ạ. Tuần đầu nhận xe bên em cũng tặng gói **khử mùi ozone/nano bạc** để khoang xe thơm tho, an toàn tuyệt đối cho bé.\n\n" +
      "Anh/chị đang nhắm dòng xe gia đình tầm giá nào ạ?"
    );
  }

  // 16. Biển số định danh (personal plate regulation)
  if (/biển\s*(?:số\s*)?định danh|định danh biển|giữ biển số|thu hồi biển/.test(q)) {
    return (
      "Dạ theo quy định hiện hành, **biển số xe được cấp và quản lý theo mã định danh của chủ xe**:\n" +
      "• Khi bán xe cũ, chủ cũ làm thủ tục thu hồi biển để giữ lại trong 5 năm; người mua xe mới/xe lướt sẽ được cấp biển định danh mới (hoặc gắn lại biển cũ của mình nếu đã có).\n" +
      "• Mua xe tại **AutoVerse Sài Gòn**, đội ngũ pháp lý bên em lo trọn gói toàn bộ thủ tục thu hồi, đóng thuế và bấm biển định danh nên anh/chị không cần mất công tự đi làm đâu ạ!\n\n" +
      "Anh/chị đang muốn sang tên xe lướt hay đăng ký xe mới cứng ạ?"
    );
  }

  // 17. Cash payment vs financing perks
  if (/trả thẳng|mua tiền mặt|chuyển khoản một lần/.test(q)) {
    return (
      "Dạ mua **trả thẳng (tiền mặt/chuyển khoản)** có rất nhiều lợi thế ạ:\n" +
      "• Nhận xe siêu nhanh (có thể giao trong **24–48h**), không tốn lãi vay và không bắt buộc mua bảo hiểm khoản vay.\n" +
      "• Khi anh/chị thanh toán trả thẳng tại showroom, em Minh Anh sẽ xin thêm **chiết khấu trực tiếp vào giá** hoặc quy đổi sang gói phụ kiện cao cấp (phim cách nhiệt, PPF, phủ Ceramic).\n\n" +
      "Anh/chị đã chấm được mẫu nào để em báo giá trả thẳng tốt nhất chưa ạ?"
    );
  }

  // 18. Deposit refund if bank rejects loan
  if (/hoàn cọc|mất cọc|không duyệt vay|rớt hồ sơ/.test(q)) {
    return (
      "Dạ anh/chị hoàn toàn yên tâm: trong **hợp đồng đặt cọc mua xe trả góp** tại **AutoVerse Sài Gòn** luôn ghi rõ điều khoản bảo vệ khách hàng — nếu ngân hàng không duyệt khoản vay theo đúng thỏa thuận ban đầu, showroom **hoàn lại 100% tiền cọc** cho anh/chị ạ!\n\n" +
      "Trước khi cọc, bên em cũng hỗ trợ kiểm tra trước hồ sơ tín dụng miễn phí để anh/chị chắc chắn 100% rồi mới xuống tiền nhé."
    );
  }

  // 19. About Minh Anh / showroom hours / location / contact
  if (/giờ mở cửa|mấy giờ (mở|đóng)|hotline|số điện thoại.*(showroom|em|shop)|bạn là ai|em là ai|minh anh/.test(q)) {
    return (
      "Dạ em là **Minh Anh** — trợ lý tư vấn bán hàng 3D của showroom **AutoVerse Sài Gòn (TP.HCM)** ạ!\n" +
      "• **Giờ mở cửa:** 8h00 – 20h00 tất cả các ngày trong tuần (kể cả Thứ 7 & Chủ Nhật).\n" +
      "• **Hotline hỗ trợ nhanh:** **0901 234 567**.\n" +
      "• Em có thể tư vấn chọn xe, tính giá lăn bánh & trả góp, tra màu xe phong thủy theo ngày sinh, mở mô hình 3D giữa màn hình cho anh/chị xoay thử và đặt lịch lái thử miễn phí luôn ạ!"
    );
  }

  // 20. Best resale value / least depreciation
  if (/giữ giá|ít mất giá|đỡ rớt giá|bán lại được giá|khấu hao ít/.test(q)) {
    return (
      "Dạ nếu anh/chị quan tâm **độ giữ giá sau 3–5 năm sử dụng** tại thị trường Việt Nam:\n" +
      "• **Nhóm giữ giá số 1:** **Toyota** (Camry, Land Cruiser, Fortuner, Hilux, Innova) và **Lexus** — thanh khoản cực cao, đi vài năm bán lại vẫn rất được giá.\n" +
      "• **Nhóm giữ giá tốt:** **Honda**, **Mazda**, **Ford Ranger** và dòng **Porsche** ở phân khúc xe sang.\n" +
      "• Mẹo thêm: chọn các màu phổ thông (**Trắng, Đen, Bạc/Xám**) và bảo dưỡng hãng đầy đủ lịch sử sẽ bán lại nhanh hơn và được giá hơn hẳn ạ!\n\n" +
      "Anh/chị đang nhắm tầm tài chính bao nhiêu để em gợi ý vài mẫu giữ giá tốt nhất nhé?"
    );
  }

  return null;
}
