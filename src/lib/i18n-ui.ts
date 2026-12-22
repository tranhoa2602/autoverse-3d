import type { Locale } from "./i18n";

// Page and form text. Merged into getDict(); the header, home and chat text live in i18n.ts.
export type UiDict = {
  labels: Record<string, string>;
  segments: [mass: string, premium: string, supercar: string];
  meta: { title: string; description: string; cars: string; brands: string; brandsDesc: string; login: string; register: string };
  common: {
    back: string; loading3d: string; choosePaint: string; paint: (c: string) => string; specs: string;
    prevCar: string; nextCar: string; collection3d: string; mainNav: string; footerNav: string; home: string;
    newShort: string; usedShort: string; colorsCount: (n: number) => string; rollingIn: (p: string) => string;
    carsCount: (n: string) => string; notFound: string; backToList: string; provinceAria: (p: string) => string; provinceList: string;
  };
  filters: {
    make: string; allMakes: string; body: string; allBodies: string; fuel: string; all: string; condition: string; newAndUsed: string;
    price: string; anyPrice: string; searchPlaceholder: string; searchLabel: string; search: string; toggle: string; sort: string; sorts: Record<"new" | "price_asc" | "price_desc" | "year_desc" | "km_asc", string>;
    matching: string; filtering: string; active: string; remove: (l: string) => string; clearAll: string;
    from: (p: string) => string; to: (p: string) => string; under: (p: string) => string; range: (a: string, b: string) => string; over: (p: string) => string;
  };
  cars: { heading: string; lead: string; emptyTitle: string; emptyLead: string; clear: string; pager: string; prev: string; next: string };
  detail: {
    engine: string; transmission: string; info: string; year: string; mileage: string; taxTitle: string; msrp: string;
    importTax: string; sctVat: string; regFees: (p: string) => string; rollingHcm: string; rollingHanoi: string;
    model3d: string; about: string; noDesc: string; makeYear: (m: string, y: number) => string; priceNote: (p: string) => string; priceNoteUsed: (p: string) => string;
    call: (phone: string) => string; sold: string; breadcrumb: string;
    importKinds: Record<"local" | "asean" | "eu" | "mfn", string>;
    sctKinds: Record<"ev" | "pickup" | "hybrid" | "large", string>;
  };
  lead: {
    kind: string; testDrive: string; contact: string; name: string; phone: string; emailOpt: string; when: string; message: string;
    sending: string; submit: string; sentTitle: string; sentLead: string;
  };
  auth: {
    name: string; email: string; phone: string; password: string; show: string; hide: string; minHint: string;
    create: string; login: string; haveAccount: string; noAccount: string; registerLead: string; loginLead: string;
    google: string; orEmail: string; backHome: string; googleErrors: Record<"google" | "google_cancel" | "google_config" | "rate", string>;
  };
  tools: {
    loan: { title: string; down: string; term: string; rate: string; years: (n: number) => string; loanAmount: string; upfront: string; even: string; declining: string; perMonth: string; firstToLast: (a: string, b: string) => string; interest: (x: string) => string; note: string };
    compare: { add: string; remove: string; full: string; bar: (n: number) => string; open: string; clear: string; title: string; lead: (p: string) => string; empty: string; browse: string; more: string;
      rows: { rolling: (p: string) => string; list: string; dealer: string; model3d: string; yes: string; no: string; view: string } };
    dealers: { title: string; lead: string; cars: (n: number) => string; viewCars: string; empty: string; shown: (n: number, total: number) => string };
    similar: string;
  };
  acct: {
    title: string; profile: string; save: string; saved: string; current: string; next: string; noPassword: string; change: string; setPw: string; changed: string; wrong: string; favorites: string; noFavorites: string; history: string; noHistory: string; at: string; saveCar: string; unsaveCar: string;
    statuses: Record<"NEW" | "CONTACTED" | "CLOSED", string>; googleNote: [string, string, string, string, string];
  };
  site: { privacy: string; terms: string; updated: string; consent: [string, string, string, string, string]; errorTitle: string; errorLead: string; retry: string };
  errors: { generic: string; network: string; codes: Record<string, string>; fields: Record<string, string> };
  brands: {
    heading: (b: number, c: number) => string; lead: (n: number) => string; search: (n: number) => string; searchLabel: string;
    noMatch: (q: string) => string; forSale: (n: number) => string; soon: string; other: string;
  };
  hero: { intro: (n: string) => string; gate: string; canvas: (n: string) => string; paints: [string, string, string, string]; specs: [string, string][] };
  chatUi: {
    view3d: (t: string) => string; close3d: string; collapse: string; open: string; collapseTitle: string; openTitle: string; agent: string;
    closeChat: string; userImg: string; pendingImg: string; removeImg: string; sendImgTitle: string; sendImg: string; consult: (t: string) => string;
    readErr: string; notImage: string; noCanvas: string; imgFallback: string; slow: string; connectFail: string;
  };
};

export const UI: Record<Locale, UiDict> = {
  vi: {
    labels: {
      SEDAN: "Sedan", SUV: "SUV", HATCHBACK: "Hatchback", PICKUP: "Bán tải", COUPE: "Coupe", MPV: "MPV",
      GASOLINE: "Xăng", DIESEL: "Dầu", HYBRID: "Hybrid", ELECTRIC: "Điện", AUTOMATIC: "Tự động", MANUAL: "Số sàn",
      NEW: "Mới", USED: "Đã qua sử dụng", SOLD: "Đã bán",
    },
    segments: ["Phổ thông", "Cao cấp", "Siêu xe"],
    meta: {
      title: "AutoVerse 3D — Mua xe toàn quốc, xem 3D",
      description: "Xem xe 360°, đổi màu sơn, biết giá lăn bánh tại tỉnh của bạn và đặt lịch lái thử.",
      cars: "Danh sách xe", brands: "Hãng xe", brandsDesc: "Tất cả hãng xe trên AutoVerse 3D, nhóm theo quốc gia.",
      login: "Đăng nhập", register: "Tạo tài khoản",
    },
    common: {
      back: "Quay lại", loading3d: "Đang tải mô hình 3D…", choosePaint: "Chọn màu sơn", paint: (c) => `Màu ${c}`, specs: "Thông số",
      prevCar: "Xe trước", nextCar: "Xe sau", collection3d: "Bộ sưu tập 3D", mainNav: "Chính", footerNav: "Chân trang", home: "AutoVerse — trang chủ",
      newShort: "Mới", usedShort: "Xe cũ", colorsCount: (n) => `${n} màu sơn`, rollingIn: (p) => `lăn bánh ${p}`,
      carsCount: (n) => `${n} xe`, notFound: "Không tìm thấy trang", backToList: "Về danh sách xe",
      provinceAria: (p) => `Tỉnh, thành nơi đăng ký xe: ${p}. Bấm để đổi tỉnh`, provinceList: "34 tỉnh thành",
    },
    filters: {
      make: "Hãng", allMakes: "Tất cả hãng", body: "Kiểu dáng", allBodies: "Tất cả kiểu", fuel: "Nhiên liệu", all: "Tất cả",
      condition: "Tình trạng", newAndUsed: "Mới và cũ", price: "Giá niêm yết", anyPrice: "Mọi mức giá",
      searchPlaceholder: "Tìm theo tên xe, ví dụ Camry, CX-5, Santa Fe", searchLabel: "Tìm xe", search: "Tìm xe", toggle: "Bộ lọc",
      sort: "Sắp xếp", sorts: { new: "Mới đăng", price_asc: "Giá thấp đến cao", price_desc: "Giá cao đến thấp", year_desc: "Đời xe mới nhất", km_asc: "Ít km nhất" },
      matching: "phù hợp", filtering: "đang lọc…", active: "Bộ lọc đang bật", remove: (l) => `Bỏ lọc ${l}`, clearAll: "Xoá tất cả",
      from: (p) => `Từ ${p}`, to: (p) => `Đến ${p}`, under: (p) => `Dưới ${p}`, range: (a, b) => `${a} – ${b}`, over: (p) => `Trên ${p}`,
    },
    cars: {
      heading: "Xe đang bán",
      lead: "Xe có dấu 360° xoay được bằng mô hình 3D thật. Giá lọc theo giá niêm yết, thẻ xe hiện giá lăn bánh tại tỉnh bạn.",
      emptyTitle: "Không có xe khớp bộ lọc này", emptyLead: "Nới khoảng giá hoặc bỏ bớt bộ lọc để xem thêm xe.",
      clear: "Xoá bộ lọc", pager: "Phân trang", prev: "Trang trước", next: "Trang tiếp",
    },
    detail: {
      engine: "Động cơ & vận hành", transmission: "Hộp số", info: "Thông tin xe", year: "Năm", mileage: "Số km",
      taxTitle: "Thuế nhập khẩu & Giá showroom tại Việt Nam", msrp: "Giá niêm yết gốc", importTax: "Thuế NK (trong giá VN)",
      sctVat: "Thuế TTĐB & VAT", regFees: (p) => `Thuế, phí đăng ký tại ${p}`, rollingHcm: "Lăn bánh TP.HCM", rollingHanoi: "Lăn bánh Hà Nội",
      model3d: "Mô hình 3D", about: "Về chiếc xe này", noDesc: "Đại lý chưa thêm mô tả cho xe này.", makeYear: (m, y) => `${m}, đời ${y}`,
      priceNote: (p) => `Giá lăn bánh ước tính tại ${p}, đã gồm thuế nhập khẩu, TTĐB, VAT, trước bạ và biển số.`,
      priceNoteUsed: (p) => `Giá ước tính tại ${p} cho xe đã qua sử dụng, gồm giá xe, lệ phí trước bạ sang tên và phí đăng ký.`,
      call: (phone) => `Gọi ${phone}`, sold: "Xe này đã bán.", breadcrumb: "Đường dẫn",
      importKinds: { local: "Sản xuất tại Việt Nam", asean: "CKD / Nhập ASEAN ATIGA", eu: "Nhập Châu Âu EVFTA", mfn: "Nhập nguyên chiếc MFN" },
      sctKinds: { ev: "Xe thuần điện", pickup: "Xe bán tải", hybrid: "Ưu đãi Hybrid", large: "Động cơ dung tích lớn" },
    },
    lead: {
      kind: "Loại yêu cầu", testDrive: "Đặt lái thử", contact: "Liên hệ", name: "Họ tên", phone: "Số điện thoại", emailOpt: "Email (tuỳ chọn)",
      when: "Thời gian mong muốn", message: "Lời nhắn", sending: "Đang gửi…", submit: "Gửi yêu cầu", sentTitle: "Đã gửi!", sentLead: "Đại lý sẽ liên hệ bạn sớm.",
    },
    auth: {
      name: "Họ tên", email: "Email", phone: "Số điện thoại", password: "Mật khẩu", show: "Hiện mật khẩu", hide: "Ẩn mật khẩu",
      minHint: "Tối thiểu 8 ký tự", create: "Tạo tài khoản", login: "Đăng nhập", haveAccount: "Đã có tài khoản?", noAccount: "Chưa có tài khoản?",
      registerLead: "Lưu họ tên và số điện thoại một lần, các lần đặt lái thử sau được điền sẵn.",
      loginLead: "Chào mừng trở lại. Họ tên và số điện thoại của bạn sẽ được điền sẵn khi đặt lái thử.",
      google: "Đăng nhập bằng Google", orEmail: "hoặc dùng email", backHome: "Quay lại trang chủ",
      googleErrors: {
        google: "Không đăng nhập được bằng Google, vui lòng thử lại.", google_cancel: "Bạn đã huỷ đăng nhập bằng Google.",
        google_config: "Đăng nhập bằng Google chưa được bật trên máy chủ này.", rate: "Bạn thử quá nhiều lần, vui lòng đợi vài phút.",
      },
    },
    tools: {
      loan: { title: "Tính trả góp", down: "Trả trước", term: "Thời hạn vay", rate: "Lãi suất (%/năm)", years: (n) => `${n} năm`, loanAmount: "Số tiền vay", upfront: "Cần chuẩn bị",
        even: "Góp đều mỗi tháng", declining: "Dư nợ giảm dần", perMonth: "/tháng", firstToLast: (a, b) => `Tháng đầu ${a}, tháng cuối ${b}`, interest: (x) => `Tổng lãi ${x}`,
        note: "Ước tính trên giá lăn bánh. Ngân hàng thường cho vay 70–80% giá xe, lãi suất thực tế do ngân hàng duyệt." },
      compare: { add: "Thêm vào so sánh", remove: "Bỏ khỏi so sánh", full: "Chỉ so sánh tối đa 3 xe", bar: (n) => `${n} xe đang so sánh`, open: "So sánh ngay", clear: "Xoá", title: "So sánh xe",
        lead: (p) => `Giá lăn bánh tính tại ${p}.`, empty: "Chưa có xe nào để so sánh. Mở trang một chiếc xe và bấm Thêm vào so sánh.", browse: "Xem xe đang bán", more: "+ Thêm xe",
        rows: { rolling: (p) => `Lăn bánh ${p}`, list: "Giá niêm yết", dealer: "Đại lý", model3d: "Mô hình 3D", yes: "Có", no: "Không", view: "Xem xe" } },
      dealers: { title: "Hệ thống đại lý", lead: "Đại lý trên AutoVerse theo tỉnh, thành. Gọi trực tiếp hoặc xem xe đang bán tại từng đại lý.", cars: (n) => `${n} xe đang bán`, viewCars: "Xem xe của đại lý", empty: "Đại lý này chưa có xe đang bán.", shown: (n, total) => `Đang hiển thị ${n}/${total} xe mới nhất.` }, similar: "Xe tương tự",
    },
    acct: {
      title: "Tài khoản của tôi", profile: "Hồ sơ", save: "Lưu", saved: "Đã lưu", current: "Mật khẩu hiện tại", next: "Mật khẩu mới", noPassword: "Bạn đăng nhập bằng Google. Đặt mật khẩu để đăng nhập được cả bằng email.", change: "Đổi mật khẩu", setPw: "Đặt mật khẩu", changed: "Đã đổi mật khẩu. Các thiết bị khác đã được đăng xuất.", wrong: "Mật khẩu hiện tại không đúng", favorites: "Xe đã lưu", noFavorites: "Bạn chưa lưu xe nào. Bấm biểu tượng trái tim trên thẻ xe để lưu.", history: "Yêu cầu đã gửi", noHistory: "Bạn chưa gửi yêu cầu lái thử hay liên hệ nào khi đã đăng nhập.", at: "Hẹn lúc", saveCar: "Lưu xe", unsaveCar: "Bỏ lưu xe",
      statuses: { NEW: "Đang chờ", CONTACTED: "Đại lý đã liên hệ", CLOSED: "Đã hoàn tất" },
      googleNote: ["Khi tiếp tục với Google, bạn đồng ý với ", "Điều khoản", " và ", "Chính sách bảo mật", "."],
    },
    site: {
      privacy: "Chính sách bảo mật", terms: "Điều khoản sử dụng", updated: "Cập nhật",
      consent: ["Tôi đồng ý với ", "Điều khoản", " và ", "Chính sách bảo mật", "."],
      errorTitle: "Trang này chưa tải được", errorLead: "Có thể máy chủ đang bận hoặc mất kết nối. Thử lại sau vài giây.", retry: "Thử lại",
    },
    errors: {
      generic: "Không gửi được, thử lại", network: "Mất kết nối, vui lòng thử lại",
      codes: {
        BAD_CREDENTIALS: "Email hoặc mật khẩu không đúng", RATE_LIMITED: "Bạn thử quá nhiều lần, vui lòng đợi vài phút.",
        EMAIL_TAKEN: "Email này đã có tài khoản, hãy đăng nhập", NOT_FOUND: "Xe không còn nhận liên hệ", FORBIDDEN: "Yêu cầu không hợp lệ",
      },
      fields: {
        consent: "Cần đồng ý điều khoản để tiếp tục",
        name: "Nhập họ tên", phone: "Số điện thoại không hợp lệ", email: "Email không hợp lệ", password: "Mật khẩu tối thiểu 8 ký tự",
        preferredAt: "Chọn thời gian lái thử trong tương lai", message: "Lời nhắn quá dài",
      },
    },
    brands: {
      heading: (b, c) => `${b} hãng xe từ ${c} quốc gia`, lead: (n) => `${n} hãng đang có xe bán. Các hãng còn lại sẽ có xe khi đại lý đăng bán.`,
      search: (n) => `Tìm trong ${n} hãng xe…`, searchLabel: "Tìm hãng xe", noMatch: (q) => `Không có hãng nào tên “${q}”.`,
      forSale: (n) => `${n} xe đang bán`, soon: "Sắp có", other: "Khác",
    },
    hero: {
      intro: (n) => `Giới thiệu ${n}`, gate: "Chạm để khởi động showroom AutoVerse 3D kèm âm thanh động cơ",
      canvas: (n) => `${n}, đèn pha tắt dần khi cuộn`, paints: ["Cam Arancio", "Trắng Bianco", "Đen Nero", "Xanh Verde"],
      specs: [["1.015 mã lực", "V12 6.5L + 3 mô-tơ điện"], ["2,5 giây", "0–100 km/h"]],
    },
    chatUi: {
      view3d: (t) => `Xem mô hình 3D ${t}`, close3d: "Đóng cửa sổ 3D", collapse: "Thu gọn chat tư vấn AutoVerse", open: "Mở chat tư vấn showroom AutoVerse",
      collapseTitle: "Thu gọn chat", openTitle: "Bấm để trò chuyện với Minh Anh (hoặc kéo thả ảnh xe vào đây)", agent: "Trợ lý AI AutoVerse",
      closeChat: "Đóng chat", userImg: "Ảnh xe khách gửi", pendingImg: "Ảnh xe chuẩn bị gửi", removeImg: "Gỡ ảnh đã chọn",
      sendImgTitle: "Gửi ảnh xe để AI nhận diện (hoặc Ctrl+V dán ảnh)", sendImg: "Gửi ảnh xe", consult: (t) => `Tư vấn chi tiết chiếc ${t}`,
      readErr: "Không đọc được file ảnh.", notImage: "File không phải hình ảnh hợp lệ.", noCanvas: "Trình duyệt không hỗ trợ xử lý ảnh.",
      imgFallback: "Dạ em không đọc được ảnh này, anh/chị chọn ảnh JPG/PNG khác giúp em nhé!", slow: "Dạ mạng hơi chậm, anh/chị nhắn lại giúp em nhé!",
      connectFail: "Không thể kết nối tư vấn viên AI.",
    },
  },

  en: {
    labels: {
      SEDAN: "Sedan", SUV: "SUV", HATCHBACK: "Hatchback", PICKUP: "Pickup", COUPE: "Coupe", MPV: "MPV",
      GASOLINE: "Petrol", DIESEL: "Diesel", HYBRID: "Hybrid", ELECTRIC: "Electric", AUTOMATIC: "Automatic", MANUAL: "Manual",
      NEW: "New", USED: "Used", SOLD: "Sold",
    },
    segments: ["Mainstream", "Premium", "Supercar"],
    meta: {
      title: "AutoVerse 3D — Buy a car anywhere in Vietnam, see it in 3D",
      description: "View cars in 360°, change the paint, see the on-the-road price in your province and book a test drive.",
      cars: "Cars for sale", brands: "Car brands", brandsDesc: "Every car brand on AutoVerse 3D, grouped by country.",
      login: "Log in", register: "Create account",
    },
    common: {
      back: "Back", loading3d: "Loading 3D model…", choosePaint: "Choose paint colour", paint: (c) => `Colour ${c}`, specs: "Specs",
      prevCar: "Previous car", nextCar: "Next car", collection3d: "3D collection", mainNav: "Main", footerNav: "Footer", home: "AutoVerse — home",
      newShort: "New", usedShort: "Used", colorsCount: (n) => `${n} paint colours`, rollingIn: (p) => `on the road in ${p}`,
      carsCount: (n) => `${n} cars`, notFound: "Page not found", backToList: "Back to the car list",
      provinceAria: (p) => `Registration province: ${p}. Click to change`, provinceList: "34 provinces",
    },
    filters: {
      make: "Brand", allMakes: "All brands", body: "Body type", allBodies: "All types", fuel: "Fuel", all: "All",
      condition: "Condition", newAndUsed: "New and used", price: "List price", anyPrice: "Any price",
      searchPlaceholder: "Search by name, e.g. Camry, CX-5, Santa Fe", searchLabel: "Search cars", search: "Search", toggle: "Filters",
      sort: "Sort", sorts: { new: "Newest listings", price_asc: "Price: low to high", price_desc: "Price: high to low", year_desc: "Newest model year", km_asc: "Lowest mileage" },
      matching: "match", filtering: "filtering…", active: "Active filters", remove: (l) => `Remove filter ${l}`, clearAll: "Clear all",
      from: (p) => `From ${p}`, to: (p) => `Up to ${p}`, under: (p) => `Under ${p}`, range: (a, b) => `${a} – ${b}`, over: (p) => `Over ${p}`,
    },
    cars: {
      heading: "Cars for sale",
      lead: "Cars marked 360° can be turned in a real 3D model. Filters use the list price; cards show the on-the-road price in your province.",
      emptyTitle: "No cars match these filters", emptyLead: "Widen the price range or remove a filter to see more cars.",
      clear: "Clear filters", pager: "Pagination", prev: "Previous page", next: "Next page",
    },
    detail: {
      engine: "Engine & drive", transmission: "Transmission", info: "Car details", year: "Year", mileage: "Mileage",
      taxTitle: "Import tax & showroom price in Vietnam", msrp: "Base list price", importTax: "Import duty (in VN price)",
      sctVat: "Special consumption tax & VAT", regFees: (p) => `Registration taxes and fees in ${p}`, rollingHcm: "On the road, Ho Chi Minh City", rollingHanoi: "On the road, Hanoi",
      model3d: "3D model", about: "About this car", noDesc: "The dealer has not added a description yet.", makeYear: (m, y) => `${m}, ${y}`,
      priceNote: (p) => `Estimated on-the-road price in ${p}, including import duty, special consumption tax, VAT, registration tax and plates.`,
      priceNoteUsed: (p) => `Estimated price in ${p} for this used car, including the car, transfer registration tax and registration fees.`,
      call: (phone) => `Call ${phone}`, sold: "This car has been sold.", breadcrumb: "Breadcrumb",
      importKinds: { local: "Made in Vietnam", asean: "CKD / ASEAN import (ATIGA)", eu: "European import (EVFTA)", mfn: "Fully imported (MFN)" },
      sctKinds: { ev: "Battery electric", pickup: "Pickup", hybrid: "Hybrid incentive", large: "Large engine" },
    },
    lead: {
      kind: "Request type", testDrive: "Book a test drive", contact: "Contact", name: "Full name", phone: "Phone number", emailOpt: "Email (optional)",
      when: "Preferred time", message: "Message", sending: "Sending…", submit: "Send request", sentTitle: "Sent!", sentLead: "The dealer will contact you soon.",
    },
    auth: {
      name: "Full name", email: "Email", phone: "Phone number", password: "Password", show: "Show password", hide: "Hide password",
      minHint: "At least 8 characters", create: "Create account", login: "Log in", haveAccount: "Already have an account?", noAccount: "No account yet?",
      registerLead: "Save your name and phone once; your next test drive bookings are filled in for you.",
      loginLead: "Welcome back. Your name and phone are filled in when you book a test drive.",
      google: "Sign in with Google", orEmail: "or use email", backHome: "Back to home",
      googleErrors: {
        google: "Could not sign in with Google, please try again.", google_cancel: "You cancelled Google sign-in.",
        google_config: "Google sign-in is not enabled on this server.", rate: "Too many attempts, please wait a few minutes.",
      },
    },
    tools: {
      loan: { title: "Loan calculator", down: "Down payment", term: "Loan term", rate: "Interest (%/year)", years: (n) => `${n} year${n > 1 ? "s" : ""}`, loanAmount: "Loan amount", upfront: "Cash needed",
        even: "Equal monthly payment", declining: "Declining balance", perMonth: "/month", firstToLast: (a, b) => `First month ${a}, last month ${b}`, interest: (x) => `Total interest ${x}`,
        note: "Estimate on the on-road price. Banks usually lend 70–80% of the car price; the actual rate is set by the bank." },
      compare: { add: "Add to compare", remove: "Remove from compare", full: "You can compare up to 3 cars", bar: (n) => `${n} car${n > 1 ? "s" : ""} to compare`, open: "Compare now", clear: "Clear", title: "Compare cars",
        lead: (p) => `On-road prices for ${p}.`, empty: "Nothing to compare yet. Open a car and choose Add to compare.", browse: "Browse cars", more: "+ Add a car",
        rows: { rolling: (p) => `On-road in ${p}`, list: "List price", dealer: "Dealer", model3d: "3D model", yes: "Yes", no: "No", view: "View car" } },
      dealers: { title: "Dealers", lead: "AutoVerse dealers by province. Call them directly or see the cars each one has for sale.", cars: (n) => `${n} car${n === 1 ? "" : "s"} for sale`, viewCars: "See this dealer's cars", empty: "This dealer has no cars for sale right now.", shown: (n, total) => `Showing the latest ${n} of ${total} cars.` }, similar: "Similar cars",
    },
    acct: {
      title: "My account", profile: "Profile", save: "Save", saved: "Saved", current: "Current password", next: "New password", noPassword: "You sign in with Google. Set a password to also sign in with your email.", change: "Change password", setPw: "Set password", changed: "Password changed. Your other devices were signed out.", wrong: "Current password is wrong", favorites: "Saved cars", noFavorites: "No saved cars yet. Tap the heart on a car to save it.", history: "Your requests", noHistory: "You have not sent a test drive or contact request while signed in.", at: "Appointment", saveCar: "Save car", unsaveCar: "Remove from saved",
      statuses: { NEW: "Waiting", CONTACTED: "Dealer contacted you", CLOSED: "Completed" },
      googleNote: ["By continuing with Google you agree to the ", "Terms", " and ", "Privacy policy", "."],
    },
    site: {
      privacy: "Privacy policy", terms: "Terms of use", updated: "Updated",
      consent: ["I agree to the ", "Terms", " and ", "Privacy policy", "."],
      errorTitle: "This page could not load", errorLead: "The server may be busy or your connection dropped. Try again in a few seconds.", retry: "Try again",
    },
    errors: {
      generic: "Could not send, please try again", network: "Connection lost, please try again",
      codes: {
        BAD_CREDENTIALS: "Wrong email or password", RATE_LIMITED: "Too many attempts, please wait a few minutes.",
        EMAIL_TAKEN: "This email already has an account, please log in", NOT_FOUND: "This car no longer takes requests", FORBIDDEN: "Invalid request",
      },
      fields: {
        consent: "Accept the terms to continue",
        name: "Enter your name", phone: "Enter a Vietnamese phone number (0… or +84…)", email: "Invalid email", password: "Password needs at least 8 characters",
        preferredAt: "Pick a test drive time in the future", message: "Message is too long",
      },
    },
    brands: {
      heading: (b, c) => `${b} car brands from ${c} countries`, lead: (n) => `${n} brands have cars for sale. The rest will once a dealer lists one.`,
      search: (n) => `Search ${n} brands…`, searchLabel: "Search brands", noMatch: (q) => `No brand named “${q}”.`,
      forSale: (n) => `${n} for sale`, soon: "Coming soon", other: "Other",
    },
    hero: {
      intro: (n) => `Introducing the ${n}`, gate: "Tap to start the AutoVerse 3D showroom with engine sound",
      canvas: (n) => `${n}, headlights fade as you scroll`, paints: ["Arancio orange", "Bianco white", "Nero black", "Verde green"],
      specs: [["1,015 hp", "6.5L V12 + 3 electric motors"], ["2.5 s", "0–100 km/h"]],
    },
    chatUi: {
      view3d: (t) => `View 3D model of ${t}`, close3d: "Close 3D view", collapse: "Collapse AutoVerse chat", open: "Open the AutoVerse showroom chat",
      collapseTitle: "Collapse chat", openTitle: "Chat with Minh Anh (or drop a car photo here)", agent: "AutoVerse AI assistant",
      closeChat: "Close chat", userImg: "Car photo you sent", pendingImg: "Car photo ready to send", removeImg: "Remove selected photo",
      sendImgTitle: "Send a car photo for the AI to identify (or paste with Ctrl+V)", sendImg: "Send car photo", consult: (t) => `Tell me more about the ${t}`,
      readErr: "Could not read the image file.", notImage: "This file is not a valid image.", noCanvas: "Your browser cannot process images.",
      imgFallback: "I couldn't read this image, please choose another JPG/PNG.", slow: "The network is slow, please send that again.",
      connectFail: "Could not reach the AI advisor.",
    },
  },

  ja: {
    labels: {
      SEDAN: "セダン", SUV: "SUV", HATCHBACK: "ハッチバック", PICKUP: "ピックアップ", COUPE: "クーペ", MPV: "ミニバン",
      GASOLINE: "ガソリン", DIESEL: "ディーゼル", HYBRID: "ハイブリッド", ELECTRIC: "電気", AUTOMATIC: "AT", MANUAL: "MT",
      NEW: "新車", USED: "中古車", SOLD: "販売済み",
    },
    segments: ["一般", "高級", "スーパーカー"],
    meta: {
      title: "AutoVerse 3D — ベトナム全土で車を購入、3Dで確認",
      description: "360°で車を見て、塗装色を変え、お住まいの省の乗り出し価格を確認して試乗を予約。",
      cars: "販売中の車", brands: "自動車ブランド", brandsDesc: "AutoVerse 3D の全ブランドを国別に表示。",
      login: "ログイン", register: "アカウント作成",
    },
    common: {
      back: "戻る", loading3d: "3Dモデルを読み込み中…", choosePaint: "塗装色を選択", paint: (c) => `色 ${c}`, specs: "仕様",
      prevCar: "前の車", nextCar: "次の車", collection3d: "3Dコレクション", mainNav: "メイン", footerNav: "フッター", home: "AutoVerse — ホーム",
      newShort: "新車", usedShort: "中古", colorsCount: (n) => `${n}色`, rollingIn: (p) => `${p}での乗り出し価格`,
      carsCount: (n) => `${n}台`, notFound: "ページが見つかりません", backToList: "車一覧へ戻る",
      provinceAria: (p) => `登録する省・市: ${p}。クリックで変更`, provinceList: "34の省・市",
    },
    filters: {
      make: "ブランド", allMakes: "すべてのブランド", body: "ボディタイプ", allBodies: "すべてのタイプ", fuel: "燃料", all: "すべて",
      condition: "状態", newAndUsed: "新車と中古車", price: "本体価格", anyPrice: "すべての価格",
      searchPlaceholder: "車名で検索 例: Camry、CX-5、Santa Fe", searchLabel: "車を検索", search: "検索", toggle: "絞り込み",
      sort: "並び替え", sorts: { new: "新着順", price_asc: "価格の安い順", price_desc: "価格の高い順", year_desc: "年式の新しい順", km_asc: "走行距離の少ない順" },
      matching: "件が該当", filtering: "絞り込み中…", active: "適用中の条件", remove: (l) => `${l} を解除`, clearAll: "すべて解除",
      from: (p) => `${p}から`, to: (p) => `${p}まで`, under: (p) => `${p}未満`, range: (a, b) => `${a}〜${b}`, over: (p) => `${p}超`,
    },
    cars: {
      heading: "販売中の車",
      lead: "360°マークの車は実物の3Dモデルで回転できます。絞り込みは本体価格、カードはお住まいの省の乗り出し価格です。",
      emptyTitle: "条件に合う車がありません", emptyLead: "価格帯を広げるか条件を減らしてください。",
      clear: "条件を解除", pager: "ページ送り", prev: "前のページ", next: "次のページ",
    },
    detail: {
      engine: "エンジン・走行", transmission: "トランスミッション", info: "車両情報", year: "年式", mileage: "走行距離",
      taxTitle: "ベトナムの輸入税とショールーム価格", msrp: "本体価格", importTax: "輸入税(ベトナム価格に含む)",
      sctVat: "特別消費税・VAT", regFees: (p) => `${p}での登録税・手数料`, rollingHcm: "ホーチミン市 乗り出し価格", rollingHanoi: "ハノイ 乗り出し価格",
      model3d: "3Dモデル", about: "この車について", noDesc: "販売店はまだ説明を追加していません。", makeYear: (m, y) => `${m}・${y}年式`,
      priceNote: (p) => `${p}での乗り出し価格の目安。輸入税、特別消費税、VAT、登録税、ナンバー代を含みます。`,
      priceNoteUsed: (p) => `${p}での中古車価格の目安。車両価格、名義変更の登録税、登録手数料を含みます。`,
      call: (phone) => `電話 ${phone}`, sold: "この車は販売済みです。", breadcrumb: "パンくずリスト",
      importKinds: { local: "ベトナム生産", asean: "CKD / ASEAN輸入(ATIGA)", eu: "欧州輸入(EVFTA)", mfn: "完成車輸入(MFN)" },
      sctKinds: { ev: "バッテリーEV", pickup: "ピックアップ", hybrid: "ハイブリッド優遇", large: "大排気量" },
    },
    lead: {
      kind: "お問い合わせの種類", testDrive: "試乗を予約", contact: "お問い合わせ", name: "氏名", phone: "電話番号", emailOpt: "メール(任意)",
      when: "希望日時", message: "メッセージ", sending: "送信中…", submit: "送信する", sentTitle: "送信しました", sentLead: "販売店からまもなくご連絡します。",
    },
    auth: {
      name: "氏名", email: "メール", phone: "電話番号", password: "パスワード", show: "パスワードを表示", hide: "パスワードを隠す",
      minHint: "8文字以上", create: "アカウント作成", login: "ログイン", haveAccount: "アカウントをお持ちですか?", noAccount: "アカウントをお持ちでない方",
      registerLead: "氏名と電話番号を一度保存すれば、次回からの試乗予約に自動入力されます。",
      loginLead: "おかえりなさい。試乗予約の際に氏名と電話番号が自動入力されます。",
      google: "Googleでログイン", orEmail: "またはメールで", backHome: "ホームに戻る",
      googleErrors: {
        google: "Googleでログインできませんでした。もう一度お試しください。", google_cancel: "Googleログインをキャンセルしました。",
        google_config: "このサーバーではGoogleログインが有効になっていません。", rate: "試行回数が多すぎます。数分お待ちください。",
      },
    },
    tools: {
      loan: { title: "ローン計算", down: "頭金", term: "返済期間", rate: "金利（年%）", years: (n) => `${n}年`, loanAmount: "借入額", upfront: "必要な自己資金",
        even: "元利均等（毎月同額）", declining: "元金均等", perMonth: "/月", firstToLast: (a, b) => `初月 ${a}、最終月 ${b}`, interest: (x) => `利息合計 ${x}`,
        note: "乗り出し価格での概算です。銀行の融資は通常車両価格の70〜80%で、実際の金利は銀行の審査で決まります。" },
      compare: { add: "比較に追加", remove: "比較から外す", full: "比較できるのは3台までです", bar: (n) => `${n}台を比較中`, open: "比較する", clear: "クリア", title: "車を比較",
        lead: (p) => `乗り出し価格は${p}で計算しています。`, empty: "比較する車がありません。車のページで「比較に追加」を押してください。", browse: "販売中の車を見る", more: "＋ 車を追加",
        rows: { rolling: (p) => `乗り出し（${p}）`, list: "表示価格", dealer: "販売店", model3d: "3Dモデル", yes: "あり", no: "なし", view: "車を見る" } },
      dealers: { title: "販売店一覧", lead: "AutoVerseの販売店を地域別に掲載しています。直接電話するか、各店の販売車両をご覧ください。", cars: (n) => `販売中 ${n}台`, viewCars: "この販売店の車を見る", empty: "この販売店には現在販売中の車がありません。", shown: (n, total) => `最新${total}台中${n}台を表示しています。` }, similar: "似た車",
    },
    acct: {
      title: "マイアカウント", profile: "プロフィール", save: "保存", saved: "保存しました", current: "現在のパスワード", next: "新しいパスワード", noPassword: "Googleでログインしています。パスワードを設定するとメールでもログインできます。", change: "パスワードを変更", setPw: "パスワードを設定", changed: "パスワードを変更しました。他の端末はログアウトされました。", wrong: "現在のパスワードが正しくありません", favorites: "保存した車", noFavorites: "保存した車はまだありません。車のハートを押すと保存できます。", history: "送信したリクエスト", noHistory: "ログイン中に送信した試乗・問い合わせはまだありません。", at: "予約日時", saveCar: "車を保存", unsaveCar: "保存を解除",
      statuses: { NEW: "対応待ち", CONTACTED: "販売店から連絡済み", CLOSED: "完了" },
      googleNote: ["Googleで続行すると、", "利用規約", "と", "プライバシーポリシー", "に同意したものとみなされます。"],
    },
    site: {
      privacy: "プライバシーポリシー", terms: "利用規約", updated: "更新日",
      consent: ["", "利用規約", "と", "プライバシーポリシー", "に同意します。"],
      errorTitle: "このページを読み込めませんでした", errorLead: "サーバーが混雑しているか、接続が切れた可能性があります。数秒後にもう一度お試しください。", retry: "再試行",
    },
    errors: {
      generic: "送信できませんでした。もう一度お試しください", network: "接続が切れました。もう一度お試しください",
      codes: {
        BAD_CREDENTIALS: "メールまたはパスワードが違います", RATE_LIMITED: "試行回数が多すぎます。数分お待ちください。",
        EMAIL_TAKEN: "このメールは登録済みです。ログインしてください", NOT_FOUND: "この車は現在お問い合わせを受け付けていません", FORBIDDEN: "無効なリクエストです",
      },
      fields: {
        consent: "続行するには規約への同意が必要です",
        name: "氏名を入力してください", phone: "ベトナムの電話番号を入力してください(0… または +84…)", email: "メールアドレスが無効です", password: "パスワードは8文字以上",
        preferredAt: "未来の日時を選んでください", message: "メッセージが長すぎます",
      },
    },
    brands: {
      heading: (b, c) => `${c}か国・${b}ブランド`, lead: (n) => `${n}ブランドが販売中。他のブランドは販売店の出品後に表示されます。`,
      search: (n) => `${n}ブランドから検索…`, searchLabel: "ブランドを検索", noMatch: (q) => `「${q}」というブランドはありません。`,
      forSale: (n) => `${n}台販売中`, soon: "近日公開", other: "その他",
    },
    hero: {
      intro: (n) => `${n} のご紹介`, gate: "タップしてエンジン音付きで AutoVerse 3D ショールームを開始",
      canvas: (n) => `${n}、スクロールでヘッドライトが消えていく`, paints: ["アランチョ(オレンジ)", "ビアンコ(白)", "ネロ(黒)", "ヴェルデ(緑)"],
      specs: [["1,015馬力", "6.5L V12 + 電気モーター3基"], ["2.5秒", "0–100 km/h"]],
    },
    chatUi: {
      view3d: (t) => `${t} の3Dモデルを見る`, close3d: "3D表示を閉じる", collapse: "AutoVerse チャットを閉じる", open: "AutoVerse ショールームのチャットを開く",
      collapseTitle: "チャットを閉じる", openTitle: "Minh Anh とチャット(車の写真をドロップも可)", agent: "AutoVerse AIアシスタント",
      closeChat: "チャットを閉じる", userImg: "送信した車の写真", pendingImg: "送信予定の車の写真", removeImg: "選択した写真を外す",
      sendImgTitle: "車の写真を送ってAIに識別させる(Ctrl+Vで貼り付け可)", sendImg: "車の写真を送る", consult: (t) => `${t} について詳しく教えて`,
      readErr: "画像ファイルを読み込めません。", notImage: "有効な画像ファイルではありません。", noCanvas: "このブラウザは画像処理に対応していません。",
      imgFallback: "この画像を読み込めませんでした。別のJPG/PNGを選んでください。", slow: "通信が遅いようです。もう一度送ってください。",
      connectFail: "AIアドバイザーに接続できません。",
    },
  },

  ko: {
    labels: {
      SEDAN: "세단", SUV: "SUV", HATCHBACK: "해치백", PICKUP: "픽업", COUPE: "쿠페", MPV: "MPV",
      GASOLINE: "가솔린", DIESEL: "디젤", HYBRID: "하이브리드", ELECTRIC: "전기", AUTOMATIC: "자동", MANUAL: "수동",
      NEW: "신차", USED: "중고차", SOLD: "판매 완료",
    },
    segments: ["대중형", "프리미엄", "슈퍼카"],
    meta: {
      title: "AutoVerse 3D — 베트남 전국 자동차 구매, 3D로 보기",
      description: "360°로 차를 보고, 도색을 바꾸고, 내 성의 출고 가격을 확인한 뒤 시승을 예약하세요.",
      cars: "판매 중인 차량", brands: "자동차 브랜드", brandsDesc: "AutoVerse 3D의 모든 브랜드를 국가별로 보기.",
      login: "로그인", register: "계정 만들기",
    },
    common: {
      back: "뒤로", loading3d: "3D 모델 불러오는 중…", choosePaint: "도색 선택", paint: (c) => `색상 ${c}`, specs: "사양",
      prevCar: "이전 차량", nextCar: "다음 차량", collection3d: "3D 컬렉션", mainNav: "주 메뉴", footerNav: "하단 메뉴", home: "AutoVerse — 홈",
      newShort: "신차", usedShort: "중고", colorsCount: (n) => `${n}가지 색상`, rollingIn: (p) => `${p} 출고가`,
      carsCount: (n) => `${n}대`, notFound: "페이지를 찾을 수 없습니다", backToList: "차량 목록으로",
      provinceAria: (p) => `등록 지역: ${p}. 눌러서 변경`, provinceList: "34개 성·시",
    },
    filters: {
      make: "브랜드", allMakes: "모든 브랜드", body: "차체 형태", allBodies: "모든 형태", fuel: "연료", all: "전체",
      condition: "상태", newAndUsed: "신차 및 중고", price: "정가", anyPrice: "모든 가격",
      searchPlaceholder: "차량명으로 검색, 예: Camry, CX-5, Santa Fe", searchLabel: "차량 검색", search: "검색", toggle: "필터",
      sort: "정렬", sorts: { new: "최신 등록순", price_asc: "가격 낮은순", price_desc: "가격 높은순", year_desc: "최신 연식순", km_asc: "주행거리 적은순" },
      matching: "일치", filtering: "필터링 중…", active: "적용된 필터", remove: (l) => `${l} 필터 해제`, clearAll: "모두 해제",
      from: (p) => `${p} 이상`, to: (p) => `${p} 이하`, under: (p) => `${p} 미만`, range: (a, b) => `${a} – ${b}`, over: (p) => `${p} 초과`,
    },
    cars: {
      heading: "판매 중인 차량",
      lead: "360° 표시 차량은 실제 3D 모델로 돌려볼 수 있습니다. 필터는 정가 기준, 카드는 내 성의 출고가를 보여줍니다.",
      emptyTitle: "조건에 맞는 차량이 없습니다", emptyLead: "가격대를 넓히거나 필터를 줄여 보세요.",
      clear: "필터 해제", pager: "페이지", prev: "이전 페이지", next: "다음 페이지",
    },
    detail: {
      engine: "엔진 및 주행", transmission: "변속기", info: "차량 정보", year: "연식", mileage: "주행거리",
      taxTitle: "베트남 수입세 및 쇼룸 가격", msrp: "기본 정가", importTax: "수입세(베트남 가격 포함)",
      sctVat: "특별소비세 및 VAT", regFees: (p) => `${p} 등록세·수수료`, rollingHcm: "호찌민시 출고가", rollingHanoi: "하노이 출고가",
      model3d: "3D 모델", about: "이 차량에 대해", noDesc: "딜러가 아직 설명을 추가하지 않았습니다.", makeYear: (m, y) => `${m}, ${y}년식`,
      priceNote: (p) => `${p} 예상 출고가로, 수입세·특별소비세·VAT·등록세·번호판 비용이 포함됩니다.`,
      priceNoteUsed: (p) => `${p} 중고차 예상 가격으로, 차량 가격·명의 이전 등록세·등록 수수료가 포함됩니다.`,
      call: (phone) => `전화 ${phone}`, sold: "판매가 완료된 차량입니다.", breadcrumb: "경로",
      importKinds: { local: "베트남 생산", asean: "CKD / 아세안 수입(ATIGA)", eu: "유럽 수입(EVFTA)", mfn: "완성차 수입(MFN)" },
      sctKinds: { ev: "순수 전기차", pickup: "픽업", hybrid: "하이브리드 우대", large: "대배기량" },
    },
    lead: {
      kind: "요청 유형", testDrive: "시승 예약", contact: "문의", name: "이름", phone: "전화번호", emailOpt: "이메일(선택)",
      when: "희망 시간", message: "메시지", sending: "보내는 중…", submit: "요청 보내기", sentTitle: "전송되었습니다!", sentLead: "딜러가 곧 연락드립니다.",
    },
    auth: {
      name: "이름", email: "이메일", phone: "전화번호", password: "비밀번호", show: "비밀번호 보기", hide: "비밀번호 숨기기",
      minHint: "8자 이상", create: "계정 만들기", login: "로그인", haveAccount: "이미 계정이 있으신가요?", noAccount: "계정이 없으신가요?",
      registerLead: "이름과 전화번호를 한 번 저장하면 다음 시승 예약에 자동으로 입력됩니다.",
      loginLead: "다시 오신 것을 환영합니다. 시승 예약 시 이름과 전화번호가 자동으로 입력됩니다.",
      google: "Google로 로그인", orEmail: "또는 이메일로", backHome: "홈으로 돌아가기",
      googleErrors: {
        google: "Google로 로그인하지 못했습니다. 다시 시도해 주세요.", google_cancel: "Google 로그인을 취소했습니다.",
        google_config: "이 서버에서는 Google 로그인이 켜져 있지 않습니다.", rate: "시도가 너무 많습니다. 몇 분 후 다시 시도해 주세요.",
      },
    },
    tools: {
      loan: { title: "할부 계산기", down: "선수금", term: "대출 기간", rate: "금리(연 %)", years: (n) => `${n}년`, loanAmount: "대출 금액", upfront: "필요한 현금",
        even: "원리금 균등(매월 동일)", declining: "원금 균등", perMonth: "/월", firstToLast: (a, b) => `첫 달 ${a}, 마지막 달 ${b}`, interest: (x) => `총 이자 ${x}`,
        note: "등록 후 가격 기준 추정치입니다. 은행은 보통 차량 가격의 70~80%를 대출하며 실제 금리는 은행 심사로 정해집니다." },
      compare: { add: "비교에 추가", remove: "비교에서 제거", full: "최대 3대까지 비교할 수 있습니다", bar: (n) => `${n}대 비교 중`, open: "비교하기", clear: "지우기", title: "차량 비교",
        lead: (p) => `등록 후 가격은 ${p} 기준입니다.`, empty: "비교할 차량이 없습니다. 차량 페이지에서 비교에 추가를 누르세요.", browse: "판매 차량 보기", more: "+ 차량 추가",
        rows: { rolling: (p) => `등록 후 가격(${p})`, list: "표시 가격", dealer: "딜러", model3d: "3D 모델", yes: "있음", no: "없음", view: "차량 보기" } },
      dealers: { title: "딜러 목록", lead: "지역별 AutoVerse 딜러입니다. 직접 전화하거나 딜러별 판매 차량을 확인하세요.", cars: (n) => `판매 중 ${n}대`, viewCars: "이 딜러의 차량 보기", empty: "이 딜러는 현재 판매 중인 차량이 없습니다.", shown: (n, total) => `전체 ${total}대 중 최신 ${n}대를 표시합니다.` }, similar: "비슷한 차량",
    },
    acct: {
      title: "내 계정", profile: "프로필", save: "저장", saved: "저장됨", current: "현재 비밀번호", next: "새 비밀번호", noPassword: "Google로 로그인 중입니다. 비밀번호를 설정하면 이메일로도 로그인할 수 있습니다.", change: "비밀번호 변경", setPw: "비밀번호 설정", changed: "비밀번호를 변경했습니다. 다른 기기는 로그아웃되었습니다.", wrong: "현재 비밀번호가 올바르지 않습니다", favorites: "저장한 차량", noFavorites: "저장한 차량이 없습니다. 차량의 하트를 눌러 저장하세요.", history: "보낸 요청", noHistory: "로그인 상태로 보낸 시승·문의 요청이 없습니다.", at: "예약 시간", saveCar: "차량 저장", unsaveCar: "저장 취소",
      statuses: { NEW: "대기 중", CONTACTED: "딜러가 연락함", CLOSED: "완료" },
      googleNote: ["Google로 계속하면 ", "이용약관", " 및 ", "개인정보 처리방침", "에 동의하게 됩니다."],
    },
    site: {
      privacy: "개인정보 처리방침", terms: "이용약관", updated: "업데이트",
      consent: ["", "이용약관", " 및 ", "개인정보 처리방침", "에 동의합니다."],
      errorTitle: "페이지를 불러오지 못했습니다", errorLead: "서버가 바쁘거나 연결이 끊겼을 수 있습니다. 몇 초 후 다시 시도하세요.", retry: "다시 시도",
    },
    errors: {
      generic: "보내지 못했습니다. 다시 시도해 주세요", network: "연결이 끊겼습니다. 다시 시도해 주세요",
      codes: {
        BAD_CREDENTIALS: "이메일 또는 비밀번호가 올바르지 않습니다", RATE_LIMITED: "시도가 너무 많습니다. 몇 분 후 다시 시도해 주세요.",
        EMAIL_TAKEN: "이미 가입된 이메일입니다. 로그인해 주세요", NOT_FOUND: "이 차량은 더 이상 문의를 받지 않습니다", FORBIDDEN: "잘못된 요청입니다",
      },
      fields: {
        consent: "계속하려면 약관에 동의해야 합니다",
        name: "이름을 입력하세요", phone: "베트남 전화번호를 입력하세요(0… 또는 +84…)", email: "이메일이 올바르지 않습니다", password: "비밀번호는 8자 이상이어야 합니다",
        preferredAt: "미래의 시승 시간을 선택하세요", message: "메시지가 너무 깁니다",
      },
    },
    brands: {
      heading: (b, c) => `${c}개국 ${b}개 브랜드`, lead: (n) => `${n}개 브랜드가 판매 중입니다. 나머지는 딜러가 등록하면 표시됩니다.`,
      search: (n) => `${n}개 브랜드에서 검색…`, searchLabel: "브랜드 검색", noMatch: (q) => `“${q}” 브랜드가 없습니다.`,
      forSale: (n) => `${n}대 판매 중`, soon: "곧 출시", other: "기타",
    },
    hero: {
      intro: (n) => `${n} 소개`, gate: "탭하여 엔진 사운드와 함께 AutoVerse 3D 쇼룸 시작",
      canvas: (n) => `${n}, 스크롤하면 헤드라이트가 서서히 꺼짐`, paints: ["아란치오 오렌지", "비앙코 화이트", "네로 블랙", "베르데 그린"],
      specs: [["1,015마력", "6.5L V12 + 전기모터 3개"], ["2.5초", "0–100 km/h"]],
    },
    chatUi: {
      view3d: (t) => `${t} 3D 모델 보기`, close3d: "3D 창 닫기", collapse: "AutoVerse 상담 채팅 접기", open: "AutoVerse 쇼룸 상담 채팅 열기",
      collapseTitle: "채팅 접기", openTitle: "Minh Anh와 대화하기(차량 사진을 끌어다 놓아도 됩니다)", agent: "AutoVerse AI 어시스턴트",
      closeChat: "채팅 닫기", userImg: "보낸 차량 사진", pendingImg: "보낼 차량 사진", removeImg: "선택한 사진 제거",
      sendImgTitle: "AI가 식별하도록 차량 사진 보내기(Ctrl+V로 붙여넣기 가능)", sendImg: "차량 사진 보내기", consult: (t) => `${t} 자세히 상담해 주세요`,
      readErr: "이미지 파일을 읽을 수 없습니다.", notImage: "올바른 이미지 파일이 아닙니다.", noCanvas: "이 브라우저는 이미지 처리를 지원하지 않습니다.",
      imgFallback: "이 사진을 읽지 못했습니다. 다른 JPG/PNG를 선택해 주세요.", slow: "네트워크가 느립니다. 다시 보내 주세요.",
      connectFail: "AI 상담원에 연결할 수 없습니다.",
    },
  },

  zh: {
    labels: {
      SEDAN: "轿车", SUV: "SUV", HATCHBACK: "两厢车", PICKUP: "皮卡", COUPE: "轿跑", MPV: "MPV",
      GASOLINE: "汽油", DIESEL: "柴油", HYBRID: "混动", ELECTRIC: "纯电", AUTOMATIC: "自动挡", MANUAL: "手动挡",
      NEW: "新车", USED: "二手车", SOLD: "已售",
    },
    segments: ["大众", "豪华", "超跑"],
    meta: {
      title: "AutoVerse 3D — 越南全国购车，3D 看车",
      description: "360° 看车、更换车漆、查看您所在省份的落地价并预约试驾。",
      cars: "在售车辆", brands: "汽车品牌", brandsDesc: "AutoVerse 3D 上的所有汽车品牌，按国家分组。",
      login: "登录", register: "创建账户",
    },
    common: {
      back: "返回", loading3d: "正在加载 3D 模型…", choosePaint: "选择车漆颜色", paint: (c) => `颜色 ${c}`, specs: "参数",
      prevCar: "上一辆", nextCar: "下一辆", collection3d: "3D 车库", mainNav: "主导航", footerNav: "页脚导航", home: "AutoVerse — 首页",
      newShort: "新车", usedShort: "二手", colorsCount: (n) => `${n} 种车漆`, rollingIn: (p) => `${p} 落地价`,
      carsCount: (n) => `${n} 辆`, notFound: "页面未找到", backToList: "返回车辆列表",
      provinceAria: (p) => `上牌省份：${p}。点击更改`, provinceList: "34 个省市",
    },
    filters: {
      make: "品牌", allMakes: "全部品牌", body: "车型", allBodies: "全部车型", fuel: "燃料", all: "全部",
      condition: "车况", newAndUsed: "新车和二手车", price: "指导价", anyPrice: "不限价格",
      searchPlaceholder: "按车名搜索，例如 Camry、CX-5、Santa Fe", searchLabel: "搜索车辆", search: "搜索", toggle: "筛选",
      sort: "排序", sorts: { new: "最新发布", price_asc: "价格从低到高", price_desc: "价格从高到低", year_desc: "年款最新", km_asc: "里程最少" },
      matching: "符合", filtering: "筛选中…", active: "已选筛选条件", remove: (l) => `移除筛选 ${l}`, clearAll: "全部清除",
      from: (p) => `${p} 起`, to: (p) => `${p} 以内`, under: (p) => `${p} 以下`, range: (a, b) => `${a} – ${b}`, over: (p) => `${p} 以上`,
    },
    cars: {
      heading: "在售车辆",
      lead: "带 360° 标记的车辆可用真实 3D 模型旋转查看。筛选按指导价，卡片显示您所在省份的落地价。",
      emptyTitle: "没有符合条件的车辆", emptyLead: "放宽价格区间或减少筛选条件以查看更多车辆。",
      clear: "清除筛选", pager: "分页", prev: "上一页", next: "下一页",
    },
    detail: {
      engine: "动力与驾驶", transmission: "变速箱", info: "车辆信息", year: "年份", mileage: "里程",
      taxTitle: "越南进口税与展厅价", msrp: "基础指导价", importTax: "进口关税（含在越南售价中）",
      sctVat: "特别消费税与增值税", regFees: (p) => `${p} 上牌税费`, rollingHcm: "胡志明市落地价", rollingHanoi: "河内落地价",
      model3d: "3D 模型", about: "关于这辆车", noDesc: "经销商尚未添加描述。", makeYear: (m, y) => `${m}，${y} 款`,
      priceNote: (p) => `${p} 的预估落地价，已含进口关税、特别消费税、增值税、购置税和牌照费。`,
      priceNoteUsed: (p) => `${p} 二手车预估价格，含车价、过户购置税和登记费。`,
      call: (phone) => `致电 ${phone}`, sold: "此车已售出。", breadcrumb: "面包屑导航",
      importKinds: { local: "越南生产", asean: "CKD / 东盟进口（ATIGA）", eu: "欧洲进口（EVFTA）", mfn: "整车进口（MFN）" },
      sctKinds: { ev: "纯电动车", pickup: "皮卡", hybrid: "混动优惠", large: "大排量" },
    },
    lead: {
      kind: "请求类型", testDrive: "预约试驾", contact: "联系", name: "姓名", phone: "电话号码", emailOpt: "邮箱（选填）",
      when: "期望时间", message: "留言", sending: "发送中…", submit: "发送请求", sentTitle: "已发送！", sentLead: "经销商将很快与您联系。",
    },
    auth: {
      name: "姓名", email: "邮箱", phone: "电话号码", password: "密码", show: "显示密码", hide: "隐藏密码",
      minHint: "至少 8 个字符", create: "创建账户", login: "登录", haveAccount: "已有账户？", noAccount: "还没有账户？",
      registerLead: "保存一次姓名和电话，之后预约试驾会自动填写。",
      loginLead: "欢迎回来。预约试驾时会自动填写您的姓名和电话。",
      google: "使用 Google 登录", orEmail: "或使用邮箱", backHome: "返回首页",
      googleErrors: {
        google: "无法使用 Google 登录，请重试。", google_cancel: "您已取消 Google 登录。",
        google_config: "此服务器未启用 Google 登录。", rate: "尝试次数过多，请等待几分钟。",
      },
    },
    tools: {
      loan: { title: "贷款计算器", down: "首付", term: "贷款期限", rate: "年利率（%）", years: (n) => `${n}年`, loanAmount: "贷款金额", upfront: "需准备的现金",
        even: "等额本息（每月相同）", declining: "等额本金", perMonth: "/月", firstToLast: (a, b) => `首月 ${a}，末月 ${b}`, interest: (x) => `总利息 ${x}`,
        note: "按落地价估算。银行通常贷款车价的70–80%，实际利率以银行审批为准。" },
      compare: { add: "加入对比", remove: "移出对比", full: "最多可对比3辆车", bar: (n) => `正在对比${n}辆车`, open: "开始对比", clear: "清空", title: "车辆对比",
        lead: (p) => `落地价按${p}计算。`, empty: "还没有要对比的车。打开车辆页面并点击加入对比。", browse: "浏览在售车辆", more: "+ 添加车辆",
        rows: { rolling: (p) => `落地价（${p}）`, list: "标价", dealer: "经销商", model3d: "3D模型", yes: "有", no: "无", view: "查看车辆" } },
      dealers: { title: "经销商网络", lead: "按省市列出的 AutoVerse 经销商。可直接致电，或查看各经销商的在售车辆。", cars: (n) => `在售${n}辆`, viewCars: "查看该经销商的车", empty: "该经销商目前没有在售车辆。", shown: (n, total) => `显示最新的 ${n}/${total} 辆车。` }, similar: "相似车型",
    },
    acct: {
      title: "我的账户", profile: "个人资料", save: "保存", saved: "已保存", current: "当前密码", next: "新密码", noPassword: "您使用 Google 登录。设置密码后也可用邮箱登录。", change: "修改密码", setPw: "设置密码", changed: "密码已修改，其他设备已退出登录。", wrong: "当前密码不正确", favorites: "已收藏的车", noFavorites: "还没有收藏的车。点击车辆上的爱心即可收藏。", history: "已提交的请求", noHistory: "您在登录状态下还没有提交过试驾或咨询请求。", at: "预约时间", saveCar: "收藏", unsaveCar: "取消收藏",
      statuses: { NEW: "等待中", CONTACTED: "经销商已联系", CLOSED: "已完成" },
      googleNote: ["继续使用 Google 即表示您同意", "使用条款", "和", "隐私政策", "。"],
    },
    site: {
      privacy: "隐私政策", terms: "使用条款", updated: "更新于",
      consent: ["我同意", "使用条款", "和", "隐私政策", "。"],
      errorTitle: "页面加载失败", errorLead: "服务器可能繁忙或网络已断开，请几秒后重试。", retry: "重试",
    },
    errors: {
      generic: "发送失败，请重试", network: "连接中断，请重试",
      codes: {
        BAD_CREDENTIALS: "邮箱或密码错误", RATE_LIMITED: "尝试次数过多，请等待几分钟。",
        EMAIL_TAKEN: "该邮箱已注册，请登录", NOT_FOUND: "此车已不再接受咨询", FORBIDDEN: "无效请求",
      },
      fields: {
        consent: "请先同意条款",
        name: "请输入姓名", phone: "请输入越南电话号码（0… 或 +84…）", email: "邮箱无效", password: "密码至少 8 个字符",
        preferredAt: "请选择将来的试驾时间", message: "留言过长",
      },
    },
    brands: {
      heading: (b, c) => `来自 ${c} 个国家的 ${b} 个汽车品牌`, lead: (n) => `${n} 个品牌有在售车辆。其余品牌将在经销商上架后显示。`,
      search: (n) => `在 ${n} 个品牌中搜索…`, searchLabel: "搜索品牌", noMatch: (q) => `没有名为“${q}”的品牌。`,
      forSale: (n) => `${n} 辆在售`, soon: "即将上架", other: "其他",
    },
    hero: {
      intro: (n) => `${n} 介绍`, gate: "点击启动带引擎声的 AutoVerse 3D 展厅",
      canvas: (n) => `${n}，滚动时大灯逐渐熄灭`, paints: ["Arancio 橙", "Bianco 白", "Nero 黑", "Verde 绿"],
      specs: [["1,015 马力", "6.5L V12 + 3 台电机"], ["2.5 秒", "0–100 km/h"]],
    },
    chatUi: {
      view3d: (t) => `查看 ${t} 的 3D 模型`, close3d: "关闭 3D 窗口", collapse: "收起 AutoVerse 咨询", open: "打开 AutoVerse 展厅咨询",
      collapseTitle: "收起聊天", openTitle: "与 Minh Anh 聊天（或把车辆照片拖到这里）", agent: "AutoVerse AI 助手",
      closeChat: "关闭聊天", userImg: "您发送的车辆照片", pendingImg: "待发送的车辆照片", removeImg: "移除所选照片",
      sendImgTitle: "发送车辆照片让 AI 识别（或按 Ctrl+V 粘贴）", sendImg: "发送车辆照片", consult: (t) => `详细介绍一下 ${t}`,
      readErr: "无法读取图片文件。", notImage: "这不是有效的图片文件。", noCanvas: "您的浏览器不支持图片处理。",
      imgFallback: "无法读取这张图片，请换一张 JPG/PNG。", slow: "网络较慢，请再发一次。",
      connectFail: "无法连接 AI 顾问。",
    },
  },

  fr: {
    labels: {
      SEDAN: "Berline", SUV: "SUV", HATCHBACK: "Compacte", PICKUP: "Pick-up", COUPE: "Coupé", MPV: "Monospace",
      GASOLINE: "Essence", DIESEL: "Diesel", HYBRID: "Hybride", ELECTRIC: "Électrique", AUTOMATIC: "Automatique", MANUAL: "Manuelle",
      NEW: "Neuf", USED: "Occasion", SOLD: "Vendu",
    },
    segments: ["Grand public", "Premium", "Supercar"],
    meta: {
      title: "AutoVerse 3D — Achetez une voiture partout au Vietnam, voyez-la en 3D",
      description: "Voyez les voitures à 360°, changez la peinture, consultez le prix clé en main dans votre province et réservez un essai.",
      cars: "Voitures à vendre", brands: "Marques", brandsDesc: "Toutes les marques sur AutoVerse 3D, groupées par pays.",
      login: "Se connecter", register: "Créer un compte",
    },
    common: {
      back: "Retour", loading3d: "Chargement du modèle 3D…", choosePaint: "Choisir la peinture", paint: (c) => `Couleur ${c}`, specs: "Caractéristiques",
      prevCar: "Voiture précédente", nextCar: "Voiture suivante", collection3d: "Collection 3D", mainNav: "Principale", footerNav: "Pied de page", home: "AutoVerse — accueil",
      newShort: "Neuf", usedShort: "Occasion", colorsCount: (n) => `${n} couleurs`, rollingIn: (p) => `clé en main à ${p}`,
      carsCount: (n) => `${n} voitures`, notFound: "Page introuvable", backToList: "Retour à la liste",
      provinceAria: (p) => `Province d’immatriculation : ${p}. Cliquez pour changer`, provinceList: "34 provinces",
    },
    filters: {
      make: "Marque", allMakes: "Toutes les marques", body: "Carrosserie", allBodies: "Tous types", fuel: "Énergie", all: "Toutes",
      condition: "État", newAndUsed: "Neuf et occasion", price: "Prix catalogue", anyPrice: "Tous les prix",
      searchPlaceholder: "Rechercher un modèle, ex. Camry, CX-5, Santa Fe", searchLabel: "Rechercher", search: "Rechercher", toggle: "Filtres",
      sort: "Trier", sorts: { new: "Annonces récentes", price_asc: "Prix croissant", price_desc: "Prix décroissant", year_desc: "Année la plus récente", km_asc: "Kilométrage le plus bas" },
      matching: "correspondent", filtering: "filtrage…", active: "Filtres actifs", remove: (l) => `Retirer le filtre ${l}`, clearAll: "Tout effacer",
      from: (p) => `À partir de ${p}`, to: (p) => `Jusqu’à ${p}`, under: (p) => `Moins de ${p}`, range: (a, b) => `${a} – ${b}`, over: (p) => `Plus de ${p}`,
    },
    cars: {
      heading: "Voitures à vendre",
      lead: "Les voitures marquées 360° pivotent dans un vrai modèle 3D. Les filtres utilisent le prix catalogue ; les fiches affichent le prix clé en main dans votre province.",
      emptyTitle: "Aucune voiture ne correspond", emptyLead: "Élargissez la fourchette de prix ou retirez un filtre.",
      clear: "Effacer les filtres", pager: "Pagination", prev: "Page précédente", next: "Page suivante",
    },
    detail: {
      engine: "Moteur et conduite", transmission: "Boîte de vitesses", info: "Infos véhicule", year: "Année", mileage: "Kilométrage",
      taxTitle: "Taxes d’importation et prix showroom au Vietnam", msrp: "Prix catalogue de base", importTax: "Droits d’importation (inclus au Vietnam)",
      sctVat: "Taxe spéciale et TVA", regFees: (p) => `Taxes et frais d’immatriculation à ${p}`, rollingHcm: "Clé en main, Hô Chi Minh-Ville", rollingHanoi: "Clé en main, Hanoï",
      model3d: "Modèle 3D", about: "À propos de cette voiture", noDesc: "Le concessionnaire n’a pas encore ajouté de description.", makeYear: (m, y) => `${m}, ${y}`,
      priceNote: (p) => `Prix clé en main estimé à ${p}, droits d’importation, taxe spéciale, TVA, taxe d’immatriculation et plaques compris.`,
      priceNoteUsed: (p) => `Prix estimé à ${p} pour ce véhicule d’occasion, taxe de transfert d’immatriculation et frais d’enregistrement compris.`,
      call: (phone) => `Appeler ${phone}`, sold: "Cette voiture est vendue.", breadcrumb: "Fil d’Ariane",
      importKinds: { local: "Fabriqué au Vietnam", asean: "CKD / import ASEAN (ATIGA)", eu: "Import européen (EVFTA)", mfn: "Import complet (NPF)" },
      sctKinds: { ev: "100 % électrique", pickup: "Pick-up", hybrid: "Avantage hybride", large: "Grosse cylindrée" },
    },
    lead: {
      kind: "Type de demande", testDrive: "Réserver un essai", contact: "Contact", name: "Nom complet", phone: "Téléphone", emailOpt: "E-mail (facultatif)",
      when: "Date souhaitée", message: "Message", sending: "Envoi…", submit: "Envoyer la demande", sentTitle: "Envoyé !", sentLead: "Le concessionnaire vous contactera bientôt.",
    },
    auth: {
      name: "Nom complet", email: "E-mail", phone: "Téléphone", password: "Mot de passe", show: "Afficher le mot de passe", hide: "Masquer le mot de passe",
      minHint: "8 caractères minimum", create: "Créer un compte", login: "Se connecter", haveAccount: "Déjà un compte ?", noAccount: "Pas encore de compte ?",
      registerLead: "Enregistrez nom et téléphone une fois : vos prochains essais seront pré-remplis.",
      loginLead: "Bon retour. Votre nom et votre téléphone sont pré-remplis lors d’une réservation d’essai.",
      google: "Se connecter avec Google", orEmail: "ou par e-mail", backHome: "Retour à l’accueil",
      googleErrors: {
        google: "Connexion Google impossible, veuillez réessayer.", google_cancel: "Vous avez annulé la connexion Google.",
        google_config: "La connexion Google n’est pas activée sur ce serveur.", rate: "Trop de tentatives, patientez quelques minutes.",
      },
    },
    tools: {
      loan: { title: "Simulateur de crédit", down: "Apport", term: "Durée du prêt", rate: "Taux (%/an)", years: (n) => `${n} an${n > 1 ? "s" : ""}`, loanAmount: "Montant emprunté", upfront: "Apport nécessaire",
        even: "Mensualité constante", declining: "Capital constant", perMonth: "/mois", firstToLast: (a, b) => `1er mois ${a}, dernier mois ${b}`, interest: (x) => `Intérêts totaux ${x}`,
        note: "Estimation sur le prix clé en main. Les banques financent en général 70 à 80 % du prix ; le taux réel est fixé par la banque." },
      compare: { add: "Ajouter au comparateur", remove: "Retirer du comparateur", full: "3 voitures au maximum", bar: (n) => `${n} voiture${n > 1 ? "s" : ""} à comparer`, open: "Comparer", clear: "Vider", title: "Comparer des voitures",
        lead: (p) => `Prix clé en main pour ${p}.`, empty: "Rien à comparer pour l’instant. Ouvrez une voiture et choisissez Ajouter au comparateur.", browse: "Voir les voitures", more: "+ Ajouter une voiture",
        rows: { rolling: (p) => `Clé en main à ${p}`, list: "Prix affiché", dealer: "Concessionnaire", model3d: "Modèle 3D", yes: "Oui", no: "Non", view: "Voir la voiture" } },
      dealers: { title: "Concessionnaires", lead: "Les concessionnaires AutoVerse par province. Appelez-les ou consultez les voitures de chacun.", cars: (n) => `${n} voiture${n > 1 ? "s" : ""} en vente`, viewCars: "Voir ses voitures", empty: "Ce concessionnaire n’a aucune voiture en vente pour le moment.", shown: (n, total) => `Les ${n} dernières voitures sur ${total}.` }, similar: "Voitures similaires",
    },
    acct: {
      title: "Mon compte", profile: "Profil", save: "Enregistrer", saved: "Enregistré", current: "Mot de passe actuel", next: "Nouveau mot de passe", noPassword: "Vous vous connectez avec Google. Définissez un mot de passe pour vous connecter aussi par e-mail.", change: "Changer le mot de passe", setPw: "Définir un mot de passe", changed: "Mot de passe modifié. Vos autres appareils ont été déconnectés.", wrong: "Mot de passe actuel incorrect", favorites: "Voitures enregistrées", noFavorites: "Aucune voiture enregistrée. Touchez le cœur d’une voiture pour l’enregistrer.", history: "Vos demandes", noHistory: "Vous n’avez envoyé aucune demande d’essai ou de contact en étant connecté.", at: "Rendez-vous", saveCar: "Enregistrer la voiture", unsaveCar: "Retirer des favoris",
      statuses: { NEW: "En attente", CONTACTED: "Le concessionnaire vous a contacté", CLOSED: "Terminé" },
      googleNote: ["En continuant avec Google, vous acceptez les ", "Conditions", " et la ", "Politique de confidentialité", "."],
    },
    site: {
      privacy: "Politique de confidentialité", terms: "Conditions d’utilisation", updated: "Mis à jour le",
      consent: ["J’accepte les ", "Conditions", " et la ", "Politique de confidentialité", "."],
      errorTitle: "Cette page n’a pas pu se charger", errorLead: "Le serveur est peut-être occupé ou la connexion a été coupée. Réessayez dans quelques secondes.", retry: "Réessayer",
    },
    errors: {
      generic: "Envoi impossible, réessayez", network: "Connexion perdue, réessayez",
      codes: {
        BAD_CREDENTIALS: "E-mail ou mot de passe incorrect", RATE_LIMITED: "Trop de tentatives, patientez quelques minutes.",
        EMAIL_TAKEN: "Cet e-mail a déjà un compte, connectez-vous", NOT_FOUND: "Cette voiture n’accepte plus de demandes", FORBIDDEN: "Requête invalide",
      },
      fields: {
        consent: "Acceptez les conditions pour continuer",
        name: "Saisissez votre nom", phone: "Saisissez un numéro vietnamien (0… ou +84…)", email: "E-mail invalide", password: "8 caractères minimum",
        preferredAt: "Choisissez une date future", message: "Message trop long",
      },
    },
    brands: {
      heading: (b, c) => `${b} marques de ${c} pays`, lead: (n) => `${n} marques ont des voitures en vente. Les autres en auront dès qu’un concessionnaire en publiera.`,
      search: (n) => `Rechercher parmi ${n} marques…`, searchLabel: "Rechercher une marque", noMatch: (q) => `Aucune marque nommée « ${q} ».`,
      forSale: (n) => `${n} en vente`, soon: "Bientôt", other: "Autres",
    },
    hero: {
      intro: (n) => `Découvrez la ${n}`, gate: "Touchez pour démarrer le showroom AutoVerse 3D avec le son du moteur",
      canvas: (n) => `${n}, les phares s’éteignent au défilement`, paints: ["Orange Arancio", "Blanc Bianco", "Noir Nero", "Vert Verde"],
      specs: [["1 015 ch", "V12 6,5 L + 3 moteurs électriques"], ["2,5 s", "0–100 km/h"]],
    },
    chatUi: {
      view3d: (t) => `Voir le modèle 3D de ${t}`, close3d: "Fermer la vue 3D", collapse: "Réduire le chat AutoVerse", open: "Ouvrir le chat du showroom AutoVerse",
      collapseTitle: "Réduire le chat", openTitle: "Discuter avec Minh Anh (ou déposer une photo de voiture ici)", agent: "Assistante IA AutoVerse",
      closeChat: "Fermer le chat", userImg: "Photo de voiture envoyée", pendingImg: "Photo prête à l’envoi", removeImg: "Retirer la photo",
      sendImgTitle: "Envoyer une photo pour que l’IA reconnaisse la voiture (ou coller avec Ctrl+V)", sendImg: "Envoyer une photo", consult: (t) => `Parlez-moi en détail de la ${t}`,
      readErr: "Impossible de lire l’image.", notImage: "Ce fichier n’est pas une image valide.", noCanvas: "Votre navigateur ne peut pas traiter les images.",
      imgFallback: "Je n’arrive pas à lire cette image, choisissez un autre JPG/PNG.", slow: "Le réseau est lent, renvoyez votre message.",
      connectFail: "Impossible de joindre le conseiller IA.",
    },
  },

  de: {
    labels: {
      SEDAN: "Limousine", SUV: "SUV", HATCHBACK: "Schrägheck", PICKUP: "Pick-up", COUPE: "Coupé", MPV: "Van",
      GASOLINE: "Benzin", DIESEL: "Diesel", HYBRID: "Hybrid", ELECTRIC: "Elektro", AUTOMATIC: "Automatik", MANUAL: "Schaltgetriebe",
      NEW: "Neu", USED: "Gebraucht", SOLD: "Verkauft",
    },
    segments: ["Volumen", "Premium", "Supersportwagen"],
    meta: {
      title: "AutoVerse 3D — Autos in ganz Vietnam kaufen, in 3D ansehen",
      description: "Autos in 360° ansehen, Lackfarbe wechseln, den Preis inkl. Zulassung in Ihrer Provinz sehen und eine Probefahrt buchen.",
      cars: "Autos zum Verkauf", brands: "Automarken", brandsDesc: "Alle Marken auf AutoVerse 3D, nach Land gruppiert.",
      login: "Anmelden", register: "Konto erstellen",
    },
    common: {
      back: "Zurück", loading3d: "3D-Modell wird geladen…", choosePaint: "Lackfarbe wählen", paint: (c) => `Farbe ${c}`, specs: "Daten",
      prevCar: "Vorheriges Auto", nextCar: "Nächstes Auto", collection3d: "3D-Kollektion", mainNav: "Hauptmenü", footerNav: "Fußzeile", home: "AutoVerse — Startseite",
      newShort: "Neu", usedShort: "Gebraucht", colorsCount: (n) => `${n} Lackfarben`, rollingIn: (p) => `inkl. Zulassung in ${p}`,
      carsCount: (n) => `${n} Autos`, notFound: "Seite nicht gefunden", backToList: "Zur Autoliste",
      provinceAria: (p) => `Zulassungsprovinz: ${p}. Klicken zum Ändern`, provinceList: "34 Provinzen",
    },
    filters: {
      make: "Marke", allMakes: "Alle Marken", body: "Karosserie", allBodies: "Alle Typen", fuel: "Kraftstoff", all: "Alle",
      condition: "Zustand", newAndUsed: "Neu und gebraucht", price: "Listenpreis", anyPrice: "Jeder Preis",
      searchPlaceholder: "Nach Modell suchen, z. B. Camry, CX-5, Santa Fe", searchLabel: "Autos suchen", search: "Suchen", toggle: "Filter",
      sort: "Sortieren", sorts: { new: "Neueste Angebote", price_asc: "Preis aufsteigend", price_desc: "Preis absteigend", year_desc: "Neuestes Baujahr", km_asc: "Wenigste Kilometer" },
      matching: "passend", filtering: "filtert…", active: "Aktive Filter", remove: (l) => `Filter ${l} entfernen`, clearAll: "Alle löschen",
      from: (p) => `Ab ${p}`, to: (p) => `Bis ${p}`, under: (p) => `Unter ${p}`, range: (a, b) => `${a} – ${b}`, over: (p) => `Über ${p}`,
    },
    cars: {
      heading: "Autos zum Verkauf",
      lead: "Autos mit 360°-Zeichen lassen sich als echtes 3D-Modell drehen. Gefiltert wird nach Listenpreis, die Karten zeigen den Preis inkl. Zulassung in Ihrer Provinz.",
      emptyTitle: "Keine Autos passen zu diesen Filtern", emptyLead: "Erweitern Sie die Preisspanne oder entfernen Sie einen Filter.",
      clear: "Filter löschen", pager: "Seitennavigation", prev: "Vorherige Seite", next: "Nächste Seite",
    },
    detail: {
      engine: "Motor & Antrieb", transmission: "Getriebe", info: "Fahrzeugdaten", year: "Baujahr", mileage: "Kilometerstand",
      taxTitle: "Einfuhrsteuer & Showroom-Preis in Vietnam", msrp: "Basis-Listenpreis", importTax: "Einfuhrzoll (im VN-Preis enthalten)",
      sctVat: "Sonderverbrauchsteuer & MwSt.", regFees: (p) => `Zulassungssteuern und -gebühren in ${p}`, rollingHcm: "Inkl. Zulassung, Ho-Chi-Minh-Stadt", rollingHanoi: "Inkl. Zulassung, Hanoi",
      model3d: "3D-Modell", about: "Über dieses Auto", noDesc: "Der Händler hat noch keine Beschreibung hinzugefügt.", makeYear: (m, y) => `${m}, Baujahr ${y}`,
      priceNote: (p) => `Geschätzter Preis inkl. Zulassung in ${p}, mit Einfuhrzoll, Sonderverbrauchsteuer, MwSt., Zulassungssteuer und Kennzeichen.`,
      priceNoteUsed: (p) => `Geschätzter Gebrauchtwagenpreis in ${p}, inkl. Fahrzeugpreis, Umschreibungssteuer und Zulassungsgebühren.`,
      call: (phone) => `Anrufen ${phone}`, sold: "Dieses Auto ist verkauft.", breadcrumb: "Brotkrumen",
      importKinds: { local: "In Vietnam gebaut", asean: "CKD / ASEAN-Import (ATIGA)", eu: "EU-Import (EVFTA)", mfn: "Komplettimport (MFN)" },
      sctKinds: { ev: "Reines E-Auto", pickup: "Pick-up", hybrid: "Hybrid-Vorteil", large: "Großer Hubraum" },
    },
    lead: {
      kind: "Art der Anfrage", testDrive: "Probefahrt buchen", contact: "Kontakt", name: "Vollständiger Name", phone: "Telefonnummer", emailOpt: "E-Mail (optional)",
      when: "Wunschtermin", message: "Nachricht", sending: "Wird gesendet…", submit: "Anfrage senden", sentTitle: "Gesendet!", sentLead: "Der Händler meldet sich bald bei Ihnen.",
    },
    auth: {
      name: "Vollständiger Name", email: "E-Mail", phone: "Telefonnummer", password: "Passwort", show: "Passwort anzeigen", hide: "Passwort verbergen",
      minHint: "Mindestens 8 Zeichen", create: "Konto erstellen", login: "Anmelden", haveAccount: "Schon ein Konto?", noAccount: "Noch kein Konto?",
      registerLead: "Name und Telefon einmal speichern, künftige Probefahrten werden vorausgefüllt.",
      loginLead: "Willkommen zurück. Name und Telefon werden bei der Probefahrt-Buchung vorausgefüllt.",
      google: "Mit Google anmelden", orEmail: "oder mit E-Mail", backHome: "Zurück zur Startseite",
      googleErrors: {
        google: "Anmeldung mit Google fehlgeschlagen, bitte erneut versuchen.", google_cancel: "Sie haben die Google-Anmeldung abgebrochen.",
        google_config: "Die Google-Anmeldung ist auf diesem Server nicht aktiviert.", rate: "Zu viele Versuche, bitte einige Minuten warten.",
      },
    },
    tools: {
      loan: { title: "Finanzierungsrechner", down: "Anzahlung", term: "Laufzeit", rate: "Zins (% p. a.)", years: (n) => `${n} Jahr${n > 1 ? "e" : ""}`, loanAmount: "Kreditbetrag", upfront: "Eigenkapital",
        even: "Gleiche Monatsrate", declining: "Fallende Rate", perMonth: "/Monat", firstToLast: (a, b) => `Erster Monat ${a}, letzter Monat ${b}`, interest: (x) => `Zinsen gesamt ${x}`,
        note: "Schätzung auf Basis des Gesamtpreises. Banken finanzieren meist 70–80 % des Fahrzeugpreises; den Zins legt die Bank fest." },
      compare: { add: "Zum Vergleich", remove: "Aus dem Vergleich", full: "Höchstens 3 Autos vergleichen", bar: (n) => `${n} Auto${n > 1 ? "s" : ""} im Vergleich`, open: "Vergleichen", clear: "Leeren", title: "Autos vergleichen",
        lead: (p) => `Gesamtpreise für ${p}.`, empty: "Noch nichts zu vergleichen. Öffne ein Auto und wähle Zum Vergleich.", browse: "Autos ansehen", more: "+ Auto hinzufügen",
        rows: { rolling: (p) => `Gesamtpreis in ${p}`, list: "Listenpreis", dealer: "Händler", model3d: "3D-Modell", yes: "Ja", no: "Nein", view: "Auto ansehen" } },
      dealers: { title: "Händler", lead: "AutoVerse-Händler nach Provinz. Ruf direkt an oder sieh dir die Autos jedes Händlers an.", cars: (n) => `${n} Auto${n === 1 ? "" : "s"} im Angebot`, viewCars: "Autos des Händlers", empty: "Dieser Händler hat gerade keine Autos im Angebot.", shown: (n, total) => `Die neuesten ${n} von ${total} Autos.` }, similar: "Ähnliche Autos",
    },
    acct: {
      title: "Mein Konto", profile: "Profil", save: "Speichern", saved: "Gespeichert", current: "Aktuelles Passwort", next: "Neues Passwort", noPassword: "Du meldest dich mit Google an. Lege ein Passwort fest, um dich auch per E-Mail anzumelden.", change: "Passwort ändern", setPw: "Passwort festlegen", changed: "Passwort geändert. Deine anderen Geräte wurden abgemeldet.", wrong: "Aktuelles Passwort ist falsch", favorites: "Gemerkte Autos", noFavorites: "Noch keine gemerkten Autos. Tippe auf das Herz eines Autos, um es zu merken.", history: "Deine Anfragen", noHistory: "Du hast angemeldet noch keine Probefahrt- oder Kontaktanfrage gesendet.", at: "Termin", saveCar: "Auto merken", unsaveCar: "Nicht mehr merken",
      statuses: { NEW: "Wartet", CONTACTED: "Händler hat sich gemeldet", CLOSED: "Abgeschlossen" },
      googleNote: ["Wenn du mit Google fortfährst, akzeptierst du die ", "Nutzungsbedingungen", " und die ", "Datenschutzerklärung", "."],
    },
    site: {
      privacy: "Datenschutzerklärung", terms: "Nutzungsbedingungen", updated: "Aktualisiert am",
      consent: ["Ich akzeptiere die ", "Nutzungsbedingungen", " und die ", "Datenschutzerklärung", "."],
      errorTitle: "Diese Seite konnte nicht geladen werden", errorLead: "Der Server ist vielleicht ausgelastet oder die Verbindung wurde unterbrochen. Versuche es in ein paar Sekunden erneut.", retry: "Erneut versuchen",
    },
    errors: {
      generic: "Senden fehlgeschlagen, bitte erneut versuchen", network: "Verbindung verloren, bitte erneut versuchen",
      codes: {
        BAD_CREDENTIALS: "E-Mail oder Passwort falsch", RATE_LIMITED: "Zu viele Versuche, bitte einige Minuten warten.",
        EMAIL_TAKEN: "Für diese E-Mail gibt es schon ein Konto, bitte anmelden", NOT_FOUND: "Dieses Auto nimmt keine Anfragen mehr an", FORBIDDEN: "Ungültige Anfrage",
      },
      fields: {
        consent: "Bitte akzeptiere die Bedingungen",
        name: "Bitte Namen eingeben", phone: "Bitte vietnamesische Nummer eingeben (0… oder +84…)", email: "Ungültige E-Mail", password: "Mindestens 8 Zeichen",
        preferredAt: "Bitte einen Termin in der Zukunft wählen", message: "Nachricht ist zu lang",
      },
    },
    brands: {
      heading: (b, c) => `${b} Automarken aus ${c} Ländern`, lead: (n) => `${n} Marken haben Autos im Angebot. Die übrigen folgen, sobald ein Händler eines einstellt.`,
      search: (n) => `In ${n} Marken suchen…`, searchLabel: "Marke suchen", noMatch: (q) => `Keine Marke namens „${q}“.`,
      forSale: (n) => `${n} im Angebot`, soon: "Demnächst", other: "Andere",
    },
    hero: {
      intro: (n) => `Der ${n}`, gate: "Tippen, um den AutoVerse-3D-Showroom mit Motorsound zu starten",
      canvas: (n) => `${n}, Scheinwerfer verlöschen beim Scrollen`, paints: ["Arancio Orange", "Bianco Weiß", "Nero Schwarz", "Verde Grün"],
      specs: [["1.015 PS", "6,5-l-V12 + 3 E-Motoren"], ["2,5 s", "0–100 km/h"]],
    },
    chatUi: {
      view3d: (t) => `3D-Modell von ${t} ansehen`, close3d: "3D-Ansicht schließen", collapse: "AutoVerse-Chat einklappen", open: "AutoVerse-Showroom-Chat öffnen",
      collapseTitle: "Chat einklappen", openTitle: "Mit Minh Anh chatten (oder ein Autofoto hier ablegen)", agent: "AutoVerse KI-Assistentin",
      closeChat: "Chat schließen", userImg: "Gesendetes Autofoto", pendingImg: "Autofoto bereit zum Senden", removeImg: "Ausgewähltes Foto entfernen",
      sendImgTitle: "Autofoto senden, damit die KI es erkennt (oder mit Strg+V einfügen)", sendImg: "Autofoto senden", consult: (t) => `Erzähl mir mehr über den ${t}`,
      readErr: "Bilddatei kann nicht gelesen werden.", notImage: "Diese Datei ist kein gültiges Bild.", noCanvas: "Ihr Browser kann keine Bilder verarbeiten.",
      imgFallback: "Ich kann dieses Bild nicht lesen, bitte ein anderes JPG/PNG wählen.", slow: "Das Netz ist langsam, bitte erneut senden.",
      connectFail: "KI-Berater nicht erreichbar.",
    },
  },

  th: {
    labels: {
      SEDAN: "ซีดาน", SUV: "SUV", HATCHBACK: "แฮทช์แบ็ก", PICKUP: "กระบะ", COUPE: "คูเป้", MPV: "MPV",
      GASOLINE: "เบนซิน", DIESEL: "ดีเซล", HYBRID: "ไฮบริด", ELECTRIC: "ไฟฟ้า", AUTOMATIC: "อัตโนมัติ", MANUAL: "เกียร์ธรรมดา",
      NEW: "ใหม่", USED: "มือสอง", SOLD: "ขายแล้ว",
    },
    segments: ["ทั่วไป", "พรีเมียม", "ซูเปอร์คาร์"],
    meta: {
      title: "AutoVerse 3D — ซื้อรถทั่วเวียดนาม ดูแบบ 3D",
      description: "ดูรถ 360° เปลี่ยนสีรถ ดูราคาออกรถในจังหวัดของคุณ และจองทดลองขับ",
      cars: "รถที่ขายอยู่", brands: "แบรนด์รถยนต์", brandsDesc: "แบรนด์รถทั้งหมดบน AutoVerse 3D จัดกลุ่มตามประเทศ",
      login: "เข้าสู่ระบบ", register: "สร้างบัญชี",
    },
    common: {
      back: "ย้อนกลับ", loading3d: "กำลังโหลดโมเดล 3D…", choosePaint: "เลือกสีรถ", paint: (c) => `สี ${c}`, specs: "สเปก",
      prevCar: "คันก่อนหน้า", nextCar: "คันถัดไป", collection3d: "คอลเลกชัน 3D", mainNav: "เมนูหลัก", footerNav: "ส่วนท้าย", home: "AutoVerse — หน้าแรก",
      newShort: "ใหม่", usedShort: "มือสอง", colorsCount: (n) => `${n} สี`, rollingIn: (p) => `ราคาออกรถที่ ${p}`,
      carsCount: (n) => `${n} คัน`, notFound: "ไม่พบหน้านี้", backToList: "กลับไปที่รายการรถ",
      provinceAria: (p) => `จังหวัดที่จดทะเบียน: ${p} คลิกเพื่อเปลี่ยน`, provinceList: "34 จังหวัด",
    },
    filters: {
      make: "แบรนด์", allMakes: "ทุกแบรนด์", body: "ประเภทตัวถัง", allBodies: "ทุกประเภท", fuel: "เชื้อเพลิง", all: "ทั้งหมด",
      condition: "สภาพ", newAndUsed: "ใหม่และมือสอง", price: "ราคาตั้ง", anyPrice: "ทุกราคา",
      searchPlaceholder: "ค้นหาชื่อรถ เช่น Camry, CX-5, Santa Fe", searchLabel: "ค้นหารถ", search: "ค้นหา", toggle: "ตัวกรอง",
      sort: "เรียงตาม", sorts: { new: "ประกาศล่าสุด", price_asc: "ราคาต่ำไปสูง", price_desc: "ราคาสูงไปต่ำ", year_desc: "ปีรถใหม่สุด", km_asc: "ไมล์น้อยสุด" },
      matching: "ตรงเงื่อนไข", filtering: "กำลังกรอง…", active: "ตัวกรองที่ใช้อยู่", remove: (l) => `ลบตัวกรอง ${l}`, clearAll: "ล้างทั้งหมด",
      from: (p) => `ตั้งแต่ ${p}`, to: (p) => `ไม่เกิน ${p}`, under: (p) => `ต่ำกว่า ${p}`, range: (a, b) => `${a} – ${b}`, over: (p) => `มากกว่า ${p}`,
    },
    cars: {
      heading: "รถที่ขายอยู่",
      lead: "รถที่มีเครื่องหมาย 360° หมุนดูได้ด้วยโมเดล 3D จริง ตัวกรองใช้ราคาตั้ง การ์ดแสดงราคาออกรถในจังหวัดของคุณ",
      emptyTitle: "ไม่มีรถที่ตรงกับตัวกรอง", emptyLead: "ขยายช่วงราคาหรือลดตัวกรองเพื่อดูรถเพิ่ม",
      clear: "ล้างตัวกรอง", pager: "การแบ่งหน้า", prev: "หน้าก่อน", next: "หน้าถัดไป",
    },
    detail: {
      engine: "เครื่องยนต์และการขับขี่", transmission: "ระบบเกียร์", info: "ข้อมูลรถ", year: "ปี", mileage: "เลขไมล์",
      taxTitle: "ภาษีนำเข้าและราคาโชว์รูมในเวียดนาม", msrp: "ราคาตั้งพื้นฐาน", importTax: "ภาษีนำเข้า (รวมในราคาเวียดนาม)",
      sctVat: "ภาษีสรรพสามิตและ VAT", regFees: (p) => `ภาษีและค่าจดทะเบียนที่ ${p}`, rollingHcm: "ราคาออกรถ นครโฮจิมินห์", rollingHanoi: "ราคาออกรถ ฮานอย",
      model3d: "โมเดล 3D", about: "เกี่ยวกับรถคันนี้", noDesc: "ผู้แทนจำหน่ายยังไม่ได้เพิ่มคำอธิบาย", makeYear: (m, y) => `${m} ปี ${y}`,
      priceNote: (p) => `ราคาออกรถโดยประมาณที่ ${p} รวมภาษีนำเข้า ภาษีสรรพสามิต VAT ภาษีจดทะเบียน และป้ายทะเบียน`,
      priceNoteUsed: (p) => `ราคารถมือสองโดยประมาณที่ ${p} รวมราคารถ ภาษีโอนทะเบียน และค่าจดทะเบียน`,
      call: (phone) => `โทร ${phone}`, sold: "รถคันนี้ขายแล้ว", breadcrumb: "เส้นทางนำทาง",
      importKinds: { local: "ผลิตในเวียดนาม", asean: "CKD / นำเข้าอาเซียน (ATIGA)", eu: "นำเข้ายุโรป (EVFTA)", mfn: "นำเข้าทั้งคัน (MFN)" },
      sctKinds: { ev: "รถไฟฟ้าล้วน", pickup: "กระบะ", hybrid: "สิทธิพิเศษไฮบริด", large: "เครื่องยนต์ขนาดใหญ่" },
    },
    lead: {
      kind: "ประเภทคำขอ", testDrive: "จองทดลองขับ", contact: "ติดต่อ", name: "ชื่อ-นามสกุล", phone: "เบอร์โทรศัพท์", emailOpt: "อีเมล (ไม่บังคับ)",
      when: "เวลาที่ต้องการ", message: "ข้อความ", sending: "กำลังส่ง…", submit: "ส่งคำขอ", sentTitle: "ส่งแล้ว!", sentLead: "ผู้แทนจำหน่ายจะติดต่อคุณเร็ว ๆ นี้",
    },
    auth: {
      name: "ชื่อ-นามสกุล", email: "อีเมล", phone: "เบอร์โทรศัพท์", password: "รหัสผ่าน", show: "แสดงรหัสผ่าน", hide: "ซ่อนรหัสผ่าน",
      minHint: "อย่างน้อย 8 ตัวอักษร", create: "สร้างบัญชี", login: "เข้าสู่ระบบ", haveAccount: "มีบัญชีอยู่แล้ว?", noAccount: "ยังไม่มีบัญชี?",
      registerLead: "บันทึกชื่อและเบอร์โทรครั้งเดียว การจองทดลองขับครั้งต่อไปจะกรอกให้อัตโนมัติ",
      loginLead: "ยินดีต้อนรับกลับ ชื่อและเบอร์โทรของคุณจะถูกกรอกให้เมื่อจองทดลองขับ",
      google: "เข้าสู่ระบบด้วย Google", orEmail: "หรือใช้อีเมล", backHome: "กลับหน้าแรก",
      googleErrors: {
        google: "เข้าสู่ระบบด้วย Google ไม่สำเร็จ โปรดลองอีกครั้ง", google_cancel: "คุณยกเลิกการเข้าสู่ระบบด้วย Google",
        google_config: "เซิร์ฟเวอร์นี้ยังไม่เปิดใช้การเข้าสู่ระบบด้วย Google", rate: "ลองหลายครั้งเกินไป โปรดรอสักครู่",
      },
    },
    tools: {
      loan: { title: "คำนวณผ่อนรถ", down: "เงินดาวน์", term: "ระยะเวลาผ่อน", rate: "ดอกเบี้ย (% ต่อปี)", years: (n) => `${n} ปี`, loanAmount: "ยอดกู้", upfront: "เงินที่ต้องเตรียม",
        even: "ผ่อนเท่ากันทุกเดือน", declining: "ลดต้นลดดอก", perMonth: "/เดือน", firstToLast: (a, b) => `เดือนแรก ${a} เดือนสุดท้าย ${b}`, interest: (x) => `ดอกเบี้ยรวม ${x}`,
        note: "ประมาณจากราคาพร้อมจดทะเบียน ธนาคารมักให้กู้ 70–80% ของราคารถ อัตราดอกเบี้ยจริงขึ้นกับธนาคาร" },
      compare: { add: "เพิ่มเพื่อเปรียบเทียบ", remove: "นำออกจากการเปรียบเทียบ", full: "เปรียบเทียบได้สูงสุด 3 คัน", bar: (n) => `กำลังเปรียบเทียบ ${n} คัน`, open: "เปรียบเทียบ", clear: "ล้าง", title: "เปรียบเทียบรถ",
        lead: (p) => `ราคาพร้อมจดทะเบียนที่ ${p}`, empty: "ยังไม่มีรถให้เปรียบเทียบ เปิดหน้ารถแล้วกดเพิ่มเพื่อเปรียบเทียบ", browse: "ดูรถที่ขาย", more: "+ เพิ่มรถ",
        rows: { rolling: (p) => `ราคาพร้อมจด (${p})`, list: "ราคาตั้ง", dealer: "ตัวแทนจำหน่าย", model3d: "โมเดล 3D", yes: "มี", no: "ไม่มี", view: "ดูรถ" } },
      dealers: { title: "ตัวแทนจำหน่าย", lead: "ตัวแทนจำหน่าย AutoVerse ตามจังหวัด โทรหาโดยตรงหรือดูรถที่แต่ละแห่งขายอยู่", cars: (n) => `ขายอยู่ ${n} คัน`, viewCars: "ดูรถของตัวแทนนี้", empty: "ตัวแทนนี้ยังไม่มีรถที่ขายอยู่", shown: (n, total) => `แสดงรถล่าสุด ${n} จาก ${total} คัน` }, similar: "รถที่คล้ายกัน",
    },
    acct: {
      title: "บัญชีของฉัน", profile: "โปรไฟล์", save: "บันทึก", saved: "บันทึกแล้ว", current: "รหัสผ่านปัจจุบัน", next: "รหัสผ่านใหม่", noPassword: "คุณเข้าสู่ระบบด้วย Google ตั้งรหัสผ่านเพื่อเข้าสู่ระบบด้วยอีเมลได้ด้วย", change: "เปลี่ยนรหัสผ่าน", setPw: "ตั้งรหัสผ่าน", changed: "เปลี่ยนรหัสผ่านแล้ว อุปกรณ์อื่นถูกออกจากระบบแล้ว", wrong: "รหัสผ่านปัจจุบันไม่ถูกต้อง", favorites: "รถที่บันทึกไว้", noFavorites: "ยังไม่มีรถที่บันทึกไว้ แตะหัวใจบนรถเพื่อบันทึก", history: "คำขอที่ส่งแล้ว", noHistory: "คุณยังไม่ได้ส่งคำขอทดลองขับหรือติดต่อขณะเข้าสู่ระบบ", at: "เวลานัด", saveCar: "บันทึกรถ", unsaveCar: "เลิกบันทึก",
      statuses: { NEW: "รอดำเนินการ", CONTACTED: "ตัวแทนติดต่อแล้ว", CLOSED: "เสร็จสิ้น" },
      googleNote: ["เมื่อดำเนินการต่อด้วย Google แสดงว่าคุณยอมรับ", "ข้อกำหนด", "และ", "นโยบายความเป็นส่วนตัว", ""],
    },
    site: {
      privacy: "นโยบายความเป็นส่วนตัว", terms: "ข้อกำหนดการใช้งาน", updated: "อัปเดต",
      consent: ["ฉันยอมรับ", "ข้อกำหนด", "และ", "นโยบายความเป็นส่วนตัว", ""],
      errorTitle: "โหลดหน้านี้ไม่สำเร็จ", errorLead: "เซิร์ฟเวอร์อาจไม่ว่างหรือการเชื่อมต่อขาดหาย ลองอีกครั้งในไม่กี่วินาที", retry: "ลองอีกครั้ง",
    },
    errors: {
      generic: "ส่งไม่สำเร็จ โปรดลองอีกครั้ง", network: "การเชื่อมต่อขาดหาย โปรดลองอีกครั้ง",
      codes: {
        BAD_CREDENTIALS: "อีเมลหรือรหัสผ่านไม่ถูกต้อง", RATE_LIMITED: "ลองหลายครั้งเกินไป โปรดรอสักครู่",
        EMAIL_TAKEN: "อีเมลนี้มีบัญชีแล้ว โปรดเข้าสู่ระบบ", NOT_FOUND: "รถคันนี้ไม่รับคำขอแล้ว", FORBIDDEN: "คำขอไม่ถูกต้อง",
      },
      fields: {
        consent: "กรุณายอมรับข้อกำหนดเพื่อดำเนินการต่อ",
        name: "กรอกชื่อของคุณ", phone: "กรอกเบอร์โทรเวียดนาม (0… หรือ +84…)", email: "อีเมลไม่ถูกต้อง", password: "รหัสผ่านอย่างน้อย 8 ตัวอักษร",
        preferredAt: "เลือกเวลาทดลองขับในอนาคต", message: "ข้อความยาวเกินไป",
      },
    },
    brands: {
      heading: (b, c) => `${b} แบรนด์รถจาก ${c} ประเทศ`, lead: (n) => `${n} แบรนด์มีรถขายอยู่ แบรนด์อื่นจะมีเมื่อผู้แทนจำหน่ายลงขาย`,
      search: (n) => `ค้นหาใน ${n} แบรนด์…`, searchLabel: "ค้นหาแบรนด์", noMatch: (q) => `ไม่มีแบรนด์ชื่อ “${q}”`,
      forSale: (n) => `ขายอยู่ ${n} คัน`, soon: "เร็ว ๆ นี้", other: "อื่น ๆ",
    },
    hero: {
      intro: (n) => `แนะนำ ${n}`, gate: "แตะเพื่อเริ่มโชว์รูม AutoVerse 3D พร้อมเสียงเครื่องยนต์",
      canvas: (n) => `${n} ไฟหน้าค่อย ๆ ดับเมื่อเลื่อน`, paints: ["ส้ม Arancio", "ขาว Bianco", "ดำ Nero", "เขียว Verde"],
      specs: [["1,015 แรงม้า", "V12 6.5 ลิตร + มอเตอร์ไฟฟ้า 3 ตัว"], ["2.5 วินาที", "0–100 กม./ชม."]],
    },
    chatUi: {
      view3d: (t) => `ดูโมเดล 3D ของ ${t}`, close3d: "ปิดหน้าต่าง 3D", collapse: "ย่อแชต AutoVerse", open: "เปิดแชตโชว์รูม AutoVerse",
      collapseTitle: "ย่อแชต", openTitle: "แชตกับ Minh Anh (หรือลากรูปรถมาวางที่นี่)", agent: "ที่ปรึกษา AutoVerse",
      closeChat: "ปิดแชต", userImg: "รูปรถที่คุณส่ง", pendingImg: "รูปรถที่พร้อมส่ง", removeImg: "ลบรูปที่เลือก",
      sendImgTitle: "ส่งรูปรถให้ AI ระบุรุ่น (หรือกด Ctrl+V เพื่อวาง)", sendImg: "ส่งรูปรถ", consult: (t) => `ขอรายละเอียดเพิ่มเติมของ ${t}`,
      readErr: "อ่านไฟล์รูปไม่ได้", notImage: "ไฟล์นี้ไม่ใช่รูปภาพที่ถูกต้อง", noCanvas: "เบราว์เซอร์ของคุณประมวลผลรูปภาพไม่ได้",
      imgFallback: "อ่านรูปนี้ไม่ได้ โปรดเลือก JPG/PNG อื่น", slow: "เครือข่ายช้า โปรดส่งอีกครั้ง",
      connectFail: "เชื่อมต่อที่ปรึกษา AI ไม่ได้",
    },
  },
};

// API errors arrive with a code and per-field details; show them in the visitor's language, not the server's Vietnamese.
export type ApiError = { code?: string; fields: string[] } | null;
export const readApiError = (body: unknown): ApiError => {
  const e = (body as { error?: { code?: string; details?: Record<string, unknown> } } | null)?.error;
  return { code: e?.code, fields: Object.keys(e?.details ?? {}) };
};
export const fieldErrorText = (t: UiDict, err: ApiError, field: string) =>
  err?.fields.includes(field)
    ? (err.code === "EMAIL_TAKEN" ? t.errors.codes.EMAIL_TAKEN : t.errors.fields[field] ?? t.errors.generic)
    : undefined;
export const formErrorText = (t: UiDict, err: ApiError) =>
  !err || err.fields.length ? "" : (err.code && t.errors.codes[err.code]) || t.errors.generic;
