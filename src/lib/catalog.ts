// Pure catalog helpers (no DB import) so they can be unit-tested with plain node.
type BrandRow = { slug: string; name: string; country: string };
// Every catalog brand gets a count (0 = "coming soon"); a make with listings but no Brand row
// (legacy data) is still listed so its cars never become unreachable from the brand browser.
export function mergeBrandCounts(brands: BrandRow[], counts: { make: string; count: number }[]) {
  const byName = new Map(counts.map((c) => [c.make, c.count]));
  const known = new Set(brands.map((b) => b.name));
  const orphans = counts.filter((c) => !known.has(c.make))
    .map((c) => ({ slug: c.make.toLowerCase().replace(/[^a-z0-9]+/g, "-"), name: c.make, country: "Khác" }));
  return [...brands, ...orphans]
    .map((b) => ({ ...b, listingCount: byName.get(b.name) ?? 0 }))
    .sort((a, b) => a.name.localeCompare(b.name, "vi"));
}
