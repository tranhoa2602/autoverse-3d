import Link from "next/link";
import CarCard from "@/components/CarCard";
import CarViewer from "@/components/CarViewer";
import HeroTitle from "@/components/motion/HeroTitle";
import Reveal from "@/components/motion/Reveal";
import BodyTypeStrip from "@/components/BodyTypeStrip";
import BrandGrid from "@/components/BrandGrid";
import ModelCarousel from "@/components/ModelCarousel";
import { countPublished, getCatalog, listCars, listModelCars } from "@/lib/cars";
import { formatVnd } from "@/lib/format";

// shortcut: renders per request (DB needed at runtime, not build); at scale enable cacheComponents + "use cache".
export const dynamic = "force-dynamic";

const FEATURES = [
  ["01", "Xoay 360°", "Kéo để xoay quanh xe. Nhìn từng đường gân thân xe như đang đứng trước mặt nó."],
  ["02", "Đổi màu tức thì", "Thử mọi màu sơn đại lý đang có trước khi quyết định — không cần đến showroom."],
  ["03", "Đặt lái thử 30 giây", "Chọn giờ, để lại số điện thoại. Đại lý gọi lại xác nhận lịch cho bạn."],
] as const;

export default async function Home() {
  const [{ items }, catalog, total, modelCars] = await Promise.all([listCars({ limit: 6 }), getCatalog(), countPublished(), listModelCars(12)]);
  const carousel = modelCars.map((c) => ({
    slug: c.slug, title: `${c.make} ${c.model}`, price: formatVnd(c.priceVnd), colors: c.colors, modelUrl: c.modelUrl!,
  }));
  const makes = catalog.brands.filter((b) => b.listingCount).map((b) => b.name);
  const marquee = makes.length ? makes : ["AutoVerse"];

  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow" data-hero>Showroom ảo · Xem xe 360°</span>
            <HeroTitle>Chọn xe như đang đứng giữa showroom.</HeroTitle>
            <p className="hero-lead" data-hero>
              Xoay từng góc, đổi màu sơn, so giá và đặt lịch lái thử — tất cả ngay trên trình duyệt của bạn.
            </p>
            <div className="hero-cta" data-hero>
              <Link href="/cars" className="btn btn-primary">Khám phá xe <span className="arrow">→</span></Link>
              <Link href="#moi-len-san" className="btn">Xe mới lên sàn</Link>
            </div>
            <div className="stats" data-hero>
              <div><strong>{total}</strong><span>xe đang bán</span></div>
              <div><strong>{makes.length}</strong><span>thương hiệu</span></div>
              <div><strong>360°</strong><span>mọi mẫu xe</span></div>
            </div>
          </div>
          <div className="hero-stage">
            <Link href="/cars/lamborghini-revuelto-2024" className="hero-car-link">Lamborghini Revuelto <span className="arrow">→</span></Link>
            <CarViewer colors={["#ff8a00", "#e6e6e6", "#151515", "#2f7d32"]} modelUrl="/models/lamborghini-revuelto-2024.glb" />
          </div>
        </div>
        <span className="scroll-hint" aria-hidden>Cuộn</span>
      </section>

      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...marquee, ...marquee, ...marquee, ...marquee].map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </div>

      <section className="container section" id="moi-len-san">
        <div className="section-head">
          <div><span className="eyebrow">Mới lên sàn</span><h2>Xe đang chờ bạn <span className="gradient-text">cầm lái</span></h2></div>
          <Link href="/cars" className="link-more">Xem tất cả <span className="arrow">→</span></Link>
        </div>
        {items.length ? (
          <Reveal className="grid">{items.map((c) => <CarCard key={c.id} car={c} />)}</Reveal>
        ) : (
          <p className="muted">Chưa có xe nào.</p>
        )}
      </section>

      <section className="container section">
        <div className="section-head">
          <div><span className="eyebrow">Bộ sưu tập 3D</span><h2>{total} mẫu xe <span className="gradient-text">xoay được 360°</span></h2></div>
          <Link href="/cars" className="link-more">Xem tất cả {total} xe 3D <span className="arrow">→</span></Link>
        </div>
        <ModelCarousel cars={carousel} />
      </section>

      <section className="container section" id="hang-xe">
        <div className="section-head">
          <div><span className="eyebrow">Hãng xe</span><h2>{catalog.brands.length} thương hiệu, <span className="gradient-text">một showroom</span></h2></div>
          <Link href="/brands" className="link-more">Tất cả hãng <span className="arrow">→</span></Link>
        </div>
        <BrandGrid brands={catalog.brands} limit={12} />
      </section>

      <section className="container section">
        <div className="section-head">
          <div><span className="eyebrow">Kiểu dáng</span><h2>Chọn theo <span className="gradient-text">kiểu xe</span></h2></div>
        </div>
        <BodyTypeStrip bodyTypes={catalog.bodyTypes} />
      </section>

      <section className="container section">
        <div className="section-head">
          <div><span className="eyebrow">Vì sao AutoVerse</span><h2>Mua xe không còn là <span className="gradient-text">đoán mò</span></h2></div>
        </div>
        <Reveal className="features">
          {FEATURES.map(([n, t, d]) => (
            <div key={n} className="feature"><b className="gradient-text">{n}</b><h3>{t}</h3><p>{d}</p></div>
          ))}
        </Reveal>
      </section>

      <section className="container">
        <Reveal className="cta-band">
          <span className="eyebrow">Sẵn sàng?</span>
          <h2>Chiếc xe tiếp theo của bạn đang ở đây.</h2>
          <Link href="/cars" className="btn btn-primary">Bắt đầu xem xe <span className="arrow">→</span></Link>
        </Reveal>
      </section>
    </>
  );
}
