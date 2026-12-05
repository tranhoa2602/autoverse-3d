import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import CarCard from "@/components/CarCard";
import { currentLocale } from "@/lib/current-locale";
import { db } from "@/lib/db";
import { getDict } from "@/lib/i18n";

type Params = Promise<{ slug: string }>;

const load = cache((slug: string) => db.dealer.findUnique({
  where: { slug },
  select: {
    name: true, city: true, phone: true, email: true,
    cars: { where: { status: "PUBLISHED" }, orderBy: [{ createdAt: "desc" }, { id: "desc" }], take: 60, include: { dealer: { select: { city: true } } } },
  },
}));

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const d = await load((await params).slug);
  return d ? { title: `${d.name}, ${d.city}` } : {};
}

export default async function DealerPage({ params }: { params: Params }) {
  const dealer = await load((await params).slug);
  if (!dealer) notFound();
  const t = getDict(await currentLocale()).tools.dealers;
  return (
    <div className="container">
      <header className="page-head">
        <Link href="/dai-ly" className="muted">{t.title}</Link>
        <h1>{dealer.name}</h1>
        <p className="dealer-contact"><span>{dealer.city}</span><a href={`tel:${dealer.phone}`}>{dealer.phone}</a><a href={`mailto:${dealer.email}`}>{dealer.email}</a></p>
      </header>
      {dealer.cars.length ? <div className="grid">{dealer.cars.map((c) => <CarCard key={c.id} car={c} />)}</div> : <p className="muted">{t.empty}</p>}
    </div>
  );
}
