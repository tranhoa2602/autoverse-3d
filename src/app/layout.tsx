import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "AutoVerse 3D — Mua xe, xem 3D", template: "%s | AutoVerse 3D" },
  description: "Sàn mua bán xe hơi với trình xem 3D 360°, đổi màu sơn và đặt lịch lái thử.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <header className="header">
          <div className="container">
            <Link href="/" className="logo">AUTO<span>VERSE</span> 3D</Link>
            <nav><Link href="/cars" className="btn">Xem xe</Link></nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="footer">
          <div className="container">© {new Date().getFullYear()} AutoVerse 3D</div>
        </footer>
      </body>
    </html>
  );
}
