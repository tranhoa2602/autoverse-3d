import type { Metadata } from "next";
import { Barlow_Condensed, Be_Vietnam_Pro } from "next/font/google";
import Link from "next/link";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import ProvincePlate from "@/components/ProvincePlate";
import ShowroomChat from "@/components/ShowroomChat";
import { currentProvince } from "@/lib/current-province";
import "./globals.css";

const sans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
// Condensed DIN-like face: the lettering of Vietnamese plates and road signs.
const display = Barlow_Condensed({ subsets: ["latin", "vietnamese"], weight: ["500", "600", "700", "800"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: { default: "AutoVerse 3D — Mua xe toàn quốc, xem 3D", template: "%s | AutoVerse 3D" },
  description: "Xem xe 360°, đổi màu sơn, biết giá lăn bánh tại tỉnh của bạn và đặt lịch lái thử.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const province = await currentProvince();
  return (
    <html lang="vi" className={`dark ${sans.variable} ${display.variable}`}>
      <body suppressHydrationWarning>
        <SmoothScroll />
        <header className="header">
          <div className="container header-inner">
            <Link href="/" className="logo-link" aria-label="AutoVerse — trang chủ">
              <svg className="logo-mark" width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden>
                <defs>
                  <linearGradient id="av-gold" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#fff0cf" />
                    <stop offset="52%" stopColor="#ffb547" />
                    <stop offset="100%" stopColor="#ff5e3a" />
                  </linearGradient>
                </defs>
                <rect x="1.5" y="1.5" width="33" height="33" rx="9" fill="#12141b" stroke="url(#av-gold)" strokeWidth="1.6" />
                <path d="M8.5 25.5L16.2 9.5H19.8L27.5 25.5H23.7L22.1 22H13.9L12.3 25.5H8.5ZM15.3 18.8H20.7L18 12.9L15.3 18.8Z" fill="url(#av-gold)" />
                <path d="M11 27.6H25" stroke="url(#av-gold)" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
              </svg>
              <span className="logo">AutoVerse</span>
            </Link>
            <nav className="nav" aria-label="Chính">
              <Link href="/cars">Xe đang bán</Link>
              <Link href="/cars?condition=NEW">Xe mới</Link>
              <Link href="/brands">Hãng xe</Link>
            </nav>
            <div className="header-right">
              <ProvincePlate provinceId={province.id} />
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="container footer-inner">
            <p><b className="logo">AutoVerse</b><br />Showroom xe trực tuyến cho cả 34 tỉnh, thành. Xem xe 360°, biết giá lăn bánh nơi bạn đăng ký, đặt lái thử tại đại lý gần nhất.</p>
            <p className="muted">Giá lăn bánh là ước tính theo lệ phí trước bạ và phí biển số của từng tỉnh. © {new Date().getFullYear()} AutoVerse</p>
          </div>
        </footer>
        <ShowroomChat />
      </body>
    </html>
  );
}
