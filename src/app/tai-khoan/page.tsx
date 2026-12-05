import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { PasswordForm, ProfileForm } from "@/components/AccountForms";
import CarCard from "@/components/CarCard";
import { currentCustomer } from "@/lib/auth";
import { currentLocale } from "@/lib/current-locale";
import { db } from "@/lib/db";
import { getDict } from "@/lib/i18n";
import { localeTag } from "@/lib/money";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getDict(await currentLocale()).acct.title, robots: { index: false } };
}

export default async function AccountPage() {
  const me = await currentCustomer();
  if (!me) redirect("/dang-nhap?next=/tai-khoan");
  const locale = await currentLocale();
  const t = getDict(locale);
  const [account, favorites, leads] = await Promise.all([
    db.customer.findUniqueOrThrow({ where: { id: me.id }, select: { passwordHash: true } }),
    db.favorite.findMany({
      where: { customerId: me.id, car: { status: { in: ["PUBLISHED", "SOLD"] } } },
      orderBy: { createdAt: "desc" }, take: 48,
      include: { car: { include: { dealer: { select: { city: true } } } } },
    }),
    db.lead.findMany({
      where: { customerId: me.id }, orderBy: { createdAt: "desc" }, take: 50,
      select: { id: true, type: true, status: true, createdAt: true, preferredAt: true, car: { select: { slug: true, make: true, model: true, year: true } } },
    }),
  ]);
  const when = (d: Date) => d.toLocaleString(localeTag(locale), { timeZone: "Asia/Ho_Chi_Minh", dateStyle: "medium", timeStyle: "short" });

  return (
    <div className="container acct">
      <header className="page-head"><h1>{t.acct.title}</h1></header>

      <div className="acct-cols">
        <section aria-labelledby="acct-profile">
          <h2 id="acct-profile">{t.acct.profile}</h2>
          <ProfileForm name={me.name} phone={me.phone} email={me.email} />
        </section>
        <section aria-labelledby="acct-pw">
          <h2 id="acct-pw">{account.passwordHash ? t.acct.change : t.acct.setPw}</h2>
          <PasswordForm hasPassword={!!account.passwordHash} />
        </section>
      </div>

      <section aria-labelledby="acct-history" className="acct-section">
        <h2 id="acct-history">{t.acct.history}</h2>
        {leads.length ? (
          <ul className="acct-leads">
            {leads.map((l) => (
              <li key={l.id}>
                <div>
                  <Link href={`/cars/${l.car.slug}`}><strong>{l.car.make} {l.car.model} {l.car.year}</strong></Link>
                  <span className="muted">{l.type === "TEST_DRIVE" ? t.lead.testDrive : t.lead.contact}, {when(l.createdAt)}</span>
                  {l.preferredAt && <span className="muted">{t.acct.at}: {when(l.preferredAt)}</span>}
                </div>
                <span className={`acct-status is-${l.status.toLowerCase()}`}>{t.acct.statuses[l.status]}</span>
              </li>
            ))}
          </ul>
        ) : <p className="muted">{t.acct.noHistory}</p>}
      </section>

      <section aria-labelledby="acct-favs" className="acct-section">
        <h2 id="acct-favs">{t.acct.favorites}</h2>
        {favorites.length ? <div className="grid">{favorites.map((f) => <CarCard key={f.carId} car={f.car} />)}</div>
          : <p className="muted">{t.acct.noFavorites} <Link href="/cars">{t.nav.cars}</Link></p>}
      </section>
    </div>
  );
}
