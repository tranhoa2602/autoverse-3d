import type { Metadata } from "next";
import { Be_Vietnam_Pro, Unbounded } from "next/font/google";
import Link from "next/link";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import ShowroomChat from "@/components/ShowroomChat";
import "./globals.css";

const sans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
const display = Unbounded({ subsets: ["latin", "vietnamese"], weight: ["500", "700", "800"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: { default: "AutoVerse 3D — Mua xe, xem 3D", template: "%s | AutoVerse 3D" },
  description: "Sàn mua bán xe hơi với trình xem 3D 360°, đổi màu sơn và đặt lịch lái thử.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${sans.variable} ${display.variable}`}>
      <body>
        <SmoothScroll />
        <header className="header">
          <div className="container header-inner">
            <Link href="/" className="logo" aria-label="AutoVerse 3D — trang chủ">
              <span className="logo-mark" aria-hidden /><b>AUTO<span>VERSE</span></b>
            </Link>
            <nav className="nav">
              <Link href="/cars">Xe đang bán</Link>
              <Link href="/brands">Hãng xe</Link>
              <Link href="/cars?condition=NEW">Xe mới</Link>
              <Link href="/cars" className="btn btn-primary btn-sm">Đặt lái thử</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="container footer-inner">
            <div>
              <Link href="/" className="logo"><span className="logo-mark" aria-hidden /><b>AUTO<span>VERSE</span></b></Link>
              <p className="muted">Showroom ảo — xem xe 360°, đổi màu, đặt lái thử ngay trên trình duyệt.</p>
            </div>
            <p className="muted">© {new Date().getFullYear()} AutoVerse 3D</p>
          </div>
        </footer>
        <ShowroomChat />
      </body>
    </html>
  );
}
