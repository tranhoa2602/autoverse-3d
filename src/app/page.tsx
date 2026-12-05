import Image from "next/image";
import Link from "next/link";
import CarCard from "@/components/CarCard";
import CinemaHero from "@/components/motion/CinemaHero";
import BodyTypeStrip from "@/components/BodyTypeStrip";
import BrandGrid from "@/components/BrandGrid";
import ModelCarousel from "@/components/ModelCarousel";
import { countPublished, getCar, getCatalog, listCars, listModelCars } from "@/lib/cars";
import { currentLocale } from "@/lib/current-locale";
import { currentProvince } from "@/lib/current-province";
import { formatPrice } from "@/lib/money";
import { HERO } from "@/lib/hero";
import { getDict } from "@/lib/i18n";
import { rollingPriceIn } from "@/lib/pricing";
import { PROVINCES } from "@/lib/provinces";

// shortcut: renders per request (DB needed at runtime, not build); at scale enable cacheComponents + "use cache".
export const dynamic = "force-dynamic";

export default async function Home() {
  const [{ items }, catalog, total, modelCars, province, heroCar, locale] = await Promise.all([
    listCars({ limit: 6 }), getCatalog(), countPublished(), listModelCars(12), currentProvince(), getCar(HERO.slug), currentLocale(),
  ]);
  const dict = getDict(locale);
  const heroPrices = heroCar && PROVINCES.map((p) => ({ id: p.id, name: p.name, code: p.plates[0], price: rollingPriceIn(heroCar.priceVnd, heroCar, p) }));
  const carousel = modelCars.map((c) => ({
    slug: c.slug, title: `${c.make} ${c.model}`, price: formatPrice(rollingPriceIn(c.priceVnd, c, province), locale), colors: c.colors, modelUrl: c.modelUrl!,
  }));

  return (
    <>
      <CinemaHero prices={heroPrices} provinceId={province.id} total={total} locale={locale} />

      <section className="container section" id="moi-len-san">
        <div className="section-head">
          <h2>{dict.home.newListings}</h2>
          <Link href="/cars" className="link-more">{dict.home.viewAll}</Link>
        </div>
        {items.length ? (
          <div className="grid">{items.map((c) => <CarCard key={c.id} car={c} />)}</div>
        ) : (
          <p className="muted">{dict.home.emptyListings}</p>
        )}
      </section>

      <section className="section section-floor">
        <div className="container">
          <div className="section-head">
            <h2>{dict.home.showroom3d}</h2>
            <Link href="/cars" className="link-more">{dict.home.all3dCars}</Link>
          </div>
          <ModelCarousel cars={carousel} locale={locale} />
        </div>
      </section>

      <section className="container section brands-home" id="hang-xe">
        <div className="section-head">
          <h2>{dict.home.brandsHeading(catalog.brands.length)}</h2>
          <Link href="/brands" className="link-more">{dict.home.allBrands}</Link>
        </div>
        <BrandGrid brands={catalog.brands} limit={12} />
      </section>

      <section className="container section">
        <div className="section-head"><h2>{dict.home.byBodyType}</h2></div>
        <BodyTypeStrip bodyTypes={catalog.bodyTypes} />
      </section>

      <section className="container section steps-split">
        <div>
          <div className="section-head"><h2>{dict.home.howItWorks}</h2></div>
          <ol className="steps">
            {dict.home.steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
        <div className="steps-photo">
          <Image src="/images/cars/bmw-m5-touring-g99-phev-2025.jpg" alt="BMW M5 Touring 2025" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </section>
    </>
  );
}
