// Privacy policy and terms. Vietnamese is the binding text; other languages read the English copy.
// OWNER: replace OPERATOR with the real legal entity, address and contact before publishing Google sign-in.
export const OPERATOR = { name: "AutoVerse 3D", email: "privacy@autoverse.example", updated: "2026-12-05" };

export type LegalDoc = { title: string; intro: string; sections: { h: string; items: string[] }[] };
type Docs = Record<"privacy" | "terms", LegalDoc>;

const vi: Docs = {
  privacy: {
    title: "Chính sách bảo mật",
    intro: `Trang này nói rõ ${OPERATOR.name} thu dữ liệu gì khi bạn dùng website, dùng để làm gì, gửi cho ai và bạn có quyền gì với dữ liệu của mình.`,
    sections: [
      { h: "Đơn vị chịu trách nhiệm", items: [`${OPERATOR.name} xử lý dữ liệu cá nhân trên website này. Mọi yêu cầu về dữ liệu gửi tới ${OPERATOR.email}.`] },
      { h: "Dữ liệu chúng tôi thu", items: [
        "Khi bạn đặt lái thử hoặc liên hệ: họ tên, số điện thoại, email (nếu có), lời nhắn, thời gian mong muốn và chiếc xe bạn hỏi.",
        "Khi bạn tạo tài khoản: họ tên, email, số điện thoại (nếu có) và mật khẩu đã được băm. Chúng tôi không lưu mật khẩu gốc.",
        "Khi bạn đăng nhập bằng Google: họ tên, email và mã tài khoản Google. Chúng tôi không nhận mật khẩu Google của bạn.",
        "Khi bạn dùng trợ lý chat: nội dung tin nhắn và ảnh bạn gửi. Tin nhắn có số điện thoại được lưu thành yêu cầu liên hệ.",
        "Cookie: phiên đăng nhập, tỉnh đăng ký xe và ngôn ngữ bạn chọn. Website không dùng cookie quảng cáo hay theo dõi.",
      ] },
      { h: "Mục đích sử dụng", items: [
        "Gọi lại tư vấn, sắp lịch lái thử và chuyển yêu cầu tới đại lý đang bán xe.",
        "Quản lý tài khoản và giữ bạn đăng nhập.",
        "Tính giá lăn bánh theo tỉnh và hiện giao diện theo ngôn ngữ của bạn.",
        "Chặn gửi tin rác và truy cập trái phép.",
      ] },
      { h: "Chia sẻ dữ liệu", items: [
        "Đại lý bán chiếc xe bạn hỏi nhận thông tin liên hệ để gọi lại cho bạn.",
        "Google xử lý đăng nhập bằng Google. Trợ lý chat có thể gửi nội dung tin nhắn và ảnh tới Google Gemini để soạn câu trả lời.",
        "Ảnh xe tải từ Wikimedia Commons, nên trình duyệt của bạn kết nối tới máy chủ của Wikimedia.",
        "Chúng tôi không bán dữ liệu cá nhân.",
      ] },
      { h: "Thời gian lưu", items: [
        "Yêu cầu liên hệ và lái thử được lưu tối đa 24 tháng.",
        "Tài khoản được lưu đến khi bạn yêu cầu xoá. Phiên đăng nhập tự hết hạn.",
      ] },
      { h: "Quyền của bạn", items: [
        `Bạn có quyền xem, sửa, xoá dữ liệu của mình và rút lại sự đồng ý bất cứ lúc nào. Gửi yêu cầu tới ${OPERATOR.email}, chúng tôi trả lời trong thời hạn pháp luật Việt Nam về bảo vệ dữ liệu cá nhân quy định.`,
      ] },
      { h: "Bảo mật", items: [
        "Kết nối dùng HTTPS. Mật khẩu được băm, và máy chủ chỉ giữ mã băm của cookie phiên, nên dữ liệu lộ ra cũng không dùng được để đăng nhập.",
      ] },
      { h: "Thay đổi chính sách", items: ["Khi chính sách thay đổi, ngày cập nhật ở đầu trang sẽ đổi theo. Thay đổi lớn sẽ được thông báo trên website."] },
    ],
  },
  terms: {
    title: "Điều khoản sử dụng",
    intro: `Khi dùng website ${OPERATOR.name}, bạn đồng ý với các điều khoản dưới đây.`,
    sections: [
      { h: "Dịch vụ", items: [`${OPERATOR.name} là nơi xem xe, so giá lăn bánh và gửi yêu cầu tới đại lý. Website không trực tiếp bán xe và không nhận thanh toán.`] },
      { h: "Giá và thông tin xe", items: [
        "Giá niêm yết do đại lý cung cấp và có thể thay đổi mà không báo trước.",
        "Giá lăn bánh là ước tính theo phí của từng tỉnh, không phải báo giá. Giá chốt là giá đại lý xác nhận với bạn.",
        "Giá bằng ngoại tệ được quy đổi theo tỷ giá tham khảo cố định, chỉ để bạn hình dung.",
        "Mô hình 3D và ảnh chỉ để minh hoạ. Màu sơn, phiên bản và trang bị có thể khác xe thực tế.",
      ] },
      { h: "Tài khoản", items: [
        "Bạn cung cấp thông tin đúng và tự giữ bí mật mật khẩu.",
        "Chúng tôi có thể khoá tài khoản dùng để gửi tin rác hoặc mạo danh người khác.",
      ] },
      { h: "Không được phép", items: [
        "Gửi thông tin liên hệ của người khác khi chưa được họ đồng ý.",
        "Gửi tin rác, dò quét hoặc tấn công website.",
        "Sao chép hàng loạt dữ liệu xe để dùng cho mục đích thương mại.",
      ] },
      { h: "Trợ lý chat", items: ["Câu trả lời của trợ lý chat do AI soạn và có thể sai. Hãy xác nhận giá và thông số với đại lý trước khi quyết định mua."] },
      { h: "Nội dung của bên thứ ba", items: ["Ảnh và mô hình 3D thuộc về tác giả của chúng, dùng theo giấy phép Creative Commons ghi ở từng trang xe."] },
      { h: "Giới hạn trách nhiệm", items: ["Chúng tôi không chịu trách nhiệm về giao dịch giữa bạn và đại lý, hay thiệt hại phát sinh từ việc dựa vào giá ước tính trên website."] },
      { h: "Luật áp dụng", items: ["Các điều khoản này theo pháp luật Việt Nam."] },
      { h: "Liên hệ", items: [`Câu hỏi về điều khoản gửi tới ${OPERATOR.email}.`] },
    ],
  },
};

const en: Docs = {
  privacy: {
    title: "Privacy policy",
    intro: `What ${OPERATOR.name} collects when you use this website, why, who receives it, and your rights over it.`,
    sections: [
      { h: "Who is responsible", items: [`${OPERATOR.name} processes the personal data on this website. Send any data request to ${OPERATOR.email}.`] },
      { h: "What we collect", items: [
        "When you book a test drive or ask about a car: your name, phone number, email (optional), message, preferred time and the car you asked about.",
        "When you create an account: your name, email, phone number (optional) and a hash of your password. We never store the password itself.",
        "When you sign in with Google: your name, email and Google account ID. We never receive your Google password.",
        "When you use the chat assistant: the messages and photos you send. A message containing a phone number is saved as a contact request.",
        "Cookies: your sign-in session, registration province and language. No advertising or tracking cookies.",
      ] },
      { h: "Why we use it", items: [
        "To call you back, schedule test drives and pass your request to the dealer selling the car.",
        "To run your account and keep you signed in.",
        "To work out on-road prices for your province and show the site in your language.",
        "To block spam and unauthorised access.",
      ] },
      { h: "Who receives it", items: [
        "The dealer selling the car you asked about receives your contact details to call you back.",
        "Google handles Google sign-in. The chat assistant may send your messages and photos to Google Gemini to write its answer.",
        "Car photos load from Wikimedia Commons, so your browser connects to Wikimedia's servers.",
        "We do not sell personal data.",
      ] },
      { h: "How long we keep it", items: [
        "Contact and test-drive requests are kept for up to 24 months.",
        "Accounts are kept until you ask us to delete them. Sign-in sessions expire on their own.",
      ] },
      { h: "Your rights", items: [
        `You can see, correct or delete your data and withdraw consent at any time. Write to ${OPERATOR.email}; we answer within the time Vietnamese data protection law allows.`,
      ] },
      { h: "Security", items: [
        "Connections use HTTPS. Passwords are hashed and the server keeps only a hash of each session cookie, so leaked data cannot be used to sign in.",
      ] },
      { h: "Changes", items: ["When this policy changes, the date at the top changes too. Major changes are announced on the website."] },
    ],
  },
  terms: {
    title: "Terms of use",
    intro: `By using the ${OPERATOR.name} website you agree to these terms.`,
    sections: [
      { h: "The service", items: [`${OPERATOR.name} lets you browse cars, compare on-road prices and send requests to dealers. It does not sell cars itself and takes no payments.`] },
      { h: "Prices and car details", items: [
        "List prices come from dealers and may change without notice.",
        "On-road prices are estimates from each province's fees, not quotes. The final price is the one the dealer confirms with you.",
        "Prices in foreign currencies use fixed reference rates and are for orientation only.",
        "3D models and photos are illustrations. Paint, trim and equipment may differ from the actual car.",
      ] },
      { h: "Accounts", items: [
        "Give accurate details and keep your password to yourself.",
        "We may suspend accounts used for spam or to impersonate someone else.",
      ] },
      { h: "Not allowed", items: [
        "Submitting someone else's contact details without their consent.",
        "Sending spam, scanning or attacking the website.",
        "Bulk-copying car data for commercial use.",
      ] },
      { h: "Chat assistant", items: ["The chat assistant's answers are written by AI and can be wrong. Confirm prices and specifications with the dealer before you buy."] },
      { h: "Third-party content", items: ["Photos and 3D models belong to their authors and are used under the Creative Commons licence shown on each car page."] },
      { h: "Liability", items: ["We are not responsible for transactions between you and a dealer, or for losses from relying on the estimated prices on this website."] },
      { h: "Governing law", items: ["These terms are governed by the laws of Vietnam."] },
      { h: "Contact", items: [`Questions about these terms: ${OPERATOR.email}.`] },
    ],
  },
};

export const legalDoc = (kind: keyof Docs, locale: string) => (locale === "vi" ? vi : en)[kind];
