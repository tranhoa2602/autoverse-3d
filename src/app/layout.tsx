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
            <Link href="/" className="logo" aria-label="AutoVerse — trang chủ">AutoVerse</Link>
            <nav className="nav" aria-label="Chính">
              <Link href="/cars">Xe đang bán</Link>
              <Link href="/cars?condition=NEW">Xe mới</Link>
              <Link href="/brands">Hãng xe</Link>
            </nav>
            <ProvincePlate provinceId={province.id} />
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
