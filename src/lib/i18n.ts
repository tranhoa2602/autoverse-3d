import { UI, type UiDict } from "./i18n-ui.ts";

export type Locale = "vi" | "en" | "ja" | "ko" | "zh" | "fr" | "de" | "th";

export type LocaleOption = {
  code: Locale;
  countryCode: string;
  country: string;
  nativeName: string;
  aiLanguageName: string;
};

export const LOCALES: LocaleOption[] = [
  { code: "vi", countryCode: "VN", country: "Việt Nam", nativeName: "Tiếng Việt", aiLanguageName: "Vietnamese (Tiếng Việt)" },
  { code: "en", countryCode: "US", country: "United States", nativeName: "English", aiLanguageName: "English" },
  { code: "ja", countryCode: "JP", country: "Japan", nativeName: "日本語", aiLanguageName: "Japanese (日本語)" },
  { code: "ko", countryCode: "KR", country: "South Korea", nativeName: "한국어", aiLanguageName: "Korean (한국어)" },
  { code: "zh", countryCode: "CN", country: "China", nativeName: "中文", aiLanguageName: "Chinese (Simplified 中文)" },
  { code: "fr", countryCode: "FR", country: "France", nativeName: "Français", aiLanguageName: "French (Français)" },
  { code: "de", countryCode: "DE", country: "Germany", nativeName: "Deutsch", aiLanguageName: "German (Deutsch)" },
  { code: "th", countryCode: "TH", country: "Thailand", nativeName: "ภาษาไทย", aiLanguageName: "Thai (ภาษาไทย)" },
];

export const DEFAULT_LOCALE: Locale = "vi";
export const LOCALE_COOKIE = "locale";

export function normalizeLocale(raw: string | undefined): Locale {
  if (!raw) return DEFAULT_LOCALE;
  const hit = LOCALES.find((l) => l.code === raw);
  return hit ? hit.code : DEFAULT_LOCALE;
}

export function getLocaleOption(code: Locale): LocaleOption {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

export type Dict = {
  nav: { cars: string; newCars: string; brands: string; dealers: string; selectCountry: string; countryMenuTitle: string; login: string; register: string; logout: string; account: string };
  footer: { tagline: string; disclaimer: string };
  home: {
    heroTitle: string;
    heroLead: (total: number) => string;
    heroCta: (total: number) => string;
    gateHint: string;
    scrollDown: string;
    toolsHint: string;
    dealHead: (count: number) => string;
    rollingIn: (province: string) => string;
    dealRange: (minName: string, minPrice: string, maxName: string, maxPrice: string) => string;
    bookTestDrive: (name: string) => string;
    yourProvince: string;
    newListings: string;
    viewAll: string;
    emptyListings: string;
    showroom3d: string;
    all3dCars: string;
    brandsHeading: (count: number) => string;
    allBrands: string;
    byBodyType: string;
    howItWorks: string;
    steps: [string, string][];
    viewDetails: string;
    view360: string;
    viewerHint: string;
  };
  province: {
    chooseTitle: string;
    searchPlaceholder: string;
    empty: string;
    rollingCaption: string;
  };
  chat: {
    agentTitle: string;
    thinking: string;
    onlineGemini: string;
    onlineOpenrag: string;
    onlineDefault: string;
    welcome: string;
    quickHome: string[];
    quickCar: string[];
    placeholder: string;
    placeholderImg: string;
    send: string;
    composing: string;
    previewEyebrow: string;
    consultThisCar: string;
    openCarPage: string;
    viewCarInline: string;
    dropTitle: string;
    dropSub: string;
    imgReady: string;
    imgDefaultPrompt: string;
    resetTitle: string;
  };
};

const DICT: Record<Locale, Dict> = {
  vi: {
    nav: { cars: "Xe đang bán", newCars: "Xe mới", brands: "Hãng xe", dealers: "Đại lý", selectCountry: "Chọn quốc gia & ngôn ngữ", countryMenuTitle: "Quốc gia · Ngôn ngữ", login: "Đăng nhập", register: "Đăng ký", logout: "Đăng xuất", account: "Tài khoản" },
    footer: {
      tagline: "Showroom xe trực tuyến cho cả 34 tỉnh, thành. Xem xe 360°, biết giá lăn bánh nơi bạn đăng ký, đặt lái thử tại đại lý gần nhất.",
      disclaimer: "Giá lăn bánh là ước tính theo lệ phí trước bạ và phí biển số của từng tỉnh.",
    },
    home: {
      heroTitle: "Chọn xe như đang đứng giữa showroom.",
      heroLead: (n) => `${n} mẫu xe, nhiều xe xoay được 360°, giá lăn bánh tính đúng tỉnh bạn đăng ký, lái thử tại đại lý trên cả nước.`,
      heroCta: (n) => `Xem ${n} xe đang bán`,
      gateHint: "Chạm để khởi động Showroom 3D",
      scrollDown: "Cuộn xuống",
      toolsHint: "Kéo để xoay · Ctrl + cuộn để zoom",
      dealHead: (c) => `Một chiếc xe. ${c} mức giá.`,
      rollingIn: (p) => `Lăn bánh ${p}`,
      dealRange: (minN, minP, maxN, maxP) => `Thấp nhất ${minN} ${minP}, cao nhất ${maxN} ${maxP}. Lệ phí trước bạ và biển số khác nhau theo tỉnh.`,
      bookTestDrive: (name) => `Đặt lái thử ${name}`,
      yourProvince: "Tỉnh của bạn",
      newListings: "Xe mới lên sàn",
      viewAll: "Xem tất cả",
      emptyListings: "Chưa có xe nào được đăng. Đại lý có thể đăng xe qua API quản trị.",
      showroom3d: "Phòng trưng bày 3D",
      all3dCars: "Tất cả xe 3D",
      brandsHeading: (c) => `${c} hãng xe đang bán tại Việt Nam`,
      allBrands: "Tất cả hãng",
      byBodyType: "Chọn theo kiểu xe",
      howItWorks: "Mua xe trên AutoVerse",
      steps: [
        ["Xoay xe, thử màu", "Kéo để nhìn quanh xe, đổi qua các màu sơn đại lý đang có. Không cần ra showroom."],
        ["Biết giá lăn bánh tại tỉnh bạn", "Bấm vào biển số để chọn nơi đăng ký. Giá tự tính lại theo lệ phí trước bạ và phí biển số của tỉnh đó."],
        ["Đặt lịch lái thử", "Chọn giờ, để lại số điện thoại. Đại lý gọi lại xác nhận lịch trong ngày."],
      ],
      viewDetails: "Xem chi tiết xe",
      view360: "Xem 360°",
      viewerHint: "⟲ Kéo xoay · Cuộn để zoom",
    },
    province: {
      chooseTitle: "Chọn tỉnh · thành phố",
      searchPlaceholder: "Tìm tên tỉnh hoặc mã biển (vd: 51, Hà Nội)...",
      empty: "Không tìm thấy tỉnh phù hợp",
      rollingCaption: "Giá lăn bánh tại",
    },
    chat: {
      agentTitle: "Minh Anh · Trợ lý AI AutoVerse",
      thinking: "Đang suy nghĩ tư vấn…",
      onlineGemini: "Gemini AI · Đang trực tuyến",
      onlineOpenrag: "OpenRAG AI · Đang trực tuyến",
      onlineDefault: "Đang trực tuyến · 206 xe",
      welcome: "Dạ em chào anh/chị! Em là **Minh Anh** — trợ lý AI của showroom **AutoVerse**.\n\nAnh/chị có thể hỏi tìm xe theo nhu cầu, hoặc **gửi / dán ảnh chiếc xe bất kỳ** (nếu không nhớ tên) để em nhận diện và mở mô hình 3D cho mình ngắm trực tiếp ạ!",
      quickHome: [
        "Tư vấn xe gia đình tầm 1–2 tỷ",
        "Xe đi phố tiết kiệm Hybrid/Điện",
        "Bên mình có những hãng xe nào?",
        "Thuế và trả góp tính thế nào?",
      ],
      quickCar: [
        "Tính trả góp chiếc xe này giúp em",
        "Xe này có điểm gì nổi bật?",
        "Đặt lịch lái thử tại showroom",
        "Gợi ý xe cùng tầm giá",
      ],
      placeholder: "Nhắn nhu cầu...",
      placeholderImg: "Hỏi thêm về ảnh xe này...",
      send: "Gửi",
      composing: "Minh Anh đang soạn tư vấn…",
      previewEyebrow: "Xem trước 3D",
      consultThisCar: "Tư vấn chi tiết chiếc này",
      openCarPage: "Mở trang xe →",
      viewCarInline: "Xem trang xe →",
      dropTitle: "Thả ảnh xe vào đây",
      dropSub: "Minh Anh sẽ nhận diện & mở mô hình 3D ngay",
      imgReady: "Ảnh xe sẵn sàng nhận diện",
      imgDefaultPrompt: "📷 Nhờ em nhận diện giúp chiếc xe trong ảnh này ạ",
      resetTitle: "Xóa lịch sử & bắt đầu cuộc trò chuyện mới",
    },
  },
  en: {
    nav: { cars: "Inventory", newCars: "New Cars", brands: "Brands", dealers: "Dealers", selectCountry: "Select country & language", countryMenuTitle: "Country · Language", login: "Log in", register: "Sign up", logout: "Log out", account: "Account" },
    footer: {
      tagline: "Online 3D car showroom serving all 34 provinces in Vietnam. Rotate 360°, check exact on-road prices, and book a test drive nearby.",
      disclaimer: "On-road prices are estimated using each province's registration tax and license plate fee.",
    },
    home: {
      heroTitle: "Explore cars like standing in the showroom.",
      heroLead: (n) => `${n} cars, many with an interactive 360° 3D model, exact on-road pricing by province, and nationwide dealership test drives.`,
      heroCta: (n) => `Browse ${n} cars`,
      gateHint: "Tap to start the 3D Showroom",
      scrollDown: "Scroll down",
      toolsHint: "Drag to rotate · Ctrl + scroll to zoom",
      dealHead: (c) => `One car. ${c} local prices.`,
      rollingIn: (p) => `On-road in ${p}`,
      dealRange: (minN, minP, maxN, maxP) => `Lowest in ${minN} ${minP}, highest in ${maxN} ${maxP}. Registration tax and plate fees vary by province.`,
      bookTestDrive: (name) => `Book ${name} test drive`,
      yourProvince: "Your province",
      newListings: "Latest arrivals",
      viewAll: "View all",
      emptyListings: "No cars published yet.",
      showroom3d: "3D Showroom",
      all3dCars: "All 3D models",
      brandsHeading: (c) => `${c} brands available in Vietnam`,
      allBrands: "All brands",
      byBodyType: "Browse by body type",
      howItWorks: "How AutoVerse works",
      steps: [
        ["Rotate & switch paints", "Drag around the 3D car and preview real dealer paint finishes without leaving home."],
        ["Exact local on-road price", "Click the licence plate to pick your registration province and see instant tax & plate totals."],
        ["Book a test drive", "Pick a time and leave your phone number. Our specialist confirms within the day."],
      ],
      viewDetails: "View details",
      view360: "View 360°",
      viewerHint: "⟲ Drag to rotate · Scroll to zoom",
    },
    province: {
      chooseTitle: "Select province · city",
      searchPlaceholder: "Search province or plate code (e.g. 51, Hanoi)...",
      empty: "No matching province",
      rollingCaption: "On-road price in",
    },
    chat: {
      agentTitle: "Minh Anh · AutoVerse AI assistant",
      thinking: "Thinking…",
      onlineGemini: "Gemini AI · Online",
      onlineOpenrag: "OpenRAG AI · Online",
      onlineDefault: "Online · 206 cars",
      welcome: "Hello! I'm **Minh Anh** — the AI car assistant at **AutoVerse Showroom**.\n\nTell me what you're looking for, or **upload / paste any car photo** and I'll identify it and open its 3D model right on your screen!",
      quickHome: [
        "Family SUV around 1–2B VND",
        "Fuel-efficient Hybrid / EV for city",
        "Which brands do you carry?",
        "How do taxes & financing work?",
      ],
      quickCar: [
        "Estimate monthly financing for this car",
        "What are the highlights of this model?",
        "Book a showroom test drive",
        "Suggest similar cars in this budget",
      ],
      placeholder: "Ask anything...",
      placeholderImg: "Ask about this car photo...",
      send: "Send",
      composing: "Minh Anh is typing…",
      previewEyebrow: "3D Preview",
      consultThisCar: "Consult this car",
      openCarPage: "Open car page →",
      viewCarInline: "View car page →",
      dropTitle: "Drop car photo here",
      dropSub: "Minh Anh will identify it & open the 3D model",
      imgReady: "Car photo ready to identify",
      imgDefaultPrompt: "📷 Please identify this car and show matching 3D models",
      resetTitle: "Clear history & start a new chat",
    },
  },
  ja: {
    nav: { cars: "販売中の車", newCars: "新車", brands: "ブランド", dealers: "販売店", selectCountry: "国と言語を選択", countryMenuTitle: "国 · 言語", login: "ログイン", register: "新規登録", logout: "ログアウト", account: "アカウント" },
    footer: {
      tagline: "ベトナム全34省・市対応のオンライン3Dショールーム。360°確認、地域別乗り出し価格、試乗予約まで。",
      disclaimer: "乗り出し価格は各地域の登録税およびナンバープレート手数料に基づく概算です。",
    },
    home: {
      heroTitle: "ショールームにいるような車選び。",
      heroLead: (n) => `${n}台を掲載、一部は360° 3Dモデル対応、地域別の正確な乗り出し価格、全国ディーラーでの試乗予約。`,
      heroCta: (n) => `${n}台の在庫を見る`,
      gateHint: "タップして3Dショールームを起動",
      scrollDown: "下にスクロール",
      toolsHint: "ドラッグで回転 · Ctrl + スクロールで拡大",
      dealHead: (c) => `1台の車、${c}通りの地域価格。`,
      rollingIn: (p) => `${p}の乗り出し価格`,
      dealRange: (minN, minP, maxN, maxP) => `最安 ${minN} ${minP}、最高 ${maxN} ${maxP}。登録税とナンバー費用は地域により異なります。`,
      bookTestDrive: (name) => `${name}の試乗を予約`,
      yourProvince: "登録地域",
      newListings: "新着車両",
      viewAll: "すべて見る",
      emptyListings: "掲載中の車両がありません。",
      showroom3d: "3Dショールーム",
      all3dCars: "すべての3D車両",
      brandsHeading: (c) => `ベトナム取扱 ${c} ブランド`,
      allBrands: "すべてのブランド",
      byBodyType: "ボディタイプから選ぶ",
      howItWorks: "AutoVerseでの購入ステップ",
      steps: [
        ["3D回転・カラー比較", "自宅にいながら360°外観を確認し、実際のボディカラーを切り替えられます。"],
        ["地域別の乗り出し価格", "ナンバープレートから登録地域を選ぶだけで、税金込みの総額を自動計算します。"],
        ["試乗予約", "希望時間と電話番号を入力するだけ。当日中に担当者からご連絡いたします。"],
      ],
      viewDetails: "詳細を見る",
      view360: "360°で見る",
      viewerHint: "⟲ ドラッグで回転 · スクロールで拡大",
    },
    province: {
      chooseTitle: "省・市を選択",
      searchPlaceholder: "地域名または番号を検索 (例: 51, Hanoi)...",
      empty: "該当する地域がありません",
      rollingCaption: "乗り出し価格:",
    },
    chat: {
      agentTitle: "Minh Anh · AutoVerse AIアシスタント",
      thinking: "回答を作成中…",
      onlineGemini: "Gemini AI · オンライン",
      onlineOpenrag: "OpenRAG AI · オンライン",
      onlineDefault: "オンライン · 206台",
      welcome: "こんにちは！**AutoVerseショールーム**のAIアシスタント、**Minh Anh**です。\n\nご希望の条件をお聞かせいただくか、**車の写真を送信・貼り付け**いただければ、車種を特定して3Dモデルを表示いたします！",
      quickHome: [
        "10〜20億VNDのファミリーSUV",
        "街乗り向けのハイブリッド/EV",
        "取扱ブランドを教えて",
        "税金とローンの計算方法は？",
      ],
      quickCar: [
        "この車のローン月額を試算して",
        "このモデルの注目ポイントは？",
        "試乗を予約したい",
        "同価格帯のおすすめ車は？",
      ],
      placeholder: "ご希望を入力...",
      placeholderImg: "この写真について質問...",
      send: "送信",
      composing: "Minh Anhが入力中…",
      previewEyebrow: "3Dプレビュー",
      consultThisCar: "この車を詳しく相談",
      openCarPage: "車両ページを開く →",
      viewCarInline: "車両ページ →",
      dropTitle: "ここに車の写真をドロップ",
      dropSub: "AIが車種を特定して3Dモデルを開きます",
      imgReady: "写真を識別する準備完了",
      imgDefaultPrompt: "📷 この写真の車種を特定して3Dモデルを見せてください",
      resetTitle: "履歴を消去して新しい会話を開始",
    },
  },
  ko: {
    nav: { cars: "판매 차량", newCars: "신차", brands: "브랜드", dealers: "딜러", selectCountry: "국가 및 언어 선택", countryMenuTitle: "국가 · 언어", login: "로그인", register: "회원가입", logout: "로그아웃", account: "계정" },
    footer: {
      tagline: "베트남 34개 성·시 전역 지원 3D 온라인 쇼룸. 360° 관람, 지역별 출고가 계산, 시승 예약까지.",
      disclaimer: "출고가는 각 지역의 취득세 및 번호판 등록비를 기준으로 산출된 예상가입니다.",
    },
    home: {
      heroTitle: "쇼룸 한가운데서 고르듯 생생하게.",
      heroLead: (n) => `차량 ${n}종, 일부는 360° 3D 모델 제공, 등록 지역별 정확한 출고가, 전국 딜러 시승 예약.`,
      heroCta: (n) => `${n}대 차량 보기`,
      gateHint: "터치하여 3D 쇼룸 시동 걸기",
      scrollDown: "아래로 스크롤",
      toolsHint: "드래그로 회전 · Ctrl + 스크롤로 확대",
      dealHead: (c) => `한 대의 차, ${c}가지 지역 가격.`,
      rollingIn: (p) => `${p} 출고가`,
      dealRange: (minN, minP, maxN, maxP) => `최저 ${minN} ${minP}, 최고 ${maxN} ${maxP}. 등록세와 번호판 비용은 지역마다 다릅니다.`,
      bookTestDrive: (name) => `${name} 시승 예약`,
      yourProvince: "내 지역",
      newListings: "신규 등록 차량",
      viewAll: "전체 보기",
      emptyListings: "등록된 차량이 없습니다.",
      showroom3d: "3D 쇼룸",
      all3dCars: "모든 3D 차량",
      brandsHeading: (c) => `베트남 판매 ${c}개 브랜드`,
      allBrands: "전체 브랜드",
      byBodyType: "차종별 선택",
      howItWorks: "AutoVerse 이용 방법",
      steps: [
        ["360° 회전 및 컬러 변경", "매장에 가지 않고도 3D 차량을 돌려보며 실제 외장 색상을 비교하세요."],
        ["지역별 정확한 출고가", "번호판을 눌러 등록 지역을 선택하면 세금 포함 총액이 즉시 계산됩니다."],
        ["시승 예약", "원하는 시간과 연락처만 남기면 당일 담당자가 확인 연락을 드립니다."],
      ],
      viewDetails: "상세 보기",
      view360: "360° 보기",
      viewerHint: "⟲ 드래그 회전 · 스크롤 확대",
    },
    province: {
      chooseTitle: "지역 · 도시 선택",
      searchPlaceholder: "지역명 또는 번호 검색 (예: 51, Hanoi)...",
      empty: "일치하는 지역이 없습니다",
      rollingCaption: "출고가 기준:",
    },
    chat: {
      agentTitle: "Minh Anh · AutoVerse AI 어시스턴트",
      thinking: "답변 준비 중…",
      onlineGemini: "Gemini AI · 온라인",
      onlineOpenrag: "OpenRAG AI · 온라인",
      onlineDefault: "온라인 · 차량 206대",
      welcome: "안녕하세요! **AutoVerse 쇼룸** AI 어시스턴트 **Minh Anh**입니다.\n\n원하시는 조건을 말씀해 주시거나 **차량 사진을 첨부/붙여넣기**하시면 차종을 인식해 3D 모델로 바로 열어드립니다!",
      quickHome: [
        "10~20억 VND 패밀리 SUV 추천",
        "도심 주행용 하이브리드/전기차",
        "어떤 브랜드가 있나요?",
        "세금과 할부 계산 방법",
      ],
      quickCar: [
        "이 차량 월 할부금 계산해줘",
        "이 모델의 주요 장점은?",
        "시승 예약하고 싶어요",
        "비슷한 가격대 추천 차량",
      ],
      placeholder: "원하는 차량을 물어보세요...",
      placeholderImg: "이 사진에 대해 질문하기...",
      send: "전송",
      composing: "Minh Anh가 작성 중…",
      previewEyebrow: "3D 미리보기",
      consultThisCar: "이 차량 상세 상담",
      openCarPage: "차량 페이지 열기 →",
      viewCarInline: "차량 페이지 →",
      dropTitle: "여기에 차량 사진을 놓으세요",
      dropSub: "AI가 차종을 인식해 3D 모델을 열어드립니다",
      imgReady: "차량 사진 인식 준비 완료",
      imgDefaultPrompt: "📷 이 사진 속 차량이 무엇인지 알려주고 3D 모델을 열어주세요",
      resetTitle: "대화 내역 초기화",
    },
  },
  zh: {
    nav: { cars: "在售车型", newCars: "新车", brands: "品牌", dealers: "经销商", selectCountry: "选择国家与语言", countryMenuTitle: "国家 · 语言", login: "登录", register: "注册", logout: "退出登录", account: "账户" },
    footer: {
      tagline: "覆盖越南全境34省市的在线3D汽车展厅。360°全景看车、精准落地价、全国预约试驾。",
      disclaimer: "落地价根据各省市购置税及牌照费用估算，仅供参考。",
    },
    home: {
      heroTitle: "宛如置身展厅的选车体验。",
      heroLead: (n) => `${n}款车型，部分支持360° 3D查看，按上牌省份精准计算落地价，全国经销商预约试驾。`,
      heroCta: (n) => `浏览 ${n} 款在售车型`,
      gateHint: "点击启动 3D 展厅",
      scrollDown: "向下滚动",
      toolsHint: "拖动旋转 · Ctrl + 滚轮缩放",
      dealHead: (c) => `同一款车，${c}种地区落地价。`,
      rollingIn: (p) => `${p} 落地价`,
      dealRange: (minN, minP, maxN, maxP) => `最低 ${minN} ${minP}，最高 ${maxN} ${maxP}。各省购置税与牌照费有所不同。`,
      bookTestDrive: (name) => `预约试驾 ${name}`,
      yourProvince: "您的省份",
      newListings: "最新上架",
      viewAll: "查看全部",
      emptyListings: "暂无在售车辆。",
      showroom3d: "3D 展厅",
      all3dCars: "全部 3D 车型",
      brandsHeading: (c) => `越南在售 ${c} 个汽车品牌`,
      allBrands: "全部品牌",
      byBodyType: "按车型浏览",
      howItWorks: "AutoVerse 购车流程",
      steps: [
        ["360° 看车与换色", "足不出户旋转查看3D车身，自由切换官方实车漆面颜色。"],
        ["精准当地落地价", "点击车牌选择上牌省份，即时核算含税及牌照总价。"],
        ["预约到店试驾", "选定时间并留下电话，专属顾问当日联系确认。"],
      ],
      viewDetails: "查看详情",
      view360: "360° 查看",
      viewerHint: "⟲ 拖动旋转 · 滚轮缩放",
    },
    province: {
      chooseTitle: "选择省份 · 城市",
      searchPlaceholder: "搜索省份或车牌代码 (如 51, Hanoi)...",
      empty: "未找到匹配省份",
      rollingCaption: "落地价地区:",
    },
    chat: {
      agentTitle: "Minh Anh · AutoVerse AI 助手",
      thinking: "正在思考…",
      onlineGemini: "Gemini AI · 在线",
      onlineOpenrag: "OpenRAG AI · 在线",
      onlineDefault: "在线 · 206款车型",
      welcome: "您好！我是 **AutoVerse 展厅**AI 购车助手 **Minh Anh**。\n\n欢迎告诉我您的购车需求，或直接**上传 / 粘贴任意汽车照片**，我将为您精准识别车型并打开 3D 模型！",
      quickHome: [
        "10–20亿越南盾家用SUV推荐",
        "适合城市代步的混动/纯电车",
        "展厅有哪些汽车品牌？",
        "购置税和分期付款怎么算？",
      ],
      quickCar: [
        "帮我算一下这辆车的分期月供",
        "这款车有哪些亮点？",
        "预约到店试驾",
        "推荐同价位其他车型",
      ],
      placeholder: "输入您的需求...",
      placeholderImg: "询问这张汽车照片...",
      send: "发送",
      composing: "Minh Anh 正在输入…",
      previewEyebrow: "3D 预览",
      consultThisCar: "详细咨询此车",
      openCarPage: "打开车辆页面 →",
      viewCarInline: "查看车辆 →",
      dropTitle: "将汽车照片拖放到这里",
      dropSub: "AI 将立即识别车型并打开 3D 模型",
      imgReady: "汽车照片已就绪",
      imgDefaultPrompt: "📷 请帮我识别这张照片是什么车，并打开 3D 模型",
      resetTitle: "清空聊天记录",
    },
  },
  fr: {
    nav: { cars: "Véhicules", newCars: "Neufs", brands: "Marques", dealers: "Concessionnaires", selectCountry: "Choisir le pays et la langue", countryMenuTitle: "Pays · Langue", login: "Connexion", register: "Inscription", logout: "Déconnexion", account: "Compte" },
    footer: {
      tagline: "Showroom automobile 3D en ligne pour les 34 provinces du Vietnam. Vue 360°, prix clé en main exact et essai en concession.",
      disclaimer: "Les prix clé en main sont estimés selon la taxe d'immatriculation et les frais de plaque de chaque province.",
    },
    home: {
      heroTitle: "Choisissez votre voiture comme en concession.",
      heroLead: (n) => `${n} voitures, dont plusieurs en 3D à 360°, prix clé en main selon votre province, essais dans tout le pays.`,
      heroCta: (n) => `Voir les ${n} véhicules`,
      gateHint: "Cliquez pour démarrer le Showroom 3D",
      scrollDown: "Défiler",
      toolsHint: "Glisser pour pivoter · Ctrl + molette pour zoomer",
      dealHead: (c) => `Une voiture. ${c} prix locaux.`,
      rollingIn: (p) => `Clé en main à ${p}`,
      dealRange: (minN, minP, maxN, maxP) => `Minimum ${minN} ${minP}, maximum ${maxN} ${maxP}. Les taxes varient selon la province.`,
      bookTestDrive: (name) => `Essayer la ${name}`,
      yourProvince: "Votre province",
      newListings: "Nouveautés",
      viewAll: "Tout voir",
      emptyListings: "Aucun véhicule disponible.",
      showroom3d: "Showroom 3D",
      all3dCars: "Tous les modèles 3D",
      brandsHeading: (c) => `${c} marques disponibles au Vietnam`,
      allBrands: "Toutes les marques",
      byBodyType: "Par carrosserie",
      howItWorks: "Comment fonctionne AutoVerse",
      steps: [
        ["Tournez et changez la teinte", "Explorez le véhicule en 3D à 360° et testez les peintures officielles depuis chez vous."],
        ["Prix local clé en main", "Sélectionnez votre province via la plaque pour recalculer taxes et immatriculation."],
        ["Réservez un essai", "Choisissez un créneau et laissez votre numéro. Confirmation dans la journée."],
      ],
      viewDetails: "Voir la fiche",
      view360: "Vue 360°",
      viewerHint: "⟲ Glisser pour pivoter · Molette pour zoomer",
    },
    province: {
      chooseTitle: "Choisir une province",
      searchPlaceholder: "Rechercher une province ou code (ex: 51)...",
      empty: "Aucune province trouvée",
      rollingCaption: "Prix clé en main à",
    },
    chat: {
      agentTitle: "Minh Anh · Assistante IA AutoVerse",
      thinking: "Réflexion en cours…",
      onlineGemini: "Gemini AI · En ligne",
      onlineOpenrag: "OpenRAG AI · En ligne",
      onlineDefault: "En ligne · 206 modèles",
      welcome: "Bonjour ! Je suis **Minh Anh**, assistante IA chez **AutoVerse Showroom**.\n\nDécrivez-moi votre besoin ou **envoyez / collez la photo d'une voiture** pour que je l'identifie et ouvre son modèle 3D !",
      quickHome: [
        "SUV familial autour de 1–2 Mds VND",
        "Hybride / Électrique pour la ville",
        "Quelles marques proposez-vous ?",
        "Comment fonctionne le financement ?",
      ],
      quickCar: [
        "Simuler le financement de ce modèle",
        "Quels sont ses points forts ?",
        "Réserver un essai en showroom",
        "Suggérer des modèles similaires",
      ],
      placeholder: "Posez votre question...",
      placeholderImg: "Question sur cette photo...",
      send: "Envoyer",
      composing: "Minh Anh rédige…",
      previewEyebrow: "Aperçu 3D",
      consultThisCar: "Conseil sur ce modèle",
      openCarPage: "Ouvrir la fiche →",
      viewCarInline: "Voir la fiche →",
      dropTitle: "Déposez la photo ici",
      dropSub: "Minh Anh l'identifiera et ouvrira la vue 3D",
      imgReady: "Photo prête à analyser",
      imgDefaultPrompt: "📷 Identifiez cette voiture et montrez le modèle 3D",
      resetTitle: "Effacer l'historique",
    },
  },
  de: {
    nav: { cars: "Fahrzeuge", newCars: "Neuwagen", brands: "Marken", dealers: "Händler", selectCountry: "Land & Sprache wählen", countryMenuTitle: "Land · Sprache", login: "Anmelden", register: "Registrieren", logout: "Abmelden", account: "Konto" },
    footer: {
      tagline: "Online-3D-Autoshowroom für alle 34 Provinzen Vietnams. 360°-Ansicht, exakte Endpreise und Probefahrt-Buchung.",
      disclaimer: "Endpreise sind Schätzungen inklusive regionaler Zulassungssteuer und Kennzeichengebühr.",
    },
    home: {
      heroTitle: "Autos entdecken wie direkt im Showroom.",
      heroLead: (n) => `${n} Fahrzeuge, viele als 360°-3D-Modell, regionale Endpreise und landesweite Probefahrten.`,
      heroCta: (n) => `${n} Fahrzeuge ansehen`,
      gateHint: "Tippen zum Starten des 3D-Showrooms",
      scrollDown: "Nach unten scrollen",
      toolsHint: "Ziehen zum Drehen · Strg + Scrollen zum Zoomen",
      dealHead: (c) => `Ein Fahrzeug. ${c} lokale Preise.`,
      rollingIn: (p) => `Endpreis in ${p}`,
      dealRange: (minN, minP, maxN, maxP) => `Am günstigsten in ${minN} ${minP}, am höchsten in ${maxN} ${maxP}.`,
      bookTestDrive: (name) => `${name} Probefahrt buchen`,
      yourProvince: "Ihre Provinz",
      newListings: "Neuzugänge",
      viewAll: "Alle ansehen",
      emptyListings: "Noch keine Fahrzeuge gelistet.",
      showroom3d: "3D-Showroom",
      all3dCars: "Alle 3D-Modelle",
      brandsHeading: (c) => `${c} Marken in Vietnam verfügbar`,
      allBrands: "Alle Marken",
      byBodyType: "Nach Fahrzeugtyp",
      howItWorks: "So funktioniert AutoVerse",
      steps: [
        ["Drehen & Farben testen", "Betrachten Sie jedes Modell in 360° 3D und wechseln Sie Lackfarben direkt am Bildschirm."],
        ["Lokaler Endpreis", "Wählen Sie Ihre Provinz über das Kennzeichen für sofortige Steuer- und Gebührenberechnung."],
        ["Probefahrt buchen", "Termin wählen, Telefonnummer angeben – Bestätigung noch am selben Tag."],
      ],
      viewDetails: "Details ansehen",
      view360: "360° ansehen",
      viewerHint: "⟲ Ziehen zum Drehen · Scrollen zum Zoomen",
    },
    province: {
      chooseTitle: "Provinz · Stadt wählen",
      searchPlaceholder: "Provinz oder Code suchen (z. B. 51)...",
      empty: "Keine Provinz gefunden",
      rollingCaption: "Endpreis in",
    },
    chat: {
      agentTitle: "Minh Anh · AutoVerse KI-Assistentin",
      thinking: "Denkt nach…",
      onlineGemini: "Gemini AI · Online",
      onlineOpenrag: "OpenRAG AI · Online",
      onlineDefault: "Online · 206 Fahrzeuge",
      welcome: "Hallo! Ich bin **Minh Anh**, Ihre KI-Assistentin im **AutoVerse Showroom**.\n\nNennen Sie mir Ihre Wünsche oder **laden / fügen Sie ein Autofoto ein** – ich erkenne das Modell und öffne es direkt in 3D!",
      quickHome: [
        "Familien-SUV um 1–2 Mrd. VND",
        "Sparsamer Hybrid / Elektro für die Stadt",
        "Welche Marken bieten Sie an?",
        "Wie funktionieren Steuern & Finanzierung?",
      ],
      quickCar: [
        "Finanzierung für dieses Modell berechnen",
        "Was sind die Highlights?",
        "Probefahrt im Showroom buchen",
        "Ähnliche Modelle vorschlagen",
      ],
      placeholder: "Ihre Frage eingeben...",
      placeholderImg: "Frage zu diesem Foto...",
      send: "Senden",
      composing: "Minh Anh schreibt…",
      previewEyebrow: "3D-Vorschau",
      consultThisCar: "Dieses Modell beraten",
      openCarPage: "Fahrzeugseite öffnen →",
      viewCarInline: "Zur Fahrzeugseite →",
      dropTitle: "Autofoto hier ablegen",
      dropSub: "KI erkennt das Modell & öffnet die 3D-Ansicht",
      imgReady: "Foto bereit zur Erkennung",
      imgDefaultPrompt: "📷 Bitte erkenne dieses Auto und zeige das 3D-Modell",
      resetTitle: "Chatverlauf löschen",
    },
  },
  th: {
    nav: { cars: "รถพร้อมขาย", newCars: "รถใหม่", brands: "แบรนด์", dealers: "ตัวแทนจำหน่าย", selectCountry: "เลือกประเทศและภาษา", countryMenuTitle: "ประเทศ · ภาษา", login: "เข้าสู่ระบบ", register: "สมัครสมาชิก", logout: "ออกจากระบบ", account: "บัญชี" },
    footer: {
      tagline: "โชว์รูมรถยนต์ 3D ออนไลน์ครอบคลุมทั้ง 34 จังหวัดในเวียดนาม หมุนดู 360° คำนวณราคาพร้อมขับ และจองทดลองขับ",
      disclaimer: "ราคาพร้อมขับเป็นการประมาณการตามภาษีจดทะเบียนและค่าป้ายทะเบียนของแต่ละจังหวัด",
    },
    home: {
      heroTitle: "เลือกรถเหมือนยืนอยู่กลางโชว์รูม",
      heroLead: (n) => `รถ ${n} รุ่น หลายรุ่นหมุนดูแบบ 3D 360° ได้ คำนวณราคาพร้อมขับตามจังหวัด พร้อมจองทดลองขับทั่วประเทศ`,
      heroCta: (n) => `ดูรถทั้งหมด ${n} คัน`,
      gateHint: "แตะเพื่อสตาร์ทโชว์รูม 3D",
      scrollDown: "เลื่อนลง",
      toolsHint: "ลากเพื่อหมุน · Ctrl + เลื่อนเพื่อซูม",
      dealHead: (c) => `รถคันเดียว ${c} ราคาตามจังหวัด`,
      rollingIn: (p) => `ราคาพร้อมขับที่ ${p}`,
      dealRange: (minN, minP, maxN, maxP) => `ต่ำสุด ${minN} ${minP} สูงสุด ${maxN} ${maxP} ภาษีและค่าป้ายต่างกันตามจังหวัด`,
      bookTestDrive: (name) => `จองทดลองขับ ${name}`,
      yourProvince: "จังหวัดของคุณ",
      newListings: "รถเข้าใหม่",
      viewAll: "ดูทั้งหมด",
      emptyListings: "ยังไม่มีรถลงขาย",
      showroom3d: "โชว์รูม 3D",
      all3dCars: "รถ 3D ทั้งหมด",
      brandsHeading: (c) => `${c} แบรนด์ที่จำหน่ายในเวียดนาม`,
      allBrands: "ทุกแบรนด์",
      byBodyType: "เลือกตามประเภทรถ",
      howItWorks: "ขั้นตอนซื้อรถกับ AutoVerse",
      steps: [
        ["หมุนดูรถและเปลี่ยนสี", "หมุนดูรถ 360° และลองเปลี่ยนสีตัวถังจริงได้จากที่บ้าน"],
        ["รู้ราคาพร้อมขับตามจังหวัด", "กดที่ป้ายทะเบียนเพื่อเลือกจังหวัด ระบบจะคำนวณภาษีและค่าป้ายให้ทันที"],
        ["จองทดลองขับ", "เลือกเวลาและฝากเบอร์โทร ทีมงานติดต่อยืนยันภายในวันเดียว"],
      ],
      viewDetails: "ดูรายละเอียด",
      view360: "ดู 360°",
      viewerHint: "⟲ ลากเพื่อหมุน · เลื่อนเพื่อซูม",
    },
    province: {
      chooseTitle: "เลือกจังหวัด · เมือง",
      searchPlaceholder: "ค้นหาชื่อจังหวัดหรือรหัสป้าย (เช่น 51)...",
      empty: "ไม่พบจังหวัดที่ตรงกัน",
      rollingCaption: "ราคาพร้อมขับที่",
    },
    chat: {
      agentTitle: "Minh Anh · ผู้ช่วย AI AutoVerse",
      thinking: "กำลังคิดคำตอบ…",
      onlineGemini: "Gemini AI · ออนไลน์",
      onlineOpenrag: "OpenRAG AI · ออนไลน์",
      onlineDefault: "ออนไลน์ · รถ 206 รุ่น",
      welcome: "สวัสดีค่ะ! ดิฉัน **Minh Anh** ผู้ช่วย AI ด้านรถยนต์ของ **AutoVerse Showroom**\n\nบอกความต้องการของคุณ หรือ**ส่ง / วางรูปรถยนต์**ได้เลย ดิฉันจะช่วยระบุรุ่นและเปิดโมเดล 3D ให้ชมทันทีค่ะ!",
      quickHome: [
        "แนะนำรถ SUV ครอบครัว งบ 1–2 พันล้าน VND",
        "รถไฮบริด/ไฟฟ้าประหยัดสำหรับในเมือง",
        "มีแบรนด์ไหนให้เลือกบ้าง?",
        "ภาษีและผ่อนชำระคำนวณอย่างไร?",
      ],
      quickCar: [
        "คำนวณค่างวดผ่อนคันนี้ให้หน่อย",
        "รุ่นนี้มีจุดเด่นอะไรบ้าง?",
        "จองทดลองขับที่โชว์รูม",
        "แนะนำรุ่นอื่นในงบใกล้เคียง",
      ],
      placeholder: "พิมพ์ความต้องการ...",
      placeholderImg: "ถามเกี่ยวกับรูปรถนี้...",
      send: "ส่ง",
      composing: "Minh Anh กำลังพิมพ์…",
      previewEyebrow: "ตัวอย่าง 3D",
      consultThisCar: "ปรึกษารุ่นนี้เพิ่มเติม",
      openCarPage: "เปิดหน้ารถ →",
      viewCarInline: "ดูหน้ารถ →",
      dropTitle: "วางรูปรถที่นี่",
      dropSub: "AI จะระบุรุ่นและเปิดโมเดล 3D ทันที",
      imgReady: "พร้อมวิเคราะห์รูปรถ",
      imgDefaultPrompt: "📷 ช่วยระบุรุ่นรถในภาพนี้และเปิดโมเดล 3D ให้หน่อย",
      resetTitle: "ล้างประวัติการสนทนา",
    },
  },
};

const MERGED = Object.fromEntries(
  LOCALES.map(({ code }) => [code, { ...DICT[code], ...UI[code] }]),
) as Record<Locale, Dict & UiDict>;

export function getDict(locale: Locale): Dict & UiDict {
  return MERGED[locale] ?? MERGED[DEFAULT_LOCALE];
}
