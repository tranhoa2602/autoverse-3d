import { currentLocale } from "@/lib/current-locale";
import { getDict } from "@/lib/i18n";
import { legalDoc, OPERATOR } from "@/lib/legal";
import { localeTag } from "@/lib/money";

export default async function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const locale = await currentLocale();
  const doc = legalDoc(kind, locale);
  const updated = new Date(OPERATOR.updated).toLocaleDateString(localeTag(locale), { dateStyle: "long" });
  return (
    <article className="container legal" lang={locale === "vi" ? "vi" : "en"}>
      <header className="page-head">
        <h1>{doc.title}</h1>
        <p className="muted">{getDict(locale).site.updated}: {updated}</p>
      </header>
      <p>{doc.intro}</p>
      {doc.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.items.length > 1 ? <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul> : <p>{s.items[0]}</p>}
        </section>
      ))}
    </article>
  );
}
