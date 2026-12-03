import Link from "next/link";
import CarCard from "@/components/CarCard";
import CinemaHero from "@/components/motion/CinemaHero";
import BodyTypeStrip from "@/components/BodyTypeStrip";
import BrandGrid from "@/components/BrandGrid";
import ModelCarousel from "@/components/ModelCarousel";
import { countPublished, getCar, getCatalog, listCars, listModelCars } from "@/lib/cars";
import { currentProvince } from "@/lib/current-province";
import { formatVnd } from "@/lib/format";
import { HERO } from "@/lib/hero";
import { rollingPriceIn } from "@/lib/pricing";
import { PROVINCES } from "@/lib/provinces";

// shortcut: renders per request (DB needed at runtime, not build); at scale enable cacheComponents + "use cache".
export const dynamic = "force-dynamic";

// A real sequence (how buying works here), so it is numbered.
const STEPS = [
  ["Xoay xe, thử màu", "Kéo để nhìn quanh xe, đổi qua các màu sơn đại lý đang có. Không cần ra showroom."],
  ["Biết giá lăn bánh tại tỉnh bạn", "Bấm vào biển số để chọn nơi đăng ký. Giá tự tính lại theo lệ phí trước bạ và phí biển số của tỉnh đó."],
  ["Đặt lịch lái thử", "Chọn giờ, để lại số điện thoại. Đại lý gọi lại xác nhận lịch trong ngày."],
] as const;

export default async function Home() {
  const [{ items }, catalog, total, modelCars, province, heroCar] = await Promise.all([
    listCars({ limit: 6 }), getCatalog(), countPublished(), listModelCars(12), currentProvince(), getCar(HERO.slug),
  ]);
  const heroPrices = heroCar && PROVINCES.map((p) => ({ id: p.id, name: p.name, code: p.plates[0], price: rollingPriceIn(heroCar.priceVnd, heroCar, p) }));
  const carousel = modelCars.map((c) => ({
    slug: c.slug, title: `${c.make} ${c.model}`, price: formatVnd(rollingPriceIn(c.priceVnd, c, province)), colors: c.colors, modelUrl: c.modelUrl!,
  }));

  return (
    <>
      <CinemaHero prices={heroPrices} provinceId={province.id} total={total} />

      <section className="container section" id="moi-len-san">
        <div className="section-head">
          <h2>Xe mới lên sàn</h2>
          <Link href="/cars" className="link-more">Xem tất cả</Link>
        </div>
        {items.length ? (
          <div className="grid">{items.map((c) => <CarCard key={c.id} car={c} />)}</div>
        ) : (
          <p className="muted">Chưa có xe nào được đăng. Đại lý có thể đăng xe qua API quản trị.</p>
        )}
      </section>

      <section className="section section-floor">
        <div className="container">
          <div className="section-head">
            <h2>Phòng trưng bày 3D</h2>
            <Link href="/cars" className="link-more">Tất cả xe 3D</Link>
          </div>
          <ModelCarousel cars={carousel} />
        </div>
      </section>

      <section className="container section" id="hang-xe">
        <div className="section-head">
          <h2>{catalog.brands.length} hãng xe đang bán tại Việt Nam</h2>
          <Link href="/brands" className="link-more">Tất cả hãng</Link>
        </div>
        <BrandGrid brands={catalog.brands} limit={12} />
      </section>

      <section className="container section">
        <div className="section-head"><h2>Chọn theo kiểu xe</h2></div>
        <BodyTypeStrip bodyTypes={catalog.bodyTypes} />
      </section>

      <section className="container section">
        <div className="section-head"><h2>Mua xe trên AutoVerse</h2></div>
        <ol className="steps">
          {STEPS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
      </section>
    </>
  );
}
