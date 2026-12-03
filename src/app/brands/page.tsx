import type { Metadata } from "next";
import { BrandTile } from "@/components/BrandGrid";
import { getCatalog } from "@/lib/cars";

export const metadata: Metadata = { title: "Hãng xe", description: "Tất cả hãng xe trên AutoVerse 3D, nhóm theo quốc gia." };
export const dynamic = "force-dynamic";

const ORDER = ["Việt Nam", "Nhật Bản", "Hàn Quốc", "Mỹ", "Đức", "Anh", "Ý", "Pháp", "Thuỵ Điển", "Séc", "Trung Quốc"];
const rank = (c: string) => (ORDER.indexOf(c) + 1 || ORDER.length + 1); // unknown countries ("Khác") last

export default async function BrandsPage() {
  const { brands } = await getCatalog();
  const groups = Map.groupBy(brands, (b) => b.country);
  const countries = [...groups.keys()].sort((a, b) => rank(a) - rank(b));
  const live = brands.filter((b) => b.listingCount).length;

  return (
    <div className="container">
      <header className="page-head">
        <h1>{brands.length} hãng xe từ {countries.length} quốc gia</h1>
        <p className="muted">{live} hãng đang có xe bán. Các hãng còn lại sẽ có xe khi đại lý đăng bán.</p>
      </header>
      {countries.map((c) => (
        <section key={c} className="country">
          <h2>{c}</h2>
          <ul className="brand-grid">
            {groups.get(c)!.map((b) => <li key={b.slug}><BrandTile brand={b} /></li>)}
          </ul>
        </section>
      ))}
    </div>
  );
}
