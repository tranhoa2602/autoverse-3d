import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import CompareBar from "@/components/CompareBar";
import HeaderAuth from "@/components/HeaderAuth";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import ProvincePlate from "@/components/ProvincePlate";
import { LocaleProvider } from "@/components/LocaleProvider";
import ShowroomChat from "@/components/ShowroomChat";
import { currentCustomer } from "@/lib/auth";
import { currentLocale } from "@/lib/current-locale";
import { currentProvince } from "@/lib/current-province";
import { getDict } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const sans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
// High-contrast luxury editorial serif with full Vietnamese diacritics for showroom headlines & marque wordmark.
const display = Playfair_Display({ subsets: ["latin", "vietnamese"], weight: ["500", "600", "700", "800"], variable: "--font-display", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = getDict(await currentLocale());
  return { metadataBase: new URL(SITE_URL), title: { default: meta.title, template: "%s | AutoVerse 3D" }, description: meta.description };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [province, locale, customer] = await Promise.all([currentProvince(), currentLocale(), currentCustomer()]);
  const dict = getDict(locale);
  return (
    <html lang={locale} className={`dark ${sans.variable} ${display.variable}`}>
      <body suppressHydrationWarning>
        <LocaleProvider locale={locale}>
        <SmoothScroll />
        <header className="header">
          <div className="container header-inner">
            <Link href="/" className="logo-link" aria-label={dict.common.home}>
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
            <nav className="nav" aria-label={dict.common.mainNav}>
              <Link href="/cars">{dict.nav.cars}</Link>
              <Link href="/cars?condition=NEW">{dict.nav.newCars}</Link>
              <Link href="/brands">{dict.nav.brands}</Link>
              <Link href="/dai-ly">{dict.nav.dealers}</Link>
            </nav>
            <div className="header-right">
              <ProvincePlate provinceId={province.id} locale={locale} />
              <LocaleSwitcher locale={locale} />
              <Suspense fallback={null}>
                <HeaderAuth customer={customer && { name: customer.name, email: customer.email, staff: customer.role !== "CUSTOMER" }}
                  labels={{ login: dict.nav.login, register: dict.nav.register, logout: dict.nav.logout, account: dict.nav.account, myAccount: dict.acct.title }} />
              </Suspense>
            </div>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="container">
            <div className="footer-top">
              <p className="footer-tagline">{dict.footer.tagline}</p>
              <nav className="footer-nav" aria-label={dict.common.footerNav}>
                <Link href="/cars">{dict.nav.cars}</Link>
                <Link href="/cars?condition=NEW">{dict.nav.newCars}</Link>
                <Link href="/brands">{dict.nav.brands}</Link>
                <Link href="/dai-ly">{dict.nav.dealers}</Link>
              </nav>
            </div>
            <p className="footer-mark" aria-hidden>AutoVerse</p>
            <p className="muted footer-legal">
              {locale === "vi"
                ? "Bản demo: đại lý, giá, ưu đãi và lịch hẹn là dữ liệu mẫu, không phải chào bán xe. "
                : "Demo site: dealers, prices, offers and bookings are sample data, not an offer to sell. "}
              {dict.footer.disclaimer} © {new Date().getFullYear()} AutoVerse
              <span className="footer-links"><Link href="/chinh-sach">{dict.site.privacy}</Link><Link href="/dieu-khoan">{dict.site.terms}</Link></span>
            </p>
          </div>
        </footer>
        <CompareBar />
        <ShowroomChat locale={locale} />
        </LocaleProvider>
      </body>
    </html>
  );
}
