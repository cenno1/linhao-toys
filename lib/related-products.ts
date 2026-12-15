import { products, type Product } from "./products";
import { prioritySlugs, productPicks } from "./product-picks";

const slotCount = 3;
const generic = new Set([
  "custom", "toy", "toys", "squishy", "squishies", "slow", "rise", "rising",
  "ready", "stock", "wholesale", "oem", "odm", "foam", "pu", "tpr", "and",
]);

function terms(p: Product) {
  return new Set((p.slug + " " + p.category).toLowerCase().split(/[^a-z0-9]+/)
    .filter(word => word.length > 1 && !generic.has(word)));
}

// The editorial picks apply to the catalog as reviewed. Resolve them by slug
// so a new arrival, a removed style or a stock change cannot break a card.
export function buildRelatedProducts(catalog: Product[]) {
  const items = [...catalog].sort((a, b) => a.slug.localeCompare(b.slug));
  const bySlug = new Map(items.map(p => [p.slug, p]));
  const selected = new Map<Product, Product[]>();
  const incoming = new Map<Product, number>();
  const count = (p: Product) => incoming.get(p) ?? 0;
  const allowed = (from: Product, to: Product) =>
    from !== to && (from.availability !== "ready-stock" || to.availability === "ready-stock");

  for (const p of items) {
    const row: Product[] = [];
    for (const slug of productPicks[p.slug] ?? []) {
      const target = bySlug.get(slug);
      if (!target || !allowed(p, target) || row.includes(target)) continue;
      row.push(target);
      incoming.set(target, count(target) + 1);
    }
    selected.set(p, row);
  }

  // Use shared themes before material and link count. Never mix craft kits,
  // desk gifts and squeeze toys just because they have the same animal name.
  const themes = new Map(items.map(p => [p, terms(p)]));
  function affinity(a: Product, b: Product) {
    let score = a.customMaterial && a.customMaterial === b.customMaterial ? 2 : 0;
    for (const word of themes.get(a)!) if (themes.get(b)!.has(word)) score += 4;
    return score;
  }
  function matches(p: Product) {
    return items.filter(other => other !== p && other.filterGroup === p.filterGroup
      && other.availability === p.availability);
  }

  for (const [p, row] of selected) {
    if (row.length === slotCount) continue;
    // Small collections can have fewer than three members. Look for a
    // reciprocal pick or a shared collection before leaving an empty slot.
    const choices = matches(p).filter(q => !row.includes(q));
    if (row.length + choices.length < slotCount) {
      for (const [q, neighbors] of selected) {
        if (!allowed(p, q) || row.includes(q) || choices.includes(q)) continue;
        if (neighbors.includes(p) || row.some(t => neighbors.includes(t))) choices.push(q);
      }
    }
    choices.sort((a, b) => affinity(p, b) - affinity(p, a) || count(a) - count(b));
    for (const q of choices.slice(0, slotCount - row.length)) {
      row.push(q);
      incoming.set(q, count(q) + 1);
    }
  }

  // Give new/underlinked styles up to two relevant routes in. Keep first
  // picks and promoted styles, and never take a style below two referrals.
  for (const target of items) {
    if (count(target) >= 2) continue;
    const sources = matches(target).filter(p => affinity(p, target) > 0)
      .sort((a, b) => affinity(b, target) - affinity(a, target));
    for (const source of sources) {
      if (count(target) >= 2) break;
      const row = selected.get(source)!;
      if (row.includes(target)) continue;
      for (let i = row.length - 1; i > 0; i--) {
        const old = row[i];
        if (count(old) <= 2 || prioritySlugs.includes(old.slug)) continue;
        row[i] = target;
        incoming.set(old, count(old) - 1);
        incoming.set(target, count(target) + 1);
        break;
      }
    }
  }

  return new Map([...selected].map(([p, row]) => [p.slug, row]));
}

const recommendations = buildRelatedProducts(products);

export function getRelatedProducts(product: Product) {
  return recommendations.get(product.slug) ?? [];
}
